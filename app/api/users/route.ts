let users = [
    {id: 1, name: 'Vikram'},
    {id: 2, name: 'John'},
    {id: 3, name: 'Jane'},
]

export async function GET() {
  return Response.json(users)
}

export async function POST(request: Request) {
  const body = await request.json()

  const newUser = {
    id: users.length + 1,
    name: body.name
  }

  users.push(newUser)

  return Response.json(newUser)
}