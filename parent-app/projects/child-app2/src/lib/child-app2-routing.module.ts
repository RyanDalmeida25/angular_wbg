import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ChildApp2HomeComponent } from './child-app2-home/child-app2-home';

const routes: Routes = [
  { path: '', component: ChildApp2HomeComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ChildApp2RoutingModule {}
