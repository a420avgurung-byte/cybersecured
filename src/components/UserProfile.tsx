import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../AuthContext';
import { Trophy, Award, Star, CheckCircle2, LogOut, User as UserIcon } from 'lucide-react';

export const UserProfile: React.FC = () => {
  const { profile, logout, user } = useAuth();

  if (!profile) return null;

  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
      <div className="bg-stone-900 p-6 text-white relative">
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-16 h-16 bg-nobel-gold rounded-full flex items-center justify-center text-2xl font-serif border-2 border-white/20">
            {profile.displayName?.[0] || <UserIcon />}
          </div>
          <div>
            <h3 className="font-serif text-xl">{profile.displayName || 'Cyber Explorer'}</h3>
            <p className="text-stone-400 text-xs uppercase tracking-widest font-bold">Level: {Math.floor(profile.points / 500) + 1} Sentinel</p>
          </div>
          <button 
            onClick={logout}
            className="ml-auto p-2 hover:bg-white/10 rounded-full transition-colors text-stone-400 hover:text-white"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </div>
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Trophy size={80} />
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-stone-50 p-4 rounded-xl border border-stone-100 text-center">
            <div className="text-nobel-gold mb-1 flex justify-center">
              <Star size={20} fill="currentColor" />
            </div>
            <div className="text-2xl font-serif text-stone-900">{profile.points}</div>
            <div className="text-[10px] text-stone-500 uppercase font-bold tracking-widest">Total Points</div>
          </div>
          <div className="bg-stone-50 p-4 rounded-xl border border-stone-100 text-center">
            <div className="text-blue-500 mb-1 flex justify-center">
              <CheckCircle2 size={20} />
            </div>
            <div className="text-2xl font-serif text-stone-900">{profile.completedLessons.length}</div>
            <div className="text-[10px] text-stone-500 uppercase font-bold tracking-widest">Lessons Done</div>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Award size={14} /> Earned Badges
          </h4>
          <div className="flex flex-wrap gap-3">
            {profile.badges.length > 0 ? (
              profile.badges.map((badgeId) => (
                <motion.div 
                  key={badgeId}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="px-3 py-1.5 bg-nobel-gold/10 text-nobel-gold border border-nobel-gold/20 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5"
                >
                  <Star size={10} fill="currentColor" />
                  {badgeId.replace('_', ' ')}
                </motion.div>
              ))
            ) : (
              <p className="text-xs text-stone-400 italic">No badges earned yet. Complete lessons to earn them!</p>
            )}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-4">Recent Progress</h4>
          <div className="space-y-3">
            {profile.completedLessons.slice(-3).map((lessonId) => (
              <div key={lessonId} className="flex items-center gap-3 text-sm text-stone-600">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="capitalize">{lessonId}</span>
                <span className="ml-auto text-[10px] text-stone-400">Completed</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
