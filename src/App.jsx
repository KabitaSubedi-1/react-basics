import ProfileCard from "./ProfileCard";

function App() {
  return (
    <div>
      <ProfileCard 
        name="Kabita Subedi" 
        bio="Learning React step by step 🚀" 
      />

      <ProfileCard 
        name="Kabita Subedi2" 
        bio="Frontend developer who loves UI design 🎨" 
      />

      <ProfileCard 
        name="Kabita Subedi3" 
        bio="Backend enthusiast exploring Node.js 💻" 
      />
    </div>
  );
}

export default App;
