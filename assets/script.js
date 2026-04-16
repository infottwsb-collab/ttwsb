
const committeeMembers = [
  { name: "President Name Here", role: "President", institution: "Institution Name", phone: "01516141570", email: "tvettrainerswelfaresociety.bd@gmail.com" },
  { name: "General Secretary Name Here", role: "General Secretary", institution: "Institution Name", phone: "01516141570", email: "tvettrainerswelfaresociety.bd@gmail.com" },
  { name: "Vice President Name Here", role: "Vice President", institution: "Institution Name", phone: "01516141570", email: "tvettrainerswelfaresociety.bd@gmail.com" },
  { name: "Organizing Secretary Name Here", role: "Organizing Secretary", institution: "Institution Name", phone: "01516141570", email: "tvettrainerswelfaresociety.bd@gmail.com" },
  { name: "Finance Secretary Name Here", role: "Finance Secretary", institution: "Institution Name", phone: "01516141570", email: "tvettrainerswelfaresociety.bd@gmail.com" },
  { name: "Committee Member Name Here", role: "Member", institution: "Institution Name", phone: "01516141570", email: "tvettrainerswelfaresociety.bd@gmail.com" }
];

const grid = document.getElementById("memberGrid");
if (grid) {
  grid.innerHTML = committeeMembers.map(member => `
    <div class="member-card">
      <span class="role">${member.role}</span>
      <h3>${member.name}</h3>
      <p><strong>Institution:</strong> ${member.institution}</p>
      <p><strong>Phone:</strong> ${member.phone}</p>
      <p><strong>Email:</strong> ${member.email}</p>
    </div>
  `).join("");
}
