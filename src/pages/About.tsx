function About() {
  return (
    <>

  <section className="bg-dark text-white text-center py-5">
    <div className="container">
      <h1 className="fw-bold">About Us</h1>
      <p className="lead">Where style meets simplicity</p>
    </div>
  </section>


  <section className="py-5">
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-lg-8">

          <p className="fs-5 text-muted">
            We believe shopping should be more than just a transaction. It should be an experience that inspires you,
            helps you express your personality, and makes your everyday life better.
          </p>

          <p>
            That’s why we carefully curate a collection of products that blend quality, functionality, and modern design.
            From cozy home essentials to elegant decor pieces, every item is selected with attention to detail and durability.
          </p>

          <p>
            We partner with trusted suppliers and creators to ensure that what you receive is not only beautiful,
            but built to last.
          </p>

          <p>
            Our mission is simple: to make great design accessible to everyone. Whether you're refreshing your space,
            searching for the perfect gift, or just exploring new ideas, we’re here to help you find something you’ll love.
          </p>

        </div>
      </div>
    </div>
  </section>


  <section className="py-5 bg-white">
    <div className="container">
      <div className="row text-center">

        <div className="col-md-4 mb-4">
          <div className="p-4 shadow-sm rounded">
            <h5 className="fw-bold">Quality Products</h5>
            <p className="text-muted">Carefully selected items designed to last and impress.</p>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="p-4 shadow-sm rounded">
            <h5 className="fw-bold">Fast Delivery</h5>
            <p className="text-muted">Quick and reliable shipping straight to your door.</p>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="p-4 shadow-sm rounded">
            <h5 className="fw-bold">Customer Support</h5>
            <p className="text-muted">Friendly support whenever you need assistance.</p>
          </div>
        </div>

      </div>
    </div>
  </section>
    </>
  )
}
export default About