/* eslint-disable react/prop-types */
import styled, { ThemeContext } from 'styled-components';

import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Button } from 'react-bootstrap';
import PropTypes from 'prop-types';
import Fade from 'react-reveal/Fade';
import Header from '../components/ui/Header';
import endpoints from '../constants/endpoints';
import CertificateCard from '../components/certificates/CertificateCard';
import FallbackSpinner from '../components/ui/FallbackSpinner';

const CertificatesContainer = styled.div`
  padding: 2rem 0;
`;

const ShowMoreButton = styled(Button)`
  margin: 2rem auto 1rem;
  padding: 0.5rem 1.5rem;
  font-weight: 500;
  border-radius: 6px;
  transition: all 0.2s ease;
  display: block;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
`;

const Certificates = (props) => {
  const theme = useContext(ThemeContext);
  const { header } = props;
  const [data, setData] = useState(null);
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    fetch(endpoints.certificates, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => err);
  }, []);

  const numberOfItems = showMore && data ? data.certificates.length : 3;

  return (
    <>
      <Header title={header} />
      {data ? (
        <div className="section-content-container">
          <Container>
            <CertificatesContainer>
              <Row xs={1} sm={2} md={3} className="g-4">
                {data.certificates?.slice(0, numberOfItems).map((cert) => (
                  <Fade key={cert.title} bottom distance="30px">
                    <CertificateCard cert={cert} />
                  </Fade>
                ))}
              </Row>

              {!showMore && data.certificates.length > 3 && (
                <ShowMoreButton
                  variant={theme.bsSecondaryVariant}
                  onClick={() => setShowMore(true)}
                >
                  Show More
                </ShowMoreButton>
              )}
            </CertificatesContainer>
          </Container>
        </div>
      ) : <FallbackSpinner />}
    </>
  );
};

Certificates.propTypes = {
  header: PropTypes.string.isRequired,
};

export default Certificates;
