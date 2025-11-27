import {create} from 'zustand'
import { devtools } from 'zustand/middleware'
import { createRecipeSlice, type RecipeSliceType } from './recipSlice'
import { type FavoritesSliceTypes, createFavoritesSlice } from './favoritesSlice'
import { type NotificationSliceTypes, createNotificationSlice } from './notificationSlice'


export const useAppStore = create<RecipeSliceType & FavoritesSliceTypes & 
NotificationSliceTypes> ()(devtools((...a) => ({
    ...createRecipeSlice(...a),
    ...createFavoritesSlice(...a),
    ...createNotificationSlice(...a)
})))