import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Signin } from './signin/signin';

@Component({
  imports: [RouterOutlet, Signin],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-tutorial');
  name="Katwa";
  isAdmin= true;
  getUser(){
    return "manan"
  };

  titles= signal('angular-tutorial-signal');
}
