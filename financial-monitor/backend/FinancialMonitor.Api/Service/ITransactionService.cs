using FinancialMonitor.Api.Hubss;
using FinancialMonitor.Api.Model;
using FinancialMonitor.Api.Storag;
using Microsoft.AspNetCore.SignalR;
using StackExchange.Redis;

namespace FinancialMonitor.Api.Service
{

    public interface ITransactionService
    {
       
        Task AddTransaction(Transaction transaction);

        IReadOnlyCollection<Transaction> GetTransactions();
    }
    

    public class TransactionService : ITransactionService
    {

        private readonly ITransactionStore _store;
        private readonly IHubContext<TransactionHub> _hubContext;

        public TransactionService(InMemoryTransactionStore store)
        {
            _store = store;
        }

        public TransactionService(
       ITransactionStore store,
       IHubContext<TransactionHub> hubContext)
        {
            _store = store;
            _hubContext = hubContext;
        }


        public async Task AddTransaction(Transaction transaction)
        {
            _store.Add(transaction);

            await _hubContext.Clients.All.SendAsync(
                "TransactionReceived",
                transaction);
        }

        public IReadOnlyCollection<Transaction> GetTransactions()
        {
            return _store.GetAll();
        }
    }

}
