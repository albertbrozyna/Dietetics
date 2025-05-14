import React from 'react';
import { Form, Button, Row, Col, Card } from 'react-bootstrap';
import theme from "../../constans/theme"
const SignupForm = () => {


    


  return (
    <Card className="p-4 shadow-sm">
      <h2 className="text-center text-success mb-4">Sign up</h2>
      <Form>
        <Row>
          <Col>
            <Form.Group controlId="firstName">
              <Form.Label>First Name</Form.Label>
              <Form.Control type="text" style={{backgroundColor:theme.colors.primary_lightgray}} />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group controlId="lastName">
              <Form.Label>Last Name</Form.Label>
              <Form.Control type="text" style={{backgroundColor:theme.colors.primary_lightgray}} />
            </Form.Group>
          </Col>
        </Row>

        <Row className="mt-3">
          <Form.Label>Date of Birth</Form.Label>
          <Col>
            <Form.Select style={{backgroundColor:theme.colors.primary_lightgray}}>
              {[...Array(31)].map((_, i) => <option key={i}>{i + 1}</option>)}
            </Form.Select>
          </Col>
          <Col>
            <Form.Select defaultValue="November" style={{backgroundColor:theme.colors.primary_lightgray}}>
              {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map(month => (
                <option key={month}>{month}</option>
              ))}
            </Form.Select>
          </Col>
          <Col>
            <Form.Select style={{backgroundColor:theme.colors.primary_lightgray}}>
              {[...Array(100)].map((_, i) => <option key={i}>{2024 - i}</option>)}
            </Form.Select>
          </Col>
        </Row>

        <Form.Group className="mt-3">
          <Form.Label>Gender</Form.Label>
          <div>
            <Form.Check inline label="Female" name="gender" type="radio" defaultChecked style={{accentColor:theme.colors.primary_lightgray }}/>
            <Form.Check inline label="Male" name="gender" type="radio" style={{accentColor:theme.colors.primary_lightgray }}/>
          </div>
        </Form.Group>

        <Form.Group className="mt-3">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" style={{backgroundColor:theme.colors.primary_lightgray}}/>
        </Form.Group>

        <Form.Group className="mt-3">
          <Form.Label>Role</Form.Label>
          <div >
            <Form.Check inline label="Client" name="role" type="radio" defaultChecked />
            <Form.Check inline label="Dietetician" name="role" type="radio" />
          </div>
        </Form.Group>

        <Form.Group className="mt-3">
          <Form.Label >Password</Form.Label>
          <Form.Control style={{backgroundColor:theme.colors.primary_lightgray}} type="password" />
        </Form.Group>

        <Form.Group className="mt-3" >
          <Form.Label >Retype password</Form.Label>
          <Form.Control style={{backgroundColor:theme.colors.primary_lightgray}} type="password" />
        </Form.Group>

        <div className="d-grid mt-4">
          <Button variant="success" type="submit" style={{backgroundColor:theme.colors.primary_green}}>Create account</Button>
        </div>
      </Form>
    </Card>
  );
};

export default SignupForm;
