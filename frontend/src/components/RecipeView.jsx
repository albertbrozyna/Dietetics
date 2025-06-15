import React, { useEffect, useState } from 'react';
import {
  Card, Button, Row, Col, CloseButton,
  ListGroup, Modal
} from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import {DIETETIC_API, IMAGE_PATH, RECIPE_API} from '../constans/config';

const RecipeView = () => {
  const { recipeID } = useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false); // modal state

  // Recipe API
  const recipeApi = axios.create({
    baseURL: RECIPE_API,
    timeout: 5000
  });

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await recipeApi.get("/details",{
          params: {recipeID},
          withCredentials: true
        });
        setRecipe(response.data);
      } catch (err) {
        setError('Failed to load recipe');
      }
    };

    fetchRecipe();
  }, [recipeID]);

  const confirmDelete = () => setShowConfirm(true);
  const cancelDelete = () => setShowConfirm(false);

  const handleDelete = async () => {
    try {
      await axios.delete(`${RECIPE_API}/delete?recipeID=${recipeID}`, {
        withCredentials: true
      });
      navigate("/recipes");
    } catch (err) {
      alert("Error deleting recipe.");
      setShowConfirm(false);
    }
  };

  if (error) return <div className="text-danger text-center mt-5">{error}</div>;
  if (!recipe) return <div className="text-center mt-5">Loading recipe...</div>;

  return (
    <>
      <Card className="p-4 shadow-sm" style={{maxWidth: '1500px', margin: 'auto', position: 'relative' }}>
        {/*Close button */}
        <CloseButton style={{ position: 'absolute', top: '15px', right: '20px',color:"red", backgroundColor:"transparent" }} variant="red" className="bg-danger p-2" onClick={() => navigate("/recipes")} />

        <h3 className="text-success text-center mb-4">{recipe.name}</h3>
        <h4 className="text-success text-center mb-4">{recipe.mealType}</h4>

        {/*Ingredients list*/}

        <Row>

          <Col md={6}>
            <div className="d-flex justify-content-end mb-2 gap-2">
              <Button variant="success" className={"w-50"} onClick={() => navigate(`/recipes/edit/${recipeID}`)}>Edit</Button>
              <Button variant="danger" className={"w-50"} onClick={confirmDelete}>Delete</Button>
            </div>

            {recipe.imageUrl && recipe.imageUrl.trim(recipe.imageUrl) !== "" ? (
                <img
                    src={`${IMAGE_PATH}${recipe.imageUrl}`}
                    alt="Dish"
                    style={{width: '100%', borderRadius: '10px'}}
                />
            ) : (
                <img
                    src="/placeholder.jpg"
                    alt="No image available"
                    style={{width: '100%', borderRadius: '10px', opacity: 0.6}}
                />
            )
            }
          </Col>

          <Col md={6}>
            <h5 className="text-center text-danger border-bottom border-primary pb-2">Ingredients</h5>
            <ListGroup variant="flush" className="mb-3">
              {recipe.ingredientList?.map((item, idx) => (
                <ListGroup.Item key={idx}>• {item.product.name} {item.quantity} {item.unit}</ListGroup.Item>
              ))}
            </ListGroup>
          </Col>
        </Row>

        <h5 className="text-success mt-4">Preparation</h5>
        <hr className="border-danger" />
        <div>{recipe.preparationSteps}</div>
      </Card>

      {/* Confirm Delete Modal */}
      <Modal show={showConfirm} onHide={cancelDelete} centered>
        <Modal.Header closeButton>
          <Modal.Title className={"text-center w-100"} >Confirm Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body className={"text-center "}>Are you sure you want to delete this recipe?</Modal.Body>
        <Modal.Footer className="justify-content-center">
          <Button variant="secondary" className={"w-25"} onClick={cancelDelete}>Cancel</Button>
          <Button variant="danger" className={"w-25"} onClick={handleDelete}>Yes, Delete</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default RecipeView;
