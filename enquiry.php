<?php
ini_set('display_errors', 0);
error_reporting(0);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// Set default content type, which can be overridden later
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

$servername = "srv1022.hstgr.io";
$username = "u661181754_VistaGreen";
$password = "VistaGreen@clickncult1";
$dbname = "u661181754_VistaGreen";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["error" => "Database connection failed: " . $conn->connect_error]);
    exit();
}

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        if (isset($_GET['export']) && $_GET['export'] === 'true') {
            // Override headers for CSV export
            header('Content-Type: text/csv; charset=utf-8');
            header('Content-Disposition: attachment; filename=enquiries.csv');

            $output = fopen('php://output', 'w');
            fputcsv($output, array('ID', 'Name', 'Email', 'Phone', 'Message', 'Date'));
            
            $sql = "SELECT id, name, email, phone, message, date FROM enquiries ORDER BY id DESC";
            $result = $conn->query($sql);

            if ($result && $result->num_rows > 0) {
                while($row = $result->fetch_assoc()) {
                    fputcsv($output, $row);
                }
            }
            fclose($output);
            exit();
        }

        $sql = "SELECT id, name, email, phone, message, date FROM enquiries ORDER BY id DESC";
        $result = $conn->query($sql);
        $enquiries = array();

        if ($result) {
            if ($result->num_rows > 0) {
                while($row = $result->fetch_assoc()) {
                    $enquiries[] = $row;
                }
            }
            echo json_encode($enquiries);
        } else {
            http_response_code(500);
            echo json_encode(["error" => "Error executing query: " . $conn->error]);
        }
        break;

    case 'POST':
        $data = json_decode(file_get_contents("php://input"), true);
        $name = isset($data['name']) ? $conn->real_escape_string($data['name']) : '';
        $email = isset($data['email']) ? $conn->real_escape_string($data['email']) : '';
        $phone = isset($data['phone']) ? $conn->real_escape_string($data['phone']) : '';
        $message = isset($data['message']) ? $conn->real_escape_string($data['message']) : '';
        $date = date("Y-m-d");

        $sql = "INSERT INTO enquiries (name, email, phone, message, date) VALUES (?, ?, ?, ?, ?)";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("sssss", $name, $email, $phone, $message, $date);

        if ($stmt->execute()) {
            echo json_encode(["message" => "New record created successfully"]);
        } else {
            http_response_code(500);
            echo json_encode(["error" => "Error: " . $stmt->error]);
        }
        $stmt->close();
        break;

    case 'DELETE':
        $id = isset($_GET['id']) ? intval($_GET['id']) : 0;
        if ($id > 0) {
            $sql = "DELETE FROM enquiries WHERE id = ?";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("i", $id);

            if ($stmt->execute()) {
                if ($stmt->affected_rows > 0) {
                    echo json_encode(["message" => "Record deleted successfully"]);
                } else {
                    http_response_code(404);
                    echo json_encode(["error" => "Record not found"]);
                }
            } else {
                http_response_code(500);
                echo json_encode(["error" => "Error deleting record: " . $stmt->error]);
            }
            $stmt->close();
        } else {
            http_response_code(400);
            echo json_encode(["error" => "Invalid ID"]);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(["error" => "Method Not Allowed"]);
        break;
}

$conn->close();
?>