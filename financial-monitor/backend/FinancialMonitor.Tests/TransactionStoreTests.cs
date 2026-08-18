using FinancialMonitor.Api.Model;
using FinancialMonitor.Api.Storag;
using FluentAssertions;

namespace FinancialMonitor.Tests;

public class TransactionStoreTests
{
    [Fact]
    public void Add_ShouldStoreTransaction()
    {
        // Arrange
        var store = new InMemoryTransactionStore();

        var transaction = new Transaction
        {
            TransactionId = Guid.NewGuid(),
            Amount = 100,
            Currency = "USD",
            Status = TransactionStatus.Completed,
            Timestamp = DateTime.UtcNow
        };

        // Act
        store.Add(transaction);

        // Assert
        store.GetAll().Should().ContainSingle();
    }

    [Fact]
    public void GetAll_ShouldReturnAllTransactions()
    {
        // Arrange
        var store = new InMemoryTransactionStore();

        store.Add(new Transaction
        {
            TransactionId = Guid.NewGuid(),
            Amount = 100,
            Currency = "USD",
            Status = TransactionStatus.Completed,
            Timestamp = DateTime.UtcNow
        });

        store.Add(new Transaction
        {
            TransactionId = Guid.NewGuid(),
            Amount = 200,
            Currency = "EUR",
            Status = TransactionStatus.Pending,
            Timestamp = DateTime.UtcNow
        });

        // Act
        var result = store.GetAll();

        // Assert
        result.Should().HaveCount(2);
    }
}