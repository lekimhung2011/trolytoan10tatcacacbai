export interface KeyFormula {
  title: string;
  latex: string;
  note: string;
}

export interface ChapterData {
  id: string;
  roman: string;
  number: number;
  volume: 1 | 2;
  title: string;
  shortTitle: string;
  lessons: string[];
  overview: string;
  sampleExercise: string;
  formulas: KeyFormula[];
}

export const CURRICULUM_CHAPTERS: ChapterData[] = [
  {
    id: 'chuong-1',
    roman: 'I',
    number: 1,
    volume: 1,
    title: 'Mệnh đề và tập hợp',
    shortTitle: 'Mệnh đề & tập hợp',
    lessons: [
      'Bài 1: Mệnh đề',
      'Bài 2: Tập hợp và các phép toán trên tập hợp',
    ],
    overview:
      'Làm quen với mệnh đề toán học, mệnh đề phủ định, mệnh đề kéo theo, mệnh đề tương đương, kí hiệu $\\forall, \\exists$ và các phép toán giao, hợp, hiệu, phần bù trên tập hợp số.',
    sampleExercise:
      'Cho hai tập hợp $A = (-2; 5]$ và $B = [1; 7)$. Hãy xác định $A \\cap B$, $A \\cup B$ và $A \\setminus B$.',
    formulas: [
      {
        title: 'Phủ định mệnh đề chứa lượng từ',
        latex: '\\overline{\\forall x \\in X, P(x)} \\iff \\exists x \\in X, \\overline{P(x)}',
        note: 'Tương tự, phủ định của tồn tại là với mọi.',
      },
      {
        title: 'Mệnh đề kéo theo & đảo',
        latex: 'P \\Rightarrow Q \\quad (\\text{đảo: } Q \\Rightarrow P)',
        note: 'Mệnh đề $P \\Rightarrow Q$ chỉ sai khi $P$ đúng và $Q$ sai.',
      },
      {
        title: 'Giao và hợp hai tập hợp',
        latex: 'A \\cap B = \\{x \\mid x \\in A \\text{ và } x \\in B\\}, \\quad A \\cup B = \\{x \\mid x \\in A \\text{ hoặc } x \\in B\\}',
        note: 'Xác định trên trục số bằng cách biểu diễn khoảng, đoạn, nửa khoảng.',
      },
      {
        title: 'Hiệu và phần bù',
        latex: 'A \\setminus B = \\{x \\mid x \\in A \\text{ và } x \\notin B\\}, \\quad C_E A = E \\setminus A \\ (A \\subset E)',
        note: 'Chú ý kiểm tra kỹ đầu mút ngoặc tròn $($ hay ngoặc vuông $[$.',
      },
    ],
  },
  {
    id: 'chuong-2',
    roman: 'II',
    number: 2,
    volume: 1,
    title: 'Bất phương trình và hệ bất phương trình bậc nhất hai ẩn',
    shortTitle: 'BPT bậc nhất hai ẩn',
    lessons: [
      'Bài 3: Bất phương trình bậc nhất hai ẩn',
      'Bài 4: Hệ bất phương trình bậc nhất hai ẩn',
    ],
    overview:
      'Biểu diễn miền nghiệm của bất phương trình và hệ bất phương trình bậc nhất hai ẩn trên mặt phẳng tọa độ $Oxy$, ứng dụng tìm giá trị lớn nhất, nhỏ nhất của biểu thức $F(x; y) = ax + by$ trong bài toán thực tiễn.',
    sampleExercise:
      'Tìm giá trị lớn nhất của biểu thức $F(x; y) = 3x + 2y$ với $(x; y)$ thuộc miền nghiệm của hệ: $x \\ge 0, y \\ge 0, x + y \\le 4, 2x + y \\le 6$.',
    formulas: [
      {
        title: 'Dạng tổng quát BPT bậc nhất hai ẩn',
        latex: 'ax + by \\le c \\quad (\\text{hoặc } <, \\ge, >; \\ a^2 + b^2 \\ne 0)',
        note: 'Miền nghiệm là một nửa mặt phẳng bờ là đường thẳng $d: ax + by = c$.',
      },
      {
        title: 'Quy tắc thử điểm tìm miền nghiệm',
        latex: '\\text{Thay } M_0(x_0; y_0) \\notin d \\text{ vào } ax_0 + by_0',
        note: 'Thường chọn gốc tọa độ $O(0; 0)$ nếu đường thẳng $d$ không đi qua $O$.',
      },
      {
        title: 'Cực trị hàm mục tiêu trên miền đa giác',
        latex: 'F(x; y) = mx + ny',
        note: 'Giá trị lớn nhất và nhỏ nhất đạt tại một trong các đỉnh của miền đa giác nghiệm.',
      },
    ],
  },
  {
    id: 'chuong-3',
    roman: 'III',
    number: 3,
    volume: 1,
    title: 'Hệ thức lượng trong tam giác',
    shortTitle: 'Hệ thức lượng tam giác',
    lessons: [
      'Bài 5: Giá trị lượng giác của một góc từ 0° đến 180°',
      'Bài 6: Hệ thức lượng trong tam giác',
    ],
    overview:
      'Mở rộng giá trị lượng giác cho góc từ $0^\\circ$ đến $180^\\circ$, nắm vững định lí côsin, định lí sin và các công thức tính diện tích tam giác để giải tam giác và bài toán đo đạc thực tế.',
    sampleExercise:
      'Cho tam giác $ABC$ có $AB = 5$, $AC = 8$ và $\\widehat{A} = 60^\\circ$. Tính độ dài cạnh $BC$ và diện tích tam giác $ABC$.',
    formulas: [
      {
        title: 'Quan hệ góc bù nhau',
        latex: '\\sin(180^\\circ - \\alpha) = \\sin\\alpha, \\quad \\cos(180^\\circ - \\alpha) = -\\cos\\alpha',
        note: 'Với $0^\\circ < \\alpha < 180^\\circ, \\alpha \\ne 90^\\circ$: $\\tan(180^\\circ - \\alpha) = -\\tan\\alpha$.',
      },
      {
        title: 'Định lí côsin',
        latex: 'a^2 = b^2 + c^2 - 2bc\\cos A \\implies \\cos A = \\frac{b^2 + c^2 - a^2}{2bc}',
        note: 'Tương tự cho các cạnh $b$ và $c$. Dùng khi biết 2 cạnh và góc xen giữa hoặc biết 3 cạnh.',
      },
      {
        title: 'Định lí sin',
        latex: '\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R',
        note: 'Với $R$ là bán kính đường tròn ngoại tiếp tam giác $ABC$.',
      },
      {
        title: 'Các công thức diện tích tam giác',
        latex: 'S = \\frac{1}{2}ab\\sin C = \\frac{abc}{4R} = pr = \\sqrt{p(p-a)(p-b)(p-c)}',
        note: 'Trong đó $p = \\frac{a+b+c}{2}$ là nửa chu vi, $r$ là bán kính đường tròn nội tiếp.',
      },
    ],
  },
  {
    id: 'chuong-4',
    roman: 'IV',
    number: 4,
    volume: 1,
    title: 'Vectơ',
    shortTitle: 'Vectơ & Tích vô hướng',
    lessons: [
      'Bài 7: Các khái niệm mở đầu',
      'Bài 8: Tổng và hiệu của hai vectơ',
      'Bài 9: Tích của một vectơ với một số',
      'Bài 10: Vectơ trong mặt phẳng tọa độ',
      'Bài 11: Tích vô hướng của hai vectơ',
    ],
    overview:
      'Xây dựng các phép toán hình học và tọa độ của vectơ: quy tắc ba điểm, quy tắc hình bình hành, tính chất trung điểm – trọng tâm, tọa độ điểm và vectơ trong $Oxy$, cùng tích vô hướng.',
    sampleExercise:
      'Trong mặt phẳng tọa độ $Oxy$, cho $A(1; 2)$, $B(4; -1)$ và $C(-2; 3)$. Tính $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ và tìm $\\cos(\\overrightarrow{AB}, \\overrightarrow{AC})$.',
    formulas: [
      {
        title: 'Quy tắc ba điểm & hình bình hành',
        latex: '\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}, \\quad \\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC} \\ (ABCD \\text{ là HBH})',
        note: 'Quy tắc hiệu: $\\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{AB}$.',
      },
      {
        title: 'Trung điểm & Trọng tâm',
        latex: '\\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}, \\quad \\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}',
        note: 'Tọa độ trọng tâm: $G\\left(\\frac{x_A+x_B+x_C}{3}; \\frac{y_A+y_B+y_C}{3}\\right)$.',
      },
      {
        title: 'Tích vô hướng hai vectơ',
        latex: '\\vec{u} \\cdot \\vec{v} = |\\vec{u}|\\,|\\vec{v}|\\cos(\\vec{u}, \\vec{v}) = x_1 x_2 + y_1 y_2',
        note: 'Hai vectơ vuông góc khi và chỉ khi $\\vec{u} \\cdot \\vec{v} = 0$.',
      },
      {
        title: 'Độ dài đoạn thẳng & vectơ',
        latex: '|\\vec{u}| = \\sqrt{x^2 + y^2}, \\quad AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}',
        note: 'Với $\\vec{u} = (x; y)$ và $\\overrightarrow{AB} = (x_B - x_A; y_B - y_A)$.',
      },
    ],
  },
  {
    id: 'chuong-5',
    roman: 'V',
    number: 5,
    volume: 1,
    title: 'Các số đặc trưng của mẫu số liệu không ghép nhóm',
    shortTitle: 'Mẫu số liệu thống kê',
    lessons: [
      'Bài 12: Số gần đúng và sai số',
      'Bài 13: Các số đặc trưng đo xu thế trung tâm',
      'Bài 14: Các số đặc trưng đo độ phân tán',
    ],
    overview:
      'Tính toán và diễn giải ý nghĩa của số gần đúng, sai số tuyệt đối/tương đối, số trung bình, trung vị, tứ phân vị ($Q_1, Q_2, Q_3$), mốt, khoảng biến thiên, khoảng tứ phân vị và phương sai – độ lệch chuẩn.',
    sampleExercise:
      'Cho mẫu số liệu điểm kiểm tra của 7 học sinh: $5, 7, 8, 6, 9, 8, 10$. Hãy tìm số trung bình, trung vị, tứ phân vị và độ lệch chuẩn của mẫu số liệu này.',
    formulas: [
      {
        title: 'Số trung bình cộng',
        latex: '\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}',
        note: 'Nhạy cảm với các giá trị bất thường (giá trị ngoại lệ).',
      },
      {
        title: 'Khoảng biến thiên & Khoảng tứ phân vị',
        latex: 'R = x_{\\max} - x_{\\min}, \\quad \\Delta_Q = Q_3 - Q_1',
        note: 'Giá trị $x$ là ngoại lệ nếu $x > Q_3 + 1{,}5\\Delta_Q$ hoặc $x < Q_1 - 1{,}5\\Delta_Q$.',
      },
      {
        title: 'Phương sai và Độ lệch chuẩn',
        latex: 's^2 = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})^2 = \\frac{1}{n}\\sum_{i=1}^{n}x_i^2 - \\bar{x}^2, \\quad s = \\sqrt{s^2}',
        note: 'Độ lệch chuẩn $s$ có cùng đơn vị đo với dữ liệu gốc.',
      },
    ],
  },
  {
    id: 'chuong-6',
    roman: 'VI',
    number: 6,
    volume: 2,
    title: 'Hàm số, đồ thị và ứng dụng',
    shortTitle: 'Hàm số & Tam thức bậc hai',
    lessons: [
      'Bài 15: Hàm số',
      'Bài 16: Hàm số bậc hai',
      'Bài 17: Dấu của tam thức bậc hai',
      'Bài 18: Phương trình quy về phương trình bậc hai',
    ],
    overview:
      'Khảo sát tập xác định, sự biến thiên của hàm số, đồ thị parabol $y = ax^2 + bx + c$, định lí về dấu tam thức bậc hai, giải bất phương trình bậc hai một ẩn và các phương trình chứa căn thức.',
    sampleExercise:
      'Giải bất phương trình $x^2 - 5x + 6 \\le 0$ và tìm $m$ để tam thức $f(x) = x^2 - 2(m-1)x + m + 5 > 0$ với mọi $x \\in \\mathbb{R}$.',
    formulas: [
      {
        title: 'Đỉnh và trục đối xứng Parabol',
        latex: 'I\\left(-\\frac{b}{2a}; -\\frac{\\Delta}{4a}\\right), \\quad x = -\\frac{b}{2a}',
        note: 'Với $y = ax^2 + bx + c \\ (a \\ne 0)$: bề lõm hướng lên khi $a > 0$, xuống khi $a < 0$.',
      },
      {
        title: 'Dấu tam thức bậc hai $f(x) = ax^2 + bx + c$',
        latex: '\\Delta = b^2 - 4ac < 0 \\implies a \\cdot f(x) > 0 \\ \\forall x \\in \\mathbb{R}',
        note: 'Khi $\\Delta > 0$, $f(x)$ cùng dấu với $a$ ngoài khoảng hai nghiệm, trái dấu trong khoảng hai nghiệm.',
      },
      {
        title: 'Phương trình chứa căn quy về bậc hai',
        latex: '\\sqrt{f(x)} = \\sqrt{g(x)} \\quad \\text{và} \\quad \\sqrt{f(x)} = g(x)',
        note: 'Bình phương hai vế tạo phương trình hệ quả; cần thử lại nghiệm hoặc đặt điều kiện $g(x) \\ge 0$.',
      },
    ],
  },
  {
    id: 'chuong-7',
    roman: 'VII',
    number: 7,
    volume: 2,
    title: 'Phương pháp tọa độ trong mặt phẳng',
    shortTitle: 'Tọa độ phẳng Oxy',
    lessons: [
      'Bài 19: Phương trình đường thẳng',
      'Bài 20: Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách',
      'Bài 21: Đường tròn trong mặt phẳng tọa độ',
      'Bài 22: Ba đường conic',
    ],
    overview:
      'Viết phương trình tổng quát, phương trình tham số đường thẳng, tính góc và khoảng cách từ điểm đến đường thẳng, phương trình đường tròn – tiếp tuyến, và phương trình chính tắc của elip, hypebol, parabol.',
    sampleExercise:
      'Viết phương trình đường tròn tâm $I(2; -3)$ và tiếp xúc với đường thẳng $\\Delta: 3x - 4y + 2 = 0$.',
    formulas: [
      {
        title: 'Phương trình đường thẳng',
        latex: 'ax + by + c = 0 \\ (\\vec{n}=(a; b)), \\quad \\begin{cases} x = x_0 + u_1 t \\\\ y = y_0 + u_2 t \\end{cases} \\ (\\vec{u}=(u_1; u_2))',
        note: 'Vectơ pháp tuyến $\\vec{n}$ vuông góc với vectơ chỉ phương $\\vec{u}$.',
      },
      {
        title: 'Khoảng cách & Góc giữa hai đường thẳng',
        latex: 'd(M_0, \\Delta) = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}, \\quad \\cos\\varphi = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1|\\,|\\vec{n}_2|}',
        note: 'Góc giữa hai đường thẳng luôn nằm trong đoạn $[0^\\circ; 90^\\circ]$.',
      },
      {
        title: 'Phương trình đường tròn',
        latex: '(x - a)^2 + (y - b)^2 = R^2 \\iff x^2 + y^2 - 2ax - 2by + c = 0',
        note: 'Điều kiện là đường tròn: $a^2 + b^2 - c > 0$, khi đó bán kính $R = \\sqrt{a^2 + b^2 - c}$.',
      },
      {
        title: 'Phương trình chính tắc ba đường conic',
        latex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1 \\ (\\text{Elip}), \\quad \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1 \\ (\\text{Hypebol}), \\quad y^2 = 2px \\ (\\text{Parabol})',
        note: 'Với Elip: $a > b > 0, c^2 = a^2 - b^2$; với Hypebol: $c^2 = a^2 + b^2$.',
      },
    ],
  },
  {
    id: 'chuong-8',
    roman: 'VIII',
    number: 8,
    volume: 2,
    title: 'Đại số tổ hợp',
    shortTitle: 'Tổ hợp & Nhị thức Newton',
    lessons: [
      'Bài 23: Quy tắc đếm',
      'Bài 24: Hoán vị, chỉnh hợp và tổ hợp',
      'Bài 25: Nhị thức Newton',
    ],
    overview:
      'Vận dụng thành thạo quy tắc cộng, quy tắc nhân và sơ đồ hình cây; phân biệt và tính số hoán vị $P_n$, chỉnh hợp $A_n^k$, tổ hợp $C_n^k$; khai triển nhị thức Newton $(a+b)^n$ với $n=4, 5$ theo chương trình KNTT.',
    sampleExercise:
      'Một tổ có 6 học sinh nam và 4 học sinh nữ. Có bao nhiêu cách chọn ra 4 học sinh sao cho có ít nhất 2 học sinh nữ?',
    formulas: [
      {
        title: 'Hoán vị, Chỉnh hợp, Tổ hợp',
        latex: 'P_n = n!, \\quad A_n^k = \\frac{n!}{(n-k)!}, \\quad C_n^k = \\frac{n!}{k!(n-k)!}',
        note: 'Chỉnh hợp $A_n^k$ có xét thứ tự; Tổ hợp $C_n^k$ không xét thứ tự ($0 \\le k \\le n$).',
      },
      {
        title: 'Nhị thức Newton (bậc $n=4, 5$)',
        latex: '(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4',
        note: 'Khai triển $(a+b)^5$ có các hệ số đối xứng: $1, 5, 10, 10, 5, 1$.',
      },
    ],
  },
  {
    id: 'chuong-9',
    roman: 'IX',
    number: 9,
    volume: 2,
    title: 'Tính xác suất theo định nghĩa cổ điển',
    shortTitle: 'Xác suất cổ điển',
    lessons: [
      'Bài 26: Biến cố và định nghĩa cổ điển của xác suất',
      'Bài 27: Thực hành tính xác suất theo định nghĩa cổ điển',
    ],
    overview:
      'Mô tả không gian mẫu $\\Omega$, biến cố, biến cố đối $\\overline{A}$, tính xác suất theo định nghĩa cổ điển $P(A) = \\frac{n(A)}{n(\\Omega)}$ kết hợp các công thức đếm tổ hợp.',
    sampleExercise:
      'Gieo ngẫu nhiên một con xúc xắc cân đối và đồng chất hai lần. Tính xác suất của biến cố: "Tổng số chấm xuất hiện trong hai lần gieo bằng 8".',
    formulas: [
      {
        title: 'Định nghĩa cổ điển của xác suất',
        latex: 'P(A) = \\frac{n(A)}{n(\\Omega)}, \\quad 0 \\le P(A) \\le 1',
        note: 'Các kết quả trong không gian mẫu $\\Omega$ phải đồng khả năng.',
      },
      {
        title: 'Xác suất của biến cố đối',
        latex: 'P(\\overline{A}) = 1 - P(A)',
        note: 'Rất hiệu quả cho các bài toán có điều kiện "ít nhất 1", "có ít nhất 2"...',
      },
    ],
  },
];

export function getChapterById(id: string): ChapterData {
  return (
    CURRICULUM_CHAPTERS.find((chapter) => chapter.id === id) ??
    CURRICULUM_CHAPTERS[0]
  );
}
