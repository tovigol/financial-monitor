using FinancialMonitor.Api.Model;
using FinancialMonitor.Api.Service;

using Microsoft.AspNetCore.Mvc;

namespace FinancialMonitor.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TransactionsController : ControllerBase
{
    private readonly ITransactionService _transactionService;

    public TransactionsController(ITransactionService transactionService)
    {
        _transactionService = transactionService;
    }

    [HttpPost]
    public async Task<IActionResult> Create(Transaction transaction)
    {
        await _transactionService.AddTransaction(transaction);

        return Ok(transaction);
    }
    [HttpGet]
    public IActionResult GetAll()
    {
        return Ok(_transactionService.GetTransactions());
    }
}