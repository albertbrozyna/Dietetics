import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Form, Button, Container, Alert, ListGroup, Spinner, InputGroup, Row, Col } from 'react-bootstrap';
import axios from 'axios';
import { RECIPE_API } from '../constans/config';
import { PRODUCT_API } from '../constans/config';

const RecipeEdit = () => {
  const { recipeID } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Recipe API
  const recipeApi = axios.create({
    baseURL: RECIPE_API,
    timeout: 5000
  });

  // Product API
  const productApi = axios.create({
    baseURL: PRODUCT_API,
    timeout: 5000
  });

  // Product search state
  const [product, setProduct] = useState('');
  const [searchedProducts, setSearchedProducts] = useState([]);
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('g');
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Available units
  const units = ['g', 'kg', 'ml', 'l', 'tsp', 'tbsp', 'cup', 'pcs'];

  // Handle product search
  const handleSearch = async (searchTerm) => {
    setProduct(searchTerm);
    setError(null);

    try {
      if (searchTerm.length > 2) {
        setIsLoading(true);
        const response = await productApi.get("/search", {
          params: { query: searchTerm }
        });

        if (response.data.length === 0) {
          setError({ message: `No products found for "${searchTerm}"`, isInfo: true });
          setSearchedProducts([]);
        } else {
          setError(null);
          setSearchedProducts(response.data);
        }
      } else {
        setSearchedProducts([]);
      }
    } catch (err) {
      setError({
        message: err.response?.data?.message || 'Failed to search products',
        status: err.response?.status
      });
      setSearchedProducts([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle adding product to recipe
  const handleAddProduct = async (product) => {
    if (!quantity) {
      setError({ message: 'Please enter quantity', isInfo: true });
      return;
    }

    const newIngredient = {
      product,
      quantity: parseFloat(quantity),
      unit: unit
    };

    setRecipe(prev => ({
      ...prev,
      ingredients: [...(prev.ingredients || []), newIngredient]
    }));

    // Reset search state
    setProduct('');
    setQuantity('');
    setUnit('g');
    setSearchedProducts([]);
    setSelectedProduct(null);
  };

  // Fetch recipe data
  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await recipeApi.get(`/details?recipeID=${recipeID}`, {
          withCredentials: true
        });
        console.log("Recipe",response.data)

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

  if (!recipe) return <div>Loading...</div>;

  return (
      <Container style={{ maxWidth: '800px' }}>
        <h3 className="my-4 text-success">Edit Recipe</h3>
        <Form onSubmit={handleSubmit}>
          {/* Recipe name */}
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

          {/* Meal type */}
          <Form.Group className="mb-3">
            <Form.Label>Meal Type</Form.Label>
            <Form.Control
                type="text"
                name="mealType"
                value={recipe.mealType}
                onChange={handleChange}
            />
          </Form.Group>

          {/* Ingredients search */}
          <Form.Group className="mb-3">
            <Form.Label>Add ingredients</Form.Label>
            <Row className="g-2">
              <Col md={5}>
                <Form.Control
                    type="search"
                    placeholder="Find products"
                    value={product}
                    onChange={(e) => handleSearch(e.target.value)}
                />
              </Col>
              <Col md={3}>
                <Form.Control
                    type="number"
                    placeholder="Quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    min="0"
                    step="0.1"
                />
              </Col>
              <Col md={3}>
                <Form.Select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                >
                  {units.map(u => (
                      <option key={u} value={u}>{u}</option>
                  ))}
                </Form.Select>
              </Col>
              <Col md={1}>
                <Button
                    variant="success"
                    onClick={() => selectedProduct && handleAddProduct(selectedProduct)}
                    disabled={!selectedProduct}
                >
                  Add
                </Button>
              </Col>
            </Row>
          </Form.Group>

          {/* Search results */}
          {isLoading && <Spinner animation="border" size="sm" className="ms-2" />}

          {/* Error messages */}
          {error && (
              <Alert variant={error.isInfo ? "info" : "danger"} className="mt-2">
                {error.message}
              </Alert>
          )}

          {searchedProducts.length > 0 && (
              <ListGroup className="mt-2">
                {searchedProducts.map(product => (
                    <ListGroup.Item
                        key={product.productID}
                        action
                        active={selectedProduct?.productID === product.productID}
                        onClick={() => setSelectedProduct(product)}
                    >
                      <Row>
                        <Col md={8}>
                          <strong>{product.name}</strong>
                          <div className="text-muted small">
                            {product.category} | {product.kcalPerKg} kcal
                          </div>
                        </Col>
                        <Col md={4} className="text-end">
                          {selectedProduct?.productID === product.productID && (
                              <span className="text-success">✓ Selected</span>
                          )}
                        </Col>
                      </Row>
                    </ListGroup.Item>
                ))}
              </ListGroup>
          )}


          {/* Current ingredients list */}
          {recipe.ingredientList?.length > 0 && (
              <div className="mt-4">
                <h5>Current Ingredients</h5>
                <ListGroup>
                  {recipe.ingredientList.map((ing, index) => (
                      <ListGroup.Item key={index}>
                        {ing.product.name} - {ing.quantity} {ing.unit}
                      </ListGroup.Item>
                  ))}
                </ListGroup>
              </div>
          )}

          {/* Preparation steps */}
          <Form.Group className="mb-3 mt-4">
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