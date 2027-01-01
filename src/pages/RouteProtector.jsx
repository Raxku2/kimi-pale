import { createSignal, onSettled, Show } from "solid-js";
import { userProfileStore } from "../store";
import { useSession } from "../hook";
import { useNavigate } from "@solidjs/router";

const RouteProtector = (props) => {
  const { whoami } = useSession();
  const nav = useNavigate();

  onSettled(() => {
    (async () => {
      //code here
      const res = await whoami();

      if (res) {
        userProfileStore.authenticated ? undefined : nav("/");
        return;
      }
      nav("/");
    })();
  });
  return (
    <div>
      <Show when={userProfileStore.authenticated}>{props.children}</Show>
    </div>
  );
};

export default RouteProtector;
