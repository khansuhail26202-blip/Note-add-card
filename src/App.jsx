import React, { useState } from 'react';

const App = () => {
  // 1. Inputs ke liye state
  const [name, setName] = useState("");
  const [details, setDetails] = useState("");
  
  // 2. Saare notes ko store karne ke liye array state
  const [notes, setNotes] = useState([]);

  // 3. Add Note function
  const addNoteHandler = (e) => {
    e.preventDefault(); // Form reload hone se rokne ke liye
    if (name === "" || details === "") return; // Khali note add na ho

    const newNote = {
      id: Date.now(), // Unique ID delete karne ke liye
      title: name,
      desc: details
    };

    setNotes([...notes, newNote]); // Purane notes + naya note
    setName(""); // Input khali karne ke liye
    setDetails(""); 
  };

  // 4. Delete function
  const deleteHandler = (id) => {
    const remainingNotes = notes.filter((note) => note.id !== id);
    setNotes(remainingNotes);
  };

  return (
    <div className='h-screen lg:flex bg-black text-white p-5'>
      
      {/* Left Side: Form */}
      <form onSubmit={addNoteHandler} className='flex flex-col gap-4 p-10 lg:w-1/2 items-start'>
        <h1 className='text-3xl font-bold'>ADD NOTES</h1>
        <input 
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text" 
          placeholder='ENTER YOUR NAME' 
          className='px-5 py-2 w-full font-medium border-2 rounded-2xl bg-transparent'
        />
        <textarea 
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder='Write Details' 
          className='px-5 py-2 w-full h-32 border-2 font-medium rounded-2xl bg-transparent'
        />
        <button className='bg-white font-medium text-black px-10 py-2 rounded-full hover:bg-gray-200 transition-all'>
          Add Note
        </button>
      </form>

      {/* Right Side: Display Cards */}
      <div className='lg:w-1/2 p-8 lg:border-l-2 flex flex-wrap gap-4 overflow-y-auto'>
        <h2 className='w-full text-2xl font-bold mb-4'>Your Notes</h2>
        {notes.map((note) => (
          <div key={note.id} className='bg-white text-black p-4 rounded-xl w-64 h-fit shadow-lg'>
            <h3 className='text-xl font-bold border-b pb-2 mb-2'>{note.title}</h3>
            <p className='text-gray-700 mb-4'>{note.desc}</p>
            <button 
              onClick={() => deleteHandler(note.id)}
              className='bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600'
            >
              Delete
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};

export default App;