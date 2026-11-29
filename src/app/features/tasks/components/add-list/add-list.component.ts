import {
  Component,
  ElementRef,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-add-list',
  imports: [ReactiveFormsModule, MatIconModule, MatButtonModule],
  templateUrl: './add-list.component.html',
  styleUrl: './add-list.component.scss',
})
export class AddListComponent {
  readonly listAdded = output<string>();

  readonly editing = signal(false);
  readonly name = new FormControl('', { nonNullable: true });

  private readonly nameInput =
    viewChild<ElementRef<HTMLInputElement>>('nameInput');

  open(): void {
    this.editing.set(true);
    // wait for the input to render before focusing it
    setTimeout(() => this.nameInput()?.nativeElement.focus());
  }

  close(): void {
    this.editing.set(false);
    this.name.reset();
  }

  submit(): void {
    const name = this.name.value.trim();
    if (!name) {
      this.nameInput()?.nativeElement.focus();
      return;
    }
    this.listAdded.emit(name);
    // like Trello: keep the form open to add the next list
    this.name.reset();
    this.nameInput()?.nativeElement.focus();
  }
}
