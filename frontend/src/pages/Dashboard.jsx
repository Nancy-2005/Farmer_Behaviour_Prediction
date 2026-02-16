import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { farmerAPI, resultsAPI } from '../utils/api';
import {
    FaTractor, FaDownload, FaLightbulb, FaUniversity, FaSignOutAlt,
    FaChartLine, FaStar, FaLeaf, FaMobileAlt, FaFemale, FaRupeeSign, FaSeedling
} from 'react-icons/fa';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const Dashboard = ({ user, onLogout }) => {
    const { t } = useLanguage();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [farmerData, setFarmerData] = useState(null);
    const [adoptionResult, setAdoptionResult] = useState(null);
    const [recommendations, setRecommendations] = useState(null);
    const [schemes, setSchemes] = useState([]);
    const [activeTab, setActiveTab] = useState('Central');

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const [profileRes, adoptionRes, recommendationsRes, schemesRes] = await Promise.all([
                farmerAPI.getProfile(user.user_id),
                resultsAPI.getAdoptionResult(user.user_id),
                resultsAPI.getRecommendations(user.user_id),
                resultsAPI.getSchemes(user.user_id),
            ]);

            setFarmerData(profileRes.data.farmer_data);
            setAdoptionResult(adoptionRes.data);
            setRecommendations(recommendationsRes.data);
            setSchemes(schemesRes.data.schemes);
        } catch (error) {
            console.error('Failed to fetch dashboard data:', error);
            if (error.response?.status === 404) {
                // No farmer data yet, redirect to form
                navigate('/form');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleDownloadReport = async () => {
        try {
            const response = await resultsAPI.downloadReport(user.user_id);
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `farmer_report_${user.name}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('Failed to download report:', error);
            alert('Failed to download report');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-2xl text-farm-green-600">Loading Dashboard...</div>
            </div>
        );
    }

    if (!farmerData || !adoptionResult) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="card text-center">
                    <h2 className="text-2xl font-bold mb-4">No Data Found</h2>
                    <button onClick={() => navigate('/form')} className="btn-primary">
                        Fill Farmer Form
                    </button>
                </div>
            </div>
        );
    }

    const adoptionScore = adoptionResult.adoption_score || 0;
    const adoptionCategory = adoptionResult.adoption_category || 'N/A';
    const segment = adoptionResult.segmentation_cluster || 'N/A';

    // Chart data for adoption score
    const doughnutData = {
        labels: ['Adoption Score', 'Remaining'],
        datasets: [{
            data: [adoptionScore, 100 - adoptionScore],
            backgroundColor: [
                adoptionScore >= 70 ? '#16a34a' : adoptionScore >= 40 ? '#eab308' : '#dc2626',
                '#e5e7eb'
            ],
            borderWidth: 0,
        }]
    };

    const doughnutOptions = {
        cutout: '70%',
        plugins: {
            legend: { display: false },
            tooltip: { enabled: true }
        }
    };

    // Technology usage chart
    const techData = {
        labels: ['Technologies Used', 'Schemes Aware'],
        datasets: [{
            label: 'Count',
            data: [
                farmerData.technologies_used?.length || 0,
                farmerData.schemes_aware?.length || 0
            ],
            backgroundColor: ['#0ea5e9', '#16a34a'],
        }]
    };

    const barOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
        },
        scales: {
            y: { beginAtZero: true }
        }
    };

    const getBadgeClass = (category) => {
        if (category === 'High') return 'badge-high';
        if (category === 'Moderate') return 'badge-moderate';
        return 'badge-low';
    };

    // Filter schemes by category
    const womenSchemeIds = ['women_shg', 'nabard_women', 'namo_drone_didi', 'women_subsidy'];
    const digitalSchemeIds = ['uzhavar_santhai', 'grains_portal', 'agristack', 'namma_arasu'];

    // Check if ID exists before filtering to avoid errors if ID is undefined
    const womenSchemes = schemes.filter(s => s.id && womenSchemeIds.includes(s.id));
    const digitalSchemes = schemes.filter(s => s.id && digitalSchemeIds.includes(s.id));
    const tnSchemes = schemes.filter(s => s.id && s.id.startsWith('tn_'));
    const cenSchemes = schemes.filter(s => s.id && !s.id.startsWith('tn_') && !womenSchemeIds.includes(s.id) && !digitalSchemeIds.includes(s.id));

    const getSchemesToDisplay = () => {
        switch (activeTab) {
            case 'State': return tnSchemes;
            case 'Women': return womenSchemes;
            case 'Digital': return digitalSchemes;
            default: return cenSchemes;
        }
    };

    return (
        <div className="min-h-screen p-4 py-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="card mb-6">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="flex items-center space-x-4 mb-4 md:mb-0">
                            <div className="icon-container bg-farm-green-100 text-farm-green-600">
                                <FaTractor />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-farm-green-800">
                                    {t('welcome')}, {user.name}!
                                </h1>
                                <p className="text-gray-600 font-medium text-lg"><span className="text-farm-brown-600">District:</span> {user.district}</p>
                            </div>
                        </div>
                        <button onClick={onLogout} className="btn-outline flex items-center gap-2">
                            <FaSignOutAlt /> {t('logout')}
                        </button>
                    </div>
                </div>

                {/* Adoption Score Section */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                    {/* Adoption Meter */}
                    <div className="card text-center">
                        <h3 className="text-xl font-bold text-gray-800 mb-4">{t('adoptionScore')}</h3>
                        <div className="relative w-48 h-48 mx-auto mb-4">
                            <Doughnut data={doughnutData} options={doughnutOptions} />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="text-4xl font-bold text-farm-green-700">{adoptionScore}%</div>
                                </div>
                            </div>
                        </div>
                        <div className={`badge ${getBadgeClass(adoptionCategory)} text-lg`}>
                            {adoptionCategory}
                        </div>
                    </div>

                    {/* Technology Usage Chart */}
                    <div className="card">
                        <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                            <FaChartLine className="inline mr-2" />
                            Your Progress
                        </h3>
                        <Bar data={techData} options={barOptions} />
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="card mb-6">
                    <h2 className="text-2xl font-bold text-farm-green-800 mb-4">Quick Actions</h2>
                    <div className="grid md:grid-cols-3 gap-4">
                        <button onClick={handleDownloadReport} className="btn-primary">
                            <FaDownload /> {t('report')}
                        </button>
                        <button onClick={() => navigate('/form')} className="btn-secondary">
                            <FaLeaf /> Update Profile
                        </button>
                        <a href="#recommendations" className="btn-outline text-center">
                            <FaLightbulb /> View Recommendations
                        </a>
                    </div>
                </div>

                {/* Recommendations Section */}
                <div id="recommendations" className="mb-6">
                    <h2 className="text-3xl font-bold text-farm-green-800 mb-2 flex items-center">
                        <FaLightbulb className="mr-3" /> {t('recommendations')}
                    </h2>
                    <p className="text-gray-600 mb-6 font-medium">
                        Tailored for your <span className={`font-bold ${getBadgeClass(adoptionCategory)}`}>{adoptionCategory}</span> adoption level.
                    </p>

                    {/* Crop Recommendations */}
                    {recommendations?.crops && recommendations.crops.length > 0 && (
                        <div className="mb-6">
                            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Alternative Crop Suggestions</h3>
                            <div className="grid md:grid-cols-3 gap-4">
                                {recommendations.crops.map((crop, index) => (
                                    <div key={index} className="card">
                                        <h4 className="text-lg font-bold text-farm-brown-700 mb-2">{crop.crop}</h4>
                                        <p className="text-gray-700 mb-2">{crop.reason}</p>
                                        <div className="text-sm text-gray-600">
                                            <strong>Technologies:</strong> {crop.technologies.join(', ')}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Technology Recommendations */}
                    {recommendations?.technologies && recommendations.technologies.length > 0 && (
                        <div className="mb-6">
                            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Recommended Technologies</h3>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {recommendations.technologies.map((tech, index) => (
                                    <div key={index} className="card-hover">
                                        <h4 className="text-lg font-bold text-farm-green-700 mb-2">
                                            {tech.name}
                                        </h4>
                                        <p className="text-sm text-gray-600 mb-2">{tech.name_ta}</p>
                                        <p className="text-gray-700 mb-3">{tech.description}</p>
                                        <div className="border-t pt-3">
                                            <p className="text-sm font-semibold text-gray-800">Cost: {tech.cost}</p>
                                            <p className="text-sm text-green-600">{tech.subsidy}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Government Schemes Section */}
                <div className="mb-6">
                    <h2 className="text-3xl font-bold text-farm-green-800 mb-6 flex items-center">
                        <FaUniversity className="mr-3" /> {t('schemes')}
                    </h2>
                    <p className="text-gray-600 mb-6">
                        Highly relevant schemes based on your profile and adoption readiness.
                    </p>

                    {/* Tabs */}
                    <div className="flex space-x-2 mb-6 overflow-x-auto pb-2">
                        <button
                            className={`px-4 py-2 rounded-full font-semibold transition-colors ${activeTab === 'Central' ? 'bg-farm-green-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                            onClick={() => setActiveTab('Central')}
                        >
                            Central Govt
                        </button>
                        <button
                            className={`px-4 py-2 rounded-full font-semibold transition-colors ${activeTab === 'State' ? 'bg-farm-green-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                            onClick={() => setActiveTab('State')}
                        >
                            <FaSeedling className="inline mr-1" /> TN State
                        </button>
                        <button
                            className={`px-4 py-2 rounded-full font-semibold transition-colors ${activeTab === 'Women' ? 'bg-farm-green-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                            onClick={() => setActiveTab('Women')}
                        >
                            <FaFemale className="inline mr-1" /> Women
                        </button>
                        <button
                            className={`px-4 py-2 rounded-full font-semibold transition-colors ${activeTab === 'Digital' ? 'bg-farm-green-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                            onClick={() => setActiveTab('Digital')}
                        >
                            <FaMobileAlt className="inline mr-1" /> Digital
                        </button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        {getSchemesToDisplay().length > 0 ? (
                            getSchemesToDisplay().map((scheme, index) => (
                                <div key={index} className="card-hover">
                                    <div className="flex items-start justify-between mb-3">
                                        <div>
                                            <h4 className="text-lg font-bold text-farm-sky-700">{scheme.name}</h4>
                                            <p className="text-sm text-gray-600">{scheme.name_ta}</p>
                                        </div>
                                        <span className={`badge ${scheme.type === 'Insurance' ? 'badge-moderate' : 'badge-high'}`}>
                                            {scheme.type}
                                        </span>
                                    </div>
                                    <p className="text-gray-700 mb-2">{scheme.description}</p>
                                    <p className="text-sm text-gray-600 mb-2">{scheme.description_ta}</p>
                                    <div className="border-t pt-3">
                                        <p className="text-sm font-semibold text-green-600">Benefits: {scheme.benefits}</p>
                                        {scheme.link && (
                                            <a
                                                href={scheme.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-sm text-farm-sky-600 hover:underline mt-2 inline-block"
                                            >
                                                Learn More →
                                            </a>
                                        )}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-2 text-center text-gray-500 py-8">
                                No schemes found in this category for your profile.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
