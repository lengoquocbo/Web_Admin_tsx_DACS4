export interface UserData {
  id: string;
  userId: string;
  userName: string;
  email: string;
  isLocked: boolean;
  lockoutEnd?: string | null;
}
