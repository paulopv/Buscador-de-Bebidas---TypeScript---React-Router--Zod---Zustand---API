import {create} from 'zustand'
import { devtools } from 'zustand/middleware'
import { createRecipeSlice, type RecipeSliceType } from './recipSlice'
import { type FavoritesSliceTypes, createFavoritesSlice } from './favoritesSlice'
import { type NotificationSliceTypes, createNotificationSlice } from './notificationSlice'
import { createAISlice, type AISlice } from './aiSlice'


export const useAppStore = create<RecipeSliceType & FavoritesSliceTypes & 
NotificationSliceTypes & AISlice> ()(devtools((...a) => ({
    ...createRecipeSlice(...a),
    ...createFavoritesSlice(...a),
    ...createNotificationSlice(...a),
    ...createAISlice(...a)
})))