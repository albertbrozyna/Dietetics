import React, { useEffect, useState } from 'react';
import {
  Card, Button, Row, Col, CloseButton,
  ListGroup, Modal
} from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { DIETETIC_API, IMAGE_PATH, RECIPE_API } from '../constans/config';
import './recipeView.css'; // Dodaj własny plik stylów

const RecipeView = () => {
  const { recipeID } = useParams();
  const navigate = useNavigate();
  const IMAGE_PATH = "http://localhost:8080/uploads/recipes/";

  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const recipeApi = axios.create({
    baseURL: RECIPE_API,
    timeout: 5000
  });

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await recipeApi.get("/details", {
          params: { recipeID },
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
        <Card className="p-4 shadow recipe-view-card">
          <CloseButton
              className="recipe-close-btn"
              onClick={() => navigate("/recipes")}
          />

          <h2 className="recipe-title text-center mb-2">{recipe.name}</h2>
          <h5 className="recipe-subtitle text-center mb-4">{recipe.mealType}</h5>

          <Row className="gy-4">
            <Col md={6}>
              {recipe.imageUrl ? (
                  <img
                      src={`${IMAGE_PATH}${recipe.imageUrl}`}
                      alt="Recipe"
                      className="img-fluid rounded recipe-img"
                      onError={(e) => { e.target.onerror = null; e.target.src = "/placeholder.jpg"; }}
                  />
              ) : (
                  <img
                      src="/placeholder.jpg"
                      alt="No image available"
                      className="img-fluid rounded recipe-img recipe-img-placeholder"
                  />
              )}

              <div className="d-flex justify-content-between mt-3 gap-2">
                <Button variant="success" className="w-50" onClick={() => navigate(`/recipes/edit/${recipeID}`)}>Edit</Button>
                <Button variant="danger" className="w-50" onClick={confirmDelete}>Delete</Button>
              </div>
            </Col>

            <Col md={6}>
              <h5 className="section-heading">Ingredients</h5>
              <ListGroup variant="flush">
                {recipe.ingredientList?.map((item, idx) => (
                    <ListGroup.Item key={idx} className="ingredient-item">
                      • {item.product.name} – {item.quantity} {item.unit}
                    </ListGroup.Item>
                ))}
              </ListGroup>
            </Col>
          </Row>

          <h5 className="section-heading mt-5">Preparation</h5>
          <hr className="border-danger" />
          <div className="prep-steps">{recipe.preparationSteps}</div>
        </Card>

        <Modal show={showConfirm} onHide={cancelDelete} centered>
          <Modal.Header closeButton>
            <Modal.Title className="text-center w-100">Confirm Deletion</Modal.Title>
          </Modal.Header>
          <Modal.Body className="text-center">Are you sure you want to delete this recipe?</Modal.Body>
          <Modal.Footer className="justify-content-center">
            <Button variant="secondary" className="w-25" onClick={cancelDelete}>Cancel</Button>
            <Button variant="danger" className="w-25" onClick={handleDelete}>Yes, Delete</Button>
          </Modal.Footer>
        </Modal>
      </>
  );
};

export default RecipeView;
