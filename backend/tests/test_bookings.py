"""
Backend API Tests for Blocked Pipes Contact Form
Tests: POST /api/bookings, GET /api/bookings, GET /api/bookings/{id}, PATCH /api/bookings/{id}, DELETE /api/bookings/{id}
"""
import pytest
import requests
import os
import uuid

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')


class TestHealthCheck:
    """API Health Check Tests"""
    
    def test_api_root_returns_200(self):
        """Test that API root endpoint is accessible"""
        response = requests.get(f"{BASE_URL}/api/")
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        assert data["message"] == "Blocked Pipes API"
        assert data["version"] == "1.0.0"


class TestBookingCreate:
    """POST /api/bookings - Create Booking Tests"""
    
    def test_create_booking_with_all_fields(self):
        """Test creating a booking with all fields populated"""
        payload = {
            "name": f"TEST_FullBooking_{uuid.uuid4().hex[:8]}",
            "phone": "0821234567",
            "email": "test@example.com",
            "service": "blocked-drains",
            "message": "Test booking with all fields"
        }
        response = requests.post(f"{BASE_URL}/api/bookings", json=payload)
        
        assert response.status_code == 200
        data = response.json()
        
        # Verify all fields are returned correctly
        assert data["name"] == payload["name"]
        assert data["phone"] == payload["phone"]
        assert data["email"] == payload["email"]
        assert data["service"] == payload["service"]
        assert data["message"] == payload["message"]
        assert data["status"] == "pending"
        assert "id" in data
        assert "created_at" in data
    
    def test_create_booking_with_required_fields_only(self):
        """Test creating a booking with only required fields (name, phone)"""
        payload = {
            "name": f"TEST_MinimalBooking_{uuid.uuid4().hex[:8]}",
            "phone": "0829876543"
        }
        response = requests.post(f"{BASE_URL}/api/bookings", json=payload)
        
        assert response.status_code == 200
        data = response.json()
        
        assert data["name"] == payload["name"]
        assert data["phone"] == payload["phone"]
        assert data["email"] is None
        assert data["service"] is None
        assert data["message"] is None
        assert data["status"] == "pending"
    
    def test_create_booking_missing_name_fails(self):
        """Test that creating a booking without name fails validation"""
        payload = {
            "phone": "0821234567"
        }
        response = requests.post(f"{BASE_URL}/api/bookings", json=payload)
        
        assert response.status_code == 422  # Validation error
    
    def test_create_booking_missing_phone_fails(self):
        """Test that creating a booking without phone fails validation"""
        payload = {
            "name": "Test User"
        }
        response = requests.post(f"{BASE_URL}/api/bookings", json=payload)
        
        assert response.status_code == 422  # Validation error
    
    def test_create_booking_name_too_short_fails(self):
        """Test that name with less than 2 characters fails validation"""
        payload = {
            "name": "A",  # Too short (min_length=2)
            "phone": "0821234567"
        }
        response = requests.post(f"{BASE_URL}/api/bookings", json=payload)
        
        assert response.status_code == 422
    
    def test_create_booking_phone_too_short_fails(self):
        """Test that phone with less than 10 characters fails validation"""
        payload = {
            "name": "Test User",
            "phone": "123456789"  # Too short (min_length=10)
        }
        response = requests.post(f"{BASE_URL}/api/bookings", json=payload)
        
        assert response.status_code == 422


class TestBookingRead:
    """GET /api/bookings - Read Bookings Tests"""
    
    def test_get_all_bookings(self):
        """Test retrieving all bookings"""
        response = requests.get(f"{BASE_URL}/api/bookings")
        
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
    
    def test_create_and_verify_booking_persistence(self):
        """Test that created booking is persisted and retrievable"""
        # Create a booking
        unique_name = f"TEST_Persistence_{uuid.uuid4().hex[:8]}"
        payload = {
            "name": unique_name,
            "phone": "0821112222"
        }
        create_response = requests.post(f"{BASE_URL}/api/bookings", json=payload)
        assert create_response.status_code == 200
        created_booking = create_response.json()
        booking_id = created_booking["id"]
        
        # Verify it exists in GET /api/bookings
        get_response = requests.get(f"{BASE_URL}/api/bookings")
        assert get_response.status_code == 200
        bookings = get_response.json()
        
        # Find our booking in the list
        found = any(b["id"] == booking_id for b in bookings)
        assert found, f"Created booking {booking_id} not found in bookings list"
    
    def test_get_booking_by_id(self):
        """Test retrieving a specific booking by ID"""
        # First create a booking
        unique_name = f"TEST_GetById_{uuid.uuid4().hex[:8]}"
        payload = {
            "name": unique_name,
            "phone": "0823334444"
        }
        create_response = requests.post(f"{BASE_URL}/api/bookings", json=payload)
        assert create_response.status_code == 200
        booking_id = create_response.json()["id"]
        
        # Get by ID
        get_response = requests.get(f"{BASE_URL}/api/bookings/{booking_id}")
        assert get_response.status_code == 200
        data = get_response.json()
        
        assert data["id"] == booking_id
        assert data["name"] == unique_name
        assert data["phone"] == "0823334444"
    
    def test_get_nonexistent_booking_returns_404(self):
        """Test that getting a non-existent booking returns 404"""
        fake_id = str(uuid.uuid4())
        response = requests.get(f"{BASE_URL}/api/bookings/{fake_id}")
        
        assert response.status_code == 404


class TestBookingUpdate:
    """PATCH /api/bookings/{id} - Update Booking Tests"""
    
    def test_update_booking_status(self):
        """Test updating a booking's status"""
        # Create a booking
        unique_name = f"TEST_Update_{uuid.uuid4().hex[:8]}"
        payload = {
            "name": unique_name,
            "phone": "0825556666"
        }
        create_response = requests.post(f"{BASE_URL}/api/bookings", json=payload)
        assert create_response.status_code == 200
        booking_id = create_response.json()["id"]
        
        # Update status
        update_payload = {"status": "completed"}
        update_response = requests.patch(f"{BASE_URL}/api/bookings/{booking_id}", json=update_payload)
        
        assert update_response.status_code == 200
        updated_data = update_response.json()
        assert updated_data["status"] == "completed"
        
        # Verify persistence
        get_response = requests.get(f"{BASE_URL}/api/bookings/{booking_id}")
        assert get_response.status_code == 200
        assert get_response.json()["status"] == "completed"
    
    def test_update_nonexistent_booking_returns_404(self):
        """Test that updating a non-existent booking returns 404"""
        fake_id = str(uuid.uuid4())
        update_payload = {"status": "completed"}
        response = requests.patch(f"{BASE_URL}/api/bookings/{fake_id}", json=update_payload)
        
        assert response.status_code == 404


class TestBookingDelete:
    """DELETE /api/bookings/{id} - Delete Booking Tests"""
    
    def test_delete_booking(self):
        """Test deleting a booking"""
        # Create a booking
        unique_name = f"TEST_Delete_{uuid.uuid4().hex[:8]}"
        payload = {
            "name": unique_name,
            "phone": "0827778888"
        }
        create_response = requests.post(f"{BASE_URL}/api/bookings", json=payload)
        assert create_response.status_code == 200
        booking_id = create_response.json()["id"]
        
        # Delete it
        delete_response = requests.delete(f"{BASE_URL}/api/bookings/{booking_id}")
        assert delete_response.status_code == 200
        
        # Verify it's gone
        get_response = requests.get(f"{BASE_URL}/api/bookings/{booking_id}")
        assert get_response.status_code == 404
    
    def test_delete_nonexistent_booking_returns_404(self):
        """Test that deleting a non-existent booking returns 404"""
        fake_id = str(uuid.uuid4())
        response = requests.delete(f"{BASE_URL}/api/bookings/{fake_id}")
        
        assert response.status_code == 404


class TestBookingFiltering:
    """GET /api/bookings?status= - Filter Bookings Tests"""
    
    def test_filter_bookings_by_status(self):
        """Test filtering bookings by status"""
        # Create a booking and update its status
        unique_name = f"TEST_Filter_{uuid.uuid4().hex[:8]}"
        payload = {
            "name": unique_name,
            "phone": "0829990000"
        }
        create_response = requests.post(f"{BASE_URL}/api/bookings", json=payload)
        assert create_response.status_code == 200
        booking_id = create_response.json()["id"]
        
        # Update to a unique status
        update_payload = {"status": "in_progress"}
        requests.patch(f"{BASE_URL}/api/bookings/{booking_id}", json=update_payload)
        
        # Filter by status
        filter_response = requests.get(f"{BASE_URL}/api/bookings?status=in_progress")
        assert filter_response.status_code == 200
        filtered_bookings = filter_response.json()
        
        # All returned bookings should have the filtered status
        for booking in filtered_bookings:
            assert booking["status"] == "in_progress"


# Cleanup fixture - runs after all tests
@pytest.fixture(scope="session", autouse=True)
def cleanup_test_data():
    """Cleanup TEST_ prefixed bookings after all tests complete"""
    yield
    # Teardown: Delete all test-created data
    try:
        response = requests.get(f"{BASE_URL}/api/bookings")
        if response.status_code == 200:
            bookings = response.json()
            for booking in bookings:
                if booking.get("name", "").startswith("TEST_"):
                    requests.delete(f"{BASE_URL}/api/bookings/{booking['id']}")
    except Exception as e:
        print(f"Cleanup error: {e}")
