import { Suspense, useEffect, useId, useRef } from "react";
import { useLocation } from "react-router";
import { AppShell, AppMain, AppSkipLink } from "@nocoo/basalt/components/app-shell";
import { AppHeader, AppHeaderMenuButton, ProjectLinks } from "@nocoo/basalt/components/app-header";
import { ThemeToggle } from "@nocoo/basalt/components/theme-toggle";
import { ContentIsland, LayerCard, SidebarDrawer, SidebarProvider } from "@nocoo/basalt";
import { AppSidebar } from "@/components/AppSidebar";
import { MobileNavProvider, useMobileNav } from "@/components/layout/mobile-nav-context";

const PAGE_TITLES: Record<string, string> = {
  "/": "仪表盘",
  "/sources": "权益账户",
  "/tracker": "核销台",
  "/settings": "设置",
};

function DashboardLayoutInner({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const { mobileOpen, setMobileOpen } = useMobileNav();
  const menuButton = useRef<HTMLButtonElement>(null);
  const drawerId = useId();

  const title = PAGE_TITLES[pathname] ?? (pathname.startsWith("/sources/") ? "账户详情" : "仪表盘");

  const breadcrumbs: { href?: string; label: React.ReactNode }[] = [{ href: "/", label: "首页" }];
  if (pathname.startsWith("/sources/")) {
    breadcrumbs.push({ href: "/sources", label: "权益账户" });
  }

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, setMobileOpen]);

  return (
    <AppShell>
      <AppSkipLink href="#main-content">跳至主内容</AppSkipLink>

      <SidebarProvider storageKey="wooly:sidebar-collapsed">
        <AppSidebar ariaLabel="主导航" className="hidden md:flex" />
      </SidebarProvider>

      <SidebarDrawer
        id={drawerId}
        open={mobileOpen}
        onOpenChange={setMobileOpen}
        returnFocusRef={menuButton}
        title="导航菜单"
        description="浏览 Wooly 的主要页面"
      >
        <AppSidebar
          ariaLabel="主导航抽屉"
          variant="mobile"
          onNavigate={() => setMobileOpen(false)}
          onDismiss={() => setMobileOpen(false)}
        />
      </SidebarDrawer>

      <AppMain>
        <AppHeader
          leading={
            <AppHeaderMenuButton
              ref={menuButton}
              className="md:hidden"
              label="打开导航菜单"
              aria-expanded={mobileOpen}
              aria-haspopup="dialog"
              aria-controls={drawerId}
              onClick={() => setMobileOpen(true)}
            />
          }
          breadcrumbs={breadcrumbs}
          breadcrumbsLabel="面包屑导航"
          title={title}
          titleAs="span"
          actions={
            <>
              <ProjectLinks github="nocoo/wooly" hexly="wooly" name="Wooly" />
              <ThemeToggle
                labels={{
                  light: "Switch to light theme",
                  dark: "Switch to dark theme",
                  system: "Use system theme",
                }}
              />
            </>
          }
        />

        <ContentIsland>
          <Suspense key={pathname} fallback={<LayerCard.Loading label="页面加载中..." />}>
            {children}
          </Suspense>
        </ContentIsland>
      </AppMain>
    </AppShell>
  );
}

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <MobileNavProvider>
      <DashboardLayoutInner>{children}</DashboardLayoutInner>
    </MobileNavProvider>
  );
}
