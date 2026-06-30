import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App", () => {
  it("renders the starter surface", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: /angie-style/i })).toBeInTheDocument();
  });
});
