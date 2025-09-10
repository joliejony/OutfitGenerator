import React from 'react'; // Import React core library
import UploadClosetItem from './Components/UploadClosetItem';// Import your custom upload component

function App() {
  return (
    <div className="App">
      {/* This is where your upload form will appear */}
      <UploadClosetItem />
    </div>
  );
}

export default App; // Export the App component so React can render it
