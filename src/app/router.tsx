import { createBrowserRouter } from "react-router";
import { RootLayout } from "@/components/layout/RootLayout";
import { paths } from "@/config/navigation";
import HomePage from "@/pages/home";

const page = (load: () => Promise<{ default: React.ComponentType }>) => ({
  lazy: async () => ({ Component: (await load()).default }),
});

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    // Shown only on a cold load of a lazily loaded page.
    HydrateFallback: () => <div className="min-h-svh bg-sea" />,
    children: [
      { path: paths.home, element: <HomePage /> },
      { path: paths.about, ...page(() => import("@/pages/about")) },
      { path: paths.services, ...page(() => import("@/pages/services")) },
      {
        path: paths.vesselSupport,
        ...page(() => import("@/pages/vessel-support")),
      },
      { path: paths.team, ...page(() => import("@/pages/team")) },
      { path: paths.contact, ...page(() => import("@/pages/contact")) },
      { path: "*", ...page(() => import("@/pages/not-found")) },
    ],
  },
]);
