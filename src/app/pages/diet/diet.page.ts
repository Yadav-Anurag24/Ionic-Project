import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton, IonInput } from '@ionic/angular/standalone';
import { StoreService, Meal } from '../../services/store.service';

@Component({
  selector: 'app-diet',
  standalone: true,
  imports: [CommonModule, FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton, IonInput],
  templateUrl: './diet.page.html',
  styleUrls: ['./diet.page.scss'],
})
export class DietPage {
  store = inject(StoreService);

  name = '';
  calories = 0;

  addMeal(slot = 'today') {
    if (!this.name) return;
    const meal: Meal = { id: Date.now().toString(), name: this.name, calories: this.calories };
    this.store.addMeal(slot, meal);
    this.name = '';
    this.calories = 0;
  }

  get totalToday(){
    try{
      return (this.store.meals()['today'] || []).reduce((s:number,m:Meal)=>s+m.calories,0);
    }catch(e){
      return 0;
    }
  }
}
