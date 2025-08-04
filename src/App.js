import ProfileCard from './ProfileCard';

function App() {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "30px", marginTop: "50px" }}>
      <ProfileCard 
        image="https://randomuser.me/api/portraits/men/75.jpg"
        name="John Doe"
        title="Frontend Developer"
        bio="john.doe@example.com"
      />
      <ProfileCard 
        image="https://randomuser.me/api/portraits/women/65.jpg"
        name="Jane Smith"
        title="UX Designer"
        
        bio="jane.smith@example.com"
      />
    </div>
  );
}

export default App;
