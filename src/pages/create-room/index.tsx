import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'

type GetRoomsResponse = Array<{
  id: string
  name: string
}>

export function CreateRoom() {
  const { data, isLoading } = useQuery({
    queryKey: ['rooms'],
    queryFn: async () => {
      const response = await fetch('http://localhost:3333/rooms')
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      const result: GetRoomsResponse = await response.json()
      return result
    },
  })

  return (
    <div className="flex flex-col gap-2 px-6 py-4">
      <h1 className="font-bold text-2xl">Lista de salas</h1>
      {isLoading && <p>Loading...</p>}

      {!isLoading && (
        <ul>
          {data?.map((room) => (
            <li key={room.id}>
              <Link to={`/room/${room.id}`}>{room.name}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
