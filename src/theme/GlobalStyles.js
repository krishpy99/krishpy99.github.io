import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  body {
    background: ${({ theme }) => theme.background};
    color: ${({ theme }) => theme.color};
    transition: all 0.25s linear;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
    line-height: 1.6;
    margin: 0;
    padding: 0;
    overflow-x: hidden;
  }

  * {
    box-sizing: border-box;
  }

  h1, h2, h3, h4, h5, h6 {
    font-weight: 700;
    margin-bottom: 1rem;
    line-height: 1.2;
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
  }

  a {
    color: ${({ theme }) => theme.accentColor};
    text-decoration: none;
    transition: all 0.2s ease;
    
    &:hover {
      text-decoration: none;
      opacity: 0.9;
    }
  }

  .section {
    padding: 4rem 0;
  }

  .card {
    border-radius: 12px;
    border: 1px solid ${({ theme }) => theme.cardBorderColor};
    transition: all 0.25s ease;
    overflow: hidden;
    background: ${({ theme }) => theme.cardBackground};
    
    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    }
  }

  .btn {
    font-weight: 500;
    border-radius: 6px;
    padding: 0.5rem 1rem;
    transition: all 0.2s ease;
    letter-spacing: 0.01em;
  }

  .header {
    font-size: 2.5rem;
    font-weight: 800;
    margin-bottom: 2rem;
    position: relative;
    display: inline-block;
    
    &:after {
      content: '';
      position: absolute;
      bottom: -8px;
      left: 0;
      width: 60px;
      height: 4px;
      background: ${({ theme }) => theme.accentColor};
    }
  }
  
  /* Smooth scrolling */
  html {
    scroll-behavior: smooth;
  }
  
  /* Hide scrollbar but keep functionality */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  
  ::-webkit-scrollbar-track {
    background: transparent;
  }
  
  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.cardBorderColor};
    border-radius: 4px;
  }
  
  ::-webkit-scrollbar-thumb:hover {
    background: ${({ theme }) => theme.accentColor}; 
  }
  
  /* For Firefox */
  * {
    scrollbar-width: thin;
    scrollbar-color: ${({ theme }) => theme.cardBorderColor} transparent;
  }
  
  /* Utility classes */
  .text-gradient {
    background: linear-gradient(90deg, ${({ theme }) => theme.color} 0%, ${({ theme }) => theme.accentColor} 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  
  .bg-gradient {
    background: linear-gradient(90deg, ${({ theme }) => theme.accentColor}20 0%, ${({ theme }) => theme.background} 100%);
  }
`;

export default GlobalStyles;
