import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';

function CreateProfile() {

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    return (
        <>

            <button className='btn btn-outline-info' onClick={handleShow}>Create Profile</button>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Create a Profile</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                
                    <FloatingLabel controlId="bio" label="Bio" className='mt-2'>
                        <Form.Control as="textarea" placeholder="Bio"style={{ height: '100px' }}/>
                    </FloatingLabel>
                    <FloatingLabel controlId="image" label="Profile Pic" className='mt-2'>
                        <Form.Control type="file" placeholder="image" />
                    </FloatingLabel>

                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={handleClose}>
                        Create
                    </Button>
                </Modal.Footer>
            </Modal>

        </>
    )
}

export default CreateProfile