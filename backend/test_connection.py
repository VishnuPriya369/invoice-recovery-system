import pymysql

try:
    conn = pymysql.connect(
        host='localhost',
        user='root',
        password='tiger',
        database='invoice_recovery'
    )
    print("✅ Connected to MySQL with password 'tiger'!")
    
    # Create a cursor
    cursor = conn.cursor()
    
    # Test query
    cursor.execute("SELECT DATABASE()")
    db_name = cursor.fetchone()[0]
    print(f"✅ Current database: {db_name}")
    
    # Show tables
    cursor.execute("SHOW TABLES")
    tables = cursor.fetchall()
    print(f"✅ Found {len(tables)} tables")
    
    conn.close()
except pymysql.err.OperationalError as e:
    print(f"❌ Connection failed: {e}")
    print("\nPossible issues:")
    print("1. MySQL service not running")
    print("2. Wrong password (tiger)")
    print("3. Database 'invoice_recovery' doesn't exist")
    print("\nFix: Start MySQL service or create database:")
    print("   mysql -u root -p")
    print("   (enter 'tiger' when prompted)")
    print("   CREATE DATABASE invoice_recovery;")