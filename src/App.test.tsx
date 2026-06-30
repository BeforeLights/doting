import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

function setPath(path: string) {
  window.history.pushState(null, "", path);
}

describe("App", () => {
  beforeEach(() => {
    setPath("/");
  });

  it("renders the Angie-style homepage and activity hub", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: /fun dates for/i })).toBeInTheDocument();
    expect(screen.getAllByText(/online photobooth/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/couples debate/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/couples court/i).length).toBeGreaterThan(0);
  });

  it("opens the activity browser from the homepage", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getAllByRole("button", { name: /browse activities/i })[0]);
    expect(screen.getByRole("heading", { name: /pick an activity/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /create a date/i })).toBeInTheDocument();
  });

  it("supports creating a photobooth room and reaching profile setup", async () => {
    const user = userEvent.setup();
    setPath("/photobooth");
    render(<App />);
    await user.click(screen.getByRole("button", { name: /create a room/i }));
    expect(screen.getByText(/send this code/i)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /partner joined/i }));
    expect(screen.getByRole("heading", { name: /pick your name and color/i })).toBeInTheDocument();
  });

  it("renders the date creator login flow", () => {
    setPath("/date");
    render(<App />);
    expect(screen.getByRole("heading", { name: /create a date/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /continue as guest/i })).toBeInTheDocument();
  });
});
