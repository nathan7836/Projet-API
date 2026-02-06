const axios = require('axios');

const API_URL = 'http://localhost:5001/api';

const runVerification = async () => {
    try {
        console.log('--- Starting Verification ---');

        // 1. Create User
        console.log('\n1. Creating User...');
        const userRes = await axios.post(`${API_URL}/users`, {
            email: `testuser_${Date.now()}@example.com`,
            firstName: 'Jean',
            lastName: 'Dupont'
        });
        const user = userRes.data;
        console.log('User created:', user._id);

        // 2. Create Group
        console.log('\n2. Creating Group...');
        const groupRes = await axios.post(`${API_URL}/groups`, {
            name: 'Test Group',
            description: 'A group for testing',
            type: 'public',
            admins: [user._id],
            members: [user._id]
        });
        const group = groupRes.data;
        console.log('Group created:', group._id);

        // 3. Create Event
        console.log('\n3. Creating Event...');
        const eventRes = await axios.post(`${API_URL}/events`, {
            name: 'Test Event',
            startDate: new Date(),
            endDate: new Date(Date.now() + 86400000), // +1 day
            group: group._id,
            organizers: [user._id]
        });
        const event = eventRes.data;
        console.log('Event created:', event._id);

        // 4. Create Thread linked to Event
        console.log('\n4. Creating Thread...');
        const threadRes = await axios.post(`${API_URL}/threads`, {
            event: event._id,
            messages: [{
                sender: user._id,
                content: 'Hello everyone!'
            }]
        });
        const thread = threadRes.data;
        console.log('Thread created:', thread._id);

        // 5. Create Poll
        console.log('\n5. Creating Poll...');
        const pollRes = await axios.post(`${API_URL}/polls`, {
            event: event._id,
            createdBy: user._id,
            title: 'What should we eat?',
            questions: [{
                text: 'Main course?',
                options: [{ text: 'Pizza' }, { text: 'Sushi' }]
            }]
        });
        const poll = pollRes.data;
        console.log('Poll created:', poll._id);

        // 6. Create Ticket Config
        console.log('\n6. Creating Ticket Config...');
        const ticketConfigRes = await axios.post(`${API_URL}/tickets/config`, {
            event: event._id,
            ticketTypes: [{
                name: 'Standard',
                price: 10,
                quantityAvailable: 100
            }]
        });
        const ticketConfig = ticketConfigRes.data;
        console.log('Ticket Config created:', ticketConfig._id);

        // 7. Purchase Ticket
        console.log('\n7. Purchasing Ticket...');
        const ticketTypeId = ticketConfig.ticketTypes[0]._id;
        const purchaseRes = await axios.post(`${API_URL}/tickets/purchase`, {
            eventId: event._id,
            ticketTypeId: ticketTypeId,
            purchaserId: user._id,
            userDetails: {
                firstName: 'Jean',
                lastName: 'Dupont',
                address: '123 Main St'
            }
        });
        console.log('Ticket Purchased:', purchaseRes.data._id);

        // 8. Add Shopping Item
        console.log('\n8. Adding Shopping Item...');
        const shoppingRes = await axios.post(`${API_URL}/shopping`, {
            event: event._id,
            user: user._id,
            name: 'Chips',
            quantity: 2,
            arrivalTime: '20:00'
        });
        console.log('Shopping Item added:', shoppingRes.data._id);

        // 9. Create Carpool Ride
        console.log('\n9. Creating Carpool Ride...');
        const carpoolRes = await axios.post(`${API_URL}/carpools`, {
            event: event._id,
            driver: user._id,
            departureLocation: 'Paris',
            departureTime: new Date(Date.now() + 86400000), // +1 day
            price: 15,
            seatsAvailable: 3,
            maxDetourTime: '30min'
        });
        console.log('Carpool Ride created:', carpoolRes.data._id);

        console.log('\n--- Verification Complete: SUCCESS ---');
    } catch (error) {
        console.error('\n--- Verification FAILED ---');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        } else {
            console.error('Error:', error.message);
        }
    }
};

// Wait for server to start roughly
setTimeout(runVerification, 3000);
