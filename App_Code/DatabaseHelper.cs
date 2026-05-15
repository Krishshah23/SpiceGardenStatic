using System;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;

public static class DatabaseHelper
{
    private static readonly string ConnectionString = ConfigurationManager.ConnectionStrings["SpiceGardenConnection"].ConnectionString;

    public static string SanitizeInput(string input, int maxLength)
    {
        if (string.IsNullOrWhiteSpace(input))
        {
            return string.Empty;
        }

        string cleaned = Regex.Replace(input.Trim(), @"[^\u0020-\u007E]", string.Empty);
        cleaned = cleaned.Replace("<", string.Empty).Replace(">", string.Empty);
        return cleaned.Length > maxLength ? cleaned.Substring(0, maxLength) : cleaned;
    }

    public static DataTable GetMenuItems(string category)
    {
        string safeCategory = SanitizeInput(category, 30);
        string query = "SELECT Id, Name, Description, Price, Category, ImageUrl FROM MenuItems";

        if (!string.Equals(safeCategory, "All", StringComparison.OrdinalIgnoreCase))
        {
            query += " WHERE Category = @Category";
        }

        query += " ORDER BY Category, Name";

        using (SqlConnection con = new SqlConnection(ConnectionString))
        using (SqlCommand cmd = new SqlCommand(query, con))
        using (SqlDataAdapter adapter = new SqlDataAdapter(cmd))
        {
            if (!string.Equals(safeCategory, "All", StringComparison.OrdinalIgnoreCase))
            {
                cmd.Parameters.AddWithValue("@Category", safeCategory);
            }

            DataTable table = new DataTable();
            adapter.Fill(table);
            return table;
        }
    }

    public static int AddReservation(string name, string email, string phone, DateTime date, string time, int guests, string specialRequests, string status, int? userId)
    {
        string query = @"INSERT INTO Reservations
                        (Name, Email, Phone, [Date], [Time], Guests, SpecialRequests, Status, UserId)
                        VALUES
                        (@Name, @Email, @Phone, @Date, @Time, @Guests, @SpecialRequests, @Status, @UserId)";

        using (SqlConnection con = new SqlConnection(ConnectionString))
        using (SqlCommand cmd = new SqlCommand(query, con))
        {
            cmd.Parameters.AddWithValue("@Name", SanitizeInput(name, 100));
            cmd.Parameters.AddWithValue("@Email", SanitizeInput(email, 120));
            cmd.Parameters.AddWithValue("@Phone", SanitizeInput(phone, 25));
            cmd.Parameters.AddWithValue("@Date", date.Date);
            cmd.Parameters.AddWithValue("@Time", SanitizeInput(time, 20));
            cmd.Parameters.AddWithValue("@Guests", guests);
            cmd.Parameters.AddWithValue("@SpecialRequests", SanitizeInput(specialRequests, 500));
            cmd.Parameters.AddWithValue("@Status", SanitizeInput(status, 20));
            cmd.Parameters.AddWithValue("@UserId", userId.HasValue ? (object)userId.Value : DBNull.Value);

            con.Open();
            return cmd.ExecuteNonQuery();
        }
    }

    public static DataTable GetAllReservations()
    {
        const string query = @"SELECT Id, Name, Email, Phone, [Date], [Time] AS TimeText,
                               Guests, SpecialRequests, Status
                               FROM Reservations ORDER BY [Date] DESC, [Time] DESC";

        using (SqlConnection con = new SqlConnection(ConnectionString))
        using (SqlCommand cmd = new SqlCommand(query, con))
        using (SqlDataAdapter adapter = new SqlDataAdapter(cmd))
        {
            DataTable table = new DataTable();
            adapter.Fill(table);
            return table;
        }
    }

    public static DataTable GetReservationsByUserId(int userId)
    {
        const string query = @"SELECT Id, [Date], [Time] AS TimeText, Guests,
                               SpecialRequests, Status
                               FROM Reservations
                               WHERE UserId = @UserId
                               ORDER BY [Date] DESC, [Time] DESC";

        using (SqlConnection con = new SqlConnection(ConnectionString))
        using (SqlCommand cmd = new SqlCommand(query, con))
        using (SqlDataAdapter adapter = new SqlDataAdapter(cmd))
        {
            cmd.Parameters.AddWithValue("@UserId", userId);
            DataTable table = new DataTable();
            adapter.Fill(table);
            return table;
        }
    }

    public static DataRow GetUserById(int userId)
    {
        const string query = "SELECT TOP 1 Id, Username, PasswordHash, Email, Role FROM Users WHERE Id = @Id";

        using (SqlConnection con = new SqlConnection(ConnectionString))
        using (SqlCommand cmd = new SqlCommand(query, con))
        using (SqlDataAdapter adapter = new SqlDataAdapter(cmd))
        {
            cmd.Parameters.AddWithValue("@Id", userId);
            DataTable table = new DataTable();
            adapter.Fill(table);
            return table.Rows.Count > 0 ? table.Rows[0] : null;
        }
    }

    public static void UpdateReservationStatus(int id, string status)
    {
        const string query = "UPDATE Reservations SET Status = @Status WHERE Id = @Id";

        using (SqlConnection con = new SqlConnection(ConnectionString))
        using (SqlCommand cmd = new SqlCommand(query, con))
        {
            cmd.Parameters.AddWithValue("@Status", SanitizeInput(status, 20));
            cmd.Parameters.AddWithValue("@Id", id);
            con.Open();
            cmd.ExecuteNonQuery();
        }
    }

    public static DataRow GetUserByUsername(string username)
    {
        const string query = "SELECT TOP 1 Id, Username, PasswordHash, Email, Role FROM Users WHERE Username = @Username";

        using (SqlConnection con = new SqlConnection(ConnectionString))
        using (SqlCommand cmd = new SqlCommand(query, con))
        using (SqlDataAdapter adapter = new SqlDataAdapter(cmd))
        {
            cmd.Parameters.AddWithValue("@Username", SanitizeInput(username, 50));
            DataTable table = new DataTable();
            adapter.Fill(table);
            return table.Rows.Count > 0 ? table.Rows[0] : null;
        }
    }

    public static bool UsernameExists(string username)
    {
        const string query = "SELECT COUNT(1) FROM Users WHERE Username = @Username";

        using (SqlConnection con = new SqlConnection(ConnectionString))
        using (SqlCommand cmd = new SqlCommand(query, con))
        {
            cmd.Parameters.AddWithValue("@Username", SanitizeInput(username, 50));
            con.Open();
            return Convert.ToInt32(cmd.ExecuteScalar()) > 0;
        }
    }

    public static int RegisterUser(string username, string passwordHash, string email, string role)
    {
        const string query = "INSERT INTO Users (Username, PasswordHash, Email, Role) VALUES (@Username, @PasswordHash, @Email, @Role)";

        using (SqlConnection con = new SqlConnection(ConnectionString))
        using (SqlCommand cmd = new SqlCommand(query, con))
        {
            cmd.Parameters.AddWithValue("@Username", SanitizeInput(username, 50));
            cmd.Parameters.AddWithValue("@PasswordHash", SanitizeInput(passwordHash, 128));
            cmd.Parameters.AddWithValue("@Email", SanitizeInput(email, 120));
            cmd.Parameters.AddWithValue("@Role", SanitizeInput(role, 20));
            con.Open();
            return cmd.ExecuteNonQuery();
        }
    }

    public static string HashPassword(string password)
    {
        string safePassword = password ?? string.Empty;
        using (SHA256 sha256 = SHA256.Create())
        {
            byte[] bytes = sha256.ComputeHash(Encoding.UTF8.GetBytes(safePassword));
            StringBuilder sb = new StringBuilder();
            foreach (byte b in bytes)
            {
                sb.Append(b.ToString("X2"));
            }

            return sb.ToString();
        }
    }

    public static bool VerifyPassword(string password, string savedHash)
    {
        string hash = HashPassword(password);
        return string.Equals(hash, savedHash, StringComparison.OrdinalIgnoreCase);
    }
}
