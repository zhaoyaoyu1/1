/**
 * 成绩展示页面 - 图表JavaScript功能
 * 使用Chart.js创建各种数据可视化图表
 */

// 图表配置和数据
const chartConfig = {
    colors: {
        primary: '#2563EB',
        secondary: '#F59E0B', 
        success: '#10B981',
        danger: '#EF4444',
        warning: '#F59E0B',
        info: '#3B82F6',
        light: '#F8FAFC',
        dark: '#1F2937'
    },
    fonts: {
        family: 'PingFang SC, Microsoft YaHei, sans-serif',
        size: 12
    }
};

// 图表实例存储
const charts = {};

document.addEventListener('DOMContentLoaded', function() {
    initializeCharts();
});

/**
 * 初始化所有图表
 */
function initializeCharts() {
    // 设置Chart.js默认配置
    Chart.defaults.font.family = chartConfig.fonts.family;
    Chart.defaults.font.size = chartConfig.fonts.size;
    Chart.defaults.color = chartConfig.colors.dark;
    
    // 初始化各个图表
    initScoreImprovementChart();
    initScoreDistributionChart();
    initGradeDistributionChart();
    initMonthlyPerformanceChart();
    
    // 监听窗口大小变化
    window.addEventListener('resize', MathTraining.utils.throttle(() => {
        Object.values(charts).forEach(chart => chart.resize());
    }, 250));
}

/**
 * 成绩提升趋势图
 */
function initScoreImprovementChart() {
    const ctx = document.getElementById('scoreImprovementChart');
    if (!ctx) return;
    
    // 模拟学员成绩数据
    const studentsData = [
        { name: '张同学', before: 65, after: 108, months: ['培训前', '1个月', '2个月', '3个月'], scores: [65, 78, 92, 108] },
        { name: '李同学', before: 72, after: 115, months: ['培训前', '1个月', '2个月', '3个月', '4个月'], scores: [72, 85, 95, 108, 115] },
        { name: '王同学', before: 58, after: 98, months: ['培训前', '1个月', '2个月', '3个月', '4个月', '5个月'], scores: [58, 68, 78, 85, 92, 98] }
    ];
    
    const datasets = studentsData.map((student, index) => {
        const colors = [chartConfig.colors.primary, chartConfig.colors.success, chartConfig.colors.warning];
        return {
            label: student.name,
            data: student.scores,
            borderColor: colors[index],
            backgroundColor: colors[index] + '20',
            borderWidth: 3,
            pointRadius: 6,
            pointHoverRadius: 8,
            pointBackgroundColor: colors[index],
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2,
            fill: false,
            tension: 0.4
        };
    });
    
    charts.scoreImprovement = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['培训前', '1个月', '2个月', '3个月', '4个月', '5个月'],
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                title: {
                    display: false
                },
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: chartConfig.colors.primary,
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${context.parsed.y}分`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    display: true,
                    title: {
                        display: true,
                        text: '学习进程',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        display: true,
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                },
                y: {
                    display: true,
                    title: {
                        display: true,
                        text: '数学成绩（分）',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    min: 40,
                    max: 120,
                    grid: {
                        display: true,
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeOutQuart'
            }
        }
    });
}

/**
 * 提分区间分布饼图
 */
function initScoreDistributionChart() {
    const ctx = document.getElementById('scoreDistributionChart');
    if (!ctx) return;
    
    charts.scoreDistribution = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['20-30分', '30-40分', '40-50分', '50分以上'],
            datasets: [{
                data: [3, 12, 10, 5],
                backgroundColor: [
                    chartConfig.colors.danger,
                    chartConfig.colors.warning,
                    chartConfig.colors.success,
                    chartConfig.colors.primary
                ],
                borderColor: '#ffffff',
                borderWidth: 3,
                hoverBorderWidth: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true,
                        font: {
                            size: 13
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = Math.round((value / total) * 100);
                            return `${label}: ${value}人 (${percentage}%)`;
                        }
                    }
                }
            },
            animation: {
                animateRotate: true,
                duration: 1500
            },
            cutout: '60%'
        }
    });
}

/**
 * 学员年级分布柱状图
 */
function initGradeDistributionChart() {
    const ctx = document.getElementById('gradeDistributionChart');
    if (!ctx) return;
    
    charts.gradeDistribution = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['初一', '初二', '初三', '高一', '高二', '高三'],
            datasets: [{
                label: '学员人数',
                data: [3, 5, 8, 6, 5, 3],
                backgroundColor: [
                    chartConfig.colors.primary + '80',
                    chartConfig.colors.success + '80',
                    chartConfig.colors.warning + '80',
                    chartConfig.colors.info + '80',
                    chartConfig.colors.danger + '80',
                    chartConfig.colors.dark + '80'
                ],
                borderColor: [
                    chartConfig.colors.primary,
                    chartConfig.colors.success,
                    chartConfig.colors.warning,
                    chartConfig.colors.info,
                    chartConfig.colors.danger,
                    chartConfig.colors.dark
                ],
                borderWidth: 2,
                borderRadius: 5,
                borderSkipped: false,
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
                    callbacks: {
                        label: function(context) {
                            return `${context.label}: ${context.parsed.y}人`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    }
                },
                y: {
                    beginAtZero: true,
                    max: 10,
                    ticks: {
                        stepSize: 1
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeOutBounce'
            }
        }
    });
}

/**
 * 月度教学成果图表
 */
function initMonthlyPerformanceChart() {
    const ctx = document.getElementById('monthlyPerformanceChart');
    if (!ctx) return;
    
    charts.monthlyPerformance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['7月', '8月', '9月', '10月', '11月', '12月'],
            datasets: [
                {
                    label: '新增学员',
                    data: [5, 8, 6, 7, 4, 6],
                    backgroundColor: chartConfig.colors.primary + '80',
                    borderColor: chartConfig.colors.primary,
                    borderWidth: 2,
                    yAxisID: 'y'
                },
                {
                    label: '平均提分',
                    data: [38, 42, 45, 41, 44, 43],
                    type: 'line',
                    backgroundColor: chartConfig.colors.success + '20',
                    borderColor: chartConfig.colors.success,
                    borderWidth: 3,
                    pointRadius: 5,
                    pointBackgroundColor: chartConfig.colors.success,
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    callbacks: {
                        label: function(context) {
                            const label = context.dataset.label;
                            const value = context.parsed.y;
                            const unit = label === '新增学员' ? '人' : '分';
                            return `${label}: ${value}${unit}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    }
                },
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: '学员人数',
                        color: chartConfig.colors.primary
                    },
                    max: 10,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: '平均提分（分）',
                        color: chartConfig.colors.success
                    },
                    min: 30,
                    max: 50,
                    grid: {
                        drawOnChartArea: false,
                    },
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeOutQuart'
            }
        }
    });
}

/**
 * 图表数据更新函数
 */
function updateChartData(chartName, newData) {
    if (charts[chartName]) {
        charts[chartName].data = newData;
        charts[chartName].update('active');
    }
}

/**
 * 图表数据导出函数
 */
function exportChartData(chartName) {
    if (charts[chartName]) {
        const chart = charts[chartName];
        const data = {
            labels: chart.data.labels,
            datasets: chart.data.datasets.map(dataset => ({
                label: dataset.label,
                data: dataset.data
            }))
        };
        
        // 创建并下载CSV文件
        const csvContent = convertToCSV(data);
        downloadCSV(csvContent, `${chartName}_data.csv`);
    }
}

/**
 * 将数据转换为CSV格式
 */
function convertToCSV(data) {
    const headers = ['标签', ...data.datasets.map(d => d.label)];
    const rows = [headers.join(',')];
    
    data.labels.forEach((label, index) => {
        const row = [label];
        data.datasets.forEach(dataset => {
            row.push(dataset.data[index] || 0);
        });
        rows.push(row.join(','));
    });
    
    return rows.join('\n');
}

/**
 * 下载CSV文件
 */
function downloadCSV(csvContent, filename) {
    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

/**
 * 图表截图功能
 */
function saveChartAsImage(chartName, filename) {
    if (charts[chartName]) {
        const chart = charts[chartName];
        const canvas = chart.canvas;
        const url = canvas.toDataURL('image/png');
        
        const link = document.createElement('a');
        link.download = filename || `${chartName}_chart.png`;
        link.href = url;
        link.click();
    }
}

/**
 * 重新初始化所有图表（用于主题切换等场景）
 */
function reinitializeCharts() {
    // 销毁现有图表
    Object.values(charts).forEach(chart => chart.destroy());
    
    // 重新初始化
    setTimeout(() => {
        initializeCharts();
    }, 100);
}

// 导出函数供外部使用
window.ChartsPage = {
    charts,
    updateChartData,
    exportChartData,
    saveChartAsImage,
    reinitializeCharts
};