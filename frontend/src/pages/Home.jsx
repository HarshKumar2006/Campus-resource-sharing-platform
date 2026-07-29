import React, { useState, useEffect } from 'react';
import api from '../services/api';
import VoteButtons from '../components/VoteButtons';
import { Search, Tag, ExternalLink, Filter } from 'lucide-react';

export default function Home() {
  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [sort, setSort] = useState('algorithmicScore');

  useEffect(() => {
    const fetchResources = async () => {
      const params = { sort };
      if (search) params.search = search;
      if (selectedTag) params.tag = selectedTag;
      const res = await api.get('/resources', { params });
      setResources(res.data);
    };
    fetchResources();
  }, [search, selectedTag, sort]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Search & Curation Header */}
      <div className="mb-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-md">
        <h1 className="text-3xl font-extrabold mb-2">College Resource Sharing Platform</h1>
        <p className="text-indigo-100 mb-6">Algorithmically curated study materials, PYQs, and lecture notes.</p>
        
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by title, subject (e.g. Operating Systems, DBMS)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-xl text-gray-900 border-0 focus:ring-2 focus:ring-white shadow-sm"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-white/20 text-white rounded-xl px-4 py-2.5 border border-white/30 focus:outline-none font-medium"
          >
            <option value="algorithmicScore" className="text-gray-900">🔥 Algorithmic Best (Wilson Score)</option>
            <option value="upvotes" className="text-gray-900">⭐ Most Upvoted</option>
            <option value="createdAt" className="text-gray-900">🕒 Newest Uploads</option>
          </select>
        </div>
      </div>

      {/* Tag Filters */}
      {selectedTag && (
        <div className="mb-4 flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-lg w-fit">
          <Tag className="w-4 h-4" />
          <span className="text-sm font-medium">Filtering by tag: #{selectedTag}</span>
          <button onClick={() => setSelectedTag('')} className="ml-2 font-bold hover:text-red-600">×</button>
        </div>
      )}

      {/* Resource Feed */}
      <div className="space-y-4">
        {resources.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
            <p className="text-gray-500">No resources found matching your search criteria.</p>
          </div>
        ) : (
          resources.map((res) => (
            <div key={res._id} className="card flex gap-4">
              <VoteButtons 
                resourceId={res._id} 
                initialNetScore={res.netScore} 
                initialUpvotes={res.upvotes} 
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                    {res.category} • Semester {res.semester}
                  </span>
                  <span className="text-xs text-gray-400">Score: {res.algorithmicScore}</span>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mt-1 hover:text-indigo-600">
                  <a href={res.resourceLink} target="_blank" rel="noreferrer" className="flex items-center gap-1.5">
                    <span>{res.title}</span>
                    <ExternalLink className="w-4 h-4 text-gray-400" />
                  </a>
                </h3>
                
                <p className="text-gray-600 text-sm mt-1.5 line-clamp-2">{res.description}</p>
                
                <div className="flex items-center justify-between mt-4 text-xs text-gray-500">
                  <div className="flex flex-wrap gap-1.5">
                    {res.tags.map(tag => (
                      <button
                        key={tag}
                        onClick={() => setSelectedTag(tag)}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-600 px-2 py-0.5 rounded text-xs transition"
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                  <span>Shared by <strong className="text-gray-700">{res.author?.name || 'Student'}</strong></span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
