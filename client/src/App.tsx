import { lazy, Suspense, useEffect } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import AdminDashboard from "./pages/AdminDashboard";
import BlogPost from "./pages/BlogPost";
import KairosMentoria from "./pages/KairosMentoria";
import Avaliacao from "./pages/Avaliacao";
import Links from "./pages/Links";
import Privacidade from "./pages/Privacidade";

// Carregam só quando abertas: o texto dos artigos não pesa no resto do site
const KairosArtigosLista = lazy(() =>
  import("./pages/KairosArtigos").then((m) => ({ default: m.KairosArtigosLista }))
);
const KairosArtigo = lazy(() =>
  import("./pages/KairosArtigos").then((m) => ({ default: m.KairosArtigo }))
);

function BlogRedirect() {
  useEffect(() => {
    window.location.replace("/#blog");
  }, []);
  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/kairosmentoria" component={KairosMentoria} />
      <Route path="/kairosmentoria/artigos">
        <Suspense fallback={null}><KairosArtigosLista /></Suspense>
      </Route>
      <Route path="/kairosmentoria/artigos/:slug">
        {(params) => <Suspense fallback={null}><KairosArtigo slug={params.slug} /></Suspense>}
      </Route>
      <Route path="/blog" component={BlogRedirect} />
      <Route path="/blog/:slug" component={BlogPost} />
      <Route path="/avaliacao" component={Avaliacao} />
      <Route path="/links" component={Links} />
      <Route path="/privacidade" component={Privacidade} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
