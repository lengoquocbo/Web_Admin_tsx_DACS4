const SystemStatus = () => {
  return (
    <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-xl p-6 shadow">
      <h3 className="text-xl font-bold mb-2">System Status</h3>
      <p className="text-blue-100">All systems operational</p>
      <div className="flex items-center mt-3 space-x-2">
        <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
        <span className="text-sm">Server healthy</span>
      </div>
    </div>
  );
};

export default SystemStatus;
