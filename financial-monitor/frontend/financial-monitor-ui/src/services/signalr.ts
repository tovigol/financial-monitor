import * as signalR from "@microsoft/signalr";

export const connection = new signalR.HubConnectionBuilder()
  .withUrl("http://localhost:5183/transactionHub")
  .withAutomaticReconnect()
  .build();