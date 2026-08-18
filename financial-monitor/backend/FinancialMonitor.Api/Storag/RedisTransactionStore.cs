using System.Text.Json;
using FinancialMonitor.Api.Model;
using StackExchange.Redis;

namespace FinancialMonitor.Api.Storag;

public class RedisTransactionStore : ITransactionStore
{
    private const string TransactionsKey = "transactions";

    private readonly IDatabase _database;

    public RedisTransactionStore(
        IConnectionMultiplexer redis)
    {
        _database = redis.GetDatabase();
    }

    public void Add(Transaction transaction)
    {
        var json =
            JsonSerializer.Serialize(transaction);

        _database.ListRightPush(
            TransactionsKey,
            json);
    }

    public IReadOnlyCollection<Transaction> GetAll()
    {
        var values =
            _database.ListRange(
                TransactionsKey);

        return values
            .Select(x =>
                JsonSerializer.Deserialize<Transaction>(
                    x!
                )!)
            .ToList();
    }
}