import { ProjectLinks } from "@nocoo/basalt/components/app-header";
import { LoginBadge, LoginProviderButton, LoginScreen } from "@nocoo/basalt/components/login-badge";
import { ThemeToggle } from "@nocoo/basalt/components/theme-toggle";
import { Wallet } from "@nocoo/basalt/icons";
import { Logo } from "@/components/Logo";

export default function LoginPage() {
  const handleAccessSignIn = () => {
    // Cloudflare Access protects dashboard routes automatically.
    // Navigating to / or reloading prompts Cloudflare Access login.
    window.location.href = "/";
  };

  return (
    <LoginScreen
      actions={
        <>
          <ProjectLinks github="nocoo/wooly" hexly="wooly" name="Wooly" />
          <ThemeToggle
            aria-label="切换主题"
            labels={{
              light: "切换为浅色主题",
              dark: "切换为深色主题",
              system: "跟随系统主题",
            }}
          />
        </>
      }
      footer={<>© {new Date().getFullYear()} wooly</>}
    >
      <LoginBadge
        brandName="wooly."
        brandLogo={<Wallet className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />}
        roleLabel="访客"
        mark={<Logo size="lg" className="size-14 object-contain" />}
        title="欢迎使用"
        subtitle="验证身份以进入家庭权益控制台"
        status="安全身份验证"
        statusTone="success"
      >
        <LoginProviderButton provider="cloudflare" variant="secondary" onClick={handleAccessSignIn}>
          使用 Cloudflare Access 登录
        </LoginProviderButton>
      </LoginBadge>
    </LoginScreen>
  );
}
