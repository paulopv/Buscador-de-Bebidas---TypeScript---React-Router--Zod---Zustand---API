import {create} from 'zustand'
import { devtools } from 'zustand/middleware'
import { createRecipeSlice, type RecipeSliceType } from './recipSlice'


export const useAppStore = create<RecipeSliceType>()(devtools((...a) => ({
    ...createRecipeSlice(...a)
})))