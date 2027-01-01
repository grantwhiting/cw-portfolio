import React from "react";
import { PropTypes } from "prop-types";
import Layout from "../components/layout";
import { motion } from "framer-motion";

const AboutPage = ({ pageContext }) => {
  const { content } = pageContext;

  return (
    <Layout>
      <div className="flex flex-col lg:flex-row">
        <motion.div
          dangerouslySetInnerHTML={{ __html: content }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="wp-content flex-1 lg:mr-6"
        ></motion.div>
      </div>
    </Layout>
  );
};

AboutPage.propTypes = {
  pageContext: PropTypes.shape({
    content: PropTypes.string,
  }),
};

export default AboutPage;
