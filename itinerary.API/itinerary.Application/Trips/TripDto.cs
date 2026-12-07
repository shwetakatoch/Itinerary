using itinerary.Domain.Trips;

namespace itinerary.Application.Trips;

public sealed record TripDto(Guid Id, string Title, string Destination, DateOnly StartDate, DateOnly EndDate)
{
	public static TripDto From(Trip trip) =>
		new(trip.Id, trip.Title, trip.Destination, trip.StartDate, trip.EndDate);
}
