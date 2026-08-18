using FinancialMonitor.Api.Model;

namespace FinancialMonitor.Api.Storag
{
   

    public class InMemoryTransactionStore : ITransactionStore
    {
        private readonly List<Transaction> _transactions = new();

        public void Add(Transaction transaction)
        {
            _transactions.Add(transaction);
        }

        public IReadOnlyCollection<Transaction> GetAll()
        {
            return _transactions.AsReadOnly();
        }
    }

}
