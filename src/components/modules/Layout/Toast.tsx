"use client";

import { Icon } from "@/components/shared/Icon";
import { useStoreUI } from "@/components/modules/Store/StoreUI";

export function Toast() {
  const { toast } = useStoreUI();
  if (!toast) return null;
  return (
    <div className="toast" role="status" key={toast.key}>
      <Icon name="check" />
      {toast.text}
    </div>
  );
}
