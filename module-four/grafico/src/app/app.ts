import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Chart} from 'chart.js/auto';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {

ngOnInit(): void {
  const dados = [
   { categoria : 'eletronicos', valor:10 },
   { categoria : 'rouapas', valor:25 },
   { categoria : 'decoração', valor:40 },
   { categoria : 'ferramenta', valor:5 },
   { categoria : 'acesorios', valor:55 },
   { categoria : 'Eletronicos', valor:28},
  ]
  
  const labels = dados.map(v=> v.categoria)
  const valors = dados.map(v=> v.valor)
  
  new Chart('barChart',{
    type:'bar',
    data:{
      labels: labels,
      datasets : [
        {
        label: 'Categorias mais Vendidas',
        data: valors,
        backgroundColor:' rgba(31,82,146,0.6)'      
        }
      ]
    },
    options:{
      responsive : true,
      scales: 
      {
        y:{
          beginAtZero: true 
        }
      }
    }
  });
}
  
}
