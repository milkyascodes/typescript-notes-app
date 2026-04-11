import { Col, Row } from 'react-bootstrap'
import storeItems from '../data/db.json'

function Store() {
  return (
   <>
    <h1>Store</h1>
    <Row md={2} xs={1} lg={3} className='g-3'>
      
       {
        storeItems.map(item=>(
           <Col key={item.id}>
          <div className="card shadow-sm">
           <div  style={{width:"100%",height:"300px"}}>
             <img 
              src={item.imgUrl}
             style={{width:"100%",height:"100%"}}
              className="card-img-top" 
              alt="Product Image"/>

           </div>
          <div className="card-body">
            <h5 className="card-title">{item.name}</h5>
            
            <p className="card-text text-muted mb-2">
              {item.description}
            </p>

            <h6 className="text-success fw-bold">$ {item.price}</h6>

            <a href="#" className="btn btn-primary w-100 mt-2">
              Add to Cart
            </a>
          </div>
        </div>
        </Col>
        ))
       }
  
     
    </Row>
   </>
  )
}
export default Store