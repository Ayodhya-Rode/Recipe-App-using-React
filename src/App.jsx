// import React from 'react'
// import './App.css'
// import {
//   createBrowserRouter,
//   RouterProvider,
// } from "react-router-dom";
// import Navbar from './components/navbar/Navbar';
// import Footer from './components/footer/Footer';
// import MainLayout from './layout/MainLayout';
// import ViewRecipe from './components/recipes/ViewRecipe';

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <MainLayout />,
//   },
//   {
//     path:'/view-recipe/:id',
//     element:<ViewRecipe/>
//   },
//   {
//     path:'/navigation',
//     element:<Navbar/>

//   }
// ]);


// const App = () => {
//   return (
//     <div>
//       <RouterProvider router={router} />
//     </div>
//   )
// }

// export default App














import React, { useState } from 'react'
import './App.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import MainLayout from './layout/MainLayout';
import ViewRecipe from './components/recipes/ViewRecipe';
import Favorites from './components/fav/Favourite'; // ✅ import your Favorites component

const App = () => {
  const [likedMeals, setLikedMeals] = useState([]);

  // toggle like logic
  const toggleLike = (meal) => {
    const exists = likedMeals.find((m) => m.idMeal === meal.idMeal);
    if (exists) {
      setLikedMeals(likedMeals.filter((m) => m.idMeal !== meal.idMeal));
    } else {
      setLikedMeals([...likedMeals, meal]);
    }
  };

  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout likedMeals={likedMeals} toggleLike={toggleLike} />,
    },
    {
      path: '/view-recipe/:id',
      element: <ViewRecipe />,
    },
    {
      path: '/navigation',
      element: <Navbar />,
    },
    {
      path: '/favorites',
      element: <Favorites likedMeals={likedMeals} toggleLike={toggleLike} />, // ✅ new route
    },
  ]);

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App;
