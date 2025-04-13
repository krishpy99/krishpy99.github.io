import React, { useEffect, useState, useContext } from 'react';
import { Container } from 'react-bootstrap';
import Fade from 'react-reveal';
import styled, { ThemeContext } from 'styled-components';
import PropTypes from 'prop-types';
import Header from '../components/ui/Header';
import endpoints from '../constants/endpoints';
import FallbackSpinner from '../components/ui/FallbackSpinner';
import '../css/experience.css';

// Professional zig-zag timeline styling
const TimelineContainer = styled.div`
  padding: 2rem 0;
  position: relative;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
`;

const TimelineTrack = styled.div`
  position: relative;
  width: 100%;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;
    width: 4px;
    background: ${({ theme }) => theme.accentColor};
    transform: translateX(-50%);
    z-index: 0;
    
    @media (max-width: 768px) {
      left: 20px;
    }
  }
`;

const TimelineItem = styled.div`
  position: relative;
  width: 100%;
  margin-bottom: 70px;
  display: flex;
  flex-direction: ${(props) => (props.position === 'left' ? 'row' : 'row-reverse')};
  
  @media (max-width: 768px) {
    flex-direction: row;
  }
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const TimelineContent = styled.div`
  position: relative;
  width: 45%;
  padding: 25px;
  background: ${({ theme }) => theme.cardBackground};
  border-radius: 6px;
  box-shadow: 0 3px 15px rgba(0, 0, 0, 0.1);
  border-left: 5px solid ${({ theme }) => theme.accentColor};
  text-align: left;
  
  @media (max-width: 768px) {
    width: calc(100% - 60px);
    margin-left: 40px;
  }

  &:after {
    content: '';
    position: absolute;
    top: 20px;
    ${(props) => (props.position === 'left' ? 'right: -15px' : 'left: -15px')};
    width: 0;
    height: 0;
    border-top: 15px solid transparent;
    border-bottom: 15px solid transparent;
    ${(props) => (props.position === 'left'
    ? `border-left: 15px solid ${props.theme.cardBackground};`
    : `border-right: 15px solid ${props.theme.cardBackground};`)}
    
    @media (max-width: 768px) {
      left: -15px;
      border-right: 15px solid ${(props) => props.theme.cardBackground};
      border-left: none;
    }
  }
`;

const TimelinePoint = styled.div`
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: 25px;
  height: 25px;
  border-radius: 50%;
  background: ${({ theme }) => theme.cardBackground};
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 0 4px ${({ theme }) => theme.accentColor}, inset 0 2px 0 rgba(0, 0, 0, 0.08), 0 3px 0 4px rgba(0, 0, 0, 0.05);
  z-index: 1;
  
  @media (max-width: 768px) {
    left: 20px;
  }
`;

const TimelineDate = styled.div`
  position: absolute;
  top: 20px;
  ${(props) => (props.position === 'left' ? 'left: 52%' : 'right: 52%')};
  background: ${({ theme }) => theme.accentColor};
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
  z-index: 1;
  
  @media (max-width: 768px) {
    left: auto;
    right: auto;
    top: -30px;
    position: relative;
    display: inline-block;
    margin-bottom: 10px;
    margin-left: 60px;
  }
`;

const CompanyName = styled.h3`
  font-weight: 700;
  font-size: 1.5rem;
  margin-bottom: 5px;
  color: ${({ theme }) => theme.color};
`;

const JobTitle = styled.h4`
  font-weight: 600;
  font-size: 1.2rem;
  margin-bottom: 15px;
  color: ${({ theme }) => theme.accentColor};
`;

const JobDescription = styled.div`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.textColor};
  line-height: 1.6;
  
  p {
    margin-bottom: 10px;
  }
`;

// ExperienceTimelineCard component
const ExperienceTimelineCard = ({ item, index }) => {
  const position = index % 2 === 0 ? 'left' : 'right';
  const theme = useContext(ThemeContext);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    // Initial check
    checkIfMobile();

    // Add resize listener
    window.addEventListener('resize', checkIfMobile);

    // Cleanup
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  return (
    <TimelineItem position={position}>
      <TimelinePoint theme={theme} />

      {/* On mobile, the date will appear inside the content container */}
      {!isMobile && (
        <TimelineDate position={position} theme={theme}>
          {item.dateText}
        </TimelineDate>
      )}

      <TimelineContent position={position} theme={theme}>
        {isMobile && (
          <div style={{
            background: theme.accentColor,
            color: 'white',
            padding: '6px 12px',
            borderRadius: '20px',
            display: 'inline-block',
            fontSize: '0.9rem',
            fontWeight: '600',
            marginBottom: '15px',
          }}
          >
            {item.dateText}
          </div>
        )}
        <CompanyName theme={theme}>{item.title}</CompanyName>
        <JobTitle theme={theme}>
          {item.subtitle}
          {item.workType ? ` (${item.workType})` : ''}
        </JobTitle>
        <JobDescription theme={theme}>
          {item.workDescription.map((desc) => (
            <p key={`${item.title}-${item.dateText}-${desc.substring(0, 15)}`}>{desc}</p>
          ))}
        </JobDescription>
      </TimelineContent>
    </TimelineItem>
  );
};

ExperienceTimelineCard.propTypes = {
  item: PropTypes.shape({
    title: PropTypes.string.isRequired,
    subtitle: PropTypes.string.isRequired,
    dateText: PropTypes.string.isRequired,
    workType: PropTypes.string,
    workDescription: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
};

function Experience(props) {
  const { header } = props;
  const [data, setData] = useState(null);
  const theme = useContext(ThemeContext);

  useEffect(() => {
    fetch(endpoints.experiences, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((res) => setData(res.experiences))
      .catch((err) => err);
  }, []);

  return (
    <>
      <Header title={header} />

      {data ? (
        <div className="section-content-container">
          <Container>
            <TimelineContainer>
              <TimelineTrack theme={theme}>
                {data.map((item, index) => (
                  <Fade key={item.title + item.dateText} bottom>
                    <ExperienceTimelineCard
                      item={item}
                      index={index}
                    />
                  </Fade>
                ))}
              </TimelineTrack>
            </TimelineContainer>
          </Container>
        </div>
      ) : <FallbackSpinner />}
    </>
  );
}

Experience.propTypes = {
  header: PropTypes.string.isRequired,
};

export default Experience;
