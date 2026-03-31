import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { FooterComponent } from './components/footer/footer.component';
import { LogGuard } from './guards/log.guard';

export const appRoutes: Routes = [
  {
    path: '',
    component: HomeComponent,
    canActivate: [LogGuard]
  },
  {
    path: '',
    outlet: 'footer',
    component: FooterComponent
  }
];