using FinancialMonitor.Api.Model;
using FinancialMonitor.Api.Validations;
using FluentAssertions;

namespace FinancialMonitor.Tests;

public class TransactionValidatorTests
{
    [Fact]
    public void Should_Fail_When_Amount_Is_Zero()
    {
        // Arrange
        var validator = new TransactionValidator();

        var transaction = new Transaction
        {
            TransactionId = Guid.NewGuid(),
            Amount = 0,
            Currency = "USD",
            Status = TransactionStatus.Completed,
            Timestamp = DateTime.UtcNow
        };

        // Act
        var result = validator.Validate(transaction);

        // Assert
        result.IsValid.Should().BeFalse();
    }

    [Fact]
    public void Should_Fail_When_Currency_Is_Empty()
    {
        // Arrange
        var validator = new TransactionValidator();

        var transaction = new Transaction
        {
            TransactionId = Guid.NewGuid(),
            Amount = 100,
            Currency = "",
            Status = TransactionStatus.Completed,
            Timestamp = DateTime.UtcNow
        };

        // Act
        var result = validator.Validate(transaction);

        // Assert
        result.IsValid.Should().BeFalse();
    }

    [Fact]
    public void Should_Pass_When_Transaction_Is_Valid()
    {
        // Arrange
        var validator = new TransactionValidator();

        var transaction = new Transaction
        {
            TransactionId = Guid.NewGuid(),
            Amount = 100,
            Currency = "USD",
            Status = TransactionStatus.Completed,
            Timestamp = DateTime.UtcNow
        };

        // Act
        var result = validator.Validate(transaction);

        // Assert
        result.IsValid.Should().BeTrue();
    }
}