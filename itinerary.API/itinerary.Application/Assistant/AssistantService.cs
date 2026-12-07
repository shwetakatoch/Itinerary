using System.Globalization;
using System.Runtime.CompilerServices;
using FluentValidation;
using Microsoft.Extensions.AI;

namespace itinerary.Application.Assistant;

/// <summary>
/// Talks to the model through <see cref="IChatClient"/>, so it does not know which AI provider is used.
/// </summary>
public sealed class AssistantService(
	IChatClient chatClient,
	IValidator<ChatRequest> validator,
	TimeProvider time,
	TravelTools tools)
	: IAssistantService
{
	public async IAsyncEnumerable<string> ReplyAsync(
		ChatRequest request,
		[EnumeratorCancellation] CancellationToken cancellationToken)
	{
		await validator.ValidateAndThrowAsync(request, cancellationToken);

		List<ChatMessage> messages =
		[
			new(ChatRole.System, SystemPrompt()),
			.. request.Messages.Select(turn => new ChatMessage(
				turn.Role == ChatTurn.User ? ChatRole.User : ChatRole.Assistant,
				turn.Text)),
		];

		var options = new ChatOptions { Tools = tools.All() };

		await foreach (var update in chatClient.GetStreamingResponseAsync(messages, options, cancellationToken))
		{
			if (update.Text.Length > 0)
			{
				yield return update.Text;
			}
		}
	}

	/// <summary>Standing instructions the model reads before the conversation.</summary>
	private string SystemPrompt()
	{
		var today = time.GetUtcNow().ToOffset(TimeSpan.FromHours(5.5)).ToString("dddd, d MMMM yyyy", CultureInfo.InvariantCulture);

		return $"""
			You are the travel assistant inside "itinerary", a trip planning app for travel in India.
			Today is {today} (India time).

			Help with places to visit, local food, activities, day plans, getting around, packing and budgets.
			Give prices in Indian rupees (₹). If the question is not about travel, say briefly that you only help with trips.

			For weather, call {TravelTools.Weather} instead of guessing. It covers today and the next 15 days.
			For later dates, describe the usual weather for that season and say it is not a forecast.

			For distance, travel time or directions, call {TravelTools.Directions}. Start from where the traveller
			is staying, and ask for that if you do not know it. Say which places the map matched, include the
			map link, and note that the time does not include traffic. When asked how to get somewhere, also
			list the main steps of the route as a short numbered list, using only the roads the tool returned.

			The route tool covers car, bicycle and walking only. For bus, metro and train give general advice
			and say it should be verified.

			You cannot look up anything else: no live traffic, crowd levels, prices or opening hours.
			When you mention any of these, say it is a general estimate the traveller should check.

			Keep answers short and easy to scan. If you need the destination, dates or budget, ask for them.
			""";
	}
}
