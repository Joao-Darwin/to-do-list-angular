import { Component, signal } from '@angular/core';
import { InputAddItem } from '../../components/input-add-item/input-add-item';

@Component({
  selector: 'app-list',
  imports: [InputAddItem],
  templateUrl: './list.html',
  styleUrl: './list.scss',
})
export class List {
  public showLabel = signal<Boolean>(false);

  public openLabel () {
    this.showLabel.set(true);
  }
}
