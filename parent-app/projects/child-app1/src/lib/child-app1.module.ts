import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChildApp1RoutingModule } from './child-app1-routing.module';
import { ChildApp1HomeComponent } from './child-app1-home/child-app1-home';

@NgModule({
  imports: [
    CommonModule,
    ChildApp1HomeComponent,
    ChildApp1RoutingModule
  ]
})
export class ChildApp1Module {
  constructor() {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/child-app1/styles.css'; // served path
    document.head.appendChild(link);
  }
}
