import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { ServiceComponent } from './app/service.component';
import { config } from './app/app.config.server';

const bootstrap = (context: BootstrapContext) =>
    bootstrapApplication(ServiceComponent, config, context);

export default bootstrap;
