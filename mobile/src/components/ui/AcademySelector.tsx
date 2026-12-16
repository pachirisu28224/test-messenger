import type { Academy } from "@/types/academy";

import SelectionDropdown from "@/components/ui/SelectionDropdown";

import { useAuthStore } from "@/stores/authStore";
import { useAcademyStore } from "@/stores/academyStore";
import { useChildStore } from "@/stores/childStore";

import { useServiceContextStore } from "@/stores/serviceContextStore";

export default function AcademySelector() {
  const user = useAuthStore((state) => state.user);

  const academyStore = useAcademyStore();
  const childStore = useChildStore();

  const {
    userId,
    activeRole,
    activeAcademyId,
    activeChildId,
    setActiveAcademy,
  } = useServiceContextStore();

  if (!user || userId !== user.id || !activeRole) {
    return null;
  }

  let availableAcademies: Academy[] = [];

  // 학원장 및 선생님
  if (activeRole === "admin" || activeRole === "teacher") {
    availableAcademies = academyStore.getUserAcademies(user.id, activeRole);
  }

  // 학부모
  if (activeRole === "parent" && activeChildId) {
    const connections = childStore.getApprovedConnections(
      user.id,
      activeChildId,
    );

    const academyIds = new Set(
      connections.map((connection) => connection.academyId),
    );

    availableAcademies = academyStore.academies.filter((academy) =>
      academyIds.has(academy.id),
    );
  }

  const activeAcademy = availableAcademies.find(
    (academy) => academy.id === activeAcademyId,
  );

  const items = availableAcademies.map((academy) => ({
    id: academy.id,
    label: academy.name,
  }));

  const emptyLabel =
    activeRole === "parent" ? "연결된 학원 없음" : "소속 학원 없음";

  return (
    <SelectionDropdown
      variant="academy"
      label={activeAcademy?.name ?? emptyLabel}
      icon="business-outline"
      items={items}
      selectedId={activeAcademyId}
      onSelect={setActiveAcademy}
      accessibilityLabel="학원 선택"
      placeholder={!activeAcademy}
      disabled={availableAcademies.length === 0}
    />
  );
}
