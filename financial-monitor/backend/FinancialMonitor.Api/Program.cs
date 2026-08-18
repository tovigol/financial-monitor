
using FinancialMonitor.Api.Hubss;
using FinancialMonitor.Api.Service;
using FinancialMonitor.Api.Storag;
using FinancialMonitor.Api.Validations;
using FluentValidation;
using FluentValidation.AspNetCore;
using Microsoft.AspNetCore.OpenApi;
using StackExchange.Redis;


var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
    {
        policy
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials()
            .WithOrigins("http://localhost:5173");
    });
});


builder.Services.AddSingleton<
    ITransactionStore,
    RedisTransactionStore>();
// Add services to the container.



builder.Services.AddControllers();
var redisConnection =
    builder.Configuration.GetValue<string>("RedisConnection")
    ?? "redis:6379";

builder.Services.AddSingleton<IConnectionMultiplexer>(
    ConnectionMultiplexer.Connect(redisConnection));


builder.Services.AddSignalR();


builder.Services.AddScoped<ITransactionService, TransactionService>();
builder.Services.AddFluentValidationAutoValidation();
builder.Services.AddValidatorsFromAssemblyContaining<TransactionValidator>();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseAuthorization();
app.UseCors("Frontend");

app.MapControllers();
app.MapHub<TransactionHub>("/transactionHub");
app.UseMiddleware<ErrorHandlingMiddleware>();
app.Run();
