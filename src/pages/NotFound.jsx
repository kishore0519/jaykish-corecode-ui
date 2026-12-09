import { Link } from 'react-router-dom';
import Container from '../components/common/Container.jsx';
export default function NotFound() {
  return (
    <main className="not-found">
      <Container>
        <span className="eyebrow">
          <i /> LOST IN THE CODEBASE?
        </span>
        <h1>
          404<span>.</span>
        </h1>
        <h2>This page doesn&apos;t exist.</h2>
        <p>The route may have moved or the URL may be incorrect.</p>
        <Link className="button button--primary" to="/">
          Back to home
        </Link>
      </Container>
    </main>
  );
}
