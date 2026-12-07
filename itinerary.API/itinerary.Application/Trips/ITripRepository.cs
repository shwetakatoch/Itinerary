using itinerary.Domain.Trips;

namespace itinerary.Application.Trips;

/// <summary>Persistence contract for trips. Implemented in the Infrastructure project.</summary>
public interface ITripRepository
{
	Task<IReadOnlyList<Trip>> ListAsync(CancellationToken cancellationToken);
	Task<Trip?> FindAsync(Guid id, CancellationToken cancellationToken);
	Task AddAsync(Trip trip, CancellationToken cancellationToken);
	Task RemoveAsync(Trip trip, CancellationToken cancellationToken);
}
