import { DragDropProvider } from "@/components/editor/DragDropProvider";
import { EmailEditor } from "@/components/editor/EmailEditor";

export default function Editor() {
  return (
    <div className="h-screen bg-slate-50">
      <DragDropProvider>
        <EmailEditor />
      </DragDropProvider>
    </div>
  );
}
