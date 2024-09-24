import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutIndowestComponent } from './about-indowest.component';

describe('AboutIndowestComponent', () => {
  let component: AboutIndowestComponent;
  let fixture: ComponentFixture<AboutIndowestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AboutIndowestComponent]
    });
    fixture = TestBed.createComponent(AboutIndowestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
