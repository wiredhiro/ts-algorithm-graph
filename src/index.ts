import { Graph } from "./Graph";

console.log("================================================");
console.log("    TypeScript グラフアルゴリズム サンプル");
console.log("================================================");

// ============================================
// 例1: 無向グラフでのBFS/DFS
// ============================================
console.log("\n\n【例1: 無向グラフでのBFS/DFS】");
console.log("----------------------------------------");

const undirectedGraph = new Graph(false); // 無向グラフ

// グラフの構築
//
//     A --- B --- E
//     |     |
//     C --- D --- F
//
undirectedGraph.addEdge("A", "B");
undirectedGraph.addEdge("A", "C");
undirectedGraph.addEdge("B", "D");
undirectedGraph.addEdge("B", "E");
undirectedGraph.addEdge("C", "D");
undirectedGraph.addEdge("D", "F");

undirectedGraph.print();

// BFS実行
undirectedGraph.bfs("A");

// DFS実行（再帰版）
undirectedGraph.dfs("A");

// DFS実行（イテレーティブ版）
undirectedGraph.dfsIterative("A");

// ============================================
// 例2: 重み付きグラフでダイクストラ法
// ============================================
console.log("\n\n【例2: 重み付きグラフでダイクストラ法】");
console.log("----------------------------------------");

const weightedGraph = new Graph(false);

// グラフの構築（駅間の距離のイメージ）
//
//     A --4-- B --2-- E
//     |       |       |
//     2       3       1
//     |       |       |
//     C --1-- D --5-- F
//
weightedGraph.addEdge("A", "B", 4);
weightedGraph.addEdge("A", "C", 2);
weightedGraph.addEdge("B", "D", 3);
weightedGraph.addEdge("B", "E", 2);
weightedGraph.addEdge("C", "D", 1);
weightedGraph.addEdge("D", "F", 5);
weightedGraph.addEdge("E", "F", 1);

weightedGraph.print();

// ダイクストラ法で最短経路を計算
weightedGraph.dijkstra("A");

// ============================================
// 例3: 有向グラフでトポロジカルソート
// ============================================
console.log("\n\n【例3: 有向グラフでトポロジカルソート】");
console.log("----------------------------------------");

const directedGraph = new Graph(true); // 有向グラフ

// タスクの依存関係のイメージ
// 朝の準備: 起床 -> 着替え -> 朝食 -> 歯磨き -> 出発
//          起床 -> 洗顔 -> 朝食
//
directedGraph.addEdge("起床", "着替え");
directedGraph.addEdge("起床", "洗顔");
directedGraph.addEdge("着替え", "朝食");
directedGraph.addEdge("洗顔", "朝食");
directedGraph.addEdge("朝食", "歯磨き");
directedGraph.addEdge("歯磨き", "出発");

directedGraph.print();

// トポロジカルソート
directedGraph.topologicalSort();

// ============================================
// 例4: サイクル検出
// ============================================
console.log("\n\n【例4: サイクル検出】");
console.log("----------------------------------------");

// サイクルのないグラフ
const acyclicGraph = new Graph(false);
acyclicGraph.addEdge("1", "2");
acyclicGraph.addEdge("2", "3");
acyclicGraph.addEdge("3", "4");

console.log("\nサイクルのないグラフ:");
acyclicGraph.print();
console.log(`サイクルあり: ${acyclicGraph.hasCycle()}`);

// サイクルのあるグラフ
const cyclicGraph = new Graph(false);
cyclicGraph.addEdge("1", "2");
cyclicGraph.addEdge("2", "3");
cyclicGraph.addEdge("3", "1"); // サイクルを形成

console.log("\nサイクルのあるグラフ:");
cyclicGraph.print();
console.log(`サイクルあり: ${cyclicGraph.hasCycle()}`);

// ============================================
// 例5: 有向グラフでダイクストラ法（ルート検索）
// ============================================
console.log("\n\n【例5: 有向グラフでルート検索】");
console.log("----------------------------------------");

const routeGraph = new Graph(true);

// 駅間のルート（一方通行あり）
routeGraph.addEdge("東京", "品川", 10);
routeGraph.addEdge("東京", "新宿", 15);
routeGraph.addEdge("品川", "横浜", 20);
routeGraph.addEdge("新宿", "渋谷", 5);
routeGraph.addEdge("渋谷", "品川", 8);
routeGraph.addEdge("横浜", "鎌倉", 25);
routeGraph.addEdge("渋谷", "横浜", 30);

routeGraph.print();

// 東京から各駅への最短経路
routeGraph.dijkstra("東京");

console.log("\n================================================");
console.log("    実行完了");
console.log("================================================");
