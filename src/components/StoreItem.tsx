type StoreItemProps={
    id:number,
    name:string,
    price:number,
    description:string,
    imgUrl:string,
}



export function StoreItem({id, name, description, price,imgUrl}:StoreItemProps){
    return (
        <>
         <div className="card shadow-sm">
            <div  style={{width:"100%",height:"300px"}}>
              <img 
                src={imgUrl}
                style={{width:"100%",height:"100%",objectFit:"cover"}}
                className="card-img-top" 
                alt="Product Image"/>

            </div>
            <div className="card-body">
              <h5 className="card-title">{name}</h5>
              <h6 className="text-success fw-bold">$ {price}</h6>
              <p className="card-text text-muted mb-2">
                {description}
              </p>

              

              <a href="#" className="btn btn-primary w-100 mt-2">
                Add to Cart
              </a>
            </div>
          </div>
        </>
    )
}