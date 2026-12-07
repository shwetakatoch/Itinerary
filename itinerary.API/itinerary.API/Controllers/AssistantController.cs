using System.Net.ServerSentEvents;
using System.Runtime.CompilerServices;
using itinerary.Application.Assistant;
using Microsoft.AspNetCore.Mvc;

namespace itinerary.API.Controllers;

[ApiController]
[Route("api/assistant")]
public sealed class AssistantController(IAssistantService assistant, ILogger<AssistantController> logger)
	: ControllerBase
{
	/// <summary>Streams the reply as Server-Sent Events: "message" events carry text, "error" ends it early.</summary>
	[HttpPost("chat")]
	[ProducesResponseType<string>(StatusCodes.Status200OK, "text/event-stream")]
	[ProducesResponseType(StatusCodes.Status400BadRequest)]
	[ProducesResponseType(StatusCodes.Status429TooManyRequests)]
	[ProducesResponseType(StatusCodes.Status503ServiceUnavailable)]
	public async Task<IResult> Chat(ChatRequest request, CancellationToken cancellationToken)
	{
		var reply = assistant.ReplyAsync(request, cancellationToken).GetAsyncEnumerator(cancellationToken);

		// Wait for the first piece before answering. A bad request, missing key or used-up quota
		// can then still return a proper error status instead of a broken stream.
		var hasText = await reply.MoveNextAsync();

		return TypedResults.ServerSentEvents(ToEvents(reply, hasText, cancellationToken));
	}

	private async IAsyncEnumerable<SseItem<ChatChunk>> ToEvents(
		IAsyncEnumerator<string> reply,
		bool hasText,
		[EnumeratorCancellation] CancellationToken cancellationToken)
	{
		await using (reply)
		{
			while (hasText)
			{
				yield return new SseItem<ChatChunk>(new ChatChunk(reply.Current), "message");

				string? failure = null;
				try
				{
					hasText = await reply.MoveNextAsync();
				}
				catch (AssistantUnavailableException exception)
				{
					logger.LogWarning(exception, "The reply stopped part way.");
					failure = exception.Message;
					hasText = false;
				}

				if (failure is not null)
				{
					yield return new SseItem<ChatChunk>(new ChatChunk(failure), "error");
				}
			}
		}
	}

	public sealed record ChatChunk(string Text);
}
