import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildApp2Home } from './child-app2-home';

describe('ChildApp2Home', () => {
  let component: ChildApp2Home;
  let fixture: ComponentFixture<ChildApp2Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildApp2Home]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChildApp2Home);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
