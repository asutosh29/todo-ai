import { useTodoContext } from "@/context/todos/todo-provider";

import Button from "../basic/button";

const TodoListHeader = () => {
  const { clearTodos } = useTodoContext();
  return (
    <div className="flex w-full items-center justify-between">
      <h1 className="text-2xl font-black">TODOS</h1>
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
