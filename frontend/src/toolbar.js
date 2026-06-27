import { DraggableNode } from './draggableNode';
import { toolbarNodes } from './nodes/nodeConfigs';

export const PipelineToolbar = () => {
  return (
    <header className="toolbar-shell">
      <div className="toolbar-title-block">
        <p className="eyebrow">VectorShift Pipeline Builder</p>
        <h1>Build, connect, and validate your workflow</h1>
      </div>
      <div className="toolbar-nodes">
        {toolbarNodes.map((node) => (
          <DraggableNode key={node.type} type={node.type} label={node.label} />
        ))}
      </div>
    </header>
  );
};
