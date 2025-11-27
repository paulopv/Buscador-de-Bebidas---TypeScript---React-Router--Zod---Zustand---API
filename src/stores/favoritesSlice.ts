import type { StateCreator } from 'zustand'
import type { Recipe } from '../types'
import { createNotificationSlice, type NotificationSliceTypes } from './notificationSlice'

export type FavoritesSliceTypes = {
    favorites: Recipe[]
    handleClickFavorite: (recipe : Recipe) => void
    favoriteExists: (id: Recipe['idDrink']) => boolean
    loadFromStorage:() => void
}

export const createFavoritesSlice : StateCreator<FavoritesSliceTypes & NotificationSliceTypes, [], [], FavoritesSliceTypes> = (set, get,api) => ({
    favorites: [],
    handleClickFavorite: (recipe) =>{
      if(get().favoriteExists(recipe.idDrink)){
        set((state) =>({
            favorites: state.favorites.filter(favorite => favorite.idDrink !== recipe.idDrink)
        }))
        createNotificationSlice(set, get, api).showNotification({text: 'Se elimino de Favoritos', error: false})
      }else{
        set((state) => ({
            favorites: [ ...state.favorites, recipe]
        }))
        createNotificationSlice(set, get, api).showNotification({text: 'Se agrego a Favoritos', error: false})
      }
      localStorage.setItem('favoritess',JSON.stringify(get().favorites))
    },
    favoriteExists: (id) => {
        return get().favorites.some(favorite => favorite.idDrink === id )
    },
    loadFromStorage: () => {
        const storeFavorites = localStorage.getItem('favorites')
        if(storeFavorites){
            set({
                favorites: JSON.parse(storeFavorites)
            })
        }
    }
})

