import { useState } from 'react';
import { useStore } from './store';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export const SubmitButton = () => {
  const { nodes, edges } = useStore((state) => ({ nodes: state.nodes, edges: state.edges }));
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/pipelines/parse`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error(`Backend returned ${response.status}`);
      }

      const result = await response.json();
      alert(
        `Pipeline submitted successfully!\n\nNodes: ${result.num_nodes}\nEdges: ${result.num_edges}\nIs DAG: ${
          result.is_dag ? 'Yes' : 'No'
        }`
      );
    } catch (error) {
      alert(`Could not submit pipeline. ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="submit-bar">
      <button className="submit-button" type="button" onClick={handleSubmit} disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Submit Pipeline'}
      </button>
    </div>
  );
};
