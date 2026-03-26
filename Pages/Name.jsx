

const Name = ({Name , title}) => {
  return (
    <div className="flex justify-center items-center flex-col gap-y-2">
      <h2 className="text-xl font-bold">{Name}</h2>
      <p className="text-lg bg-gray-300 border rounded-lg flex justify-center items-center p-2 text-blue-500 cursor-pointer hover:bg-blue-500 hover:text-amber-50">{title}</p>
    </div>
  )
}

export default Name