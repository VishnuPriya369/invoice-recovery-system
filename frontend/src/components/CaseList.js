import React, { useState, useEffect } from 'react';
import { Table, Button, Form, InputGroup, Card, Badge, Spinner, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { caseAPI } from '../services/api';
import { format } from 'date-fns';

const CaseList = () => {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCases();
  }, []);

  const fetchCases = async () => {
    try {
      setLoading(true);
      const response = await caseAPI.getAll();
      setCases(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load cases. Please try again.');
      console.error('Error fetching cases:', err);
    } finally {
      setLoading(false);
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

  const filteredCases = cases.filter(caseItem => {
    const searchLower = searchTerm.toLowerCase();
    return (
      caseItem.case_number?.toLowerCase().includes(searchLower) ||
      caseItem.client_name?.toLowerCase().includes(searchLower) ||
      caseItem.invoice_number?.toLowerCase().includes(searchLower) ||
      caseItem.status?.toLowerCase().includes(searchLower)
    );
  });

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  return (
    <Card>
      <Card.Header className="d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Recovery Cases</h5>
        <Link to="/create">
          <Button variant="primary">+ New Case</Button>
        </Link>
      </Card.Header>
      <Card.Body>
        {error && <Alert variant="danger">{error}</Alert>}
        
        <InputGroup className="mb-3">
          <Form.Control
            placeholder="Search by case number, client name, invoice number or status..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Button variant="outline-secondary" onClick={() => setSearchTerm('')}>
            Clear
          </Button>
        </InputGroup>

        <div className="table-responsive">
          <Table hover striped>
            <thead>
              <tr>
                <th>Case #</th>
                <th>Client</th>
                <th>Invoice #</th>
                <th>Amount</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCases.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center">No cases found</td>
                </tr>
              ) : (
                filteredCases.map((caseItem) => (
                  <tr key={caseItem.id}>
                    <td>{caseItem.case_number}</td>
                    <td>{caseItem.client_name}</td>
                    <td>{caseItem.invoice_number}</td>
                    <td>${caseItem.amount?.toLocaleString()}</td>
                    <td>{caseItem.due_date ? format(new Date(caseItem.due_date), 'MMM dd, yyyy') : '-'}</td>
                    <td>{getStatusBadge(caseItem.status)}</td>
                    <td>{getPriorityBadge(caseItem.priority)}</td>
                    <td>{caseItem.created_at ? format(new Date(caseItem.created_at), 'MMM dd, yyyy') : '-'}</td>
                    <td>
                      <Link to={`/cases/${caseItem.id}`}>
                        <Button variant="outline-primary" size="sm">View</Button>
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </div>
      </Card.Body>
    </Card>
  );
};

export default CaseList;