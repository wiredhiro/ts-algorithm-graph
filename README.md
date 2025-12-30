# TypeScript グラフアルゴリズム

TypeScriptで実装したグラフデータ構造とアルゴリズムのサンプル集です。

## セットアップ

```bash
npm install
```

## 実行

```bash
npm start       # サンプルを実行
npm run build   # JavaScriptにコンパイル
```

## 実装済みアルゴリズム

### 探索アルゴリズム

| アルゴリズム | メソッド | 説明 |
|-------------|---------|------|
| BFS | `bfs(start)` | 幅優先探索。始点から各頂点への最短距離（エッジ数）を計算 |
| DFS（再帰） | `dfs(start)` | 深さ優先探索の再帰実装 |
| DFS（スタック） | `dfsIterative(start)` | 深さ優先探索のスタック実装 |

### 最短経路

| アルゴリズム | メソッド | 説明 |
|-------------|---------|------|
| ダイクストラ法 | `dijkstra(start)` | 重み付きグラフでの最短経路を計算 |

### グラフ解析

| アルゴリズム | メソッド | 説明 |
|-------------|---------|------|
| トポロジカルソート | `topologicalSort()` | 有向非巡回グラフ(DAG)の順序付け |
| サイクル検出 | `hasCycle()` | グラフ内の閉路を検出 |

## 使用例

```typescript
import { Graph } from "./Graph";

// 無向グラフを作成
const graph = new Graph(false);

// 頂点とエッジを追加
graph.addEdge("A", "B", 4);
graph.addEdge("A", "C", 2);
graph.addEdge("B", "C", 1);

// グラフ構造を表示
graph.print();

// BFSで探索
graph.bfs("A");

// DFSで探索
graph.dfs("A");

// 最短経路を計算
graph.dijkstra("A");
```

```typescript
// 有向グラフを作成
const dag = new Graph(true);

dag.addEdge("起床", "着替え");
dag.addEdge("起床", "洗顔");
dag.addEdge("着替え", "朝食");
dag.addEdge("洗顔", "朝食");

// トポロジカルソート
dag.topologicalSort();
// 結果: 起床 -> 洗顔 -> 着替え -> 朝食
```

## API

### コンストラクタ

```typescript
new Graph(directed?: boolean)
```

- `directed`: `true`で有向グラフ、`false`で無向グラフ（デフォルト: `false`）

### メソッド

| メソッド | 引数 | 戻り値 |
|---------|------|--------|
| `addVertex(vertex)` | 頂点名 | `void` |
| `addEdge(from, to, weight?)` | 始点, 終点, 重み(デフォルト:1) | `void` |
| `getNeighbors(vertex)` | 頂点名 | `Edge[]` |
| `getVertices()` | - | `string[]` |
| `print()` | - | `void` |
| `bfs(start)` | 始点 | `Map<string, number>` |
| `dfs(start)` | 始点 | `string[]` |
| `dfsIterative(start)` | 始点 | `string[]` |
| `dijkstra(start)` | 始点 | `{ distances, previous }` |
| `topologicalSort()` | - | `string[] \| null` |
| `hasCycle()` | - | `boolean` |

## ライセンス

ISC
