import React, { useEffect, useState, useMemo } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Form, Button, Container, Alert, ListGroup, Spinner, Row, Col } from 'react-bootstrap';
import axios from 'axios';
import { RECIPE_API, IMAGE_PATH, PRODUCT_API } from '../../../../constans/config';

// Duplicated displayUnit
const displayUnit = (unit) => {
    const map = {
        GRAM: 'g',
        KILOGRAM: 'kg',
        MILLILITERS: 'ml',
        LITERS: 'l'
    };
    return map[unit] || unit;
};

// Duplicated toGrams
const toGrams = (quantity, unit) => {
    switch (unit) {
        case 'kg': return quantity * 1000;
        case 'l': return quantity * 1000;
        case 'g':
        case 'ml':
        default: return quantity;
    }
};

const RecipeEditForClient = () => {
    const { recipeID } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const recipeData = location.state?.recipe;

    const [recipe, setRecipe] = useState(null);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [previewImage, setPreviewImage] = useState(null);
    const [imageFile, setImageFile] = useState(null);

    const [product, setProduct] = useState('');
    const [searchedProducts, setSearchedProducts] = useState([]);
    const [quantity, setQuantity] = useState('');
    const [unit, setUnit] = useState('g');
    const [selectedProduct, setSelectedProduct] = useState(null);

    const recipeApi = axios.create({ baseURL: RECIPE_API, timeout: 5000 });
    const productApi = axios.create({ baseURL: PRODUCT_API, timeout: 5000 });

    useEffect(() => {
        const fetchRecipe = async () => {
            try {
                const resp = await recipeApi.get(`/details?recipeID=${recipeID}`, { withCredentials: true });
                const data = resp.data;
                const enriched = data.ingredientList.map((ing) => {
                    const grams = toGrams(ing.quantity, displayUnit(ing.unit));
                    return {
                        ...ing,
                        nutrition: {
                            carbs: +(ing.product.carbsPerKg * grams / 1000).toFixed(1),
                            proteins: +(ing.product.proteinsPerKg * grams / 1000).toFixed(1),
                            fats: +(ing.product.fatsPerKg * grams / 1000).toFixed(1),
                            kcal: +(ing.product.kcalPerKg * grams / 1000).toFixed(1),
                        }
                    };
                });
                setRecipe({ ...data, ingredientList: enriched });
            } catch {
                setError('Could not load recipe');
            }
        };
        if (recipeData) {
            setRecipe(recipeData);
        } else {
            fetchRecipe();
        }
    }, [recipeID, recipeData]);

    const totals = useMemo(() => {
        return (recipe?.ingredientList || []).reduce((acc, ing) => {
            const grams = toGrams(ing.quantity, displayUnit(ing.unit));
            acc.totalCarbs += (ing.product.carbsPerKg * grams) / 1000;
            acc.totalProteins += (ing.product.proteinsPerKg * grams) / 1000;
            acc.totalFats += (ing.product.fatsPerKg * grams) / 1000;
            acc.totalCalories += (ing.product.kcalPerKg * grams) / 1000;
            return acc;
        }, { totalCarbs:0, totalProteins:0, totalFats:0, totalCalories:0 });
    }, [recipe?.ingredientList]);

    useEffect(() => {
        if (recipe) {
            setRecipe(prev => ({
                ...prev,
                totalCarbs: +totals.totalCarbs.toFixed(1),
                totalProteins: +totals.totalProteins.toFixed(1),
                totalFats: +totals.totalFats.toFixed(1),
                totalCalories: +totals.totalCalories.toFixed(1),
            }));
        }
    }, [totals]);

    const handleSearch = async (q) => {
        setProduct(q);
        if (q.length < 3) {
            setSearchedProducts([]);
            return;
        }
        setIsLoading(true);
        try {
            const resp = await productApi.get('/search', { params: { query: q } });
            setSearchedProducts(resp.data);
            if (resp.data.length === 0) {
                setError({ message: `No products found for "${q}"`, isInfo: true });
            } else {
                setError(null);
            }
        } catch {
            setError({ message: 'Failed to search products' });
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddProduct = () => {
        if (!selectedProduct || !quantity || parseFloat(quantity) <= 0) {
            setError({ message: 'Valid product & quantity required', isInfo: true });
            return;
        }
        const unitMap = { g:'GRAM', kg:'KILOGRAM', ml:'MILLILITERS', l:'LITERS' };
        const grams = toGrams(parseFloat(quantity), unit);
        const newIng = {
            product: selectedProduct,
            quantity: parseFloat(quantity),
            unit: unitMap[unit],
            nutrition: {
                carbs: +(selectedProduct.carbsPerKg * grams / 1000).toFixed(1),
                proteins: +(selectedProduct.proteinsPerKg * grams / 1000).toFixed(1),
                fats: +(selectedProduct.fatsPerKg * grams / 1000).toFixed(1),
                kcal: +(selectedProduct.kcalPerKg * grams / 1000).toFixed(1),
            }
        };
        setRecipe(prev => {
            const list = prev.ingredientList.filter(ing => ing.product.productID !== selectedProduct.productID);
            return { ...prev, ingredientList: [...list, newIng] };
        });
        setProduct('');
        setQuantity('');
        setUnit('g');
        setSearchedProducts([]);
        setSelectedProduct(null);
        setError({ message: 'Product added', isInfo: true });
    };

    const handleChange = (e) => setRecipe({ ...recipe, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!recipe.ingredientList.length) return setError({ message: 'Add at least one ingredient', isInfo: true });

        if (!recipe.name?.trim() || !recipe.preparationSteps?.trim()) {
            return setError({ message: 'Name and preparation cannot be empty', isInfo: true });
        }
        try {
            if (imageFile) {
                const fd = new FormData();
                fd.append('image', imageFile);
                await axios.post(`${RECIPE_API}/${recipeID}/uploadImage`, fd, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                    withCredentials: true
                });
            }
            navigate("/meals/view-day/view-recipe",{
                state:{
                    recipe:recipe
                }
            });
        } catch {
            setError('Failed to save recipe');
        }
    };

    if (!recipe) return <div>Loading...</div>;

    return (
        <Container className="recipe-add-container">
            <h3 className="recipe-title">Edit Recipe</h3>
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                    <Form.Label>Recipe Name</Form.Label>
                    <Form.Control type="text" name="name" value={recipe.name} onChange={handleChange} required />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Meal Type</Form.Label>
                    <Form.Control type="text" name="mealType" value={recipe.mealType || ''} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Add ingredients</Form.Label>
                    <Row className="g-2">
                        <Col md={8}>
                            <Form.Control type="search" placeholder="Find products" value={product} onChange={e => handleSearch(e.target.value)} />
                        </Col>
                        <Col md={2}>
                            <Form.Control type="number" placeholder="Qty"
                                          value={quantity}
                                          onChange={e => setQuantity(e.target.value)}
                                          min="0"
                                          step="0.1"
                                          onKeyDown={e => ['e','E','+','-'].includes(e.key) && e.preventDefault()}
                            />
                        </Col>
                        <Col md={1}>
                            <Form.Select value={unit} onChange={e => setUnit(e.target.value)}>
                                {['g','kg','ml','l'].map(u => <option key={u} value={u}>{u}</option>)}
                            </Form.Select>
                        </Col>
                        <Col md={1}>
                            <Button variant="primary" onClick={handleAddProduct} disabled={!selectedProduct}>Add</Button>
                        </Col>
                    </Row>
                </Form.Group>

                {isLoading && <Spinner animation="border" size="sm" className="ms-2"/>}
                {error && <Alert variant={error.isInfo ? 'info' : 'danger'} className="mt-2">{error.message}</Alert>}

                {searchedProducts.length > 0 && (
                    <ListGroup className="mt-3">
                        {searchedProducts.map(prod => {
                            const isSel = selectedProduct?.productID === prod.productID;
                            const grams = toGrams(parseFloat(quantity || 0), unit);
                            const kcal = (prod.kcalPerKg * grams/1000).toFixed(1);
                            const carbs = (prod.carbsPerKg * grams/1000).toFixed(1);
                            const proteins = (prod.proteinsPerKg * grams/1000).toFixed(1);
                            const fats = (prod.fatsPerKg * grams/1000).toFixed(1);
                            return (
                                <ListGroup.Item key={prod.productID} as="button" action active={isSel} onClick={() => setSelectedProduct(prod)}>
                                    <div className="d-flex justify-content-between">
                                        <strong>{prod.name}</strong>
                                        <small>{kcal} kcal | {carbs}g carbs | {proteins}g proteins | {fats}g fats</small>
                                    </div>
                                </ListGroup.Item>
                            );
                        })}
                    </ListGroup>
                )}

                {recipe.ingredientList.length > 0 && (
                    <>
                        <div className="mt-4">
                            <h5>Total Nutrition</h5>
                            <p>{recipe.totalCalories} kcal | {recipe.totalCarbs}g carbs | {recipe.totalProteins}g proteins | {recipe.totalFats}g fats</p>
                        </div>
                        <ListGroup className="mt-3">
                            {recipe.ingredientList.map((ing, idx) => (
                                <ListGroup.Item key={ing.product.productID || idx} className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <strong>{ing.product.name}</strong> – {ing.quantity} {displayUnit(ing.unit)}
                                        <div className="small text-muted">
                                        </div>
                                    </div>
                                    <Button variant="outline-danger" size="sm" onClick={() => setRecipe(prev => ({
                                        ...prev,
                                        ingredientList: prev.ingredientList.filter((_, i) => i !== idx)
                                    }))}>
                                        Remove
                                    </Button>
                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    </>
                )}

                <Form.Group className="mb-3 mt-4">
                    <Form.Label>Preparation Steps</Form.Label>
                    <Form.Control as="textarea" rows={5} name="preparationSteps" value={recipe.preparationSteps || ''} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Recipe Image</Form.Label>
                    <Form.Control type="file" accept="image/*" onChange={e => {
                        const file = e.target.files?.[0];
                        setImageFile(file);
                        if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => setPreviewImage(reader.result);
                            reader.readAsDataURL(file);
                        } else {
                            setPreviewImage(null);
                        }
                    }} />
                </Form.Group>

                {(previewImage || recipe.imageUrl) && (
                    <div className="mb-3">
                        <img src={previewImage || `${IMAGE_PATH}${recipe.imageUrl}`} alt="Preview" style={{ maxWidth:'100%', maxHeight:300, objectFit:'contain' }} />
                    </div>
                )}

                <div className="d-flex justify-content-end gap-2 mt-3">
                    <Button variant="outline-secondary" onClick={() => navigate("/meals/view-day/view-recipe",{
                        state:{
                            recipe:recipe
                        }
                    })}>Cancel</Button>
                    <Button type="submit" variant="success">Save Changes</Button>
                </div>
            </Form>
        </Container>
    );
};

export default RecipeEditForClient;
