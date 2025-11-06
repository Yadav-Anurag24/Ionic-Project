import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonIcon } from '@ionic/angular/standalone';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'ft-quick-card',
  standalone: true,
  imports: [CommonModule, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonIcon, RouterModule],
  template: `
  <ion-card [routerLink]="link" class="quick-card">
    <ion-card-header>
      <ion-card-title>
        <ion-icon [name]="icon" slot="start"></ion-icon>
        {{title}}
      </ion-card-title>
    </ion-card-header>
    <ion-card-content>
      <ng-content></ng-content>
    </ion-card-content>
  </ion-card>
  `,
  styles: [
    `.quick-card{ border-radius:16px; --background: linear-gradient(135deg, rgba(76,175,80,0.08), rgba(76,175,80,0.02)); }
     ion-card-title{ display:flex; gap:10px; align-items:center; font-weight:700; }
     ion-icon{ font-size:20px; color:var(--ion-color-primary); }
    `,
  ],
})
export class QuickCardComponent {
  @Input() title = '';
  @Input() icon = 'fitness';
  @Input() link = '/tabs/dashboard';
}
