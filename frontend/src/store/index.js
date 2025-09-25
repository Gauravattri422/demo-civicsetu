import React, { createContext, useContext, useMemo, useReducer } from "react";
import * as user from "./userSlice";
import * as admin from "./adminSlice";

// Simple combineReducers helper
function combineReducers(reducers) {
  return (state, action) => {
    const nextState = {};
    let changed = false;
    for (const key of Object.keys(reducers)) {
      const prev = state[key];
      const next = reducers[key](prev, action);
      nextState[key] = next;
      changed ||= next !== prev;
    }
    return changed ? nextState : state;
  };
}

const initialState = {
  user: user.initialState,
  admin: admin.initialState,
};

const rootReducer = combineReducers({
  user: user.reducer,
  admin: admin.reducer,
});

const StoreContext = createContext(null);

export function AppStoreProvider({ children }) {
  const [state, dispatch] = useReducer(rootReducer, initialState);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return React.createElement(StoreContext.Provider, { value }, children);
}

export function useAppDispatch() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useAppDispatch must be used within AppStoreProvider");
  return ctx.dispatch;
}

export function useAppSelector(selector) {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useAppSelector must be used within AppStoreProvider");
  return selector(ctx.state);
}

// Re-export actions for convenience
export const actions = {
  user: user.actions,
  admin: admin.actions,
};

export default StoreContext;
