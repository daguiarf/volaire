import { PayloadAction, createSlice } from '@reduxjs/toolkit';

interface UiState {
  selectedPair: string;
  sidebarCollapsed: boolean;
}

const initialState: UiState = {
  selectedPair: 'XBTUSD',
  sidebarCollapsed: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSelectedPair(state, action: PayloadAction<string>) {
      state.selectedPair = action.payload;
    },
    setSidebarCollapsed(state, action: PayloadAction<boolean>) {
      state.sidebarCollapsed = action.payload;
    },
  },
});

export const { setSelectedPair, setSidebarCollapsed } = uiSlice.actions;
export const uiReducer = uiSlice.reducer;