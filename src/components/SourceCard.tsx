"use client";

import { useState } from "react";
import type { SourceIconInfo } from "@/models/types";
import {
  Phone,
  MoreVertical,
  Pencil,
  Archive,
  ArchiveRestore,
  Trash2,
  NfcIcon,
} from "@nocoo/basalt/icons";
import {
  Badge,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Button,
} from "@nocoo/basalt";
import { cn } from "@/lib/utils";
import { CATEGORY_ICONS } from "@/components/icons/source-category";
import { CARD_NETWORK_LOGOS, type CardNetwork } from "@/components/icons/card-network";
import {
  getCardGradient,
  getCardProgressFill,
  getCardTextScheme,
  getCategoryCardScheme,
  COLOR_SCHEME_COUNT,
} from "@/lib/palette";

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

export interface SourceCardProps {
  id: string;
  name: string;
  memberName: string;
  category: string;
  categoryLabel: string;
  icon: SourceIconInfo;
  phone: string | null;
  currency: string;
  isExpired: boolean;
  isExpiringSoon: boolean;
  validUntilLabel: string | null;
  usedCount: number;
  totalCount: number;
  benefitCount: number;
  nextResetLabel: string | null;
  archived: boolean;
  costLabel: string | null;
  cardNumber: string | null;
  colorIndex: number | null;
  cardNetwork: string | null;
  onClick?: () => void;
  onEdit?: () => void;
  onToggleArchive?: () => void;
  onDelete?: () => void;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

function NetworkLogoBadge({ cardNetwork }: { cardNetwork: CardNetwork }) {
  const NetworkLogo = CARD_NETWORK_LOGOS[cardNetwork];
  return <NetworkLogo className="h-8 w-auto" aria-label={`${cardNetwork} card network`} />;
}

export function SourceCard({
  name,
  memberName,
  category,
  categoryLabel,
  icon,
  phone,
  isExpired,
  isExpiringSoon,
  validUntilLabel,
  usedCount,
  totalCount,
  benefitCount,
  archived,
  costLabel,
  cardNumber,
  colorIndex,
  cardNetwork,
  onClick,
  onEdit,
  onToggleArchive,
  onDelete,
}: SourceCardProps) {
  const [faviconError, setFaviconError] = useState(false);
  const progressPercent = totalCount > 0 ? Math.round((usedCount / totalCount) * 100) : 0;

  const categoryScheme = getCategoryCardScheme(category);
  const CategoryIcon = CATEGORY_ICONS[category] ?? CATEGORY_ICONS.other;
  const showFavicon = icon.type === "favicon" && !faviconError;

  // When colorIndex is set, use the 36-color persisted palette; otherwise fall back to category scheme
  const hasCustomColor = colorIndex !== null && colorIndex >= 1 && colorIndex <= COLOR_SCHEME_COUNT;
  const isWhiteCard = hasCustomColor && colorIndex >= 31 && colorIndex <= 36;
  const gradientStyle = {
    background: hasCustomColor ? getCardGradient(colorIndex) : categoryScheme.gradient,
  };

  // Black card variants (25-30) and white card variants (31-36) carry custom
  // text + decoration + progress colors; chromatic (1-24) and fallbacks use categoryScheme.
  const activeScheme = (hasCustomColor ? getCardTextScheme(colorIndex) : null) ?? categoryScheme;
  const textPrimaryStyle = { color: activeScheme.textPrimary };
  const textSecondaryStyle = { color: activeScheme.textSecondary };
  const textMutedStyle = { color: activeScheme.textMuted };
  const decorLargeStyle = { background: activeScheme.decorOverlayLarge };
  const decorSmallStyle = { background: activeScheme.decorOverlaySmall };
  const progressTrackStyle = { background: activeScheme.progressTrack };
  const iconWellStyle = {
    background: isWhiteCard ? "hsl(0 0% 0% / 0.06)" : "hsl(0 0% 100% / 0.10)",
  };
  const progressFillStyle = {
    width: `${progressPercent}%`,
    background: hasCustomColor ? getCardProgressFill(colorIndex) : categoryScheme.progressFill,
  };

  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- role="button" + tabIndex + onKeyDown provide equivalent keyboard/AT semantics; switching to a native button element breaks the card gradient/aspect layout
    <div
      className={cn(
        "aspect-[86/54] w-full min-w-0 rounded-basalt-xl p-basalt-card relative overflow-hidden flex flex-col",
        // White cards need a soft ring to keep their boundary visible on the
        // L1 page background (which is also near-white in light mode).
        isWhiteCard && "ring-1 ring-inset ring-basalt-border/60 shadow-basalt-card",
        !archived && "cursor-pointer",
        archived && "opacity-60",
      )}
      style={gradientStyle}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") onClick();
            }
          : undefined
      }
    >
      {/* Decorative circles */}
      <div className="absolute -top-16 -right-16 h-52 w-52 rounded-full" style={decorLargeStyle} />
      <div
        className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full"
        style={decorSmallStyle}
      />

      {/* Top row: icon + name + menu */}
      <div className="flex items-start justify-between relative z-10">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-basalt-lg shrink-0 overflow-hidden"
            style={iconWellStyle}
          >
            {showFavicon ? (
              <img
                src={`https://favicon.im/${icon.value}`}
                alt={`${name} favicon`}
                width={24}
                height={24}
                className="h-6 w-6 object-contain"
                onError={() => setFaviconError(true)}
              />
            ) : (
              <CategoryIcon className="h-5 w-5" style={textSecondaryStyle} strokeWidth={1.5} />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-base font-semibold truncate" style={textPrimaryStyle}>
              {name}
            </p>
            <p className="text-xs mt-1" style={textMutedStyle}>
              {memberName} · {categoryLabel}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {/* Status badges */}
          {isExpired && (
            <Badge tone="danger" variant="solid">
              已过期
            </Badge>
          )}
          {!isExpired && isExpiringSoon && (
            <Badge tone="warning" variant="solid">
              即将到期
            </Badge>
          )}

          {/* Contactless icon */}
          <NfcIcon className="h-6 w-6" style={textMutedStyle} strokeWidth={1.5} />

          {/* Menu */}
          {(onEdit || onToggleArchive || onDelete) && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  style={textMutedStyle}
                  aria-label="更多操作"
                  onClick={(e) => e.stopPropagation()}
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {onEdit && (
                  <DropdownMenuItem
                    onClick={(e) => {
                      e.stopPropagation();
                      onEdit();
                    }}
                  >
                    <Pencil className="h-4 w-4 mr-2" />
                    编辑
                  </DropdownMenuItem>
                )}
                {onToggleArchive && (
                  <DropdownMenuItem
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleArchive();
                    }}
                  >
                    {archived ? (
                      <>
                        <ArchiveRestore className="h-4 w-4 mr-2" />
                        取消归档
                      </>
                    ) : (
                      <>
                        <Archive className="h-4 w-4 mr-2" />
                        归档
                      </>
                    )}
                  </DropdownMenuItem>
                )}
                {onDelete && (
                  <DropdownMenuItem
                    variant="destructive"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete();
                    }}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    删除
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>

      <div className="mt-auto space-y-3">
        {/* Middle: card number + progress bar + stats */}
        <div className="relative z-10 space-y-2">
          {cardNumber && (
            <p className="text-lg font-mono tracking-[0.25em]" style={textPrimaryStyle}>
              •••• {cardNumber}
            </p>
          )}
          <div
            className="h-2 rounded-full"
            style={progressTrackStyle}
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${name}: ${usedCount}/${totalCount} 权益已使用`}
          >
            <div
              className="h-full rounded-full transition-all"
              style={progressFillStyle}
              aria-hidden="true"
            />
          </div>
          <p className="text-sm font-mono tracking-wide tabular-nums" style={textSecondaryStyle}>
            {usedCount}/{totalCount} 已使用 · 共 {benefitCount} 项权益
          </p>
        </div>

        {/* Bottom row: validity + phone + category icon */}
        <div className="flex items-end justify-between gap-2 relative z-10">
          <div className="flex min-w-0 flex-wrap gap-x-4 gap-y-1 sm:gap-basalt-layout-lg">
            {validUntilLabel && (
              <div>
                <p className="text-basalt-xs uppercase" style={textMutedStyle}>
                  有效期至
                </p>
                <p className="text-sm font-mono" style={textSecondaryStyle}>
                  {validUntilLabel}
                </p>
              </div>
            )}
            {phone && (
              <div>
                <p className="text-basalt-xs uppercase" style={textMutedStyle}>
                  客服电话
                </p>
                <div className="flex items-center gap-1" style={textSecondaryStyle}>
                  <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <p className="text-sm font-mono">{phone}</p>
                </div>
              </div>
            )}
            {costLabel && (
              <div>
                <p className="text-basalt-xs uppercase" style={textMutedStyle}>
                  维护成本
                </p>
                <p className="text-sm font-mono" style={textSecondaryStyle}>
                  {costLabel}
                </p>
              </div>
            )}
          </div>
          <div className="shrink-0" style={textPrimaryStyle}>
            {cardNetwork &&
            (
              CARD_NETWORK_LOGOS as Record<
                string,
                React.ComponentType<React.SVGProps<SVGSVGElement>>
              >
            )[cardNetwork] ? (
              <NetworkLogoBadge cardNetwork={cardNetwork as CardNetwork} />
            ) : (
              <CategoryIcon className="h-8 w-8" strokeWidth={1.5} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
