import { Component } from '@angular/core';
import { MatDialog, MatDialogActions, MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-success-dialog',
  templateUrl: './success-dialog.html',
  styleUrl: './success-dialog.scss'
})
export class SuccessDialog {

  constructor(private dialogRef: MatDialogRef<SuccessDialog>){}
  
  onCloseClick(): void{
    this.dialogRef.close();
  }
}
