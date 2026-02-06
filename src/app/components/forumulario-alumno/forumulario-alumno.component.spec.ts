import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForumularioAlumnoComponent } from './forumulario-alumno.component';

describe('ForumularioAlumnoComponent', () => {
  let component: ForumularioAlumnoComponent;
  let fixture: ComponentFixture<ForumularioAlumnoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForumularioAlumnoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForumularioAlumnoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
