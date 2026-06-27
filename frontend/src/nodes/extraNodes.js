import { createNodeComponent } from './BaseNode';
import { nodeConfigs } from './nodeConfigs';

export const TransformNode = createNodeComponent(nodeConfigs.transform);
export const FilterNode = createNodeComponent(nodeConfigs.filter);
export const ApiNode = createNodeComponent(nodeConfigs.api);
export const ConditionNode = createNodeComponent(nodeConfigs.condition);
export const DatabaseNode = createNodeComponent(nodeConfigs.database);
