#include <functional>
#include <iostream>
#include <vector>

int main() {
    int vertices, edges;
    if (!(std::cin >> vertices >> edges) || vertices < 0 || edges < 0) {
        std::cerr << "Enter non-negative vertex and edge counts.\n";
        return 1;
    }
    std::vector<std::vector<int>> graph(vertices);
    for (int i = 0; i < edges; ++i) {
        int from, to;
        if (!(std::cin >> from >> to) || from < 0 || from >= vertices || to < 0 || to >= vertices) {
            std::cerr << "Each edge must use vertex numbers from 0 to V-1.\n";
            return 1;
        }
        graph[from].push_back(to);
    }

    std::vector<int> state(vertices, 0), order;
    bool hasCycle = false;
    std::function<void(int)> visit = [&](int vertex) {
        state[vertex] = 1;
        for (int next : graph[vertex]) {
            if (state[next] == 1) {
                hasCycle = true;
                return;
            }
            if (state[next] == 0) visit(next);
            if (hasCycle) return;
        }
        state[vertex] = 2;
        order.push_back(vertex);
    };

    for (int vertex = 0; vertex < vertices && !hasCycle; ++vertex)
        if (state[vertex] == 0) visit(vertex);

    if (hasCycle) {
        std::cout << "Cycle detected; no topological ordering exists.\n";
        return 0;
    }
    std::cout << "Topological order:";
    for (auto it = order.rbegin(); it != order.rend(); ++it) std::cout << ' ' << *it;
    std::cout << '\n';
}
