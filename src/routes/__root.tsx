import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useState, useCallback, type ReactNode } from "react";
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { AuthProvider } from '@/components/auth-context';
import { Header, Footer } from '@/components/site-shell';
import type { Profile, AccountRole } from '@/lib/career';
import { Toaster } from 'sonner';

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "CareerLink — Careers without borders" },
      { name: "description", content: "Local experience and professional networks for displaced talent in Kenya." },
      { name: "author", content: "CareerLink" },
      { property: "og:title", content: "CareerLink — Careers without borders" },
      { property: "og:description", content: "Local experience and professional networks for displaced talent in Kenya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Lovable" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  const [user,setUser]=useState<User|null>(null);
  const [profile,setProfile]=useState<Profile|null>(null);
  const [role,setRole]=useState<AccountRole|null>(null);
  const [loading,setLoading]=useState(true);
  const refresh=useCallback(async()=>{
    const {data}=await supabase.auth.getUser();
    setUser(data.user);
    if(data.user){
      const [p,r]=await Promise.all([supabase.from('profiles').select('*').eq('id',data.user.id).maybeSingle(),supabase.from('user_roles').select('role').eq('user_id',data.user.id).maybeSingle()]);
      setProfile(p.data);setRole(r.data?.role??null);
    }else{setProfile(null);setRole(null);}
    setLoading(false);
  },[]);
  useEffect(()=>{
    void refresh();
    const {data:{subscription}}=supabase.auth.onAuthStateChange(event=>{
      if(event!=='SIGNED_IN'&&event!=='SIGNED_OUT'&&event!=='USER_UPDATED')return;
      if(event==='SIGNED_OUT'){setUser(null);setProfile(null);setRole(null);}
      setTimeout(()=>{void refresh();void router.invalidate();if(event!=='SIGNED_OUT')void queryClient.invalidateQueries();},0);
    });
    return ()=>subscription.unsubscribe();
  },[refresh,router,queryClient]);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider value={{user,profile,role,loading,refresh}}>
        <Header/><main><Outlet /></main><Footer/>
        <Toaster richColors position="top-right"/>
      </AuthProvider>
    </QueryClientProvider>
  );
}
