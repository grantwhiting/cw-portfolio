import React from "react";
import Layout from "../components/layout";
import ImageGrid from "../components/imageGrid";
import CategoryIntro from "../components/categoryIntro";
import PropTypes from "prop-types";
import { useLocation } from "@reach/router";

const FilteredProjectsPage = ({ pageContext }) => {
  const location = useLocation();
  const { projects, categoryHeading, categoryDescription } = pageContext;

  return (
    <Layout location={location}>
      <CategoryIntro
        heading={categoryHeading}
        description={categoryDescription}
      />
      <ImageGrid projects={projects}></ImageGrid>
    </Layout>
  );
};

FilteredProjectsPage.propTypes = {
  pageContext: PropTypes.shape({
    name: PropTypes.string,
    id: PropTypes.string,
    slug: PropTypes.string,
    categoryHeading: PropTypes.string,
    categoryDescription: PropTypes.string,
    projects: PropTypes.shape({
      nodes: PropTypes.arrayOf(
        PropTypes.shape({
          id: PropTypes.string,
          title: PropTypes.string,
          uri: PropTypes.string,
          content: PropTypes.string,
          featuredImage: PropTypes.shape({
            node: PropTypes.shape({
              guide: PropTypes.string,
            }),
          }),
          galleryImages: PropTypes.arrayOf(
            PropTypes.shape({
              nodes: PropTypes.arrayOf(
                PropTypes.shape({
                  name: PropTypes.string,
                })
              ),
            })
          ),
          categories: PropTypes.shape({
            nodes: PropTypes.arrayOf(
              PropTypes.shape({
                name: PropTypes.string,
              })
            ),
          }),
        })
      ),
    }),
  }).isRequired,
};

export default FilteredProjectsPage;
