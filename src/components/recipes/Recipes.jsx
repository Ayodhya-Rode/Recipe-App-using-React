
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Recipes.css";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";

const Recipes = ({ likedMeals, toggleLike }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("https://www.themealdb.com/api/json/v1/1/search.php?s=")
      .then((res) => setData(res.data.meals.slice(0, 12)))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="card-containear">
      {data.map((meal) => {
        const isLiked = likedMeals.some((m) => m.idMeal === meal.idMeal);
        return (
          <div key={meal.idMeal} className="main-containear">
            <div className="img-containear">
              <img src={meal.strMealThumb} alt={meal.strMeal} />
              <button className="like-btn" onClick={() => toggleLike(meal)}>
                {isLiked ? <AiFillHeart color="red" size={25} /> : <AiOutlineHeart color="white" size={25} />}
              </button>
            </div>
            <div className="details">
              <h2>Name: <i><b>{meal.strMeal}</b></i></h2>
              <p id="category"><b>Category:</b> <i>{meal.strCategory}</i></p>
              <Link to={`/view-recipe/${meal.idMeal}`} className="see-recipe-btn" id="view-btn">
                See Recipe
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Recipes;
