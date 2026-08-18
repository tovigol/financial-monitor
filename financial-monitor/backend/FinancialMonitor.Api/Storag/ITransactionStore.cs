using FinancialMonitor.Api.Model;

namespace FinancialMonitor.Api.Storag
{  
    public interface ITransactionStore
    {
        void Add(Transaction transaction);

        IReadOnlyCollection<Transaction> GetAll();
    }

}
