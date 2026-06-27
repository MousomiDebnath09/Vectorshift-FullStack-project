import { Position } from 'reactflow';

const typeOptions = [
  { label: 'Text', value: 'Text' },
  { label: 'File', value: 'File' },
  { label: 'Image', value: 'Image' },
];

export const nodeConfigs = {
  customInput: {
    title: 'Input',
    subtitle: 'Pipeline source',
    icon: '↳',
    accent: 'accent-blue',
    fields: [
      { name: 'inputName', label: 'Name', defaultValue: (id) => id.replace('customInput-', 'input_') },
      { name: 'inputType', label: 'Type', type: 'select', defaultValue: 'Text', options: typeOptions },
    ],
    handles: [{ id: 'value', type: 'source', position: Position.Right, label: 'value' }],
  },
  llm: {
    title: 'LLM',
    subtitle: 'Generate response',
    icon: '✦',
    accent: 'accent-purple',
    description: 'Combines system context and prompt into a model response.',
    handles: [
      { id: 'system', type: 'target', position: Position.Left, label: 'system', style: { top: '38%' } },
      { id: 'prompt', type: 'target', position: Position.Left, label: 'prompt', style: { top: '68%' } },
      { id: 'response', type: 'source', position: Position.Right, label: 'response' },
    ],
  },
  customOutput: {
    title: 'Output',
    subtitle: 'Pipeline result',
    icon: '⇥',
    accent: 'accent-green',
    fields: [
      { name: 'outputName', label: 'Name', defaultValue: (id) => id.replace('customOutput-', 'output_') },
      { name: 'outputType', label: 'Type', type: 'select', defaultValue: 'Text', options: typeOptions },
    ],
    handles: [{ id: 'value', type: 'target', position: Position.Left, label: 'value' }],
  },
  text: {
    title: 'Text',
    subtitle: 'Template builder',
    icon: 'T',
    accent: 'accent-orange',
    autoResizeFrom: 'text',
    dynamicVariablesFrom: 'text',
    fields: [
      {
        name: 'text',
        label: 'Text',
        type: 'textarea',
        rows: 4,
        defaultValue: '{{input}}',
        placeholder: 'Write text and add variables like {{ input }}',
      },
    ],
    handles: [{ id: 'output', type: 'source', position: Position.Right, label: 'text' }],
  },
  transform: {
    title: 'Transform',
    subtitle: 'Format data',
    icon: '⌁',
    accent: 'accent-cyan',
    fields: [
      { name: 'operation', label: 'Operation', type: 'select', defaultValue: 'Normalize', options: ['Normalize', 'Summarize', 'Extract JSON'] },
    ],
    handles: [
      { id: 'input', type: 'target', position: Position.Left, label: 'input' },
      { id: 'output', type: 'source', position: Position.Right, label: 'output' },
    ],
  },
  filter: {
    title: 'Filter',
    subtitle: 'Apply condition',
    icon: '◈',
    accent: 'accent-pink',
    fields: [{ name: 'condition', label: 'Condition', defaultValue: 'score > 0.8' }],
    handles: [
      { id: 'items', type: 'target', position: Position.Left, label: 'items' },
      { id: 'passed', type: 'source', position: Position.Right, label: 'passed', style: { top: '42%' } },
      { id: 'failed', type: 'source', position: Position.Right, label: 'failed', style: { top: '72%' } },
    ],
  },
  api: {
    title: 'API Call',
    subtitle: 'Fetch external data',
    icon: '☍',
    accent: 'accent-blue',
    fields: [
      { name: 'method', label: 'Method', type: 'select', defaultValue: 'GET', options: ['GET', 'POST', 'PUT'] },
      { name: 'url', label: 'URL', defaultValue: 'https://api.example.com' },
    ],
    handles: [
      { id: 'payload', type: 'target', position: Position.Left, label: 'payload' },
      { id: 'response', type: 'source', position: Position.Right, label: 'response' },
    ],
  },
  condition: {
    title: 'Condition',
    subtitle: 'Branch flow',
    icon: '◇',
    accent: 'accent-yellow',
    fields: [{ name: 'expression', label: 'Expression', defaultValue: 'status === "ok"' }],
    handles: [
      { id: 'input', type: 'target', position: Position.Left, label: 'input' },
      { id: 'true', type: 'source', position: Position.Right, label: 'true', style: { top: '42%' } },
      { id: 'false', type: 'source', position: Position.Right, label: 'false', style: { top: '72%' } },
    ],
  },
  database: {
    title: 'Database',
    subtitle: 'Read or write records',
    icon: '▣',
    accent: 'accent-green',
    fields: [
      { name: 'table', label: 'Table', defaultValue: 'users' },
      { name: 'action', label: 'Action', type: 'select', defaultValue: 'Read', options: ['Read', 'Write', 'Upsert'] },
    ],
    handles: [
      { id: 'query', type: 'target', position: Position.Left, label: 'query' },
      { id: 'rows', type: 'source', position: Position.Right, label: 'rows' },
    ],
  },
};

export const toolbarNodes = [
  { type: 'customInput', label: 'Input' },
  { type: 'llm', label: 'LLM' },
  { type: 'customOutput', label: 'Output' },
  { type: 'text', label: 'Text' },
  { type: 'transform', label: 'Transform' },
  { type: 'filter', label: 'Filter' },
  { type: 'api', label: 'API Call' },
  { type: 'condition', label: 'Condition' },
  { type: 'database', label: 'Database' },
];
