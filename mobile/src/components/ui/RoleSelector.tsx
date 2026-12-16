import SelectionDropdown from "@/components/ui/SelectionDropdown";

import { ROLE_CONFIG } from "@/constants/roles";

import { useServiceContextStore } from "@/stores/serviceContextStore";

export default function RoleSelector() {
  const { activeRole, availableRoles, setActiveRole } =
    useServiceContextStore();

  if (!activeRole) {
    return null;
  }

  const activeConfig = ROLE_CONFIG[activeRole];

  const items = availableRoles.map((role) => ({
    id: role,
    label: ROLE_CONFIG[role].label,
    description: ROLE_CONFIG[role].description,
    icon: ROLE_CONFIG[role].icon,
  }));

  return (
    <SelectionDropdown
      variant="role"
      label={activeConfig.label}
      icon={activeConfig.icon}
      items={items}
      selectedId={activeRole}
      accessibilityLabel="이용 유형 전환"
      disabled={availableRoles.length <= 1}
      onSelect={(id) => {
        const selectedRole = availableRoles.find((role) => role === id);

        if (!selectedRole) {
          return false;
        }

        return setActiveRole(selectedRole);
      }}
    />
  );
}
