import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Viewer360ComponentComponent } from './components/viewer360-component/viewer360-component.component';
import { Login3DComponentComponent } from './components/login3-dcomponent/login3-dcomponent.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Viewer360ComponentComponent,Login3DComponentComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'clase3';
}
