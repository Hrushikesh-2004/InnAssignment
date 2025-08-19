import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-kyc-dialog',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatRadioModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    CommonModule
  ],
  templateUrl: './kyc-dialog.html',
  styleUrl: './kyc-dialog.scss'
})
export class KycDialogComponent {
  constructor(private dialogRef: MatDialogRef<KycDialogComponent>){}

  dialogForm = new FormGroup({
    docType: new FormControl(''),
    docFile: new FormControl<File | null>(null)
  })

  pdfName: string = '';

  onFileChange(event: Event) {
    console.log(event);
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.dialogForm.get('docFile')?.setValue(file);

      this.pdfName = file.name;
    }
  }

  onNoClick(): void {
    this.dialogRef.close({
      docType: null,
      docFile: null
    });
  }

  onSave(){
    const data = {
      docType:this.dialogForm.get('docType')?.value,
      docFile: this.dialogForm.get('docFile')?.value
    }
    this.dialogRef.close(data);
  }

  reset(){
    this.dialogForm.get('docFile')?.setValue(null);
    this.pdfName = '';
  }
}
