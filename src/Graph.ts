/**
 * グラフのデータ構造とアルゴリズムの実装
 */

// エッジの型定義（重み付きグラフ用）
interface Edge {
  to: string;
  weight: number;
}

/**
 * 隣接リストを使用したグラフクラス
 */
export class Graph {
  private adjacencyList: Map<string, Edge[]>;
  private directed: boolean;

  constructor(directed = false) {
    this.adjacencyList = new Map();
    this.directed = directed;
  }

  /**
   * 頂点を追加
   */
  addVertex(vertex: string): void {
    if (!this.adjacencyList.has(vertex)) {
      this.adjacencyList.set(vertex, []);
    }
  }

  /**
   * エッジを追加（重みはデフォルトで1）
   */
  addEdge(from: string, to: string, weight = 1): void {
    this.addVertex(from);
    this.addVertex(to);

    this.adjacencyList.get(from)!.push({ to, weight });

    // 無向グラフの場合は逆方向のエッジも追加
    if (!this.directed) {
      this.adjacencyList.get(to)!.push({ to: from, weight });
    }
  }

  /**
   * 隣接する頂点を取得
   */
  getNeighbors(vertex: string): Edge[] {
    return this.adjacencyList.get(vertex) || [];
  }

  /**
   * 全頂点を取得
   */
  getVertices(): string[] {
    return Array.from(this.adjacencyList.keys());
  }

  /**
   * グラフを表示
   */
  print(): void {
    console.log("\n=== グラフの構造 ===");
    for (const [vertex, edges] of this.adjacencyList) {
      const edgeStr = edges.map((e) => `${e.to}(${e.weight})`).join(", ");
      console.log(`${vertex} -> [${edgeStr}]`);
    }
  }

  /**
   * 幅優先探索 (BFS)
   * 始点から各頂点への最短経路（エッジ数）を探索
   */
  bfs(start: string): Map<string, number> {
    const distances = new Map<string, number>();
    const visited = new Set<string>();
    const queue: string[] = [];

    // 初期化
    visited.add(start);
    queue.push(start);
    distances.set(start, 0);

    console.log(`\n=== BFS (始点: ${start}) ===`);
    console.log(`訪問順序: `, [start].join(" -> "));

    const visitOrder: string[] = [start];

    while (queue.length > 0) {
      const current = queue.shift()!;
      const currentDistance = distances.get(current)!;

      for (const edge of this.getNeighbors(current)) {
        if (!visited.has(edge.to)) {
          visited.add(edge.to);
          queue.push(edge.to);
          distances.set(edge.to, currentDistance + 1);
          visitOrder.push(edge.to);
        }
      }
    }

    console.log(`訪問順序: ${visitOrder.join(" -> ")}`);
    console.log("各頂点への距離:");
    for (const [vertex, distance] of distances) {
      console.log(`  ${start} -> ${vertex}: ${distance}`);
    }

    return distances;
  }

  /**
   * 深さ優先探索 (DFS) - 再帰版
   */
  dfs(start: string): string[] {
    const visited = new Set<string>();
    const result: string[] = [];

    const dfsRecursive = (vertex: string): void => {
      visited.add(vertex);
      result.push(vertex);

      for (const edge of this.getNeighbors(vertex)) {
        if (!visited.has(edge.to)) {
          dfsRecursive(edge.to);
        }
      }
    };

    console.log(`\n=== DFS (始点: ${start}) ===`);
    dfsRecursive(start);
    console.log(`訪問順序: ${result.join(" -> ")}`);

    return result;
  }

  /**
   * 深さ優先探索 (DFS) - スタック版
   */
  dfsIterative(start: string): string[] {
    const visited = new Set<string>();
    const result: string[] = [];
    const stack: string[] = [start];

    console.log(`\n=== DFS イテレーティブ (始点: ${start}) ===`);

    while (stack.length > 0) {
      const vertex = stack.pop()!;

      if (!visited.has(vertex)) {
        visited.add(vertex);
        result.push(vertex);

        // 隣接頂点を逆順でスタックに追加（順序を揃えるため）
        const neighbors = this.getNeighbors(vertex);
        for (let i = neighbors.length - 1; i >= 0; i--) {
          const neighbor = neighbors[i];
          if (neighbor && !visited.has(neighbor.to)) {
            stack.push(neighbor.to);
          }
        }
      }
    }

    console.log(`訪問順序: ${result.join(" -> ")}`);
    return result;
  }

  /**
   * ダイクストラ法 - 最短経路探索
   * 重み付きグラフで始点から全頂点への最短経路を求める
   */
  dijkstra(start: string): {
    distances: Map<string, number>;
    previous: Map<string, string | null>;
  } {
    const distances = new Map<string, number>();
    const previous = new Map<string, string | null>();
    const unvisited = new Set<string>();

    // 初期化
    for (const vertex of this.getVertices()) {
      distances.set(vertex, vertex === start ? 0 : Infinity);
      previous.set(vertex, null);
      unvisited.add(vertex);
    }

    console.log(`\n=== ダイクストラ法 (始点: ${start}) ===`);

    while (unvisited.size > 0) {
      // 未訪問の頂点の中で最小距離の頂点を選択
      let minVertex: string | null = null;
      let minDistance = Infinity;

      for (const vertex of unvisited) {
        const dist = distances.get(vertex)!;
        if (dist < minDistance) {
          minDistance = dist;
          minVertex = vertex;
        }
      }

      if (minVertex === null || minDistance === Infinity) break;

      unvisited.delete(minVertex);

      // 隣接頂点の距離を更新
      for (const edge of this.getNeighbors(minVertex)) {
        if (unvisited.has(edge.to)) {
          const newDistance = distances.get(minVertex)! + edge.weight;
          if (newDistance < distances.get(edge.to)!) {
            distances.set(edge.to, newDistance);
            previous.set(edge.to, minVertex);
          }
        }
      }
    }

    // 結果を表示
    console.log("最短距離:");
    for (const [vertex, distance] of distances) {
      if (distance !== Infinity) {
        const path = this.reconstructPath(previous, start, vertex);
        console.log(
          `  ${start} -> ${vertex}: 距離=${distance}, 経路=${path.join(" -> ")}`
        );
      }
    }

    return { distances, previous };
  }

  /**
   * 経路を復元
   */
  private reconstructPath(
    previous: Map<string, string | null>,
    start: string,
    end: string
  ): string[] {
    const path: string[] = [];
    let current: string | null = end;

    while (current !== null) {
      path.unshift(current);
      current = previous.get(current) ?? null;
    }

    return path[0] === start ? path : [];
  }

  /**
   * トポロジカルソート（有向非巡回グラフ用）
   */
  topologicalSort(): string[] | null {
    if (!this.directed) {
      console.log("トポロジカルソートは有向グラフでのみ実行可能です");
      return null;
    }

    const visited = new Set<string>();
    const recursionStack = new Set<string>();
    const result: string[] = [];

    const dfs = (vertex: string): boolean => {
      visited.add(vertex);
      recursionStack.add(vertex);

      for (const edge of this.getNeighbors(vertex)) {
        if (!visited.has(edge.to)) {
          if (!dfs(edge.to)) return false;
        } else if (recursionStack.has(edge.to)) {
          // サイクル検出
          console.log("サイクルが検出されました。トポロジカルソート不可能");
          return false;
        }
      }

      recursionStack.delete(vertex);
      result.unshift(vertex);
      return true;
    };

    console.log("\n=== トポロジカルソート ===");

    for (const vertex of this.getVertices()) {
      if (!visited.has(vertex)) {
        if (!dfs(vertex)) return null;
      }
    }

    console.log(`結果: ${result.join(" -> ")}`);
    return result;
  }

  /**
   * サイクル検出
   */
  hasCycle(): boolean {
    const visited = new Set<string>();
    const recursionStack = new Set<string>();

    const dfs = (vertex: string, parent: string | null): boolean => {
      visited.add(vertex);
      recursionStack.add(vertex);

      for (const edge of this.getNeighbors(vertex)) {
        if (!visited.has(edge.to)) {
          if (dfs(edge.to, vertex)) return true;
        } else if (this.directed) {
          // 有向グラフ: 再帰スタックにあればサイクル
          if (recursionStack.has(edge.to)) return true;
        } else {
          // 無向グラフ: 親以外の訪問済み頂点があればサイクル
          if (edge.to !== parent) return true;
        }
      }

      recursionStack.delete(vertex);
      return false;
    };

    for (const vertex of this.getVertices()) {
      if (!visited.has(vertex)) {
        if (dfs(vertex, null)) return true;
      }
    }

    return false;
  }
}
