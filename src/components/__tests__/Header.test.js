import Header from "../Header";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import appStore from "../../utils/appStore";
import { BrowserRouter } from "react-router-dom";
import "@testing-library/jest-dom";

it("Should render Header with Login Button", () => {
  //Render
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>,
  );

  //Query
  const loginButton = screen.getByRole("button", { name: "Login" });

  // Assertion
  expect(loginButton).toBeInTheDocument();
});
