
// CareerIQ Dashboard
// Fictional sample data for development only

const careerData = [
    {
        occupation: "software",
        title: "Software Developer",
        province: "ontario",
        location: "Ontario",
        salary: 85000,
        jobs: 2400,
        growth: 5.2
    },
    {
        occupation: "data",
        title: "Data Scientist",
        province: "ontario",
        location: "Ontario",
        salary: 95000,
        jobs: 1200,
        growth: 6.4
    },
    {
        occupation: "support",
        title: "IT Support Specialist",
        province: "ontario",
        location: "Ontario",
        salary: 55000,
        jobs: 1800,
        growth: 3.1
    },
    {
        occupation: "software",
        title: "Software Developer",
        province: "bc",
        location: "British Columbia",
        salary: 88000,
        jobs: 1600,
        growth: 4.8
    },
    {
        occupation: "data",
        title: "Data Scientist",
        province: "bc",
        location: "British Columbia",
        salary: 92000,
        jobs: 800,
        growth: 5.5
    },
    {
        occupation: "support",
        title: "IT Support Specialist",
        province: "alberta",
        location: "Alberta",
        salary: 58000,
        jobs: 950,
        growth: 3.6
    },
    {
        occupation: "software",
        title: "Software Developer",
        province: "quebec",
        location: "Quebec",
        salary: 78000,
        jobs: 1400,
        growth: 4.3
    },
    {
        occupation: "data",
        title: "Data Scientist",
        province: "alberta",
        location: "Alberta",
        salary: 89000,
        jobs: 650,
        growth: 5.1
    }
];


// Format numbers as Canadian currency

function formatCurrency(amount) {

    return new Intl.NumberFormat("en-CA", {
        style: "currency",
        currency: "CAD",
        maximumFractionDigits: 0
    }).format(amount);

}


// Update statistics cards

function updateStatistics(data) {

    const totalJobs = data.reduce(
        (total, item) => total + item.jobs, 0
    );

    const averageSalary = data.length
        ? data.reduce(
            (total, item) => total + item.salary, 0
        ) / data.length
        : 0;

    const averageGrowth = data.length
        ? data.reduce(
            (total, item) => total + item.growth, 0
        ) / data.length
        : 0;

    const occupations = new Set(
        data.map(item => item.occupation)
    );

    document.getElementById("total-jobs")
        .textContent = totalJobs.toLocaleString("en-CA");

    document.getElementById("average-salary")
        .textContent = formatCurrency(averageSalary);

    document.getElementById("market-growth")
        .textContent = averageGrowth.toFixed(1) + "%";

    document.getElementById("occupation-count")
        .textContent = occupations.size;

}


// Group records by occupation

function groupByOccupation(data) {

    const groups = {};

    data.forEach(item => {

        if (!groups[item.occupation]) {

            groups[item.occupation] = {
                title: item.title,
                jobs: 0,
                salary: 0,
                count: 0
            };

        }

        groups[item.occupation].jobs += item.jobs;
        groups[item.occupation].salary += item.salary;
        groups[item.occupation].count += 1;

    });

    return Object.values(groups);

}


// Generate charts

function updateChart(data, containerId, type) {

    const container = document.getElementById(containerId);

    container.innerHTML = "";

    if (data.length === 0) {

        container.textContent = "No sample records found.";

        return;

    }

    const groups = groupByOccupation(data);

    const chartData = groups.map(group => ({
        title: group.title,
        value: type === "jobs"
            ? group.jobs
            : group.salary / group.count
    }));

    const maxValue = Math.max(
        ...chartData.map(item => item.value)
    );

    chartData.forEach(item => {

        const percentage = maxValue > 0
            ? (item.value / maxValue) * 100
            : 0;

        const row = document.createElement("div");

        row.className = "chart-row";

        const label = document.createElement("div");

        label.className = "chart-label";

        const title = document.createElement("span");

        title.textContent = item.title;

        const value = document.createElement("span");

        value.textContent = type === "salary"
            ? formatCurrency(item.value)
            : item.value.toLocaleString("en-CA");

        label.append(title, value);

        const track = document.createElement("div");

        track.className = "chart-track";

        const bar = document.createElement("div");

        bar.className = "chart-bar";

        bar.style.width = percentage + "%";

        track.appendChild(bar);

        row.append(label, track);

        container.appendChild(row);

    });

}


// Update career table

function updateTable(data) {

    const table = document.getElementById("career-table");

    table.innerHTML = "";

    if (data.length === 0) {

        const row = table.insertRow();

        const cell = row.insertCell();

        cell.colSpan = 4;

        cell.textContent = "No sample records found.";

        return;

    }

    data.forEach(item => {

        const row = table.insertRow();

        row.insertCell().textContent = item.title;

        row.insertCell().textContent = item.location;

        row.insertCell().textContent =
            formatCurrency(item.salary);

        row.insertCell().textContent =
            item.jobs.toLocaleString("en-CA");

    });

}


// Refresh the entire dashboard

function updateDashboard(data) {

    updateStatistics(data);

    updateChart(data, "job-chart", "jobs");

    updateChart(data, "salary-chart", "salary");

    updateTable(data);

}


// Filter records

function applyFilters() {

    const province = document
        .getElementById("province").value;

    const occupation = document
        .getElementById("occupation").value;

    const filteredData = careerData.filter(item => {

        const provinceMatch =
            province === "all" ||
            item.province === province;

        const occupationMatch =
            occupation === "all" ||
            item.occupation === occupation;

        return provinceMatch && occupationMatch;

    });

    updateDashboard(filteredData);

    document.getElementById("filter-message")
        .textContent =
        `Showing ${filteredData.length} sample records.`;

}


// Initialize dashboard

document.addEventListener("DOMContentLoaded", function () {

    updateDashboard(careerData);

    document.getElementById("apply-filters")
        .addEventListener("click", applyFilters);

    console.log("CareerIQ dashboard loaded successfully!");

});
