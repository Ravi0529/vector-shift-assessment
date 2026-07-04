from collections import deque
from typing import Any, Dict, List

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


class PipelineRequest(BaseModel):
    nodes: List[Dict[str, Any]] = []
    edges: List[Dict[str, Any]] = []


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {"Ping": "Pong"}


def is_valid_pipeline(nodes: List[Dict[str, Any]], edges: List[Dict[str, Any]]) -> bool:
    if not nodes:
        return False

    node_ids = {node.get("id") for node in nodes if node.get("id")}
    if not node_ids:
        return False

    has_input = any(
        (node.get("type") == "customInput")
        or (node.get("data", {}).get("nodeType") == "customInput")
        for node in nodes
    )
    has_output = any(
        (node.get("type") == "customOutput")
        or (node.get("data", {}).get("nodeType") == "customOutput")
        for node in nodes
    )

    if not has_input or not has_output:
        return False

    invalid_edges = [
        edge
        for edge in edges
        if edge.get("source") not in node_ids or edge.get("target") not in node_ids
    ]

    return not invalid_edges


def is_dag(nodes: List[Dict[str, Any]], edges: List[Dict[str, Any]]) -> bool:
    node_ids = {node.get("id") for node in nodes if node.get("id")}
    adjacency = {node_id: set() for node_id in node_ids}
    indegree = {node_id: 0 for node_id in node_ids}

    for edge in edges:
        source = edge.get("source")
        target = edge.get("target")
        if source in adjacency and target in adjacency and source != target:
            if target not in adjacency[source]:
                adjacency[source].add(target)
                indegree[target] += 1

    queue = deque(node_id for node_id, degree in indegree.items() if degree == 0)
    visited = 0

    while queue:
        current = queue.popleft()
        visited += 1
        for neighbor in adjacency[current]:
            indegree[neighbor] -= 1
            if indegree[neighbor] == 0:
                queue.append(neighbor)

    return visited == len(node_ids)


@app.post("/pipelines/parse")
def parse_pipeline(payload: PipelineRequest):
    nodes = payload.nodes or []
    edges = payload.edges or []

    return {
        "num_nodes": len(nodes),
        "num_edges": len(edges),
        "is_valid_pipeline": is_valid_pipeline(nodes, edges),
        "is_dag": is_dag(nodes, edges),
    }
