import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import storage from 'redux-persist/lib/storage';
import { persistReducer, persistStore } from 'redux-persist';
import { watchlistReducer } from '../features/watchlist/store/watchlist-slice';
import { compareReducer } from '../features/compare/store/compare-slice';
import { uiReducer } from '../features/ui/store/ui-slice';

const rootReducer = combineReducers({
  watchlist: watchlistReducer,
  compare: compareReducer,
  ui: uiReducer,
});

const persistConfig = {
  key: 'volaire-root',
  storage,
  whitelist: ['watchlist', 'compare', 'ui'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const makeStore = () => {
  return configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false,
      }),
  });
};

export const store = makeStore();
export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;