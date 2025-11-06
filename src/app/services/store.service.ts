import { Injectable, signal, Signal } from '@angular/core';

export interface Workout {
  id: string;
  category: string;
  title: string;
  duration: number; // minutes
  calories: number;
}

export interface Meal {
  id: string;
  name: string;
  calories: number;
}

export interface Profile {
  name: string;
  age?: number;
  weight?: number;
  height?: number;
  goal?: string;
}

@Injectable({ providedIn: 'root' })
export class StoreService {
  private STORAGE_KEY = 'fittrack_pro_store_v1';

  public workouts = signal<Workout[]>([]);
  public meals = signal<Record<string, Meal[]>>({}); // meals per day key
  public profile = signal<Profile>({ name: 'Guest' });
  public stats = signal({ steps: 0, calories: 0, activeMinutes: 0 });

  constructor() {
    this.load();
    // preload some demo workouts if empty
    if (this.workouts().length === 0) {
      this.workouts.set([
        { id: 'w1', category: 'Chest', title: 'Bench Press', duration: 30, calories: 220 },
        { id: 'w2', category: 'Back', title: 'Pull Ups', duration: 20, calories: 150 },
        { id: 'w3', category: 'Legs', title: 'Squats', duration: 25, calories: 200 },
        { id: 'w4', category: 'Cardio', title: 'Run (5 km)', duration: 35, calories: 380 },
        { id: 'w5', category: 'Yoga', title: 'Vinyasa Flow', duration: 40, calories: 120 },
      ]);
      this.save();
    }
  }

  save() {
    const payload = {
      workouts: this.workouts(),
      meals: this.meals(),
      profile: this.profile(),
      stats: this.stats(),
    };
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      console.warn('Failed to persist store', e);
    }
  }

  load() {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.workouts) this.workouts.set(parsed.workouts);
        if (parsed.meals) this.meals.set(parsed.meals);
        if (parsed.profile) this.profile.set(parsed.profile);
        if (parsed.stats) this.stats.set(parsed.stats);
      }
    } catch (e) {
      console.warn('Failed to load store', e);
    }
  }

  addMeal(dayKey: string, meal: Meal) {
    const current = { ...this.meals() };
    current[dayKey] = [...(current[dayKey] || []), meal];
    this.meals.set(current);
    this.save();
  }

  completeWorkout(id: string) {
    const w = this.workouts().find((x) => x.id === id);
    if (w) {
      const s = this.stats();
      this.stats.set({
        steps: s.steps + Math.round((w.duration / 60) * 2000),
        calories: s.calories + w.calories,
        activeMinutes: s.activeMinutes + w.duration,
      });
      this.save();
    }
  }

  updateProfile(p: Partial<Profile>) {
    this.profile.set({ ...this.profile(), ...p });
    this.save();
  }
}
