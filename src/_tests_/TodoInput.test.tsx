import { render, screen, fireEvent } from "@testing-library/react";
import TodoInput from "../components/TodoInput";

test("adds a new task", () => {
  const handleAdd = jest.fn();
  render(<TodoInput onAdd={handleAdd} />);
  
  fireEvent.change(screen.getByPlaceholderText(/enter a task/i), {
    target: { value: "Learn React" },
  });
  fireEvent.click(screen.getByText(/add/i));
  
  expect(handleAdd).toHaveBeenCalledWith("Learn React");
});
