const t="provideEntityData",e="@ngrx/data!provideEntityData:function",n="Function",a="../../dist/modules/data/types/ngrx-data.d.ts",o=!1,i=[{kind:"Function",canonicalReference:"@ngrx/data!provideEntityData:function(1)",docComment:`/**
 * Sets up base entity data providers with entity config. This function should to be used at the root level.
 *
 * @usageNotes
 *
 * ### Providing entity data with effects
 *
 * When used with \`withEffects\` feature, the \`provideEntityData\` function is an alternative to \`EntityDataModule.forRoot\`
 * \`\`\`ts
 * import { provideStore } from '@ngrx/store';
 * import { provideEffects } from '@ngrx/effects';
 * import {
 *   EntityMetadataMap,
 *   provideEntityData,
 *   withEffects,
 * } from '@ngrx/data';
 *
 * const entityMetadata: EntityMetadataMap = {
 *   Hero: {},
 *   Villain: {},
 * };
 * const pluralNames = { Hero: 'Heroes' };
 *
 * bootstrapApplication(AppComponent, {
 *   providers: [
 *     provideStore(),
 *     provideEffects(),
 *     provideEntityData({ entityMetadata, pluralNames }, withEffects()),
 *   ],
 * });
 * \`\`\`
 *
 * ### Providing entity data without effects
 *
 * When used without \`withEffects\` feature, the \`provideEntityData\` function is an alternative to \`EntityDataModuleWithoutEffects.forRoot\`.
 * \`\`\`ts
 * import { provideStore } from '@ngrx/store';
 * import { EntityMetadataMap, provideEntityData } from '@ngrx/data';
 *
 * const entityMetadata: EntityMetadataMap = {
 *   Musician: {},
 *   Song: {},
 * };
 *
 * bootstrapApplication(AppComponent, {
 *   providers: [
 *     provideStore(),
 *     provideEntityData({ entityMetadata }),
 *   ],
 * });
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function provideEntityData(config: "},{kind:"Reference",text:"EntityDataModuleConfig",canonicalReference:"@ngrx/data!EntityDataModuleConfig:interface"},{kind:"Content",text:", ...features: "},{kind:"Reference",text:"EntityDataFeature",canonicalReference:"@ngrx/data!~EntityDataFeature:interface"},{kind:"Content",text:"[]"},{kind:"Content",text:"): "},{kind:"Reference",text:"EnvironmentProviders",canonicalReference:"@angular/core!EnvironmentProviders:type"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/data/types/ngrx-data.d.ts",returnTypeTokenRange:{startIndex:6,endIndex:7},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"config",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1},{parameterName:"features",parameterTypeTokenRange:{startIndex:3,endIndex:5},isOptional:!1}],name:"provideEntityData",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Sets up base entity data providers with entity config. This function should to be used at the root level.

`,usageNotes:`

### Providing entity data with effects

When used with \`withEffects\` feature, the \`provideEntityData\` function is an alternative to \`EntityDataModule.forRoot\`
\`\`\`ts
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import {
  EntityMetadataMap,
  provideEntityData,
  withEffects,
} from '@ngrx/data';

const entityMetadata: EntityMetadataMap = {
  Hero: {},
  Villain: {},
};
const pluralNames = { Hero: 'Heroes' };

bootstrapApplication(AppComponent, {
  providers: [
    provideStore(),
    provideEffects(),
    provideEntityData({ entityMetadata, pluralNames }, withEffects()),
  ],
});
\`\`\`

### Providing entity data without effects

When used without \`withEffects\` feature, the \`provideEntityData\` function is an alternative to \`EntityDataModuleWithoutEffects.forRoot\`.
\`\`\`ts
import { provideStore } from '@ngrx/store';
import { EntityMetadataMap, provideEntityData } from '@ngrx/data';

const entityMetadata: EntityMetadataMap = {
  Musician: {},
  Song: {},
};

bootstrapApplication(AppComponent, {
  providers: [
    provideStore(),
    provideEntityData({ entityMetadata }),
  ],
});
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],r={name:t,canonicalReference:e,kind:n,fileUrlPath:a,isDeprecated:!1,members:i};export{e as canonicalReference,r as default,a as fileUrlPath,o as isDeprecated,n as kind,i as members,t as name};
