import { NgModule, signal } from "@angular/core";
import { CONFIG } from "@demo/shared/core";

@NgModule({
  providers: [
    {
      provide: CONFIG,
      useValue: signal({ name: 'Test' })
    }
  ]
})
export class DemoModule {
}