# Patent Search Explorer

A full-stack web application designed to search and explore a custom dataset of over 150,000 Indian patent records. This project demonstrates a complete development lifecycle, from raw data processing to a polished, responsive user interface.

---

## 🚀 Features

* **Dynamic Search:** Search the entire patent database with case-insensitive, real-time results.
* **Data Processing Pipeline:** Includes Python scripts to consolidate, clean, and load raw CSV data into a structured SQL database.
* **Pagination:** Intelligently handles large result sets by breaking them into easy-to-navigate pages.
* **Loading States:** Provides a smooth user experience by showing a loading indicator during API calls.
* **Responsive Design:** A professional, two-column layout that adapts to smaller screen sizes for a seamless experience on any device.

## 🛠️ Tech Stack

* **Front-End:** React.js, JavaScript (ES6+), CSS3, `react-icons`
* **Back-End:** Java, Spring Boot, Spring Web, JDBC
* **Database:** SQLite, SQL
* **Data Processing:** Python, Pandas
* **Build Tools & Environment:** Maven (for Java), npm (for React), WSL (Windows Subsystem for Linux)

## ⚙️ How to Run Locally

To get a local copy up and running, follow these simple steps.

### Prerequisites

* Java 11+
* Apache Maven
* Node.js and npm
* Python 3+ with Pandas library (`pip install pandas`)

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/patent-search-explorer.git](https://github.com/your-username/patent-search-explorer.git)
    cd patent-search-explorer
    ```
2.  **Run the Data Pipeline:**
    * (First, place your raw `.csv` patent files into the `/patent_data` folder).
    * Run the consolidation script:
        ```bash
        python3 process_data.py
        ```
    * Create the database:
        ```bash
        python3 create_database.py
        ```
3.  **Start the Back-End Server:**
    * Navigate to the back-end directory and run the Spring Boot application. The server will start on `http://localhost:8080`.
        ```bash
        cd backend
        mvn spring-boot:run
        ```
4.  **Start the Front-End Server:**
    * Open a **new terminal**, navigate to the front-end directory, install dependencies, and start the React app. It will open in your browser at `http://localhost:3000`.
        ```bash
        cd frontend
        npm install
        npm start
        ```

---