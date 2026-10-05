import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { sixSeven } from './app/app';

bootstrapApplication(sixSeven, appConfig)
  .catch((err) => console.error(err));
