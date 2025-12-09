import { InjectionToken, WritableSignal } from '@angular/core';

export const CONFIG = new InjectionToken<WritableSignal<{
  name: string
}>>('CONFIG');
