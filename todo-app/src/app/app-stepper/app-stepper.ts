import { Component, ElementRef, Type, ViewChild, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, FormControl, Validators, ValidatorFn, AbstractControl } from '@angular/forms'
import { ReactiveFormsModule } from '@angular/forms'
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule, MatSelectTrigger } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio'
import { FormsModule } from '@angular/forms';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';

import { Route, Router } from '@angular/router';

import { FormComponent } from '../formcomponent/formcomponent';
import { HelperIdDialog } from '../helper-id-dialog/helper-id-dialog';
import { SearchableSelectComponent } from '../searchableselect/searchableselect';

import { HelperDetailsCard } from '../helper-details-card/helper-details-card';
import { SuccessDialog } from '../success-dialog/success-dialog';
import { Api } from '../api';
import { RouterLink } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-app-stepper',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatRadioModule,
    MatStepperModule,
    MatStepper,

    RouterLink,
    FormComponent,
    HelperDetailsCard,
  ],

  standalone: true,
  templateUrl: './app-stepper.html',
  styleUrl: './app-stepper.scss',
  encapsulation: ViewEncapsulation.None
})

export class AppStepper {

  constructor(
    private dialog: MatDialog,
    private apiService: Api,
    private router: Router,
    private snackBar: MatSnackBar
  ) { }

  profileForm = new FormGroup({
    profilePic: new FormControl<File | null>(null, Validators.required),
    serviceType: new FormControl('', Validators.required),
    orgName: new FormControl('', Validators.required),
    fullName: new FormControl('', Validators.required),
    languages: new FormControl<string[] | null>([], Validators.required),
    gender: new FormControl('', Validators.required),
    phone: new FormControl('', [Validators.required, Validators.pattern('[0-9]{10}')]),
    email: new FormControl('', [
      Validators.required,
      Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,3}$')
    ]),
    vehicleType: new FormControl(''),
    vehicleNumber: new FormControl('', Validators.pattern('^[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{4}$')),
    kycDoc: new FormControl<File | null>(null, Validators.required),
    kycDocType: new FormControl('')
  });


  viewId: boolean = false;
  IdData: any = {};
  previewUrl = '';

  formResult: any;

  onFormSubmit(data: any) {
    this.formResult = data;
    console.log("Received in parent:", this.formResult);
  }



  additionalFormGroup = new FormGroup({
    otherDocs: new FormControl<File | null>(null)
  })
  reviewDetails = new FormGroup({})




  today = new Date();
  formattedDate = `${this.today.getDate()}/${this.today.getMonth() + 1}/${this.today.getFullYear()}`;

  get combinedFormData() {
    return {
      ...this.profileForm.value,
      ...this.additionalFormGroup.value,
      ...{ date: this.formattedDate }
    }
  }

  handleSubmit(stepper: MatStepper) {
    // console.log("Form is submitted ", this.combinedFormData);
    const formData = new FormData();

    Object.entries(this.combinedFormData).forEach(([key, value]) => {
      if (value instanceof File) {
        formData.append(key, value);
      } else if (typeof value === 'string') {
        formData.append(key, value);
      } else if (Array.isArray(value) || typeof value === 'object') {
        formData.append(key, JSON.stringify(value));
      } else if (value !== null && value !== undefined) {
        formData.append(key, String(value));
      }
    });


    console.log(this.combinedFormData);

    const createHelper = () => {
      this.apiService.createHelper(formData).subscribe({
        next: (response) => {
          console.log("Helper created successfully");

          this.openSuccessDialog(response);
          this.router.navigate(['']);
        },
        error: (err) => {
          this.showSnackBar("Failed to create helper ");
          this.profileForm.reset();
          stepper.selectedIndex = 0;
          console.log(err);
        }
      });
    };

    createHelper();
  }

  showSnackBar(message: string){
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: ['snack-warning']
    });
  }




  openSuccessDialog(response: any): void {
    const dialogRef = this.dialog.open(SuccessDialog);

    dialogRef.afterClosed().subscribe(() => {
      const helperDialogRef = this.dialog.open(HelperIdDialog, {
        data: response,
        width: '1000px',
        height: '600px',
        maxWidth: '90vw',
        maxHeight: '90vh',
      });

      helperDialogRef.afterClosed().subscribe(() => {
        this.router.navigate(['']);
      });
    });
  }


  openHelperIdDialog(): void {
    this.dialog.open(HelperIdDialog);
  }

  formGroups: FormGroup[] = [this.profileForm, this.additionalFormGroup];

  nextClick(stepper: MatStepper) {
    console.log(this.profileForm.value);
    const index = stepper.selectedIndex;
    const currentForm = this.formGroups[0];

    if (currentForm.valid) {
      if (index === 2) {
        this.handleSubmit(stepper);
      } else {
        stepper.next();
      }
    } else {
      currentForm.markAllAsTouched();
      this.showSnackBar("Fill all the mandatory fields");

    }
  }

  prevStep(stepper: MatStepper) {
    if (stepper.selectedIndex > 0) {
      stepper.previous();
    }
  }



  goToNextStep(stepper: MatStepper) {
    if (this.profileForm.valid) {
      console.log("Form is valid")
      stepper.next()
    } else {
      this.profileForm.markAllAsTouched();
      this.showSnackBar("Fill all the mandatory fields");

    }
  }

  additionalDocument = '';
  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.additionalFormGroup.get('otherDocs')?.setValue(file);
      this.additionalDocument = file?.name;
    }
  }

  getAvatarUrl(fullName?: string) {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName || 'User')}&background=random&color=fff&rounded=true&length=2`;
  }
}