import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { By } from '@angular/platform-browser';

import { ProjectBoardComponent } from './project-board.component';

describe('ProjectBoardComponent', () => {
  let fixture: ComponentFixture<ProjectBoardComponent>;
  let component: ProjectBoardComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectBoardComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectBoardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should start with an empty canvas and the add list button', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelectorAll('app-task-list').length).toBe(0);
    expect(el.querySelector('.add-list-button')?.textContent).toContain(
      'Añade una lista',
    );
  });

  it('should show the name input when clicking the add list button', () => {
    const el: HTMLElement = fixture.nativeElement;
    (el.querySelector('.add-list-button') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(el.querySelector('.add-list-input')).toBeTruthy();
    expect(el.querySelector('.add-list-button')).toBeNull();
  });

  it('should add a list with the typed name and keep the form open', () => {
    const el: HTMLElement = fixture.nativeElement;
    (el.querySelector('.add-list-button') as HTMLButtonElement).click();
    fixture.detectChanges();

    const input = el.querySelector('.add-list-input') as HTMLInputElement;
    input.value = '  Por hacer  ';
    input.dispatchEvent(new Event('input'));
    fixture.debugElement
      .query(By.css('.add-list-form'))
      .triggerEventHandler('ngSubmit', null);
    fixture.detectChanges();

    expect(component.lists()).toEqual([{ id: 1, name: 'Por hacer' }]);
    expect(el.querySelector('.task-list-name')?.textContent).toContain(
      'Por hacer',
    );
    expect((el.querySelector('.add-list-input') as HTMLInputElement).value).toBe('');
  });

  it('should ignore empty names', () => {
    const el: HTMLElement = fixture.nativeElement;
    (el.querySelector('.add-list-button') as HTMLButtonElement).click();
    fixture.detectChanges();
    fixture.debugElement
      .query(By.css('.add-list-form'))
      .triggerEventHandler('ngSubmit', null);

    expect(component.lists().length).toBe(0);
  });

  it('should close the form on cancel', () => {
    const el: HTMLElement = fixture.nativeElement;
    (el.querySelector('.add-list-button') as HTMLButtonElement).click();
    fixture.detectChanges();
    (el.querySelector('.add-list-close') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(el.querySelector('.add-list-input')).toBeNull();
    expect(el.querySelector('.add-list-button')).toBeTruthy();
  });
});
