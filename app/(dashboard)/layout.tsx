import Sidebar from "@/components/core/side-bar";
import { TodoProvider } from "@/context/todos/todo-provider";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <TodoProvider>
      <div className="flex">
        <Sidebar />
        <div className="mx-auto h-screen w-full overflow-scroll px-72 py-4">
          {children}
        </div>
      </div>
    </TodoProvider>
  );
}
