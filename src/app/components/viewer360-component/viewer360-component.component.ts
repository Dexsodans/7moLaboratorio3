import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import 'aframe';

@Component({
  selector: 'app-viewer360-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './viewer360-component.component.html',
  styleUrls: ['./viewer360-component.component.css'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Viewer360ComponentComponent {}