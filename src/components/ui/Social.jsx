import React, { useEffect, useState, useContext } from 'react';
import { SocialIcon } from 'react-social-icons';
import styled, { ThemeContext } from 'styled-components';
import endpoints from '../../constants/endpoints';

const SocialContainer = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 2rem;
`;

const SocialIconWrapper = styled.div`
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

function Social() {
  const theme = useContext(ThemeContext);
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(endpoints.social, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => err);
  }, []);

  return (
    <SocialContainer className="social">
      {data ? data.social.map((social) => (
        <SocialIconWrapper key={social.network}>
          <SocialIcon
            url={social.href}
            network={social.network}
            bgColor={theme.socialIconBgColor}
            style={{ height: 50, width: 50 }}
            target="_blank"
            rel="noopener"
          />
        </SocialIconWrapper>
      )) : null}
    </SocialContainer>
  );
}

export default Social;
