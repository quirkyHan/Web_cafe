import menu from "../menu.json"

function Menu() {

  return (
    <main className="flex-1">
      <div className="pt-24 grid grid-cols-4">
        {menu.map((data) => (
          <div className="flex">
            <img src={data.image} alt="" />
          </div>
        ))}
      </div>
    </main>
  )
}

export default Menu
