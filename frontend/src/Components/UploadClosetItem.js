import React, { useState } from "react"; // importing React and the useState hook to manage component state

function UploadClosetItem() {
  // creates a state variable to store selected image files
  const [files, setFiles] = useState([]);

  // creates a state variable to store preview URLs for the selected images
  const [previews, setPreviews] = useState([]);

  // this function runs when the user selects one or more files
  const handleChange = (event) => {
    const selectedFiles = Array.from(event.target.files); // converts FileList to an array
    setFiles(selectedFiles); // stores all selected files in state
    setPreviews(selectedFiles.map(file => URL.createObjectURL(file))); // creates preview URLs for each image
  };

  // this function runs when the user clicks the "Upload All" button
  const handleUpload = () => {
    const formData = new FormData(); // creates a FormData object to send files in a POST request

    // loops through each selected file and appends it to the form data
    files.forEach((file, index) => {
      formData.append(`image${index}`, file); // attaches each image file with a unique key
    });

    // sends the form data to the backend API endpoint
    fetch('http://localhost:8080/api/closet/upload-multiple', {
      method: 'POST',
      body: formData,
    })
    .then(response => response.json()) // parses the JSON response
    .then(data => console.log('Uploaded!', data)); // logs the result to the console
  };

  // this is the part that renders the UI on the screen
  return (
    <div>
      <h2>Upload Closet Items</h2> {/* title for the upload section */}
      
      {/* file input that allows multiple image selection */}
      <input type="file" multiple accept="image/*" onChange={handleChange} />

      {/* displays image previews after selection */}
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        {previews.map((src, idx) => (
          <img key={idx} src={src} alt={`Preview ${idx}`} width="100" />
        ))}
      </div>

      {/* button to trigger the upload to backend */}
      <button onClick={handleUpload}>Upload All</button>
    </div>
  );
}

export default UploadClosetItem; // exports the component so it can be used in App.js
