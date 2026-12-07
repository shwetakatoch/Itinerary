namespace itinerary.Application.Trips;

public interface ITripService
{
	Task<IReadOnlyList<TripDto>> ListAsync(CancellationToken cancellationToken);
	Task<TripDto?> GetAsync(Guid id, CancellationToken cancellationToken);
	Task<TripDto> CreateAsync(CreateTripRequest request, CancellationToken cancellationToken);
	Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken);
}
