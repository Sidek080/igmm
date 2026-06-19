import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import NotFound from "@/pages/not-found";
import Datenschutz from "@/pages/datenschutz";
import Impressum from "@/pages/impressum";
import AGB from "@/pages/agb";
import RedirectHandler from "@/components/redirect-handler";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/malerei">
        <RedirectHandler targetSection="services" />
      </Route>
      <Route path="/anstrich">
        <RedirectHandler targetSection="services" />
      </Route>
      <Route path="/kontakt">
        <RedirectHandler targetSection="contact" />
      </Route>
      <Route path="/datenschutz" component={Datenschutz} />
      <Route path="/impressum" component={Impressum} />
      <Route path="/agb" component={AGB} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
