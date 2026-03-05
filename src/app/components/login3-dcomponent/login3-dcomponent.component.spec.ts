import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Login3DComponentComponent } from './login3-dcomponent.component';

describe('Login3DComponentComponent', () => {
  let component: Login3DComponentComponent;
  let fixture: ComponentFixture<Login3DComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login3DComponentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(Login3DComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
