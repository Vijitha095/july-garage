import { Link } from "react-router-dom"

function Home() {
  return (
    <div className='d-flex justify-content-around align-items-center' style={{height:'400px'}}>
        <Link to={'/read'} className='p-4 border shadow' style={{textDecoration:'none'}}>
            <h4><i className="fa-brands fa-readme fa-beat fa-2xl" style={{color: "#63E6BE"}}></i>Reader</h4>
        </Link>
        <Link to={'/write'} className='p-4 border shadow' style={{textDecoration:'none'}}>
            <h4><i className="fa-solid fa-file-pen fa-beat fa-2xl" style={{color: "#63E6BE"}}></i>Writer</h4>
        </Link>
    </div>
  )
}

export default Home