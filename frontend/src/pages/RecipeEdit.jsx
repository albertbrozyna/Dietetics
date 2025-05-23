import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Form, Button, Container, Alert } from 'react-bootstrap';
import axios from 'axios';
import { RECIPE_API } from '../constans/config';

const RecipeEdit = () => {
  const { recipeID } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await axios.get(`${RECIPE_API}/details?recipeID=${recipeID}`, {
          withCredentials: true
        });
        setRecipe(response.data);
      } catch (err) {
        setError('Could not load recipe');
      }
    };

    fetchRecipe();
  }, [recipeID]);

  const handleChange = (e) => {
    setRecipe({ ...recipe, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${RECIPE_API}/update`, recipe, {
        withCredentials: true
      });
      navigate(`/recipes/view/${recipeID}`);
    } catch (err) {
      setError('Failed to update recipe');
    }
  };

  if (error) return <Alert variant="danger">{error}</Alert>;
  if (!recipe) return <div>Loading...</div>;

  return (
    <Container style={{ maxWidth: '600px' }}>
      <h3 className="my-4 text-success">Edit Recipe</h3>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Recipe Name</Form.Label>
          <Form.Control
            type="text"
            name="name"
            value={recipe.name}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Meal Type</Form.Label>
          <Form.Control
            type="text"
            name="mealType"
            value={recipe.mealType}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Preparation Steps</Form.Label>
          <Form.Control
            as="textarea"
            rows={5}
            name="preparationSteps"
            value={recipe.preparationSteps}
            onChange={handleChange}
          />
        </Form.Group>

        <Button type="submit" variant="success">Save Changes</Button>
      </Form>
    </Container>
  );
};

export default RecipeEdit;
