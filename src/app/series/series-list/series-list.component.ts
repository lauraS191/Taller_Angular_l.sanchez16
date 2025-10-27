import { Serie } from '../serie';
import { dataSeries } from '../dataSeries';
import { Component, OnInit } from '@angular/core';
import { SeriesService } from '../series.service';

@Component({
  selector: 'app-series-list',
  standalone: false,
  templateUrl: './series-list.html',
  styleUrl: './series-list.css',
})
export class SeriesListComponent implements OnInit{
  series: Array<Serie> = [];  
  selectedSerie!: Serie; 

  constructor(private seriesService: SeriesService) {}

  getSeriesList() {
    this.seriesService.getSeries().subscribe((series) => {
      this.series = series;
    });
  }

  ngOnInit() {
    this.getSeriesList();

  }

  getSeasonsAverage(): number {
  let totalSeasons = 0;
  this.series.forEach((serie) => {
    totalSeasons += serie.seasons;
  });
  return Math.round(totalSeasons / this.series.length);
  } 


}
