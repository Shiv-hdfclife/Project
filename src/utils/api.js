export async function fetchTodos(limit = 10) {
const res = await fetch(`https://jsonplaceholder.typicode.com/todos?_limit=${limit}`)
if (!res.ok) throw new Error('Failed')
return res.json()
}