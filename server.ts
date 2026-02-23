import express from "express";
import { createServer as createViteServer } from "vite";
import { addYears, differenceInYears, parseISO } from "date-fns";

const app = express();
app.use(express.json());
const PORT = 3000;

// --- Types & Mock Data ---

enum Dept {
  DCIESA = "DCIESA",
  JIESA = "JIESA",
  DEBOS = "DEBOS",
  SHIESA = "SHIESA",
  SOSIESA = "SOSIESA",
  EVANGELIZACAO = "Evangelização",
  OUVINTE = "Ouvinte"
}

enum Subgroup {
  PEQUENOS = "Pequenos (0-7)",
  CRESCIDOS = "Crescidos (8-11)",
  ADOLESCENTES = "Adolescentes (12-17)",
  NONE = "Nenhum"
}

enum Area {
  CENTRO = "Centro",
  ALVIARIO = "Alviário",
  KALONGOMBE = "Kalongombe",
  RUA_11 = "Rua 11",
  SICAR = "Sicar",
  BEREIA = "Bereia"
}

interface Member {
  id: string;
  fullName: string;
  fatherName?: string;
  motherName?: string;
  photo?: string;
  gender: "M" | "F";
  birthDate: string;
  maritalStatus: string;
  contact: string;
  address: string;
  dept: Dept;
  subgroup: Subgroup;
  area: Area;
  entryDate: string;
  baptismDate?: string;
  talents: string[];
  responsibleLeader?: string;
  status: "Ativo" | "Visitante" | "Ouvinte" | "Afastado";
  familyId?: string;
}

type TransactionType = "Dízimo" | "Donativo Voluntário" | "Oferta da Construção" | "Outro";

interface Transaction {
  id: string;
  memberId?: string;
  memberName?: string;
  amount: number;
  date: string;
  type: TransactionType;
  description?: string;
}

interface HistoryEntry {
  id: string;
  memberId: string;
  date: string;
  type: "TRANSFER" | "SUBGROUP_CHANGE" | "STATUS_CHANGE";
  description: string;
}

interface Commission {
  dept: Dept;
  responsible: string;
  viceResponsible: string;
  members: { memberId: string; role: string }[];
}

interface Meeting {
  id: string;
  dept: Dept;
  date: string;
  title: string;
  decisions: string;
  attendees: string[];
}

// In-memory "Database"
let members: Member[] = [
  {
    id: "1",
    fullName: "João Silva",
    gender: "M",
    birthDate: "2015-05-10",
    maritalStatus: "Solteiro",
    contact: "923000001",
    address: "Rua Principal, Centro",
    dept: Dept.DCIESA,
    subgroup: Subgroup.CRESCIDOS,
    area: Area.CENTRO,
    entryDate: "2020-01-01",
    talents: ["Canto"],
    status: "Ativo"
  },
  {
    id: "2",
    fullName: "Maria Antónia",
    gender: "F",
    birthDate: "2007-11-20",
    maritalStatus: "Solteiro",
    contact: "923000002",
    address: "Bairro Alviário",
    dept: Dept.DCIESA,
    subgroup: Subgroup.ADOLESCENTES,
    area: Area.ALVIARIO,
    entryDate: "2018-06-15",
    talents: ["Dança"],
    status: "Ativo"
  }
];

let history: HistoryEntry[] = [];
let commissions: Commission[] = Object.values(Dept).map(d => ({
  dept: d,
  responsible: "Líder Geral",
  viceResponsible: "Vice Líder",
  members: []
}));
let meetings: Meeting[] = [];
let transactions: Transaction[] = [
  { id: "t1", memberName: "João Silva", amount: 5000, date: new Date().toISOString(), type: "Dízimo", description: "Dízimo de Fevereiro" },
  { id: "t2", memberName: "Maria Antónia", amount: 2000, date: new Date().toISOString(), type: "Oferta da Construção" }
];

// --- Logic Helpers ---

const calculateSubgroup = (birthDate: string): { dept: Dept; subgroup: Subgroup } => {
  const age = differenceInYears(new Date(), parseISO(birthDate));
  
  if (age >= 18) {
    return { dept: Dept.JIESA, subgroup: Subgroup.NONE };
  }
  
  if (age <= 7) return { dept: Dept.DCIESA, subgroup: Subgroup.PEQUENOS };
  if (age <= 11) return { dept: Dept.DCIESA, subgroup: Subgroup.CRESCIDOS };
  return { dept: Dept.DCIESA, subgroup: Subgroup.ADOLESCENTES };
};

const processAutomations = () => {
  const now = new Date().toISOString();
  members = members.map(m => {
    const { dept: targetDept, subgroup: targetSubgroup } = calculateSubgroup(m.birthDate);
    
    if (m.dept === Dept.DCIESA || m.dept === Dept.JIESA) {
      if (m.dept !== targetDept || m.subgroup !== targetSubgroup) {
        const oldDept = m.dept;
        const oldSubgroup = m.subgroup;
        
        history.push({
          id: Math.random().toString(36).substr(2, 9),
          memberId: m.id,
          date: now,
          type: oldDept !== targetDept ? "TRANSFER" : "SUBGROUP_CHANGE",
          description: `Transição automática: ${oldDept} (${oldSubgroup}) -> ${targetDept} (${targetSubgroup})`
        });

        return { ...m, dept: targetDept, subgroup: targetSubgroup };
      }
    }
    return m;
  });
};

// --- API Routes ---

app.get("/api/members", (req, res) => {
  processAutomations();
  res.json(members);
});

app.post("/api/members", (req, res) => {
  const newMember = { ...req.body, id: Math.random().toString(36).substr(2, 9) };
  const { dept, subgroup } = calculateSubgroup(newMember.birthDate);
  newMember.dept = dept;
  newMember.subgroup = subgroup;
  members.push(newMember);
  res.status(201).json(newMember);
});

app.put("/api/members/:id", (req, res) => {
  const { id } = req.params;
  const index = members.findIndex(m => m.id === id);
  if (index !== -1) {
    members[index] = { ...members[index], ...req.body };
    res.json(members[index]);
  } else {
    res.status(404).json({ error: "Membro não encontrado" });
  }
});

app.get("/api/history", (req, res) => res.json(history));

app.get("/api/commissions", (req, res) => res.json(commissions));

app.post("/api/meetings", (req, res) => {
  const meeting = { ...req.body, id: Math.random().toString(36).substr(2, 9) };
  meetings.push(meeting);
  res.status(201).json(meeting);
});

app.get("/api/meetings", (req, res) => res.json(meetings));

// --- Transaction Routes ---
app.get("/api/transactions", (req, res) => res.json(transactions));

app.post("/api/transactions", (req, res) => {
  const transaction = { ...req.body, id: Math.random().toString(36).substr(2, 9) };
  transactions.push(transaction);
  res.status(201).json(transaction);
});

app.put("/api/transactions/:id", (req, res) => {
  const { id } = req.params;
  const index = transactions.findIndex(t => t.id === id);
  if (index !== -1) {
    transactions[index] = { ...transactions[index], ...req.body };
    res.json(transactions[index]);
  } else {
    res.status(404).json({ error: "Transação não encontrada" });
  }
});

app.get("/api/stats", (req, res) => {
  processAutomations();
  const { period } = req.query;
  
  let filteredMembers = [...members];
  let filteredHistory = [...history];
  
  const now = new Date();
  if (period === 'this_month') {
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    filteredHistory = history.filter(h => new Date(h.date) >= startOfMonth);
  } else if (period === 'this_year') {
    const startOfYear = new Date(now.getFullYear(), 0, 1);
    filteredHistory = history.filter(h => new Date(h.date) >= startOfYear);
  } else if (period === 'last_year') {
    const startOfLastYear = new Date(now.getFullYear() - 1, 0, 1);
    const endOfLastYear = new Date(now.getFullYear() - 1, 11, 31);
    filteredHistory = history.filter(h => {
      const d = new Date(h.date);
      return d >= startOfLastYear && d <= endOfLastYear;
    });
  }

  const stats = {
    total: filteredMembers.length,
    byDept: Object.values(Dept).reduce((acc, d) => ({ ...acc, [d]: filteredMembers.filter(m => m.dept === d).length }), {}),
    byArea: Object.values(Area).reduce((acc, a) => ({ ...acc, [a]: filteredMembers.filter(m => m.area === a).length }), {}),
    byAgeGroup: {
      crianças: filteredMembers.filter(m => m.dept === Dept.DCIESA).length,
      jovens: filteredMembers.filter(m => m.dept === Dept.JIESA).length,
      adultos: filteredMembers.filter(m => m.dept !== Dept.DCIESA && m.dept !== Dept.JIESA).length
    },
    transfers: filteredHistory.filter(h => h.type === "TRANSFER").length
  };
  res.json(stats);
});

// --- Vite Middleware ---
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
