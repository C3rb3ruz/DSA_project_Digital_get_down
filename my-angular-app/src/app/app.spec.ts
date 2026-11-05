import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { App } from './app';

describe('App', () => {
  let getBreeds: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    getBreeds = vi.fn().mockReturnValue(
      of({ algorithm: 'merge', totalBreeds: 0, breeds: [] }),
    );
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        {
          provide: HttpClient,
          useValue: { get: getBreeds },
        },
      ],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Find your forever friend');
  });

  it('requests merge sort and quick sort from the Flask API', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const buttons = fixture.nativeElement.querySelectorAll('button');
    buttons[0].click();
    buttons[1].click();

    expect(getBreeds).toHaveBeenCalledWith('/api/breeds?sort=merge');
    expect(getBreeds).toHaveBeenCalledWith('/api/breeds?sort=quick');
  });
});
