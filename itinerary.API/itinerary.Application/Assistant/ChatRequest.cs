namespace itinerary.Application.Assistant;

/// <summary>The whole conversation so far. The model remembers nothing between requests.</summary>
public sealed record ChatRequest(IReadOnlyList<ChatTurn> Messages);

/// <summary>One message. <paramref name="Role"/> is "user" or "assistant".</summary>
public sealed record ChatTurn(string Role, string Text)
{
	public const string User = "user";
	public const string Assistant = "assistant";
}
