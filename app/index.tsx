import { useRouter } from "expo-router";
import { useEffect } from "react";
import { auth } from "../src/firebase";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!auth.currentUser) {
        router.replace("/auth/login");
      } else {
        router.replace("/home");
      }
    }, 50); // 50ms para garantir montagem do Root Layout

    return () => clearTimeout(timer);
  }, []);

  return null;
}
