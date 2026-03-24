import { Component, OnInit } from '@angular/core';
import { CommonModule} from '@angular/common';
import { FormsModule} from '@angular/forms';
import { MutualFund } from './models/mutual-fund.model';
import { InvestmentResult } from './models/investment-result.model';
import { ApiService } from './services/api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  mutualFunds: MutualFund[] = [];
  selectedFund: MutualFund | null = null;
  principal: number = 0;
  years: number = 0;
  investmentResult: InvestmentResult | null = null;
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.fetchMutualFunds();
  }

  /*fetchMutualFunds() {
    this.isLoading = true;
    this.apiService.getMutualFunds().subscribe(
      (funds) => {
        this.mutualFunds = funds;
        this.selectedFund = funds[0];
        this.isLoading = false;
      },
      (error) => {
        this.errorMessage = 'Failed to fetch mutual funds.';
        this.isLoading = false;
      },
    );
  }*/

  /**fetchMutualFunds(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.apiService.getMutualFunds().subscribe({
      next: (funds: MutualFund[]) => {
        this.mutualFunds = funds;
        if (funds.length > 0) {
          this.selectedFund = funds[0];
        }
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to fetch mutual funds.';
        this.isLoading = false;
      },
    });
  }*/

  fetchMutualFunds(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.apiService.getMutualFunds().subscribe({
      next: (funds: MutualFund[]) => {
        this.mutualFunds = funds;
        if (funds.length > 0) {
          this.selectedFund = funds[0];
        }
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to fetch mutual funds.';
        this.isLoading = false;
      },
    });
  }

  calculateFutureValue() {
    if (!this.selectedFund || this.principal <= 0 || this.years <= 0) {
      this.errorMessage = 'Please complete all fields with valid values.';
      return;
    }

    this.isLoading = true;
    this.apiService
      .calculateFutureValue(this.selectedFund.ticker, this.principal, this.years)
      .subscribe({
        next: (result) => {
          this.investmentResult = result;
          this.isLoading = false;
        },
        error: () => {
          this.errorMessage = 'Failed to calculate future value.';
          this.isLoading = false;
        },
      });
  }
}
