const CUSTOMERS_STORAGE_KEY = "fastfood_customers_v1";

const DEFAULT_CUSTOMERS = [
    { id: "CUS001", name: "Kasun Perera", phone: "0771234567", address: "Colombo 05", ordersCount: 1 }
];

function loadCustomers() {
    try {
        const raw = localStorage.getItem(CUSTOMERS_STORAGE_KEY);
        if (!raw) {
            localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(DEFAULT_CUSTOMERS));
            return DEFAULT_CUSTOMERS.map(c => ({ ...c }));
        }
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : DEFAULT_CUSTOMERS.map(c => ({ ...c }));
    } catch {
        return DEFAULT_CUSTOMERS.map(c => ({ ...c }));
    }
}

let customers = loadCustomers();

function saveCustomers() {
    localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(customers));
}

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function suggestNextCustomerId() {
    const idInput = document.getElementById("custIdInput");
    if (!idInput) return;

    let maxNum = 0;
    customers.forEach(c => {
        const match = String(c.id || "").toUpperCase().match(/^CUS(\d+)$/);
        if (match) {
            const num = parseInt(match[1], 10);
            if (num > maxNum) maxNum = num;
        }
    });

    idInput.value = `CUS${String(maxNum + 1).padStart(3, "0")}`;
}

function renderCustomersTable() {
    const tbody = document.getElementById("customers-tbody");
    const badge = document.getElementById("customer-total-badge");
    if (!tbody) return;

    if (badge) {
        badge.innerText = `${customers.length} ${customers.length === 1 ? "Customer" : "Customers"}`;
    }

    if (customers.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center py-4 text-muted">No customers saved yet.</td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = customers.map((c, idx) => {
        const ordersCount = Number(c.ordersCount || 0);
        const eligible = ordersCount > 0;
        const badgeHtml = eligible
            ? `<span class="badge bg-success">Eligible (25% OFF)</span>`
            : `<span class="badge bg-secondary">Order &gt; Rs.3,000</span>`;

        return `
            <tr>
                <td><strong>${escapeHtml(c.id)}</strong></td>
                <td>${escapeHtml(c.name)}</td>
                <td>${escapeHtml(c.phone)}</td>
                <td>${escapeHtml(c.address)}</td>
                <td>${ordersCount}</td>
                <td>${badgeHtml}</td>
                <td>
                    <button type="button" class="btn btn-sm btn-outline-danger" onclick="deleteCustomer(${idx})">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join("");
}

function deleteCustomer(index) {
    if (!customers[index]) return;
    const target = customers[index];

    Swal.fire({
        title: "Delete Customer?",
        text: `Remove ${target.name} (${target.id})?`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#dc2626",
        cancelButtonColor: "#6c757d",
        confirmButtonText: "Yes, Delete"
    }).then((result) => {
        if (result.isConfirmed) {
            customers.splice(index, 1);
            saveCustomers();
            renderCustomersTable();
            suggestNextCustomerId();
            showToast("Customer deleted.");
        }
    });
}

function showToast(message) {
    const msgEl = document.getElementById("toast-message");
    const toastEl = document.getElementById("orderToast");
    if (!msgEl || !toastEl) return;
    msgEl.innerText = message;
    const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2000 });
    toast.show();
}

const addCustomerForm = document.getElementById("addCustomerForm");
if (addCustomerForm) {
    addCustomerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const id = (document.getElementById("custIdInput")?.value || "").trim().toUpperCase();
        const name = (document.getElementById("custNameInput")?.value || "").trim();
        const phone = (document.getElementById("custPhoneInput")?.value || "").trim();
        const address = (document.getElementById("custAddressInput")?.value || "").trim();

        if (!id || !name || !phone || !address) {
            Swal.fire({
                title: "Missing Fields",
                text: "Please complete all customer details.",
                icon: "warning",
                confirmButtonColor: "#dc2626"
            });
            return;
        }

        if (customers.some(c => String(c.id).toUpperCase() === id)) {
            Swal.fire({
                title: "Duplicate ID",
                text: `Customer ID ${id} already exists.`,
                icon: "error",
                confirmButtonColor: "#dc2626"
            });
            return;
        }

        customers.push({
            id,
            name,
            phone,
            address,
            ordersCount: 0
        });

        saveCustomers();
        renderCustomersTable();
        addCustomerForm.reset();
        suggestNextCustomerId();
        showToast(`Saved customer ${id} - ${name}`);
    });
}

renderCustomersTable();
suggestNextCustomerId();
