import { useState, useCallback } from "react";
import { useLocation, useNavigate } from "react-router";
import { useMe } from "@/hooks/use-me";
import { getDisplayName } from "@/lib/user-display";
import {
  LayoutDashboard,
  Settings,
  Wallet,
  CheckCircle,
  type LucideIcon,
} from "@nocoo/basalt/icons";
import {
  Sidebar as BasaltSidebar,
  SidebarBrand,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarNav,
  SidebarSearch,
  SidebarToggle,
  SidebarUser,
  Avatar,
  AvatarFallback,
  AvatarImage,
  CommandPalette,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@nocoo/basalt";
import { TooltipProvider } from "@nocoo/basalt/components/tooltip";
import { APP_VERSION } from "@/lib/version";

const ACCESS_LOGOUT_URL = "/cdn-cgi/access/logout";

interface NavItem {
  title: string;
  icon: LucideIcon;
  path: string;
  badge?: number;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: "总览",
    items: [
      { title: "仪表盘", icon: LayoutDashboard, path: "/" },
      { title: "权益账户", icon: Wallet, path: "/sources" },
      { title: "核销台", icon: CheckCircle, path: "/tracker" },
    ],
  },
  {
    label: "系统",
    items: [{ title: "设置", icon: Settings, path: "/settings" }],
  },
];

function isActive(pathname: string, path: string): boolean {
  if (path === "/") return pathname === "/";
  return pathname.startsWith(path);
}

interface SidebarProps {
  ariaLabel: string;
  variant?: "desktop" | "mobile";
  className?: string;
  onNavigate?: () => void;
  onDismiss?: () => void;
}

function WoolySidebarBody({
  variant,
  onNavigate,
  onDismiss,
}: {
  variant?: SidebarProps["variant"];
  onNavigate?: () => void;
  onDismiss?: () => void;
}) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { data: meUser } = useMe();
  const [searchOpen, setSearchOpen] = useState(false);
  const {
    name: userName,
    initial,
    email: userEmail,
    avatar: userAvatarUrl,
  } = getDisplayName(meUser);

  const handleSelect = useCallback(
    (path: string) => {
      setSearchOpen(false);
      navigate(path);
      onNavigate?.();
    },
    [navigate, onNavigate],
  );

  const avatar = (
    <Avatar>
      {userAvatarUrl ? <AvatarImage src={userAvatarUrl} alt={userName} /> : null}
      <AvatarFallback className="text-basalt-sm">{initial}</AvatarFallback>
    </Avatar>
  );

  return (
    <>
      <SidebarHeader>
        <SidebarBrand
          logo={<img src="/logo-24.png" alt="" width={24} height={24} />}
          name="wooly"
          version={`v${APP_VERSION}`}
          action={
            variant === "mobile" ? (
              <SidebarToggle
                mode="dismiss"
                dismissLabel="关闭导航菜单"
                {...(onDismiss ? { onDismiss } : {})}
              />
            ) : (
              <SidebarToggle expandLabel="展开侧边栏" collapseLabel="收起侧边栏" />
            )
          }
        />
      </SidebarHeader>
      <SidebarNav>
        <SidebarSearch
          registerShortcut={variant !== "mobile"}
          shortcut="⌘K"
          onClick={(event) => {
            event.preventDefault();
            setSearchOpen(true);
          }}
        >
          搜索
        </SidebarSearch>
        {NAV_GROUPS.map((group) => (
          <SidebarGroup key={group.label} label={group.label}>
            {group.items.map((item) => {
              const Icon = item.icon;
              return (
                <SidebarItem
                  key={item.path}
                  href={item.path}
                  active={isActive(pathname, item.path)}
                  icon={<Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />}
                  label={item.title}
                  {...(item.badge != null && item.badge > 0
                    ? { count: item.badge, countTone: "attention" as const }
                    : {})}
                  onClick={onNavigate}
                />
              );
            })}
          </SidebarGroup>
        ))}
      </SidebarNav>
      <SidebarFooter>
        <SidebarUser
          name={userName}
          email={userEmail || undefined}
          avatar={avatar}
          tooltip={userName}
          signOutHref={ACCESS_LOGOUT_URL}
          signOutLabel="退出登录"
        />
      </SidebarFooter>

      <CommandPalette open={searchOpen} onOpenChange={setSearchOpen}>
        <CommandInput placeholder="搜索页面..." />
        <CommandList>
          <CommandEmpty>未找到结果</CommandEmpty>
          {NAV_GROUPS.map((group) => (
            <CommandGroup key={group.label} heading={group.label}>
              {group.items.map((item) => (
                <CommandItem
                  key={item.path}
                  value={item.title}
                  onSelect={() => handleSelect(item.path)}
                >
                  <item.icon className="h-4 w-4 text-basalt-muted-foreground" strokeWidth={1.5} />
                  <span>{item.title}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandPalette>
    </>
  );
}

export function AppSidebar({
  ariaLabel,
  variant = "desktop",
  className,
  onNavigate,
  onDismiss,
}: SidebarProps) {
  return (
    <TooltipProvider delayDuration={0}>
      <BasaltSidebar aria-label={ariaLabel} resizable={false} className={className}>
        <WoolySidebarBody
          variant={variant}
          {...(onNavigate ? { onNavigate } : {})}
          {...(onDismiss ? { onDismiss } : {})}
        />
      </BasaltSidebar>
    </TooltipProvider>
  );
}
