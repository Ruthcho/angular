import{ Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators,NgModel } from '@angular/forms';
@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css'],
  imports: [ReactiveFormsModule]
})
export class FormComponent {
    myForm: FormGroup=new FormGroup({
       date: new FormControl(new Date(), [ Validators.minLength(3)]),
        name: new FormControl('', [Validators.required, Validators.minLength(3)]),
        address: new FormControl('', ),
        city: new FormControl('', [Validators.required, Validators.minLength(3)]),
        phone: new FormControl('', [Validators.required, Validators.minLength(10),Validators.pattern('^[0-9]+$')]),
        couse: new FormControl('', [Validators.required, Validators.minLength(10)]),
    });
}