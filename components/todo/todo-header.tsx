import { useTodoContext } from "@/context/todos/todo-provider";

import Button from "../basic/button";

const TodoListHeader = () => {
  const { clearTodos } = useTodoContext();
  return (
    <div className="flex">
      <h1>TODOS</h1>
      <Button
        onClick={() => {
          clearTodos();
        }}
      >
        Clear Todos
      </Button>
    </div>
  );
};

export default TodoListHeader;
