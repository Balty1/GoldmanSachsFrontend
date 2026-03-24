//import { Component, OnInit, NgZone } from '@angular/core';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MutualFund } from './models/mutual-fund.model';
import { InvestmentResult } from './models/investment-result.model';
import { ApiService } from './services/api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class AppComponent implements OnInit {
  mutualFunds: MutualFund[] = [];
  selectedFund: MutualFund | null = null;
  principal: number = 0;
  years: number = 0;
  investmentResult: InvestmentResult | null = null;
  isLoading: boolean = false;
  errorMessage: string = '';

  //constructor(private apiService: ApiService, private ngZone: NgZone) {}
  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef,) {}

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
    this.errorMessage = '';
    this.investmentResult = null;

    this.apiService
      .calculateFutureValue(this.selectedFund.ticker, this.principal, this.years)
      .subscribe({
        next: (result) => {
          console.log('SUCCESS result:', result);
          this.investmentResult = result;
          this.errorMessage = '';
          this.isLoading = false;
          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error('ERROR from calculateFutureValue:', error);
          this.errorMessage = 'Failed to calculate future value.';
          this.isLoading = false;
          this.cdr.detectChanges();
        },
      });
    /*
    this.apiService
      .calculateFutureValue(this.selectedFund.ticker, this.principal, this.years)
      .subscribe({
        next: (result) => {
          this.ngZone.run(() => {
            console.log('SUCCESS result:', result);
            this.investmentResult = result;
            this.errorMessage = '';
            this.isLoading = false;
          });
        },
        error: (error) => {
          this.ngZone.run(() => {
            console.error('ERROR from calculateFutureValue:', error);
            this.errorMessage = 'Failed to calculate future value.';
            this.isLoading = false;
          });
        },
      });*/
    /*
    this.apiService
      .calculateFutureValue(this.selectedFund.ticker, this.principal, this.years)
      .subscribe({
        next: (result) => {
          console.log('SUCCESS result:', result);
          this.investmentResult = result;
          this.errorMessage = '';
          this.isLoading = false;
        },
        error: (error) => {
          console.error('ERROR from calculateFutureValue:', error);
          this.errorMessage = 'Failed to calculate future value.';
          this.isLoading = false;
        },
      });*/
  }
}
