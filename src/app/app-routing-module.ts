import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { User } from './users';
import { FormGroup } from '@angular/forms';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
  title = 'webform';

  
}
 
