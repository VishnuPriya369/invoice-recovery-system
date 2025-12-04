import React, { useState, useEffect } from 'react';
import { Form, Button, Card, Alert, Spinner, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { caseAPI, clientAPI, invoiceAPI } from '../services/api';
import ClientSelect from './ClientSelect';

const CreateCase = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    case_number: '',
    client_id: '',
    invoice_id: '',
    invoice_number: '',
    amount: '',
    due_date: new Date(),
    assigned_to: '',
    priority: 'medium',
    status: 'pending',
    notes: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [clients, setClients] = useState([]);
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    fetchClients();
    fetchInvoices();
    
    // Generate case number
    const caseNum = `CASE-${Date.now().toString().slice(-6)}`;
    setFormData(prev => ({ ...prev, case_number: caseNum }));
  }, []);

  const fetchClients = async () => {
    try {
      const response = await clientAPI.getAll();
      setClients(response.data);
    } catch (err) {
      console.error('Error fetching clients:', err);
    }
  };

  const fetchInvoices = async () => {
    try {
      const response = await invoiceAPI.getAll();
      setInvoices(response.data);
    } catch (err) {
      console.error('Error fetching invoices:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // If invoice is selected, populate invoice details
    if (name === 'invoice_id') {
      const selectedInvoice = invoices.find(inv => inv.id === parseInt(value));
      if (selectedInvoice) {
        setFormData(prev => ({
          ...prev,
          invoice_number: selectedInvoice.invoice_number,
          amount: selectedInvoice.amount,
          due_date: new Date(selectedInvoice.due_date)
        }));
      }
    }
  };

  const handleDateChange = (date) => {
    setFormData(prev => ({ ...prev, due_date: date }));
  };

  const handleClientSelect = (clientId) => {
    setFormData(prev => ({ ...prev, client_id: clientId }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // Format the data for API
      const submitData = {
        ...formData,
        client_id: parseInt(formData.client_id),
        invoice_id: formData.invoice_id ? parseInt(formData.invoice_id) : null,
        amount: parseFloat(formData.amount),
        due_date: formData.due_date.toISOString()
      };

      await caseAPI.create(submitData);
      setSuccess('Case created successfully!');
      
      // Reset form
      const caseNum = `CASE-${Date.now().toString().slice(-6)}`;
      setFormData({
        case_number: caseNum,
        client_id: '',
        invoice_id: '',
        invoice_number: '',
        amount: '',
        due_date: new Date(),
        assigned_to: '',
        priority: 'medium',
        status: 'pending',
        notes: ''
      });

      // Redirect after 2 seconds
      setTimeout(() => {
        navigate('/cases');
      }, 2000);

    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create case. Please try again.');
      console.error('Error creating case:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <Card.Header>
        <h5 className="mb-0">Create New Recovery Case</h5>
      </Card.Header>
      <Card.Body>
        {error && <Alert variant="danger">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Case Number</Form.Label>
                <Form.Control
                  type="text"
                  name="case_number"
                  value={formData.case_number}
                  onChange={handleChange}
                  required
                  readOnly
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Client</Form.Label>
                <ClientSelect
                  clients={clients}
                  selectedClient={formData.client_id}
                  onSelectClient={handleClientSelect}
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Invoice</Form.Label>
                <Form.Select
                  name="invoice_id"
                  value={formData.invoice_id}
                  onChange={handleChange}
                >
                  <option value="">Select an invoice (optional)</option>
                  {invoices.map(invoice => (
                    <option key={invoice.id} value={invoice.id}>
                      {invoice.invoice_number} - ${invoice.amount} - {invoice.customer_name}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Invoice Number</Form.Label>
                <Form.Control
                  type="text"
                  name="invoice_number"
                  value={formData.invoice_number}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Amount ($)</Form.Label>
                <Form.Control
                  type="number"
                  step="0.01"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Due Date</Form.Label>
                <DatePicker
                  selected={formData.due_date}
                  onChange={handleDateChange}
                  className="form-control"
                  dateFormat="MM/dd/yyyy"
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Priority</Form.Label>
                <Form.Select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Assigned To</Form.Label>
                <Form.Control
                  type="text"
                  name="assigned_to"
                  value={formData.assigned_to}
                  onChange={handleChange}
                  placeholder="Enter assignee name"
                />
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <Form.Select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="overdue">Overdue</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Notes</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Enter any additional notes..."
            />
          </Form.Group>

          <div className="d-flex justify-content-end">
            <Button
              variant="secondary"
              onClick={() => navigate('/cases')}
              className="me-2"
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Spinner
                    as="span"
                    animation="border"
                    size="sm"
                    role="status"
                    aria-hidden="true"
                    className="me-2"
                  />
                  Creating...
                </>
              ) : (
                'Create Case'
              )}
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default CreateCase;