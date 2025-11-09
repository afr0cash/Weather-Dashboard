// Demo Weather Data
const demoData = {
    current: {
        temp: 72,
        feelsLike: 75,
        description: 'Sunny',
        humidity: 65,
        windSpeed: 8,
        pressure: 1013,
        uvIndex: 6,
        visibility: 10,
        icon: 'fa-sun'
    },
    hourly: [
        { time: '6 AM', temp: 63, icon: 'fa-cloud-sun' },
        { time: '8 AM', temp: 65, icon: 'fa-sun' },
        { time: '10 AM', temp: 68, icon: 'fa-sun' },
        { time: '12 PM', temp: 72, icon: 'fa-sun' },
        { time: '2 PM', temp: 75, icon: 'fa-sun' },
        { time: '4 PM', temp: 74, icon: 'fa-cloud-sun' },
        { time: '6 PM', temp: 71, icon: 'fa-cloud-sun' },
        { time: '8 PM', temp: 69, icon: 'fa-cloud-moon' }
    ],
    weekly: [
        { day: 'Today', high: 75, low: 63, desc: 'Sunny', icon: 'fa-sun' },
        { day: 'Tomorrow', high: 78, low: 65, desc: 'Partly Cloudy', icon: 'fa-cloud-sun' },
        { day: 'Wed', high: 73, low: 62, desc: 'Cloudy', icon: 'fa-cloud' },
        { day: 'Thu', high: 70, low: 60, desc: 'Light Rain', icon: 'fa-cloud-rain' },
        { day: 'Fri', high: 72, low: 61, desc: 'Sunny', icon: 'fa-sun' },
        { day: 'Sat', high: 76, low: 64, desc: 'Partly Cloudy', icon: 'fa-cloud-sun' },
        { day: 'Sun', high: 74, low: 63, desc: 'Sunny', icon: 'fa-sun' }
    ],
    temperature24h: [68, 66, 64, 63, 65, 68, 70, 72, 74, 75, 74, 73],
    humidity24h: [70, 72, 75, 78, 75, 70, 65, 60, 58, 55, 58, 60],
    wind24h: [5, 4, 3, 4, 5, 6, 7, 8, 9, 10, 9, 8]
};

// Initialize Dashboard
function initDashboard() {
    updateCurrentDate();
    renderCurrentWeather();
    renderStats();
    renderHourlyForecast();
    renderWeeklyForecast();
    initCharts();
}

// Update Current Date
function updateCurrentDate() {
    const dateEl = document.getElementById('currentDate');
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    dateEl.textContent = now.toLocaleDateString('en-US', options);
}

// Render Current Weather
function renderCurrentWeather() {
    const data = demoData.current;
    
    document.getElementById('currentTemp').textContent = data.temp;
    document.getElementById('currentDesc').textContent = data.description;
    document.getElementById('visibility').textContent = `${data.visibility} mi`;
    document.getElementById('humidity').textContent = `${data.humidity}%`;
    document.getElementById('windSpeed').textContent = `${data.windSpeed} mph`;
    
    const iconEl = document.querySelector('.current-weather__icon i');
    iconEl.className = `fas ${data.icon}`;
}

// Render Stats
function renderStats() {
    const data = demoData.current;
    
    document.getElementById('feelsLike').textContent = `${data.feelsLike}°F`;
    document.getElementById('pressure').textContent = `${data.pressure} hPa`;
    document.getElementById('uvIndex').textContent = data.uvIndex;
}

// Render Hourly Forecast
function renderHourlyForecast() {
    const container = document.getElementById('hourlyForecast');
    container.innerHTML = demoData.hourly.map(item => `
        <div class="hourly-item">
            <div class="hourly-item__time">${item.time}</div>
            <div class="hourly-item__icon">
                <i class="fas ${item.icon}"></i>
            </div>
            <div class="hourly-item__temp">${item.temp}°</div>
        </div>
    `).join('');
}

// Render Weekly Forecast
function renderWeeklyForecast() {
    const container = document.getElementById('weeklyForecast');
    container.innerHTML = demoData.weekly.map(item => `
        <div class="weekly-item">
            <div class="weekly-item__day">${item.day}</div>
            <div class="weekly-item__icon">
                <i class="fas ${item.icon}"></i>
            </div>
            <div class="weekly-item__temps">
                <span class="weekly-item__high">${item.high}°</span>
                <span class="weekly-item__low">${item.low}°</span>
            </div>
            <div class="weekly-item__desc">${item.desc}</div>
        </div>
    `).join('');
}

// Initialize Charts
function initCharts() {
    initTemperatureChart();
    initHumidityChart();
    initWindChart();
}

// Temperature Chart
function initTemperatureChart() {
    const ctx = document.getElementById('temperatureChart').getContext('2d');
    const hours = Array.from({ length: 12 }, (_, i) => {
        const hour = i * 2;
        return hour === 0 ? '12 AM' : hour < 12 ? `${hour} AM` : hour === 12 ? '12 PM' : `${hour - 12} PM`;
    });

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: hours,
            datasets: [{
                label: 'Temperature (°F)',
                data: demoData.temperature24h,
                borderColor: '#f59e0b',
                backgroundColor: 'rgba(245, 158, 11, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 2,
                pointHoverRadius: 4,
                pointBackgroundColor: '#f59e0b',
                pointBorderColor: '#fff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 8,
                    titleFont: { size: 11, weight: 'bold' },
                    bodyFont: { size: 10 },
                    borderColor: '#f59e0b',
                    borderWidth: 1,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return `Temperature: ${context.parsed.y}°F`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#cbd5e1',
                        font: {
                            size: 9
                        },
                        callback: function(value) {
                            return value + '°';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#cbd5e1',
                        maxRotation: 0,
                        minRotation: 0,
                        font: {
                            size: 9
                        }
                    }
                }
            }
        }
    });
}

// Humidity Chart
function initHumidityChart() {
    const ctx = document.getElementById('humidityChart').getContext('2d');
    const hours = Array.from({ length: 12 }, (_, i) => {
        const hour = i * 2;
        return hour === 0 ? '12 AM' : hour < 12 ? `${hour} AM` : hour === 12 ? '12 PM' : `${hour - 12} PM`;
    });

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: hours,
            datasets: [{
                label: 'Humidity (%)',
                data: demoData.humidity24h,
                backgroundColor: 'rgba(59, 130, 246, 0.6)',
                borderColor: '#3b82f6',
                borderWidth: 2,
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 8,
                    titleFont: { size: 11, weight: 'bold' },
                    bodyFont: { size: 10 },
                    borderColor: '#3b82f6',
                    borderWidth: 1,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return `Humidity: ${context.parsed.y}%`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#cbd5e1',
                        font: {
                            size: 9
                        },
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#cbd5e1',
                        maxRotation: 0,
                        minRotation: 0,
                        font: {
                            size: 9
                        }
                    }
                }
            }
        }
    });
}

// Wind Speed Chart
function initWindChart() {
    const ctx = document.getElementById('windChart').getContext('2d');
    const hours = Array.from({ length: 12 }, (_, i) => {
        const hour = i * 2;
        return hour === 0 ? '12 AM' : hour < 12 ? `${hour} AM` : hour === 12 ? '12 PM' : `${hour - 12} PM`;
    });

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: hours,
            datasets: [{
                label: 'Wind Speed (mph)',
                data: demoData.wind24h,
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 2,
                pointHoverRadius: 4,
                pointBackgroundColor: '#10b981',
                pointBorderColor: '#fff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 8,
                    titleFont: { size: 11, weight: 'bold' },
                    bodyFont: { size: 10 },
                    borderColor: '#10b981',
                    borderWidth: 1,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return `Wind Speed: ${context.parsed.y} mph`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#cbd5e1',
                        font: {
                            size: 9
                        },
                        callback: function(value) {
                            return value + ' mph';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#cbd5e1',
                        maxRotation: 0,
                        minRotation: 0,
                        font: {
                            size: 9
                        }
                    }
                }
            }
        }
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initDashboard);

