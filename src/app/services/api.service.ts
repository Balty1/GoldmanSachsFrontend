import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { MutualFund } from '../models/mutual-fund.model';
import { InvestmentResult } from '../models/investment-result.model';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly mutualFundsApiUrl = 'http://localhost:8080/api';
  private readonly futureValueApiUrl = 'http://localhost:8081/api';

  constructor(private http: HttpClient) {}

  getMutualFunds() {
    return this.http.get<MutualFund[]>(`${this.mutualFundsApiUrl}/mutual-funds`);
  }

  calculateFutureValue(ticker: string, principal: number, years: number) {
    return this.http.get<InvestmentResult>(`http://localhost:8081/api/future-value`, {
      params: {
        ticker: ticker,
        principal: principal.toString(),
        years: years.toString(),
      },
    });
  }
}

// Final
