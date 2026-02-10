import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from "./page/nav/nav";
import { Footer } from "./page/footer/footer";
import { ContactInfo } from "./page/contact-info/contact-info";
import { FormsModule } from '@angular/forms';

interface Customer{
  name:string;
  age:number;
  address:string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Nav, Footer, ContactInfo, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('demo-smd-app');

  customer:Customer = {
    name:'',
    age:0,
    address:''
  }
  
  name: string = "Shanuka Upendra";
  quantity: number = 1;
  unitPrice: number = 500;
}
