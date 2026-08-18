using FinancialMonitor.Api.Model;
using FinancialMonitor.Api.Validations;

namespace FinancialMonitor.Tests.Validations;

public class TransactionValidatorTests
{
    private readonly TransactionValidator _validator = new();

    [Fact]
    public void Should_Pass_For_Valid_Transaction()
    {
        var transaction = new Transaction
        {
            TransactionId = Guid.NewGuid(),
            Amount = 1500.50m,
            Currency = "USD",
            Status = TransactionStatus.Completed,
            Timestamp = DateTime.UtcNow
        };

        var result = _validator.Validate(transaction);

        Assert.True(result.IsValid);
    }

    [Fact]
    public void Should_Fail_When_Amount_Is_Zero()
    {
        var transaction = new Transaction
        {
            TransactionId = Guid.NewGuid(),
            Amount = 0,
            Currency = "USD",
            Status = TransactionStatus.Completed,
            Timestamp = DateTime.UtcNow
        };

        var result = _validator.Validate(transaction);

        Assert.False(result.IsValid);

    }
}