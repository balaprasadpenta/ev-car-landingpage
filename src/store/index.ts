import { create } from 'zustand';

interface MenuStore {
  openMenubar: boolean;
  isMobile: boolean;
  setOpenMenubar: (open: boolean) => void;
  toggleMenubar: () => void;
  setIsMobile: (isMobile: boolean) => void;
}

export const useMenuStore = create<MenuStore>((set) => ({
    openMenubar : false, 
    isMobile : false,
    setOpenMenubar: (open) => set({openMenubar: open}),
    toggleMenubar: () => set((state) => ({openMenubar: !state.openMenubar})),
    setIsMobile : (isMobile) => {
        set ({isMobile: isMobile});
        if(!isMobile){
            set({openMenubar: false})
        }
    },
    
}))
    

