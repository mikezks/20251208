import { Component, inject } from "@angular/core";
import { CONFIG } from "@demo/shared/core";
import { QrCodeComponent } from "ng-qrcode";
import { DemoModule } from "../../../remote/src/app/demo.module";


@Component({
  selector: 'app-child',
  template: `
    <p>Hello World!</p>
  `
})
export class Child {
}

export default Child;