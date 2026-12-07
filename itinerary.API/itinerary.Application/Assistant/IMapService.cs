namespace itinerary.Application.Assistant;

public interface IMapService
{
	/// <summary>The best match for a place in India, or null if nothing matches.</summary>
	Task<Place?> FindAsync(string query, CancellationToken cancellationToken);

	/// <summary>The route between two places, or null if no route exists.</summary>
	Task<Route?> RouteAsync(Place from, Place to, TravelMode mode, CancellationToken cancellationToken);
}

public enum TravelMode
{
	Car,
	Bicycle,
	Walk,
}

public sealed record Place(string Address, double Latitude, double Longitude);

public sealed record Route(double DistanceKm, int Minutes, IReadOnlyList<string> Steps, string MapLink);
