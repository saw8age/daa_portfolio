#include <algorithm>
#include <array>
#include <chrono>
#include <iostream>
#include <string>
#include <vector>

std::vector<std::size_t> bruteForce(const std::string& text, const std::string& pattern) {
    std::vector<std::size_t> matches;
    if (pattern.empty() || pattern.size() > text.size()) return matches;
    for (std::size_t start = 0; start + pattern.size() <= text.size(); ++start)
        if (text.compare(start, pattern.size(), pattern) == 0) matches.push_back(start);
    return matches;
}

std::vector<std::size_t> boyerMoore(const std::string& text, const std::string& pattern) {
    std::vector<std::size_t> matches;
    const int n = static_cast<int>(text.size());
    const int m = static_cast<int>(pattern.size());
    if (m == 0 || n < m) return matches;

    std::array<int, 256> last;
    last.fill(-1);
    for (int i = 0; i < m; ++i)
        last[static_cast<unsigned char>(pattern[i])] = i;

    std::vector<int> shift(m + 1, 0), border(m + 1, 0);
    int i = m, j = m + 1;
    border[i] = j;
    while (i > 0) {
        while (j <= m && pattern[i - 1] != pattern[j - 1]) {
            if (shift[j] == 0) shift[j] = j - i;
            j = border[j];
        }
        --i;
        --j;
        border[i] = j;
    }
    j = border[0];
    for (i = 0; i <= m; ++i) {
        if (shift[i] == 0) shift[i] = j;
        if (i == j) j = border[j];
    }

    int start = 0;
    while (start <= n - m) {
        int matched = m - 1;
        while (matched >= 0 && pattern[matched] == text[start + matched]) --matched;
        if (matched < 0) {
            matches.push_back(static_cast<std::size_t>(start));
            start += shift[0];
        } else {
            const unsigned char mismatch = static_cast<unsigned char>(text[start + matched]);
            const int badCharacterShift = matched - last[mismatch];
            start += std::max(shift[matched + 1], badCharacterShift);
        }
    }
    return matches;
}

int main(int argc, char* argv[]) {
    const bool compare = argc == 2 && std::string(argv[1]) == "--compare";
    std::string text, pattern;
    if (!std::getline(std::cin, text) || !std::getline(std::cin, pattern) || pattern.empty()) {
        std::cerr << "Enter the text on line 1 and a non-empty pattern on line 2.\n";
        return 1;
    }
    if (compare) {
        const auto bruteStart = std::chrono::steady_clock::now();
        const auto bruteMatches = bruteForce(text, pattern);
        const auto bruteEnd = std::chrono::steady_clock::now();
        const auto boyerStart = std::chrono::steady_clock::now();
        const auto boyerMatches = boyerMoore(text, pattern);
        const auto boyerEnd = std::chrono::steady_clock::now();
        std::cout << "Brute-force time (ms): "
                  << std::chrono::duration<double, std::milli>(bruteEnd - bruteStart).count() << '\n';
        std::cout << "Boyer-Moore time (ms): "
                  << std::chrono::duration<double, std::milli>(boyerEnd - boyerStart).count() << '\n';
        std::cout << "Results match: " << (bruteMatches == boyerMatches ? "yes" : "no") << '\n';
    }
    const auto matches = boyerMoore(text, pattern);
    if (matches.empty()) {
        std::cout << "No match\n";
        return 0;
    }
    for (std::size_t index : matches) std::cout << "Match at index " << index << '\n';
}
