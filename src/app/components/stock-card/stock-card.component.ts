import { Component, Input } from '@angular/core';
import { Stock } from '../../services/stock.service';

@Component({
  selector: 'app-stock-card',
  standalone: false,
  templateUrl: './stock-card.component.html',
  styleUrls: ['./stock-card.component.scss'],
})
export class StockCardComponent {
  @Input() _stock!: Stock;
  previousPrice!: number;
  isActive = true;

  @Input()
  set stock(value: Stock) {
    if (!this.isActive && this._stock) {
      return;
    }

    if (this._stock) {
      this.previousPrice = this._stock.stockPrice;
    } else {
      this.previousPrice = value.stockPrice;
    }

    this._stock = value;
  }

  get stock(): Stock {
    return this._stock;
  }

  toggle() {
    this.isActive = !this.isActive;
  }

  get status() {
    if (!this.isActive) return 'grey';
    if (this.stock.stockPrice > this.previousPrice) return 'green';
    if (this.stock.stockPrice < this.previousPrice) return 'red';
    return '';
  }
}
