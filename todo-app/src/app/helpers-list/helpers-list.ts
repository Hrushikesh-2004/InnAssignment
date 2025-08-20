import { Component, OnInit, signal, computed, effect } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HelperDetailsCard } from '../helper-details-card/helper-details-card';
import { MatTableModule } from '@angular/material/table';
import { MatIcon } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { InfiniteScrollDirective } from 'ngx-infinite-scroll';

import { EditHelper } from '../edit-helper/edit-helper';
import { EditHelperCard } from '../edit-helper-card/edit-helper-card';
import { SearchableSelectComponent } from '../searchableselect/searchableselect';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';

import { Api } from '../api';
import { MatRippleModule } from '@angular/material/core';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import { CardSkeleton } from '../card-skeleton/card-skeleton';

@Component({
  selector: 'app-helpers-list',
  standalone: true,
  imports: [
    RouterModule,
    CommonModule,
    ReactiveFormsModule,
    MatTableModule,
    MatRippleModule,
    InfiniteScrollDirective,
    CardSkeleton,
    SearchableSelectComponent,
    EditHelperCard,
    MatFormFieldModule, MatInputModule, MatIconModule, NgxSkeletonLoaderModule
  ],
  templateUrl: './helpers-list.html',
  styleUrl: './helpers-list.scss'
})
export class HelpersList implements OnInit {

  fetched = false
  filterSelect: boolean = false;
  sortSelect: boolean = false;
  calederSelect: boolean = false;
  private hasMoreHelpers = true;

  selectedServices = new FormControl<string[]>([]);
  selectedOrganizations = new FormControl<string[]>([]);
  searchControl = new FormControl<string>('');

  totalHelpers: number = 0;
  skip: number = 0;
  limit: number = 10
  loading: boolean = false;
  selectedSort: 'name' | 'id' | null = 'id';

  helperUsersList: any[] = []

  constructor(private serviceApi: Api) {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(500),
        distinctUntilChanged()
      )
      .subscribe(value => {
        this.skip = 0;
        this.refreshList();
      });
  }



  async infiniteScroll() {
    if (this.loading || !this.hasMoreHelpers) return;
    console.log('loading...');

    this.loading = true;
    await this.delay(500);

    this.serviceApi.getAllHelpers(this.skip, this.limit, this.searchControl.value ?? '', this.selectedServices.value ?? [], this.selectedOrganizations.value ?? [], this.selectedSort ?? 'id').subscribe({
      next: (response) => {
        this.helperUsersList = response.users;
        this.skip = response.start + this.limit;
        this.loading = false;
        this.totalHelpers = response.total;

        this.hasMoreHelpers = response.hasMore;
        // console.log(response)
      },
      error: (error) => {
        this.loading = false;
        console.error('Error occurred:', error);
      }
    });
  }

  delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async refreshList() {
    if (this.loading) return;
    console.log('loading...');

    this.loading = true;
    await this.delay(500);
    
    this.serviceApi.filterHelpers(this.skip, this.limit, this.searchControl.value ?? '', this.selectedServices.value ?? [], this.selectedOrganizations.value ?? [], this.selectedSort ?? 'id').subscribe({
      next: (response) => {
        this.helperUsersList = response.users;
        this.skip = response.start + this.limit;
        this.loading = false;
        this.totalHelpers = response.total;

        this.hasMoreHelpers = response.hasMore;
        // console.log(response)
      },
      error: (error) => {
        this.loading = false;
        console.error('Error occurred:', error);
      }
    });
  }

  onScroll(): void {
    this.infiniteScroll();
  }

  ngOnInit(): void {
    this.infiniteScroll();
    // setInterval(() => this.initialLoadDone = true, 100);
  }

  selectedIndex = 0;


  get filteredList() {
    const term = this.searchControl.value?.toLowerCase() || '';
    return (this.helperUsersList ?? []).filter(helper => {
      return (
        (helper.fullName?.toLowerCase().includes(term)) ||
        (helper._id?.toLowerCase().includes(term)) ||
        (helper.phone?.toLowerCase().includes(term))
      );
    });
  }


  selectHelper(index: number) {
    this.selectedIndex = index;
  }

  getAvatarUrl(fullName?: string) {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName || 'User')}&background=random&color=fff&rounded=true&length=2`;
  }

  openOverlay(flag: boolean): void {
    flag = true;
  }

  closeOverlay(flag: boolean): void {
    flag = true;
  }

  sortById(): void {
    this.selectedSort = 'id';
    this.skip = 0;
    this.refreshList();

    this.sortSelect = false;
  }

  sortByName(): void {
    this.selectedSort = 'name';
    this.skip = 0;
    this.refreshList();

    this.sortSelect = false;
  }

  resetFilters() {
    console.log("reset clicked");

    this.selectedOrganizations.reset([]);
    this.selectedServices.reset([]);
  }

  applyFilters() {
    this.skip = 0;
    this.refreshList();
    this.filterSelect = false;
  }
}