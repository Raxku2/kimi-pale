import { createEffect, createSignal } from "solid-js";
import { Button_Primary_critical, Button_Secondary, Container } from "../ui/components";
import { animate } from "animejs";
import { useSession } from "../hook/auth/useLogin";

const Dashboard = () => {
  const [menuVisibility, SetMenuVisibility] = createSignal(false);
  let menuRef;
  const { exeLogout } = useSession();

  createEffect(
    () => menuVisibility(),
    (menu) => {
      if (menu) {
        animate(menuRef, {
          x: "100%",
          ease: "none",
          duration: "100",
        });
      } else {
        animate(menuRef, {
          x: "0%",
          ease: "none",
          duration: "100",
        });
      }
    },
  );

  return (
    <main class={`h-dvh w-dvw flex select-none relative`}>
      <aside
        class="h-full w-[80%] md:w-[20%] absolute left-[-80%] md:left-[-20%] md:hidden  z-10"
        ref={menuRef}
      >
        <Container head={<span class="font-bold ">MENU</span>}>
          hello
          <Button_Secondary onClick={() => SetMenuVisibility(!menuVisibility())}>
            <i class="ph-bold pr-1  text-[24px] ph-text-indent"></i>
            <span>menu</span>
          </Button_Secondary>
        </Container>
      </aside>

      <aside class="h-full w-[80%] md:w-[20%] hidden md:block ">
        <Container head={<span class="font-bold ">MENU</span>}>
          <div class="h-full w-full  flex flex-col">
            <div class="flex-1">
              <button
                type=""
                class="p-4 bg-dark-micro-rule h-10  text-alabaster-ivory flex cursor-pointer font-medium hover:text-viridian-lime items-center w-full tracking-[2px] uppercase"
              >
                <div>
                  <span> Employee</span>
                </div>
              </button>
            </div>
            <div class="w-full">
              <Button_Primary_critical onClick={() => exeLogout()}>Logout</Button_Primary_critical>
            </div>
          </div>
        </Container>
      </aside>
      <section class={"h-full flex-1 bg-amber-300 flex flex-col lg:flex-col-reverse "}>
        <div class="w-full flex-1 bg-rouge-opera">section 1</div>
        <div class="w-full  text-6 bg-alabaster-ivory border-b border-noir-absolu py-3.5 px-7 flex justify-between  items-center ">
          <div class="md:hidden">
            <Button_Secondary onClick={() => SetMenuVisibility(!menuVisibility())}>
              <i class="ph-bold pr-1  text-[24px] ph-text-indent"></i>
              <span>menu</span>
            </Button_Secondary>
          </div>

          <h1>Dashboard</h1>
        </div>
      </section>
    </main>
  );
};

export default Dashboard;
