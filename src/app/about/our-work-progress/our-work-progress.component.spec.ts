import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OurWorkProgressComponent } from './our-work-progress.component';

describe('OurWorkProgressComponent', () => {
  let component: OurWorkProgressComponent;
  let fixture: ComponentFixture<OurWorkProgressComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OurWorkProgressComponent]
    });
    fixture = TestBed.createComponent(OurWorkProgressComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
