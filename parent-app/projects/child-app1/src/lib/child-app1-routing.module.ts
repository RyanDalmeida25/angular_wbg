import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ChildApp1HomeComponent } from './child-app1-home/child-app1-home';

const routes: Routes = [
  { path: '', component: ChildApp1HomeComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ChildApp1RoutingModule {}
