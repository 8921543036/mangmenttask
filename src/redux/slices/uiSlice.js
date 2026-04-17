import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  activeTab: 'Dashboard',
  isSidebarOpen: true,
  modal: {
    isOpen: false,
    type: null, // 'add' or 'edit'
    data: null,
  },
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    },
    toggleSidebar: (state) => {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
    openModal: (state, action) => {
      state.modal.isOpen = true;
      state.modal.type = action.payload.type;
      state.modal.data = action.payload.data || null;
    },
    closeModal: (state) => {
      state.modal.isOpen = false;
      state.modal.type = null;
      state.modal.data = null;
    },
  },
});

export const { setActiveTab, toggleSidebar, openModal, closeModal } = uiSlice.actions;
export default uiSlice.reducer;
