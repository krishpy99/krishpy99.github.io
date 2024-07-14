import React, { useState, useEffect, useContext } from 'react';
import { Container, Col, Row, Button } from 'react-bootstrap';
import ReactMarkdown from 'react-markdown';
import { ThemeContext } from 'styled-components';
import PropTypes from 'prop-types';
import Fade from 'react-reveal';
import Header from './Header';
import endpoints from '../constants/endpoints';
import FallbackSpinner from './FallbackSpinner';

const styles = {
  introTextContainer: {
    flexDirection: 'column',
    whiteSpace: 'pre-wrap',
    textAlign: 'justify',
    fontSize: '1rem', // Reduced font size for better readability on smaller screens
  },
  introImageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    display: 'flex',
  },
  profileImage: {
    maxWidth: '100%', // Ensure the image doesn't exceed the container width
    height: 'auto', // Maintain aspect ratio
  },
  rowContainer: {
    margin: 10,
  },
  links: {
    marginTop: 10,
    marginLeft: 20,
  },
};

function About(props) {
  const theme = useContext(ThemeContext);
  const { header } = props;
  const [data, setData] = useState(null);

  const parseIntro = (text) => (
    <ReactMarkdown children={text} />
  );

  useEffect(() => {
    fetch(endpoints.about, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => err);
  }, []);

  return (
    <>
      <Header title={header} />
      <div className="section-content-container">
        <Container>
          {data ? (
            <Fade>
              <Row style={styles.rowContainer}>
                <Col xs={12} md={6} style={styles.introTextContainer}>
                  {parseIntro(data.about)}
                  <h6>Links to coding profiles: </h6>
                  <Button
                    style={styles.links}
                    variant={theme.bsPrimaryVariant}
                    onClick={() => window.open('https://www.codechef.com/users/kennyackerman', '_blank')}
                  >
                    Codechef
                  </Button>
                  <Button
                    style={styles.links}
                    variant={theme.bsPrimaryVariant}
                    onClick={() => window.open('https://www.leetcode.com/yk_2310', '_blank')}
                  >
                    Leetcode
                  </Button>
                  <Button
                    style={styles.links}
                    variant={theme.bsPrimaryVariant}
                    onClick={() => window.open('https://www.hackerrank.com/yk_2310', '_blank')}
                  >
                    Hackerrank
                  </Button>
                  <Button
                    style={styles.links}
                    variant={theme.bsPrimaryVariant}
                    onClick={() => window.open('https://codeforces.com/profile/theLastAckerman', '_blank')}
                  >
                    Codeforces
                  </Button>
                </Col>
                <Col xs={12} md={6} style={styles.introImageContainer}>
                  <img src={data?.imageSource} alt="profile" style={styles.profileImage} />
                </Col>
              </Row>
            </Fade>
          ) : (
            <FallbackSpinner />
          )}
        </Container>
      </div>
    </>
  );
}

About.propTypes = {
  header: PropTypes.string.isRequired,
};

export default About;
