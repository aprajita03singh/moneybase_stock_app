import { Injectable } from '@angular/core';
import { interval, Observable, of } from 'rxjs';
import { switchMap, map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';

export interface Stock {
  stockName: string;
  stockPrice: number;
  stockHigh: number;
  stockLow: number;
  stockWeek52High: number;
  stockWeek52Low: number;
}

@Injectable({ providedIn: 'root' })
export class StockService {
  private stocks: Stock[] = [
    {
      stockName: 'Apple',
      stockPrice: 150,
      stockHigh: 155,
      stockLow: 145,
      stockWeek52High: 180,
      stockWeek52Low: 120,
    },
    {
      stockName: 'Tesla',
      stockPrice: 250,
      stockHigh: 260,
      stockLow: 240,
      stockWeek52High: 300,
      stockWeek52Low: 200,
    },
    {
      stockName: 'Microsoft',
      stockPrice: 300,
      stockHigh: 310,
      stockLow: 290,
      stockWeek52High: 350,
      stockWeek52Low: 250,
    },
    {
      stockName: 'Google',
      stockPrice: 2800,
      stockHigh: 2850,
      stockLow: 2750,
      stockWeek52High: 3000,
      stockWeek52Low: 2400,
    },
  ];

  private useApi = false;

  constructor(private http: HttpClient) {}

  getStockStream(): Observable<Stock[]> {
    return interval(2000).pipe(
      switchMap(() => {
        return this.useApi ? this.getFormApi() : this.getMockData();
      })
    );
  }

  getMockData(): Observable<Stock[]> {
    return of(
      this.stocks.map((stock) => ({
        ...stock,
        stockPrice: +(stock.stockPrice + (Math.random() * 10 - 5)).toFixed(2),
      }))
    );
  }

  getFormApi(): Observable<Stock[]> {
    const symbols = ['AAPL', 'TSLA', 'MSFT', 'GOOGL'];

    return this.http.get<any[]>(`https://finance.yahoo.com/`).pipe(
      map((data: any) => {
        return this.stocks.map((stock, index) => ({
          ...stock,
          stockPrice: data.c || stock.stockPrice,
        }));
      })
    );
  }
}
