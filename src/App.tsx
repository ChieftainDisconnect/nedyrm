// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { RouterProvider } from "@tanstack/react-router";
import { Providers } from "@/components/providers";
import { router } from "@/router";

export default function App() {
  return (
    <Providers>
      <RouterProvider router={router} />
    </Providers>
  );
}
