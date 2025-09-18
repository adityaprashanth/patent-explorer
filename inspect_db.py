import sqlite3

DATABASE_FILE = 'backend/patents.db'
TABLE_NAME = 'patents'

def inspect_table_schema():
    """Connects to the database and prints the table's schema."""
    print(f"--- Inspecting Table '{TABLE_NAME}' in '{DATABASE_FILE}' ---")
    try:
        conn = sqlite3.connect(DATABASE_FILE)
        cursor = conn.cursor()

        cursor.execute(f"PRAGMA table_info({TABLE_NAME});")
        
        columns = cursor.fetchall()

        if not columns:
            print(f"Table '{TABLE_NAME}' not found or is empty.")
        else:
            print("Found Columns:")

            for col in columns:
                print(f"  -> {col[1]}")

    except Exception as e:
        print(f"An error occurred: {e}")
    finally:
        if conn:
            conn.close()

if __name__ == "__main__":
    inspect_table_schema()