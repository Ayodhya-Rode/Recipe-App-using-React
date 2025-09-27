
import { Link } from "react-router-dom";
import { AiFillHeart } from "react-icons/ai";
import "../recipes/Recipes.css"; // reuse card styles
import './Favourites.css'

const Favorites = ({ likedMeals, toggleLike }) => {
  return (
    <div className="card-containear">
      {likedMeals.length === 0 ? (
        <p style={{ margin: "20px", fontSize: "18px", textAlign: "center" }}>
          No favorites yet! ❤️
        </p>
      ) : (
        likedMeals.map((meal) => (
          <div key={meal.idMeal} className="main-containear">
            <div className="img-containear">
              <img src={meal.strMealThumb} alt={meal.strMeal} />
              <span className="like-icon liked" onClick={() => toggleLike(meal)}>
                <AiFillHeart color="red" size={25} />
              </span>
            </div>
            <div className="details">
              <h2>
                Name: <i><b>{meal.strMeal}</b></i>
              </h2>
              <p id="category">
                <b>Category:</b> <i>{meal.strCategory || "N/A"}</i>
              </p>
              <Link to={`/view-recipe/${meal.idMeal}`} className="see-recipe-btn" id="view-btn">
                See Recipe
              </Link>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Favorites;
