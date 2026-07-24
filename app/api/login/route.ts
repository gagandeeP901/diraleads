export async function POST(req: Request) {
  const body = await req.json();

  const { email, password } = body;

  const users = (global as any).users || [];

  const user = users.find(
    (u: any) => u.email === email && u.password === password
  );

  if (!user) {
    return Response.json({
      success: false,
      message: "Invalid credentials",
    });
  }

  return Response.json({
    success: true,
    message: "Login successful",
  });
}