#include <algorithm>
#include <chrono>
#include <functional>
#include <iostream>
#include <limits>
#include <string>
#include <vector>

using Cost = long long;
constexpr Cost INF = std::numeric_limits<Cost>::max() / 4;

int main(int argc, char* argv[]) {
    const bool compare = argc == 2 && std::string(argv[1]) == "--compare";
    int n;
    if (!(std::cin >> n) || n < 1 || n > 12) {
        std::cerr << "Enter a city count from 1 to 12.\n";
        return 1;
    }
    if (compare && n > 10) {
        std::cerr << "Brute-force comparison is limited to 10 cities.\n";
        return 1;
    }
    std::vector<std::vector<Cost>> cost(n, std::vector<Cost>(n));
    for (auto& row : cost) {
        for (Cost& edge : row) {
            if (!(std::cin >> edge) || edge < -1) {
                std::cerr << "Enter non-negative costs; use -1 for a missing edge.\n";
                return 1;
            }
        }
    }
    if (n == 1) {
        std::cout << "Minimum tour cost: 0\nTour: 0 0\n";
        return 0;
    }

    Cost bestCost = INF;
    std::vector<int> bestTour, path{0};
    const auto lowerBound = [&](int current, unsigned long long visited) {
        Cost bound = 0;
        for (int from = 0; from < n; ++from) {
            const bool needsOutgoing = from == current || !(visited & (1ULL << from));
            if (!needsOutgoing) continue;
            Cost minimum = INF;
            for (int to = 0; to < n; ++to) {
                if (to == from || cost[from][to] < 0) continue;
                const bool available = to == 0 || !(visited & (1ULL << to));
                if (available) minimum = std::min(minimum, cost[from][to]);
            }
            if (minimum == INF) return INF;
            bound += minimum;
            if (bound >= bestCost) return bound;
        }
        return bound;
    };

    std::function<void(int, unsigned long long, Cost)> search =
        [&](int current, unsigned long long visited, Cost runningCost) {
            if (runningCost + lowerBound(current, visited) >= bestCost) return;
            if (path.size() == static_cast<std::size_t>(n)) {
                if (cost[current][0] < 0) return;
                const Cost total = runningCost + cost[current][0];
                if (total < bestCost) {
                    bestCost = total;
                    bestTour = path;
                    bestTour.push_back(0);
                }
                return;
            }
            for (int next = 1; next < n; ++next) {
                if ((visited & (1ULL << next)) || cost[current][next] < 0) continue;
                path.push_back(next);
                search(next, visited | (1ULL << next), runningCost + cost[current][next]);
                path.pop_back();
            }
        };
    const auto branchStart = std::chrono::steady_clock::now();
    search(0, 1ULL, 0);
    const auto branchEnd = std::chrono::steady_clock::now();

    Cost bruteCost = INF;
    std::chrono::steady_clock::time_point bruteStart, bruteEnd;
    if (compare) {
        bruteStart = std::chrono::steady_clock::now();
        std::vector<int> route;
        for (int city = 1; city < n; ++city) route.push_back(city);
        do {
            Cost total = 0;
            int previous = 0;
            bool feasible = true;
            for (int city : route) {
                if (cost[previous][city] < 0) {
                    feasible = false;
                    break;
                }
                total += cost[previous][city];
                previous = city;
            }
            if (feasible && cost[previous][0] >= 0) {
                total += cost[previous][0];
                bruteCost = std::min(bruteCost, total);
            }
        } while (std::next_permutation(route.begin(), route.end()));
        bruteEnd = std::chrono::steady_clock::now();
        std::cout << "Branch-and-bound time (ms): "
                  << std::chrono::duration<double, std::milli>(branchEnd - branchStart).count() << '\n';
        std::cout << "Brute-force time (ms): "
                  << std::chrono::duration<double, std::milli>(bruteEnd - bruteStart).count() << '\n';
        std::cout << "Brute-force minimum tour cost: ";
        if (bruteCost == INF) std::cout << "none\n";
        else std::cout << bruteCost << '\n';
        std::cout << "Results match: " << (bestCost == bruteCost ? "yes" : "no") << '\n';
    }

    if (bestCost == INF) {
        std::cout << "No feasible tour\n";
        return 0;
    }
    std::cout << "Minimum tour cost: " << bestCost << "\nTour:";
    for (int city : bestTour) std::cout << ' ' << city;
    std::cout << '\n';
}
