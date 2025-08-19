import { Component, ElementRef, Input, ViewChild, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SuccessDialog } from '../success-dialog/success-dialog';
import { MatDialog } from '@angular/material/dialog';
import { RouterLink, RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Api } from '../api';

import { FormComponent } from '../formcomponent/formcomponent';
import { MatSnackBar } from '@angular/material/snack-bar';

interface ProfileFormValue {
  [key: string]: string | File | object | null | undefined;
}

@Component({
  selector: 'app-edit-helper',
  standalone: true,
  templateUrl: './edit-helper.html',
  styleUrls: ['./edit-helper.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatRadioModule,
    FormComponent,
    RouterModule,
    RouterLink
  ]
})
export class EditHelper implements OnInit {
  constructor(
    private dialog: MatDialog,
    private route: ActivatedRoute,
    private apiservice: Api,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  @ViewChild('photoInput') photoInput!: ElementRef<HTMLInputElement>;

  helper: any;
  idParam: string = '';

  photoFileName = '';
  selectedIndex = 0;
  kycFileName = '';
  serviceSearch = '';
  additionalDocument = '';
  previewURL: string = '';

  profileForm = new FormGroup({
    profilePic: new FormControl<File | null>(null, Validators.required),
    serviceType: new FormControl('', Validators.required),
    orgName: new FormControl('', Validators.required),
    fullName: new FormControl('', Validators.required),
    languages: new FormControl<string[] | null>([], Validators.required),
    gender: new FormControl('', Validators.required),
    phone: new FormControl('', [
      Validators.required,
      Validators.pattern('[0-9]{10}')
    ]),
    email: new FormControl('', [
      Validators.required,
      Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,3}$')
    ]),
    vehicleType: new FormControl(''),
    vehicleNumber: new FormControl('', Validators.pattern('^[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{4}$')),
    kycDoc: new FormControl<File | null>(null, Validators.required),
    kycDocType: new FormControl('')
  });

  additionalFormGroup = new FormGroup({
    otherDocs: new FormControl<File | null>(null)
  })

  ngOnInit(): void {
    this.idParam = this.route.snapshot.paramMap.get('id') ?? '';

    console.log(this.idParam);
    

    if (this.idParam) {
      this.apiservice.getOneHelper(this.idParam).subscribe((response) => {
        this.helper = response;

        console.log('Received Helper', this.helper);

        if (response && response.profilePic) {
          this.previewURL = response.profilePic;
        }

        this.profileForm.patchValue({
          profilePic: this.helper?.profilePic || null,
          serviceType: this.helper.serviceType || '',
          orgName: this.helper.orgName || '',
          fullName: this.helper.fullName || '',
          languages: this.helper.languages || [],
          gender: this.helper.gender || '',
          phone: this.helper.phone || '',
          email: this.helper.email || '',
          vehicleType: this.helper.vehicleType || '',
          vehicleNumber: this.helper.vehicleNumber || '',
          kycDoc: this.helper.kycDoc || null,
          kycDocType: this.helper.kycDocType || ''
        });

        console.log(this.profileForm.value);
      });
    }
  }

  handleSubmit(): void {
    const formData = new FormData();

    const formValue: ProfileFormValue = {
      ...this.profileForm.value,
      ...this.additionalFormGroup.value
    }

    Object.entries(formValue).forEach(([key, value]) => {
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

    console.log('Edited Data:', formData);

    this.apiservice.updateHelper(this.idParam, formData).subscribe({
      next: (response) => {
        this.showSnackBar('Changes Saved Successfully!');
        console.log('Update success:', response);
        this.router.navigate(['']);
      },
      error: (error) => {
        console.error('Update failed:', error);
        this.showSnackBar('Failed to update helper. Please try again.');
      }
    });
  }

  showSnackBar(message: string){
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: ['snack-warning']
    });
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.additionalFormGroup.get('otherDocs')?.setValue(file);
      this.additionalDocument = file?.name;
    }
  }

}
