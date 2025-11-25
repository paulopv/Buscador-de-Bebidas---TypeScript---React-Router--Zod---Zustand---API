import {NavLink, useLocation} from 'react-router-dom'
import {useEffect, useMemo} from 'react'
import { useAppStore } from '../stores/useAppStore'

export default function Header() {
  const {pathname} = useLocation()
  const isHome = useMemo(() => pathname === '/' , [pathname])

  const fetchCategories = useAppStore((state) => state.fetchCategories)
  const categories = useAppStore((state) => state.categories)

  useEffect(() => {
    fetchCategories()
  }, [])
  

  return (
    <header className={ isHome ? 'bg-header bg-center bg-cover': 'bg-slate-800'}>
        <div className="mx-auto container px-5 py-16">
            <div className="flex justify-between items-center">
                <div>
                    <img className="w-32" src="/logo.svg" alt="logo" />
                </div>
                <nav className='flex gap-4'>
                  <NavLink   
                    to='/'
                    className={({isActive})=> 
                      isActive ? 'text-orange-500 uppercase font-bold' 
                      : 'text-white uppercase font-bold'
                    }>Inicio</NavLink>
                  <NavLink 
                    to='/Favorites'
                    className={({isActive})=> 
                      isActive ? 'text-orange-500 uppercase font-bold' 
                      : 'text-white uppercase font-bold'
                    }
                    
                  >Favoritos</NavLink>

                </nav>
            </div>

            { isHome && (
              <form
                className='md:w-1/2 2xl:w-1/3 bg-orange-400 my-32 p-10 rounded-lg shadow space-y-6 '>
                <div className='space-y-4'>
                  <label 
                    className='block text-white uppercase font-extrabold text-lg'
                    htmlFor="ingredient"
                  >Nombre o Ingredientes</label>
                  <input 
                    id='ingredient'
                    type='text'
                    name='ingredient'
                    className='p-3 w-full rounded-lg focus:outline-none bg-white'
                    placeholder='Nombre o Ingredientes Ej.: Vodka, Tequila, etc..'
                  />
                </div>
                <div className='space-y-4'>
                  <label 
                    className='block text-white uppercase font-extrabold text-lg'
                    htmlFor="ingredient"
                  >Categoria</label>
                  <select 
                    id='ingredient'
                    name='ingredient'
                    className='p-3 w-full rounded-lg focus:outline-none bg-white'
                  >
                    <option value="">--Seleccione--</option>
                    {categories.drinks.map(category => (
                      <option 
                        value={category.strCategory}
                        id={category.strCategory}
                        >{category.strCategory}</option>
                    ))}
                  </select>
                </div>
                <input 
                  type='submit'
                  value='Buscar Recetas'
                  className='cursor-pointer bg-orange-800 hover:bg-orange-900 font-extrabold p-2
                   text-white w-full rounded-lg uppercase'
                />
              </form>
            )}
        </div>
    </header>
  )
}
