import { Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-searchable-select',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './searchableselect.html',
  styleUrl: './searchableselect.scss'
})
export class SearchableSelectComponent {
  @Input() placeholder: string = '';
  @Input() items: string[] = []; 
  @Input() control!: FormControl<string[] | null>; 

  searchCtrl = new FormControl('');
  dropdownOpen = false;

  get filteredItems(): string[] {
    const query = this.searchCtrl.value?.toLowerCase() ?? '';
    return this.items.filter(item => item.toLowerCase().includes(query));
  }

  isSelected(item: string): boolean {
    return this.control.value?.includes(item) ?? false;
  }

  toggleItem(item: string, event: Event) {
    event.stopPropagation();

    const currentSelection = this.control.value ?? [];

    let newSelection: string[];
    if (currentSelection.includes(item)) {
      newSelection = currentSelection.filter(i => i !== item);
    } else {
      newSelection = [...currentSelection, item];
    }

    this.control.setValue(newSelection);
    this.control.markAsDirty();
    this.control.markAsTouched();
  }

  getValues(){
    if(this.control?.value?.length && this.control?.value?.length > 1){
      return this.control.value[0] + ' +' + (this.control.value.length - 1);
    }
    else{
      return this.control?.value?.[0];
    }
  }
}


