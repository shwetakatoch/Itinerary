using System.Net;
using System.Runtime.CompilerServices;
using Google.GenAI;
using itinerary.Application.Assistant;
using Microsoft.Extensions.AI;
using Microsoft.Extensions.Configuration;

namespace itinerary.Infrastructure.Assistant;

/// <summary>
/// Google Gemini behind the provider-neutral <see cref="IChatClient"/> interface.
/// Its only extra job is turning Google's errors into messages our API can show.
/// </summary>
internal sealed class GeminiChatClient(IChatClient inner) : DelegatingChatClient(inner)
{
	private const string DefaultModel = "gemini-3.6-flash";

	public static IChatClient Create(IConfiguration configuration)
	{
		var apiKey = configuration["Assistant:ApiKey"];

		if (string.IsNullOrWhiteSpace(apiKey))
		{
			throw new AssistantUnavailableException(
				"The assistant has no API key yet. Set it with: dotnet user-secrets set \"Assistant:ApiKey\" \"<your key>\"");
		}

		var model = configuration["Assistant:Model"] ?? DefaultModel;

		// UseFunctionInvocation runs the tool loop: when the model asks for a tool, it calls our C#
		// method, sends the result back and lets the model continue. The cap protects the free quota.
		return new GeminiChatClient(new Client(apiKey: apiKey).AsIChatClient(model))
			.AsBuilder()
			.UseFunctionInvocation(configure: tools => tools.MaximumIterationsPerRequest = 4)
			.Build();
	}

	public override async IAsyncEnumerable<ChatResponseUpdate> GetStreamingResponseAsync(
		IEnumerable<ChatMessage> messages,
		ChatOptions? options = null,
		[EnumeratorCancellation] CancellationToken cancellationToken = default)
	{
		await using var updates = base.GetStreamingResponseAsync(messages, options, cancellationToken)
			.GetAsyncEnumerator(cancellationToken);

		while (true)
		{
			// C# does not allow "yield" inside a try with a catch, so only the read is wrapped.
			try
			{
				if (!await updates.MoveNextAsync())
				{
					yield break;
				}
			}
			catch (ApiException exception)
			{
				throw Translate(exception);
			}
			catch (HttpRequestException exception)
			{
				throw new AssistantUnavailableException("Could not reach Google. Check your internet connection.", inner: exception);
			}

			yield return updates.Current;
		}
	}

	private static AssistantUnavailableException Translate(ApiException exception) =>
		(HttpStatusCode)exception.StatusCode switch
		{
			HttpStatusCode.TooManyRequests => new(
				"The free limit is used up for now. Wait a minute, or try again tomorrow.", isRateLimit: true, exception),
			HttpStatusCode.BadRequest or HttpStatusCode.Unauthorized or HttpStatusCode.Forbidden => new(
				"Google rejected the request. Check the API key and model name.", inner: exception),
			HttpStatusCode.NotFound => new(
				"Google does not know this model. Check the Assistant:Model setting.", inner: exception),
			HttpStatusCode.ServiceUnavailable => new(
				"Google's free model is very busy right now. Wait a minute and ask again.", inner: exception),
			_ => new("The AI service has a problem. Please try again shortly.", inner: exception),
		};
}
