import { loadRemoteModule, processRemoteInfo } from '@angular-architects/native-federation';
import { NgComponentOutlet } from '@angular/common';
import { Component, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { from, map, switchMap } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [
    NgComponentOutlet
  ],
  template: `
    @if (show()) {
      <ng-container *ngComponentOutlet="cmp()" />
    }
  `
})
export class App {
  cmp = toSignal(
    from(processRemoteInfo(
      './remote/browser/remoteEntry.json',
    )).pipe(
      switchMap(() => from(loadRemoteModule({
        remoteEntry: './remote/browser/remoteEntry.json',
        exposedModule: './qr-de-mo'
      }))),
      map(esm => esm.default)
    )
  );
  show = signal(true);
}