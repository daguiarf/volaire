import { PayloadAction, createSlice } from '@reduxjs/toolkit';

interface CompareState {
  pairs: string[];
}

const initialState: CompareState = {
  pairs: ['XBTUSD', 'ETHUSD'],
};

const compareSlice = createSlice({
  name: 'compare',
  initialState,
  reducers: {
    setComparePairs(state, action: PayloadAction<string[]>) {
      state.pairs = action.payload.slice(0, 3);
    },
  },
});

export const { setComparePairs } = compareSlice.actions;
export const compareReducer = compareSlice.reducer;