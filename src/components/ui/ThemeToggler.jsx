import React, { useContext } from 'react';
import { Button } from 'react-bootstrap';
import PropTypes from 'prop-types';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMoon, faSun } from '@fortawesome/free-solid-svg-icons';

/* eslint-disable import/no-duplicates */
import styled from 'styled-components';
import { ThemeContext } from 'styled-components';

const ToggleButton = styled(Button)`
  background: transparent;
  border: none;
  color: ${({ theme }) => theme.navbarTheme.linkColor};
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  margin-left: 1rem;
  padding: 0;
  
  &:hover, &:focus {
    background: ${({ theme }) => theme.navbarTheme.linkHoverColor}20;
    color: ${({ theme }) => theme.navbarTheme.linkHoverColor};
    transform: scale(1.1);
    box-shadow: 0 0 15px rgba(0, 0, 0, 0.1);
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

function ThemeToggler(props) {
  const theme = useContext(ThemeContext);
  const { onClick } = props;

  return (
    <ToggleButton
      onClick={onClick}
      aria-label="Toggle theme"
      variant={theme.bsSecondaryVariant}
      theme={theme}
    >
      <FontAwesomeIcon
        icon={theme.bsPrimaryVariant === 'dark' ? faSun : faMoon}
        size="lg"
      />
    </ToggleButton>
  );
}

ThemeToggler.propTypes = {
  onClick: PropTypes.func.isRequired,
};

export default ThemeToggler;
