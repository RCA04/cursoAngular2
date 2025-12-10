import { Routes } from '@angular/router';
import {Cadastro} from './components/cadastro/cadastro'
import {Consulta} from './components/consulta/consulta'

export const routes: Routes = [
{path: 'Cadastro', component: Cadastro},
{path: 'Consulta', component: Consulta}
];
