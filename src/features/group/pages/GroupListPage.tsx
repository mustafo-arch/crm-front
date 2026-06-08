import React, { useEffect, useState } from "react";
import { groupsApi } from "../api/groups.api";
import { roomsApi } from "../../room/api/rooms.api";
import type { Group, GroupModuleRoom } from "../types/groups.types";
import { CreateGroupModal } from "../components/CreateGroupModal";
import { UpdateGroupModal } from "../components/UpdateGroupModal";

export const GroupListPage = () => {
  const [groups, setGroups] = useState<Group[]>([]);
  const [rooms, setRooms] = useState<GroupModuleRoom[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Filtrlar va qidiruv statelari
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "active" | "inactive"
  >("active");
  const [patternFilter, setPatternFilter] = useState<"all" | "ODD" | "EVEN">(
    "all",
  );
  const [roomFilter, setRoomFilter] = useState<string>("all");

  // Modallarni boshqarish statelari
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState<boolean>(false);
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);

  // src/features/group/pages/GroupListPage.tsx

  const fetchGroupData = async () => {
    setLoading(true);
    try {
      // 32-qatorni va undan keyingi qismini mana bunday o'zgartir:
      const roomsRes = await roomsApi.getAll([]);
      console.log("LOG: Xonalar API javobi:", roomsRes);

      // roomsRes to'g'ridan-to'g'ri array ekan, shuning uchun shunchaki tekshiramiz
      if (Array.isArray(roomsRes)) {
        setRooms(roomsRes as GroupModuleRoom[]);
      } else {
        console.warn("LOG: Kutilgan formatda xonalar kelmadi");
      }

      // Guruhlar qismi...
      const groupsRes = await groupsApi.getAll({
        /* ... */
      });
      console.log("LOG: Guruhlar API javobi:", groupsRes);

      // Agar guruhlar kelsa, bittasini log qilib ko'ramiz
      if (groupsRes.items.length > 0) {
        console.log(
          "LOG: Birinchi guruhning roomId'si:",
          groupsRes.items[0].roomId,
        );
      }
    } catch (err: unknown) {
      console.error("LOG: Xatolik:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchGroupData();
  }, [searchTerm, statusFilter, patternFilter, roomFilter]);

  // Arxivlash mantig'i
  const handleArchiveGroup = async (id: string, name: string) => {
    const reason = window.prompt(
      `"${name}" guruhini arxivlash sababini kiriting (ixtiyoriy):`,
    );
    if (reason === null) return;

    try {
      await groupsApi.remove(id, reason.trim() || undefined);
      fetchGroupData();
    } catch (err: unknown) {
      console.error("Arxivlashda xatolik:", err);
      alert("Guruhni arxivlashda xatolik yuz berdi.");
    }
  };

  // Qayta faollashtirish mantig'i
  const handleActivateGroup = async (id: string, name: string) => {
    if (window.confirm(`"${name}" guruhini qayta faollashtirmoqchimisiz?`)) {
      try {
        await groupsApi.update(id, { isActive: true });
        fetchGroupData();
      } catch (err: unknown) {
        console.error("Faollashtirishda xatolik:", err);
        alert("Guruhni faollashtirishda xatolik yuz berdi.");
      }
    }
  };

  const handleEditClick = (group: Group) => {
    setSelectedGroup(group);
    setIsUpdateModalOpen(true);
  };

  const getRoomName = (roomId: string | null): string => {
    if (!roomId) return "Biriktirilmagan";
    const room = rooms.find((r) => r.id === roomId);
    return room ? room.name : "Xona topilmadi";
  };

  return (
    <div style={styles.container}>
      <div style={styles.headerRow}>
        <h2 style={styles.pageTitle}>👥 Guruhlar nazorati</h2>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          style={styles.addBtn}
        >
          + Yangi guruh ochish
        </button>
      </div>

      <div style={styles.filterRow}>
        <input
          type="text"
          placeholder="Guruh nomi bo'yicha qidirish..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value as "all" | "active" | "inactive")
          }
          style={styles.selectInput}
        >
          <option value="all">🌐 Barcha holatlar</option>
          <option value="active">🟢 Faol guruhlar</option>
          <option value="inactive">🔴 Arxivlangan guruhlar</option>
        </select>

        <select
          value={patternFilter}
          onChange={(e) =>
            setPatternFilter(e.target.value as "all" | "ODD" | "EVEN")
          }
          style={styles.selectInput}
        >
          <option value="all">📅 Barcha kunlar</option>
          <option value="ODD">📅 Toq kunlar (ODD)</option>
          <option value="EVEN">📅 Juft kunlar (EVEN)</option>
        </select>

        <select
          value={roomFilter}
          onChange={(e) => setRoomFilter(e.target.value)}
          style={styles.selectInput}
        >
          <option value="all">🏢 Barcha xonalar</option>
          {rooms.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
      </div>

      {error && <div style={styles.errorBox}>{error}</div>}

      {/* JADVAL */}
      {loading ? (
        <div style={styles.loadingText}>Yuklanmoqda...</div>
      ) : (
        <div style={styles.tableCard}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.thRow}>
                <th style={styles.th}>Guruh Nomi</th>
                <th style={styles.th}>Xona</th>
                <th style={styles.th}>Kunlar tartibi</th>
                <th style={styles.th}>Dars Vaqti</th>
                <th style={styles.th}>Sig'im / Narx</th>
                <th style={styles.th}>Holati</th>
                <th style={styles.th}>Amallar</th>
              </tr>
            </thead>
            <tbody>
              {groups.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    style={{
                      ...styles.td,
                      textAlign: "center",
                      color: "#9ca3af",
                    }}
                  >
                    Guruhlar topilmadi.
                  </td>
                </tr>
              ) : (
                groups.map((g) => (
                  <tr key={g.id} style={styles.tr}>
                    <td
                      style={{
                        ...styles.td,
                        fontWeight: 600,
                        color: "#111827",
                      }}
                    >
                      {g.name}
                    </td>
                    <td style={styles.td}>🏫 {getRoomName(g.roomId)}</td>
                    <td style={styles.td}>
                      <span
                        style={
                          g.daysPattern === "ODD"
                            ? styles.badgeOdd
                            : styles.badgeEven
                        }
                      >
                        {g.daysPattern === "ODD"
                          ? "Dush-Chor-Jum"
                          : "Sesh-Pay-Shan"}
                      </span>
                    </td>
                    <td
                      style={{
                        ...styles.td,
                        fontFamily: "monospace",
                        fontWeight: 600,
                      }}
                    >
                      🕒 {g.startTime} - {g.endTime}
                    </td>
                    <td style={styles.td}>
                      👥 {g.capacity} kishi <br />
                      <span style={{ fontSize: "12px", color: "#6b7280" }}>
                        💰 {Number(g.monthlyFee).toLocaleString("fr-FR")} so'm
                      </span>
                    </td>
                    <td style={styles.td}>
                      {g.isActive ? (
                        <span style={styles.badgeActive}>Faol</span>
                      ) : (
                        <div
                          style={{ display: "flex", flexDirection: "column" }}
                        >
                          <span style={styles.badgeInactive}>Arxivda</span>
                          {g.deactivateReason && (
                            <span
                              style={styles.reasonText}
                              title={g.deactivateReason}
                            >
                              Sabab: {g.deactivateReason}
                            </span>
                          )}
                        </div>
                      )}
                    </td>
                    <td style={styles.td}>
                      <div style={styles.actionGroup}>
                        <button
                          onClick={() => handleEditClick(g)}
                          style={styles.editBtn}
                        >
                          ✏️ Tahrirlash
                        </button>

                        {g.isActive ? (
                          <button
                            onClick={() => handleArchiveGroup(g.id, g.name)}
                            style={styles.deleteBtn}
                          >
                            Arxivlash 🗑️
                          </button>
                        ) : (
                          <button
                            onClick={() => handleActivateGroup(g.id, g.name)}
                            style={styles.restoreBtn}
                          >
                            Tiklash 🔄
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <CreateGroupModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={fetchGroupData}
        rooms={rooms}
      />

      <UpdateGroupModal
        isOpen={isUpdateModalOpen}
        onClose={() => {
          setIsUpdateModalOpen(false);
          setSelectedGroup(null);
        }}
        onSuccess={fetchGroupData}
        group={selectedGroup}
        rooms={rooms}
      />
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: "24px",
    fontFamily: "sans-serif",
    backgroundColor: "#f9fafb",
    minHeight: "100vh",
  },
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  pageTitle: { fontSize: "22px", fontWeight: 700, color: "#1f2937", margin: 0 },
  addBtn: {
    padding: "10px 18px",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: 600,
  },
  filterRow: {
    display: "flex",
    gap: "12px",
    marginBottom: "20px",
    flexWrap: "wrap",
  },
  searchInput: {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
    width: "100%",
    maxWidth: "260px",
    outline: "none",
  },
  selectInput: {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
    outline: "none",
    cursor: "pointer",
    backgroundColor: "#fff",
  },
  tableCard: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
    border: "1px solid #e5e7eb",
    overflow: "hidden",
  },
  table: { width: "100%", borderCollapse: "collapse", textAlign: "left" },
  thRow: { backgroundColor: "#f9fafb", borderBottom: "1px solid #e5e7eb" },
  th: {
    padding: "14px 16px",
    fontSize: "13px",
    fontWeight: 600,
    color: "#4b5563",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
  tr: {
    borderBottom: "1px solid #e5e7eb",
    transition: "background-color 0.2s",
  },
  td: {
    padding: "14px 16px",
    fontSize: "14px",
    color: "#374151",
    verticalAlign: "middle",
  },
  actionGroup: { display: "flex", gap: "6px" },
  editBtn: {
    padding: "6px 12px",
    backgroundColor: "#f3f4f6",
    border: "1px solid #d1d5db",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
    color: "#374151",
  },
  deleteBtn: {
    padding: "6px 12px",
    backgroundColor: "#fee2e2",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
    color: "#dc2626",
    fontWeight: 500,
  },
  restoreBtn: {
    padding: "6px 12px",
    backgroundColor: "#def7ec",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
    color: "#03543f",
    fontWeight: 500,
  },
  loadingText: {
    textAlign: "center",
    padding: "40px",
    fontSize: "16px",
    color: "#6b7280",
  },
  errorBox: {
    padding: "12px",
    backgroundColor: "#fee2e2",
    color: "#dc2626",
    borderRadius: "8px",
    marginBottom: "16px",
    fontSize: "14px",
  },
  badgeActive: {
    padding: "4px 10px",
    backgroundColor: "#def7ec",
    color: "#03543f",
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: 600,
  },
  badgeInactive: {
    padding: "4px 10px",
    backgroundColor: "#fde8e8",
    color: "#9b1c1c",
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: 600,
  },
  badgeOdd: {
    padding: "4px 8px",
    backgroundColor: "#e0f2fe",
    color: "#0369a1",
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: 600,
  },
  badgeEven: {
    padding: "4px 8px",
    backgroundColor: "#f3e8ff",
    color: "#6b21a8",
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: 600,
  },
  reasonText: {
    fontSize: "11px",
    color: "#9b1c1c",
    marginTop: "2px",
    maxWidth: "150px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
};
