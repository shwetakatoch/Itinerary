namespace itinerary.Application.Assistant;

public interface IAssistantService
{
	/// <summary>The reply, in pieces, as the model writes it.</summary>
	IAsyncEnumerable<string> ReplyAsync(ChatRequest request, CancellationToken cancellationToken);
}
