import { Injectable, signal } from '@angular/core';

export type Lang = 'he' | 'en';

@Injectable({
  providedIn: 'root'
})
export class Service {
  lang = signal<Lang>('he');
  endDate = new Date(2028, 4, 5); // 5 במאי 2028

  daysSinceDeadline(currentDate: Date): number | null {
    const msPerDay = 1000 * 60 * 60 * 24;
    const diff = currentDate.getTime() - this.endDate.getTime();
    if (diff <= 0) return null;
    return Math.floor(diff / msPerDay);
  }
}
