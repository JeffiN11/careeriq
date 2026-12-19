
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">

    <title>CareerIQ | Dashboard</title>

    <link rel="stylesheet" href="../dashboard.css">

    <script src="../dashboard.js" defer></script>
</head>

<body>

    <div class="dashboard-layout">

        <!-- Sidebar -->

        <aside class="sidebar">

            <a href="../index.html" class="logo">
                Career<span>IQ</span>
            </a>

            <p class="menu-heading">WORKSPACE</p>

            <nav class="sidebar-nav">

                <a href="dashboard.html" class="active">
                    📊 Dashboard
                </a>

                <a href="#market-trends">
                    📈 Market Trends
                </a>

                <a href="#salary-overview">
                    💰 Salary Insights
                </a>

                <a href="#career-overview">
                    💼 Explore Careers
                </a>

                <a href="#ai-guide">
                    🤖 AI Career Guide
                </a>

                <a href="../index.html">
                    🏠 Back to Home
                </a>

            </nav>

        </aside>

        <!-- Main Dashboard -->

        <main class="main-content">

            <header class="dashboard-header">

                <div>
                    <h1>Career Dashboard</h1>

                    <p>
                        Explore the Canadian labour market
                    </p>
                </div>

                <span class="sample-badge">
                    Demo Data
                </span>

            </header>

            <!-- Filters -->

            <section class="filters">

                <div class="filter-group">

                    <label for="province">
                        Province
                    </label>

                    <select id="province">
                        <option value="all">
                            All Provinces
                        </option>

                        <option value="ontario">
                            Ontario
                        </option>

                        <option value="quebec">
                            Quebec
                        </option>

                        <option value="bc">
                            British Columbia
                        </option>

                        <option value="alberta">
                            Alberta
                        </option>
                    </select>

                </div>

                <div class="filter-group">

                    <label for="occupation">
                        Occupation
                    </label>

                    <select id="occupation">

                        <option value="all">
                            All Occupations
                        </option>

                        <option value="software">
                            Software Development
                        </option>

                        <option value="data">
                            Data Science
                        </option>

                        <option value="support">
                            IT Support
                        </option>

                    </select>

                </div>

                <button id="apply-filters">
                    Apply Filters
                </button>

            </section>

            <p id="filter-message" aria-live="polite">
                Showing all sample records.
            </p>

            <!-- Statistics Cards -->

            <section class="stats-grid">

                <article class="stat-card">

                    <span class="stat-icon">💼</span>

                    <h3>Job Opportunities</h3>

                    <h2 id="total-jobs">0</h2>

                    <p>Sample job openings</p>

                </article>

                <article class="stat-card">

                    <span class="stat-icon">💰</span>

                    <h3>Average Salary</h3>

                    <h2 id="average-salary">$0</h2>

                    <p>Annual salary in CAD</p>

                </article>

                <article class="stat-card">

                    <span class="stat-icon">📈</span>

                    <h3>Market Growth</h3>

                    <h2 id="market-growth">0%</h2>

                    <p>Illustrative growth rate</p>

                </article>

                <article class="stat-card">

                    <span class="stat-icon">💻</span>

                    <h3>Occupations</h3>

                    <h2 id="occupation-count">0</h2>

                    <p>Occupations in selection</p>

                </article>

            </section>

            <!-- Market Trends -->

            <section class="panel" id="market-trends">

                <h2>Job Opportunities by Occupation</h2>

                <p class="panel-description">
                    Illustrative job opening distribution
                </p>

                <div id="job-chart"></div>

            </section>

            <!-- Salary Overview -->

            <section class="panel" id="salary-overview">

                <h2>Salary Overview</h2>

                <p class="panel-description">
                    Sample annual salary comparison
                </p>

                <div id="salary-chart"></div>

            </section>

            <!-- Career Table -->

            <section class="panel" id="career-overview">

                <h2>Career Opportunities</h2>

                <div class="table-wrapper">

                    <table>

                        <thead>
                            <tr>
                                <th>Occupation</th>
                                <th>Province</th>
                                <th>Annual Salary</th>
                                <th>Job Openings</th>
                            </tr>
                        </thead>

                        <tbody id="career-table">
                        </tbody>

                    </table>

                </div>

            </section>

            <!-- AI Career Guide -->

            <section class="panel" id="ai-guide">

                <h2>AI Career Guide</h2>

                <p class="panel-description">
                    Personalized career recommendations
                    will be available after our AI model
                    and backend are implemented.
                </p>

            </section>

            <footer>
                CareerIQ | Development Dashboard
                <br>
                All statistics are fictional demonstration data.
            </footer>

        </main>

    </div>

</body>
</html>
