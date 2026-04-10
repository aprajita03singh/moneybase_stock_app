import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { CommonModule } from '@angular/common';
import { StockCardComponent } from './components/stock-card/stock-card.component';
import { provideHttpClient, withFetch } from '@angular/common/http';

@NgModule({
  declarations: [AppComponent, StockCardComponent],
  imports: [
    BrowserModule,
    FormsModule,
    CommonModule,
  ],
  providers: [
    provideHttpClient(withFetch()),
  ],

  bootstrap: [AppComponent],
})
export class AppModule { }
