#include <algorithm>
#include <chrono>
#include <exception>
#include <iostream>
#include <random>
#include <set>
#include <string>
#include <vector>

class SkipList {
    static constexpr int MAX_LEVEL = 16;
    struct Node {
        int key;
        std::vector<Node*> next;
        Node(int value, int level) : key(value), next(level, nullptr) {}
    };

    Node head{0, MAX_LEVEL};
    int currentLevel = 1;
    std::mt19937 generator{std::random_device{}()};
    std::bernoulli_distribution promote{0.5};

    int randomLevel() {
        int level = 1;
        while (level < MAX_LEVEL && promote(generator)) ++level;
        return level;
    }

public:
    ~SkipList() {
        Node* node = head.next[0];
        while (node) {
            Node* next = node->next[0];
            delete node;
            node = next;
        }
    }

    bool search(int key) const {
        const Node* node = &head;
        for (int level = currentLevel - 1; level >= 0; --level)
            while (node->next[level] && node->next[level]->key < key)
                node = node->next[level];
        node = node->next[0];
        return node && node->key == key;
    }

    bool insert(int key) {
        std::vector<Node*> update(MAX_LEVEL, nullptr);
        Node* node = &head;
        for (int level = currentLevel - 1; level >= 0; --level) {
            while (node->next[level] && node->next[level]->key < key)
                node = node->next[level];
            update[level] = node;
        }
        node = node->next[0];
        if (node && node->key == key) return false;

        const int level = randomLevel();
        if (level > currentLevel) {
            for (int i = currentLevel; i < level; ++i) update[i] = &head;
            currentLevel = level;
        }
        Node* inserted = new Node(key, level);
        for (int i = 0; i < level; ++i) {
            inserted->next[i] = update[i]->next[i];
            update[i]->next[i] = inserted;
        }
        return true;
    }

    bool erase(int key) {
        std::vector<Node*> update(MAX_LEVEL, nullptr);
        Node* node = &head;
        for (int level = currentLevel - 1; level >= 0; --level) {
            while (node->next[level] && node->next[level]->key < key)
                node = node->next[level];
            update[level] = node;
        }
        node = node->next[0];
        if (!node || node->key != key) return false;
        for (int level = 0; level < currentLevel; ++level) {
            if (update[level]->next[level] != node) break;
            update[level]->next[level] = node->next[level];
        }
        delete node;
        while (currentLevel > 1 && !head.next[currentLevel - 1]) --currentLevel;
        return true;
    }
};

int main(int argc, char* argv[]) {
    SkipList list;
    if (argc == 3 && std::string(argv[1]) == "--benchmark") {
        int count;
        try {
            count = std::stoi(argv[2]);
        } catch (const std::exception&) {
            std::cerr << "Benchmark size must be an integer from 1 to 1000000.\n";
            return 1;
        }
        if (count < 1 || count > 1000000) {
            std::cerr << "Benchmark size must be an integer from 1 to 1000000.\n";
            return 1;
        }
        std::mt19937 generator(42);
        std::uniform_int_distribution<int> distribution(0, count * 10);
        std::vector<int> keys(count);
        for (int& key : keys) key = distribution(generator);

        const auto skipStart = std::chrono::steady_clock::now();
        for (int key : keys) list.insert(key);
        for (int key : keys) list.search(key);
        const auto skipEnd = std::chrono::steady_clock::now();
        std::set<int> balancedTree;
        const auto treeStart = std::chrono::steady_clock::now();
        for (int key : keys) balancedTree.insert(key);
        for (int key : keys) balancedTree.find(key);
        const auto treeEnd = std::chrono::steady_clock::now();
        std::cout << "Skip list insert + search (ms): "
                  << std::chrono::duration<double, std::milli>(skipEnd - skipStart).count() << '\n';
        std::cout << "std::set insert + search (ms): "
                  << std::chrono::duration<double, std::milli>(treeEnd - treeStart).count() << '\n';
        std::cout << "Input operations: " << count * 2 << '\n';
        return 0;
    }
    std::string operation;
    int key;
    while (std::cin >> operation >> key) {
        if (operation == "insert")
            std::cout << (list.insert(key) ? "Inserted " : "Already present ") << key << '\n';
        else if (operation == "search")
            std::cout << (list.search(key) ? "Found " : "Not found ") << key << '\n';
        else if (operation == "delete")
            std::cout << (list.erase(key) ? "Deleted " : "Not found ") << key << '\n';
        else {
            std::cerr << "Operation must be insert, search, or delete.\n";
            return 1;
        }
    }
}
