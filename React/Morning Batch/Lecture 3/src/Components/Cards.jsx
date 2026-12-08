const Cards = ({id, title , url}) => {
  return (
    <div className="flex flex-col w-60 items-center border border-black rounded-2xl hover:scale-110">
      <img src={url} alt={title} className="rounded-2xl"/>
      <h2>{title}</h2>
    </div>
  )
}
export default Cards