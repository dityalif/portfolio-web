import { Container } from "../ui/Section";
import { profile } from "../../data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#home" className="transition-colors duration-150 hover:text-fg">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </Container>
    </footer>
  );
}
