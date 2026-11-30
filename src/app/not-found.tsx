import { ArrowLeft } from "lucide-react";
import { ButtonLink, Container, Eyebrow } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center pt-16">
      <div aria-hidden className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-70" />
      <Container className="relative text-center">
        <Eyebrow className="justify-center">Error 404 · route not found</Eyebrow>
        <h1 className="mt-5 font-mono text-7xl font-semibold text-fg sm:text-8xl">404</h1>
        <p className="mx-auto mt-4 max-w-md text-fg-muted">
          This page doesn’t exist. Try the command palette (⌘/Ctrl K) or head back home.
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonLink href="/" variant="primary">
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to home
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
