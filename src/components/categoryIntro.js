import React from "react";
import PropTypes from "prop-types";

const CategoryIntro = ({ heading, description }) => {
  if (!heading && !description) return null;

  return (
    <section className="mb-8">
      {heading && (
        <h1 className="mb-2 text-4xl text-center font-bold">{heading}</h1>
      )}
      {description && (
        <p className="max-w-3xl text-xl mx-auto">{description}</p>
      )}
    </section>
  );
};

CategoryIntro.propTypes = {
  heading: PropTypes.string,
  description: PropTypes.string,
};

export default CategoryIntro;
