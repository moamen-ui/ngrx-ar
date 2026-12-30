# استخدام Entity Adapter مع Feature Creator {#using-entity-adapter-with-feature-creator}

توضح هذه الوصفة كيفية دمج [الـ entity adapter](/guide/entity/adapter#entity-adapter) (الـ selectors) داخل [extraSelectors](/guide/store/feature-creators#providing-extra-selectors).

وكمثال، لنلقِ نظرة على بعض الشيفرة من feature لإدارة حالة (state) المستخدمين.

ابدأ بتعريف الحالة الخاصة بالـ feature المسمّى `User`.

<ngrx-code-example header="users.state.ts">

```ts
import { EntityState, createEntityAdapter } from '@ngrx/entity';
import { User } from './user.model';

export interface State extends EntityState<User> {
  selectedUserId: string | null;
}

const adapter = createEntityAdapter<User>();

export const initialState: State = adapter.getInitialState({
  selectedUserId: null,
});
```

</ngrx-code-example>

ثم نعرّف الـ actions الخاصة بـ `User`، وهما `addUser` و`selectUser`.

<ngrx-code-example header="user-list-page.actions.ts">

```ts
import { createActionGroup, props } from '@ngrx/store';
import { User } from './user.model';

export const UserListPageActions = createActionGroup({
  source: 'User List Page',
  events: {
    addUser: props<{ user: User }>(),
    selectUser: props<{ userId: string }>(),
  },
});
```

</ngrx-code-example>

ثم استخدم الدالة (function) `createReducer` لإنشاء reducer للـ feature المسمّى `User`.

<ngrx-code-example header="users.state.ts">

```ts
import { createReducer, on } from '@ngrx/store';
import { UserListPageActions } from './user-list-page.actions';

const reducer = createReducer(
  initialState,
  on(UserListPageActions.addUser, (state, { user }) =>
    adapter.addOne(user, state)
  ),
  on(UserListPageActions.selectUser, (state, { userId }) => ({
    ...state,
    selectedUserId: userId,
  }))
);
```

</ngrx-code-example>

ثم أنشئ الـ feature المسمّى `User` باستخدام الدالة `createFeature`.
وهذا يولّد كل الـ selectors الأساسية تلقائيًا، ويمكننا تحديد selectors إضافية باستخدام الخيار `extraSelectors`.

<ngrx-code-example header="users.state.ts">

```ts
import { createFeature, createSelector } from '@ngrx/store';

export const usersFeature = createFeature({
  name: 'users',
  reducer,
  extraSelectors: ({
    selectUsersState,
    selectEntities,
    selectSelectedUserId,
  }) => ({
    ...adapter.getSelectors(selectUsersState),
    selectIsUserSelected: createSelector(
      selectSelectedUserId,
      (selectedId) => selectedId !== null
    ),
    selectSelectedUser: createSelector(
      selectSelectedUserId,
      selectEntities,
      (selectedId, entities) =>
        selectedId ? entities[selectedId] : null
    ),
  }),
});
```

</ngrx-code-example>

لاستخدام الـ selector داخل الـ component، استخدم `inject` لحقن `Store` واختر البيانات من الحالة باستخدام الـ selectors التي ولّدتها الدالة `createFeature`.

<ngrx-code-example header="user-list.component.ts">

```ts
import { usersFeature } from './users.state';

@Component({
  /* ... */
})
export class UserListComponent {
  private readonly store = inject(Store);

  readonly users$ = this.store.select(usersFeature.selectAll);
  readonly isUserSelected$ = this.store.select(
    usersFeature.selectIsUserSelected
  );
  readonly selectedUser$ = this.store.select(
    usersFeature.selectSelectedUser
  );
}
```

</ngrx-code-example>
