export const initialState = { stats: {}, profile: null };

export const actions = {
  setStats: (payload) => ({ type: "admin/setStats", payload }),
  setProfile: (payload) => ({ type: "admin/setProfile", payload }),
  clear: () => ({ type: "admin/clear" }),
};

export function reducer(state = initialState, action) {
  switch (action.type) {
    case "admin/setStats":
      return { ...state, stats: action.payload };
    case "admin/setProfile":
      return { ...state, profile: action.payload };
    case "admin/clear":
      return initialState;
    default:
      return state;
  }
}
