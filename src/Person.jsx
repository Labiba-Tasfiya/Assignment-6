function Person({ name, knownForDepartment, id }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>Known for: {knownForDepartment}</p>
      <p>id: {id}</p>
    </div>
  );
}

export default Person;
