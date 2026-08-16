function eventReducer(state, action) {
  switch (action.type) {
    case "REGISTER_EVENT":
      // Prevent duplicate registration
      if (
        state.some(
          (event) => event.id === action.payload.id
        )
      ) {
        return state;
      }

      return [
        ...state,
        {
          ...action.payload,
          type: "registered",
        },
      ];

    case "CREATE_EVENT":
      return [
        ...state,
        {
          ...action.payload,
          type: "created",
        },
      ];

    case "REMOVE_EVENT":
      return state.filter(
        (event) => event.id !== action.payload
      );

    default:
      return state;
  }
}

export default eventReducer;