/**
 * SPDX-License-Identifier: Apache-2.0
 * SPDX-FileCopyrightText: © 2025 Mercedes-Benz Tech Innovation GmbH
 */

import { v4 as uuid } from 'uuid';
import { Enumeration, Event, Interface, Method, Namespace, Property, Struct, Typedef } from '../../types/ifex-core';
import { ErrorObject } from 'ajv';
import { NodeType, IFEXTreeModelNode } from '../../types/node';

const NAMESPACE_CHILD_COLLECTIONS = ['namespaces', 'interface', 'methods', 'events', 'structs', 'enumerations', 'typedefs', 'properties'];
const INTERFACE_CHILD_COLLECTIONS = NAMESPACE_CHILD_COLLECTIONS.filter(collection => collection !== 'interface');
export const ROOT_CHILD_COLLECTIONS = ['namespaces'];

const isPathOrSubPath = (key: string, nodePath: string) => key === nodePath || key.startsWith(`${nodePath}/`);

/**
 * Returns the validation errors that belong to the node itself (the node path or any of its own
 * properties, e.g. '/namespaces/0/major_version'), excluding errors that belong to child tree nodes
 * (e.g. '/namespaces/0/methods/1/...' or '/namespaces/0/interface/...').
 */
export const getOwnValidationErrors = (nodePath: string, validationErrors: Map<string, ErrorObject[]>, childCollections: string[]): ErrorObject[] => {
  const ownValidationErrors: ErrorObject[] = [];

  validationErrors.forEach((errors, key) => {
    if (!isPathOrSubPath(key, nodePath)) return;

    const [collection, ...rest] = key.slice(nodePath.length + 1).split('/');
    // 'interface' is a single object, so any path below it belongs to the interface node. Other collections are
    // arrays; only paths pointing into an item belong to a child, an error on the collection itself stays here.
    const belongsToChild = childCollections.includes(collection) && (collection === 'interface' || rest.length > 0);
    if (!belongsToChild) {
      ownValidationErrors.push(...errors);
    }
  });

  return ownValidationErrors;
};

const getLeafValidationErrors = (currentNodePath: string, validationErrors: Map<string, ErrorObject[]>) => {
  let matchingValidationErrors: ErrorObject[] = [];

  const keys: string[] = Array.from(validationErrors.keys());
  keys.forEach(key => {
    // Child properties within the current leaf node may have associated validation errors.
    // These errors need to be included in the leaf node's error object. For instance, an error might be
    // present at a deeper level in the path, such as '/namespaces/0/methods/1/input/0'. However, the
    // current node's path is '/namespaces/0/methods/1'. To ensure we capture all relevant errors,
    // we must check not only the exact match of the current node's path but also any sub-paths.
    const keyMatchesPath = isPathOrSubPath(key, currentNodePath);
    if (keyMatchesPath) {
      const errors = validationErrors.get(key) || [];
      matchingValidationErrors.push(...errors);
    }
  });

  return matchingValidationErrors;
};

const createLeafNode = (
  nodes: Array<Event | Struct | Method | Enumeration | Typedef | Property>,
  type: NodeType,
  path: string,
  validationErrors: Map<string, ErrorObject[]> = new Map<string, ErrorObject[]>(),
): IFEXTreeModelNode[] => {
  if (!nodes?.length) return [];

  return nodes.map((node, currNodeIndex) => {
    const leafNode: IFEXTreeModelNode = {
      id: uuid(),
      type,
      node,
    };

    const currentNodePath = `${path}/${currNodeIndex}`;
    const matchingValidationErrors = getLeafValidationErrors(currentNodePath, validationErrors);
    if (matchingValidationErrors?.length) {
      leafNode.validationErrors = matchingValidationErrors;
    }

    return leafNode;
  });
};

const createTypedefLeafNodes = (nodes: Array<Typedef>, path: string, validationErrors: Map<string, ErrorObject[]> = new Map<string, ErrorObject[]>()): IFEXTreeModelNode[] => {
  if (!nodes?.length) return [];

  nodes.forEach((node, currNodeIndex) => {
    if (node.datatypes?.length || node.datatype) {
      return;
    }

    const currPath = `${path}/${currNodeIndex}`;
    if (validationErrors.get(currPath)) {
      const existingErrors = validationErrors.get(currPath) || [];
      validationErrors.set(currPath, [
        ...existingErrors,
        {
          instancePath: currPath,
          keyword: 'missingProperties',
          params: {},
          schemaPath: '#/missingProperties',
          message: 'Should have at least one of the following: datatype or datatypes.',
        },
      ]);
    } else {
      validationErrors.set(currPath, [
        {
          instancePath: currPath,
          keyword: 'missingProperties',
          params: {},
          schemaPath: '#/missingProperties',
          message: 'Should have at least one of the following: datatype or datatypes.',
        },
      ]);
    }
  });

  return createLeafNode(nodes, 'typedef', path, validationErrors);
};

export const createTreeModel = (
  nodes: Array<Namespace | Interface>,
  path: string = '',
  validationErrors: Map<string, ErrorObject[]> = new Map<string, ErrorObject[]>(),
  isInterface = false,
): IFEXTreeModelNode[] => {
  if (!Array.isArray(nodes)) return [];

  return nodes.map((node, currNodeIndex): IFEXTreeModelNode => {
    // An interface is a single object (not an array), so its path has no index.
    const currentPath = isInterface ? path : `${path}/${currNodeIndex}`;
    const children = [];

    if (!isInterface && (node as Namespace).interface) {
      children.push(...createTreeModel([(node as Namespace).interface!], `${currentPath}/interface`, validationErrors, true));
    }

    children.push(...createTreeModel(node.namespaces || [], `${currentPath}/namespaces`, validationErrors));

    children.push(...createLeafNode(node.methods || [], 'method', `${currentPath}/methods`, validationErrors));

    children.push(...createLeafNode(node.events || [], 'event', `${currentPath}/events`, validationErrors));

    children.push(...createLeafNode(node.structs || [], 'struct', `${currentPath}/structs`, validationErrors));

    children.push(...createLeafNode(node.enumerations || [], 'enumeration', `${currentPath}/enumerations`, validationErrors));

    children.push(...createTypedefLeafNodes(node.typedefs || [], `${currentPath}/typedefs`, validationErrors));

    children.push(...createLeafNode(node.properties || [], 'property', `${currentPath}/properties`, validationErrors));

    const treeModelNode: IFEXTreeModelNode = {
      id: uuid(),
      type: isInterface ? 'interface' : 'namespace',
      children,
      node,
    };

    const matchingValidationErrors = getOwnValidationErrors(currentPath, validationErrors, isInterface ? INTERFACE_CHILD_COLLECTIONS : NAMESPACE_CHILD_COLLECTIONS);
    if (matchingValidationErrors?.length) {
      treeModelNode.validationErrors = matchingValidationErrors;
    }

    return treeModelNode;
  });
};

export const findNodeById = (nodeId: string, tree: IFEXTreeModelNode[]): IFEXTreeModelNode | undefined => {
  for (const node of tree) {
    if (node.id === nodeId) {
      return node;
    } else {
      if (node.children) {
        const selection = findNodeById(nodeId, node.children || []);
        if (selection) {
          return selection;
        }
      }
    }
  }

  return undefined;
};

export const findNodeByPath = (fullPath: string, path: string, tree: IFEXTreeModelNode[]): IFEXTreeModelNode | undefined => {
  for (const node of tree) {
    const currentPath = `${path.length ? `${path}.` : ''}${node.node.name}`;

    if (currentPath === fullPath) {
      return node;
    } else {
      if (node.children) {
        const selection = findNodeByPath(fullPath, currentPath, node.children || []);
        if (selection) {
          return selection;
        }
      }
    }
  }

  return undefined;
};

export const getFullPathToNode = (nodeId: string, tree: IFEXTreeModelNode[], path: IFEXTreeModelNode[] = []): IFEXTreeModelNode[] | null => {
  for (const node of tree) {
    path.push(node);

    if (node.id === nodeId) {
      return path;
    } else {
      if (node.children) {
        const result = getFullPathToNode(nodeId, node.children || [], path);
        if (result) {
          return result;
        }
      }

      path.pop();
    }
  }

  return null;
};

export const getFullDotNotationPath = (nodeId: string, viewerModel: IFEXTreeModelNode[]) => {
  const path = getFullPathToNode(nodeId, viewerModel);
  const namesOnly = path?.map(item => item.node.name || '') || [];

  return namesOnly.join('.');
};
