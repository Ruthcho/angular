import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { ServiceComponent } from './app/service.component';

bootstrapApplication(ServiceComponent, appConfig)
  .catch((err) => console.error(err));
