import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';

function AddBlog() {


    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    return (
        <>

            <button className='btn btn-outline-info' onClick={handleShow}>Add Blog</button>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Create a blog</Modal.Title>
                </Modal.Header>
                <Modal.Body>

                    <FloatingLabel controlId="title" label="Title" className='mt-2'>
                        <Form.Control type="text" placeholder="title" />
                    </FloatingLabel>
                    <FloatingLabel controlId="caption" label="Caption" className='mt-2'>
                        <Form.Control as="textarea" placeholder="Caption"style={{ height: '100px' }}/>
                    </FloatingLabel>
                    <FloatingLabel controlId="image" label="Image" className='mt-2'>
                        <Form.Control type="file" placeholder="image" />
                    </FloatingLabel>

                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={handleClose}>
                        Add Blog
                    </Button>
                </Modal.Footer>
            </Modal>

        </>
    )
}

export default AddBlog