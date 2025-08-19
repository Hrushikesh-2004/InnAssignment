import { Component, ElementRef, ViewChild, EventEmitter, Input, Output } from '@angular/core';
import { ReactiveFormsModule, FormsModule } from '@angular/forms'
import { CommonModule } from '@angular/common';

import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';
import { MatDialog } from '@angular/material/dialog';


import { KycDialogComponent } from '../kyc-dialog/kyc-dialog';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-form',
  standalone: true,
  templateUrl: './formcomponent.html',
  styleUrl: './formcomponent.scss',
  imports: [
    ReactiveFormsModule,
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatRadioModule,

    FormsModule,

  ]
})
export class FormComponent {

  constructor(
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) { }

  languagesList: string[] = ['Hindi', 'English', 'Telugu', 'Kannada', 'Tamil', 'Marathi'];
  vehicles: string[] = ['None', 'Auto', 'Bike', 'Car', 'Cycle'];

  services: string[] = [
    'Plumbing', 'Electrician', 'Cleaning', 'Carpentry', 'Painting', 'Pest Control',
    'Appliance Repair', 'Gardening', 'Laundry', 'Babysitting', 'Cooking', 'Security',
    'Elderly Care', 'Vehicle Washing', 'Masonry', 'AC Servicing', 'Internet Setup',
    'Home Automation', 'Roof Repair', 'Sewage Maintenance'
  ];


  @Input() profileForm: any;
  @Input() previewURL: string = '';
  @Output() photoChanged = new EventEmitter<string>();

  @ViewChild('photoInput') photoInput!: ElementRef<HTMLInputElement>;


  helper: any;
  kycFileName: string = '';
  serviceSearch: string = '';
  photoFileName: string = '';
  previewUrl = '';



  handlePhotoUploadClick(event: Event): void {
    this.photoInput.nativeElement.click();
  }

  onPhotoSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        this.showWarning('File size exceeds 5 MB limit');
        return;
      }
      const validTypes = ['image/png', 'image/jpeg'];
      if (!validTypes.includes(file.type)) {
        this.showWarning('Invalid file type. Only PNG/JPEG allowed.');
        return;
      }

      this.profileForm.patchValue({ profilePic: file });
      this.profileForm.get('profilePic')?.updateValueAndValidity();
      this.photoFileName = file.name;
      this.previewURL = URL.createObjectURL(file);
      this.previewUrl = this.previewURL;

      this.photoChanged.emit(this.previewURL);
    }
  }

  showWarning(message: string){
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: ['snack-warning']
    });
  }

  get selectedLanguages(): string[] {
    return this.profileForm.get('languages')?.value || [];
  }

  filteredServices(): string[] {
    return this.serviceSearch
      ? this.services.filter(service => service.toLowerCase().includes(this.serviceSearch.toLowerCase()))
      : this.services;
  }

  openDialog(): void {
    const dialogRef = this.dialog.open(KycDialogComponent, {
      width: '600px',   
      height: '600px', 
      
    });

    dialogRef.afterClosed().subscribe(result => {

      this.profileForm.get('kycDocType')?.setValue(result?.docType);
      this.profileForm.get('kycDoc')?.setValue(result?.docFile)
      this.kycFileName = result.docFile?.name
      // console.log(this.kycFileName);
      // console.log(this.profileForm.get('kycDoc')?.value);

      // console.log(this.userForm.get('kyc.docFile')?.value.name);

    })
  }

  getAvatarUrl(fullName?: string) {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName || 'User')}&background=random&color=fff&rounded=true&length=2`;
  }

}