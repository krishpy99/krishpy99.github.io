import React, { useContext } from 'react';
import { Button, Card, Col } from 'react-bootstrap';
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
  height: 160px;
  object-fit: cover;
`;

const CardTitle = styled(Card.Title)`
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

const CardBody = styled(Card.Body)`
  padding: 1.5rem;
`;

const University = styled.p`
  font-size: 1rem;
  font-weight: 500;
  color: ${({ theme }) => theme.secondaryColor};
  margin-bottom: 1.2rem;
`;

const CertButton = styled(Button)`
  padding: 0.5rem 1rem;
  font-weight: 500;
  border-radius: 6px;
  transition: all 0.2s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
`;

const CertificateCard = (props) => {
  const theme = useContext(ThemeContext);
  const { cert } = props;

  return (
    <Col>
      <StyledCard theme={theme} text={theme.bsSecondaryVariant}>
        {cert.image && <CardImage variant="top" src={cert.image} />}

        <CardBody theme={theme}>
          <CardTitle>{cert.title}</CardTitle>
          <University theme={theme}>
            <ReactMarkdown>{cert.university}</ReactMarkdown>
          </University>

          {cert?.links?.map((link) => (
            <CertButton
              key={link.href}
              variant={`outline-${theme.bsSecondaryVariant}`}
              onClick={() => window.open(link.href, '_blank')}
            >
              {link.text}
            </CertButton>
          ))}
        </CardBody>
      </StyledCard>
    </Col>
  );
};

CertificateCard.propTypes = {
  cert: PropTypes.shape({
    title: PropTypes.string.isRequired,
    university: PropTypes.string.isRequired,
    image: PropTypes.string,
    links: PropTypes.arrayOf(PropTypes.shape({
      text: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    })),
  }).isRequired,
};

export default CertificateCard;
