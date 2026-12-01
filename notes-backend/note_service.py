import sqlite3
from pathlib import Path
from contextlib import closing

DB_PATH = Path(__file__).parent / "notes.db"

def search_note(keyword: str):
    with closing(sqlite3.connect(DB_PATH)) as conn:
        conn.row_factory = sqlite3.Row

        cursor = conn.execute("""
SELECT id, content FROM notes
where instr(lower(content), lower(?)) > 0
ORDER BY id;""", (keyword,))

        return [dict(row) for row in cursor.fetchall()]

def add_note(content: str):
    with closing(sqlite3.connect(DB_PATH)) as conn:
        cursor = conn.execute("""
INSERT INTO notes (content) VALUES (?);
        """, (content,))

        note = {
            "id": cursor.lastrowid,
            "content": content
        }

        conn.commit()

        return note

def delete_notes(id: int):
    with closing(sqlite3.connect(DB_PATH)) as conn:
        conn.execute("""
DELETE FROM notes where id = (?);
""", (id,))
        conn.commit()