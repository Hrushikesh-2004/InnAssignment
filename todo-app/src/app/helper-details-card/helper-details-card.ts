import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-helper-details-card',
  imports: [CommonModule],
  templateUrl: './helper-details-card.html',
  styleUrl: './helper-details-card.scss'
})
export class HelperDetailsCard {
  @Input() helperDetails !: any;
  @Input() previewUrl = '';

  get qrValue(): string {
    return JSON.stringify(this.helperDetails);
  }

  profilePicUrl: string | null = null;

  ngOnInit() {
    if (this.helperDetails?.profilePic instanceof File) {
      this.profilePicUrl = URL.createObjectURL(this.helperDetails.profilePic);
    } else {
      this.profilePicUrl = this.getAvatarUrl(this.helperDetails?.fullName);
    }
  }


  getAvatarUrl(fullName?: string) {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName || 'User')}&background=random&color=fff&rounded=true&length=2`;
  }
}
