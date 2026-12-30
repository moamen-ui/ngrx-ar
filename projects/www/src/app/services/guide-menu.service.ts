import { Injectable } from '@angular/core';

export type Link = { kind: 'link'; url: string; text: string };
export type Section = {
  kind: 'section';
  title: string;
  children: (Link | Section | LineBreak)[];
};
export type LineBreak = { kind: 'break' };
export type FlattenedLink = { url: string; text: string; parents: string[] };

export const link = (text: string, url: string): Link => ({
  kind: 'link',
  url,
  text,
});
export const section = (
  title: string,
  children: (Link | Section | LineBreak)[]
): Section => ({
  kind: 'section',
  title,
  children,
});
export const lineBreak = (): LineBreak => ({ kind: 'break' });

const MORE_PACKAGES = 'مكتبات أخرى';

@Injectable({ providedIn: 'root' })
export class GuideMenuService {
  private readonly links = section('دليل NgRx', [
    section('Store', [
      link('لماذا نستخدم Store؟', '/guide/store/why'),
      link('البدء', '/guide/store'),
      link('الدليل التفصيلي', '/guide/store/walkthrough'),
      link('التثبيت', '/guide/store/install'),
      section('البنية', [
        link('الـ actions', '/guide/store/actions'),
        link('الـ reducers', '/guide/store/reducers'),
        link('الـ selectors', '/guide/store/selectors'),
      ]),
      section('مواضيع متقدمة', [
        link('الـ meta-reducers', '/guide/store/metareducers'),
        link('الـ Feature Creators', '/guide/store/feature-creators'),
        link('الـ Action Groups', '/guide/store/action-groups'),
      ]),
      section('وصفات', [
        link('استخدام الـ Dependency Injection', '/guide/store/recipes/injecting'),
        link('استخدام Store في AngularJS', '/guide/store/recipes/downgrade'),
      ]),
      section('Devtools', [
        link('نظرة عامة', '/guide/store-devtools'),
        link('التثبيت', '/guide/store-devtools/install'),
        link('الإعدادات', '/guide/store-devtools/config'),
        section('وصفات', [
          link(
            'الاستبعاد من بيئة الإنتاج',
            '/guide/store-devtools/recipes/exclude'
          ),
        ]),
      ]),
      link('الـ runtime checks', '/guide/store/configuration/runtime-checks'),
      link('الاختبار', '/guide/store/testing'),
    ]),
    section('Effects', [
      link('نظرة عامة', '/guide/effects'),
      link('التثبيت', '/guide/effects/install'),
      link('الاختبار', '/guide/effects/testing'),
      link('دورة الحياة', '/guide/effects/lifecycle'),
      link('الـ operators', '/guide/effects/operators'),
    ]),
    section('Signals', [
      link('نظرة عامة', '/guide/signals'),
      link('التثبيت', '/guide/signals/install'),
      section('SignalStore', [
        link('المفاهيم الأساسية', '/guide/signals/signal-store'),
        link('الـ lifecycle hooks', '/guide/signals/signal-store/lifecycle-hooks'),
        link(
          'الخصائص المخصصة للـ store',
          '/guide/signals/signal-store/custom-store-properties'
        ),
        link('الحالة المرتبطة', '/guide/signals/signal-store/linked-state'),
        link('تتبّع الحالة', '/guide/signals/signal-store/state-tracking'),
        link(
          'أعضاء الـ store الخاصة',
          '/guide/signals/signal-store/private-store-members'
        ),
        link(
          'الـ features المخصصة للـ store',
          '/guide/signals/signal-store/custom-store-features'
        ),
        link(
          'إدارة الـ entities',
          '/guide/signals/signal-store/entity-management'
        ),
        link('الأحداث', '/guide/signals/signal-store/events'),
        link('الاختبار', '/guide/signals/signal-store/testing'),
      ]),
      link('SignalState', '/guide/signals/signal-state'),
      link('DeepComputed', '/guide/signals/deep-computed'),
      link('SignalMethod', '/guide/signals/signal-method'),
      link('تكامل RxJS', '/guide/signals/rxjs-integration'),
      link('إضافات الـ Resource', '/guide/signals/resource-extensions'),
      link('الأسئلة الشائعة', '/guide/signals/faq'),
    ]),
    section('Entity', [
      link('نظرة عامة', '/guide/entity'),
      link('التثبيت', '/guide/entity/install'),
      link('واجهات Entity', '/guide/entity/interfaces'),
      link('الـ Entity Adapter', '/guide/entity/adapter'),
      section('وصفات', [
        link(
          'خصائص الحالة الإضافية',
          '/guide/entity/recipes/additional-state-properties'
        ),
        link(
          'استخدام Entity Adapter مع Feature Creator',
          '/guide/entity/recipes/entity-adapter-with-feature-creator'
        ),
      ]),
    ]),
    section('Router Store', [
      link('نظرة عامة', '/guide/router-store'),
      link('التثبيت', '/guide/router-store/install'),
      link('الـ actions', '/guide/router-store/actions'),
      link('الـ selectors', '/guide/router-store/selectors'),
      link('الإعدادات', '/guide/router-store/configuration'),
    ]),
    section('Operators', [
      link('نظرة عامة', '/guide/operators'),
      link('التثبيت', '/guide/operators/install'),
      link('الـ Operators', '/guide/operators/operators'),
    ]),
    section(MORE_PACKAGES, [
      section('Component Store', [
        link('نظرة عامة', '/guide/component-store'),
        link('التثبيت', '/guide/component-store/install'),
        section('البنية', [
          link('التهيئة', '/guide/component-store/initialization'),
          link('القراءة', '/guide/component-store/read'),
          link('الكتابة', '/guide/component-store/write'),
          link('الـ Effects', '/guide/component-store/effect'),
        ]),
        link('دورة الحياة', '/guide/component-store/lifecycle'),
        link('مقارنة بين ComponentStore وStore', '/guide/component-store/comparison'),
        link('الاستخدام', '/guide/component-store/usage'),
      ]),
      section('Component', [
        link('نظرة عامة', '/guide/component'),
        link('التثبيت', '/guide/component/install'),
        link('الـ Let Directive', '/guide/component/let'),
        link('الـ Push Pipe', '/guide/component/push'),
      ]),
      section('Data', [
        link('نظرة عامة', '/guide/data'),
        link('التثبيت', '/guide/data/install'),
        section('البنية', [
          link('نظرة عامة', '/guide/data/architecture-overview'),
          link('الـ Entity Metadata', '/guide/data/entity-metadata'),
          link('الـ Entity Actions', '/guide/data/entity-actions'),
          link('الـ Entity Collection', '/guide/data/entity-collection'),
          link(
            'الـ EntityCollectionService',
            '/guide/data/entity-collection-service'
          ),
          link('الـ Entity DataService', '/guide/data/entity-dataservice'),
          link('الـ Entity Effects', '/guide/data/entity-effects'),
          link('الـ Entity Reducer', '/guide/data/entity-reducer'),
          link('الـ EntityServices', '/guide/data/entity-services'),
        ]),
        section('مواضيع متقدمة', [
          link('حفظ عدة entities', '/guide/data/save-entities'),
          link('الـ EntityChangeTracker', '/guide/data/entity-change-tracker'),
          link('نقاط الامتداد', '/guide/data/extension-points'),
        ]),
        link('الأسئلة الشائعة', '/guide/data/faq'),
        link('القيود', '/guide/data/limitations'),
      ]),
    ]),
    lineBreak(),
    section('Schematics', [
      link('نظرة عامة', '/guide/schematics'),
      link('التثبيت', '/guide/schematics/install'),
      section('المجموعة', [
        link('الـ store', '/guide/schematics/store'),
        link('الـ action', '/guide/schematics/action'),
        link('الـ reducer', '/guide/schematics/reducer'),
        link('الـ selector', '/guide/schematics/selector'),
        link('الـ container', '/guide/schematics/container'),
        link('الـ effect', '/guide/schematics/effect'),
        link('الـ entity', '/guide/schematics/entity'),
        link('الـ feature', '/guide/schematics/feature'),
      ]),
    ]),
    section('ESLint Plugin', [
      link('نظرة عامة', '/guide/eslint-plugin'),
      link('التثبيت', '/guide/eslint-plugin/install'),
    ]),
    lineBreak(),
    section('موارد المطورين', [
      link('المصطلحات', '/guide/glossary'),
      section('الـ migrations', [
        link('الإصدار V22', '/guide/migration/v22'),
        link('الإصدار V21', '/guide/migration/v21'),
        link('الإصدار V20', '/guide/migration/v20'),
        link('الإصدار V19', '/guide/migration/v19'),
        link('الإصدار V18', '/guide/migration/v18'),
        link('الإصدار V17', '/guide/migration/v17'),
        link('الإصدار V16', '/guide/migration/v16'),
        link('الإصدار V15', '/guide/migration/v15'),
        link('الإصدار V14', '/guide/migration/v14'),
        link('الإصدار V13', '/guide/migration/v13'),
        link('الإصدار V12', '/guide/migration/v12'),
        link('الإصدار V11', '/guide/migration/v11'),
        link('الإصدار V10', '/guide/migration/v10'),
        link('الإصدار V9', '/guide/migration/v9'),
        link('الإصدار V8', '/guide/migration/v8'),
        link('الإصدار V7', '/guide/migration/v7'),
        link('الإصدار V4', '/guide/migration/v4'),
      ]),
    ]),
  ]);

  private readonly flattenedLinks = this.links.children.flatMap((section) =>
    section.kind === 'section' ? this.flattenLinks(section) : []
  );

  private flattenLinks(
    section: Section,
    parents: string[] = [section.title]
  ): FlattenedLink[] {
    const links: FlattenedLink[] = [];

    for (const child of section.children) {
      if (child.kind === 'link') {
        links.push({
          url: child.url,
          text: child.text,
          parents: parents.filter((parent) => parent !== MORE_PACKAGES),
        });
      } else if (child.kind === 'section') {
        links.push(...this.flattenLinks(child, [...parents, child.title]));
      }
    }

    return links;
  }

  getMenu(): Section {
    return this.links;
  }

  getNextLink(url: string): FlattenedLink | null {
    const index = this.flattenedLinks.findIndex((link) => link.url === url);

    if (index === -1) {
      return null;
    }

    return this.flattenedLinks[index + 1] ?? null;
  }

  getPreviousLink(url: string): FlattenedLink | null {
    const index = this.flattenedLinks.findIndex((link) => link.url === url);

    if (index === -1) {
      return null;
    }

    return this.flattenedLinks[index - 1] ?? null;
  }
}
