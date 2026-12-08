import React from 'react'

export const SearchBar = ({searchQuery,OnSearchChange}:{searchQuery:string;OnSearchChange:(value:string)=>void}) => {
  return (
    <input type='text' className='search_bar' placeholder='your name' value={searchQuery} onChange={
        (e)=> OnSearchChange(e.target.value)
    } />
  )
}
