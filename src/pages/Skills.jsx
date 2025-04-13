import React, { useEffect, useState, useContext } from 'react';
import ReactMarkdown from 'react-markdown';
import PropTypes from 'prop-types';
import Fade from 'react-reveal';
import { Container, Row, Col } from 'react-bootstrap';
import styled, { ThemeContext } from 'styled-components';
import Header from '../components/ui/Header';
import endpoints from '../constants/endpoints';
import FallbackSpinner from '../components/ui/FallbackSpinner';

const SkillsContainer = styled.div`
  padding: 3rem 0;
`;

const SkillsIntro = styled.div`
  margin-bottom: 3rem;
  font-size: 1.1rem;
  line-height: 1.8;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
  text-align: center;
`;

const SkillCategoryTitle = styled.h3`
  font-weight: 700;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
  position: relative;
  display: inline-block;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 40px;
    height: 3px;
    background: ${({ theme }) => theme.accentColor};
  }
`;

const SkillsRow = styled(Row)`
  margin-bottom: 2rem;
`;

const SkillItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 1.5rem;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const SkillIcon = styled.img`
  width: 70px;
  height: 70px;
  object-fit: contain;
  margin-bottom: 0.75rem;
  padding: 0.75rem;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.cardBackground};
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);
  }
`;

const SkillTitle = styled.p`
  font-weight: 500;
  margin-top: 0.5rem;
  font-size: 0.9rem;
`;

function Skills(props) {
  const { header } = props;
  const theme = useContext(ThemeContext);
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(endpoints.skills, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => err);
  }, []);

  return (
    <>
      <Header title={header} />
      {data ? (
        <Fade>
          <div className="section-content-container">
            <Container>
              <SkillsContainer>
                <SkillsIntro>
                  <ReactMarkdown>{data.intro}</ReactMarkdown>
                </SkillsIntro>

                {data.skills?.map((category) => (
                  <div key={category.title}>
                    <SkillCategoryTitle theme={theme}>{category.title}</SkillCategoryTitle>
                    <SkillsRow>
                      {category.items.map((skill) => (
                        <Col xs={4} sm={3} md={2} key={skill.title}>
                          <SkillItem>
                            <SkillIcon
                              src={skill.icon}
                              alt={skill.title}
                              theme={theme}
                            />
                            <SkillTitle>{skill.title}</SkillTitle>
                          </SkillItem>
                        </Col>
                      ))}
                    </SkillsRow>
                  </div>
                ))}
              </SkillsContainer>
            </Container>
          </div>
        </Fade>
      ) : <FallbackSpinner />}
    </>
  );
}

Skills.propTypes = {
  header: PropTypes.string.isRequired,
};

export default Skills;
