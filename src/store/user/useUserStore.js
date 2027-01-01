import { createStore } from "solid-js";

export const [userProfileStore, setUserProfileStore] = createStore({
  user: {
    name: "user",
    dp: "",
    email: "example@email.com",
    whatsapp: "098764321",
  },
  authenticated: false,
});
