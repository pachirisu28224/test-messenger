import { useEffect } from "react";

import { useAuthStore } from "@/stores/authStore";

import { useServiceContextStore } from "@/stores/serviceContextStore";

export default function ServiceContextInitializer() {
  const user = useAuthStore((state) => state.user);

  const initializeContext = useServiceContextStore(
    (state) => state.initializeContext,
  );

  const resetContext = useServiceContextStore((state) => state.resetContext);

  useEffect(() => {
    if (user) {
      initializeContext(user);
    } else {
      resetContext();
    }
  }, [user, initializeContext, resetContext]);

  return null;
}
