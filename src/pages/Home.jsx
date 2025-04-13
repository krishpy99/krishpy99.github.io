import React, { useState, useEffect, useContext } from 'react';
import { Button } from 'react-bootstrap';
import Typewriter from 'typewriter-effect';
import ReactMarkdown from 'react-markdown';
import styled, { ThemeContext } from 'styled-components';
import Fade from 'react-reveal';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import endpoints from '../constants/endpoints';
import Social from '../components/ui/Social';
import FallbackSpinner from '../components/ui/FallbackSpinner';

// Modern styled components for the new design
const HomeContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 5rem auto;
  padding: 0 2rem;
  position: relative;
  overflow: hidden;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  max-width: 1200px;
  width: 100%;
  
  @media (max-width: 992px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const InfoSection = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const VisualSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
`;

const Name = styled.h1`
  font-size: 3.2rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
  background: linear-gradient(90deg, ${({ theme }) => theme.color} 0%, ${({ theme }) => theme.accentColor} 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const RoleContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
  font-weight: 500;
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.secondaryColor};
  
  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const AboutText = styled.div`
  font-size: 1rem;
  line-height: 1.7;
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.textColor};
  text-align: left;
`;

const ProfileImage = styled.img`
  width: 100%;
  max-width: 400px;
  height: auto;
  border-radius: 12px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  transition: transform 0.4s ease, box-shadow 0.4s ease;
  z-index: 1;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
  }
`;

const ImageBackground = styled.div`
  position: absolute;
  width: 350px;
  height: 350px;
  border-radius: 50%;
  background: ${({ theme }) => theme.accentColor}15;
  z-index: 0;
`;

const ProfileLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1rem;
`;

const LinkButton = styled(Button)`
  padding: 0.5rem 1rem;
  font-weight: 500;
  border-radius: 6px;
  font-size: 0.9rem;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
`;

const SocialContainer = styled.div`
  margin-top: 2rem;
`;

function Home() {
  const theme = useContext(ThemeContext);
  const [homeData, setHomeData] = useState(null);

  useEffect(() => {
    fetch(endpoints.home, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((res) => setHomeData(res))
      .catch((err) => err);
  }, []);

  if (!homeData) {
    return <FallbackSpinner />;
  }

  // Trim about text to make it more concise for a single page
  const aboutText = homeData.about.split('\n\n\n')[0];

  return (
    <Fade>
      <HomeContainer>
        <ContentGrid>
          <InfoSection>
            <Name theme={theme}>{homeData.name}</Name>
            <RoleContainer theme={theme}>
              <div style={{ marginRight: '0.5rem' }}>I&apos;m&nbsp;</div>
              <Typewriter
                options={{
                  loop: true,
                  autoStart: true,
                  strings: homeData?.roles,
                }}
              />
            </RoleContainer>

            <AboutText theme={theme}>
              <ReactMarkdown>
                {aboutText}
              </ReactMarkdown>
            </AboutText>

            <ProfileLinks>
              <LinkButton
                variant={theme.bsPrimaryVariant}
                onClick={() => window.open('https://www.codechef.com/users/kennyackerman', '_blank')}
              >
                Codechef
                <FontAwesomeIcon icon={faArrowRight} size="xs" />
              </LinkButton>
              <LinkButton
                variant={theme.bsPrimaryVariant}
                onClick={() => window.open('https://leetcode.com/u/krishpy99', '_blank')}
              >
                Leetcode
                <FontAwesomeIcon icon={faArrowRight} size="xs" />
              </LinkButton>
              <LinkButton
                variant={theme.bsPrimaryVariant}
                onClick={() => window.open('https://www.hackerrank.com/yk_2310', '_blank')}
              >
                Hackerrank
                <FontAwesomeIcon icon={faArrowRight} size="xs" />
              </LinkButton>
              <LinkButton
                variant={theme.bsPrimaryVariant}
                onClick={() => window.open('https://codeforces.com/profile/theLastAckerman', '_blank')}
              >
                Codeforces
                <FontAwesomeIcon icon={faArrowRight} size="xs" />
              </LinkButton>
            </ProfileLinks>

            <SocialContainer>
              <Social />
            </SocialContainer>
          </InfoSection>

          <VisualSection>
            <ImageBackground theme={theme} />
            <ProfileImage
              src={homeData?.imageSource}
              alt="Yadhukrishnan Pankajakshan"
            />
          </VisualSection>
        </ContentGrid>
      </HomeContainer>
    </Fade>
  );
}

export default Home;
