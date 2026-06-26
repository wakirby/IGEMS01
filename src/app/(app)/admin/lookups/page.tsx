import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { ticketCategories, ticketPriorities, userRoles, departments, jobTitles, locations, equipmentCatalog, softwareCatalog, kbCategories } from "@/lib/db/schema";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { ROLE_IT_ADMIN } from "@/lib/constants";

interface LookupSection {
  title: string;
  items: { id: number; name: string; isActive: number | null }[];
}

export default async function LookupsPage() {
  await requireRole(ROLE_IT_ADMIN);

  const [cats, priorities, roles, depts, titles, locs, equipment, software, kbCats] = await Promise.all([
    db.select({ id: ticketCategories.id, name: ticketCategories.name, isActive: ticketCategories.isActive }).from(ticketCategories),
    db.select({ id: ticketPriorities.id, name: ticketPriorities.name, isActive: ticketPriorities.isActive }).from(ticketPriorities),
    db.select({ id: userRoles.id, name: userRoles.name, isActive: userRoles.isActive }).from(userRoles),
    db.select({ id: departments.id, name: departments.name, isActive: departments.isActive }).from(departments),
    db.select({ id: jobTitles.id, name: jobTitles.title, isActive: jobTitles.isActive }).from(jobTitles),
    db.select({ id: locations.id, name: locations.name, isActive: locations.isActive }).from(locations),
    db.select({ id: equipmentCatalog.id, name: equipmentCatalog.name, isActive: equipmentCatalog.isActive }).from(equipmentCatalog),
    db.select({ id: softwareCatalog.id, name: softwareCatalog.name, isActive: softwareCatalog.isActive }).from(softwareCatalog),
    db.select({ id: kbCategories.id, name: kbCategories.name, isActive: kbCategories.isActive }).from(kbCategories),
  ]);

  const sections: LookupSection[] = [
    { title: "Ticket Categories", items: cats },
    { title: "Ticket Priorities", items: priorities },
    { title: "User Roles", items: roles },
    { title: "Departments", items: depts },
    { title: "Job Titles", items: titles },
    { title: "Locations", items: locs },
    { title: "Equipment Catalog", items: equipment },
    { title: "Software Catalog", items: software },
    { title: "KB Categories", items: kbCats },
  ];

  return (
    <div className="flex flex-col gap-[var(--space-6)]">
      <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)]">Lookup Tables</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--space-4)]">
        {sections.map((section) => (
          <Card key={section.title} padded={false}>
            <CardHeader title={section.title} />
            <CardBody>
              {section.items.length === 0 ? (
                <p className="text-[var(--text-sm)] text-[var(--color-text-muted)]">No entries.</p>
              ) : (
                <ul className="divide-y divide-[var(--color-border)]">
                  {section.items.map((item) => (
                    <li key={item.id} className="flex items-center justify-between py-[var(--space-2)] text-[var(--text-sm)]">
                      <span className={item.isActive === 0 ? "text-[var(--color-text-muted)] line-through" : "text-[var(--color-text)]"}>
                        {item.name}
                      </span>
                      <span className="text-[var(--text-xs)] text-[var(--color-text-muted)]">#{item.id}</span>
                    </li>
                  ))}
                </ul>
              )}
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}
