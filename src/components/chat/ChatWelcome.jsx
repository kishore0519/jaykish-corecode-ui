import { ArrowUp } from 'lucide-react';
import AiBrandMark from './AiBrandMark.jsx';

const suggestions = [
  {
    title: 'Technical skills',
    description: 'Explore my technology stack',
    prompt: 'What technologies does Kishore work with?',
  },
  {
    title: 'Projects',
    description: 'Discover engineering projects',
    prompt: 'Tell me about Kishore’s projects.',
  },
  {
    title: 'Experience',
    description: 'Explore my career journey',
    prompt: 'Walk me through Kishore’s professional experience.',
  },
];

export default function ChatWelcome({ isSending, onSelect }) {
  return (
    <div className="jk-chat__welcome">
      <div className="jk-chat__welcome-icon">
        <AiBrandMark size="welcome" />
      </div>
      <span className="jk-chat__eyebrow">YOUR PORTFOLIO COMPANION</span>
      <h2>
        Curious about
        <br />
        <span>Kishore’s journey?</span>
      </h2>
      <p>Explore the portfolio now. AI-powered answers will be available soon.</p>
      <div className="jk-chat__suggestions">
        <span className="jk-chat__suggestion-heading">START WITH A TOPIC</span>
        {suggestions.map((item) => (
          <button
            className="jk-chat__suggestion"
            key={item.title}
            type="button"
            onClick={() => onSelect(item.prompt)}
            disabled={isSending}
          >
            <span>
              <strong>{item.title}</strong>
              <small>{item.description}</small>
            </span>
            <ArrowUp size={15} />
          </button>
        ))}
      </div>
    </div>
  );
}
