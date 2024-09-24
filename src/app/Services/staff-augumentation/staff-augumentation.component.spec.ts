import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StaffAugumentationComponent } from './staff-augumentation.component';

describe('StaffAugumentationComponent', () => {
  let component: StaffAugumentationComponent;
  let fixture: ComponentFixture<StaffAugumentationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StaffAugumentationComponent]
    });
    fixture = TestBed.createComponent(StaffAugumentationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
