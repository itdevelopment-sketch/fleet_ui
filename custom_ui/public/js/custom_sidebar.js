frappe.ready(() => {
    setTimeout(() => {

        document.querySelectorAll('.standard-sidebar-item').forEach(el => {

            let text = el.innerText.trim();

            // Add icons based on module
            if (text.includes("Vehicle")) {
                el.innerHTML = "🚗 " + text;
            }
            else if (text.includes("Fuel")) {
                el.innerHTML = "⛽ " + text;
            }
            else if (text.includes("Trip")) {
                el.innerHTML = "🛣️ " + text;
            }
            else if (text.includes("Driver")) {
                el.innerHTML = "👨‍✈️ " + text;
            }
            else if (text.includes("Maintenance")) {
                el.innerHTML = "🛠️ " + text;
            }
            else if (text.includes("Dashboard")) {
                el.innerHTML = "📊 " + text;
            }
        });

    }, 1000);
});
