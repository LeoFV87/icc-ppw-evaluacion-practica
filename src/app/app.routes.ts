import { Routes } from '@angular/router';
import { HomePage } from './features/homePage/homePage';
import { FormularioPage } from './features/login/formularios/formularioPage';

export const routes: Routes = [


  {
    path: '',
    component: FormularioPage

  },

    {
    path: 'home',
    component: HomePage

  }
  

];
