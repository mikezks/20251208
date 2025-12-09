import { Component, effect, inject, viewChild, ViewContainerRef } from "@angular/core";
import { CONFIG } from "@demo/shared/core";
import { QrCodeComponent } from "ng-qrcode";
import { DemoModule } from "./demo.module";


@Component({
  selector: 'app-qr-demo',
  imports: [
    QrCodeComponent,
    // DemoModule,
  ],
  template: `
    <qr-code
      value="Hello world!" 
      size="300" 
      errorCorrectionLevel="M"
    />
    <p>{{ cfg().name }}</p>
  `
})
export class QrDemo {
  cfg = inject(CONFIG);
}

export default QrDemo;