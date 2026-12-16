// 학교급
export type SchoolLevel = "elementary" | "middle" | "high" | "other";

// 학부모가 직접 등록하는 자녀 프로필
export interface ChildProfile {
  id: string;
  parentUserId: string;
  name: string;
  birthDate?: string;
  schoolLevel?: SchoolLevel;
  grade?: number;
  profileImageUrl?: string;
  createdAt: string;
  updatedAt: string;
}
