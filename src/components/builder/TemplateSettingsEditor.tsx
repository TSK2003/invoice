import React from 'react';
import { DocumentTemplateConfig } from '../../types/template';
import { Settings } from 'lucide-react';
import { TermsListEditor } from './TermsListEditor';

interface TemplateProps {
  template: DocumentTemplateConfig;
  onChangeTemplate: (tmpl: DocumentTemplateConfig) => void;
  onSaveTemplate?: () => void;
}

export const TemplateSettingsEditor: React.FC<TemplateProps> = ({
  template,
  onChangeTemplate,
  onSaveTemplate,
}) => {

  return (
    <div className="bg-surface p-5 rounded-md border border-line shadow-subtle space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between border-b border-line pb-3.5">
        <div>
          <h2 className="text-base font-bold text-primary flex items-center gap-2">
            <Settings className="w-4 h-4 text-brand" />
            Document Template Settings
          </h2>
          <p className="text-xs text-secondary mt-0.5">
            Active: <span className="font-semibold text-primary">{template.name}</span>. Configure global default terms and document layout style.
          </p>
        </div>

        {onSaveTemplate && (
          <button
            type="button"
            onClick={onSaveTemplate}
            className="bg-brand hover:bg-brand-600 text-white px-3.5 py-1.5 rounded-sm text-xs font-semibold transition-colors shadow-subtle"
          >
            Save Template Settings
          </button>
        )}
      </div>

      {/* Basic Settings */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div>
          <label className="block text-[11px] font-semibold text-secondary mb-1">Template Name</label>
          <input
            type="text"
            value={template.name}
            onChange={e => onChangeTemplate({ ...template, name: e.target.value })}
            className="w-full h-9 px-3 border border-line rounded-sm bg-surface text-primary text-xs font-semibold focus:border-brand"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-secondary mb-1">Header Style</label>
          <select
            value={template.headerStyle}
            onChange={e => onChangeTemplate({ ...template, headerStyle: e.target.value as any })}
            className="w-full h-9 px-3 border border-line rounded-sm bg-surface text-primary text-xs focus:border-brand"
          >
            <option value="standard">Standard Corporate (Header Rule)</option>
            <option value="modern">Modern Minimal</option>
            <option value="compact">Compact Dense</option>
          </select>
        </div>
      </div>

      {/* Quotation Terms Management */}
      <div className="border-t border-line pt-4">
        <TermsListEditor
          label="Default Quotation Terms & Conditions"
          terms={template.defaultTermsQuotation}
          onChange={terms => onChangeTemplate({ ...template, defaultTermsQuotation: terms })}
          placeholder="Add new quotation term..."
        />
      </div>

      {/* Invoice Terms Management */}
      <div className="border-t border-line pt-4">
        <TermsListEditor
          label="Default Tax Invoice Terms & Conditions"
          terms={template.defaultTermsInvoice}
          onChange={terms => onChangeTemplate({ ...template, defaultTermsInvoice: terms })}
          placeholder="Add new invoice term..."
        />
      </div>
    </div>
  );
};

