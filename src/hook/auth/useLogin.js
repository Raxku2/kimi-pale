import { useNavigate } from "@solidjs/router";
import { useFetch } from "../api/useFetch";
import { setUserProfileStore } from "../../store";

export const useSession = () => {
  const nav = useNavigate();
  const { apiFetch } = useFetch();
  const requestOTP = async (id, channel, purpose) => {
    if (!id || !channel || !purpose) {
      return;
    }

    try {
      const res = await apiFetch("/auth/valid_employee", {
        params: {
          id: id,
          channel: channel,
        },
      });
      if (!res.name) {
        return;
      }
    } catch (err) {
      const status = err?.response?.status;

      if (status == 404) {
        console.log("not found");
        return;
      }
    }

    console.log("req otp");
    try {
      const res = await apiFetch("/auth/otp", {
        params: {
          id: id,
          channel: channel,
          purpose: purpose,
        },
      });
      console.log(res);
      return true;
    } catch (error) {
      console.log("error to send otp");
    }
  };

  const otpValidation = async (otp, id, purpose) => {
    if (!otp || !id || !purpose) {
      return;
    }
    try {
      const res = await apiFetch("/auth/otp/validate", {
        params: {
          id: id,
          otp: otp,
          purpose: purpose,
        },
      });

      res && nav("/auth");
    } catch (error) {
      return;
    }
  };

  const whoami = async () => {
    try {
      const res = await apiFetch("/auth/me", {});
      setUserProfileStore((draft) => {
        draft.user = res;
        draft.authenticated = true;
      });
      return true;
    } catch (error) {
      setUserProfileStore((draft) => {
        draft.authenticated = false;
      });
      return;
    }
  };

  const exeLogout = () => {
    nav("/");
  };

  return {
    whoami,
    otpValidation,
    exeLogout,
    requestOTP,
  };
};
