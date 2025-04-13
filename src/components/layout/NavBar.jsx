import { Navbar, Nav, Container } from 'react-bootstrap';
import React, { useEffect, useState, useContext } from 'react';
import { withRouter } from 'react-router';
import { NavLink } from 'react-router-dom';
import styled, { ThemeContext } from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMoon, faSun } from '@fortawesome/free-solid-svg-icons';
import endpoints from '../../constants/endpoints';
import AppContext from '../../AppContext';

// Styled components for modern navbar design
const StyledNavbar = styled(Navbar)`
  padding: 0.6rem 0; /* Reduced padding to make navbar thinner */
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  background-color: ${({ theme }) => theme.navbarBackground} !important;
  height: auto; /* Changed from fixed height to auto for better mobile compatibility */
  min-height: 60px; /* Min height instead of fixed height */
  
  .navbar-toggler {
    border: none;
    padding: 0.4rem;
    
    &:focus {
      box-shadow: none;
      outline: none;
    }
    
    .navbar-toggler-icon {
      width: 1.2em;
      height: 1.2em;
    }
  }
  
  .navbar-collapse {
    @media (max-width: 767px) {
      background-color: ${({ theme }) => theme.navbarBackground};
      padding: 1rem;
      border-radius: 0.5rem;
      margin-top: 0.5rem;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
  }
`;

const NavLogo = styled.img`
  height: 35px; /* Smaller logo */
  width: auto;
  transition: transform 0.2s ease;
  
  &:hover {
    transform: scale(1.05);
  }
`;

const NavBrand = styled(Navbar.Brand)`
  font-weight: 700;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
`;

const ExternalNavLink = styled.a`
  color: ${(props) => props.theme.navbarTheme.linkColor};
  font-weight: 500;
  margin: 0 0.8rem; /* Reduced margin */
  padding: 0.4rem 0; /* Reduced padding */
  position: relative;
  font-size: 0.9rem; /* Smaller font */
  
  @media (max-width: 767px) {
    margin: 0.5rem 0;
    padding: 0.5rem;
    display: block;
    text-align: center;
  }
  
  &:hover {
    color: ${(props) => props.theme.navbarTheme.linkHoverColor};
    text-decoration: none;
  }
  
  &::after {
    content: '';
    position: absolute;
    width: 0;
    height: 2px;
    bottom: 0;
    left: 0;
    background-color: ${(props) => props.theme.accentColor};
    transition: width 0.3s ease;
    
    @media (max-width: 767px) {
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
    }
  }
  
  &:hover::after {
    width: 100%;
  }
`;

const InternalNavLink = styled(NavLink)`
  color: ${(props) => props.theme.navbarTheme.linkColor};
  font-weight: 500;
  margin: 0 0.8rem; /* Reduced margin */
  padding: 0.4rem 0; /* Reduced padding */
  position: relative;
  font-size: 0.9rem; /* Smaller font */
  
  @media (max-width: 767px) {
    margin: 0.5rem 0;
    padding: 0.5rem;
    display: block;
    text-align: center;
  }
  
  &:hover {
    color: ${(props) => props.theme.navbarTheme.linkHoverColor};
    text-decoration: none;
  }
  
  &::after {
    content: '';
    position: absolute;
    width: 0;
    height: 2px;
    bottom: 0;
    left: 0;
    background-color: ${(props) => props.theme.accentColor};
    transition: width 0.3s ease;
    
    @media (max-width: 767px) {
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
    }
  }
  
  &:hover::after {
    width: 100%;
  }
  
  &.navbar__link--active {
    color: ${(props) => props.theme.navbarTheme.linkActiveColor};
    
    &::after {
      width: 100%;
    }
  }
`;

const ThemeToggler = styled.button`
  background: transparent;
  border: none;
  color: ${({ theme }) => theme.navbarTheme.linkColor};
  width: 35px;
  height: 35px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-left: 0.8rem;
  padding: 0;
  outline: none;

  @media (max-width: 767px) {
    margin: 0.5rem auto;ß
  }
  
  &:hover {
    background: ${({ theme }) => theme.navbarTheme.linkHoverColor}20;
    color: ${({ theme }) => theme.navbarTheme.linkHoverColor};
    transform: scale(1.1);
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

const NavBar = () => {
  const theme = useContext(ThemeContext);
  const { isDarkMode, toggleTheme } = useContext(AppContext);
  const [data, setData] = useState(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    fetch(endpoints.navbar, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => err);
  }, []);

  // Filter out both Home and About links since About content is now part of Home
  const filteredSections = data?.sections?.filter(
    (section) => section.title !== 'Home' && section.title !== 'About',
  );

  // Determine which logo to use based on the theme
  /* eslint-disable-next-line no-nested-ternary */
  const logoSource = data?.logo ? (isDarkMode ? '/images/logo-dark.svg' : '/images/logo.svg') : null;

  return (
    <StyledNavbar
      fixed="top"
      expand="md"
      variant={theme.bsPrimaryVariant}
      expanded={expanded}
      theme={theme}
    >
      <Container>
        {logoSource && (
          <NavBrand href="/">
            <NavLogo
              src={logoSource}
              alt="Yadhukrishnan Pankajakshan"
            />
          </NavBrand>
        )}
        <Navbar.Toggle
          aria-controls="responsive-navbar-nav"
          onClick={() => setExpanded(!expanded)}
        />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto" style={{ alignItems: 'center' }}>
            {filteredSections?.map((section, index) => (
              section?.type === 'link' ? (
                <ExternalNavLink
                  key={section.title}
                  href={section.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setExpanded(false)}
                  className="navbar__link"
                  theme={theme}
                >
                  {section.title}
                </ExternalNavLink>
              ) : (
                <InternalNavLink
                  key={section.title}
                  onClick={() => setExpanded(false)}
                  exact={index === 0}
                  activeClassName="navbar__link--active"
                  className="navbar__link"
                  to={section.href}
                  theme={theme}
                >
                  {section.title}
                </InternalNavLink>
              )
            ))}
            <ThemeToggler
              onClick={() => {
                toggleTheme();
                setExpanded(false);
              }}
              aria-label="Toggle theme"
              theme={theme}
            >
              <FontAwesomeIcon
                icon={isDarkMode ? faSun : faMoon}
                size="lg"
              />
            </ThemeToggler>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </StyledNavbar>
  );
};

const NavBarWithRouter = withRouter(NavBar);
export default NavBarWithRouter;
