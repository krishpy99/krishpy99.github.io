import React, { useContext } from 'react';
import { Spinner } from 'react-bootstrap';
import styled, { ThemeContext } from 'styled-components';
import Fade from 'react-reveal/Fade';

const SpinnerContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
`;

const StyledSpinner = styled(Spinner)`
  width: 3rem;
  height: 3rem;
  border-width: 0.25rem;
  color: ${({ theme }) => theme.accentColor};
`;

function FallbackSpinner() {
  const theme = useContext(ThemeContext);

  return (
    <Fade>
      <SpinnerContainer>
        <StyledSpinner animation="border" role="status" theme={theme}>
          <span className="visually-hidden">Loading...</span>
        </StyledSpinner>
      </SpinnerContainer>
    </Fade>
  );
}

export default FallbackSpinner;
