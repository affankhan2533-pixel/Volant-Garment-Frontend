'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Users, Package, ShoppingBag, TrendingUp, Plus, Edit, Trash2, Eye } from 'lucide-react';
import useAuthStore from '../../store/useAuthStore.js';
import { formatPrice } from '../../lib/utils.js';
import Button from '../../components/ui/Button.jsx';
import { staggerContainer, staggerItem } from '../../animations/variants.js';
import api from '../../services/api.js';

export default function AdminDashboard() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!isAuthenticated) { router.push('/login'); return; }
    if (user && user.role !== 'admin') { router.push('/'); return; }

    api.get('/admin/stats')
      .then((res) => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [isAuthenticated, user]);

  const statCards = stats ? [
    { label: 'Total Revenue', value: formatPrice(stats.stats.totalRevenue), icon: TrendingUp, color: 'text-[#C8A96B]' },
    { label: 'Total Orders', value: stats.stats.totalOrders, icon: ShoppingBag, color: 'text-blue-500' },
    { label: 'Total Products', value: stats.stats.totalProducts, icon: Package, color: 'text-green-500' },
    { label: 'Total Users', value: stats.stats.totalUsers, icon: Users, color: 'text-purple-500' },
  ] : [];

  const orderStatusColors = {
    processing: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-blue-100 text-blue-700',
    shipped: 'bg-purple-100 text-purple-700',
    delivered: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
  };

  return (
    <div className="min-h-screen">
      <div className="container-luxury py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#C8A96B] mb-1">Admin Panel</p>
            <h1 className="font-heading text-3xl">Dashboard</h1>
          </div>
          <Button variant="gold" size="sm" onClick={() => router.push('/admin/products/new')}>
            <Plus size={14} /> Add Product
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 border-b border-[#E5E2DC] dark:border-[#2A2A2A] mb-8">
          {['overview', 'orders', 'products', 'users'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-[11px] tracking-widest uppercase pb-3 border-b-2 transition-all capitalize ${activeTab === tab ? 'border-[#C8A96B] text-[#C8A96B]' : 'border-transparent text-[#9E9B95] hover:text-[#0F0F0F] dark:hover:text-[#F8F5F0]'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => <div key={i} className="skeleton h-28" />)}
          </div>
        ) : (
          <>
            {/* Overview */}
            {activeTab === 'overview' && (
              <div>
                {/* Stat cards */}
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10"
                >
                  {statCards.map(({ label, value, icon: Icon, color }) => (
                    <motion.div
                      key={label}
                      variants={staggerItem}
                      className="border border-[#E5E2DC] dark:border-[#2A2A2A] p-5"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-[10px] tracking-widest uppercase text-[#9E9B95]">{label}</p>
                        <Icon size={18} className={color} />
                      </div>
                      <p className="font-heading text-2xl">{value}</p>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Recent orders */}
                <div>
                  <h2 className="font-heading text-xl mb-5">Recent Orders</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-[#E5E2DC] dark:border-[#2A2A2A]">
                          {['Order ID', 'Customer', 'Amount', 'Status', 'Date'].map((h) => (
                            <th key={h} className="text-left py-3 px-2 text-[10px] tracking-widest uppercase text-[#9E9B95] font-medium">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {stats?.recentOrders?.map((order) => (
                          <tr key={order._id} className="border-b border-[#E5E2DC] dark:border-[#2A2A2A] hover:bg-[#F2F0ED] dark:hover:bg-[#1A1A1A] transition-colors">
                            <td className="py-3 px-2 font-mono text-xs">#{order._id.slice(-8).toUpperCase()}</td>
                            <td className="py-3 px-2">{order.user?.name}</td>
                            <td className="py-3 px-2">{formatPrice(order.totalAmount)}</td>
                            <td className="py-3 px-2">
                              <span className={`text-[9px] tracking-widest uppercase px-2 py-1 rounded-full ${orderStatusColors[order.orderStatus] || ''}`}>
                                {order.orderStatus}
                              </span>
                            </td>
                            <td className="py-3 px-2 text-[#9E9B95]">
                              {new Date(order.createdAt).toLocaleDateString('en-IN')}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Low stock */}
                {stats?.lowStockProducts?.length > 0 && (
                  <div className="mt-10">
                    <h2 className="font-heading text-xl mb-5 text-red-500">Low Stock Alert</h2>
                    <div className="flex flex-col gap-3">
                      {stats.lowStockProducts.map((p) => (
                        <div key={p._id} className="flex items-center justify-between border border-red-200 dark:border-red-900/30 p-4">
                          <span className="text-sm">{p.name}</span>
                          <span className="text-sm text-red-500 font-medium">{p.totalStock} left</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Other tabs — placeholder */}
            {activeTab !== 'overview' && (
              <div className="text-center py-16">
                <p className="font-heading text-2xl mb-2 capitalize">{activeTab} Management</p>
                <p className="text-sm text-[#9E9B95]">Full {activeTab} management panel — connect to the respective API endpoints.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
