using FinancialMonitor.Api.Model;
using FinancialMonitor.Api.Service;
using FinancialMonitor.Api.Storag;

namespace FinancialMonitor.Tests.Service;

public class TransactionServiceTests
{
    [Fact]
    public void AddTransaction_ShouldStoreTransaction()
    {
        // Arrange
        var store = new InMemoryTransactionStore();
        var service = new TransactionService(store);

        var transaction = new Transaction
        {
            TransactionId = Guid.NewGuid(),
            Amount = 1500.50m,
            Currency = "USD",
            Status = TransactionStatus.Completed,
            Timestamp = DateTime.UtcNow
        };

        // Act
        service.AddTransaction(transaction);

        // Assert
        var transactions = service.GetTransactions();

        Assert.Single(transactions);
        Assert.Contains(transaction, transactions);
    }
}