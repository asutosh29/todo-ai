import TodoCreateDialog from "@/components/todo/todo-create";
import TodoItem from "@/components/todo/todo-item";

const TodoPage = () => {
  return (
    <div className="flex flex-col items-center gap-2">
      <h1 className="text-4xl font-bold">TODOS</h1>
      <TodoCreateDialog />
      <hr className="w-full" />
      <div className="flex w-full flex-col items-center gap-2">
        <TodoItem />
        <TodoItem />
        <TodoItem />
        <TodoItem />
        <TodoItem />
        <TodoItem />
        <TodoItem />
        <TodoItem />
        <TodoItem />
        <TodoItem />
        <TodoItem />
        <TodoItem />
      </div>
    </div>
  );
};

export default TodoPage;
