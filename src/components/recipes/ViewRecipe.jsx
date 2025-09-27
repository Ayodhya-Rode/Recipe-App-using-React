import { useEffect,useState } from 'react'
import './ViewRecipe.css'
import axios from "axios";
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';

const ViewRecipe = () => {

  const {id} = useParams()      
  const [recipe, setRecipe] = useState(null);
  const [highlightWidth, setHighlightWidth] = useState(0);


  useEffect(()=>{
    axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then((res)=>{
        console.log(res.data.meals[0].idMeal)
        setRecipe(res.data.meals[0]);
    })
    .catch((err)=>{
        console.log("error ocured in", err)
    })
  },[id])

  // for not found page
if (!recipe) {
  return (
    <div style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "cursive",
      background: "linear-gradient(135deg, #eeece8e3, #b7b3b2c4)"
    }}>
      <img 
        src="https://media.giphy.com/media/3oEjI6SIIHBdRxXI40/giphy.gif" 
        alt="Searching..." 
        style={{ width: "200px", borderRadius: "12px", marginBottom: "20px" }}
      />
      <h2 style={{ color: "#333", fontSize: "24px", marginBottom: "10px" }}>
        🍳 Oops! No recipe found for ID <span style={{ color: "red" }}>{id}</span>
      </h2>
      <p style={{ fontSize: "16px", color: "#555" }}>
        Maybe the chef is still cooking... 👨‍🍳🔥
      </p>
    </div>
  );
}

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== "") {
      ingredients.push(`${ingredient} - ${measure}`);
    }
  }

   const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left; // mouse X inside paragraph
    const width = Math.min(Math.max(x, 0), rect.width);
    setHighlightWidth(width);
  };

  const handleMouseLeave = () => {
    setHighlightWidth(0);
  };

  return (
     <div className="recipe-details">
      <div>
        <img id='recipe-img' src={recipe.strMealThumb} alt={recipe.strMeal} />
        <h3>Name : {recipe.strMeal}</h3>
        <Link id='home-link' to='/'>Back to Home</Link>
      </div>
      <div>
        <h4>Ingredients:</h4>
        <ul>
          {ingredients.map((ing, idx) => (
            <li key={idx}>{ing}</li>
          ))}
        </ul>
        <h4>Instructions:</h4>
        <p  className="hover-para"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        "--highlight-width": `${highlightWidth}px`,
      }}>{recipe.strInstructions}</p>
      </div>
    </div>
  )
}

export default ViewRecipe


