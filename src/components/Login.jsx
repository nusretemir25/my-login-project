import React, { useEffect, useState } from 'react';
import { Form, FormGroup, Label, Input, Button, FormFeedback } from 'reactstrap';
import { useHistory } from 'react-router-dom';

const initialForm = {
  email: '',
  password: '',
  terms: false,
};

const errorMessages = {
  email: 'Please enter a valid email address',
  password: 'Password must be at least 8 characters, containing 1 upper, 1 lower, 1 number and 1 special char',
};

export default function Login() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);
  const history = useHistory();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  useEffect(() => {
    const newErrors = {};

    if (form.email && !emailRegex.test(form.email)) {
      newErrors.email = errorMessages.email;
    }

    if (form.password && !passwordRegex.test(form.password)) {
      newErrors.password = errorMessages.password;
    }

    setErrors(newErrors);

    const isEmailValid = emailRegex.test(form.email);
    const isPasswordValid = passwordRegex.test(form.password);
    const isTermsAccepted = form.terms;

    setIsValid(isEmailValid && isPasswordValid && isTermsAccepted);
  }, [form]);

  const handleChange = (event) => {
    let { name, value, type, checked } = event.target;
    value = type === 'checkbox' ? checked : value;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isValid) {
      history.push('/success');
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="p-5 mt-5 border rounded shadow w-50 mx-auto">
      <h2 className="text-center mb-4">Login</h2>
      <FormGroup>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          placeholder="Enter your email"
          type="email"
          onChange={handleChange}
          value={form.email}
          invalid={!!errors.email}
          data-cy="email-input"
        />
        {errors.email && <FormFeedback data-cy="error-email">{errors.email}</FormFeedback>}
      </FormGroup>
      <FormGroup>
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          placeholder="Strong password"
          type="password"
          onChange={handleChange}
          value={form.password}
          invalid={!!errors.password}
          data-cy="password-input"
        />
        {errors.password && <FormFeedback data-cy="error-password">{errors.password}</FormFeedback>}
      </FormGroup>
      <FormGroup check className="mb-3">
        <Input
          id="terms"
          name="terms"
          checked={form.terms}
          type="checkbox"
          onChange={handleChange}
          data-cy="terms-input"
        />{' '}
        <Label htmlFor="terms" check>
          I agree to terms of service and privacy policy
        </Label>
      </FormGroup>
      <FormGroup className="text-center">
        <Button color="primary" disabled={!isValid} data-cy="submit-button">
          Sign In
        </Button>
      </FormGroup>
    </Form>
  );
}