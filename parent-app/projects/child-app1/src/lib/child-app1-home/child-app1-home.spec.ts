import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildApp1Home } from './child-app1-home';

describe('ChildApp1Home', () => {
  let component: ChildApp1Home;
  let fixture: ComponentFixture<ChildApp1Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildApp1Home]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChildApp1Home);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
