"use client";

import type { BenefitType, BenefitCycleStatus } from "@/models/types";
import type { BenefitStatusSeverity } from "@/models/benefit";
import { BenefitStatusBadge } from "@/components/BenefitStatusBadge";
import { Badge, Button, LayerCard, Meter } from "@nocoo/basalt";
import { Pencil, Trash2, CheckCircle, RefreshCw } from "@nocoo/basalt/icons";

/** Map benefit status severity to native Basalt Meter tone */
const SEVERITY_METER_TONE: Record<BenefitStatusSeverity, "default" | "success" | "warning"> = {
  success: "success",
  info: "default",
  muted: "default",
  warning: "warning",
  accent: "default",
};

const TYPE_LABEL: Record<BenefitType, string> = {
  quota: "次数型",
  credit: "额度型",
  action: "任务型",
};

export interface BenefitProgressRowProps {
  id: string;
  name: string;
  type: BenefitType;
  status: BenefitCycleStatus;
  statusLabel: string;
  statusSeverity: BenefitStatusSeverity;
  progressPercent: number;
  isExpiringSoon: boolean;
  expiryWarning: string | null;
  cycleLabel?: string;
  shared: boolean;
  memo?: string | null;
  onRedeem?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function BenefitProgressRow({
  name,
  type,
  status,
  statusLabel,
  statusSeverity,
  progressPercent,
  isExpiringSoon,
  expiryWarning,
  cycleLabel,
  shared,
  memo,
  onRedeem,
  onEdit,
  onDelete,
}: BenefitProgressRowProps) {
  const canRedeem = type !== "action" && status !== "exhausted";

  return (
    <LayerCard.Well>
      {/* Header row: name + badge + actions */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-basalt-foreground truncate">{name}</span>
          {shared && (
            <Badge tone="info" className="shrink-0">
              共享
            </Badge>
          )}
          <BenefitStatusBadge status={status} label={statusLabel} className="shrink-0" />
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {canRedeem && onRedeem && (
            <Button
              size="sm"
              variant="outline"
              onClick={onRedeem}
              icon={<CheckCircle className="h-3.5 w-3.5" />}
            >
              核销
            </Button>
          )}
          {onEdit && (
            <Button
              size="icon-sm"
              variant="ghost"
              onClick={onEdit}
              className="text-basalt-muted-foreground hover:text-basalt-foreground"
              aria-label="编辑权益"
            >
              <Pencil className="h-3.5 w-3.5" />
            </Button>
          )}
          {onDelete && (
            <Button
              size="icon-sm"
              variant="ghost"
              onClick={onDelete}
              className="text-basalt-muted-foreground hover:text-basalt-danger"
              aria-label="删除权益"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </div>

      {/* Progress / Status display */}
      <div className="mt-3">
        {type === "action" ? (
          <div className="flex items-center justify-between text-xs text-basalt-muted-foreground py-2 bg-basalt-bright rounded-basalt-md px-3 border border-basalt-border/40">
            <span>{TYPE_LABEL[type]}（任务提醒）</span>
            <span className="font-medium text-basalt-foreground">{statusLabel}</span>
          </div>
        ) : (
          <Meter
            value={Math.round(progressPercent)}
            label={TYPE_LABEL[type]}
            customValue={`${Math.round(progressPercent)}%`}
            tone={SEVERITY_METER_TONE[statusSeverity]}
            aria-label={`${name} 使用进度`}
          />
        )}
      </div>

      {/* Footer info: cycle, memo, expiry warning */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-basalt-muted-foreground">
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          {cycleLabel && (
            <span className="flex items-center gap-1">
              <RefreshCw className="h-3 w-3" strokeWidth={1.5} />
              {cycleLabel}
            </span>
          )}
          {memo && <span className="truncate max-w-full sm:max-w-52">{memo}</span>}
        </div>
        {isExpiringSoon && expiryWarning && (
          <span className="text-basalt-warning font-medium shrink-0">{expiryWarning}</span>
        )}
      </div>
    </LayerCard.Well>
  );
}
