import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { RouterModule } from '@angular/router';
import { BreadcrumbService } from './service/breadcrumb.service';
import { CommonModule } from '@angular/common';
import { Breadcrumb } from './interface/breadcrumb.interface';

@Component({
  selector: 'app-globales-breadcrumbs',
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule,
  ],
  templateUrl: './breadcrumb.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./breadcrumb.component.scss']
})
export class BreadcrumbsComponent implements OnInit {
  breadcrumbs: Breadcrumb[] = [];

  constructor(
    private breadcrumbService: BreadcrumbService,
    private translate: TranslateService
  ) {}

  ngOnInit() {
    this.breadcrumbService.breadcrumbs$.subscribe(data => {
      this.breadcrumbs = data;
    });
  }
}