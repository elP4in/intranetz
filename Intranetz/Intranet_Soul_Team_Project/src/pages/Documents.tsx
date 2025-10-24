import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  FileText, 
  Search, 
  Filter, 
  Plus, 
  Upload, 
  Download, 
  Share, 
  MoreVertical,
  Grid,
  List,
  Calendar,
  User,
  Tag
} from 'lucide-react'

export const Documents: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const documents = [
    {
      id: 1,
      name: 'Project Proposal Q1 2025',
      type: 'Document',
      author: 'John Doe',
      updated: '2 hours ago',
      size: '2.4 MB',
      tags: ['project', 'proposal', 'Q1'],
      isStarred: true,
    },
    {
      id: 2,
      name: 'Team Meeting Notes',
      type: 'Document',
      author: 'Jane Smith',
      updated: '4 hours ago',
      size: '1.2 MB',
      tags: ['meeting', 'notes', 'team'],
      isStarred: false,
    },
    {
      id: 3,
      name: 'Budget Analysis 2025',
      type: 'Spreadsheet',
      author: 'Mike Johnson',
      updated: '1 day ago',
      size: '3.8 MB',
      tags: ['budget', 'analysis', '2025'],
      isStarred: true,
    },
    {
      id: 4,
      name: 'Product Roadmap',
      type: 'Presentation',
      author: 'Sarah Wilson',
      updated: '2 days ago',
      size: '5.2 MB',
      tags: ['product', 'roadmap', 'strategy'],
      isStarred: false,
    },
    {
      id: 5,
      name: 'Security Guidelines',
      type: 'Document',
      author: 'Alex Brown',
      updated: '3 days ago',
      size: '1.8 MB',
      tags: ['security', 'guidelines', 'policy'],
      isStarred: true,
    },
    {
      id: 6,
      name: 'User Research Report',
      type: 'Document',
      author: 'Emma Davis',
      updated: '1 week ago',
      size: '4.1 MB',
      tags: ['research', 'user', 'report'],
      isStarred: false,
    },
  ]

  const categories = [
    { id: 'all', name: 'All Documents', count: documents.length },
    { id: 'recent', name: 'Recent', count: documents.filter(d => d.updated.includes('hour')).length },
    { id: 'starred', name: 'Starred', count: documents.filter(d => d.isStarred).length },
    { id: 'shared', name: 'Shared with me', count: 12 },
  ]

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'all' || 
                           (selectedCategory === 'recent' && doc.updated.includes('hour')) ||
                           (selectedCategory === 'starred' && doc.isStarred)
    
    return matchesSearch && matchesCategory
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Documents</h1>
          <p className="text-gray-600">Manage and organize your documents</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="btn-primary flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>New Document</span>
          </button>
          <button className="btn-secondary flex items-center space-x-2">
            <Upload className="w-4 h-4" />
            <span>Upload</span>
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center space-x-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name} ({category.count})
                </option>
              ))}
            </select>

            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
            </button>

            <div className="flex border border-gray-300 rounded-lg">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-primary-100 text-primary-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-primary-100 text-primary-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Documents Grid/List */}
      <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'space-y-4'}>
        {filteredDocuments.map((doc, index) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={viewMode === 'grid' ? 'bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200' : 'bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow duration-200'}
          >
            {viewMode === 'grid' ? (
              // Grid View
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex items-center space-x-2">
                    {doc.isStarred && <span className="text-yellow-500">★</span>}
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <MoreVertical className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 truncate">{doc.name}</h3>
                  <p className="text-sm text-gray-500">{doc.type}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{doc.author}</span>
                    <span>{doc.size}</span>
                  </div>
                  <div className="text-xs text-gray-500">{doc.updated}</div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {doc.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="px-2 py-1 bg-gray-100 text-xs rounded">{tag}</span>
                  ))}
                  {doc.tags.length > 2 && (
                    <span className="px-2 py-1 bg-gray-100 text-xs rounded">+{doc.tags.length - 2}</span>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <button className="text-sm text-primary-600 hover:text-primary-700">Open</button>
                  <div className="flex items-center space-x-2">
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <Share className="w-4 h-4 text-gray-400" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <Download className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              // List View
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold text-gray-900 truncate">{doc.name}</h3>
                    {doc.isStarred && <span className="text-yellow-500">★</span>}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>{doc.type}</span>
                    <span>•</span>
                    <span>{doc.author}</span>
                    <span>•</span>
                    <span>{doc.updated}</span>
                    <span>•</span>
                    <span>{doc.size}</span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {doc.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 bg-gray-100 text-xs rounded">{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button className="p-2 hover:bg-gray-100 rounded">
                    <Share className="w-4 h-4 text-gray-400" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded">
                    <Download className="w-4 h-4 text-gray-400" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded">
                    <MoreVertical className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredDocuments.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No documents found</h3>
          <p className="text-gray-600 mb-6">Try adjusting your search or filters</p>
          <button className="btn-primary">Create your first document</button>
        </motion.div>
      )}
    </div>
  )
}

export default Documents




