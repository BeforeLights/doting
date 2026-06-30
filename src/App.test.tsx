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

  it("navigates top-bar anchor links from nested routes", async () => {
    const user = userEvent.setup();
    setPath("/activity");
    render(<App />);

    await user.click(screen.getByRole("link", { name: /faq/i }));

    expect(window.location.pathname).toBe("/");
    expect(window.location.hash).toBe("#faq");
    expect(screen.getByRole("heading", { name: /questions long distance couples ask/i })).toBeInTheDocument();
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

  it("opens invite links directly into the room lobby", () => {
    setPath("/photobooth?room=ab-123");
    render(<App />);

    expect(screen.getByText(/room ready/i)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /create a room/i })).not.toBeInTheDocument();
    expect(screen.getByText(/send this code/i).parentElement).toHaveTextContent("AB123");
  });

  it("renders the date creator login flow", () => {
    setPath("/date");
    render(<App />);
    expect(screen.getByRole("heading", { name: /create a date/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /continue as guest/i })).toBeInTheDocument();
  });

  it("launches an activity from the date player", async () => {
    const user = userEvent.setup();
    setPath("/date");
    render(<App />);

    await user.click(screen.getByRole("button", { name: /continue as guest/i }));
    await user.click(screen.getByRole("button", { name: /friday distance date/i }));
    await user.click(screen.getByRole("button", { name: /play together/i }));
    await user.click(screen.getByRole("button", { name: /next slide/i }));
    await user.click(screen.getByRole("button", { name: /start/i }));

    expect(window.location.pathname).toBe("/quiz");
    expect(screen.getByRole("heading", { name: /how well do you know me/i })).toBeInTheDocument();
  });

  it("selects the first slide when switching date templates", async () => {
    const user = userEvent.setup();
    setPath("/date");
    render(<App />);

    await user.click(screen.getByRole("button", { name: /continue as guest/i }));
    await user.click(screen.getByRole("button", { name: /friday distance date/i }));
    await user.click(screen.getByRole("button", { name: /4\s+End with a photo strip/i }));
    await user.click(screen.getByTitle("My dates"));
    await user.click(screen.getByRole("button", { name: /make up after a silly fight/i }));

    expect(screen.getByRole("button", { name: /1\s+No lawyers yet/i })).toHaveClass("selected");
  });

  it("keeps the selected draw prompt pack in sync with clicks", async () => {
    const user = userEvent.setup();
    setPath("/draw?room=DR123");
    render(<App />);

    await user.click(screen.getByRole("button", { name: /partner joined/i }));
    await user.click(screen.getByRole("button", { name: /start setup/i }));
    await user.click(screen.getByRole("button", { name: /food/i }));

    expect(screen.getByRole("button", { name: /food/i })).toHaveClass("selected-card");
    expect(screen.getByRole("button", { name: /visits/i })).not.toHaveClass("selected-card");
  });
});
