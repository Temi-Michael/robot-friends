export default function CardArrays({robots}) {
  return (
    <>
      {robots.map((robot, index) => (
        <div key={index} className="bg-light-green tc dib br3 pa3 ma2 bw2 shadow-5 grow">
          <img src={`https://robohash.org/${robot.id}?200x200`} alt="robots" />
          <div>
            <h2>{robot.name}</h2>
            <p>{robot.email}</p>
            <p>{robot.username}</p>
          </div>
        </div>
      ))}
    </>
  );
}

