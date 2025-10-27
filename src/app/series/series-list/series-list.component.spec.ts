import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { SeriesListComponent } from './series-list.component';
import { SeriesService } from '../series.service';
import { Serie } from '../serie';

describe('SeriesListComponent', () => {
  let component: SeriesListComponent;
  let fixture: ComponentFixture<SeriesListComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [SeriesListComponent],
      providers: [SeriesService]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SeriesListComponent);
    component = fixture.componentInstance;

    component.series = [
      new Serie(
        1,
        'Breaking Bad',
        'AMC',
        5,
        'Drama criminal',
        'https://www.amc.com/shows/breaking-bad',
        'https://i.imgur.com/GGje0vc.jpg'
      )
    ];

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render a table with series', () => {
    const tableRows = fixture.debugElement.queryAll(By.css('tbody tr'));
    expect(tableRows.length).toBeGreaterThan(0);
  });

  it('should display series name in table', () => {
    const firstCell = fixture.debugElement.query(By.css('tbody tr td')).nativeElement;
    expect(firstCell.textContent).toContain(component.series[0].id.toString());
  });
});
