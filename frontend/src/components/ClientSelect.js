import React, { useState } from 'react';
import { Form, Button, Modal } from 'react-bootstrap';
import { clientAPI } from '../services/api';

const ClientSelect = ({ clients, selectedClient, onSelectClient }) => {
  const [showModal, setShowModal] = useState(false);
  const [newClient, setNewClient] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  const [creating, setCreating] = useState(false);

  const handleCreateClient = async () => {
    try {
      setCreating(true);
      const response = await clientAPI.create(newClient);
      onSelectClient(response.data.id);
      setShowModal(false);
      setNewClient({ name: '', email: '', phone: '', address: '' });
    } catch (error) {
      console.error('Error creating client:', error);
      alert('Failed to create client. Please try again.');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div>
      <div className="d-flex gap-2 mb-2">
        <Form.Select
          value={selectedClient}
          onChange={(e) => onSelectClient(e.target.value)}
          required
        >
          <option value="">Select a client</option>
          {clients.map(client => (
            <option key={client.id} value={client.id}>
              {client.name} - {client.email}
            </option>
          ))}
        </Form.Select>
        <Button
          variant="outline-secondary"
          onClick={() => setShowModal(true)}
        >
          + New
        </Button>
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Create New Client</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Client Name *</Form.Label>
              <Form.Control
                type="text"
                value={newClient.name}
                onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={newClient.email}
                onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                type="tel"
                value={newClient.phone}
                onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                value={newClient.address}
                onChange={(e) => setNewClient({ ...newClient, address: e.target.value })}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleCreateClient}
            disabled={creating || !newClient.name.trim()}
          >
            {creating ? 'Creating...' : 'Create Client'}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ClientSelect;