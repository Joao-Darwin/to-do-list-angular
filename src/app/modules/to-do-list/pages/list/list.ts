import { Component, signal } from '@angular/core';
import { InputAddItem } from '../../components/input-add-item/input-add-item';
import { IListItems } from '../../interfaces/IListItems';

@Component({
  selector: 'app-list',
  imports: [InputAddItem],
  templateUrl: './list.html',
  styleUrl: './list.scss',
})
export class List {
  public showLabel = signal<Boolean>(false);

  public openLabel() {
    this.showLabel.set(true);
  }

  private setListItems = signal<IListItems[]>(this.parseItems());
  public getListItems = this.setListItems.asReadonly();

  private parseItems () {
    return JSON.parse(localStorage.getItem("@my-list") || '[]');
  }

  public getInputAndAddItem(value: IListItems) {
    localStorage.setItem("@my-list", JSON.stringify([...this.getListItems(), value]));

    return this.setListItems.set(this.parseItems());
  }

  public deleteAllItems() {
    localStorage.removeItem("@my-list");
    return this.setListItems.set([]);
  }
}
