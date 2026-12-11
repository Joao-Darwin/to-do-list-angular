import { ChangeDetectorRef, Component, ElementRef, EventEmitter, inject, Output, ViewChild } from '@angular/core';
import { IListItems } from '../../interfaces/IListItems';

@Component({
  selector: 'app-input-add-item',
  imports: [],
  templateUrl: './input-add-item.html',
  styleUrl: './input-add-item.scss',
})
export class InputAddItem {

  #cdr = inject(ChangeDetectorRef);

  @ViewChild("inputText") public inputText!: ElementRef;

  @Output() public outputListItems = new EventEmitter<IListItems>();

  public focusAndAddItem(value: string) {
    if (value) {
      this.#cdr.detectChanges();
      this.inputText.nativeElement.value = "";

      const id = `ID ${new Date().getTime()}`

      this.outputListItems.emit({
        id,
        checked: false,
        value
      })

      return this.inputText.nativeElement.focus();
    }
  }
}
