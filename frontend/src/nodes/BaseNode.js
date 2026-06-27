import { memo, useEffect, useMemo, useState } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

const defaultWidth = 220;
const defaultHeight = 120;

const isValidJsIdentifier = (value) => /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(value.trim());

export const extractVariables = (text = '') => {
  const matches = [...text.matchAll(/\{\{\s*([^{}]+?)\s*\}\}/g)];
  return [...new Set(matches.map((match) => match[1].trim()).filter(isValidJsIdentifier))];
};

const resolveInitialValue = (field, id, data) => {
  if (data?.[field.name] !== undefined) return data[field.name];
  if (typeof field.defaultValue === 'function') return field.defaultValue(id, data);
  return field.defaultValue ?? '';
};

const NodeHandle = ({ nodeId, handle }) => (
  <Handle
    type={handle.type}
    position={handle.position || (handle.type === 'target' ? Position.Left : Position.Right)}
    id={`${nodeId}-${handle.id}`}
    className="node-handle"
    style={handle.style}
  />
);

const FieldRenderer = ({ field, value, onChange }) => {
  if (field.type === 'select') {
    return (
      <label className="node-field">
        <span>{field.label}</span>
        <select value={value} onChange={(event) => onChange(event.target.value)}>
          {field.options.map((option) => (
            <option key={option.value || option} value={option.value || option}>
              {option.label || option}
            </option>
          ))}
        </select>
      </label>
    );
  }

  if (field.type === 'textarea') {
    return (
      <label className="node-field">
        <span>{field.label}</span>
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          rows={field.rows || 3}
          placeholder={field.placeholder}
        />
      </label>
    );
  }

  return (
    <label className="node-field">
      <span>{field.label}</span>
      <input
        type={field.type || 'text'}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={field.placeholder}
      />
    </label>
  );
};

export const BaseNode = memo(({ id, data, config }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const initialFieldState = useMemo(() => {
    return (config.fields || []).reduce((acc, field) => {
      acc[field.name] = resolveInitialValue(field, id, data);
      return acc;
    }, {});
  }, [config.fields, data, id]);

  const [fieldValues, setFieldValues] = useState(initialFieldState);

  const dynamicVariables = useMemo(
    () => (config.dynamicVariablesFrom ? extractVariables(fieldValues[config.dynamicVariablesFrom]) : []),
    [config.dynamicVariablesFrom, fieldValues]
  );

  useEffect(() => {
    if (config.dynamicVariablesFrom) {
      updateNodeField(id, 'variables', dynamicVariables);
    }
  }, [id, updateNodeField, config.dynamicVariablesFrom, dynamicVariables]);

  const size = useMemo(() => {
    if (!config.autoResizeFrom) {
      return { width: config.width || defaultWidth, minHeight: config.height || defaultHeight };
    }

    const text = fieldValues[config.autoResizeFrom] || '';
    const longestLine = Math.max(...text.split('\n').map((line) => line.length), 1);
    const lineCount = Math.max(text.split('\n').length, Math.ceil(text.length / 34));

    return {
      width: Math.min(520, Math.max(240, longestLine * 8 + 80)),
      minHeight: Math.min(420, Math.max(140, lineCount * 24 + 130 + dynamicVariables.length * 10)),
    };
  }, [config, fieldValues, dynamicVariables.length]);

  const staticHandles = config.handles || [];
  const variableHandles = dynamicVariables.map((variable, index) => ({
    id: `var-${variable}`,
    label: variable,
    type: 'target',
    position: Position.Left,
    style: { top: `${Math.min(86, 28 + index * 14)}%` },
  }));

  const allHandles = [...staticHandles, ...variableHandles];

  const handleFieldChange = (fieldName, nextValue) => {
    setFieldValues((prev) => ({ ...prev, [fieldName]: nextValue }));
    updateNodeField(id, fieldName, nextValue);
  };

  return (
    <div className={`pipeline-node ${config.accent || ''}`} style={size}>
      {allHandles.map((handle) => (
        <div key={handle.id} className="handle-wrapper">
          <NodeHandle nodeId={id} handle={handle} />
          {handle.label && handle.type === 'target' && <span className="handle-label left-label">{handle.label}</span>}
          {handle.label && handle.type === 'source' && <span className="handle-label right-label">{handle.label}</span>}
        </div>
      ))}

      <div className="node-header">
        <span className="node-icon">{config.icon || '◆'}</span>
        <div>
          <div className="node-title">{config.title}</div>
          {config.subtitle && <div className="node-subtitle">{config.subtitle}</div>}
        </div>
      </div>

      {config.description && <div className="node-description">{config.description}</div>}

      {!!config.fields?.length && (
        <div className="node-body">
          {config.fields.map((field) => (
            <FieldRenderer
              key={field.name}
              field={field}
              value={fieldValues[field.name]}
              onChange={(nextValue) => handleFieldChange(field.name, nextValue)}
            />
          ))}
        </div>
      )}
    </div>
  );
});

export const createNodeComponent = (config) => {
  const GeneratedNode = (props) => <BaseNode {...props} config={config} />;
  GeneratedNode.displayName = `${config.title || 'Pipeline'}Node`;
  return GeneratedNode;
};
