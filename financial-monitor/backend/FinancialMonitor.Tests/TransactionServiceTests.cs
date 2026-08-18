using FinancialMonitor.Api.Hubss;
using FinancialMonitor.Api.Model;
using FinancialMonitor.Api.Service;
using FinancialMonitor.Api.Storag;
using Microsoft.AspNetCore.SignalR;
using Moq;
using FluentAssertions;

namespace FinancialMonitor.Tests;

public class TransactionServiceTests
{
    [Fact]
    public async Task AddTransaction_ShouldStoreTransaction()
    {
        var store = new Mock<ITransactionStore>();

        var hubClients = new Mock<IHubClients>();
        var clientProxy = new Mock<IClientProxy>();

        hubClients.Setup(x => x.All)
                  .Returns(clientProxy.Object);

        var hubContext = new Mock<IHubContext<TransactionHub>>();
        hubContext.Setup(x => x.Clients)
                  .Returns(hubClients.Object);

        var service = new TransactionService(
            store.Object,
            hubContext.Object);

        var transaction = new Transaction
        {
            TransactionId = Guid.NewGuid(),
            Amount = 100,
            Currency = "USD",
            Status = TransactionStatus.Completed,
            Timestamp = DateTime.UtcNow
        };

        await service.AddTransaction(transaction);

        store.Verify(
            x => x.Add(It.IsAny<Transaction>()),
            Times.Once);
    }

    [Fact]
    public void GetTransactions_ShouldReturnStoredTransactions()
    {
        var transactions = new List<Transaction>
        {
            new()
            {
                TransactionId = Guid.NewGuid(),
                Amount = 100,
                Currency = "USD",
                Status = TransactionStatus.Completed,
                Timestamp = DateTime.UtcNow
            }
        };

        var store = new Mock<ITransactionStore>();
        store.Setup(x => x.GetAll())
             .Returns(transactions);

        var hubClients = new Mock<IHubClients>();
        var hubContext = new Mock<IHubContext<TransactionHub>>();

        hubContext.Setup(x => x.Clients)
                  .Returns(hubClients.Object);

        var service = new TransactionService(
            store.Object,
            hubContext.Object);

        var result = service.GetTransactions();

        result.Should().HaveCount(1);
    }
}