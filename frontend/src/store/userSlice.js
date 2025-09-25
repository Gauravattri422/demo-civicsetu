export const initialState = { profile: null, token: null };

export const actions = {
  setProfile: (payload) => ({ type: "user/setProfile", payload }),
  setToken: (payload) => ({ type: "user/setToken", payload }),
  clear: () => ({ type: "user/clear" }),
};

export function reducer(state = initialState, action) {
  switch (action.type) {
    case "user/setProfile":
      return { ...state, profile: action.payload };
    case "user/setToken":
      return { ...state, token: action.payload };
    case "user/clear":
      return initialState;
    default:
      return state;
  }
}
