import { clearTodos } from "@/lib/todos";

import Button from "../basic/button";

const TodoListHeader = () => {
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
