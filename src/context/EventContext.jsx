import { createContext, useReducer } from "react";
import eventReducer from "../reducer/eventReducer";

export const EventContext = createContext();

function EventProvider({ children }) {
  const [myEvents, dispatch] = useReducer(
    eventReducer,
    []
  );

  // Register for an existing event
  const registerEvent = (event) => {
    dispatch({
      type: "REGISTER_EVENT",
      payload: event,
    });
  };

  // Create a new event
  const createEvent = (event) => {
    dispatch({
      type: "CREATE_EVENT",
      payload: event,
    });
  };

  // Remove event
  const removeEvent = (id) => {
    dispatch({
      type: "REMOVE_EVENT",
      payload: id,
    });
  };

  return (
    <EventContext.Provider
      value={{
        myEvents,
        registeredEvents: myEvents,
        registerEvent,
        createEvent,
        removeEvent,
      }}
    >
      {children}
    </EventContext.Provider>
  );
}

export { EventProvider };