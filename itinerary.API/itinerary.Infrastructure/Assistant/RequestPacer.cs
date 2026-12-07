namespace itinerary.Infrastructure.Assistant;

/// <summary>
/// The free map servers allow at most one request per second from a whole application,
/// so every map call waits its turn here. Registered as a singleton.
/// </summary>
internal sealed class RequestPacer(TimeProvider time)
{
	private static readonly TimeSpan Gap = TimeSpan.FromMilliseconds(1100);

	private readonly SemaphoreSlim _gate = new(1, 1);
	private DateTimeOffset _next;

	public async Task WaitTurnAsync(CancellationToken cancellationToken)
	{
		await _gate.WaitAsync(cancellationToken);
		try
		{
			var wait = _next - time.GetUtcNow();
			if (wait > TimeSpan.Zero)
			{
				await Task.Delay(wait, time, cancellationToken);
			}

			_next = time.GetUtcNow() + Gap;
		}
		finally
		{
			_gate.Release();
		}
	}
}
