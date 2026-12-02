const hobbies = ["Futebol", "Surf", "Video Games"];

export const Hobbies = () => {  

  const novosHobbies = ["Anime", "Manga", "Cinema"];

  const todosHobbies = [...hobbies, ...novosHobbies];

  const [hobbyPreferido, ...outrosHobbies] = todosHobbies;

  return (
    <div>
      <h2>Meus hobbies</h2>
      <ul className="list-disc pl-5">
        <li className="font-bold">{hobbyPreferido}</li>
        {outrosHobbies.map((hobby, index) => (
          <li key={`hobby-${index}`}>{hobby}</li>
        ))}
      </ul>
    </div>
  );
};
