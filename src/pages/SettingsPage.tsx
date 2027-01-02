import { useState } from "react";
import { useSession } from "@/components/SessionProvider";
import {
  Users,
  Globe,
  Palette,
  UserCircle,
  Plus,
  Pencil,
  Trash2,
  LogOut,
} from "@nocoo/basalt/icons";
import { PageHeader } from "@nocoo/basalt/components/page-header";
import { Button, LayerCard, ThemeToggle } from "@nocoo/basalt";
import { useSettingsViewModel } from "@/viewmodels/useSettingsViewModel";
import { MemberFormDialog } from "@/components/MemberFormDialog";
import { DeleteConfirmDialog } from "@/components/DeleteConfirmDialog";
import { TimezoneSelect } from "@/components/TimezoneSelect";
import { SettingsSkeleton } from "@/components/SettingsSkeleton";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "members", label: "受益人", icon: Users },
  { id: "preferences", label: "偏好设置", icon: Palette },
  { id: "timezone", label: "时区", icon: Globe },
  { id: "account", label: "账户", icon: UserCircle },
] as const;

export default function SettingsPage() {
  const vm = useSettingsViewModel();
  const { user, logout } = useSession();

  const [deleteTarget, setDeleteTarget] = useState<{
    id: string;
    name: string;
  } | null>(null);

  const handleFormSubmit = () => {
    if (vm.editingMemberId) {
      vm.handleUpdateMember();
    } else {
      vm.handleCreateMember();
    }
  };

  const handleDeleteClick = (memberId: string, memberName: string) => {
    vm.checkMemberDeps(memberId);
    setDeleteTarget({ id: memberId, name: memberName });
  };

  const confirmDelete = () => {
    if (deleteTarget) {
      vm.handleDeleteMember(deleteTarget.id);
      setDeleteTarget(null);
    }
  };

  if (vm.loading) {
    return <SettingsSkeleton />;
  }

  // Page-root visual state — see docs/07-ui-design-audit.md §3.5.3.
  const visualState = vm.members.length === 0 ? "empty" : "normal";

  return (
    <div className="space-y-basalt-layout-lg" data-visual-state={visualState}>
      <PageHeader title="设置" description="管理家庭受益人、偏好设置、时区与账户登录状态" />

      <div className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-4">
        {/* Left nav */}
        <nav className="min-w-0 lg:col-span-1">
          <LayerCard className="space-y-1">
            {SECTIONS.map((section) => {
              const isActive = vm.activeSection === section.id;
              return (
                <Button
                  key={section.id}
                  variant={isActive ? "secondary" : "ghost"}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => vm.setActiveSection(section.id)}
                  className={cn(
                    "w-full justify-start",
                    !isActive && "font-normal text-basalt-muted-foreground",
                  )}
                  icon={<section.icon className="h-4 w-4" strokeWidth={1.5} />}
                >
                  {section.label}
                </Button>
              );
            })}
          </LayerCard>
        </nav>

        {/* Right content */}
        <div className="min-w-0 lg:col-span-3">
          {/* Members section */}
          {vm.activeSection === "members" && (
            <LayerCard className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-medium text-basalt-foreground">家庭受益人</h3>
                <Button
                  size="sm"
                  onClick={() => vm.startNewMember()}
                  icon={<Plus className="h-4 w-4" />}
                >
                  添加受益人
                </Button>
              </div>

              {vm.members.length === 0 ? (
                <p className="text-sm text-basalt-muted-foreground text-center py-6">
                  暂无受益人，请添加家庭成员
                </p>
              ) : (
                <div className="space-y-2">
                  {vm.members.map((member) => (
                    <LayerCard.Well
                      key={member.id}
                      className="flex items-center justify-between gap-3"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-basalt-secondary text-xl">
                          {member.avatar ?? "👤"}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-basalt-foreground">
                            {member.name}
                          </p>
                          <p className="truncate text-xs text-basalt-muted-foreground">
                            {member.relationshipLabel}
                            {member.sourceCount > 0 && ` · ${member.sourceCount} 个账户`}
                          </p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          className="text-basalt-muted-foreground hover:text-basalt-foreground"
                          onClick={() => vm.startEditMember(member.id)}
                          aria-label="编辑受益人"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          className="text-basalt-muted-foreground hover:text-basalt-danger"
                          onClick={() => handleDeleteClick(member.id, member.name)}
                          aria-label="删除受益人"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </LayerCard.Well>
                  ))}
                </div>
              )}
            </LayerCard>
          )}

          {/* Preferences section */}
          {vm.activeSection === "preferences" && (
            <LayerCard className="space-y-4">
              <h3 className="text-base font-medium text-basalt-foreground">偏好设置</h3>

              <LayerCard.Well>
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-basalt-foreground">主题</p>
                    <p className="text-xs text-basalt-muted-foreground">切换浅色、深色或跟随系统</p>
                  </div>
                  <ThemeToggle aria-label="切换偏好主题" />
                </div>
              </LayerCard.Well>
            </LayerCard>
          )}

          {/* Timezone section */}
          {vm.activeSection === "timezone" && (
            <LayerCard className="space-y-4">
              <h3 className="text-base font-medium text-basalt-foreground">时区设置</h3>
              <LayerCard.Well>
                <TimezoneSelect
                  value={vm.timezone}
                  onValueChange={vm.setTimezone}
                  options={vm.timezoneOptions}
                />
              </LayerCard.Well>
            </LayerCard>
          )}

          {/* Account section */}
          {vm.activeSection === "account" && (
            <LayerCard className="space-y-4">
              <h3 className="text-base font-medium text-basalt-foreground">账户信息</h3>
              <LayerCard.Well className="space-y-3">
                {user ? (
                  <>
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-basalt-secondary text-base font-semibold text-basalt-foreground">
                        {user.name?.[0]?.toUpperCase() ?? user.email?.[0]?.toUpperCase() ?? "U"}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-basalt-foreground">
                          {user.name || "未知用户"}
                        </p>
                        <p className="truncate text-xs text-basalt-muted-foreground">
                          {user.email || ""}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-basalt-muted-foreground">
                      通过 Cloudflare Access 验证登录
                    </p>
                  </>
                ) : (
                  <p className="text-sm text-basalt-muted-foreground">未登录</p>
                )}
              </LayerCard.Well>

              <Button
                variant="outline"
                className="text-basalt-danger hover:text-basalt-danger"
                onClick={logout}
                icon={<LogOut className="h-4 w-4" />}
              >
                退出登录
              </Button>
            </LayerCard>
          )}
        </div>
      </div>

      {/* Member Form Dialog */}
      <MemberFormDialog
        open={vm.memberFormOpen}
        onOpenChange={vm.setMemberFormOpen}
        editing={!!vm.editingMemberId}
        formInput={vm.memberFormInput}
        onFormInputChange={vm.setMemberFormInput}
        errors={vm.memberFormErrors}
        onSubmit={handleFormSubmit}
      />

      {/* Delete Confirm Dialog */}
      <DeleteConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="删除受益人"
        description={`确定要删除「${deleteTarget?.name}」吗？`}
        dependents={vm.memberDependents}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
