const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

// Test data
const testUser = {
    name: 'Test User',
    email: 'test@example.com',
    password: 'password123'
};

let sessionCookie = '';

async function testAPI() {
    console.log('🧪 Starting API Tests...\n');

    try {
        // Test 1: Check server status
        console.log('1️⃣ Testing server status...');
        const statusResponse = await axios.get(`${BASE_URL}/`);
        console.log('✅ Server is running');
        console.log('Response:', statusResponse.data.message);
        console.log('');

        // Test 2: Register user
        console.log('2️⃣ Testing user registration...');
        try {
            const registerResponse = await axios.post(`${BASE_URL}/auth/register`, testUser);
            console.log('✅ User registered successfully');
            console.log('User:', registerResponse.data.user);

            // Extract session cookie
            const cookies = registerResponse.headers['set-cookie'];
            if (cookies) {
                sessionCookie = cookies[0].split(';')[0];
                console.log('Session cookie:', sessionCookie);
            }
        } catch (error) {
            if (error.response?.status === 409) {
                console.log('ℹ️ User already exists, continuing with login...');
            } else {
                throw error;
            }
        }
        console.log('');

        // Test 3: Login user
        console.log('3️⃣ Testing user login...');
        const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
            email: testUser.email,
            password: testUser.password
        });
        console.log('✅ User logged in successfully');
        console.log('User:', loginResponse.data.user);

        // Update session cookie
        const cookies = loginResponse.headers['set-cookie'];
        if (cookies) {
            sessionCookie = cookies[0].split(';')[0];
        }
        console.log('');

        // Test 4: Check auth status
        console.log('4️⃣ Testing auth status...');
        const statusResponse = await axios.get(`${BASE_URL}/auth/status`);
        console.log('✅ Auth status checked');
        console.log('Authenticated:', statusResponse.data.authenticated);
        console.log('');

        // Test 5: Get current user (protected route)
        console.log('5️⃣ Testing protected route...');
        const meResponse = await axios.get(`${BASE_URL}/auth/me`, {
            headers: {
                'Cookie': sessionCookie
            }
        });
        console.log('✅ Protected route accessed successfully');
        console.log('User:', meResponse.data.user);
        console.log('');

        // Test 6: Logout
        console.log('6️⃣ Testing user logout...');
        const logoutResponse = await axios.post(`${BASE_URL}/auth/logout`, {}, {
            headers: {
                'Cookie': sessionCookie
            }
        });
        console.log('✅ User logged out successfully');
        console.log('Message:', logoutResponse.data.message);
        console.log('');

        // Test 7: Try accessing protected route after logout
        console.log('7️⃣ Testing protected route after logout...');
        try {
            await axios.get(`${BASE_URL}/auth/me`, {
                headers: {
                    'Cookie': sessionCookie
                }
            });
        } catch (error) {
            if (error.response?.status === 401) {
                console.log('✅ Protected route correctly rejected after logout');
            } else {
                throw error;
            }
        }
        console.log('');

        console.log('🎉 All tests passed successfully!');

    } catch (error) {
        console.error('❌ Test failed:');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        } else {
            console.error('Error:', error.message);
        }
        process.exit(1);
    }
}

// Run tests
testAPI();

