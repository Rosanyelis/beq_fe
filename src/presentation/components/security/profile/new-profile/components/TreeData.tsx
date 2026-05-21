import React, { useState, useEffect } from "react";
import { getMenuItems } from "../../../../../../application/useCases/security/profile";
import { MenuItem } from "../../../../../../domain/models/security/profileModel";

interface TreeNode {
  id: string;
  label: string;
  children: TreeNode[];
  checked: boolean;
}

const TreeViewContainer: React.FC<{
  isExpanded: boolean;
  selectedIds: number[];
  onSelectionChange: (selectedIds: string[]) => void;
}> = ({ isExpanded, selectedIds, onSelectionChange }) => {
  const [treeData, setTreeData] = useState<TreeNode[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedNodes, setExpandedNodes] = useState<string[]>([]);

  const mapMenuToTreeData = (
    menuItems: MenuItem[],
    selectedIds: number[],
    parentId: string = ""
  ): TreeNode[] => {
    return menuItems.map((item) => {
      const isChecked = selectedIds.includes(Number(item.Id));
      const isParent = item.Children && item.Children.length > 0;
      return {
        id: `${item.Id}`,
        label: item.Name,
        checked: isChecked,
        parentId: parentId,
        children: isParent
          ? mapMenuToTreeData(item.Children, selectedIds, `${item.Id}`)
          : [],
      };
    });
  };

  const handleCheckboxChange = (nodeId: string) => {
    const updateNode = (
      nodes: TreeNode[],
      nodeId: string,
      isChecked?: boolean
    ): TreeNode[] => {
      return nodes.map((node) => {
        if (node.id === nodeId) {
          const newChecked =
            isChecked !== undefined ? isChecked : !node.checked;

          const updateChildren = (
            children: TreeNode[],
            checked: boolean
          ): TreeNode[] => {
            return children.map((child) => ({
              ...child,
              checked: checked,
              children: updateChildren(child.children, checked),
            }));
          };

          return {
            ...node,
            checked: newChecked,
            children: updateChildren(node.children, newChecked),
          };
        }

        return {
          ...node,
          children: updateNode(node.children, nodeId, isChecked),
        };
      });
    };

    let updatedData = updateNode(treeData, nodeId);

    const updateParentState = (nodes: TreeNode[]): TreeNode[] => {
      return nodes.map((node) => {
        if (node.children.length > 0) {
          const updatedChildren = updateParentState(node.children);
          const anyChecked = updatedChildren.some((child) => child.checked);
          return {
            ...node,
            checked: anyChecked,
            children: updatedChildren,
          };
        }
        return node;
      });
    };

    updatedData = updateParentState(updatedData);
    setTreeData(updatedData);

    const getSelectedIds = (nodes: TreeNode[]): string[] => {
      const selectedIds: string[] = [];
      nodes.forEach((node) => {
        if (node.checked) {
          selectedIds.push(node.id);
        }
        if (node.children.length > 0) {
          selectedIds.push(...getSelectedIds(node.children));
        }
      });
      return selectedIds;
    };

    const selectedIds = getSelectedIds(updatedData);

    onSelectionChange(selectedIds);
  };

  // const handleExpandToggle = (nodeId: string) => {
  //   setExpandedNodes((prevExpandedNodes) => {
  //     if (prevExpandedNodes.includes(nodeId)) {
  //       return prevExpandedNodes.filter((id) => id !== nodeId);
  //     } else {
  //       return [...prevExpandedNodes, nodeId];
  //     }
  //   });
  // };

  const renderNode = (node: TreeNode, depth: number = 0) => {
    const isExpanded = expandedNodes.includes(node.id);
    const isParent = node.children && node.children.length > 0;

    return (
      <div key={node.id} style={{ marginLeft: `${depth * 20}px` }}>
        <div className="py-2">
          {/* {isParent && (
            <button
              className='btn btn-icon btn-sm'
              style={{ transform: 'scale(0.8)' }}
              type='button'
              onClick={() => handleExpandToggle(node.id)}>
              {isExpanded ? '−' : '+'}
            </button>
          )} */}
          <label className="form-check form-check-inline form-check-solid form-check-lg user-select-none cursor-pointer">
            <input
              type="checkbox"
              className="form-check-input cursor-pointer"
              checked={node.checked}
              onChange={() => handleCheckboxChange(node.id)}
            />
            <span className="ps-2 text-muted fw-bolder fs-7 text-uppercase">
              {node.label}
            </span>
          </label>
        </div>
        {isParent && isExpanded && node.children.length > 0 && (
          <div>
            {node.children.map((child) => renderNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const menuItems: MenuItem[] = await getMenuItems();
        const mappedData = mapMenuToTreeData(menuItems, selectedIds);
        setTreeData(mappedData);
      } catch (error) {
        console.error("Error al cargar los datos del menú:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedIds]);

  useEffect(() => {
    if (isExpanded) {
      const expandAllNodes = (nodes: TreeNode[]): string[] => {
        return nodes.flatMap((node) => [
          node.id,
          ...expandAllNodes(node.children),
        ]);
      };
      const expanded = expandAllNodes(treeData);
      setExpandedNodes(expanded);
    } else {
      setExpandedNodes([]);
    }
  }, [isExpanded, treeData]);

  if (loading) {
    return <div className="fs-4 text-muted text-center">Cargando datos...</div>;
  }

  return <div>{treeData.map((node) => renderNode(node))}</div>;
};

export default TreeViewContainer;
