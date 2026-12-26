import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from "react";
import { Link } from "react-router";
import { ThemeProvider, TooltipProvider, LinkProvider, Toaster } from "@nocoo/basalt";
import { AccentProvider } from "@nocoo/basalt/providers/accent";

const PALETTE_OVERRIDES = {
  primary: {
    light: "320 70% 55%",
    dark: "320 70% 60%",
  },
} as const;

type AppRouterLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children?: ReactNode;
};

const AppRouterLink = forwardRef<HTMLAnchorElement, AppRouterLinkProps>(function AppRouterLink(
  { href, children, ...props },
  ref,
) {
  if (/^(https?:\/\/|mailto:|tel:|\/cdn-cgi\/)/.test(href)) {
    return (
      <a ref={ref} href={href} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link ref={ref} to={href} {...props}>
      {children}
    </Link>
  );
});

export function BasaltProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider defaultTheme="system" storageKey="theme">
      <AccentProvider defaultAccent="primary" paletteOverrides={PALETTE_OVERRIDES}>
        <LinkProvider render={AppRouterLink}>
          <TooltipProvider>
            {children}
            <Toaster />
          </TooltipProvider>
        </LinkProvider>
      </AccentProvider>
    </ThemeProvider>
  );
}
