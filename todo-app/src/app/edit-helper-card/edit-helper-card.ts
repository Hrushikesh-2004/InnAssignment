import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { Api } from '../api';
import { MatDialog } from '@angular/material/dialog';
import { HelperIdDialog } from '../helper-id-dialog/helper-id-dialog';
// import { DocumentsDialog } from '../documents-dialog/documents-dialog';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-edit-helper-card',
  imports: [ RouterModule, CommonModule],
  templateUrl: './edit-helper-card.html',
  styleUrl: './edit-helper-card.scss'
})
export class EditHelperCard {

  constructor(
    private apiService: Api,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) { }

  @Input() helperDetails !: any;
  @Output() updated = new EventEmitter<void>();

  viewId: boolean = false;

  handleDelete(id: string) {
    const confirmed = window.confirm("Do you want to delete this helper ?");
    if(!confirmed) return;

    this.apiService.deleteHelper(id).subscribe({
      next: (response) => {
        this.showSnackBar("Helper deleted suceessfully...")
        this.updated.emit();
      },
      error: (error) => {
        console.error('Delete failed:', error);
        this.showSnackBar('Failed to Delete helper. Please try again.');
      }
    })
  }

  showSnackBar(message: string){
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: ['snack-warning']
    });
  }

  viewID() {
    this.dialog.open(HelperIdDialog, {
      data: this.helperDetails,
      width: '1000px',       
      height: '600px',       
      maxWidth: '90vw',      
      maxHeight: '90vh',      
    });
  }

  viewDocument() {
    window.open(this.helperDetails.kycDoc, '_blank');
  }


  getAvatarUrl(fullName?: string) {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName || 'User')}&background=random&color=fff&rounded=true&length=2`;
  }
}
