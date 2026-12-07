using itinerary.Domain.Common;

namespace itinerary.Domain.Trips;

public sealed class Trip : Entity
{
	public const int TitleMaxLength = 100;
	public const int DestinationMaxLength = 100;

	public string Title { get; private set; }
	public string Destination { get; private set; }
	public DateOnly StartDate { get; private set; }
	public DateOnly EndDate { get; private set; }
	public DateTimeOffset CreatedAtUtc { get; private set; }

	private Trip(string title, string destination, DateOnly startDate, DateOnly endDate, DateTimeOffset createdAtUtc)
	{
		Title = title;
		Destination = destination;
		StartDate = startDate;
		EndDate = endDate;
		CreatedAtUtc = createdAtUtc;
	}

	public static Trip Create(string title, string destination, DateOnly startDate, DateOnly endDate, DateTimeOffset createdAtUtc)
	{
		if (endDate < startDate)
		{
			throw new DomainException("A trip cannot end before it starts.");
		}

		return new Trip(
			Required(title, TitleMaxLength, nameof(Title)),
			Required(destination, DestinationMaxLength, nameof(Destination)),
			startDate,
			endDate,
			createdAtUtc);
	}

	private static string Required(string value, int maxLength, string name)
	{
		if (string.IsNullOrWhiteSpace(value))
		{
			throw new DomainException($"{name} is required.");
		}

		var trimmed = value.Trim();

		return trimmed.Length <= maxLength
			? trimmed
			: throw new DomainException($"{name} cannot exceed {maxLength} characters.");
	}
}
