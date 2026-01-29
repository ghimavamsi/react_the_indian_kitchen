import { NavLink, useLocation } from "react-router-dom";
import "./Breadcrumbs.css";

const Breadcrumbs = () => {
  const location = useLocation();
  const pathParts = location.pathname.split("/").filter((part) => part);
  if (pathParts.length === 0) return null;

  const breadcrumbs = pathParts.map((part, idx) => {
    const routeTo = "/" + pathParts.slice(0, idx + 1).join("/");
    const isLast = idx === pathParts.length - 1;
    const label = part.replace("-", " ");
    const formattedLabel = label.charAt(0).toUpperCase() + label.slice(1);

    return (
      <span key={idx}>
        {!isLast ? (
          <>
            <NavLink to={routeTo} className="breadcrumb-link">
              {formattedLabel}
            </NavLink>
            <span className="breadcrumb-separator"> / </span>
          </>
        ) : (
          <span className="breadcrumb-current">{formattedLabel}</span>
        )}
      </span>
    );
  });

  return (
    <div className="breadcrumb-container">
      <NavLink to="/" className="breadcrumb-link">Home</NavLink>
      {pathParts.length > 0 && <span className="breadcrumb-separator"> / </span>}
      {breadcrumbs}
    </div>
  );
};

export default Breadcrumbs;
