import { useEffect } from "react";
import { useLocation } from "wouter";
import Home from "@/pages/home";

interface RedirectHandlerProps {
  targetSection: string;
}

export default function RedirectHandler({ targetSection }: RedirectHandlerProps) {
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Redirect to home page first
    setLocation("/");
    
    // Small delay to ensure the page is loaded before scrolling
    const timer = setTimeout(() => {
      const section = document.getElementById(targetSection);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [targetSection, setLocation]);

  return <Home />;
}