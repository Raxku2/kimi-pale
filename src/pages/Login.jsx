import { createEffect, createSignal, onSettled } from "solid-js";
import {
  Button_Primary,
  Button_Secondary,
  Container,
  InputEmail,
  InputNumber,
} from "../ui/components";
import { useSession } from "../hook";
import { setUserProfileStore, userProfileStore } from "../store";
import { useNavigate } from "@solidjs/router";

const Login = () => {
  let Email_Input_Ref, OTP_Input_Ref;

  const [loginEmail, setLoginEmail] = createSignal("");
  const [loginOTP, setLoginOTP] = createSignal();
  const [otpFieldVisibility, setOtpFieldVisibility] = createSignal(false);

  const { requestOTP, otpValidation } = useSession();

  const nav = useNavigate();

  const handle_otp_req_button_click = async () => {
    const res = await requestOTP(loginEmail(), "email", "employee_login");
    if (res) {
      setOtpFieldVisibility(true);
    }
  };

  const handle_otp_validate_button_click = async () => {
    await otpValidation(loginOTP(), loginEmail(), "employee_login");
  };

  onSettled(() => {
    Email_Input_Ref?.focus();
  });

  createEffect(
    () => ({ authStatus: userProfileStore.authenticated }),

    ({ authStatus }) => {
      if (authStatus) {
        nav("/dashboard");
      }
    },
  );

  return (
    <main class="bg-white w-dvw h-dvh flex flex-col justify-center items-center">
      <section class="w-[358px] md:w-[60%] lg:w-[40%] xl:w-[30%]">
        <Container head={<h1 class="font-bold text-[24px]   ">Employee Login</h1>}>
          <div class="flex items-end justify-between mb-10 ">
            <div class="pr-4 flex-1 ">
              <label class="uppercase ">e-mail</label>
              <InputEmail
                placeholder={"name@mail.com"}
                value={loginEmail()}
                onInput={(e) => {
                  setLoginEmail(e.target.value);
                }}
                ref={Email_Input_Ref}
              />
            </div>
            <Button_Secondary
              onClick={handle_otp_req_button_click}
              disable={loginEmail() == undefined || loginEmail() == null || loginEmail() == ""}
            >
              <span class="text-nowrap">GET OTP</span>
            </Button_Secondary>
          </div>
          <div
            class={`md:items-end mb-4 flex-col md:flex-row ${otpFieldVisibility() ? "flex " : "hidden"}`}
          >
            <div class="pb-1 w-full md:w-auto md:pr-4 md:flex-1">
              <label for="">OTP</label>
              <InputNumber
                placeholder={"------"}
                len={"4"}
                max={"999999"}
                ref={OTP_Input_Ref}
                value={loginOTP()}
                onInput={(e) => setLoginOTP(e.target.value)}
              />
            </div>
            <Button_Primary onClick={handle_otp_validate_button_click}>
              <span>Login</span>
            </Button_Primary>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default Login;
