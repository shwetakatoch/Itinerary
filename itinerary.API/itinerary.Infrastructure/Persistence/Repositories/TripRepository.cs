using itinerary.Application.Trips;
using itinerary.Domain.Trips;
using Microsoft.EntityFrameworkCore;

namespace itinerary.Infrastructure.Persistence.Repositories;

internal sealed class TripRepository(AppDbContext db) : ITripRepository
{
	public async Task<IReadOnlyList<Trip>> ListAsync(CancellationToken cancellationToken) =>
		await db.Trips.AsNoTracking().OrderBy(trip => trip.StartDate).ToListAsync(cancellationToken);

	public Task<Trip?> FindAsync(Guid id, CancellationToken cancellationToken) =>
		db.Trips.FirstOrDefaultAsync(trip => trip.Id == id, cancellationToken);

	public async Task AddAsync(Trip trip, CancellationToken cancellationToken)
	{
		db.Trips.Add(trip);
		await db.SaveChangesAsync(cancellationToken);
	}

	public async Task RemoveAsync(Trip trip, CancellationToken cancellationToken)
	{
		db.Trips.Remove(trip);
		await db.SaveChangesAsync(cancellationToken);
	}
}
