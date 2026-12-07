using System.Net;
using System.Net.Http.Json;
using System.Runtime.CompilerServices;
using itinerary.Application.Assistant;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.AI;
using Microsoft.Extensions.DependencyInjection;

namespace itinerary.IntegrationTests.Assistant;

public sealed class AssistantEndpointTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
	private static readonly ChatRequest Question = new([new ChatTurn("user", "What should I see in Jaipur?")]);

	private HttpClient ClientWith(IChatClient model) =>
		factory.WithWebHostBuilder(builder => builder.ConfigureTestServices(services => services.AddSingleton(model)))
			.CreateClient();

	[Fact]
	public async Task Reply_is_streamed_as_server_sent_events()
	{
		var token = TestContext.Current.CancellationToken;

		var response = await ClientWith(new StubChatClient()).PostAsJsonAsync("/api/assistant/chat", Question, token);

		Assert.Equal(HttpStatusCode.OK, response.StatusCode);
		Assert.Equal("text/event-stream", response.Content.Headers.ContentType?.MediaType);
		var body = await response.Content.ReadAsStringAsync(token);
		Assert.Contains("event: message", body);
		Assert.Contains("""{"text":"Amber Fort"}""", body);
	}

	[Fact]
	public async Task Used_up_quota_returns_429_with_a_readable_message()
	{
		var token = TestContext.Current.CancellationToken;
		var model = new StubChatClient(new AssistantUnavailableException("Limit reached.", isRateLimit: true));

		var response = await ClientWith(model).PostAsJsonAsync("/api/assistant/chat", Question, token);

		Assert.Equal(HttpStatusCode.TooManyRequests, response.StatusCode);
		var problem = await response.Content.ReadFromJsonAsync<ProblemDetails>(token);
		Assert.Equal("Limit reached.", problem!.Title);
	}

	[Fact]
	public async Task Missing_api_key_returns_503()
	{
		var token = TestContext.Current.CancellationToken;
		var client = factory.WithWebHostBuilder(builder => builder.UseSetting("Assistant:ApiKey", ""))
			.CreateClient();

		var response = await client.PostAsJsonAsync("/api/assistant/chat", Question, token);

		Assert.Equal(HttpStatusCode.ServiceUnavailable, response.StatusCode);
	}

	private sealed class StubChatClient(Exception? failure = null) : IChatClient
	{
		public async IAsyncEnumerable<ChatResponseUpdate> GetStreamingResponseAsync(
			IEnumerable<ChatMessage> messages,
			ChatOptions? options = null,
			[EnumeratorCancellation] CancellationToken cancellationToken = default)
		{
			await Task.Yield();

			if (failure is not null)
			{
				throw failure;
			}

			yield return new ChatResponseUpdate(ChatRole.Assistant, "Amber Fort");
		}

		public Task<ChatResponse> GetResponseAsync(
			IEnumerable<ChatMessage> messages,
			ChatOptions? options = null,
			CancellationToken cancellationToken = default) => throw new NotSupportedException();

		public object? GetService(Type serviceType, object? serviceKey = null) => null;

		public void Dispose()
		{
		}
	}
}
