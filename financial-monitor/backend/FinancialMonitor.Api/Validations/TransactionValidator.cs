using FinancialMonitor.Api.Model;
using FluentValidation;

namespace FinancialMonitor.Api.Validations;

public class TransactionValidator : AbstractValidator<Transaction>
{
    public TransactionValidator()
    {
        RuleFor(x => x.TransactionId)
            .NotEmpty();

        RuleFor(x => x.Amount)
            .GreaterThan(0);

        RuleFor(x => x.Currency)
            .NotEmpty()
            .Length(3);

        RuleFor(x => x.Timestamp)
            .NotEmpty();
    }
}