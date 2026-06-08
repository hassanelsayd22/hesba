import api from "@/lib/network";
import { useAppStore } from "@/store/useAppStore";
import { UserProps } from "@/types/user.type";

export const getUserProfile = async () => {
  try {
    const response = await api.get("/auth/me", {
      withCredentials: true,
    });

    const user = response?.data?.data?.user;

    if (user) {
      saveUserData(user);
    }
    return user || null;
  } catch {
    return null;
  }
};
export const saveUserData = (user: UserProps) => {
  useAppStore.getState().setUser(user);
};

export const removeUserData = () => {
  useAppStore.getState().setUser(null);
};

export const deleteUserData = removeUserData;

export const logoutUser = async () => {
  try {
    await api.post("/auth/logout");
  } catch (error) {
    console.error("Logout failed:", error);
  } finally {
    removeUserData();
  }
};

export const getUserData = () => {
  return useAppStore.getState().user;
};
