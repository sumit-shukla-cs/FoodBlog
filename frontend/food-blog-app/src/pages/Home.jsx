import React, { useState } from "react";
import OIP from "../assets/OIP.jpg";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import RecipeItems from "../components/RecipeItems";
import { useNavigate } from "react-router-dom";
import Modal from "../components/Modal";
import InputForm from "../components/InputForm";
import { MdOutlineFindInPage } from "react-icons/md";

export default function Home() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const addRecipe = () => {
    let token = localStorage.getItem("token");
    if (token) navigate("/addRecipe");
    else {
      setIsOpen(true);
    }
  };

  return (
    <>
      <section className="home">
        <div className="left">
          <h1>Food Recipe</h1>
          <h5>
            Discover endless culinary possibilities with our Food Recipe App.
            Browse thousands of delicious recipes, from quick meals to gourmet
            dishes. Save your favorites, upload your own, and share with
            friends. Step-by-step instructions and smart filters make cooking
            easy, fun, and personalized. Cook, create, and enjoy every bite!
          </h5>
          <button onClick={addRecipe}>Share your recipe</button>
        </div>
        <div className="right">
          <img src={OIP} width="320px" height="300px"></img>
        </div>
      </section>
      <div className="bg">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path
            fill="#d4f6e8"
            fillOpacity="1"
            d="M0,32L40,32C80,32,160,32,240,58.7C320,85,400,139,480,149.3C560,160,640,128,720,101.3C800,75,880,53,960,80C1040,107,1120,181,1200,213.3C1280,245,1360,235,1400,229.3L1440,224L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"
          ></path>
        </svg>
      </div>
      {isOpen && (
        <Modal onClose={() => setIsOpen(false)}>
          <InputForm setIsOpen={() => setIsOpen(false)} />
        </Modal>
      )}
      <div className="recipe">
        <RecipeItems />
      </div>
    </>
  );
}

// import React from "react";
// import food from "../assets/food.jpg";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import RecipeItems from "../components/RecipeItems";
// import { useNavigate } from "react-router-dom";

// export default function Home() {
//   const navigate = useNavigate();
//   return (
//     <>
//       <section className="home">
//         <div className="left">
//           <h1>Food Recipe</h1>
//           <h5>
//             Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit
//             incidunt sequi id asperiores? Dolorem cumque, placeat quos
//             architecto unde laudantium vel fugit quia minima numquam eveniet
//             perspiciatis facere ipsam enim iste pariatur maxime neque
//             consequatur alias sint provident? Mollitia quos odio aliquid labore
//             alias magni eligendi beatae nulla aperiam molestiae?
//           </h5>
//           <button onClick={() => navigate("/addRecipe")}>
//             Share your recipe
//           </button>
//         </div>
//         <div className="right">
//           <img src={food} width="320px" height="300px" alt="" />
//         </div>
//       </section>
//       <div className="bg">
//         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
//           <path
//             fill="#d4f6e8"
//             fillOpacity="1"
//             d="M0,64L40,85.3C80,107,160,149,240,149.3C320,149,400,107,480,106.7C560,107,640,149,720,165.3C800,181,880,171,960,138.7C1040,107,1120,53,1200,58.7C1280,64,1360,128,1400,160L1440,192L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"
//           ></path>
//         </svg>
//       </div>
//       <div className="recipe">
//         <RecipeItems />
//       </div>
//     </>
//   );
// }
// // import React, { useState } from "react";
// // import food from "../assets/food.jpg";
// // import Navbar from "../components/Navbar";
// // import Footer from "../components/Footer";
// // import RecipeItems from "../components/RecipeItems";
// // import { useNavigate } from "react-router-dom";
// // import Modal from "../components/Modal";
// // import InputForm from "../components/InputForm";

// // export default function Home() {
// //   const navigate = useNavigate();
// //   const [isOpen, setIsOpen] = useState(false);

// //   const addRecipe = () => {
// //     let token = localStorage.getItem("token");
// //     if (token) navigate("/addRecipe");
// //     else {
// //       setIsOpen(true);
// //     }
// //   };

// //   return (
// //     <>
// //       <section className="home">
// //         <div className="left">
// //           <h1>Food Recipe</h1>
// //           <h5>
// //             It is a long established fact that a reader will be distracted by
// //             the readable content of a page when looking at its layout. The point
// //             of using Lorem Ipsum is that it has a more-or-less normal
// //             distribution of letters, as opposed to using 'Content here, content
// //             here', making it look like readable English.
// //           </h5>
// //           <button onClick={addRecipe}>Share your recipe</button>
// //         </div>
// //         <div className="right">
// //           <img src={food} width="320px" height="300px"></img>
// //         </div>
// //       </section>
// //       <div className="bg">
// //         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
// //           <path
// //             fill="#d4f6e8"
// //             fillOpacity="1"
// //             d="M0,32L40,32C80,32,160,32,240,58.7C320,85,400,139,480,149.3C560,160,640,128,720,101.3C800,75,880,53,960,80C1040,107,1120,181,1200,213.3C1280,245,1360,235,1400,229.3L1440,224L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"
// //           ></path>
// //         </svg>
// //       </div>
// //       {isOpen && (
// //         <Modal onClose={() => setIsOpen(false)}>
// //           <InputForm setIsOpen={() => setIsOpen(false)} />
// //         </Modal>
// //       )}
// //       <div className="recipe">
// //         <RecipeItems />
// //       </div>
// //     </>
// //   );
// // }
