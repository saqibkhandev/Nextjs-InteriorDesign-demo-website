export default function Carousel() {
  return (
    <section className="carousel-container overflow-hidden">
      <div className="carousel-track d-flex align-items-center">
        
        {/*SLIDES*/}
        <img
          src="https://cdn.home-designing.com/wp-content/uploads/2018/01/Sophisticated-home-decor-1024x768.jpg"
          alt="Modern living room interior"
          className="carousel-image"
        />
        <img
          src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?cs=srgb&dl=pexels-fotoaibe-1571460.jpg&fm=jpg"
          alt="Minimalist home design"
          className="carousel-image"
        />
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUEouSG4VdQebVN5FczAaj0bEXsDPpdXvLPQ&s"
          alt="Elegant small home interior"
          className="carousel-image"
        />
        <img
          src="https://media.istockphoto.com/id/1990444472/photo/scandinavian-style-cozy-living-room-interior.jpg?s=612x612&w=0&k=20&c=qgzrs_4vKDrOVo6gVc0EVb9-PziE-REbV9DcM5ZAfig="
          alt="Scandinavian cozy living room"
          className="carousel-image"
        />

        {/*DUPLICATES (for infinite loop effect)*/}
        <img
          src="https://cdn.home-designing.com/wp-content/uploads/2018/01/Sophisticated-home-decor-1024x768.jpg"
          alt="Modern living room interior duplicate"
          className="carousel-image"
        />
        <img
          src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?cs=srgb&dl=pexels-fotoaibe-1571460.jpg&fm=jpg"
          alt="Minimalist home design duplicate"
          className="carousel-image"
        />
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUEouSG4VdQebVN5FczAaj0bEXsDPpdXvLPQ&s"
          alt="Elegant small home interior duplicate"
          className="carousel-image"
        />
        <img
          src="https://media.istockphoto.com/id/1990444472/photo/scandinavian-style-cozy-living-room-interior.jpg?s=612x612&w=0&k=20&c=qgzrs_4vKDrOVo6gVc0EVb9-PziE-REbV9DcM5ZAfig="
          alt="Scandinavian cozy living room duplicate"
          className="carousel-image"
        />
      </div>
    </section>
  );
}
