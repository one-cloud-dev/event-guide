import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import WhyImportant from './components/sections/WhyImportant';
import Algorithm from './components/sections/Algorithm';
import Team from './components/sections/Team';
import Budget from './components/sections/Budget';
import Risks from './components/sections/Risks';
import Checklist from './components/sections/Checklist';
import Template from './components/sections/Template';
import Conclusion from './components/sections/Conclusion';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <WhyImportant />
<Algorithm />
        <Team />
        <Budget />
        <Risks />
        <Checklist />
        <Template />
        <Conclusion />
      </main>
      <Footer />
    </div>
  );
}
