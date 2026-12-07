namespace itinerary.Application.Trips;

public sealed record CreateTripRequest(string Title, string Destination, DateOnly StartDate, DateOnly EndDate);
