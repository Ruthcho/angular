import { Component, computed, inject } from '@angular/core';
import { Service } from './service';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-service',
  templateUrl: './service.component.html',
  styleUrls: ['./service.component.css'],
  imports: [ReactiveFormsModule]
})
export class ServiceComponent {
  private readonly service = inject(Service);

  readonly isRtl = computed(() => this.service.lang() === 'he');

  readonly myForm = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(3)] }),
    address: new FormControl('', { nonNullable: true }),
    phone: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(10), Validators.pattern('^[0-9]+$')] }),
    numOfChildren: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(1), Validators.pattern('^[0-9]+$')] }),
    sumPerChild: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(1), Validators.pattern('^[0-9]+$')] }),
    comment: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(10)] }),
  });

  message = '';

  onSubmit(): void {
    if (this.myForm.invalid) {
      this.myForm.markAllAsTouched();
            this.message = this.isRtl() ? 'יש למלא את כל השדות כראוי' : 'Please fill all fields correctly';
      return;
    }
    const days = this.service.daysSinceDeadline(new Date());
    if (days === null) {
      this.message = this.isRtl() ? 'הבקשה נשלחה בהצלחה' : 'Request sent successfully';
    } else {
      this.message = this.isRtl()
        ? `אנו מצטערים, עברו כבר ${days} ימים מזמן הגשת הבקשות`
        : `Sorry, ${days} days have passed since the deadline`;
    }
  }
}
