import { fireEvent, render, screen } from "@testing-library/react";
import { useActiveSection } from "./useActiveSection";

const ids = ["home", "projects", "contact"];

function Navigation() {
  const { active, scrolled, showTop } = useActiveSection(ids);
  return (
    <>
      <output>{active} {scrolled && "solid"} {showTop && "top"}</output>
      {ids.map((id) => <section id={id} key={id} />)}
    </>
  );
}

test("uses cached positions while scrolling and measures again after resizing", () => {
  const originalY = window.scrollY;
  let projectTop = 1000;
  const height = jest.spyOn(Element.prototype, "scrollHeight", "get").mockReturnValue(3600);
  const measure = jest.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function () {
    const tops = { home: 0, projects: projectTop, contact: 2500 };
    return { top: tops[this.id] - window.scrollY };
  });

  try {
    render(<Navigation />);
    const state = screen.getByRole("status");
    expect(state).toHaveTextContent(/^home$/);
    measure.mockClear();
    window.scrollY = 1250;
    fireEvent.scroll(window);
    expect(state).toHaveTextContent("projects solid top");
    expect(measure).not.toHaveBeenCalled();

    projectTop = 1800;
    fireEvent.resize(window);
    expect(state).toHaveTextContent("home solid top");
    window.scrollY = 0;
    fireEvent.scroll(window);
    expect(state).toHaveTextContent(/^home$/);
  } finally {
    window.scrollY = originalY;
    measure.mockRestore();
    height.mockRestore();
  }
});
