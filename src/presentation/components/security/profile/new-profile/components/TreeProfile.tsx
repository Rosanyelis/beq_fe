// import React, { useState, useEffect } from 'react';

// export interface TreeNode {
//   id: string;
//   label: string;
//   children: TreeNode[];
//   checked: boolean;
// }

// interface TreeViewProps {
//   data: TreeNode[];
//   isExpanded: boolean;
//   onCheckboxChange: (selectedIds: string[], isParent: boolean) => void;
// }

// const TreeView: React.FC<TreeViewProps> = ({ data, isExpanded, onCheckboxChange }) => {
//   const [expandedNodes, setExpandedNodes] = useState<string[]>([]);
//   const [treeData, setTreeData] = useState<TreeNode[]>(data);

//   useEffect(() => {
//     setTreeData(data);
//   }, [data]);

//   useEffect(() => {
//     if (isExpanded) {
//       const expandAllNodes = (nodes: TreeNode[]): string[] => {
//         return nodes.flatMap((node) => [node.id, ...expandAllNodes(node.children)]);
//       };
//       const expanded = expandAllNodes(data);
//       setExpandedNodes(expanded);
//     } else {
//       setExpandedNodes([]);
//     }
//   }, [isExpanded, data]);

//   const handleCheckboxChange = (nodeId: string, isParent: boolean = false) => {
//     const updateNode = (nodes: TreeNode[], nodeId: string): TreeNode[] => {
//       return nodes.map((node) => {
//         if (node.id === nodeId) {
//           const newChecked = !node.checked;

//           // Actualiza los nodos hijo si es un nodo padre
//           if (isParent) {
//             return {
//               ...node,
//               checked: newChecked,
//               children: node.children.map((child) => ({
//                 ...child,
//                 checked: newChecked,
//               })),
//             };
//           }

//           return {
//             ...node,
//             checked: newChecked,
//           };
//         }
//         return {
//           ...node,
//           children: updateNode(node.children, nodeId),
//         };
//       });
//     };

//     const updatedData = updateNode(treeData, nodeId);
//     setTreeData(updatedData);

//     // Obtener los ids seleccionados
//     const getSelectedIds = (nodes: TreeNode[]): string[] =>
//       nodes.flatMap((node) =>
//         node.checked ? [node.id] : node.children.length > 0 ? getSelectedIds(node.children) : []
//       );

//     const selectedIds = getSelectedIds(updatedData);

//     onCheckboxChange(selectedIds, isParent);
//   };

//   const renderNode = (node: TreeNode, depth: number = 0) => {
//     const isExpanded = expandedNodes.includes(node.id);
//     const isParent = node.children && node.children.length > 0;

//     return (
//       <div key={node.id} style={{ marginLeft: `${depth * 20}px` }}>
//         <div className="py-2">
//           <label className="form-check form-check-inline form-check-solid form-check-lg user-select-none cursor-pointer">
//             <input
//               type="checkbox"
//               className="form-check-input cursor-pointer"
//               checked={node.checked}
//               onChange={() => handleCheckboxChange(node.id, isParent)}
//             />
//             <span className="ps-2 text-muted fw-bolder fs-7 text-uppercase">{node.label}</span>
//           </label>
//         </div>
//         {isExpanded && node.children.length > 0 && (
//           <div>{node.children.map((child) => renderNode(child, depth + 1))}</div>
//         )}
//       </div>
//     );
//   };

//   return <div>{treeData.map((node) => renderNode(node))}</div>;
// };

// export default TreeView;
