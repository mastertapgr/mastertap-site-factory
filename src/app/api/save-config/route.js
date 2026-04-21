import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request) {
  try {
    const projectId = request.nextUrl.searchParams.get("project");
    if (!projectId) {
      return NextResponse.json({ error: "No project specified" }, { status: 400 });
    }

    const body = await request.json();

    // Find the project config file
    const projectPath = path.join(process.cwd(), "..", projectId, "config.json");

    if (!fs.existsSync(path.dirname(projectPath))) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    fs.writeFileSync(projectPath, JSON.stringify(body, null, 2), "utf8");

    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
