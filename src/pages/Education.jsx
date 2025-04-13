import React, { useEffect, useState, useContext } from 'react';
import { Container } from 'react-bootstrap';
import Fade from 'react-reveal';
import styled, { ThemeContext } from 'styled-components';
import PropTypes from 'prop-types';
import Header from '../components/ui/Header';
import endpoints from '../constants/endpoints';
import FallbackSpinner from '../components/ui/FallbackSpinner';
import '../css/education.css';

// Professional zig-zag timeline styling (matching Experience page)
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
  }
  
  /* Mobile timeline adjustment */
  @media (max-width: 768px) {
    &:before {
      left: 20px;
      transform: none;
    }
  }
`;

const TimelineItem = styled.div`
  position: relative;
  width: 100%;
  margin-bottom: 70px;
  display: flex;
  flex-direction: ${(props) => (props.position === 'left' ? 'row' : 'row-reverse')};
  
  &:last-child {
    margin-bottom: 0;
  }
  
  /* Mobile timeline adjustment */
  @media (max-width: 768px) {
    flex-direction: row !important;
  }
`;

const TimelineContent = styled.div`
  position: relative;
  width: 45%;
  padding: 20px; /* Padding inside the education card */
  background: ${({ theme }) => theme.cardBackground};
  border-radius: 8px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  border-left: 5px solid ${({ theme }) => theme.accentColor};
  text-align: left;
  
  /* Responsive width adjustment */
  @media (min-width: 1200px) {
    width: 40%;
  }
  
  @media (min-width: 992px) and (max-width: 1199px) {
    width: 42%;
  }
  
  @media (min-width: 768px) and (max-width: 991px) {
    width: 44%;
  }
  
  &:after {
    content: '';
    position: absolute;
    top: 20px;
    ${(props) => (props.position === 'left' ? 'right: -15px' : 'left: -15px')}; /* Controls the arrow position that points to/from the timeline */
    width: 0;
    height: 0;
    border-top: 15px solid transparent;
    border-bottom: 15px solid transparent;
    ${(props) => (props.position === 'left'
    ? `border-left: 15px solid ${props.theme.cardBackground};`
    : `border-right: 15px solid ${props.theme.cardBackground};`)}
  }
  
  /* Mobile timeline adjustment */
  @media (max-width: 768px) {
    width: calc(100% - 60px);
    margin-left: 40px;
    
    &:after {
      left: -15px !important;
      right: auto !important;
      border-right: 15px solid ${({ theme }) => theme.cardBackground};
      border-left: none !important;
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
  
  /* Mobile timeline adjustment */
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
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
  
  /* Mobile timeline adjustment */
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

const EducationTitle = styled.h3`
  font-weight: 700;
  font-size: 1.6rem;
  margin-bottom: 10px;
  color: ${({ theme }) => theme.color};
`;

const SchoolName = styled.h4`
  font-weight: 600;
  font-size: 1.3rem;
  margin-bottom: 15px;
  color: ${({ theme }) => theme.accentColor};
`;

const GradeContainer = styled.div`
  font-size: 1rem;
  color: ${({ theme }) => theme.textColor};
  line-height: 1.6;
  margin-top: 15px;
  font-weight: 500;
`;

const CoursesList = styled.div`
  margin-top: 1rem;
`;

const CoursesTitle = styled.h5`
  font-weight: 600;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.secondaryColor};
  font-size: 1.1rem;
`;

const CourseItem = styled.span`
  display: inline-block;
  margin: 0.3rem;
  padding: 0.5rem 1rem;
  background-color: ${({ theme }) => theme.cardFooterBackground};
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    background-color: ${({ theme }) => `${theme.accentColor}20`};
  }
`;

// EducationTimelineCard component (following the pattern from Experience page)
const EducationTimelineCard = ({ item, index }) => {
  const position = index % 2 === 0 ? 'left' : 'right';
  const theme = useContext(ThemeContext);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 767);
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

      {/* Only show date outside the card on desktop */}
      {!isMobile && (
        <TimelineDate position={position} theme={theme}>
          {item.title}
        </TimelineDate>
      )}

      <TimelineContent position={position} theme={theme}>
        {/* Show date inside the card on mobile */}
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
            {item.title}
          </div>
        )}

        <EducationTitle theme={theme}>{item.cardTitle}</EducationTitle>
        <SchoolName theme={theme}>{item.cardSubtitle}</SchoolName>

        {item.cardDetailedText && (
          <GradeContainer theme={theme}>
            {item.cardDetailedText}
          </GradeContainer>
        )}

        {item.courses && (
          <CoursesList>
            <CoursesTitle theme={theme}>Coursework:</CoursesTitle>
            <div>
              {item.courses.map((course) => (
                <CourseItem key={course} theme={theme}>
                  {course}
                </CourseItem>
              ))}
            </div>
          </CoursesList>
        )}
      </TimelineContent>
    </TimelineItem>
  );
};

EducationTimelineCard.propTypes = {
  item: PropTypes.shape({
    title: PropTypes.string.isRequired,
    cardTitle: PropTypes.string.isRequired,
    cardSubtitle: PropTypes.string.isRequired,
    cardDetailedText: PropTypes.string,
    courses: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
  index: PropTypes.number.isRequired,
};

function Education(props) {
  const { header } = props;
  const [data, setData] = useState(null);
  const theme = useContext(ThemeContext);

  useEffect(() => {
    fetch(endpoints.education, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((res) => setData(res.education))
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
                  <Fade key={item.title + item.cardTitle} bottom>
                    <EducationTimelineCard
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

Education.propTypes = {
  header: PropTypes.string.isRequired,
};

export default Education;
