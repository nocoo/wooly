"use client";

import { useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  Button,
  Input,
  Field,
} from "@nocoo/basalt";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@nocoo/basalt/components/select";
import type { CreateSourceInput, SourceCategory, ValidationError } from "@/models/types";
import { CHART_COLOR_LABELS, getCardGradient, getCardTextScheme } from "@/lib/palette";
import {
  CARD_NETWORK_LABELS,
  CARD_NETWORK_LOGOS,
  CARD_NETWORK_VALUES,
} from "@/components/icons/card-network";
import { cn } from "@/lib/utils";
import { Check } from "@nocoo/basalt/icons";

export interface SourceFormMember {
  id: string;
  name: string;
}

export interface SourceFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editing: boolean;
  formInput: CreateSourceInput;
  onFormInputChange: (input: CreateSourceInput) => void;
  errors: ValidationError[];
  members: SourceFormMember[];
  onSubmit: () => void;
}

const CATEGORY_OPTIONS: { value: SourceCategory; label: string }[] = [
  { value: "credit-card", label: "信用卡" },
  { value: "insurance", label: "保险" },
  { value: "membership", label: "会员" },
  { value: "telecom", label: "通信" },
  { value: "other", label: "其他" },
];

const CURRENCY_OPTIONS = [
  { value: "CNY", label: "CNY (人民币)" },
  { value: "USD", label: "USD (美元)" },
  { value: "EUR", label: "EUR (欧元)" },
  { value: "JPY", label: "JPY (日元)" },
  { value: "HKD", label: "HKD (港币)" },
  { value: "GBP", label: "GBP (英镑)" },
];

const PERIOD_OPTIONS = [
  { value: "monthly", label: "每月" },
  { value: "quarterly", label: "每季" },
  { value: "yearly", label: "每年" },
];

function getFieldError(errors: ValidationError[], field: string): string | undefined {
  return errors.find((e) => e.field === field)?.message;
}

export function SourceFormDialog({
  open,
  onOpenChange,
  editing,
  formInput,
  onFormInputChange,
  errors,
  members,
  onSubmit,
}: SourceFormDialogProps) {
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const update = (patch: Partial<CreateSourceInput>) => {
    onFormInputChange({ ...formInput, ...patch });
  };

  const anchorDay =
    typeof formInput.cycleAnchor.anchor === "number"
      ? formInput.cycleAnchor.anchor
      : formInput.cycleAnchor.anchor.day;

  const anchorMonth =
    typeof formInput.cycleAnchor.anchor === "object" ? formInput.cycleAnchor.anchor.month : 1;

  const handlePeriodChange = (period: string) => {
    const p = period as "monthly" | "quarterly" | "yearly";
    if (p === "monthly") {
      update({ cycleAnchor: { period: p, anchor: anchorDay } });
    } else {
      update({
        cycleAnchor: { period: p, anchor: { month: anchorMonth, day: anchorDay } },
      });
    }
  };

  const handleAnchorDayChange = (value: string) => {
    const day = Math.max(1, Math.min(31, parseInt(value, 10) || 1));
    if (formInput.cycleAnchor.period === "monthly") {
      update({ cycleAnchor: { ...formInput.cycleAnchor, anchor: day } });
    } else {
      update({
        cycleAnchor: {
          ...formInput.cycleAnchor,
          anchor: { month: anchorMonth, day },
        },
      });
    }
  };

  const handleAnchorMonthChange = (value: string) => {
    const month = Math.max(1, Math.min(12, parseInt(value, 10) || 1));
    update({
      cycleAnchor: {
        ...formInput.cycleAnchor,
        anchor: { month, day: anchorDay },
      },
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        size="lg"
        onOpenAutoFocus={() => {
          const active = document.activeElement;
          returnFocusRef.current =
            active instanceof HTMLElement && active !== document.body ? active : null;
        }}
        onCloseAutoFocus={(event) => {
          const target = returnFocusRef.current;
          returnFocusRef.current = null;
          if (target?.isConnected) {
            event.preventDefault();
            target.focus();
          }
        }}
      >
        <DialogHeader>
          <DialogTitle>{editing ? "编辑账户" : "添加账户"}</DialogTitle>
          <DialogDescription>{editing ? "修改账户信息" : "添加一个新的权益账户"}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <Field label="名称" required error={getFieldError(errors, "name")}>
            <Input
              id="source-name"
              value={formInput.name}
              onChange={(e) => update({ name: e.target.value })}
              placeholder="例如：招行经典白金卡"
            />
          </Field>

          {/* Member */}
          <Select value={formInput.memberId} onValueChange={(v: string) => update({ memberId: v })}>
            <Field label="受益人" required error={getFieldError(errors, "memberId")}>
              <SelectTrigger aria-label="选择受益人">
                <SelectValue placeholder="选择受益人" />
              </SelectTrigger>
            </Field>
            <SelectContent>
              {members.map((m) => (
                <SelectItem key={m.id} value={m.id}>
                  {m.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Category + Currency row */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Select
              value={formInput.category}
              onValueChange={(v: string) => update({ category: v as SourceCategory })}
            >
              <Field label="分类" required>
                <SelectTrigger aria-label="选择分类">
                  <SelectValue />
                </SelectTrigger>
              </Field>
              <SelectContent>
                {CATEGORY_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              value={formInput.currency}
              onValueChange={(v: string) => update({ currency: v })}
            >
              <Field label="币种">
                <SelectTrigger aria-label="选择币种">
                  <SelectValue />
                </SelectTrigger>
              </Field>
              <SelectContent>
                {CURRENCY_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Website */}
          <Field label="网站" hint="用于自动获取图标，请输入完整 URL">
            <Input
              id="source-website"
              value={formInput.website ?? ""}
              onChange={(e) => update({ website: e.target.value || null })}
              placeholder="https://example.com"
            />
          </Field>

          {/* Phone */}
          <Field label="服务热线">
            <Input
              id="source-phone"
              value={formInput.phone ?? ""}
              onChange={(e) => update({ phone: e.target.value || null })}
              placeholder="例如：95555"
            />
          </Field>

          {/* Cycle anchor */}
          <div className="space-y-2">
            <span className="text-sm font-medium text-basalt-foreground">周期设置 *</span>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Select value={formInput.cycleAnchor.period} onValueChange={handlePeriodChange}>
                <SelectTrigger aria-label="周期类型">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PERIOD_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex flex-wrap items-center gap-2">
                {formInput.cycleAnchor.period !== "monthly" && (
                  <Input
                    type="number"
                    min={1}
                    max={12}
                    value={anchorMonth}
                    onChange={(e) => handleAnchorMonthChange(e.target.value)}
                    className="w-20"
                    placeholder="月"
                  />
                )}
                <Input
                  type="number"
                  min={1}
                  max={31}
                  value={anchorDay}
                  onChange={(e) => handleAnchorDayChange(e.target.value)}
                  className="w-20"
                  placeholder="日"
                />
                <span className="text-sm text-basalt-muted-foreground">
                  {formInput.cycleAnchor.period === "monthly" ? "日" : "月/日"}
                </span>
              </div>
            </div>
          </div>

          {/* Valid period */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="生效日期">
              <Input
                id="source-valid-from"
                type="date"
                value={formInput.validFrom ?? ""}
                onChange={(e) => update({ validFrom: e.target.value || null })}
              />
            </Field>
            <Field label="到期日期">
              <Input
                id="source-valid-until"
                type="date"
                value={formInput.validUntil ?? ""}
                onChange={(e) => update({ validUntil: e.target.value || null })}
              />
            </Field>
          </div>

          {/* Memo */}
          <Field label="备注">
            <Input
              id="source-memo"
              value={formInput.memo ?? ""}
              onChange={(e) => update({ memo: e.target.value || null })}
              placeholder="可选备注信息"
            />
          </Field>

          {/* Cost */}
          <Field
            label="维护成本"
            hint="如年费、月费等维护成本描述，留空表示无成本"
            error={getFieldError(errors, "cost")}
          >
            <Input
              id="source-cost"
              value={formInput.cost ?? ""}
              onChange={(e) => update({ cost: e.target.value || null })}
              placeholder="例如：¥3600/年、首年免年费"
            />
          </Field>

          {/* Card Number */}
          <Field
            label="卡号"
            hint="卡号后四位或完整卡号，方便快速识别"
            error={getFieldError(errors, "cardNumber")}
          >
            <Input
              id="source-card-number"
              value={formInput.cardNumber ?? ""}
              onChange={(e) => update({ cardNumber: e.target.value || null })}
              placeholder="例如：7689"
            />
          </Field>

          {/* Card Network — only shown for credit-card category */}
          {formInput.category === "credit-card" && (
            <div className="space-y-2">
              <span className="text-sm font-medium text-basalt-foreground">卡组织</span>
              <div className="grid grid-cols-3 gap-2">
                {CARD_NETWORK_VALUES.map((network) => {
                  const isSelected = formInput.cardNetwork === network;
                  const NetworkLogo = CARD_NETWORK_LOGOS[network];
                  return (
                    <Button
                      key={network}
                      type="button"
                      size="lg"
                      variant={isSelected ? "default" : "outline"}
                      aria-pressed={isSelected}
                      title={CARD_NETWORK_LABELS[network]}
                      onClick={() => update({ cardNetwork: isSelected ? null : network })}
                      className="w-full"
                    >
                      <NetworkLogo
                        className="h-6 w-auto"
                        aria-label={CARD_NETWORK_LABELS[network]}
                      />
                    </Button>
                  );
                })}
              </div>
              <p className="text-xs text-basalt-muted-foreground">
                选择卡组织，将在卡面右下角显示对应 Logo（可不选）
              </p>
            </div>
          )}

          {/* Color Scheme */}
          <div className="space-y-2">
            <span className="text-sm font-medium text-basalt-foreground">卡面配色</span>
            <div className="grid grid-cols-6 gap-2 rounded-basalt-md bg-basalt-muted/40 p-2">
              {CHART_COLOR_LABELS.map((label, i) => {
                const index = i + 1;
                const isSelected = formInput.colorIndex === index;
                const textScheme = getCardTextScheme(index);
                const isWhiteCard = index >= 31 && index <= 36;
                const checkColor = textScheme ? textScheme.textPrimary : undefined;
                return (
                  <Button
                    key={index}
                    type="button"
                    size="sm"
                    title={label}
                    aria-label={label}
                    aria-pressed={isSelected}
                    className={cn(
                      "w-full",
                      isWhiteCard && !isSelected && "ring-1 ring-inset ring-basalt-border/60",
                      isSelected && "ring-2 ring-basalt-ring ring-offset-2",
                    )}
                    style={{ background: getCardGradient(index) }}
                    onClick={() => update({ colorIndex: isSelected ? null : index })}
                  >
                    {isSelected && (
                      <Check
                        className="h-3.5 w-3.5"
                        style={{ color: checkColor }}
                        strokeWidth={2.5}
                      />
                    )}
                    {!isSelected && textScheme && (
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: textScheme.textPrimary }}
                      />
                    )}
                  </Button>
                );
              })}
            </div>
            {getFieldError(errors, "colorIndex") && (
              <p className="text-xs text-basalt-danger">{getFieldError(errors, "colorIndex")}</p>
            )}
            <p className="text-xs text-basalt-muted-foreground">
              选择卡面背景颜色，不选则使用默认分类配色
            </p>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              取消
            </Button>
            <Button type="submit">{editing ? "保存" : "创建"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
