/* eslint-disable react/prop-types */
import styled, { ThemeContext } from 'styled-components';

import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Button } from 'react-bootstrap';
import PropTypes from 'prop-types';
import Fade from 'react-reveal/Fade';
import Header from '../components/ui/Header';
import endpoints from '../constants/endpoints';
import ProjectCard from '../components/projects/ProjectCard';
import FallbackSpinner from '../components/ui/FallbackSpinner';

const ProjectsContainer = styled.div`
  padding: 2rem 0;
`;

const ProjectsIntro = styled.div`
  margin-bottom: 3rem;
  font-size: 1.1rem;
  line-height: 1.8;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
  text-align: center;
  
  @media (max-width: 576px) {
    font-size: 1rem;
    margin-bottom: 2rem;
    padding: 0 1rem;
  }
`;

const FilterButton = styled(Button)`
  margin: 0.3rem;
  padding: 0.5rem 1rem;
  font-weight: 500;
  border-radius: 6px;
  transition: all 0.2s ease;
  
  @media (max-width: 576px) {
    margin: 0.25rem;
    padding: 0.4rem 0.8rem;
    font-size: 0.85rem;
  }
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
`;

const FilterContainer = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 2rem;
  
  @media (max-width: 576px) {
    margin-bottom: 1.5rem;
  }
`;

const ShowMoreButton = styled(Button)`
  margin: 2rem auto 1rem;
  padding: 0.5rem 1.5rem;
  font-weight: 500;
  border-radius: 6px;
  transition: all 0.2s ease;
  display: block;
  
  @media (max-width: 576px) {
    margin: 1.5rem auto 0.5rem;
    padding: 0.4rem 1.2rem;
    font-size: 0.9rem;
  }
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
`;

function Projects(props) {
  const theme = useContext(ThemeContext);
  const { header } = props;
  const [data, setData] = useState(null);
  const [showMore, setShowMore] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);

  useEffect(() => {
    fetch(endpoints.projects, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => err);
  }, []);

  const toggleTag = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const filteredProjects = data?.projects.filter((project) => {
    if (selectedTags.length === 0) {
      return true;
    }
    return project.tags?.some((tag) => selectedTags.includes(tag));
  });

  const uniqueTags = data?.projects
    .flatMap((project) => project.tags)
    .filter((tag, index, self) => self.indexOf(tag) === index && tag);

  const numberOfItems = showMore && filteredProjects ? filteredProjects.length : 6;

  return (
    <>
      <Header title={header} />
      {data ? (
        <div className="section-content-container">
          <Container>
            <ProjectsContainer>
              <ProjectsIntro>
                {data.intro}
              </ProjectsIntro>

              {uniqueTags && uniqueTags.length > 0 && (
                <FilterContainer>
                  {uniqueTags.map((tag) => (
                    <FilterButton
                      key={tag}
                      variant={selectedTags.includes(tag) ? theme.bsSecondaryVariant : `outline-${theme.bsSecondaryVariant}`}
                      onClick={() => toggleTag(tag)}
                    >
                      {tag}
                    </FilterButton>
                  ))}
                  {selectedTags.length > 0 && (
                    <FilterButton
                      variant="outline-danger"
                      onClick={() => setSelectedTags([])}
                    >
                      Clear Filters
                    </FilterButton>
                  )}
                </FilterContainer>
              )}

              <Row xs={1} sm={1} md={2} lg={3} className="g-4">
                {filteredProjects?.slice(0, numberOfItems).map((project) => (
                  <Fade key={project.title} bottom duration={1000} distance="30px">
                    <ProjectCard project={project} />
                  </Fade>
                ))}
              </Row>

              {!showMore && filteredProjects?.length > 6 && (
                <ShowMoreButton
                  variant={theme.bsSecondaryVariant}
                  onClick={() => setShowMore(true)}
                >
                  Show More
                </ShowMoreButton>
              )}
            </ProjectsContainer>
          </Container>
        </div>
      ) : <FallbackSpinner />}
    </>
  );
}

Projects.propTypes = {
  header: PropTypes.string.isRequired,
};

export default Projects;
