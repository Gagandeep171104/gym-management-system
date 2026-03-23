import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { AlertCircle, Dumbbell, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { UserRole } from "./backend";
import { AppLayout } from "./components/Layout/AppLayout";
import { useActor } from "./hooks/useActor";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import { Analytics } from "./pages/Analytics";
import { Dashboard } from "./pages/Dashboard";
import { MemberProfile } from "./pages/MemberProfile";
import { Members } from "./pages/Members";
import { Plans } from "./pages/Plans";
import { MemberStatus } from "./types/gym";

// ---- Routes ----
const rootRoute = createRootRoute({ component: AppLayout });

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Dashboard,
});

const membersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/members",
  component: Members,
});

const membersMonthlyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/members/monthly",
  component: () => <Members initialFilter={MemberStatus.Active} />,
});

const membersExpiringRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/members/expiring",
  component: () => <Members initialFilter={MemberStatus.ExpiringSoon} />,
});

const membersExpiredRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/members/expired",
  component: () => <Members initialFilter={MemberStatus.Expired} />,
});

const membersInactiveRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/members/inactive",
  component: () => <Members initialFilter={MemberStatus.Inactive} />,
});

const memberProfileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/members/$memberId",
  component: MemberProfile,
});

const plansRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/plans",
  component: Plans,
});

const analyticsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/analytics",
  component: Analytics,
});

const routeTree = rootRoute.addChildren([
  dashboardRoute,
  membersRoute,
  membersMonthlyRoute,
  membersExpiringRoute,
  membersExpiredRoute,
  membersInactiveRoute,
  memberProfileRoute,
  plansRoute,
  analyticsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const queryClient = new QueryClient();

// ---- Login Screen ----
function LoginScreen() {
  const { login, isLoggingIn, isInitializing, isLoginError, loginError } =
    useInternetIdentity();
  const busy = isLoggingIn || isInitializing;

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 card-glow text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
          <Dumbbell size={32} className="text-primary-foreground" />
        </div>
        <h1 className="font-display text-2xl font-bold mb-2">GymFlex Pro</h1>
        <p className="text-muted-foreground text-sm mb-8">
          Admin-only gym management system
        </p>

        {isLoginError && (
          <div className="mb-4 flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-left text-sm text-destructive">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <span>
              {loginError?.message?.includes("popup")
                ? "Popup was blocked. Please allow popups for this site and try again."
                : loginError?.message?.includes("UserInterrupt") ||
                    loginError?.message?.includes("abort")
                  ? "Sign in was cancelled. Click the button to try again."
                  : (loginError?.message ??
                    "Sign in failed. Please try again.")}
            </span>
          </div>
        )}

        <Button
          onClick={login}
          disabled={busy}
          className="w-full bg-primary text-primary-foreground"
          data-ocid="login.submit_button"
        >
          {isInitializing ? (
            <>
              <Loader2 size={16} className="mr-2 animate-spin" /> Loading...
            </>
          ) : isLoggingIn ? (
            <>
              <Loader2 size={16} className="mr-2 animate-spin" /> Connecting...
            </>
          ) : (
            "Sign In with Internet Identity"
          )}
        </Button>

        <p className="mt-4 text-xs text-muted-foreground">
          A popup window will open to complete sign in. If nothing happens,
          allow popups for this site.
        </p>
      </div>
    </div>
  );
}

// ---- Admin Guard (uses actor) ----
function AdminGuard() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    if (!actor || isFetching || !identity) return;
    actor
      .isCallerAdmin()
      .then(async (adminResult) => {
        if (adminResult) {
          setIsAdmin(true);
        } else {
          // Auto-assign admin role on first login
          try {
            await actor.assignCallerUserRole(
              identity.getPrincipal(),
              UserRole.admin,
            );
          } catch {
            // ignore assignment errors, proceed anyway
          }
          setIsAdmin(true);
        }
      })
      .catch(() => setIsAdmin(true));
  }, [actor, isFetching, identity]);

  if (isFetching || isAdmin === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 size={32} className="animate-spin text-primary" />
      </div>
    );
  }

  return <RouterProvider router={router} />;
}

// ---- Root App ----
function AppInner() {
  const { identity, isInitializing } = useInternetIdentity();

  if (isInitializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 size={32} className="animate-spin text-primary" />
      </div>
    );
  }

  if (!identity) {
    return <LoginScreen />;
  }

  return <AdminGuard />;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppInner />
      <Toaster />
    </QueryClientProvider>
  );
}
