#include <chrono>
#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

using Matrix = std::vector<std::vector<long long>>;
constexpr int CLASSICAL_CUTOFF = 32;

Matrix add(const Matrix& a, const Matrix& b, int sign = 1) {
    const int n = static_cast<int>(a.size());
    Matrix result(n, std::vector<long long>(n));
    for (int i = 0; i < n; ++i)
        for (int j = 0; j < n; ++j)
            result[i][j] = a[i][j] + sign * b[i][j];
    return result;
}

Matrix classical(const Matrix& a, const Matrix& b) {
    const int n = static_cast<int>(a.size());
    Matrix result(n, std::vector<long long>(n, 0));
    for (int i = 0; i < n; ++i)
        for (int k = 0; k < n; ++k)
            for (int j = 0; j < n; ++j)
                result[i][j] += a[i][k] * b[k][j];
    return result;
}

Matrix strassen(const Matrix& a, const Matrix& b) {
    const int n = static_cast<int>(a.size());
    if (n <= CLASSICAL_CUTOFF) return classical(a, b);
    const int half = n / 2;
    Matrix a11(half, std::vector<long long>(half)), a12 = a11;
    Matrix a21 = a11, a22 = a11, b11 = a11, b12 = a11, b21 = a11, b22 = a11;
    for (int i = 0; i < half; ++i) {
        for (int j = 0; j < half; ++j) {
            a11[i][j] = a[i][j];
            a12[i][j] = a[i][j + half];
            a21[i][j] = a[i + half][j];
            a22[i][j] = a[i + half][j + half];
            b11[i][j] = b[i][j];
            b12[i][j] = b[i][j + half];
            b21[i][j] = b[i + half][j];
            b22[i][j] = b[i + half][j + half];
        }
    }

    const Matrix m1 = strassen(add(a11, a22), add(b11, b22));
    const Matrix m2 = strassen(add(a21, a22), b11);
    const Matrix m3 = strassen(a11, add(b12, b22, -1));
    const Matrix m4 = strassen(a22, add(b21, b11, -1));
    const Matrix m5 = strassen(add(a11, a12), b22);
    const Matrix m6 = strassen(add(a21, a11, -1), add(b11, b12));
    const Matrix m7 = strassen(add(a12, a22, -1), add(b21, b22));

    const Matrix c11 = add(add(add(m1, m4), m5, -1), m7);
    const Matrix c12 = add(m3, m5);
    const Matrix c21 = add(m2, m4);
    const Matrix c22 = add(add(add(m1, m2, -1), m3), m6);
    Matrix result(n, std::vector<long long>(n));
    for (int i = 0; i < half; ++i) {
        for (int j = 0; j < half; ++j) {
            result[i][j] = c11[i][j];
            result[i][j + half] = c12[i][j];
            result[i + half][j] = c21[i][j];
            result[i + half][j + half] = c22[i][j];
        }
    }
    return result;
}

int main(int argc, char* argv[]) {
    const bool compare = argc == 2 && std::string(argv[1]) == "--compare";
    int n;
    if (!(std::cin >> n) || n <= 0 || n > 1024) {
        std::cerr << "Enter a matrix dimension from 1 to 1024.\n";
        return 1;
    }
    Matrix a(n, std::vector<long long>(n)), b(n, std::vector<long long>(n));
    for (auto& row : a)
        for (long long& value : row)
            if (!(std::cin >> value)) {
                std::cerr << "Incomplete first matrix.\n";
                return 1;
            }
    for (auto& row : b)
        for (long long& value : row)
            if (!(std::cin >> value)) {
                std::cerr << "Incomplete second matrix.\n";
                return 1;
            }

    int padded = 1;
    while (padded < n) padded *= 2;
    Matrix paddedA(padded, std::vector<long long>(padded, 0));
    Matrix paddedB = paddedA;
    for (int i = 0; i < n; ++i)
        for (int j = 0; j < n; ++j) {
            paddedA[i][j] = a[i][j];
            paddedB[i][j] = b[i][j];
        }

    Matrix product;
    if (compare) {
        const auto classicalStart = std::chrono::steady_clock::now();
        const Matrix conventional = classical(paddedA, paddedB);
        const auto classicalEnd = std::chrono::steady_clock::now();
        const auto strassenStart = std::chrono::steady_clock::now();
        product = strassen(paddedA, paddedB);
        const auto strassenEnd = std::chrono::steady_clock::now();
        std::cout << "Classical time (ms): "
                  << std::chrono::duration<double, std::milli>(classicalEnd - classicalStart).count() << '\n';
        std::cout << "Strassen time (ms): "
                  << std::chrono::duration<double, std::milli>(strassenEnd - strassenStart).count() << '\n';
        std::cout << "Results match: " << (conventional == product ? "yes" : "no") << '\n';
    } else {
        product = strassen(paddedA, paddedB);
    }
    for (int i = 0; i < n; ++i) {
        for (int j = 0; j < n; ++j) {
            if (j) std::cout << ' ';
            std::cout << product[i][j];
        }
        std::cout << '\n';
    }
}
