import { UserProps } from "@/types/user.type";
import { create } from "zustand";

type State = {
  user: UserProps | null;
  setUser: (user: UserProps) => void;
};

export const useAppStore = create<State>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
}));
