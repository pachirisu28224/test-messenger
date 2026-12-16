import SelectionDropdown from "@/components/ui/SelectionDropdown";

import { useAuthStore } from "@/stores/authStore";
import { useChildStore } from "@/stores/childStore";

import { useServiceContextStore } from "@/stores/serviceContextStore";

export default function ChildSelector() {
  const user = useAuthStore((state) => state.user);

  const childStore = useChildStore();

  const { userId, activeRole, activeChildId, setActiveChild } =
    useServiceContextStore();

  // 학부모 역할에서만 표시
  if (!user || userId !== user.id || activeRole !== "parent") {
    return null;
  }

  const children = childStore.getUserChildren(user.id);

  const activeChild = children.find((child) => child.id === activeChildId);

  const items = children.map((child) => ({
    id: child.id,
    label: child.name,
  }));

  return (
    <SelectionDropdown
      variant="child"
      label={activeChild?.name ?? "자녀 등록 필요"}
      icon="person-outline"
      items={items}
      selectedId={activeChildId}
      onSelect={setActiveChild}
      accessibilityLabel="자녀 선택"
      placeholder={!activeChild}
      disabled={children.length === 0}
    />
  );
}
