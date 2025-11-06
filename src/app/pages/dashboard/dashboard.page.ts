import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonProgressBar, IonButton } from '@ionic/angular/standalone';
import { StoreService } from '../../services/store.service';
import { QuickCardComponent } from '../../components/quick-card/quick-card.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonProgressBar, IonButton, QuickCardComponent],
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
})
export class DashboardPage {
  store = inject(StoreService);

  get stats() {
    return this.store.stats();
  }
}
