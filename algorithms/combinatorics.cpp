#include <functional>
#include <iostream>
#include <string>
#include <vector>

void print(const std::vector<int>& values) {
    for (std::size_t i = 0; i < values.size(); ++i) {
        if (i) std::cout << ' ';
        std::cout << values[i];
    }
    std::cout << '\n';
}

int main() {
    std::string mode;
    int n, k = 0;
    if (!(std::cin >> mode >> n) || n < 0 || n > 12) {
        std::cerr << "Usage: permutation|combination|subset n [k], with 0 <= n <= 12.\n";
        return 1;
    }
    if (mode == "combination") {
        if (!(std::cin >> k) || k < 0 || k > n) {
            std::cerr << "For combination mode, provide k with 0 <= k <= n.\n";
            return 1;
        }
    } else if (mode != "permutation" && mode != "subset") {
        std::cerr << "Mode must be permutation, combination, or subset.\n";
        return 1;
    }

    std::vector<int> chosen;
    if (mode == "permutation") {
        std::vector<bool> used(n, false);
        std::function<void()> generate = [&]() {
            if (static_cast<int>(chosen.size()) == n) {
                print(chosen);
                return;
            }
            for (int value = 1; value <= n; ++value) {
                if (!used[value - 1]) {
                    used[value - 1] = true;
                    chosen.push_back(value);
                    generate();
                    chosen.pop_back();
                    used[value - 1] = false;
                }
            }
        };
        generate();
    } else if (mode == "combination") {
        std::function<void(int)> generate = [&](int start) {
            if (static_cast<int>(chosen.size()) == k) {
                print(chosen);
                return;
            }
            for (int value = start; value <= n - (k - static_cast<int>(chosen.size())) + 1; ++value) {
                chosen.push_back(value);
                generate(value + 1);
                chosen.pop_back();
            }
        };
        generate(1);
    } else {
        std::function<void(int)> generate = [&](int value) {
            if (value > n) {
                print(chosen);
                return;
            }
            generate(value + 1);
            chosen.push_back(value);
            generate(value + 1);
            chosen.pop_back();
        };
        generate(1);
    }
}
