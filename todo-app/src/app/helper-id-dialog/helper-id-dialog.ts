import { Component, Inject } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-helper-id-dialog',
  imports: [],
  templateUrl: './helper-id-dialog.html',
  styleUrl: './helper-id-dialog.scss'
})
export class HelperIdDialog {
  constructor(
    private dialogRef: MatDialogRef<HelperIdDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  onCloseClick() {
    this.dialogRef.close();
  }

  getAvatarUrl(fullName?: string) {
    console.log("Request for url avatar..");

    return `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName || 'User')}&background=random&color=fff&rounded=true&length=2`;
  }

  printSection() {
    const printArea = document.getElementById("print-area");
    if (!printArea) return;
    
    html2canvas(printArea).then(canvas => {
      const image = canvas.toDataURL('image/png');

      const link = document.createElement('a');
      link.href = image;
      link.download = `helper-${this.data.employeeId}-id-card.png`;
      link.click();
    });
  }
}