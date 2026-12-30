import { Link } from "react-router";
import EmptyMessage from "../components/common/EmptyMessage";

function NotFoundPage() {
  return (
    <main className="pt-header">
      <div className="flex flex-col items-center gap-6 py-40">
        <EmptyMessage message="이 산이 아닌가벼. 돌아가슈." />
        <Link
          to="/"
          className="flex h-10 items-center rounded-sm bg-detail-text
      px-4 tracking-detail text-on-primary"
        >
          메인으로
        </Link>
      </div>
    </main>
  );
}

export default NotFoundPage;
