export default function Todo({ Data }) {
//   const filteredData = Data.filter((item) => item.imdbID === "tt1375666");
  return (
    <div>
      {Data.map((item, index) => (
          console.log(item, index),
        <p key={index}>{item.Title}</p>
        ))}
    </div>
  );
}
