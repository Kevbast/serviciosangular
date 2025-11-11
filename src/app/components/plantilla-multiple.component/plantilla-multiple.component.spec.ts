import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlantillaMultipleComponent } from './plantilla-multiple.component';

describe('PlantillaMultipleComponent', () => {
  let component: PlantillaMultipleComponent;
  let fixture: ComponentFixture<PlantillaMultipleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PlantillaMultipleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlantillaMultipleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
