import { create } from "zustand";

interface UserState {
  username: string;
  role: "MEMBER" | "OFFICER" | "LEADER";
}

export const useUser = create<UserState>(() => ({
  username: "Edward",
  role: "LEADER", // You can change this to MEMBER to test the sidebar hiding
}));