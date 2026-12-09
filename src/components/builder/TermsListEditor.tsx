import React, { useState } from 'react';
import { Plus, Trash2, Pencil, Check, X } from 'lucide-react';

interface TermsListEditorProps {
  terms: string[];
  onChange: (terms: string[]) => void;
  label?: string;
  placeholder?: string;
  emptyMessage?: string;
}

/**
 * Reusable editor for managing a list of terms & conditions with add, inline edit, and delete actions.
 */
export const TermsListEditor: React.FC<TermsListEditorProps> = ({
  terms,
  onChange,
  label,
  placeholder = 'Add new term or condition...',
  emptyMessage = 'No terms added yet.',
}) => {
  const [newTerm, setNewTerm] = useState('');
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingValue, setEditingValue] = useState('');

  const handleAdd = () => {
    const trimmed = newTerm.trim();
    if (!trimmed) return;
    onChange([...terms, trimmed]);
    setNewTerm('');
  };

  const handleStartEdit = (index: number) => {
    setEditingIndex(index);
    setEditingValue(terms[index]);
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
    setEditingValue('');
  };

  const handleSaveEdit = (index: number) => {
    const trimmed = editingValue.trim();
    if (!trimmed) return;
    const updated = terms.map((term, i) => (i === index ? trimmed : term));
    onChange(updated);
    setEditingIndex(null);
    setEditingValue('');
  };

  const handleRemove = (index: number) => {
    if (editingIndex === index) {
      handleCancelEdit();
    } else if (editingIndex !== null && editingIndex > index) {
      setEditingIndex(editingIndex - 1);
    }
    onChange(terms.filter((_, i) => i !== index));
  };

  return (
    <div className="text-xs space-y-2">
      {label && (
        <label className="block text-[11px] font-bold text-secondary uppercase tracking-wider">
          {label} ({terms.length})
        </label>
      )}

      <div className="space-y-1.5 max-h-56 overflow-auto bg-page p-2.5 border border-line rounded-md">
        {terms.length === 0 ? (
          <div className="text-center py-3 text-secondary text-[11px]">{emptyMessage}</div>
        ) : (
          terms.map((term, i) => (
            <div
              key={i}
              className="flex items-center justify-between gap-2 bg-surface p-2 border border-line rounded-sm text-primary text-xs"
            >
              {editingIndex === i ? (
                <>
                  <input
                    type="text"
                    value={editingValue}
                    onChange={e => setEditingValue(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleSaveEdit(i);
                      } else if (e.key === 'Escape') {
                        e.preventDefault();
                        handleCancelEdit();
                      }
                    }}
                    autoFocus
                    className="flex-1 h-7 px-2 border border-brand rounded-sm bg-surface text-primary text-xs focus:outline-none"
                  />
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleSaveEdit(i)}
                      disabled={!editingValue.trim()}
                      title="Save"
                      className="text-brand hover:bg-brand/10 disabled:opacity-40 p-1 rounded-xs transition-colors"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      title="Cancel"
                      className="text-secondary hover:text-primary hover:bg-page p-1 rounded-xs transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <span className="flex-1 font-medium leading-snug">{term}</span>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleStartEdit(i)}
                      title="Edit term"
                      className="text-secondary hover:text-brand hover:bg-page p-1 rounded-xs transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemove(i)}
                      title="Delete term"
                      className="text-secondary hover:text-primary hover:bg-page p-1 rounded-xs transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder={placeholder}
          value={newTerm}
          onChange={e => setNewTerm(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleAdd();
            }
          }}
          className="flex-1 h-9 px-3 border border-line rounded-sm bg-surface text-primary text-xs focus:border-brand"
        />
        <button
          type="button"
          onClick={handleAdd}
          disabled={!newTerm.trim()}
          className="bg-brand hover:bg-brand-600 disabled:opacity-50 text-white h-9 px-3.5 rounded-sm text-xs font-semibold flex items-center gap-1 transition-colors shadow-subtle shrink-0"
        >
          <Plus className="w-3.5 h-3.5" /> Add Term
        </button>
      </div>
    </div>
  );
};
