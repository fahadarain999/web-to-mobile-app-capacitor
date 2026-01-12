import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Database, Trash2, BarChart3, Play, CheckCircle, AlertCircle } from 'lucide-react';
import { generate100MBTestData, generate10MBTestData, clearTestData, getStorageStats } from '../utils/testDataGenerator';

const TestDataPage = () => {
    const navigate = useNavigate();
    const [isGenerating, setIsGenerating] = useState(false);
    const [progress, setProgress] = useState(null);
    const [stats, setStats] = useState(null);
    const [result, setResult] = useState(null);

    const loadStats = async () => {
        const storageStats = await getStorageStats();
        setStats(storageStats);
    };

    const handleGenerate100MB = async () => {
        setIsGenerating(true);
        setProgress(null);
        setResult(null);

        const result = await generate100MBTestData((progressData) => {
            setProgress(progressData);
        });

        setResult(result);
        setIsGenerating(false);
        await loadStats();
    };

    const handleGenerate10MB = async () => {
        setIsGenerating(true);
        setProgress(null);
        setResult(null);

        const result = await generate10MBTestData((progressData) => {
            setProgress(progressData);
        });

        setResult(result);
        setIsGenerating(false);
        await loadStats();
    };

    const handleClearData = async () => {
        if (window.confirm('Are you sure you want to clear all test data?')) {
            await clearTestData();
            setStats(null);
            setProgress(null);
            setResult(null);
            await loadStats();
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-20 font-sans">
            {/* Header */}
            <div className="bg-white border-b border-gray-100 sticky top-0 z-30">
                <div className="max-w-4xl mx-auto px-4 h-16 flex items-center gap-4">
                    <button
                        onClick={() => navigate('/seller-dashboard')}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <ArrowLeft size={20} className="text-gray-600" />
                    </button>
                    <h1 className="text-lg font-bold text-gray-900">Storage Test Utility</h1>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
                {/* Info Card */}
                <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
                    <div className="flex items-start gap-3">
                        <Database className="text-blue-600 mt-1" size={24} />
                        <div>
                            <h3 className="font-bold text-blue-900 mb-2">IndexedDB Storage Testing</h3>
                            <p className="text-sm text-blue-700 leading-relaxed">
                                This utility generates realistic test data with images to test the app's storage capacity.
                                You can generate up to 100MB of data and verify the app's performance.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Current Stats */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-gray-900 flex items-center gap-2">
                            <BarChart3 size={20} className="text-emerald-600" />
                            Current Storage Stats
                        </h3>
                        <button
                            onClick={loadStats}
                            className="text-sm text-emerald-600 hover:text-emerald-700 font-semibold"
                        >
                            Refresh
                        </button>
                    </div>

                    {stats ? (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="bg-gray-50 p-4 rounded-xl">
                                <p className="text-xs text-gray-500 font-semibold mb-1">Listings</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.listingCount}</p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-xl">
                                <p className="text-xs text-gray-500 font-semibold mb-1">Used</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.usageMB} MB</p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-xl">
                                <p className="text-xs text-gray-500 font-semibold mb-1">Quota</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.quotaMB} MB</p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-xl">
                                <p className="text-xs text-gray-500 font-semibold mb-1">Available</p>
                                <p className="text-2xl font-bold text-emerald-600">{stats.availableMB} MB</p>
                            </div>
                        </div>
                    ) : (
                        <button
                            onClick={loadStats}
                            className="w-full py-3 bg-gray-100 hover:bg-gray-200 rounded-xl font-semibold text-gray-700 transition-colors"
                        >
                            Load Stats
                        </button>
                    )}
                </div>

                {/* Actions */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
                    <h3 className="font-bold text-gray-900 mb-4">Test Actions</h3>

                    <button
                        onClick={handleGenerate10MB}
                        disabled={isGenerating}
                        className="w-full h-14 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
                    >
                        <Play size={20} />
                        Generate 10MB Test Data (Quick Test)
                    </button>

                    <button
                        onClick={handleGenerate100MB}
                        disabled={isGenerating}
                        className="w-full h-14 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
                    >
                        <Database size={20} />
                        Generate 100MB Test Data (Full Test)
                    </button>

                    <button
                        onClick={handleClearData}
                        disabled={isGenerating}
                        className="w-full h-14 bg-red-600 hover:bg-red-700 disabled:bg-gray-300 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
                    >
                        <Trash2 size={20} />
                        Clear All Test Data
                    </button>
                </div>

                {/* Progress */}
                {isGenerating && progress && (
                    <div className="bg-white rounded-2xl border border-gray-200 p-6">
                        <h3 className="font-bold text-gray-900 mb-4">Generating Data...</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Progress</span>
                                <span className="font-bold text-emerald-600">{progress.percentComplete}%</span>
                            </div>
                            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-emerald-600 transition-all duration-300"
                                    style={{ width: `${progress.percentComplete}%` }}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4 pt-2">
                                <div>
                                    <p className="text-xs text-gray-500">Listings Created</p>
                                    <p className="font-bold text-gray-900">{progress.listingCount}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Size</p>
                                    <p className="font-bold text-gray-900">{progress.sizeMB} MB</p>
                                </div>
                            </div>
                            <p className="text-sm text-gray-600 pt-2">
                                Current: <span className="font-semibold">{progress.currentListing}</span>
                            </p>
                        </div>
                    </div>
                )}

                {/* Result */}
                {result && !isGenerating && (
                    <div className={`rounded-2xl border p-6 ${result.success ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'}`}>
                        <div className="flex items-start gap-3">
                            {result.success ? (
                                <CheckCircle className="text-emerald-600 mt-1" size={24} />
                            ) : (
                                <AlertCircle className="text-red-600 mt-1" size={24} />
                            )}
                            <div className="flex-1">
                                <h3 className={`font-bold mb-2 ${result.success ? 'text-emerald-900' : 'text-red-900'}`}>
                                    {result.success ? 'Success!' : 'Error'}
                                </h3>
                                {result.success ? (
                                    <div className="text-sm space-y-1">
                                        <p className="text-emerald-700">✅ Created {result.listingCount} listings</p>
                                        <p className="text-emerald-700">✅ Storage used: {result.sizeMB} MB / {result.quotaMB} MB</p>
                                        <p className="text-emerald-700">✅ {result.percentUsed}% of quota used</p>
                                        <p className="text-emerald-700 font-semibold pt-2">
                                            You can now test the app with this data!
                                        </p>
                                    </div>
                                ) : (
                                    <p className="text-red-700">{result.error}</p>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Instructions */}
                <div className="bg-gray-100 rounded-2xl p-6">
                    <h3 className="font-bold text-gray-900 mb-3">How to Test:</h3>
                    <ol className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                            <span className="font-bold text-emerald-600">1.</span>
                            <span>Click "Generate 10MB" for a quick test or "Generate 100MB" for full capacity test</span>
                        </li>
                        <li className="flex gap-2">
                            <span className="font-bold text-emerald-600">2.</span>
                            <span>Wait for data generation to complete (may take 1-2 minutes for 100MB)</span>
                        </li>
                        <li className="flex gap-2">
                            <span className="font-bold text-emerald-600">3.</span>
                            <span>Go to Seller Dashboard to see all generated listings</span>
                        </li>
                        <li className="flex gap-2">
                            <span className="font-bold text-emerald-600">4.</span>
                            <span>Test scrolling, searching, and viewing listing details</span>
                        </li>
                        <li className="flex gap-2">
                            <span className="font-bold text-emerald-600">5.</span>
                            <span>Check browser DevTools → Application → IndexedDB to see stored data</span>
                        </li>
                        <li className="flex gap-2">
                            <span className="font-bold text-emerald-600">6.</span>
                            <span>When done, click "Clear All Test Data" to remove test listings</span>
                        </li>
                    </ol>
                </div>
            </div>
        </div>
    );
};

export default TestDataPage;
