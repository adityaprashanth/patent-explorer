import pandas as pd
import sqlite3
import os

INPUT_CSV = 'combined_patents.csv'

DATABASE_FILE = 'patents.db'

TABLE_NAME = 'patents'

def create_sqlite_database():
    """
    Reads data from a CSV file and loads it into a new SQLite database table.
    """
    if not os.path.exists(INPUT_CSV):
        print(f"ERROR: The input file '{INPUT_CSV}' was not found. Please run the process_data.py script first.")
        return

    print(f"Reading data from '{INPUT_CSV}'...")
    df = pd.read_csv(INPUT_CSV)

    print(f"Creating database '{DATABASE_FILE}' and table '{TABLE_NAME}'...")

    conn = sqlite3.connect(DATABASE_FILE)

    df.to_sql(TABLE_NAME, conn, if_exists='replace', index=False)

    conn.close()

    print(f"\nSuccess! The database '{DATABASE_FILE}' has been created with all your patent data.")

if __name__ == "__main__":
    create_sqlite_database()