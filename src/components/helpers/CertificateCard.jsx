import React, { useContext } from 'react';
import {
  Button, Card, Col,
} from 'react-bootstrap';
import PropTypes from 'prop-types';
import { ThemeContext } from 'styled-components';
import ReactMarkdown from 'react-markdown';

const styles = {
  badgeStyle: {
    paddingLeft: 10,
    paddingRight: 10,
    paddingTop: 5,
    paddingBottom: 5,
    margin: 5,
  },
  cardStyle: {
    borderRadius: 10,
  },
  cardTitleStyle: {
    fontSize: 20,
    fontWeight: 700,
  },
  cardTextStyle: {
    fontSize: 19,
  },
  linkStyle: {
    textDecoration: 'none',
    padding: 10,
  },
  buttonStyle: {
    margin: 5,
  },
};

const CertificateCard = (props) => {
  const theme = useContext(ThemeContext);
  const parseBodyText = (text) => <ReactMarkdown children={text} />;

  const { cert } = props;

  return (
    <Col>
      <Card
        style={{
          ...styles.cardStyle,
          backgroundColor: theme.cardBackground,
          borderColor: theme.cardBorderColor,
        }}
        text={theme.bsSecondaryVariant}
      >
        <Card.Img variant="top" src={cert?.image} />
        <Card.Body>
          <Card.Title style={styles.cardTitleStyle}>{cert.title}</Card.Title>
          <Card.Text style={styles.cardTextStyle}>
            {parseBodyText(cert.university)}
          </Card.Text>
        </Card.Body>

        <Card.Body>
          {cert?.links?.map((link) => (
            <Button
              key={link.href}
              style={styles.buttonStyle}
              variant={'outline-' + theme.bsSecondaryVariant}
              onClick={() => window.open(link.href, '_blank')}
            >
              {link.text}
            </Button>
          ))}
        </Card.Body>
      </Card>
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
