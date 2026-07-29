import { getContent } from "@/lib/store";
import AdminClient from "./AdminClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const content = await getContent();
  const useBlob =
    !!process.env.BLOB_READ_WRITE_TOKEN || !!process.env.BLOB_STORE_ID;
  return <AdminClient initialContent={content} useBlob={useBlob} />;
}
