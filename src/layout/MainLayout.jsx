import React from 'react'
import Navbar from '../components/navbar/Navbar'
import Hero from '../pages/Hero'
import Recipes from '../components/recipes/Recipes'
import SurpriseSearch from '../components/recipes/SurpriseSearch'
import Footer from '../components/footer/Footer'

const MainLayout = ({likedMeals, toggleLike}) => {
  return (
    <>
      <Navbar/>
      <Hero/>
      {/* <SurpriseSearch/>
      <Recipes/> */}
       <SurpriseSearch likedMeals={likedMeals} toggleLike={toggleLike} />
      <Recipes likedMeals={likedMeals} toggleLike={toggleLike} />
      <Footer/>
    </>
  )
}

export default MainLayout
