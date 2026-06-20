import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-guards";
import { LogoutButton } from "@/components/LogoutButton/LogoutButton";

export default async function AdminUsersPage() {
  await requireAdmin();

  const users = await prisma.user.findMany({
    orderBy: {
      createdAt: "asc",
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
  });

  return (
    <main style={{ padding: "2rem" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        <div>
          <p style={{ margin: 0, color: "#64748b", fontWeight: 700 }}>Admin</p>
          <h1 style={{ marginTop: "0.25rem" }}>User Management</h1>
        </div>

        <LogoutButton />
      </div>

      <div
        style={{
          marginTop: "1.5rem",
          overflowX: "auto",
          border: "1px solid #e2e8f0",
          borderRadius: "14px",
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#f8fafc" }}>
            <tr>
              <th style={headerStyle}>Name</th>
              <th style={headerStyle}>Email</th>
              <th style={headerStyle}>Role</th>
              <th style={headerStyle}>Created</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td style={cellStyle}>{user.name}</td>
                <td style={cellStyle}>{user.email}</td>
                <td style={cellStyle}>{user.role}</td>
                <td style={cellStyle}>
                  {user.createdAt.toLocaleDateString("en-US")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}

const headerStyle = {
  padding: "0.875rem",
  color: "#475569",
  fontSize: "0.875rem",
  textAlign: "left" as const,
  textTransform: "uppercase" as const,
};

const cellStyle = {
  padding: "0.875rem",
  borderTop: "1px solid #e2e8f0",
};
