import { createApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import QrDemo from './app/qr-code';

createApplication(appConfig)
  .catch((err) => console.error(err));

QrDemo;
