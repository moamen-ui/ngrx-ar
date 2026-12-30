# Entity Adapter {#entity-adapter}

## createEntityAdapter<T> {#createentityadapter}

دالة (function) تُرجع entity adapter من نوع generic لمجموعة (collection) واحدة من حالة (state) الـ entity. ويوفّر الـ adapter المُرجَع دوال كثيرة لتنفيذ العمليات على نوع المجموعة. تأخذ الدالة كائنًا (object) فيه خاصيتان (properties) للإعداد.

- `selectId`: دالة لاختيار الـ id الأساسي للمجموعة. وهي اختيارية عندما يكون المفتاح الأساسي للـ entity هو `id`
- `sortComparer`: دالة مقارنة تُستخدم في [ترتيب](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort) المجموعة. لا حاجة إلى دالة المقارنة إلا إذا لزم ترتيب المجموعة قبل عرضها. اضبطها على `false` لترك المجموعة بلا ترتيب، وهو أفضل أداءً في عمليات CRUD.

الاستخدام:

<ngrx-code-example header="user.reducer.ts">

```ts
import {
  EntityState,
  EntityAdapter,
  createEntityAdapter,
} from '@ngrx/entity';

export interface User {
  id: string;
  name: string;
}

export interface State extends EntityState<User> {
  // additional entities state properties
  selectedUserId: string | null;
}

export function selectUserId(a: User): string {
  //In this case this would be optional since primary key is id
  return a.id;
}

export function sortByName(a: User, b: User): number {
  return a.name.localeCompare(b.name);
}

export const adapter: EntityAdapter<User> = createEntityAdapter<User>(
  {
    selectId: selectUserId,
    sortComparer: sortByName,
  }
);
```

</ngrx-code-example>

## دوال الـ adapter {#adapter-methods}

يوفّر كائن (object) الـ adapter المُرجَع عند استخدام createEntityAdapter هذه الدوال (functions). وتُستخدم داخل دالة الـ reducer لإدارة
مجموعة الـ entities بناءً على الـ actions التي توفّرها.

### getInitialState {#getinitialstate}

تُرجع `initialState` الخاصة بحالة (state) الـ entity بحسب النوع (type) المُمرَّر. وتُوفَّر أيضًا حالة إضافية عبر كائن (object) الإعدادات المُمرَّر. وتُمرَّر `initialState` إلى دالة (function) الـ reducer.

الاستخدام:

<ngrx-code-example header="user.reducer.ts">

```ts
import { Action, createReducer } from '@ngrx/store';
import {
  EntityState,
  EntityAdapter,
  createEntityAdapter,
} from '@ngrx/entity';

export interface User {
  id: string;
  name: string;
}

export interface State extends EntityState<User> {
  // additional entities state properties
  selectedUserId: string | null;
}

export const initialState: State = adapter.getInitialState({
  // additional entity state properties
  selectedUserId: null,
});

export const userReducer = createReducer(initialState);
```

</ngrx-code-example>

## دوال الـ adapter الخاصة بالمجموعة {#adapter-collection-methods}

يوفّر الـ entity adapter أيضًا دوال (functions) لتنفيذ العمليات على الـ entity. ويمكن لهذه الدوال تغيير
سجل واحد أو عدة سجلات في المرة الواحدة. وتُرجع كل دالة الحالة (state) المعدّلة حديثًا إذا حدثت تغييرات، وتُرجع الحالة نفسها
إذا لم تحدث أي تغييرات.

- `addOne`: تضيف entity واحدًا إلى المجموعة.
- `addMany`: تضيف عدة entities إلى المجموعة.
- `setAll`: تستبدل المجموعة الحالية بالمجموعة المُمرَّرة.
- `setOne`: تضيف entity واحدًا إلى المجموعة أو تستبدله.
- `setMany`: تضيف عدة entities إلى المجموعة أو تستبدلها.
- `removeOne`: تحذف entity واحدًا من المجموعة.
- `removeMany`: تحذف عدة entities من المجموعة، بحسب الـ id أو بحسب predicate.
- `removeAll`: تفرّغ مجموعة الـ entities.
- `updateOne`: تحدّث entity واحدًا في المجموعة. وتدعم التحديثات الجزئية.
- `updateMany`: تحدّث عدة entities في المجموعة. وتدعم التحديثات الجزئية.
- `upsertOne`: تضيف entity واحدًا إلى المجموعة أو تحدّثه.
- `upsertMany`: تضيف عدة entities إلى المجموعة أو تحدّثها.
- `mapOne`: تحدّث entity واحدًا في المجموعة بتحديد دالة map.
- `map`: تحدّث عدة entities في المجموعة بتحديد دالة map، على غرار [Array.map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map).

الاستخدام:

<ngrx-code-example header="user.model.ts">

```ts
export interface User {
  id: string;
  name: string;
}
```

</ngrx-code-example>

<ngrx-code-example header="user.actions.ts">

```ts
import { createAction, props } from '@ngrx/store';
import {
  Update,
  EntityMap,
  EntityMapOne,
  Predicate,
} from '@ngrx/entity';

import { User } from '../models/user.model';

export const loadUsers = createAction(
  '[User/API] Load Users',
  props<{ users: User[] }>()
);
export const setUsers = createAction(
  '[User/API] Set Users',
  props<{ users: User[] }>()
);
export const addUser = createAction(
  '[User/API] Add User',
  props<{ user: User }>()
);
export const setUser = createAction(
  '[User/API] Set User',
  props<{ user: User }>()
);
export const upsertUser = createAction(
  '[User/API] Upsert User',
  props<{ user: User }>()
);
export const addUsers = createAction(
  '[User/API] Add Users',
  props<{ users: User[] }>()
);
export const upsertUsers = createAction(
  '[User/API] Upsert Users',
  props<{ users: User[] }>()
);
export const updateUser = createAction(
  '[User/API] Update User',
  props<{ update: Update<User> }>()
);
export const updateUsers = createAction(
  '[User/API] Update Users',
  props<{ updates: Update<User>[] }>()
);
export const mapUser = createAction(
  '[User/API] Map User',
  props<{ entityMap: EntityMapOne<User> }>()
);
export const mapUsers = createAction(
  '[User/API] Map Users',
  props<{ entityMap: EntityMap<User> }>()
);
export const deleteUser = createAction(
  '[User/API] Delete User',
  props<{ id: string }>()
);
export const deleteUsers = createAction(
  '[User/API] Delete Users',
  props<{ ids: string[] }>()
);
export const deleteUsersByPredicate = createAction(
  '[User/API] Delete Users By Predicate',
  props<{ predicate: Predicate<User> }>()
);
export const clearUsers = createAction('[User/API] Clear Users');
```

</ngrx-code-example>

<ngrx-code-example header="user.reducer.ts">

```ts
import { Action, createReducer, on } from '@ngrx/store';
import {
  EntityState,
  EntityAdapter,
  createEntityAdapter,
} from '@ngrx/entity';
import { User } from '../models/user.model';
import * as UserActions from '../actions/user.actions';

export interface State extends EntityState<User> {
  // additional entities state properties
  selectedUserId: string | null;
}

export const adapter: EntityAdapter<User> =
  createEntityAdapter<User>();

export const initialState: State = adapter.getInitialState({
  // additional entity state properties
  selectedUserId: null,
});

export const userReducer = createReducer(
  initialState,
  on(UserActions.addUser, (state, { user }) => {
    return adapter.addOne(user, state);
  }),
  on(UserActions.setUser, (state, { user }) => {
    return adapter.setOne(user, state);
  }),
  on(UserActions.upsertUser, (state, { user }) => {
    return adapter.upsertOne(user, state);
  }),
  on(UserActions.addUsers, (state, { users }) => {
    return adapter.addMany(users, state);
  }),
  on(UserActions.upsertUsers, (state, { users }) => {
    return adapter.upsertMany(users, state);
  }),
  on(UserActions.updateUser, (state, { update }) => {
    return adapter.updateOne(update, state);
  }),
  on(UserActions.updateUsers, (state, { updates }) => {
    return adapter.updateMany(updates, state);
  }),
  on(UserActions.mapUser, (state, { entityMap }) => {
    return adapter.mapOne(entityMap, state);
  }),
  on(UserActions.mapUsers, (state, { entityMap }) => {
    return adapter.map(entityMap, state);
  }),
  on(UserActions.deleteUser, (state, { id }) => {
    return adapter.removeOne(id, state);
  }),
  on(UserActions.deleteUsers, (state, { ids }) => {
    return adapter.removeMany(ids, state);
  }),
  on(UserActions.deleteUsersByPredicate, (state, { predicate }) => {
    return adapter.removeMany(predicate, state);
  }),
  on(UserActions.loadUsers, (state, { users }) => {
    return adapter.setAll(users, state);
  }),
  on(UserActions.setUsers, (state, { users }) => {
    return adapter.setMany(users, state);
  }),
  on(UserActions.clearUsers, (state) => {
    return adapter.removeAll({ ...state, selectedUserId: null });
  })
);

export const getSelectedUserId = (state: State) =>
  state.selectedUserId;

// get the selectors
const { selectIds, selectEntities, selectAll, selectTotal } =
  adapter.getSelectors();

// select the array of user ids
export const selectUserIds = selectIds;

// select the dictionary of user entities
export const selectUserEntities = selectEntities;

// select the array of users
export const selectAllUsers = selectAll;

// select the total user count
export const selectUserTotal = selectTotal;
```

</ngrx-code-example>

### تحديثات الـ entities {#entity-updates}

هناك بعض المحاذير التي ينبغي معرفتها عند تحديث الـ entities باستخدام الـ entity adapter.

الأول أن `updateOne` و`updateMany` تستخدمان الواجهة (interface) `Update<T>` الموضحة أدناه. وهذا يدعم التحديثات الجزئية.

```typescript
interface UpdateStr<T> {
  id: string;
  changes: Partial<T>;
}

interface UpdateNum<T> {
  id: number;
  changes: Partial<T>;
}

type Update<T> = UpdateStr<T> | UpdateNum<T>;
```

والثاني أن `upsertOne` و`upsertMany` تنفّذان إضافة أو تحديثًا. ولا تدعم هاتان الدالتان التحديثات الجزئية.

### الـ selectors الخاصة بالـ entity {#entity-selectors}

توفّر الدالة `getSelectors` التي يُرجعها الـ entity adapter المُنشأ دوالَّ (functions) لاختيار المعلومات من الـ entity.

تأخذ الدالة `getSelectors` دالة selector وسيطًا (argument) وحيدًا لاختيار الجزء من الحالة (state) الخاص بـ entity محدد.

الاستخدام:

<ngrx-code-example header="index.ts">

```ts
import {
  createSelector,
  createFeatureSelector,
  ActionReducerMap,
} from '@ngrx/store';
import * as fromUser from './user.reducer';

export interface State {
  users: fromUser.State;
}

export const reducers: ActionReducerMap<State> = {
  users: fromUser.reducer,
};

export const selectUserState =
  createFeatureSelector<fromUser.State>('users');

export const selectUserIds = createSelector(
  selectUserState,
  fromUser.selectUserIds // shorthand for usersState => fromUser.selectUserIds(usersState)
);
export const selectUserEntities = createSelector(
  selectUserState,
  fromUser.selectUserEntities
);
export const selectAllUsers = createSelector(
  selectUserState,
  fromUser.selectAllUsers
);
export const selectUserTotal = createSelector(
  selectUserState,
  fromUser.selectUserTotal
);
export const selectCurrentUserId = createSelector(
  selectUserState,
  fromUser.getSelectedUserId
);

export const selectCurrentUser = createSelector(
  selectUserEntities,
  selectCurrentUserId,
  (userEntities, userId) => userId && userEntities[userId]
);
```

</ngrx-code-example>
