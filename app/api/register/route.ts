let users: any[] = [];

export async function POST(req: Request) {
  const body = await req.json();

  const { name, email, phone, password } = body;

  const userExists = users.find((u) => u.email === email);

  if (userExists) {
    return Response.json({
      success: false,
      message: "User already exists",
    });
  }

  users.push({ name, email, phone, password });

  // 🔥 IMPORTANT LINE
  (global as any).users = users;

  return Response.json({
    success: true,
    message: "Registered successfully",
  });
}