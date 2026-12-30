const e="unprotected",t="@ngrx/signals/testing!unprotected:function",n="Function",r="../../dist/modules/signals/types/ngrx-signals-testing.d.ts",a=!1,s=[{kind:"Function",canonicalReference:"@ngrx/signals/testing!unprotected:function(1)",docComment:`/**
 * @description
 *
 * Allows updating the protected state of a SignalStore for testing purposes.
 *
 * @usageNotes
 * \`\`\`ts
 * import { TestBed } from '@angular/core/testing';
 * import {
 *   patchState,
 *   signalStore,
 *   withState,
 *   withComputed,
 * } from '@ngrx/signals';
 * import { unprotected } from '@ngrx/signals/testing';
 *
 * const UserStore = signalStore(
 *   { providedIn: 'root' },
 *   withState({ firstName: 'Eric', lastName: 'Clapton' }),
 *   withComputed(({ firstName, lastName }) => ({
 *     fullName: () => \`\${firstName()} \${lastName()}\`,
 *   }))
 * );
 *
 * describe('UserStore', () => {
 *   it('recomputes fullName on firstName changes', () => {
 *     const userStore = TestBed.inject(UserStore);
 *
 *     patchState(unprotected(userStore), { firstName: 'Patrick' });
 *     expect(userStore.fullName()).toBe('Patrick Clapton');
 *   });
 * });
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function unprotected<Source extends "},{kind:"Reference",text:"StateSource",canonicalReference:"@ngrx/signals!StateSource:type"},{kind:"Content",text:"<object>"},{kind:"Content",text:">(source: "},{kind:"Content",text:"Source"},{kind:"Content",text:"): "},{kind:"Reference",text:"UnprotectedSource",canonicalReference:"@ngrx/signals/testing!~UnprotectedSource:type"},{kind:"Content",text:"<Source>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals-testing.d.ts",returnTypeTokenRange:{startIndex:6,endIndex:8},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"source",parameterTypeTokenRange:{startIndex:4,endIndex:5},isOptional:!1}],typeParameters:[{typeParameterName:"Source",constraintTokenRange:{startIndex:1,endIndex:3},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"unprotected",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Allows updating the protected state of a SignalStore for testing purposes.

`,usageNotes:`
\`\`\`ts
import { TestBed } from '@angular/core/testing';
import {
  patchState,
  signalStore,
  withState,
  withComputed,
} from '@ngrx/signals';
import { unprotected } from '@ngrx/signals/testing';

const UserStore = signalStore(
  { providedIn: 'root' },
  withState({ firstName: 'Eric', lastName: 'Clapton' }),
  withComputed(({ firstName, lastName }) => ({
    fullName: () => \`\${firstName()} \${lastName()}\`,
  }))
);

describe('UserStore', () => {
  it('recomputes fullName on firstName changes', () => {
    const userStore = TestBed.inject(UserStore);

    patchState(unprotected(userStore), { firstName: 'Patrick' });
    expect(userStore.fullName()).toBe('Patrick Clapton');
  });
});
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],o={name:e,canonicalReference:t,kind:n,fileUrlPath:r,isDeprecated:!1,members:s};export{t as canonicalReference,o as default,r as fileUrlPath,a as isDeprecated,n as kind,s as members,e as name};
