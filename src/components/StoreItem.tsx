import { Button } from "react-bootstrap";
import { FormatCurrency } from "../utilities/FormatCurrency"

type StoreItemProps={
    id:number,
    name:string,
    price:number,
    description:string,
    imgUrl:string,
}

export function StoreItem({id, name, description, price,imgUrl}:StoreItemProps)
{

  const quantity = 0;
    return (
        <>
         <div className="card h-100 shadow-sm">
            <div  style={{width:"100%",height:"300px"}}>
              <img 
                src={imgUrl}
                style={{width:"100%",height:"100%",objectFit:"cover"}}
                className="card-img-top" 
                alt="Product Image"/>

            </div>
            <div className="card-body">
              <h5 className="card-title">{name}</h5>
              <h6 className="text-success fw-bold">{FormatCurrency(price)}</h6>
              <p className="card-text text-muted mb-2">
                {description}
              </p>

              <div className="mt-auto">
                {
                  quantity=== 0?(
                   <Button  className="btn btn-primary w-100 mt-2">
                Add to Cart
              </Button>
                  ):
                  <div className="d-flex align-items-center flex-column" style={{gap:".5rem"}}>
                      <div className="d-flex align-items-center justify-content-center " style={{gap:".5rem"}}>
                        <Button>-</Button>
                        <div>
                            <span className="fs-3">{quantity}</span> in cart
                        </div>
                        <Button>+</Button>
                      </div>
                      <Button className="btn-danger">Remove</Button>

                  </div>
                }
              </div>

              
            </div>
          </div>
        </>
    )
}