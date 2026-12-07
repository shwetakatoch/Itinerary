using FluentValidation;
using itinerary.Domain.Trips;

namespace itinerary.Application.Trips;

public sealed class TripService(
	ITripRepository repository,
	IValidator<CreateTripRequest> createValidator,
	TimeProvider timeProvider) : ITripService
{
	public async Task<IReadOnlyList<TripDto>> ListAsync(CancellationToken cancellationToken)
	{
		var trips = await repository.ListAsync(cancellationToken);

		return [.. trips.Select(TripDto.From)];
	}

	public async Task<TripDto?> GetAsync(Guid id, CancellationToken cancellationToken)
	{
		var trip = await repository.FindAsync(id, cancellationToken);

		return trip is null ? null : TripDto.From(trip);
	}

	public async Task<TripDto> CreateAsync(CreateTripRequest request, CancellationToken cancellationToken)
	{
		await createValidator.ValidateAndThrowAsync(request, cancellationToken);

		var trip = Trip.Create(
			request.Title,
			request.Destination,
			request.StartDate,
			request.EndDate,
			timeProvider.GetUtcNow());

		await repository.AddAsync(trip, cancellationToken);

		return TripDto.From(trip);
	}

	public async Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken)
	{
		var trip = await repository.FindAsync(id, cancellationToken);

		if (trip is null)
		{
			return false;
		}

		await repository.RemoveAsync(trip, cancellationToken);

		return true;
	}
}
