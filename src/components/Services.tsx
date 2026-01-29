import { NavLink } from "react-router";
import { services } from "../data";
import "./Services.css";

interface ServiceCard {
  id: number;
  img: string;
  title: string;
  desc: string;
  slug:string;
}

const Card: React.FC<ServiceCard> = ({slug, img, title, desc, }) => {
  return (
    <div className="col-md-4 col-sm-6 mb-4 d-flex justify-content-center" >
      <div className="service-card">
        <img src={img} alt={title} className="service-img" />
        <div className="service-body">
          <h5>{title}</h5>
          <p>{desc}</p>
          <NavLink to={`/services/${slug}`} className="btn-learn">
            Explore
          </NavLink>
        </div>
      </div>
    </div>
  );
};

const Services: React.FC = () => {
  console.log(services);
  return (
    <section className="services-section" id="services">
      <div className="container">
        <h2>Our Services</h2>
        <p className="section-subtext text-center">
          We serve authentic South Indian cuisine, handcrafted to bring the rich
          flavors and aromas of tradition to your table.
        </p>
        <div className="row justify-content-center mt-4 flex-nowrap">
          {services.map((item) => (
            <Card key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
