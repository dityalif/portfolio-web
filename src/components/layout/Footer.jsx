import { Container } from "../ui/Section";
import { profile } from "../../data/profile";
import { ArrowUp } from "../ui/Icons";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#home" className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-fg">
          Back to top <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </Container>
    </footer>
  );
}
