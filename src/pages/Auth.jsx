import { onSettled } from "solid-js";
import { useSession } from "../hook";
import { useNavigate } from "@solidjs/router";
import { userProfileStore } from "../store";

const Auth = () => {
  const { whoami } = useSession();
  const nav = useNavigate();

  onSettled(() => {
    (async () => {
      await whoami();
      if (userProfileStore.authenticated) {
        nav("/dashboard");
        return;
      }
      nav("/");
    })();
  });
  return <div>auth</div>;
};

export default Auth;
