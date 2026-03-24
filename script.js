// Pricing multipliers for tiers
const tierRates = {
    adult: 1,
    child: 0.5,
    senior: 0.7
};

// Handle selecting a spot from gallery
function selectSpot(price, name, desc) {
    // Update the select dropdown
    document.getElementById('spot').value = price;
    // Update description textarea
    document.getElementById('description').value = desc;
    // Highlight selected photo
    document.querySelectorAll('.photo').forEach(p => p.classList.remove('selected'));
    const selectedPhoto = Array.from(document.querySelectorAll('.photo')).find(p => p.getAttribute('id') === 'pic-' + price);
    if (selectedPhoto) selectedPhoto.classList.add('selected');
    // Recalculate total
    calc();
}

// Calculate total based on tiers and number of guests
function calc() {
    const price = parseFloat(document.getElementById('spot').value) || 0;
    const adult = parseInt(document.getElementById('adult').value) || 0;
    const child = parseInt(document.getElementById('child').value) || 0;
    const senior = parseInt(document.getElementById('senior').value) || 0;

    const total = (adult * price * tierRates.adult) +
                  (child * price * tierRates.child) +
                  (senior * price * tierRates.senior);

    document.getElementById('total').innerText = total.toFixed(2);
}

// Handle form submission
document.getElementById('bookingForm').addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value;
    const spot = document.getElementById('spot').options[document.getElementById('spot').selectedIndex].text;
    const date = document.getElementById('date').value;
    const time = document.getElementById('timeSlot').value;
    const total = document.getElementById('total').innerText;
    const desc = document.getElementById('description').value;

    document.getElementById('result').innerHTML = `<strong>Booking Confirmed!</strong><br>
        Name: ${name}<br>
        Spot: ${spot}<br>
        Description: ${desc}<br>
        Date: ${date}<br>
        Time Slot: ${time}<br>
        Total: ₱${total}`;
});