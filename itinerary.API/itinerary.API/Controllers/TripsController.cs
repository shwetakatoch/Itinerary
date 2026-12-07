using itinerary.Application.Trips;
using Microsoft.AspNetCore.Mvc;

namespace itinerary.API.Controllers;

[ApiController]
[Route("api/trips")]
public sealed class TripsController(ITripService trips) : ControllerBase
{
	[HttpGet]
	public async Task<ActionResult<IReadOnlyList<TripDto>>> List(CancellationToken cancellationToken) =>
		Ok(await trips.ListAsync(cancellationToken));

	[HttpGet("{id:guid}")]
	[ProducesResponseType(StatusCodes.Status404NotFound)]
	public async Task<ActionResult<TripDto>> Get(Guid id, CancellationToken cancellationToken)
	{
		var trip = await trips.GetAsync(id, cancellationToken);

		return trip is null ? NotFound() : trip;
	}

	[HttpPost]
	[ProducesResponseType(StatusCodes.Status201Created)]
	[ProducesResponseType(StatusCodes.Status400BadRequest)]
	public async Task<ActionResult<TripDto>> Create(CreateTripRequest request, CancellationToken cancellationToken)
	{
		var trip = await trips.CreateAsync(request, cancellationToken);

		return CreatedAtAction(nameof(Get), new { id = trip.Id }, trip);
	}

	[HttpDelete("{id:guid}")]
	[ProducesResponseType(StatusCodes.Status204NoContent)]
	[ProducesResponseType(StatusCodes.Status404NotFound)]
	public async Task<IActionResult> Delete(Guid id, CancellationToken cancellationToken) =>
		await trips.DeleteAsync(id, cancellationToken) ? NoContent() : NotFound();
}
