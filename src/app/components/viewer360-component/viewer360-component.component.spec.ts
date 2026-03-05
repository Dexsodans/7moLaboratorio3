import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Viewer360ComponentComponent } from './viewer360-component.component';

describe('Viewer360ComponentComponent', () => {
  let component: Viewer360ComponentComponent;
  let fixture: ComponentFixture<Viewer360ComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Viewer360ComponentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(Viewer360ComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
