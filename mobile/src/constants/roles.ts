import type { ComponentProps } from "react";
import type { Ionicons } from "@expo/vector-icons";

import type { ActiveRole } from "@/types/user";

interface RoleConfig {
  label: string;
  description: string;
  icon: ComponentProps<typeof Ionicons>["name"];
}

export const ROLE_CONFIG: Record<ActiveRole, RoleConfig> = {
  admin: {
    label: "학원장",
    description: "학원 운영 및 관리",
    icon: "business-outline",
  },

  teacher: {
    label: "선생님",
    description: "수업 및 학생 관리",
    icon: "school-outline",
  },

  parent: {
    label: "학부모",
    description: "자녀의 학원 생활 확인",
    icon: "people-outline",
  },
};
