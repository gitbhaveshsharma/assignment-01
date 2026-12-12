import EmiCalculator from './components/EmiCalculator';
import ContactCard from './components/ContactCard';
import { COPY } from './config/loanConfig';

export default function App() {
  return (
    <main className="page">
      <header className="page__head">
        <h1>{COPY.title}</h1>
        <p>{COPY.subtitle}</p>
      </header>
      <EmiCalculator />
      <ContactCard />
    </main>
  );
}
