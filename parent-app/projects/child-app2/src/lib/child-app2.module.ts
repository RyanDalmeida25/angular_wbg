import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChildApp2RoutingModule } from './child-app2-routing.module';
import { ChildApp2HomeComponent } from './child-app2-home/child-app2-home';

@NgModule({
  imports: [
    CommonModule,
    ChildApp2HomeComponent,
    ChildApp2RoutingModule
  ]
})
export class ChildApp2Module {
  constructor() {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/child-app2/styles.css'; // served path
    document.head.appendChild(link);
  }
}
