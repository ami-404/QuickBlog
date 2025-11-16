export function middleware() {
  return new Response("This project is temporarily disabled.", { status: 503 });
}
