import Sidebar from "@/components/core/side-bar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex">
      <Sidebar />
      <div className="mx-auto h-screen w-full overflow-scroll px-40 py-4">
        {children}
      </div>
    </div>
  );
}
