import React, { useContext } from 'react';
import { Button, Card, Badge, Col } from 'react-bootstrap';
import PropTypes from 'prop-types';
import ReactMarkdown from 'react-markdown';

/* eslint-disable import/no-duplicates */
import styled from 'styled-components';
import { ThemeContext } from 'styled-components';

const StyledCard = styled(Card)`
  height: 100%;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.cardBorderColor};
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
  }
`;

const CardImage = styled(Card.Img)`
  height: 200px;
  object-fit: cover;
`;

const CardTitle = styled(Card.Title)`
  font-size: 1.4rem;
  font-weight: 700;
  margin-bottom: 0.8rem;
`;

const CardBody = styled(Card.Body)`
  padding: 1.5rem;
`;

const CardFooter = styled(Card.Footer)`
  background-color: ${({ theme }) => theme.cardFooterBackground};
  padding: 1rem 1.5rem;
  border-top: 1px solid ${({ theme }) => theme.cardBorderColor};
`;

const CardText = styled(Card.Text)`
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 1.2rem;
`;

const ProjectBadge = styled(Badge)`
  margin: 0.25rem;
  padding: 0.5rem 0.8rem;
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: 20px;
`;

const ProjectButton = styled(Button)`
  margin: 0.5rem 0.5rem 0.5rem 0;
  padding: 0.5rem 1rem;
  font-weight: 500;
  border-radius: 6px;
  transition: all 0.2s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
`;

const ProjectCard = (props) => {
  const theme = useContext(ThemeContext);
  const { project } = props;

  return (
    <Col>
      <StyledCard theme={theme} text={theme.bsSecondaryVariant}>
        {project.image && <CardImage variant="top" src={project.image} />}

        <CardBody theme={theme}>
          <CardTitle>{project.title}</CardTitle>
          <CardText>
            <ReactMarkdown>{project.bodyText}</ReactMarkdown>
          </CardText>

          {project?.links?.map((link) => (
            <ProjectButton
              key={link.href}
              variant={`outline-${theme.bsSecondaryVariant}`}
              onClick={() => window.open(link.href, '_blank')}
            >
              {link.text}
            </ProjectButton>
          ))}
        </CardBody>

        {project.tags && (
          <CardFooter theme={theme}>
            {project.tags.map((tag) => (
              <ProjectBadge
                key={tag}
                pill
                bg={theme.bsSecondaryVariant}
                text={theme.bsPrimaryVariant}
              >
                {tag}
              </ProjectBadge>
            ))}
          </CardFooter>
        )}
      </StyledCard>
    </Col>
  );
};

ProjectCard.propTypes = {
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    bodyText: PropTypes.string.isRequired,
    image: PropTypes.string,
    links: PropTypes.arrayOf(PropTypes.shape({
      text: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    })),
    tags: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
};

export default ProjectCard;
