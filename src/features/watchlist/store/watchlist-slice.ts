import { PayloadAction, createSlice } from '@reduxjs/toolkit';

interface WatchlistState {
  pairs: string[];
}

const initialState: WatchlistState = {
  pairs: ['XBTUSD', 'ETHUSD'],
};

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState,
  reducers: {
    toggleWatchlistItem(state, action: PayloadAction<string>) {
      const pair = action.payload;
      const exists = state.pairs.includes(pair);

      state.pairs = exists
        ? state.pairs.filter((item) => item !== pair)
        : [...state.pairs, pair];
    },
    clearWatchlist(state) {
      state.pairs = [];
    },
  },
});

export const { toggleWatchlistItem, clearWatchlist } = watchlistSlice.actions;
export const watchlistReducer = watchlistSlice.reducer;