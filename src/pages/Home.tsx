import { Col, Nav, Row } from 'react-bootstrap'
import storeItems from '../data/db.json'
import { NavLink } from 'react-router-dom'
import { FormatCurrency } from '../utilities/FormatCurrency'


function Home() {
  return (
    <>
  <section className=" text-center py-5">
    <div className="container">
      <h1 className="fw-bold">Discover Your Style</h1>
      <p className="lead">Modern furniture & decor for your perfect space</p>
      <a href="#products" className="btn btn-primary btn-lg mt-3">Explore</a>
    </div>
  </section>
  <h4>Most Popular</h4>
 <Row  id="products" md={2} xs={1} lg={3} className='g-3 py-2'>
    
    {
        storeItems.slice(0, 3).map(item=>(
           <Col key={item.id}>
          <div className="card shadow-sm">
           <div  style={{width:"100%",height:"300px"}}>
             <img 
              src={item.imgUrl}
             style={{width:"100%",height:"100%", objectFit:"cover"}}
              className="card-img-top" 
              alt="Product Image"/>

           </div>
          <div className="card-body">
            <h5 className="card-title">{item.name}</h5>
            
          

            <h6 className="text-success fw-bold">{FormatCurrency(item.price)}</h6>
           <p className="card-text text-muted mb-2">
              {item.description}
            </p>
            <a href="#" className="btn btn-primary w-100 mt-2">
              Add to Cart
            </a>
          </div>
        </div>
        </Col>
        ))
       }
  </Row>


  <section className="bg-primary text-white text-center py-5">
    <div className="container">
      <h2>Upgrade Your Space Today</h2>
      <p className="lead">Browse our collection and find what fits your style</p>
        <NavLink style={{width:"300px"} }className="btn btn-light btn-lg" to='/store' >Shop Now</NavLink>
    </div>
  </section>
    </>
  )
}
export default Home