import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import Fade from 'react-reveal/Fade';

/* eslint-disable react/prop-types */
import styled, { ThemeContext } from 'styled-components';

const HeaderContainer = styled.div`
  padding-top: 2rem;
  padding-bottom: 1rem;
  text-align: center;
`;

const HeaderTitle = styled.h1`
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  position: relative;
  display: inline-block;
  background: linear-gradient(90deg, ${({ theme }) => theme.color} 30%, ${({ theme }) => theme.accentColor} 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  
  &:after {
    content: '';
    position: absolute;
    width: 60px;
    height: 4px;
    background: ${({ theme }) => theme.accentColor};
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
  }
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

function Header(props) {
  const theme = useContext(ThemeContext);
  const { title } = props;

  return (
    <HeaderContainer>
      <Fade bottom>
        <HeaderTitle theme={theme}>
          {title}
        </HeaderTitle>
      </Fade>
    </HeaderContainer>
  );
}

Header.propTypes = {
  title: PropTypes.string.isRequired,
};

export default Header;
