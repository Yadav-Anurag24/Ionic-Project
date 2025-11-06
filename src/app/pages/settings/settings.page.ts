import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonInput, IonToggle, IonButton } from '@ionic/angular/standalone';
import { StoreService } from '../../services/store.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonInput, IonToggle, IonButton],
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
})
export class SettingsPage {
  store = inject(StoreService);
  auth = inject(AuthService);

  dark = false;
  editable: any = {};

  ngOnInit(){
    this.editable = { ...this.store.profile() };
  }

  save() {
    this.store.updateProfile(this.editable);
    alert('Profile saved');
  }

  toggleDark() {
    this.dark = !this.dark;
    document.body.classList.toggle('dark', this.dark);
  }
}
