import React, { useState } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import { Card, Modal, Input, Textarea, Alert, Loading, Table, Badge } from './Common';
import { useCategories, useCreateCategory, useUpdateMenuItem, useFullMenu, useDeleteMenuItem, useCreateMenuItem } from '../hooks/useApi';
import { formatCurrency } from '../utils/helpers';

export const MenuManager = () => {
  const { data: categories, isLoading, isError } = useCategories();
  const { data: fullMenu } = useFullMenu();
  const createCategory = useCreateCategory();
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showItemModal, setShowItemModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [categoryForm, setCategoryForm] = useState({ name: '', description: '' });
  const [itemForm, setItemForm] = useState({
    name: '',
    description: '',
    price: '',
    categoryId: '',
  });

  const deleteMenuItem = useDeleteMenuItem();
  const createMenuItem = useCreateMenuItem();
  const updateMenuItem = useUpdateMenuItem();

  if (isLoading) return <Loading />;

  const handleAddCategory = async () => {
    if (!categoryForm.name) return;
    await createCategory.mutateAsync(categoryForm);
    setCategoryForm({ name: '', description: '' });
    setShowCategoryModal(false);
  };

  const handleAddMenuItem = async () => {
    if (!itemForm.name || !itemForm.categoryId || !itemForm.price) return;
    
    if (editingItem) {
      await updateMenuItem.mutateAsync({
        id: editingItem.id,
        data: itemForm,
      });
    } else {
      await createMenuItem.mutateAsync(itemForm);
    }
    
    setItemForm({ name: '', description: '', price: '', categoryId: '' });
    setEditingItem(null);
    setShowItemModal(false);
  };

  const handleDeleteMenuItem = async (id) => {
    if (window.confirm('Delete this item?')) {
      await deleteMenuItem.mutateAsync(id);
    }
  };

  const handleEditMenuItem = (item) => {
    setEditingItem(item);
    setItemForm({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      categoryId: item.categoryId,
    });
    setShowItemModal(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Menu Management</h1>
        <button
          onClick={() => setShowCategoryModal(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Category</span>
        </button>
      </div>

      {categories?.map((category) => (
        <Card key={category.id}>
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-2xl font-semibold">{category.name}</h2>
              {category.description && (
                <p className="text-gray-600">{category.description}</p>
              )}
            </div>
            <button
              onClick={() => {
                setActiveCategory(category);
                setItemForm({ ...itemForm, categoryId: category.id });
                setShowItemModal(true);
              }}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add Item</span>
            </button>
          </div>

          {fullMenu?.find((cat) => cat.id === category.id)?.menuItems?.length > 0 ? (
            <Table
              columns={[
                { key: 'name', label: 'Item' },
                {
                  key: 'price',
                  label: 'Price',
                  render: (val) => formatCurrency(val),
                },
                {
                  key: 'description',
                  label: 'Description',
                  render: (val) => val?.substring(0, 50) + '...',
                },
                {
                  key: 'actions',
                  label: 'Actions',
                  render: (_, row) => (
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEditMenuItem(row)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteMenuItem(row.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ),
                },
              ]}
              data={fullMenu?.find((cat) => cat.id === category.id)?.menuItems || []}
            />
          ) : (
            <p className="text-gray-500">No items in this category</p>
          )}
        </Card>
      ))}

      {/* Category Modal */}
      <Modal
        isOpen={showCategoryModal}
        title="Add Menu Category"
        onClose={() => setShowCategoryModal(false)}
        onConfirm={handleAddCategory}
        confirmText="Create"
      >
        <Input
          label="Category Name"
          value={categoryForm.name}
          onChange={(e) =>
            setCategoryForm({ ...categoryForm, name: e.target.value })
          }
          placeholder="e.g., Pizzas, Drinks"
        />
        <Textarea
          label="Description"
          value={categoryForm.description}
          onChange={(e) =>
            setCategoryForm({ ...categoryForm, description: e.target.value })
          }
          placeholder="Optional description"
          rows={3}
        />
      </Modal>

      {/* Item Modal */}
      <Modal
        isOpen={showItemModal}
        title={editingItem ? 'Edit Menu Item' : 'Add Menu Item'}
        onClose={() => {
          setShowItemModal(false);
          setEditingItem(null);
          setItemForm({ name: '', description: '', price: '', categoryId: '' });
        }}
        onConfirm={handleAddMenuItem}
        confirmText={editingItem ? 'Update' : 'Create'}
      >
        <Input
          label="Item Name"
          value={itemForm.name}
          onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })}
          placeholder="e.g., Margherita Pizza"
        />
        <Textarea
          label="Description"
          value={itemForm.description}
          onChange={(e) =>
            setItemForm({ ...itemForm, description: e.target.value })
          }
          placeholder="Item description"
          rows={3}
        />
        <Input
          label="Price"
          type="number"
          value={itemForm.price}
          onChange={(e) => setItemForm({ ...itemForm, price: e.target.value })}
          placeholder="0.00"
        />
      </Modal>
    </div>
  );
};

export default MenuManager;
