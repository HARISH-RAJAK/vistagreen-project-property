<?php
ini_set('display_errors', 0);
error_reporting(0);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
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
        $sql = "SELECT id, name, role, location, content, date FROM testimonials ORDER BY date DESC";
        $result = $conn->query($sql);
        $testimonials = array();

        if ($result) {
            if ($result->num_rows > 0) {
                while($row = $result->fetch_assoc()) {
                    $testimonials[] = $row;
                }
            }
            echo json_encode($testimonials);
        } else {
            http_response_code(500);
            echo json_encode(["error" => "Error executing query: " . $conn->error]);
        }
        break;

    case 'POST':
        $data = json_decode(file_get_contents("php://input"), true);
        $name = isset($data['name']) ? $conn->real_escape_string($data['name']) : '';
        $role = isset($data['role']) ? $conn->real_escape_string($data['role']) : '';
        $location = isset($data['location']) ? $conn->real_escape_string($data['location']) : '';
        $content = isset($data['content']) ? $conn->real_escape_string($data['content']) : '';
        $date = date("Y-m-d");

        $sql = "INSERT INTO testimonials (name, role, location, content, date) VALUES (?, ?, ?, ?, ?)";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("sssss", $name, $role, $location, $content, $date);

        if ($stmt->execute()) {
            echo json_encode(["message" => "New testimonial created successfully"]);
        } else {
            http_response_code(500);
            echo json_encode(["error" => "Error: " . $stmt->error]);
        }
        $stmt->close();
        break;

    case 'DELETE':
        $id = isset($_GET['id']) ? intval($_GET['id']) : 0;
        if ($id > 0) {
            $sql = "DELETE FROM testimonials WHERE id = ?";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("i", $id);

            if ($stmt->execute()) {
                if ($stmt->affected_rows > 0) {
                    echo json_encode(["message" => "Testimonial deleted successfully"]);
                } else {
                    http_response_code(404);
                    echo json_encode(["error" => "Testimonial not found"]);
                }
            } else {
                http_response_code(500);
                echo json_encode(["error" => "Error deleting testimonial: " . $stmt->error]);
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