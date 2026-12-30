# تحديث خصائص الحالة الإضافية في الـ entity {#additional-entity-state-properties-update}

يمكن إضافة خصائص (properties) إضافية إلى `State` الذي يمتد من `EntityState`. ويجب تحديث هذه الخصائص يدويًا. وكما في الحالة (state) غير الخاصة بالـ entities، يمكننا تحديث الخصائص المضافة داخل الـ reducer. ويمكن فعل ذلك مع استخدام الدوال (functions) المساعدة في `@ngrx/entity` أو بدونها.

توضح الخطوات أدناه كيفية توسيع مثال [Entity Adapter](guide/entity/adapter).

الاستخدام:

صرّح عن `selectedUserId` خاصية إضافية في الواجهة (interface).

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
  // additional state property
  selectedUserId: string | null;
}

export const adapter: EntityAdapter<User> =
  createEntityAdapter<User>();
```

</ngrx-code-example>

ثم أنشئ action لتحديث `selectedUserId`

<ngrx-code-example header="user.actions.ts">

```ts
import { createAction, props } from '@ngrx/store';
import { Update } from '@ngrx/entity';

import { User } from '../models/user.model';

export const selectUser = createAction(
  '[Users Page] Select User',
  props<{ userId: string }>()
);
export const loadUsers = createAction(
  '[User/API] Load Users',
  props<{ users: User[] }>()
);
```

</ngrx-code-example>

يُستخدم الـ entity adapter لتحديث خصائص `EntityState` فقط. أما خصائص الحالة الإضافية فتُحدَّث مثل خصائص الحالة العادية، كما في المثال أدناه.

<ngrx-code-example header="user.reducer.ts">

```ts
import {
  EntityState,
  EntityAdapter,
  createEntityAdapter,
} from '@ngrx/entity';
import { Action, createReducer, on } from '@ngrx/store';
import { User } from '../models/user.model';
import * as UserActions from '../actions/user.actions';

export interface State extends EntityState<User> {
  // additional state property
  selectedUserId: string | null;
}

export const adapter: EntityAdapter<User> =
  createEntityAdapter<User>();

export const initialState: State = adapter.getInitialState({
  // additional entity state properties
  selectedUserId: null,
});

export const reducer = createReducer(
  initialState,
  on(UserActions.selectUser, (state, { userId }) => {
    return { ...state, selectedUserId: userId };
  }),
  on(UserActions.loadUsers, (state, { users }) => {
    return adapter.addMany(users, { ...state, selectedUserId: null });
  })
);
```

</ngrx-code-example>
