
export default function Status() {

  const links=[{title: "Users", counter: 150}]



  return (
    <section className="py-4">
    <div className="container">
    <div className="Row">

    <div className="col-12 col-md-3">

    <div className="cardStatus"></div>
    <div className="icon"><i className="fa-solid fa-users"></i> </div>
    </div>
<div className="d-flex row">
    <div className="d-flex flex-row col-12 col-md-3">
         <span className="counter">150</span>
         <span className="title">Users</span>
 
    </div>
    <div className="col-12 col-md-3">test</div>
    <div className="col-12 col-md-3">test</div>
    <div className="col-12 col-md-3">test</div>
    
</div>

    </div>
    </div>


    </section>
  )
}
