import { Component, inject, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NxWelcome } from './nx-welcome';
import { Hello } from './hello';
import { first } from 'rxjs/internal/operators/first';

@Component({
  imports: [NxWelcome, RouterModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  protected title = 'frontend';
  private helloService = inject(Hello);

  ngOnInit() {
    this.helloService.getHello().pipe(first()).subscribe((message) => {
      console.log(message.customMessage);
    });
  }

}
