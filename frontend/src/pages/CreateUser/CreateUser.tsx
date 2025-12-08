import { DatePicker } from "@fluentui/react-datepicker-compat";
import { Field, Input, Body1, Button, Card, CardFooter, CardHeader } from "@fluentui/react-components";
import '../../index.css';
import { useState } from 'react';

export default function CreateUser() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phoneNumber: '',
    dateOfBirth: null as Date | null,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDateChange = (date: Date | null | undefined) => {
    setFormData(prev => ({
      ...prev,
      dateOfBirth: date || null
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Prepare the data to send to backend (combine names, use phone)
      const payload = {
        name: formData.name,
        password: formData.password,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        dateOfBirth: formData.dateOfBirth ? formData.dateOfBirth.toISOString().split('T')[0] : null,
      };

      const response = await fetch('/api/customers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Error: ${response.statusText}`);
      }

      setSuccess(true);
      setFormData({
        email: '',
        password: '',
        name: '',
        phoneNumber: '',
        dateOfBirth: null,
      });

      // Show success message or redirect
      setTimeout(() => {
        window.location.href = '/login'; // Redirect to login page
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while creating the account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        padding: '20px',
      }}
    >
      <Card style={{ width: '500px', padding: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
          <CardHeader
            header={<Body1><b>Create User</b></Body1>}
          />
        </div>

        {success && (
          <div style={{ 
            padding: '12px', 
            marginBottom: '12px', 
            backgroundColor: '#dff0d8', 
            color: '#3c763d',
            borderRadius: '4px'
          }}>
            Account created successfully! Redirecting to login...
          </div>
        )}

        {error && (
          <div style={{ 
            padding: '12px', 
            marginBottom: '12px', 
            backgroundColor: '#f2dede', 
            color: '#a94442',
            borderRadius: '4px'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '0px' }}>
            <Field label="Name" style={{ flex: 1 }}>
              <Input 
                className="myInput" 
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </Field>
            <Field label="Password">
              <Input 
                className="myInput" 
                name="password"
                type="password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </Field>
            <Field label="E-mail">
              <Input 
                className="myInput" 
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </Field>
            <Field label="Phone Number">
              <Input 
                className="myInput" 
                name="phoneNumber"
                type="tel"
                value={formData.phoneNumber}
                onChange={handleInputChange}
              />
            </Field>
            <Field label="Date of Birth">
              <DatePicker 
                placeholder="Select a date..." 
                value={formData.dateOfBirth}
                onSelectDate={handleDateChange}
              />
            </Field>
          </div>
          <CardFooter style={{ display: 'flex', justifyContent: 'center', marginTop: '16px' }}>
            <Button 
              type="submit" 
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Register'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
