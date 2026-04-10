import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { StockService, Stock } from './services/stock.service';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  stocks: Stock[] = [];

  constructor(
    private stockService: StockService,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.stockService.getStockStream().subscribe((data) => {
        this.stocks = data;
      });
    }
  }

  trackByName(index: number, item: Stock) {
    return item.stockName;
  }
}
