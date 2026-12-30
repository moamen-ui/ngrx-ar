# واجهات Entity {#entity-interfaces}

## EntityState<T> {#entitystate}

الـ Entity State واجهة (interface) generic معرّفة مسبقًا لمجموعة (collection) entities معينة، وفيها ما يلي:

<ngrx-code-example header="EntityState Interface">

```ts
interface EntityState<V> {
  ids: string[] | number[];
  entities: { [id: string | id: number]: V };
}
```

</ngrx-code-example>

- `ids`: مصفوفة (array) بكل الـ ids الأساسية في المجموعة
- `entities`: قاموس (dictionary) للـ entities في المجموعة مفهرس بالـ id الأساسي

وسّع هذه الواجهة لإضافة أي خصائص (properties) إضافية إلى حالة (state) الـ entity.

الاستخدام:

<ngrx-code-example header="user.reducer.ts">

```ts
export interface User {
  id: string;
  name: string;
}

export interface State extends EntityState<User> {
  // additional entity state properties
  selectedUserId: string | null;
}
```

</ngrx-code-example>

## EntityAdapter<T> {#entityadapter}

توفّر واجهة (interface) نوع generic للـ entity adapter المُمرَّر. ويوفّر الـ entity adapter دوالًا (functions) كثيرة خاصة بالمجموعة لإدارة حالة (state) الـ entity.

الاستخدام:

<ngrx-code-example header="user.reducer.ts">

```ts
export const adapter: EntityAdapter<User> =
  createEntityAdapter<User>();
```

</ngrx-code-example>
