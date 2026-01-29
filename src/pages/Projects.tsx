function Projects() {
  let count = 0;

  const click = () => {
    count++
    document.getElementById("value").innerText = count.toString();
  };
  return (
    <div>
      <p id="value">count = {count}</p>
      <button onClick={click}>click</button>
    </div>
  );
}

export default Projects;
