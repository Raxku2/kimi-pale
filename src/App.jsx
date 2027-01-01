import { Loading, onSettled } from "solid-js";
import { Router } from "./router";
import { KaniLogoLoader } from "./ui";
import { useSession } from "./hook";
import { useNavigate } from "@solidjs/router";

const AppShell = (props) => {
  const { whoami } = useSession();
  const nav = useNavigate();

  onSettled(() => {
    whoami();
  });

  return (
    <Loading
      fallback={
        <div class="w-dvw h-dvh flex justify-center items-center">
          <KaniLogoLoader />
        </div>
      }
    >
      {props.children}
    </Loading>
  );
};

const App = () => {
  return <Router>{(props) => <AppShell>{props.children}</AppShell>}</Router>;
};

export default App;
