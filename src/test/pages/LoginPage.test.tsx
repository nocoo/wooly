import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "bun:test";
import { BasaltProviders } from "@/components/BasaltProviders";
import LoginPage from "@/pages/LoginPage";

const originalLocation = window.location;
const originalMatchMedia = window.matchMedia;

beforeEach(() => {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
});

afterEach(() => {
  Object.defineProperty(window, "location", {
    configurable: true,
    value: originalLocation,
  });
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: originalMatchMedia,
  });
  vi.restoreAllMocks();
});

function renderLoginPage() {
  return render(
    <MemoryRouter>
      <BasaltProviders>
        <LoginPage />
      </BasaltProviders>
    </MemoryRouter>,
  );
}

describe("LoginPage", () => {
  it("renders Basalt LoginBadge with wooly branding, top-right actions, and Cloudflare Access button", () => {
    const { container } = renderLoginPage();

    expect(container.querySelector('[data-slot="login-screen"]')).toBeInTheDocument();
    expect(container.querySelector('[data-slot="login-badge"]')).toBeInTheDocument();
    expect(screen.getByText("wooly.")).toBeInTheDocument();
    expect(screen.getByText("访客")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "欢迎使用" })).toBeInTheDocument();
    expect(screen.getByText("验证身份以进入家庭权益控制台")).toBeInTheDocument();
    expect(screen.getByText("Cloudflare Access")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "使用 Cloudflare Access 登录" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "切换主题" })).toBeInTheDocument();
    expect(container.querySelector('[data-slot="login-screen-footer"]')).not.toBeInTheDocument();
    expect(screen.queryByText(`© ${new Date().getFullYear()} wooly`)).not.toBeInTheDocument();
  });

  it("navigates to root to trigger Cloudflare Access sign-in on click", () => {
    const locationMock = { ...originalLocation, href: "/login" };
    Object.defineProperty(window, "location", {
      configurable: true,
      value: locationMock,
    });

    renderLoginPage();
    fireEvent.click(screen.getByRole("button", { name: "使用 Cloudflare Access 登录" }));

    expect(locationMock.href).toBe("/");
  });
});
