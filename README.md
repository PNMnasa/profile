# PNNnasa Profile

Trang hồ sơ cá nhân của **PNNnasa** — builder đam mê phát triển web, game, công cụ lập trình và ngôn ngữ lập trình.

Website là một trang tĩnh, triển khai bằng HTML, CSS và JavaScript thuần. Giao diện hỗ trợ điều hướng trên máy tính và thiết bị di động, hiệu ứng reveal, terminal animation và menu thân thiện với bàn phím.

## Trang

- **Trang chủ** — giới thiệu, kỹ năng, dự án nổi bật và liên kết GitHub
- **Kỹ năng** — tổng hợp công cụ và ngôn ngữ lập trình
- **Dự án** — Light Novel SSR, Editor và new_lang
- **Blog** — ghi chép về lập trình và quá trình xây dựng dự án

## Công nghệ

- HTML5
- CSS3
- JavaScript
- Google Fonts
- GitHub Pages hoặc máy chủ web tĩnh

## Chạy local

Không cần cài đặt package hoặc công cụ build. Chạy trực tiếp `index.html`, hoặc khởi động máy chủ tĩnh từ thư mục gốc:

```bash
python -m http.server 8000
```

Sau đó mở `http://localhost:8000`.

## Cấu trúc thư mục

```text
profile/
├── index.html
├── skills.html
├── projects.html
├── blog.html
├── styles.css
├── skills.css
├── projects.css
├── blog.css
├── script.js
└── blogs/
```

## Dự án nổi bật

| Dự án | Mô tả | Công nghệ |
|---|---|---|
| [Light Novel SSR](https://github.com/PNMnasa/light_novel_ssr) | Website đọc truyện đa nhóm dịch với Server-Side Rendering | TypeScript, Node.js, Vite |
| [Editor](https://github.com/PNMnasa/editor) | Trình soạn thảo với giao diện TUI và GUI cùng công cụ quản lý tệp | Rust |
| [new_lang](https://github.com/PNMnasa/new_lang) | Ngôn ngữ lập trình tự xây dựng với mã nguồn `.mas` và LLVM IR | Zig, LLVM |

## Liên kết

- GitHub: [github.com/PNMnasa](https://github.com/PNMnasa)