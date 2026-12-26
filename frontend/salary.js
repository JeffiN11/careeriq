// CareerIQ Salary Intelligence
// All records are fictional demonstration data.

const salaryData = [
    ["Software Developer", "Ontario", "Entry", 65000],
    ["Software Developer", "Ontario", "Mid", 85000],
    ["Software Developer", "Ontario", "Senior", 110000],
    ["Data Scientist", "Ontario", "Entry", 75000],
    ["Data Scientist", "Ontario", "Mid", 95000],
    ["Data Scientist", "Ontario", "Senior", 125000],
    ["Data Analyst", "Ontario", "Entry", 58000],
    ["Data Analyst", "Ontario", "Mid", 75000],
    ["IT Support Specialist", "Ontario", "Entry", 48000],
    ["IT Support Specialist", "Ontario", "Mid", 62000],
    ["Business Analyst", "Ontario", "Entry", 60000],
    ["Business Analyst", "Ontario", "Senior", 100000],

    ["Software Developer", "British Columbia", "Mid", 90000],
    ["Software Developer", "British Columbia", "Senior", 115000],
    ["Data Scientist", "British Columbia", "Mid", 98000],
    ["Data Scientist", "British Columbia", "Senior", 120000],
    ["Data Analyst", "British Columbia", "Entry", 60000],
    ["IT Support Specialist", "British Columbia", "Entry", 50000],
    ["Business Analyst", "British Columbia", "Mid", 80000],

    ["Software Developer", "Alberta", "Mid", 82000],
    ["Data Scientist", "Alberta", "Senior", 112000],
    ["Data Analyst", "Alberta", "Mid", 72000],
    ["IT Support Specialist", "Alberta", "Entry", 52000],
    ["Business Analyst", "Alberta", "Mid", 78000],

    ["Software Developer", "Quebec", "Mid", 78000],
    ["Data Scientist", "Quebec", "Mid", 88000],
    ["Data Analyst", "Quebec", "Entry", 55000],
    ["IT Support Specialist", "Quebec", "Entry", 45000],
    ["Business Analyst", "Quebec", "Mid", 70000]

].map(([occupation, province, experience, salary]) => ({
    occupation,
    province,
    experience,
    salary
}));

let currentData = [...salaryData];

const $ = id => document.getElementById(id);


// Currency formatting

function formatCurrency(value) {
    return new Intl.NumberFormat("en-CA", {
        style: "currency",
        currency: "CAD",
        maximumFractionDigits: 0
    }).format(value);
}


// Statistical calculations

function mean(values) {
    return values.length
        ? values.reduce((sum, value) => sum + value, 0)
            / values.length
        : 0;
}

function median(values) {
    if (!values.length) return 0;

    const sorted = [...values].sort((a, b) => a - b);
    const middle = Math.floor(sorted.length / 2);

    return sorted.length % 2
        ? sorted[middle]
        : (sorted[middle - 1] + sorted[middle]) / 2;
}


// Update statistics

function updateStatistics(data) {
    const values = data.map(item => item.salary);

    const stats = {
        "average-salary": mean(values),
        "highest-salary": Math.max(...values),
        "lowest-salary": Math.min(...values),
        "median-salary": median(values)
    };

    Object.entries(stats).forEach(([id, value]) => {
        $(id).textContent = values.length
            ? formatCurrency(value)
            : "N/A";
    });
}


// Group records

function groupData(data, key) {
    const groups = new Map();

    data.forEach(item => {
        const name = item[key];

        if (!groups.has(name)) {
            groups.set(name, []);
        }

        groups.get(name).push(item.salary);
    });

    return [...groups.entries()]
        .map(([name, values]) => ({
            name,
            average: mean(values)
        }))
        .sort((a, b) => b.average - a.average);
}


// Create charts

function updateChart(data, key, containerId) {
    const container = $(containerId);
    container.replaceChildren();

    if (!data.length) {
        container.textContent = "No matching records.";
        return;
    }

    const groups = groupData(data, key);
    const max = Math.max(...groups.map(g => g.average));

    groups.forEach(group => {
        const row = document.createElement("div");
        row.className = "salary-chart-row";

        const label = document.createElement("div");
        label.className = "salary-chart-label";

        const name = document.createElement("span");
        name.textContent = group.name;

        const value = document.createElement("span");
        value.className = "salary-chart-value";
        value.textContent = formatCurrency(group.average);

        label.append(name, value);

        const track = document.createElement("div");
        track.className = "salary-chart-track";

        const bar = document.createElement("div");
        bar.className = "salary-chart-bar";
        bar.style.width = (group.average / max * 100) + "%";

        track.appendChild(bar);
        row.append(label, track);
        container.appendChild(row);
    });
}


// Update salary table

function updateTable(data) {
    const table = $("salary-table");
    table.replaceChildren();

    if (!data.length) {
        const cell = table.insertRow().insertCell();
        cell.colSpan = 4;
        cell.className = "empty-state";
        cell.textContent = "No matching salary records.";
        return;
    }

    [...data]
        .sort((a, b) => b.salary - a.salary)
        .forEach(item => {
            const row = table.insertRow();

            row.insertCell().textContent = item.occupation;
            row.insertCell().textContent = item.province;

            const experienceCell = row.insertCell();
            const badge = document.createElement("span");

            badge.className =
                "experience-label experience-" +
                item.experience.toLowerCase();

            badge.textContent = item.experience;
            experienceCell.appendChild(badge);

            row.insertCell().textContent =
                formatCurrency(item.salary);
        });
}


// Refresh page

function updatePage(data) {
    currentData = [...data];

    updateStatistics(data);
    updateChart(data, "occupation", "occupation-chart");
    updateChart(data, "province", "province-chart");
    updateChart(data, "experience", "experience-chart");
    updateTable(data);

    $("filter-message").textContent =
        `Showing ${data.length} of ${salaryData.length} sample records.`;

    $("download-csv").disabled = !data.length;
}


// Apply filters

function applyFilters() {
    const keys = ["province", "occupation", "experience"];

    const filtered = salaryData.filter(item =>
        keys.every(key =>
            $(key).value === "all" ||
            item[key] === $(key).value
        )
    );

    updatePage(filtered);
}


// Reset filters

function resetFilters() {
    ["province", "occupation", "experience"].forEach(id => {
        $(id).value = "all";
    });

    updatePage(salaryData);
}


// Download CSV

function downloadCSV() {
    if (!currentData.length) return;

    const rows = [
        ["Occupation", "Province", "Experience",
         "Annual Salary CAD", "Data Type"],

        ...currentData.map(item => [
            item.occupation,
            item.province,
            item.experience,
            item.salary,
            "Fictional demonstration data"
        ])
    ];

    const csv = rows.map(row =>
        row.map(value =>
            '"' + String(value).replace(/"/g, '""') + '"'
        ).join(",")
    ).join("\r\n");

    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "careeriq_sample_salary_data.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}


// Initialize

document.addEventListener("DOMContentLoaded", () => {
    updatePage(salaryData);

    $("apply-filters").addEventListener("click", applyFilters);
    $("reset-filters").addEventListener("click", resetFilters);
    $("download-csv").addEventListener("click", downloadCSV);

    console.log("CareerIQ salary page loaded successfully!");
});
