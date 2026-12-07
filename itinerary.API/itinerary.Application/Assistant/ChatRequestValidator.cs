using FluentValidation;

namespace itinerary.Application.Assistant;

/// <summary>Size limits keep one request from using up the free daily quota.</summary>
public sealed class ChatRequestValidator : AbstractValidator<ChatRequest>
{
	public const int MaxMessages = 20;
	public const int MaxUserTextLength = 2_000;
	public const int MaxAssistantTextLength = 8_000;

	public ChatRequestValidator()
	{
		RuleFor(request => request.Messages)
			.Cascade(CascadeMode.Stop)
			.NotEmpty()
			.Must(messages => messages.Count <= MaxMessages)
			.WithMessage($"Send at most {MaxMessages} messages.")
			.Must(messages => messages.All(turn => turn is not null))
			.WithMessage("Messages cannot be null.")
			.Must(messages => messages[^1].Role == ChatTurn.User)
			.WithMessage("The last message must be from the user.");

		RuleForEach(request => request.Messages).ChildRules(turn =>
		{
			turn.RuleFor(t => t.Role).Must(role => role is ChatTurn.User or ChatTurn.Assistant)
				.WithMessage("Role must be 'user' or 'assistant'.");
			turn.RuleFor(t => t.Text).NotEmpty();
			turn.RuleFor(t => t.Text).MaximumLength(MaxUserTextLength).When(t => t.Role == ChatTurn.User);
			turn.RuleFor(t => t.Text).MaximumLength(MaxAssistantTextLength).When(t => t.Role == ChatTurn.Assistant);
		});
	}
}
