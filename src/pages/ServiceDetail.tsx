import { useParams, NavLink } from "react-router-dom";
import { services } from "../data";
import "../components/Services.css";


const ServiceDetail = () => {
  const { slug } = useParams();
  const service = services.find((s) => (s.slug) === slug);

  if (!service)
    return (
      <div className="container text-center py-5">
        <h2>Service Not Found</h2>
        <NavLink to="/services" className="btn btn-success mt-3">
          Back to Services
        </NavLink>
      </div>
    );

  return (
    <section className="service-detail py-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6 text-center">
            <img src={service.img} alt={service.title} className="img-fluid rounded shadow" />
          </div>
          <div className="col-md-6 mt-4 mt-md-0">
            <h2 className="text-success fw-bold mb-3">{service.title}</h2>
            <p className="text-muted mb-4">{service.desc}</p>
            <NavLink to="/services" className="btn btn-outline-success">
              ← Back to Services
            </NavLink>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceDetail;
