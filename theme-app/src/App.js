import React from "react";
import styled from "styled-components";
import theme from "styled-theming";

import { Provider as ReduxProvider } from "react-redux";
import store from "./redux/store";

import DarkThemeProvider from "./DarkThemeProvider";
import DarkThemeToggle from "./DarkThemeToggle";
import "./App.css";

// Themes (styled-theming)
// theme1 controls background, theme2 controls text color
export const theme1 = theme("theme", {
  light: "#fff",
  dark: "#202020",
});

export const theme2 = theme("theme", {
  light: "#000",
  dark: "#fff",
});

// Styled components
const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100vw;
  height: 100vh;
  align-items: center;
  justify-content: center;
  font-family: sans-serif;
  background-color: ${theme1};
  color: ${theme2};
`;

const SwitchTheme = styled.div`
  position: absolute;
  top: 10px;
  right: 10px;
`;

const App = () => {
  return (
    <React.Fragment>
      <ReduxProvider store={store}>
        <DarkThemeProvider>
          <SwitchTheme>
            <h1>Theme App</h1>
            <DarkThemeToggle />
          </SwitchTheme>

          <Container>
            <h2>Welcome!</h2>
            <h3>Full Stack Web Development</h3>
          </Container>
        </DarkThemeProvider>
      </ReduxProvider>
    </React.Fragment>
  );
};

export default App;