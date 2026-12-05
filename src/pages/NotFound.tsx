import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageTitle } from "@/components/PageTitle";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <PageTitle title="IMTIAZ — Premium Digital Products & Services" />
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-gradient">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Button asChild variant="hero" className="mt-7">
          <Link to="/">Go home</Link>
        </Button>
      </div>
    </div>
  );
}
