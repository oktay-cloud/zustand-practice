import { create } from "zustand";

interface User {
    id: number;
    name: string;
    email: string;
    selected?: boolean;
}

interface UserState {
    users: User[];
    loading: boolean;
    error: string | null;
    fetchUsers: () => Promise<void>;
    toggleSelectUser: (id: number) => void;
}

export const useUserStore = create<UserState>((set) => ({
    users: [],
    loading: false,
    error: null,

// Async API sorğusu (Redux-dakı createAsyncThunk-un əvəzi!)
fetchUsers: async () => {
    set({ loading: true, error: null });
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error('Məlumat yüklənmədi!');
        const data: User[] = await response.json();
        set({ users: data, loading: false });
    } catch (err) {
        set({ error: (err as Error).message, loading: false });
    }
},    

toggleSelectUser: (id: number) => 
    set((state) => ({
        users: state.users.map((user) => 
        user.id === id ? { ...user, selected: !user.selected } : user
    ),
    })),
}));