import Header from './components/Header';
import AboutMe from './components/AboutMe';
import ProfileList from './components/ProfileList';
import Footer from './components/Footer';
import { profiles } from './data/profiles';

// App only composes the components: no layout or styling of its own.
function App() {
  // Function prop: passed down to every card, called when Contact is clicked
  const handleContact = (name) => {
    alert(`Contacting ${name}`);
  };

  return (
    <>
      <Header title="Developer Profiles" subtitle="CS-301L Lab 11: React Basics" />
      <AboutMe />
      <ProfileList profiles={profiles} onContact={handleContact} />
      <Footer />
    </>
  );
}

export default App;
