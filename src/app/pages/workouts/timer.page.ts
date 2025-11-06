import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonProgressBar } from '@ionic/angular/standalone';
import { StoreService } from '../../services/store.service';

@Component({
  selector: 'app-workout-timer',
  standalone: true,
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonProgressBar],
  templateUrl: './timer.page.html',
  styleUrls: ['./timer.page.scss'],
})
export class WorkoutTimerPage {
  route = inject(ActivatedRoute);
  store = inject(StoreService);

  workoutId = '';
  seconds = 0;
  total = 0;
  running = false;
  elapsed = 0;
  intervalRef: any;

  ngOnInit() {
    this.workoutId = this.route.snapshot.params['id'];
    const w = this.store.workouts().find((x) => x.id === this.workoutId);
    if (w) {
      this.total = w.duration * 60;
      this.seconds = this.total;
    }
  }

  toggle() {
    this.running = !this.running;
    if (this.running) this.run(); else clearInterval(this.intervalRef);
  }

  run() {
    this.intervalRef = setInterval(() => {
      if (this.seconds > 0) {
        this.seconds -= 1;
        this.elapsed += 1;
      } else {
        clearInterval(this.intervalRef);
        this.running = false;
        // mark complete
        this.store.completeWorkout(this.workoutId);
      }
    }, 1000);
  }

  stop() {
    clearInterval(this.intervalRef);
    this.running = false;
    this.seconds = this.total;
    this.elapsed = 0;
  }

  get formattedElapsed(){
    const s = this.elapsed;
    const m = Math.floor(s/60);
    const sec = s % 60;
    return `${m}m ${sec}s`;
  }

  get progress(){
    return (this.total && this.elapsed) ? (this.elapsed/this.total) : 0;
  }
}
