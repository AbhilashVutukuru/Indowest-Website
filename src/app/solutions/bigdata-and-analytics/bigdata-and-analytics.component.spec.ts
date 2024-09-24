import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BigdataAndAnalyticsComponent } from './bigdata-and-analytics.component';

describe('BigdataAndAnalyticsComponent', () => {
  let component: BigdataAndAnalyticsComponent;
  let fixture: ComponentFixture<BigdataAndAnalyticsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BigdataAndAnalyticsComponent]
    });
    fixture = TestBed.createComponent(BigdataAndAnalyticsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
