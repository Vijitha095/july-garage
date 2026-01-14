import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import CreateProfile from './CreateProfile';
import AddBlog from './AddBlog';

function WriterHome() {
  return (
    <>
        <Navbar className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="#home">
            <i class="fa-solid fa-file-pen fa-xl"></i>
            Writer Home
          </Navbar.Brand>
          <CreateProfile/>
          <AddBlog/>
        </Container>
      </Navbar> 

        <div>
            <h5>No blogs yet</h5>
        </div>

    </>
  )
}

export default WriterHome