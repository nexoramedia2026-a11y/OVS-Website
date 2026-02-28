document.addEventListener("DOMContentLoaded", () => {
    const enquiryTable = document.getElementById("enquiryTableBody");
    const searchInput = document.getElementById("adminSearch"); // Add this ID to your HTML input
    let allLeads = []; // Store leads locally for searching

    // 1. Fetch Data from Backend
    async function fetchEnquiries() {
        try {
            const response = await fetch('http://localhost:5000/api/enquiry');
            allLeads = await response.json();
            renderTable(allLeads);
        } catch (err) {
            console.error("Connection Error:", err);
            enquiryTable.innerHTML = `<tr><td colspan="7" style="text-align:center; color:red;">Backend Offline</td></tr>`;
        }
    }

    // 2. Render Table with Delete & Search Support
    function renderTable(data) {
        enquiryTable.innerHTML = "";
        data.slice().reverse().forEach((item, index) => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${new Date(item.createdAt).toLocaleDateString()}</td>
                <td><strong>${item.fullName || item['Full Name']}</strong></td>
                <td><span class="badge">${item.sourcePage}</span></td>
                <td>${item.phone}</td>
                <td><button class="view-btn" onclick="showMsg('${item.message}')">Msg</button></td>
                <td><button class="delete-btn" onclick="deleteLead('${item._id}')">🗑️</button></td>
            `;
            enquiryTable.appendChild(row);
        });
    }

    // 3. Search Functionality
    if(searchInput) {
        searchInput.addEventListener("input", (e) => {
            const term = e.target.value.toLowerCase();
            const filtered = allLeads.filter(l => 
                (l.fullName || l['Full Name']).toLowerCase().includes(term) || 
                l.phone.includes(term)
            );
            renderTable(filtered);
        });
    }

    // 4. Delete Functionality
    window.deleteLead = async (id) => {
        if(!confirm("Are you sure you want to delete this lead?")) return;
        
        try {
            const res = await fetch(`http://localhost:5000/api/enquiry/${id}`, { method: 'DELETE' });
            if(res.ok) fetchEnquiries(); // Refresh table
        } catch (err) { alert("Delete failed"); }
    };

    window.showMsg = (msg) => alert("Client Message:\n" + msg);

    fetchEnquiries();
});