import pandas as pd
import os

INPUT_FOLDER = 'patent_data'
OUTPUT_FILE = 'combined_patents.csv'

def consolidate_csv_files():
    """
    Finds all CSV files in the input folder, combines them,
    and saves them as a single CSV file.
    """
    print(f"Starting data consolidation from folder: '{INPUT_FOLDER}'...")
    all_files_in_dir = os.listdir(INPUT_FOLDER)
    all_patent_data = []

    for filename in all_files_in_dir:
        if filename.lower().endswith('.csv'):
            file_path = os.path.join(INPUT_FOLDER, filename)
            print(f"  -> Reading {filename}...")
            
            try:
                df = pd.read_csv(file_path)
                all_patent_data.append(df)
            except Exception as e:
                print(f"    WARNING: Could not read {filename}. Error: {e}")

    if not all_patent_data:
        print("\nNo valid CSV files were found or read successfully. Exiting.")
        return

    print("\nCombining all valid files into a single dataset...")
    combined_df = pd.concat(all_patent_data, ignore_index=True)
    combined_df.to_csv(OUTPUT_FILE, index=False)
    
    print(f"\nSuccess! All data has been saved to '{OUTPUT_FILE}'.")
    print(f"Total patents processed: {len(combined_df)}")

if __name__ == "__main__":
    consolidate_csv_files()