namespace itinerary.Application.Assistant;

/// <summary>The AI provider cannot answer right now. The message is safe to show to the user.</summary>
public sealed class AssistantUnavailableException(string message, bool isRateLimit = false, Exception? inner = null)
	: Exception(message, inner)
{
	public bool IsRateLimit { get; } = isRateLimit;
}
