"use client";

import { SegmentControl } from "@nocoo/basalt/components/segment-control";

export interface MemberFilterOption {
  id: string | null;
  label: string;
}

export interface MemberFilterBarProps {
  members: MemberFilterOption[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  className?: string;
}

const ALL_VALUE = "__all__";

export function MemberFilterBar({
  members,
  selectedId,
  onSelect,
  className,
}: MemberFilterBarProps) {
  return (
    <SegmentControl
      aria-label="按受益人筛选"
      allOption={{ value: ALL_VALUE, label: "全部" }}
      options={members.map((m) => ({ value: m.id ?? ALL_VALUE, label: m.label }))}
      value={selectedId ?? ALL_VALUE}
      onValueChange={(value) => onSelect(value === ALL_VALUE ? null : value)}
      className={className}
    />
  );
}
