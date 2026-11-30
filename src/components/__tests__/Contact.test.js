
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import ContactUs from "../ContactUs";

test("Should load Contact Us component", () => {
    render(<ContactUs />);

    const heading = screen.getByRole("heading", {
        name: "Contact Us Page"
    });

    // Assertion
    expect(heading).toBeInTheDocument();
});
