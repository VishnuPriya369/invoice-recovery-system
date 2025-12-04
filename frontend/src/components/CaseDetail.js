import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Alert, Spinner, Row, Col, Badge, ListGroup } from 'react-bootstrap';
import { caseAPI } from '../services/api';

const CaseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [caseData, setCaseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchCaseDetails();
  }, [id]);

  const fetchCaseDetails = async () => {
    try {
      setLoading(true);
      const response = await caseAPI.getById(id);
      setCaseData(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load case details. Please try again.');
      console.error('Error fetching case details:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus) => {
    try {
      setUpdating(true);
      const updatedData = { ...caseData, status: newStatus };
      await caseAPI.update(id, updatedData);
      setCaseData(updatedData);
    } catch (err) {
      setError('Failed to update status. Please try again.');
      console.error('Error updating status:', err);
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this case?')) {
      try {
        await caseAPI.delete(id);
        navigate('/cases');
      } catch (err) {
        setError('Failed to delete case. Please try again.');
        console.error('Error deleting case:', err);
      }
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'pending': { variant: 'warning', text: 'Pending' },
      'in-progress': { variant: 'primary', text: 'In Progress' },
      'resolved': { variant: 'success', text: 'Resolved' },
      'overdue': { variant: 'danger', text: 'Overdue' }
    };
    
    const config = statusConfig[status] || { variant: 'secondary', text: status };
    return <Badge bg={config.variant}>{config.text}</Badge>;
  };

  const getPriorityBadge = (priority) => {
    const priorityConfig = {
      'high': { variant: 'danger', text: 'High' },
      'medium': { variant: 'warning', text: 'Medium' },
      'low': { variant: 'info', text: 'Low' }
    };
    
    const config = priorityConfig[priority] || { variant: 'secondary', text: priority };
    return <Badge bg={config.variant}>{config.text}</Badge>;
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  if (error && !caseData) {
    return (
      <Alert variant="danger">
        {error}
        <Button variant="outline-danger" onClick={() => navigate('/cases')} className="ms-3">
          Back to Cases
        </Button>
      </Alert>
    );
  }

  if (!caseData) {
    return (
      <Alert variant="warning">
        Case not found.
        <Button variant="outline-warning" onClick={() => navigate('/cases')} className="ms-3">
          Back to Cases
        </Button>
      </Alert>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Case Details: {caseData.case_number}</h3>
        <div>
          <Button variant="outline-secondary" onClick={() => navigate('/cases')} className="me-2">
            Back to List
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Delete Case
          </Button>
        </div>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      <Row>
        <Col lg={8}>
          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">Case Information</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  <ListGroup variant="flush">
                    <ListGroup.Item>
                      <strong>Case Number:</strong> {caseData.case_number}
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <strong>Client:</strong> {caseData.client_name}
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <strong>Invoice Number:</strong> {caseData.invoice_number}
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <strong>Amount:</strong> ${caseData.amount?.toLocaleString()}
                    </ListGroup.Item>
                  </ListGroup>
                </Col>
                <Col md={6}>
                  <ListGroup variant="flush">
                    <ListGroup.Item>
                      <strong>Due Date:</strong> {caseData.due_date ? new Date(caseData.due_date).toLocaleDateString() : '-'}
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <strong>Status:</strong> {getStatusBadge(caseData.status)}
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <strong>Priority:</strong> {getPriorityBadge(caseData.priority)}
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <strong>Assigned To:</strong> {caseData.assigned_to || 'Not assigned'}
                    </ListGroup.Item>
                  </ListGroup>
                </Col>
              </Row>

              {caseData.notes && (
                <div className="mt-3">
                  <h6>Notes:</h6>
                  <p className="text-muted">{caseData.notes}</p>
                </div>
              )}
            </Card.Body>
          </Card>

          <Card>
            <Card.Header>
              <h5 className="mb-0">Update Status</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-flex flex-wrap gap-2">
                {['pending', 'in-progress', 'resolved', 'overdue'].map(status => (
                  <Button
                    key={status}
                    variant={caseData.status === status ? 'primary' : 'outline-primary'}
                    onClick={() => handleStatusUpdate(status)}
                    disabled={updating || caseData.status === status}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
                  </Button>
                ))}
              </div>
              {updating && (
                <div className="mt-2">
                  <Spinner animation="border" size="sm" /> Updating...
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Timeline</h5>
            </Card.Header>
            <Card.Body>
              <ListGroup variant="flush">
                <ListGroup.Item>
                  <small className="text-muted">Created</small>
                  <div>{caseData.created_at ? new Date(caseData.created_at).toLocaleString() : '-'}</div>
                </ListGroup.Item>
                <ListGroup.Item>
                  <small className="text-muted">Last Updated</small>
                  <div>{caseData.updated_at ? new Date(caseData.updated_at).toLocaleString() : '-'}</div>
                </ListGroup.Item>
              </ListGroup>
            </Card.Body>
          </Card>

          <Card className="mt-4">
            <Card.Header>
              <h5 className="mb-0">Quick Actions</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-grid gap-2">
                <Button variant="outline-primary" onClick={() => window.print()}>
                  Print Case Details
                </Button>
                <Button variant="outline-success" onClick={() => navigate(`/cases/${id}/edit`)}>
                  Edit Case
                </Button>
                <Button variant="outline-info" onClick={() => alert('Email feature coming soon!')}>
                  Send Email to Client
                </Button>
                <Button variant="outline-warning" onClick={() => alert('Reminder feature coming soon!')}>
                  Set Reminder
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default CaseDetail;