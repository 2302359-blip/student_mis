function Button(){

    const name = "Save changes"
    const handleClick = () => {
      alert("Button clicked!");
    };
    return(
    <>
    <button onClick={handleClick}>{name}</button>
    </>
    );
}

function App(){

  return(
  <>
  <Button />
  </>
  );
}

export default App
