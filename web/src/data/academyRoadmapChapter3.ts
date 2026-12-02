import type { RoadmapDay } from './academyRoadmap';

export const CHAPTER_3_LESSONS: Record<number, RoadmapDay> = {
  31: {
    lessonId: 'day-31',
    dayNumber: 31,
    stageId: 3,
    title: 'Tiết kiệm trước, chi tiêu sau (Pay Yourself First)',
    shortDescription: 'Đảo ngược thứ tự quen thuộc để luôn giữ được tiền dư mỗi tháng.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu vì sao công thức "Thu nhập − Chi tiêu = Tiết kiệm" thường cho kết quả bằng 0.',
        'Áp dụng công thức "Thu nhập − Tiết kiệm = Chi tiêu" ngay khi tiền về tài khoản.',
        'Xây dựng phản xạ trả lương cho tương lai của chính mình trước tiên.',
      ],
      paragraphs: [
        'Hầu hết mọi người đều nghĩ: "Cuối tháng còn dư bao nhiêu thì mình tiết kiệm bấy nhiêu". Nhưng quy luật Parkinson cho thấy chi tiêu luôn tự giãn ra để lấp đầy số tiền có sẵn trong tài khoản. Kết quả là cuối tháng chẳng còn đồng nào để cất đi.',
        'Nguyên tắc Pay Yourself First (Trả cho mình trước) đảo ngược hoàn toàn: ngay trong ngày nhận lương hoặc tiền trợ cấp, hãy trích ngay 10%–20% sang một tài khoản riêng. Phần còn lại mới là số tiền bạn dùng để trang trải cuộc sống trong tháng.',
      ],
      exampleTitle: 'Ví dụ thực tế: Cất trước 600.000 đ ngày mùng 1',
      exampleBody:
        'Hoàng có thu nhập 6.000.000 đ/tháng. Trước đây Hoàng chờ cuối tháng mới tiết kiệm nên sau 6 tháng vẫn giữ đúng 0 đồng. Khi đổi sang tự động chuyển 600.000 đ vào sổ tiết kiệm online ngay sáng nhận lương, Hoàng vẫn xoay xở đủ với 5.400.000 đ còn lại và sau nửa năm đã có 3.600.000 đ.',
      vibeQuote: 'Trả cho tương lai của bạn trước khi trả cho quán trà sữa nhé!',
      interaction: {
        type: 'quiz',
        prompt: 'Công thức nào giúp bạn duy trì tiết kiệm bền vững nhất mỗi tháng?',
        options: [
          {
            id: 'A',
            text: 'Thu nhập − Chi tiêu cả tháng = Tiết kiệm (còn dư bao nhiêu cất bấy nhiêu).',
          },
          {
            id: 'B',
            text: 'Thu nhập − Tiết kiệm ngay đầu tháng = Số tiền được phép chi tiêu.',
          },
          {
            id: 'C',
            text: 'Chỉ tiết kiệm vào các tháng có thưởng Tết hoặc trúng học bổng.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Trích tiết kiệm ngay đầu tháng giúp khoản tích lũy không bị các khoản chi ngẫu hứng ăn mòn và tạo ra kỷ luật tự động cực kỳ bền vững.',
      },
    },
  },
  32: {
    lessonId: 'day-32',
    dayNumber: 32,
    stageId: 3,
    title: 'Quỹ dự phòng khẩn cấp là gì và vì sao bắt buộc phải có?',
    shortDescription: 'Xây "chiếc phao cứu sinh" giúp bạn không phải vay nóng khi gặp biến cố.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu rõ vai trò sống còn của quỹ dự phòng khẩn cấp.',
        'Phân biệt đâu là tình huống "khẩn cấp thật" và đâu là "mong muốn gấp".',
        'Biết cách bảo vệ quỹ dự phòng khỏi việc bị rút ra tiêu vặt.',
      ],
      paragraphs: [
        'Cuộc sống luôn có những hóa đơn không hẹn trước: hỏng xe giữa đường, ốm phải nằm viện, laptop hỏng đúng mùa làm đồ án hay đột ngột mất việc làm thêm. Nếu không có quỹ dự phòng, bạn sẽ buộc phải vay nóng, quẹt thẻ tín dụng hoặc cầu cứu người thân trong căng thẳng.',
        'Quỹ dự phòng khẩn cấp là số tiền để riêng CHỈ dùng cho những sự cố bất ngờ ảnh hưởng đến sức khỏe, chỗ ở, thu nhập hoặc công cụ học tập/làm việc. Vé concert thần tượng mở bán gấp hay giày sale kịch sàn KHÔNG bao giờ là tình huống khẩn cấp.',
      ],
      exampleTitle: 'Ví dụ thực tế: Chiếc laptop hỏng trước tuần bảo vệ khóa luận',
      exampleBody:
        'Laptop của An đột ngột hỏng ổ cứng đúng 2 tuần trước kỳ bảo vệ, chi phí sửa và nâng cấp hết 1.800.000 đ. Nhờ đã tích lũy sẵn quỹ dự phòng 4.000.000 đ, An xử lý êm xuôi trong một buổi chiều mà không phải vay app hay nhịn ăn cuối tháng.',
      vibeQuote: 'Quỹ dự phòng là áo phao: lúc nắng đẹp thấy thừa, lúc gặp sóng mới thấy quý!',
      interaction: {
        type: 'classification',
        prompt:
          'Hãy phân loại 4 tình huống sau vào nhóm "Được rút quỹ dự phòng" hoặc "Không phải khẩn cấp":',
        categoryALabel: 'Khẩn cấp thật',
        categoryBLabel: 'Không phải khẩn cấp',
        items: [
          {
            id: 'em-med',
            label: 'Chi phí khám bệnh & mua thuốc khi sốt xuất huyết',
            detail: 'Phát sinh đột xuất ảnh hưởng trực tiếp sức khỏe',
            correctCategory: 'need',
            explanation:
              'Sức khỏe là tình huống khẩn cấp ưu tiên số 1 → Được rút quỹ dự phòng.',
          },
          {
            id: 'em-bike',
            label: 'Sửa xe máy hỏng máy giữa đường để đi làm',
            detail: 'Phương tiện thiết yếu phục vụ học tập và thu nhập',
            correctCategory: 'need',
            explanation:
              'Hỏng phương tiện thiết yếu không thể trì hoãn → Được rút quỹ dự phòng.',
          },
          {
            id: 'em-concert',
            label: 'Mua vé concert mở bán giới hạn trong 10 phút',
            detail: 'Sợ hết vé nhưng là nhu cầu giải trí',
            correctCategory: 'want',
            explanation:
              'Vé giải trí dù mở bán gấp vẫn là Mong muốn, cần lấy từ quỹ vui chơi → Không phải khẩn cấp.',
          },
          {
            id: 'em-phone',
            label: 'Đổi sang điện thoại đời mới vì máy cũ đã dùng 2 năm',
            detail: 'Máy cũ vẫn nghe gọi và học tập bình thường',
            correctCategory: 'want',
            explanation:
              'Nâng cấp đồ công nghệ khi máy cũ vẫn tốt nên lập kế hoạch tích góp riêng → Không phải khẩn cấp.',
          },
        ],
        summaryExplanation:
          'Giữ kỷ luật chỉ dùng quỹ dự phòng cho biến cố thực sự giúp chiếc phao của bạn luôn đầy hơi khi cần nhất.',
      },
    },
  },
  33: {
    lessonId: 'day-33',
    dayNumber: 33,
    stageId: 3,
    title: 'Tính kích thước quỹ dự phòng 3–6 tháng chi phí',
    shortDescription: 'Biết con số mục tiêu chính xác dựa trên chi phí sống tối thiểu của riêng bạn.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Phân biệt tính quỹ dự phòng theo "chi phí thiết yếu" thay vì theo tổng thu nhập.',
        'Xác định mốc khởi đầu (1–3 tháng cho sinh viên) và mốc tiêu chuẩn (3–6 tháng cho người đi làm).',
        'Tính chính xác mục tiêu quỹ dự phòng cá nhân.',
      ],
      paragraphs: [
        'Nhiều người tính sai quỹ dự phòng bằng cách lấy tổng thu nhập nhân 6, dẫn đến con số quá lớn rồi nản chí. Thực tế, quỹ dự phòng chỉ cần tính trên CHI PHÍ SỐNG THIẾT YẾU MỖI THÁNG (tiền trọ, ăn cơ bản, điện nước, đi lại, liên lạc) — tức là mức tối thiểu để bạn sống ổn khi tạm mất thu nhập.',
        'Nếu bạn là sinh viên đang có gia đình hỗ trợ một phần, mốc đầu tiên tuyệt vời là 3.000.000 đ – 5.000.000 đ (hoặc 1–2 tháng chi phí). Khi đã đi làm tự lập, hãy hướng tới 3–6 tháng chi phí thiết yếu; nếu thu nhập tự do/freelance biến động mạnh thì nên hướng tới 6 tháng.',
      ],
      exampleTitle: 'Bài toán thực tế: Quỹ dự phòng 3 tháng của người mới đi làm',
      exampleBody:
        'Chi phí sống thiết yếu hằng tháng của Linh (trọ, ăn uống cơ bản, điện nước, xăng xe) là 4.500.000 đ/tháng. Linh đặt mục tiêu xây xong quỹ dự phòng tương đương 3 tháng chi phí thiết yếu trước khi bắt đầu đầu tư.',
      vibeQuote: 'Biết rõ con số đích giúp hành trình tích lũy bớt mơ hồ đi một nửa!',
      interaction: {
        type: 'calculation',
        prompt:
          'Với chi phí thiết yếu 4.500.000 đ/tháng, mục tiêu quỹ dự phòng 3 tháng của Linh là bao nhiêu?',
        formulaHint: 'Gợi ý phép tính: 4.500.000 đ × 3 tháng',
        options: [
          { id: 'opt-9m', label: '9.000.000 đ', value: 9000000 },
          { id: 'opt-13500k', label: '13.500.000 đ', value: 13500000 },
          { id: 'opt-15m', label: '15.000.000 đ', value: 15000000 },
          { id: 'opt-18m', label: '18.000.000 đ', value: 18000000 },
        ],
        correctValue: 13500000,
        explanation:
          'Chính xác: 4.500.000 đ × 3 tháng = 13.500.000 đ. Bạn có thể chia nhỏ mục tiêu này thành từng cột mốc 2 triệu, 5 triệu, 10 triệu để luôn có động lực!',
      },
    },
  },
  34: {
    lessonId: 'day-34',
    dayNumber: 34,
    stageId: 3,
    title: 'Đặt quỹ dự phòng ở đâu cho an toàn và dễ rút?',
    shortDescription: 'Chọn đúng nơi cất quỹ khẩn cấp: thanh khoản cao, an toàn gốc và tách khỏi tài khoản tiêu vặt.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu 3 tiêu chí vàng của nơi cất quỹ dự phòng: An toàn gốc, Thanh khoản nhanh, Tách biệt chi tiêu.',
        'Tránh sai lầm gửi quỹ dự phòng vào kênh biến động mạnh (cổ phiếu, tiền mã hóa).',
        'Biết cách dùng sổ tiết kiệm online kỳ hạn ngắn hoặc chia nhỏ nhiều sổ.',
      ],
      paragraphs: [
        'Quỹ dự phòng KHÔNG nhằm mục đích làm giàu nhanh — nhiệm vụ duy nhất của nó là AN TOÀN và CÓ MẶT NGAY KHI CẦN. Nếu bạn bỏ quỹ dự phòng vào cổ phiếu hay coin, rất dễ gặp cảnh đúng lúc cần tiền viện phí thì thị trường giảm 30%, buộc phải bán cắt lỗ.',
        'Nơi lý tưởng nhất là tài khoản tiết kiệm online tại ngân hàng uy tín (tách riêng với tài khoản thanh toán hằng ngày để không tiện tay quét QR). Bạn có thể chia thành nhiều sổ nhỏ kỳ hạn 1 tháng tự động tái tục: vừa hưởng lãi nhẹ, vừa nếu cần gấp chỉ phải tất toán 1 sổ nhỏ mà không mất lãi toàn bộ.',
      ],
      exampleTitle: 'Ví dụ thực tế: Chiến thuật chia 3 sổ tiết kiệm 2 triệu',
      exampleBody:
        'Thay vì gộp 6.000.000 đ quỹ dự phòng vào một sổ duy nhất kỳ hạn 12 tháng, Phong mở 3 sổ online mỗi sổ 2.000.000 đ kỳ hạn 1 tháng tự động gia hạn. Khi cần đột xuất 1.500.000 đ sửa xe, Phong chỉ tất toán 1 sổ và giữ nguyên lãi của 2 sổ còn lại.',
      vibeQuote: 'Quỹ dự phòng cần an toàn và rút nhanh, đừng đem ra lướt sóng nhé!',
      interaction: {
        type: 'quiz',
        prompt: 'Đâu là nơi phù hợp nhất để giữ quỹ dự phòng khẩn cấp?',
        options: [
          {
            id: 'A',
            text: 'Để chung trong tài khoản thanh toán hay dùng để quét mã QR mua trà sữa và Shopee.',
          },
          {
            id: 'B',
            text: 'Mua cổ phiếu biến động mạnh để quỹ nhanh tăng gấp đôi.',
          },
          {
            id: 'C',
            text: 'Tài khoản tiết kiệm online riêng biệt tại ngân hàng uy tín, chia sổ kỳ hạn ngắn để rút nhanh khi cần.',
          },
        ],
        correctOptionId: 'C',
        explanation:
          'Tài khoản tiết kiệm riêng tại ngân hàng uy tín đáp ứng đủ cả 3 tiêu chí: an toàn vốn gốc, thanh khoản nhanh 24/7 và tách biệt khỏi thói quen quét mã chi tiêu hằng ngày.',
      },
    },
  },
  35: {
    lessonId: 'day-35',
    dayNumber: 35,
    stageId: 3,
    title: 'Tự động hóa tiết kiệm để không phải đấu tranh ý chí',
    shortDescription: 'Cài lịch chuyển khoản tự động mỗi tháng giúp tiết kiệm diễn ra êm ru.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu vì sao dựa vào ý chí mỗi tháng rất dễ bị trì hoãn.',
        'Biết cách thiết lập lệnh chuyển khoản định kỳ (Standing Order) ngay sau ngày nhận lương.',
        'Xây hệ thống tài chính "tự chạy" ít tốn công sức nhất.',
      ],
      paragraphs: [
        'Ý chí của con người giống như pin điện thoại: cuối ngày học tập hay làm việc mệt mỏi, pin ý chí cạn dần và bạn rất dễ tự nhủ "tháng này nhiều việc quá, tháng sau hẵng tiết kiệm". Nếu mỗi tháng bạn phải tự tay bấm chuyển tiền tiết kiệm, khả năng quên hoặc chần chừ rất cao.',
        'Hầu hết app ngân hàng tại Việt Nam hiện đều có tính năng "Chuyển tiền định kỳ" hoặc "Tiết kiệm tích lũy tự động" miễn phí. Chỉ cần cài đặt một lần vào ngày mùng 2 hoặc ngày sau ngày nhận lương, tiền tự động chảy sang tài khoản tiết kiệm trước khi bạn kịp nhìn thấy.',
      ],
      exampleTitle: 'Ví dụ thực tế: Cài lịch 1 lần, nhẹ đầu cả năm',
      exampleBody:
        'Ngân nhận lương ngày mùng 5 hằng tháng. Ngân cài lệnh tự động chuyển 1.000.000 đ sang tài khoản tiết kiệm tích lũy vào 8h sáng ngày mùng 6. Sau 1 năm nhìn lại, Ngân bất ngờ khi tài khoản đã có hơn 12.200.000 đ mà chẳng cần nhớ lịch mỗi tháng.',
      vibeQuote: 'Đừng bắt ý chí gánh tạ mỗi tháng — để hệ thống tự động gánh thay bạn!',
      interaction: {
        type: 'quiz',
        prompt: 'Thời điểm nào tốt nhất để cài lệnh chuyển tiền tiết kiệm tự động hằng tháng?',
        options: [
          {
            id: 'A',
            text: 'Ngày cuối cùng của tháng, khi tài khoản có thể đã gần hết tiền.',
          },
          {
            id: 'B',
            text: 'Ngay 1 ngày sau ngày nhận lương hoặc tiền sinh hoạt định kỳ.',
          },
          {
            id: 'C',
            text: 'Không nên cài tự động, lúc nào vui thì tự chuyển tay.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Cài ngay sau ngày nhận lương đảm bảo tài khoản luôn đủ số dư và thực thi trọn vẹn nguyên tắc "Tiết kiệm trước, chi tiêu sau".',
      },
    },
  },
  36: {
    lessonId: 'day-36',
    dayNumber: 36,
    stageId: 3,
    title: 'Chia tài khoản theo mục đích: Đừng bỏ chung một chỗ',
    shortDescription: 'Tách biệt tài khoản Chi tiêu hằng ngày, Quỹ dự phòng và Mục tiêu ngắn hạn.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu tác hại tâm lý của việc để tất cả tiền trong một số dư duy nhất.',
        'Áp dụng mô hình 2–3 tài khoản gọn nhẹ, không tốn phí duy trì.',
        'Kiểm soát số dư khả dụng trong nháy mắt.',
      ],
      paragraphs: [
        'Khi tiền trọ, tiền ăn, tiền tiết kiệm và tiền mua laptop mới đều nằm chung trong 1 tài khoản hiển thị "15.000.000 đ", não bộ rất dễ nảy sinh cảm giác giàu có giả tạo và chi mạnh tay hơn bình thường. Đến lúc đóng tiền nhà mới giật mình thấy mình đã tiêu lẹm vào khoản tiết kiệm.',
        'Bạn chỉ cần áp dụng cấu trúc 2–3 ngăn đơn giản (có thể dùng tài khoản phụ/ví mục tiêu ngay trong cùng ngân hàng): Ngăn 1 cho Chi tiêu tháng này, Ngăn 2 cho Quỹ dự phòng (không liên kết ví điện tử/sàn mua sắm), và Ngăn 3 cho các Mục tiêu cụ thể (đóng học phí, du lịch, đổi máy tính).',
      ],
      exampleTitle: 'Ví dụ thực tế: Gỡ liên kết thẻ quỹ dự phòng khỏi sàn TMĐT',
      exampleBody:
        'Trung tách riêng 2 ngân hàng miễn phí: Ngân hàng A chỉ giữ đúng hạn mức chi tiêu tháng để liên kết thanh toán QR và mua sắm; Ngân hàng B giữ Quỹ dự phòng và không lưu trên bất kỳ app mua sắm nào. Nhờ tạo thêm một bước ma sát nhỏ, Trung không bao giờ tiêu lẹm vào tiền dự phòng nữa.',
      vibeQuote: 'Tiền nào việc nấy, tách ngăn gọn gàng thì không bao giờ tiêu nhầm!',
      interaction: {
        type: 'quiz',
        prompt:
          'Vì sao nên tách tài khoản Quỹ dự phòng khỏi tài khoản liên kết với các ứng dụng mua sắm và ví điện tử?',
        options: [
          {
            id: 'A',
            text: 'Để tạo ranh giới rõ ràng, tránh ảo giác "còn nhiều tiền" và hạn chế rủi ro tiêu nhầm hoặc lộ thông tin thẻ.',
          },
          {
            id: 'B',
            text: 'Vì ngân hàng bắt buộc mỗi người phải mở ít nhất 5 tài khoản.',
          },
          {
            id: 'C',
            text: 'Để giấu số tiền tiết kiệm đi rồi quên luôn mật khẩu đăng nhập.',
          },
        ],
        correctOptionId: 'A',
        explanation:
          'Tách biệt tài khoản vừa giúp bạn nhìn chính xác số tiền được phép tiêu trong tháng, vừa tăng an toàn bảo mật cho khoản tiền tích lũy.',
      },
    },
  },
  37: {
    lessonId: 'day-37',
    dayNumber: 37,
    stageId: 3,
    title: 'Quỹ "Chìm" (Sinking Fund) cho các khoản chi không đều',
    shortDescription: 'Chuẩn bị trước cho bảo dưỡng xe, học phí, đám cưới, về quê Tết để không bị sốc ví.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu khái niệm Sinking Fund (quỹ tích góp trước cho chi phí dự đoán được).',
        'Phân biệt Quỹ dự phòng khẩn cấp (bất ngờ) và Sinking Fund (biết trước sẽ xảy ra).',
        'Tính số tiền cần trích mỗi tháng cho các sự kiện lớn trong năm.',
      ],
      paragraphs: [
        'Tết Nguyên Đán năm nào cũng tới, học phí kỳ nào cũng phải đóng, bảo hiểm xe máy năm nào cũng hết hạn — vậy mà nhiều người vẫn gọi đó là "chi phí đột xuất" rồi hoảng hốt mỗi khi đến hạn. Thực chất đó là những khoản chi KHÔNG ĐỀU nhưng HOÀN TOÀN DỰ ĐOÁN ĐƯỢC.',
        'Sinking Fund (quỹ tích góp trước) giải quyết triệt để nỗi lo này: lấy tổng chi phí dự kiến chia cho số tháng còn lại và trích dần từng chút mỗi tháng. Khi đến kỳ đóng học phí hay mua vé xe về quê, tiền đã nằm sẵn chờ bạn chi mà không hề làm chao đảo ngân sách tháng đó.',
      ],
      exampleTitle: 'Bài toán thực tế: Quỹ vé tàu xe và quà Tết trước 6 tháng',
      exampleBody:
        'Hằng năm dịp Tết, Khánh cần khoảng 3.600.000 đ cho vé xe khứ hồi và quà biếu gia đình. Thay vì đợi tháng Chạp rồi hụt nguyên tháng lương, Khánh bắt đầu trích dần từ trước Tết 6 tháng.',
      vibeQuote: 'Biết trước sẽ phải chi thì gom dần từng tháng — tới ngày cứ thế mà nhẹ tênh!',
      interaction: {
        type: 'calculation',
        prompt:
          'Khánh cần 3.600.000 đ cho dịp Tết sau 6 tháng nữa. Mỗi tháng Khánh cần trích bao nhiêu vào quỹ Sinking Fund?',
        formulaHint: 'Gợi ý phép tính: 3.600.000 đ ÷ 6 tháng',
        options: [
          { id: 'opt-400k', label: '400.000 đ/tháng', value: 400000 },
          { id: 'opt-500k', label: '500.000 đ/tháng', value: 500000 },
          { id: 'opt-600k', label: '600.000 đ/tháng', value: 600000 },
          { id: 'opt-900k', label: '900.000 đ/tháng', value: 900000 },
        ],
        correctValue: 600000,
        explanation:
          'Chính xác: 3.600.000 đ ÷ 6 tháng = 600.000 đ/tháng. Chia nhỏ 600.000 đ mỗi tháng dễ thở hơn rất nhiều so với việc đột ngột xoay 3.600.000 đ cùng một lúc!',
      },
    },
  },
  38: {
    lessonId: 'day-38',
    dayNumber: 38,
    stageId: 3,
    title: 'Hiểu lãi suất tiết kiệm: Kỳ hạn, lãi thực nhận và tất toán sớm',
    shortDescription: 'Đọc đúng bảng lãi suất ngân hàng để không mất oan tiền lãi khi cần rút tiền.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu lãi suất ngân hàng luôn được niêm yết theo NĂM (%/năm), không phải theo tháng.',
        'Tính chính xác tiền lãi nhận được với kỳ hạn ngắn (ví dụ 6 tháng).',
        'Hiểu rủi ro mất lãi về mức không kỳ hạn (~0,1–0,5%/năm) khi rút trước hạn.',
      ],
      paragraphs: [
        'Một hiểu nhầm rất phổ biến của người mới gửi tiết kiệm là thấy lãi suất "6%/năm" kỳ hạn 6 tháng liền tưởng sau 6 tháng sẽ nhận được 6%. Thực tế, 6% là mức lãi cho trọn 12 tháng; nếu gửi 6 tháng, bạn nhận một nửa (tương đương 3% trên số tiền gốc).',
        'Ngoài ra, nếu bạn gửi sổ kỳ hạn 12 tháng nhưng mới được 10 tháng đã rút sớm toàn bộ, ngân hàng sẽ chỉ tính lãi không kỳ hạn cực thấp (thường 0,1%–0,5%/năm). Vì vậy, hãy luôn chọn kỳ hạn khớp với thời điểm dự kiến dùng tiền hoặc chia nhỏ thành nhiều sổ.',
      ],
      exampleTitle: 'Bài toán thực tế: Gửi 10.000.000 đ kỳ hạn 6 tháng lãi suất 6%/năm',
      exampleBody:
        'Mai gửi tiết kiệm online 10.000.000 đ với kỳ hạn 6 tháng, lãi suất niêm yết 6%/năm (giữ đủ đến ngày đáo hạn).',
      vibeQuote: 'Lãi suất ngân hàng tính theo NĂM, nhớ chia đúng số tháng trước khi tính nha!',
      interaction: {
        type: 'calculation',
        prompt:
          'Mai gửi 10.000.000 đ kỳ hạn 6 tháng với lãi suất 6%/năm và giữ đến đáo hạn. Tiền lãi ước tính Mai nhận được sau 6 tháng là bao nhiêu?',
        formulaHint: 'Gợi ý phép tính: 10.000.000 đ × 6% × (6 ÷ 12)',
        options: [
          { id: 'opt-150k', label: '150.000 đ', value: 150000 },
          { id: 'opt-300k', label: '300.000 đ', value: 300000 },
          { id: 'opt-600k', label: '600.000 đ', value: 600000 },
          { id: 'opt-1200k', label: '1.200.000 đ', value: 1200000 },
        ],
        correctValue: 300000,
        explanation:
          'Chính xác: 10.000.000 đ × 6% = 600.000 đ cho cả năm (12 tháng), nên kỳ hạn 6 tháng nhận đúng 300.000 đ tiền lãi.',
      },
    },
  },
  39: {
    lessonId: 'day-39',
    dayNumber: 39,
    stageId: 3,
    title: 'Thử thách "Không chi tiêu" (No-Spend Day) cuối tuần',
    shortDescription: 'Khởi động lại thói quen tiêu dùng và cắt đứt phản xạ tiêu tiền theo quán tính.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu cơ chế "No-Spend Day" (ngày không chi tiêu cho các khoản không thiết yếu).',
        'Khám phá các hoạt động giải trí miễn phí thú vị cho sinh viên cuối tuần.',
        'Áp dụng thử thách 1–2 ngày/tuần để tăng tốc xây quỹ dự phòng.',
      ],
      paragraphs: [
        'Đôi khi chúng ta tiêu tiền đơn giản chỉ vì... buồn chán. Cuối tuần không có lịch gì, ta mở điện thoại lướt sàn mua sắm hoặc ra quán cà phê ngồi cho qua giờ, và thế là 150.000–300.000 đ ra đi nhẹ tênh.',
        'Thử thách "Ngày không chi tiêu" (No-Spend Day) giúp bạn phá vỡ thói quen tự động đó: chọn 1 ngày trong tuần hoàn toàn không rút ví cho các khoản mua sắm, đặt đồ ăn hay giải trí trả phí. Bạn nấu đồ ăn sẵn trong tủ lạnh, đọc sách, chạy bộ công viên, học thêm kỹ năng trên MoneyCare Academy — vừa nạp lại năng lượng, vừa thấy chiếc ví dày lên trông thấy.',
      ],
      exampleTitle: 'Ví dụ thực tế: 4 ngày Chủ Nhật không tiêu tiền mỗi tháng',
      exampleBody:
        'Trước đây mỗi Chủ Nhật Quỳnh tiêu trung bình 200.000 đ tiền đi cà phê, ăn vặt và mua linh tinh. Khi áp dụng thử thách "Chủ Nhật không chi tiêu" (nấu đồ ăn sẵn, chạy bộ và xem phim tại nhà), Quỳnh nhẹ nhàng tiết kiệm thêm 800.000 đ/tháng mà không hề thấy thiếu thốn.',
      vibeQuote: 'Thử một ngày không rút ví — bạn sẽ bất ngờ vì niềm vui miễn phí cũng cực chất!',
      interaction: {
        type: 'quiz',
        prompt: 'Mục tiêu chính của việc thực hành 1 ngày "No-Spend Day" mỗi tuần là gì?',
        options: [
          {
            id: 'A',
            text: 'Nhịn ăn cả ngày và cắt đứt liên lạc với mọi người.',
          },
          {
            id: 'B',
            text: 'Ngắt phản xạ tiêu tiền theo quán tính khi rảnh rỗi và dồn khoản tiết kiệm vào quỹ dự phòng.',
          },
          {
            id: 'C',
            text: 'Không tiêu vào Chủ Nhật để thứ Hai mua bù gấp đôi.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'No-Spend Day không phải là nhịn ăn hay mua bù hôm sau, mà là bài tập rèn ý thức tiêu dùng giúp bạn nhận ra mình có rất nhiều cách tận hưởng ngày nghỉ mà không cần tốn tiền.',
      },
    },
  },
  40: {
    lessonId: 'day-40',
    dayNumber: 40,
    stageId: 3,
    title: 'Quản lý dòng tiền khi thu nhập không ổn định',
    shortDescription: 'Chiến lược sống vững vàng cho sinh viên làm part-time, cộng tác viên và freelancer.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Nhận diện rủi ro của việc tiêu xài theo tháng thu nhập cao nhất.',
        'Áp dụng nguyên tắc "Lập ngân sách theo mức sàn" (tháng thu nhập thấp nhất).',
        'Biết cách dùng phần dư ở tháng cao điểm để xây "vùng đệm tháng thấp điểm".',
      ],
      paragraphs: [
        'Nếu bạn làm gia sư, chạy dự án freelance hay bán hàng hưởng hoa hồng, thu nhập có thể tháng này 7 triệu nhưng tháng thi cử chỉ còn 2,5 triệu. Sai lầm kinh điển là nâng mức sống lên 7 triệu vào tháng đắt khách, rồi rơi vào khủng hoảng khi tháng ít việc tới.',
        'Bí quyết của người có thu nhập biến động là lấy MỨC THU NHẬP SÀN (trung bình các tháng thấp) làm chuẩn chi tiêu cố định. Bất kỳ đồng tiền nào vượt trên mức sàn ở tháng bội thu đều được cất vào "Quỹ đệm thu nhập" để tự trả lương đều đặn cho chính mình vào những tháng mùa thi ít việc.',
      ],
      exampleTitle: 'Ví dụ thực tế: Cân bằng thu nhập gia sư mùa thi',
      exampleBody:
        'Kiên làm gia sư và thiết kế freelance: tháng thường kiếm 6.000.000 đ, nhưng tháng thi cuối kỳ chỉ kiếm 2.500.000 đ. Kiên giữ chi phí sống ở mức 3.500.000 đ/tháng; những tháng kiếm 6.000.000 đ, Kiên cất 1.500.000 đ vào Quỹ đệm nên đến tháng thi vẫn sống thoải mái không lo thiếu tiền.',
      vibeQuote: 'Tháng trúng lớn thì cất bớt sang tháng mưa dầm — ví lúc nào cũng bình yên!',
      interaction: {
        type: 'quiz',
        prompt:
          'Với người có thu nhập dao động từ 3 triệu đến 7 triệu đồng/tháng, nguyên tắc lập ngân sách nào an toàn nhất?',
        options: [
          {
            id: 'A',
            text: 'Lập mức chi tiêu cố định dựa trên tháng thấp nhất và tích lũy phần dư của các tháng cao điểm làm quỹ đệm.',
          },
          {
            id: 'B',
            text: 'Chi tiêu hết 7 triệu ở tháng thu nhập cao, còn tháng 3 triệu thì đi vay tạm.',
          },
          {
            id: 'C',
            text: 'Không lập ngân sách vì thu nhập không cố định nên không tính được.',
          },
        ],
        correctOptionId: 'A',
        explanation:
          'Thu nhập càng biến động thì càng cần ngân sách mức sàn và quỹ đệm. Cách này giúp cuộc sống của bạn luôn ổn định dù công việc lên xuống theo mùa.',
      },
    },
  },
  41: {
    lessonId: 'day-41',
    dayNumber: 41,
    stageId: 3,
    title: 'Nợ tốt và Nợ xấu: Ranh giới cần biết từ sớm',
    shortDescription: 'Phân biệt khoản vay giúp tăng giá trị tương lai và khoản vay chỉ làm bạn nghèo đi.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Phân biệt rõ đặc điểm của Nợ tốt và Nợ xấu.',
        'Nhận diện rủi ro khi biến cả "nợ tốt" thành gánh nặng do vay quá khả năng trả.',
        'Thực hành phân loại các tình huống vay phổ biến của người trẻ.',
      ],
      paragraphs: [
        'Không phải mọi khoản nợ đều giống nhau. Nợ tốt là khoản vay có lãi suất hợp lý, trong khả năng chi trả, dùng để đầu tư vào thứ tạo ra thu nhập hoặc nâng cao năng lực dài hạn (như vay học phí chính sách sinh viên lãi suất ưu đãi để hoàn thành đại học, hoặc công cụ phục vụ trực tiếp công việc có dòng tiền rõ ràng).',
        'Ngược lại, Nợ xấu là vay tiền (đặc biệt với lãi suất cao) để mua những thứ tiêu hao và mất giá ngay lập tức như điện thoại đời mới để khoe, du lịch vượt khả năng, quần áo thời trang hay ăn nhậu. Lưu ý quan trọng: ngay cả mục đích tốt nhưng vay lãi suất cắt cổ hoặc vượt quá khả năng trả vẫn trở thành gánh nặng nguy hiểm.',
      ],
      exampleTitle: 'Ví dụ thực tế: Hai khoản vay 15.000.000 đ khác nhau hoàn toàn',
      exampleBody:
        'Người A vay gói tín dụng sinh viên của Ngân hàng Chính sách Xã hội với lãi suất ưu đãi để đóng học phí năm cuối và ra trường đi làm lương 10 triệu/tháng. Người B vay công ty tài chính lãi suất 40%/năm để mua chiếc điện thoại mới nhất dù máy cũ vẫn dùng ổn.',
      vibeQuote: 'Đừng vay tiền của tương lai để trả cho niềm vui thoáng qua của hôm nay!',
      interaction: {
        type: 'classification',
        prompt:
          'Hãy phân loại 4 khoản vay dưới đây thành "Có tính chất Nợ tốt" hoặc "Nợ xấu cần tránh":',
        categoryALabel: 'Nợ tốt (hợp lý)',
        categoryBLabel: 'Nợ xấu (cần tránh)',
        items: [
          {
            id: 'debt-edu',
            label: 'Vay tín dụng sinh viên lãi suất ưu đãi để đóng học phí đại học',
            detail: 'Lãi suất thấp, thời gian ân hạn dài, nâng cao năng lực tạo thu nhập',
            correctCategory: 'need',
            explanation:
              'Vay học phí ưu đãi có lộ trình trả rõ ràng giúp đầu tư vào tương lai → Nợ tốt (hợp lý).',
          },
          {
            id: 'debt-tool',
            label: 'Trả góp 0% thực sự (0 phí ẩn) mua laptop học lập trình có kế hoạch trả gọn trong 6 tháng',
            detail: 'Phục vụ trực tiếp việc học & làm thêm, khoản trả mỗi tháng nằm gọn trong ngân sách',
            correctCategory: 'need',
            explanation:
              'Công cụ tạo giá trị, không chịu lãi/phí ẩn và nằm trong khả năng chi trả → Nợ tốt (hợp lý).',
          },
          {
            id: 'debt-trip',
            label: 'Vay tiêu dùng lãi 35%/năm để đi du lịch check-in cùng bạn bè',
            detail: 'Khoản tiêu dùng mất đi ngay sau chuyến đi nhưng nợ kéo dài cả năm',
            correctCategory: 'want',
            explanation:
              'Vay lãi cao cho nhu cầu giải trí vượt khả năng là gánh nặng tài chính → Nợ xấu (cần tránh).',
          },
          {
            id: 'debt-fashion',
            label: 'Quẹt thẻ tín dụng mua túi hiệu 12 triệu rồi chỉ trả tối thiểu mỗi tháng',
            detail: 'Chịu lãi thẻ tín dụng ~28–36%/năm cho món đồ tiêu dùng',
            correctCategory: 'want',
            explanation:
              'Gánh lãi suất thẻ tín dụng rất cao cho hàng tiêu dùng xa xỉ → Nợ xấu (cần tránh).',
          },
        ],
        summaryExplanation:
          'Trước khi ký bất kỳ khoản vay nào, hãy hỏi 2 câu: "Nó có giúp tương lai mình tốt hơn không?" và "Mình có chắc chắn trả đúng hạn mà không kiệt quệ không?"',
      },
    },
  },
  42: {
    lessonId: 'day-42',
    dayNumber: 42,
    stageId: 3,
    title: 'Thẻ tín dụng vận hành thế nào? Hiểu 45 ngày miễn lãi',
    shortDescription: 'Phân biệt thẻ ghi nợ (Debit) và thẻ tín dụng (Credit) để dùng đúng luật chơi.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Phân biệt bản chất tiền của mình (Debit) và tiền vay tạm từ ngân hàng (Credit).',
        'Hiểu chính xác 2 cột mốc sống còn: Ngày sao kê và Ngày đến hạn thanh toán.',
        'Biết cách tận dụng thời gian miễn lãi (lên đến 45–55 ngày) mà không tốn 1 đồng lãi.',
      ],
      paragraphs: [
        'Thẻ ghi nợ (Debit) trừ trực tiếp tiền thật đang có trong tài khoản của bạn. Thẻ tín dụng (Credit) là khoản TIỀN VAY NGẮN HẠN mà ngân hàng cho bạn mượn trước trong một hạn mức nhất định, sau đó tổng hợp thành hóa đơn gọi là Sao kê để bạn hoàn trả.',
        'Cụm từ "miễn lãi lên tới 45 ngày" không có nghĩa mọi giao dịch đều được miễn đủ 45 ngày! Một chu kỳ sao kê dài 30 ngày cộng thêm 15 ngày ân hạn: giao dịch đầu chu kỳ được miễn lãi gần 45 ngày, nhưng giao dịch sát ngày sao kê chỉ có khoảng 15–16 ngày để thanh toán. Điều kiện duy nhất để được miễn 100% lãi là bạn phải THANH TOÁN ĐỦ 100% dư nợ sao kê trước hoặc đúng ngày đến hạn.',
      ],
      exampleTitle: 'Ví dụ thực tế: Chu kỳ sao kê ngày 20 hằng tháng',
      exampleBody:
        'Thẻ tín dụng của Đạt có ngày sao kê là 20 hằng tháng và ngày đến hạn thanh toán là mùng 5 tháng sau (15 ngày sau sao kê). Nếu Đạt chi 2.000.000 đ vào ngày 21/10, khoản này chốt vào sao kê ngày 20/11 và hạn trả là 05/12 (miễn lãi 45 ngày). Nếu Đạt trả đủ 2.000.000 đ trước 05/12, tiền lãi bằng 0 đ.',
      vibeQuote: 'Hạn mức thẻ tín dụng là tiền đi mượn, không phải tiền thưởng của ngân hàng đâu nhé!',
      interaction: {
        type: 'quiz',
        prompt:
          'Điều kiện bắt buộc để giao dịch mua sắm bằng thẻ tín dụng được hưởng 0% lãi suất là gì?',
        options: [
          {
            id: 'A',
            text: 'Chỉ cần thanh toán số tiền tối thiểu (5%) đúng ngày đến hạn.',
          },
          {
            id: 'B',
            text: 'Thanh toán ĐẦY ĐỦ 100% tổng dư nợ sao kê đúng hoặc trước ngày đến hạn thanh toán.',
          },
          {
            id: 'C',
            text: 'Rút tiền mặt từ thẻ tín dụng tại cây ATM rồi trả sau 45 ngày.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Chỉ khi bạn thanh toán đủ 100% dư nợ sao kê đúng hạn thì giao dịch mua sắm mới được miễn lãi. Trả tối thiểu hay rút tiền mặt đều phát sinh lãi và phí cực cao ngay lập tức.',
      },
    },
  },
  43: {
    lessonId: 'day-43',
    dayNumber: 43,
    stageId: 3,
    title: 'Cái bẫy "Thanh toán tối thiểu 5%" trên sao kê thẻ',
    shortDescription: 'Giải mã vì sao chỉ đóng mức tối thiểu khiến nợ phình to mãi không dứt.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu ý nghĩa thực sự của con số "Thanh toán tối thiểu 5%" (chỉ để không bị phạt trễ hạn, KHÔNG miễn lãi).',
        'Thấy rõ cách lãi suất ~30%/năm tính ngược từ ngày giao dịch khi trả thiếu dù chỉ 1 đồng.',
        'Rèn nguyên tắc: Quẹt bao nhiêu, luôn có sẵn tiền thật để trả 100% sao kê.',
      ],
      paragraphs: [
        'Mỗi tháng nhận sao kê 10.000.000 đ, nhiều người thở phào khi thấy dòng "Số tiền thanh toán tối thiểu: 500.000 đ". Đóng 500.000 đ chỉ giúp bạn tránh bị phạt phí chậm thanh toán và chưa rơi vào nợ quá hạn, NHƯNG bạn lập tức mất toàn bộ đặc quyền miễn lãi 45 ngày.',
        'Toàn bộ dư nợ còn lại (và tại nhiều ngân hàng là toàn bộ giao dịch từ ngày quẹt thẻ) sẽ bị tính lãi suất thẻ tín dụng rất cao — thường từ 25% đến 36%/năm (khoảng 2%–3%/tháng), chưa kể lãi nhập gốc tháng sau. Nếu chỉ đóng 5% mỗi tháng, khoản nợ nhỏ có thể kéo dài hàng năm trời.',
      ],
      exampleTitle: 'Bài toán thực tế: Quên trả đủ sao kê 10.000.000 đ',
      exampleBody:
        'Giả sử dư nợ sao kê tháng này là 10.000.000 đ, bạn chỉ thanh toán tối thiểu 5% (500.000 đ), còn nợ 9.500.000 đ chịu mức lãi suất 30%/năm (2,5%/tháng). Riêng tiền lãi tháng đầu đã ngốn một khoản không nhỏ mà nợ gốc gần như chưa giảm bao nhiêu.',
      vibeQuote: 'Trả tối thiểu là cách nhanh nhất biến món đồ giảm giá thành món đồ đắt gấp đôi!',
      interaction: {
        type: 'calculation',
        prompt:
          'Với dư nợ chưa trả còn lại là 10.000.000 đ chịu lãi suất thẻ tín dụng 3%/tháng (36%/năm), riêng tiền lãi phát sinh trong 1 tháng đã là bao nhiêu?',
        formulaHint: 'Gợi ý phép tính: 10.000.000 đ × 3%',
        options: [
          { id: 'opt-100k', label: '100.000 đ', value: 100000 },
          { id: 'opt-200k', label: '200.000 đ', value: 200000 },
          { id: 'opt-300k', label: '300.000 đ', value: 300000 },
          { id: 'opt-500k', label: '500.000 đ', value: 500000 },
        ],
        correctValue: 300000,
        explanation:
          'Chính xác: 10.000.000 đ × 3% = 300.000 đ/tháng (tương đương 3.600.000 đ/năm nếu nợ không giảm). Vì vậy, hãy luôn thanh toán đủ 100% dư nợ sao kê mỗi kỳ!',
      },
    },
  },
  44: {
    lessonId: 'day-44',
    dayNumber: 44,
    stageId: 3,
    title: 'Rút tiền mặt từ thẻ tín dụng: Vì sao nên tránh tuyệt đối?',
    shortDescription: 'Nhận diện "combo đắt đỏ": phí rút 4% cộng lãi suất chạy ngay từng giây.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu sự khác biệt giữa quẹt thẻ mua hàng và rút tiền mặt bằng thẻ tín dụng.',
        'Tính được khoản phí rút tiền mặt và lãi suất phát sinh tức thì.',
        'Cảnh giác với các dịch vụ "đáo hạn / rút tiền mặt thẻ tín dụng chui" rủi ro pháp lý và lừa đảo.',
      ],
      paragraphs: [
        'Khác với mua hàng được miễn lãi tới 45 ngày, ngay khi bạn đút thẻ tín dụng vào cây ATM rút tiền mặt, hai khoản phí ập xuống cùng lúc: (1) Phí rút tiền mặt từ 3%–4% số tiền rút (tối thiểu 50.000–100.000 đ), và (2) Lãi suất ~30%/năm tính ngay từ giây phút rút tiền, KHÔNG có một ngày miễn lãi nào.',
        'Đồng thời, tuyệt đối không sử dụng các dịch vụ "rút tiền mặt giá rẻ / đáo hạn thẻ tín dụng" quảng cáo trên mạng. Đây là hành vi vi phạm điều khoản ngân hàng, dễ bị khóa thẻ vĩnh viễn và có nguy cơ bị đánh cắp thông tin thẻ (số thẻ, mã CVV).',
      ],
      exampleTitle: 'Bài toán thực tế: Rút 5.000.000 đ tiền mặt từ thẻ tín dụng',
      exampleBody:
        'Vì quên chuẩn bị quỹ dự phòng, một người rút 5.000.000 đ tiền mặt từ thẻ tín dụng với phí rút 4%. Ngay khoảnh khắc cầm tiền trên tay, họ đã bị tính phí rút chưa kể lãi suất chạy hằng ngày.',
      vibeQuote: 'Thẻ tín dụng sinh ra để thanh toán thông minh, KHÔNG phải máy rút tiền mặt!',
      interaction: {
        type: 'calculation',
        prompt:
          'Nếu rút 5.000.000 đ tiền mặt từ thẻ tín dụng với mức phí rút 4%, chỉ riêng PHÍ RÚT bị trừ ngay lập tức là bao nhiêu?',
        formulaHint: 'Gợi ý phép tính: 5.000.000 đ × 4%',
        options: [
          { id: 'opt-50k', label: '50.000 đ', value: 50000 },
          { id: 'opt-100k', label: '100.000 đ', value: 100000 },
          { id: 'opt-200k', label: '200.000 đ', value: 200000 },
          { id: 'opt-400k', label: '400.000 đ', value: 400000 },
        ],
        correctValue: 200000,
        explanation:
          'Chính xác: 5.000.000 đ × 4% = 200.000 đ phí rút ngay lập tức, cộng thêm lãi suất ~2,5%–3%/tháng tính từ ngày đầu tiên. Hãy xây quỹ dự phòng tiền mặt để không bao giờ phải rút tiền thẻ tín dụng!',
      },
    },
  },
  45: {
    lessonId: 'day-45',
    dayNumber: 45,
    stageId: 3,
    title: 'Trả góp 0% có thực sự 0 đồng chi phí?',
    shortDescription: 'Kiểm tra kỹ phí chuyển đổi, phí bảo hiểm khoản vay và giá chênh lệch trước khi ký.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Nhận diện 3 loại phí ẩn thường đi kèm quảng cáo "Trả góp 0%".',
        'Tính tổng số tiền thực trả so với giá mua thẳng bằng tiền mặt.',
        'Đánh giá xem khoản trả góp mỗi tháng có làm nghẹt dòng tiền không.',
      ],
      paragraphs: [
        'Bảng hiệu "Trả góp 0% lãi suất" xuất hiện khắp nơi từ cửa hàng điện thoại đến sàn thương mại điện tử. Đúng là lãi suất danh nghĩa có thể bằng 0%, nhưng nhiều chương trình lại thu "Phí chuyển đổi trả góp" (2%–8%), "Phí thu hộ hằng tháng", "Phí bảo hiểm khoản vay", hoặc không áp dụng giảm giá tiền mặt khiến giá thực tế cao hơn đáng kể.',
        'Ngoài ra, bẫy lớn nhất của trả góp là cảm giác "mỗi tháng có 600.000 đ thôi mà". Nếu bạn chồng 4 món trả góp cùng lúc, mỗi tháng 2.400.000 đ thu nhập tương lai của bạn đã bị khóa cứng trước cả khi bạn đi làm kiếm ra nó.',
      ],
      exampleTitle: 'Bài toán thực tế: So sánh mua thẳng và trả góp 0% có phí chuyển đổi',
      exampleBody:
        'Một chiếc điện thoại có giá mua thẳng là 10.000.000 đ. Nếu chọn trả góp 0% trong 12 tháng qua thẻ, bạn phải đóng thêm 6% phí chuyển đổi trả góp ngay kỳ đầu.',
      vibeQuote: 'Thấy chữ 0% nhớ đọc kỹ dòng chữ nhỏ xem phí chuyển đổi bao nhiêu nhé!',
      interaction: {
        type: 'calculation',
        prompt:
          'Mua món đồ giá 10.000.000 đ theo gói "Trả góp 0%" nhưng có phí chuyển đổi 6%. Tổng số tiền thực tế bạn phải trả là bao nhiêu?',
        formulaHint: 'Gợi ý phép tính: 10.000.000 đ + (10.000.000 đ × 6%)',
        options: [
          { id: 'opt-10000k', label: '10.000.000 đ', value: 10000000 },
          { id: 'opt-10300k', label: '10.300.000 đ', value: 10300000 },
          { id: 'opt-10600k', label: '10.600.000 đ', value: 10600000 },
          { id: 'opt-11200k', label: '11.200.000 đ', value: 11200000 },
        ],
        correctValue: 10600000,
        explanation:
          'Chính xác: Phí chuyển đổi 6% là 600.000 đ, nâng tổng thực trả lên 10.600.000 đ. Luôn cộng toàn bộ phí chuyển đổi, phí thu hộ và chênh lệch giá khuyến mãi trước khi quyết định trả góp!',
      },
    },
  },
  46: {
    lessonId: 'day-46',
    dayNumber: 46,
    stageId: 3,
    title: 'Bẫy "Mua trước – Trả sau" (BNPL / Ví trả sau)',
    shortDescription: 'Cảnh giác với nút thanh toán 1 chạm khiến bạn chi vượt khả năng chi trả.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu bản chất Ví trả sau / Mua trước trả sau (BNPL) vẫn là một khoản vay tín dụng.',
        'Nhận diện rủi ro phí chậm trả, phí dịch vụ và ảnh hưởng lịch sử tín dụng CIC.',
        'Giữ kỷ luật chỉ tiêu bằng tiền thật đang có trong ví.',
      ],
      paragraphs: [
        'Các dịch vụ "Ví trả sau", "SPayLater" hay "Mua trước trả sau" (Buy Now Pay Later) cho phép bạn chốt đơn 300.000 đ – 2.000.000 đ ngay cả khi tài khoản ngân hàng còn 0 đồng. Sự tiện lợi 1 chạm này làm mất đi "cảm giác đau khi trả tiền", khiến nhiều sinh viên chốt hàng chục đơn nhỏ rồi giật mình vào ngày chốt hóa đơn.',
        'Đừng quên: Ví trả sau thực chất là khoản vay hợp tác với ngân hàng hoặc công ty tài chính. Nếu trễ hạn thanh toán, bạn không chỉ chịu phí phạt trễ hạn cao mà còn có thể bị ghi nhận nợ quá hạn trên hệ thống thông tin tín dụng quốc gia (CIC), ảnh hưởng hồ sơ vay mua nhà/xe nhiều năm sau.',
      ],
      exampleTitle: 'Ví dụ thực tế: 7 đơn hàng nhỏ trên Ví trả sau',
      exampleBody:
        'Trong một tháng, Hà dùng Ví trả sau đặt 7 đơn nhỏ (mỗi đơn 150.000–350.000 đ) vì thấy không bị trừ tiền ngay. Đến ngày mùng 10 tháng sau, hóa đơn gộp gửi về 1.950.000 đ đúng lúc vừa đóng tiền trọ khiến Hà phải xoay xở cực kỳ vất vả.',
      vibeQuote: 'Mua trước trả sau nghe êm tai lắm, tới ngày trả mới thấy tim đập nhanh!',
      interaction: {
        type: 'quiz',
        prompt: 'Nhận định nào ĐÚNG về các dịch vụ "Ví trả sau / Mua trước trả sau (BNPL)"?',
        options: [
          {
            id: 'A',
            text: 'Đó là tiền thưởng miễn phí của ứng dụng nên quên trả vài tuần cũng không sao.',
          },
          {
            id: 'B',
            text: 'Thực chất là một khoản vay tiêu dùng: trả trễ sẽ bị phạt phí cao và có thể ảnh hưởng lịch sử tín dụng CIC.',
          },
          {
            id: 'C',
            text: 'Nên dùng Ví trả sau cho mọi đơn ăn uống hằng ngày kể cả khi không có tiền trong tài khoản.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Ví trả sau là một dạng tín dụng tiêu dùng. Nếu có sử dụng, bạn cần ghi chép ngay khoản chi đó vào MoneyCare tại ngày mua và luôn giữ sẵn tiền mặt tương ứng để trả đủ đúng hạn.',
      },
    },
  },
  47: {
    lessonId: 'day-47',
    dayNumber: 47,
    stageId: 3,
    title: 'Nhận diện và tránh xa tín dụng đen, app vay nóng',
    shortDescription: 'Bảo vệ bản thân trước cạm bẫy lãi cắt cổ, cắt phí trước và đòi nợ khủng bố.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Nhận diện 4 dấu hiệu đặc trưng của app vay nóng / tín dụng đen trái phép.',
        'Hiểu cách tính lãi suất thực tế kinh khủng của hình thức vay "cắt phí trước, trả trong 7 ngày".',
        'Biết các kênh hỗ trợ an toàn thay thế khi thực sự kẹt tiền.',
      ],
      paragraphs: [
        'Nhiều app vay tiền không phép quảng cáo "Chỉ cần CCCD, giải ngân 5 phút, không thẩm định". Đằng sau đó là cái bẫy cực kỳ nguy hiểm: vay 2.000.000 đ nhưng thực nhận chỉ 1.400.000 đ (bị cắt trước 600.000 đ gọi là phí dịch vụ), sau 7 ngày phải trả đủ 2.000.000 đ — quy đổi ra lãi suất tương đương hàng trăm phần trăm mỗi năm!',
        'Nguy hiểm hơn, các app này yêu cầu cấp quyền truy cập danh bạ và thư viện ảnh để đe dọa, bôi nhọ người thân nếu bạn chậm trả dù chỉ 1 ngày. Tuyệt đối KHÔNG tải app vay ngoài danh sách ngân hàng/tổ chức tín dụng được Ngân hàng Nhà nước cấp phép.',
      ],
      exampleTitle: 'Ví dụ thực tế: Cái bẫy "vay app 2 triệu trả sau 7 ngày"',
      exampleBody:
        'Một sinh viên cần gấp 1.400.000 đ nên bấm vay 2.000.000 đ trên một app quảng cáo trên mạng xã hội. Sau 7 ngày chưa xoay kịp tiền, phí phạt cộng dồn mỗi ngày khiến số nợ phình lên 3.500.000 đ, buộc bạn phải vay app thứ hai để đắp vào — rơi vào vòng xoáy nợ nần.',
      vibeQuote: 'Vay nóng 5 phút duyệt nhưng khổ 5 năm — tuyệt đối tránh xa app tín dụng đen!',
      interaction: {
        type: 'classification',
        prompt:
          'Hãy phân loại 4 dấu hiệu dưới đây thành "Kênh tài chính minh bạch" hoặc "Cảnh báo tín dụng đen / app vay nóng":',
        categoryALabel: 'Minh bạch, an toàn',
        categoryBLabel: 'Cảnh báo vay nóng',
        items: [
          {
            id: 'loan-gov',
            label: 'Chương trình tín dụng sinh viên của Ngân hàng Chính sách Xã hội',
            detail: 'Hợp đồng rõ ràng, lãi suất ưu đãi theo quy định Nhà nước',
            correctCategory: 'need',
            explanation:
              'Kênh hỗ trợ giáo dục chính thống, minh bạch và lãi suất thấp → Minh bạch, an toàn.',
          },
          {
            id: 'loan-bank',
            label: 'Khoản vay công khai đầy đủ lãi suất %/năm, tổng tiền trả và không đòi quyền truy cập danh bạ',
            detail: 'Thuộc ngân hàng thương mại được Ngân hàng Nhà nước cấp phép',
            correctCategory: 'need',
            explanation:
              'Tổ chức tín dụng hợp pháp luôn minh bạch hợp đồng và tôn trọng quyền riêng tư → Minh bạch, an toàn.',
          },
          {
            id: 'loan-cut',
            label: 'Vay 3 triệu nhưng chỉ chuyển 2,1 triệu, yêu cầu trả đủ 3 triệu sau 7 ngày',
            detail: 'Cắt trước 30% phí dịch vụ chỉ trong 1 tuần',
            correctCategory: 'want',
            explanation:
              'Cắt phí trước kỳ hạn siêu ngắn là dấu hiệu kinh điển của tín dụng đen → Cảnh báo vay nóng.',
          },
          {
            id: 'loan-contact',
            label: 'App không rõ công ty đòi quyền truy cập toàn bộ danh bạ và ảnh cá nhân mới cho duyệt',
            detail: 'Không có giấy phép hoạt động tín dụng hợp pháp',
            correctCategory: 'want',
            explanation:
              'Thu thập danh bạ/ảnh cá nhân để gây áp lực đòi nợ là hành vi bất hợp pháp → Cảnh báo vay nóng.',
          },
        ],
        summaryExplanation:
          'Khi gặp khó khăn tài chính, hãy trao đổi sớm với gia đình, phòng công tác sinh viên hoặc tìm kênh hỗ trợ chính thống — tuyệt đối không chạm vào app vay nóng!',
      },
    },
  },
  48: {
    lessonId: 'day-48',
    dayNumber: 48,
    stageId: 3,
    title: 'Điểm tín dụng CIC: Tấm hộ chiếu tài chính của bạn',
    shortDescription: 'Hiểu CIC là gì và cách giữ lịch sử tín dụng sạch ngay từ thời sinh viên.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu vai trò của Trung tâm Thông tin Tín dụng Quốc gia Việt Nam (CIC).',
        'Biết 5 nhóm nợ cơ bản (từ Nhóm 1 đủ tiêu chuẩn đến Nhóm 5 có khả năng mất vốn).',
        'Nắm các nguyên tắc giữ hồ sơ CIC đẹp để dễ dàng vay mua nhà, mua xe trong tương lai.',
      ],
      paragraphs: [
        'CIC (Credit Information Center) là cơ quan trực thuộc Ngân hàng Nhà nước lưu giữ lịch sử vay và trả nợ của công dân tại tất cả các ngân hàng và công ty tài chính hợp pháp. Khi bạn nộp hồ sơ vay mua nhà, mua xe hay mở thẻ tín dụng sau này, ngân hàng sẽ kiểm tra lịch sử CIC của bạn đầu tiên.',
        'Nhiều bạn trẻ vô tình dính nợ xấu Nhóm 3–5 chỉ vì một khoản trả góp điện thoại hay ví trả sau vài trăm nghìn bị quên đóng quá 90 ngày. Một vết nợ xấu trên CIC có thể lưu vết tới 5 năm sau khi trả hết nợ, đóng sập cánh cửa vay vốn ưu đãi khi bạn thực sự cần lập nghiệp.',
      ],
      exampleTitle: 'Ví dụ thực tế: Món nợ 400.000 đ làm hỏng hồ sơ vay mua nhà',
      exampleBody:
        'Anh Quân từng mua trả góp một món đồ nhỏ thời sinh viên và quên đóng kỳ cuối 400.000 đ khi đổi số điện thoại. Ba năm sau khi thu nhập đã ổn định 25 triệu/tháng và muốn vay ngân hàng mua căn hộ đầu tiên, hồ sơ của anh bị từ chối vì lịch sử nợ xấu CIC chưa được tất toán.',
      vibeQuote: 'Giữ điểm CIC sạch như giữ uy tín cá nhân — tương lai bạn sẽ cảm ơn chính mình!',
      interaction: {
        type: 'quiz',
        prompt: 'Hành động nào giúp bạn bảo vệ lịch sử tín dụng CIC tốt nhất?',
        options: [
          {
            id: 'A',
            text: 'Luôn thanh toán đúng hạn mọi khoản thẻ tín dụng, trả góp và ví trả sau; kiểm tra tất toán đầy đủ khi kết thúc hợp đồng.',
          },
          {
            id: 'B',
            text: 'Bỏ qua các khoản nợ nhỏ dưới 500.000 đ vì ngân hàng sẽ không ghi nhận lên CIC.',
          },
          {
            id: 'C',
            text: 'Đổi số điện thoại khi chuyển nhà mà không cập nhật cho ngân hàng nơi đang trả góp.',
          },
        ],
        correctOptionId: 'A',
        explanation:
          'Bất kỳ khoản nợ quá hạn nào tại tổ chức tín dụng hợp pháp — dù chỉ vài trăm nghìn — đều có thể bị ghi nhận nợ xấu trên CIC. Thanh toán đúng hạn và xác nhận tất toán rõ ràng là nguyên tắc vàng.',
      },
    },
  },
  49: {
    lessonId: 'day-49',
    dayNumber: 49,
    stageId: 3,
    title: 'Chiến lược trả nợ 1: Quả cầu tuyết (Debt Snowball)',
    shortDescription: 'Tập trung dứt điểm khoản nợ nhỏ nhất trước để tạo đà tâm lý mạnh mẽ.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu cách vận hành phương pháp Quả cầu tuyết (Debt Snowball).',
        'Biết khi nào phương pháp này phù hợp hơn với tâm lý người đang có nhiều khoản nợ nhỏ.',
        'Thực hành sắp xếp thứ tự ưu tiên trả nợ theo Snowball.',
      ],
      paragraphs: [
        'Khi đang mang cùng lúc 3–4 khoản nợ (nợ bạn, nợ ví trả sau, nợ trả góp, nợ thẻ), cảm giác ngợp khiến nhiều người không biết bắt đầu từ đâu. Phương pháp Quả cầu tuyết (Debt Snowball) xếp các khoản nợ từ NHỎ NHẤT đến LỚN NHẤT theo số dư gốc.',
        'Cách làm: bạn vẫn đóng đủ mức tối thiểu bắt buộc cho tất cả khoản nợ để không bị phạt trễ hạn, đồng thời dồn toàn bộ tiền dư vào khoản nợ NHỎ NHẤT. Khi dứt điểm xong khoản nhỏ nhất, bạn dồn tiếp toàn bộ số tiền đó sang khoản nhỏ thứ hai — giống quả cầu tuyết lăn càng lâu càng lớn, giúp bạn sớm thấy chiến thắng và có động lực đi tới cùng.',
      ],
      exampleTitle: 'Ví dụ thực tế: Dứt điểm 3 khoản nợ nhỏ trong 5 tháng',
      exampleBody:
        'Tùng đang nợ 3 khoản: (1) Ví trả sau 800.000 đ, (2) Bạn thân 2.000.000 đ, (3) Trả góp laptop 6.000.000 đ. Theo Snowball, Tùng dồn tiền trả sạch 800.000 đ ngay tháng đầu tiên. Cảm giác gạch bỏ được 1 dòng nợ ngay tháng đầu khiến Tùng cực kỳ hào hứng tiếp tục trả sạch 2 khoản còn lại.',
      vibeQuote: 'Thắng sớm một trận nhỏ giúp bạn có khí thế dẹp sạch cả danh sách nợ!',
      interaction: {
        type: 'quiz',
        prompt:
          'Theo phương pháp Quả cầu tuyết (Debt Snowball), sau khi đảm bảo đóng đủ khoản tối thiểu cho tất cả các khoản nợ, bạn nên dồn tiền dư vào khoản nào trước?',
        options: [
          {
            id: 'A',
            text: 'Khoản nợ có số tiền gốc LỚN NHẤT.',
          },
          {
            id: 'B',
            text: 'Khoản nợ có số tiền gốc NHỎ NHẤT để nhanh chóng xóa sổ từng khoản và tạo động lực.',
          },
          {
            id: 'C',
            text: 'Chia đều tiền dư thành nhiều phần tí hon cho tất cả các khoản.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Debt Snowball ưu tiên khoản nợ có số dư nhỏ nhất trước để sớm đạt chiến thắng tâm lý, sau đó cộng dồn dòng tiền sang các khoản tiếp theo.',
      },
    },
  },
  50: {
    lessonId: 'day-50',
    dayNumber: 50,
    stageId: 3,
    title: 'Chiến lược trả nợ 2: Tuyết lở (Debt Avalanche)',
    shortDescription: 'Ưu tiên diệt khoản nợ lãi suất cao nhất để tiết kiệm tối đa tiền lãi.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu cách vận hành phương pháp Tuyết lở (Debt Avalanche).',
        'So sánh ưu/nhược điểm giữa Tuyết lở (tối ưu toán học) và Quả cầu tuyết (tối ưu tâm lý).',
        'Chọn đúng phương pháp phù hợp với cơ cấu nợ của bản thân.',
      ],
      paragraphs: [
        'Khác với Snowball xếp theo quy mô nợ, phương pháp Tuyết lở (Debt Avalanche) xếp các khoản nợ từ LÃI SUẤT CAO NHẤT xuống THẤP NHẤT. Bạn vẫn trả đủ mức tối thiểu cho mọi khoản nợ, nhưng dồn toàn bộ tiền dư đánh thẳng vào khoản nợ có lãi suất cao nhất (ví dụ thẻ tín dụng 32%/năm).',
        'Về mặt toán học, Tuyết lở luôn là cách trả nợ nhanh nhất và tốn ít tiền lãi nhất. Nếu bạn có một khoản nợ lãi suất cực cao (trên 20%/năm) song song với một khoản nợ 0% hoặc lãi thấp, hãy ưu tiên Tuyết lở để chặn ngay "vết thương chảy máu" tiền lãi.',
      ],
      exampleTitle: 'Ví dụ thực tế: Chọn giữa nợ thẻ 30%/năm và nợ gia đình 0%',
      exampleBody:
        'Huyền có 2 khoản nợ: nợ thẻ tín dụng 5.000.000 đ (lãi 30%/năm) và nợ anh trai 2.000.000 đ (không tính lãi, anh không giục). Áp dụng Tuyết lở, Huyền xin phép anh trai để dồn tiền trả sạch 5.000.000 đ thẻ tín dụng trước để chặn lãi 30%/năm, rồi mới hoàn trả anh trai ngay sau đó.',
      vibeQuote: 'Lãi suất cao như ngọn lửa — dập đám cháy lớn nhất trước sẽ đỡ tốn tiền nhất!',
      interaction: {
        type: 'quiz',
        prompt:
          'Bạn đang có 3 khoản nợ: Nợ thẻ tín dụng 4 triệu (lãi 32%/năm), Vay học phí 10 triệu (lãi 6,6%/năm), Nợ bạn 1,5 triệu (lãi 0%). Theo phương pháp Tuyết lở (Debt Avalanche), khoản nào cần dồn tiền dư trả trước?',
        options: [
          {
            id: 'A',
            text: 'Nợ thẻ tín dụng 4 triệu (lãi suất cao nhất 32%/năm).',
          },
          {
            id: 'B',
            text: 'Vay học phí 10 triệu (số tiền lớn nhất).',
          },
          {
            id: 'C',
            text: 'Nợ bạn 1,5 triệu (số tiền nhỏ nhất).',
          },
        ],
        correctOptionId: 'A',
        explanation:
          'Debt Avalanche tập trung vào khoản có lãi suất cao nhất (32%/năm) để giảm tối đa tổng tiền lãi phải trả theo thời gian.',
      },
    },
  },
  51: {
    lessonId: 'day-51',
    dayNumber: 51,
    stageId: 3,
    title: 'Tỷ lệ nợ trên thu nhập (DTI): Giới hạn đỏ cần nhớ',
    shortDescription: 'Đo lường sức khỏe nợ của bạn để không bao giờ rơi vào cảnh "làm chỉ đủ trả nợ".',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu công thức tính Tỷ lệ trả nợ trên thu nhập (DTI = Tổng tiền trả nợ tháng ÷ Thu nhập tháng).',
        'Nắm rõ ngưỡng an toàn (<20% cho nợ tiêu dùng, <35% tổng nợ) và ngưỡng nguy hiểm (>40%).',
        'Biết cách tự kiểm tra DTI trước khi nhận thêm bất kỳ khoản trả góp nào.',
      ],
      paragraphs: [
        'Tỷ lệ DTI (Debt-to-Income) cho biết mỗi tháng bạn phải trích bao nhiêu phần trăm thu nhập để trả các khoản nợ gốc và lãi (trả góp điện thoại, thẻ tín dụng, vay học phí...). Đây là chỉ số mà chính các ngân hàng dùng để đánh giá độ an toàn tài chính của bạn.',
        'Với sinh viên và người mới đi làm, tổng nghĩa vụ trả nợ tiêu dùng nên giữ dưới 15%–20% thu nhập (và lý tưởng nhất là 0%). Nếu DTI vượt quá 35%–40%, chỉ cần thu nhập giảm nhẹ hoặc phát sinh ốm đau là bạn sẽ mất khả năng thanh toán ngay lập tức.',
      ],
      exampleTitle: 'Bài toán thực tế: Kiểm tra DTI với thu nhập 10.000.000 đ',
      exampleBody:
        'Nam có thu nhập thực nhận 10.000.000 đ/tháng. Hiện tại mỗi tháng Nam đang phải trả góp laptop 1.200.000 đ và trả góp xe máy 1.800.000 đ (tổng nghĩa vụ trả nợ là 3.000.000 đ/tháng).',
      vibeQuote: 'Biết rõ tỷ lệ DTI giúp bạn biết khi nào phải dừng ký thêm trả góp!',
      interaction: {
        type: 'calculation',
        prompt:
          'Với thu nhập thực nhận 10.000.000 đ/tháng và tổng tiền trả nợ hằng tháng là 3.000.000 đ, tỷ lệ DTI của Nam là bao nhiêu phần trăm (%)?',
        formulaHint: 'Gợi ý phép tính: (3.000.000 ÷ 10.000.000) × 100',
        options: [
          { id: 'opt-15', label: '15%', value: 15 },
          { id: 'opt-20', label: '20%', value: 20 },
          { id: 'opt-30', label: '30%', value: 30 },
          { id: 'opt-40', label: '40%', value: 40 },
        ],
        correctValue: 30,
        explanation:
          'Chính xác: (3.000.000 ÷ 10.000.000) × 100 = 30%. Mức 30% đã khá sát ngưỡng cảnh báo đối với nợ tiêu dùng — Nam tuyệt đối không nên đăng ký thêm khoản trả góp nào cho tới khi trả xong ít nhất một khoản hiện tại.',
      },
    },
  },
  52: {
    lessonId: 'day-52',
    dayNumber: 52,
    stageId: 3,
    title: 'Cho bạn bè vay tiền: Giữ cả tình bạn lẫn túi tiền',
    shortDescription: 'Quy tắc ứng xử văn minh khi có người hỏi mượn tiền mà không làm sứt mẻ quan hệ.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu rủi ro tài chính và cảm xúc khi cho vay theo sự cả nể.',
        'Áp dụng 3 nguyên tắc vàng: Chỉ cho vay số tiền sẵn sàng chấp nhận chậm trả, thỏa thuận rõ hạn trả, không bao giờ đi vay hộ.',
        'Biết cách từ chối khéo léo khi bản thân đang cần giữ ngân sách.',
      ],
      paragraphs: [
        'Nhiều sinh viên rơi vào cảnh cuối tháng ăn mì gói không phải vì tiêu hoang, mà vì cả nể cho bạn vay hết tiền dự phòng rồi ngại không dám đòi. Tệ hơn nữa là những trường hợp đứng tên mua trả góp hộ hoặc cho mượn CCCD vay tiền, để rồi phải gánh nợ và dính nợ xấu CIC thay người khác.',
        'Ba nguyên tắc vàng giúp bạn luôn an toàn: (1) Tuyệt đối KHÔNG đứng tên vay hộ hay mua trả góp hộ bất kỳ ai; (2) Chỉ cho vay trong phạm vi số tiền nếu bị trả chậm vài tháng cũng không ảnh hưởng tiền trọ, tiền ăn của bạn; (3) Nếu cho vay, luôn nhắn tin xác nhận số tiền và ngày hẹn trả rõ ràng.',
      ],
      exampleTitle: 'Ví dụ thực tế: Từ chối đứng tên trả góp hộ một cách lịch sự',
      exampleBody:
        'Một người bạn quen ở câu lạc bộ nhờ Sơn đứng tên CCCD mua trả góp chiếc điện thoại 12 triệu vì bạn đó chưa đủ điều kiện duyệt hồ sơ. Sơn từ chối thẳng thắn nhưng lịch sự: "Mình có nguyên tắc không đứng tên khoản vay hay trả góp hộ để giữ lịch sử tín dụng cá nhân, mong bạn thông cảm nhé!"',
      vibeQuote: 'Giúp bạn trong khả năng, nhưng tuyệt đối không đứng tên vay hộ nhé!',
      interaction: {
        type: 'quiz',
        prompt:
          'Một người quen nhờ bạn đứng tên mua trả góp một chiếc điện thoại 10 triệu và hứa mỗi tháng sẽ chuyển tiền cho bạn đóng. Bạn nên làm gì?',
        options: [
          {
            id: 'A',
            text: 'Đồng ý giúp vì ngại từ chối sẽ mất lòng.',
          },
          {
            id: 'B',
            text: 'Từ chối lịch sự và dứt khoát vì mọi trách nhiệm pháp lý và lịch sử nợ xấu CIC sẽ đứng trên tên bạn.',
          },
          {
            id: 'C',
            text: 'Đưa ảnh CCCD của mình cho họ tự đi làm hồ sơ.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Khi đứng tên hợp đồng, pháp luật và ngân hàng chỉ truy cứu nghĩa vụ trả nợ với chính bạn. Từ chối ngay từ đầu là cách bảo vệ tương lai tài chính và tránh tan vỡ mối quan hệ.',
      },
    },
  },
  53: {
    lessonId: 'day-53',
    dayNumber: 53,
    stageId: 3,
    title: 'Vay học phí và học bổng: Tối ưu nguồn lực sinh viên',
    shortDescription: 'Tận dụng hỗ trợ chính thống để đầu tư cho việc học mà không gánh áp lực nợ nặng.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Nắm các nguồn tài trợ học tập ít rủi ro: học bổng khuyến khích, học bổng doanh nghiệp, tín dụng sinh viên Nhà nước.',
        'Lập kế hoạch trích góp học phí theo từng tháng thay vì dồn một cục vào đầu học kỳ.',
        'Tính toán kế hoạch hoàn trả khoản vay học tập sau tốt nghiệp.',
      ],
      paragraphs: [
        'Học phí là khoản chi định kỳ lớn nhất của sinh viên. Nếu đợi sát ngày hết hạn đóng học phí mới xoay tiền, nhiều bạn dễ bị cuốn vào việc vay nóng hoặc bỏ bê việc học để đi làm thêm quá sức (ảnh hưởng kết quả học và kéo dài thời gian ra trường).',
        'Hãy kết hợp 3 giải pháp chủ động: (1) Tạo quỹ Sinking Fund trích một phần thu nhập làm thêm mỗi tháng cho học phí kỳ tới; (2) Theo dõi sát thông báo học bổng của khoa, trường và doanh nghiệp; (3) Nếu thuộc diện cần hỗ trợ vốn, tìm hiểu gói tín dụng học sinh – sinh viên của Ngân hàng Chính sách Xã hội với lãi suất ưu đãi và thời gian trả sau khi ra trường.',
      ],
      exampleTitle: 'Ví dụ thực tế: Chuẩn bị học phí 8.000.000 đ trong 5 tháng',
      exampleBody:
        'Mỗi học kỳ 5 tháng, học phí của Trâm là 8.000.000 đ. Gia đình hỗ trợ 5.000.000 đ, Trâm tự lo 3.000.000 đ từ tiền trợ giảng. Thay vì chờ tháng thứ 5, Trâm cất đều 600.000 đ/tháng vào ngăn "Học phí" nên tới kỳ đóng cực kỳ nhẹ nhàng.',
      vibeQuote: 'Học phí biết trước ngày đóng — cứ chia nhỏ ra từng tháng là hết sợ!',
      interaction: {
        type: 'calculation',
        prompt:
          'Trâm cần tự chuẩn bị 3.000.000 đ tiền học phí trong 5 tháng của học kỳ. Mỗi tháng Trâm cần trích đều bao nhiêu tiền?',
        formulaHint: 'Gợi ý phép tính: 3.000.000 đ ÷ 5 tháng',
        options: [
          { id: 'opt-400k', label: '400.000 đ/tháng', value: 400000 },
          { id: 'opt-500k', label: '500.000 đ/tháng', value: 500000 },
          { id: 'opt-600k', label: '600.000 đ/tháng', value: 600000 },
          { id: 'opt-750k', label: '750.000 đ/tháng', value: 750000 },
        ],
        correctValue: 600000,
        explanation:
          'Chính xác: 3.000.000 đ ÷ 5 tháng = 600.000 đ/tháng. Chuẩn bị đều đặn giúp bạn vừa đóng học phí đúng hạn vừa giữ được điểm số tốt để săn thêm học bổng.',
      },
    },
  },
  54: {
    lessonId: 'day-54',
    dayNumber: 54,
    stageId: 3,
    title: 'Dùng thẻ tín dụng thông minh: Tận dụng hoàn tiền không bị dẫn dụ',
    shortDescription: 'Biến thẻ tín dụng thành công cụ sinh lợi nhẹ thay vì cái bẫy kích thích tiêu xài.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu cách ưu đãi hoàn tiền (cashback) hoạt động và giới hạn trần hoàn tiền hằng tháng.',
        'Đặt quy tắc vàng: chỉ quẹt thẻ cho các khoản VỐN DĨ PHẢI CHI (hóa đơn, siêu thị, di chuyển).',
        'Kiểm tra phí thường niên so với tổng lợi ích hoàn tiền thực nhận.',
      ],
      paragraphs: [
        'Khi bạn đã có kỷ luật ngân sách vững vàng và luôn thanh toán đủ 100% sao kê, thẻ tín dụng có thể mang lại lợi ích thật như hoàn tiền 2%–5% cho siêu thị, hóa đơn điện nước hoặc đặt vé xe. Nhưng ngân hàng tặng hoàn tiền vì họ biết phần đông người dùng sẽ tiêu nhiều hơn 15%–20% khi dùng thẻ!',
        'Nguyên tắc để bạn thắng cuộc chơi này rất rõ ràng: (1) Chỉ dùng thẻ tín dụng cho các khoản đã có trong ngân sách và ghi ngay giao dịch vào MoneyCare; (2) Tính xem số tiền hoàn mỗi năm có vượt xa Phí thường niên không; (3) Tuyệt đối không mua thêm món không cần chỉ để đạt mốc doanh số nhận quà hay miễn phí thường niên.',
      ],
      exampleTitle: 'Bài toán thực tế: Hoàn tiền 5% với phí thường niên 600.000 đ',
      exampleBody:
        'Chiếc thẻ hoàn 5% cho chi tiêu siêu thị, nhưng thu phí thường niên 600.000 đ/năm. Nếu cả năm bạn chỉ chi tiêu siêu thị qua thẻ hết 8.000.000 đ, số tiền hoàn nhận được là 400.000 đ — vẫn thấp hơn phí thường niên 200.000 đ!',
      vibeQuote: 'Được hoàn 50k mà tiêu lố thêm 500k thì phần thắng vẫn thuộc về ngân hàng!',
      interaction: {
        type: 'calculation',
        prompt:
          'Một chiếc thẻ tín dụng hoàn tiền 5% cho chi tiêu siêu thị nhưng có phí thường niên 600.000 đ/năm. Nếu một năm bạn chi đúng 8.000.000 đ tiền siêu thị qua thẻ, bạn nhận được bao nhiêu tiền hoàn (chưa trừ phí thường niên)?',
        formulaHint: 'Gợi ý phép tính: 8.000.000 đ × 5%',
        options: [
          { id: 'opt-200k', label: '200.000 đ', value: 200000 },
          { id: 'opt-400k', label: '400.000 đ', value: 400000 },
          { id: 'opt-600k', label: '600.000 đ', value: 600000 },
          { id: 'opt-800k', label: '800.000 đ', value: 800000 },
        ],
        correctValue: 400000,
        explanation:
          'Chính xác: 8.000.000 đ × 5% = 400.000 đ — ít hơn phí thường niên 600.000 đ! Luôn tính bài toán Lợi ích ròng = Tiền hoàn − Phí thường niên trước khi mở thẻ.',
      },
    },
  },
  55: {
    lessonId: 'day-55',
    dayNumber: 55,
    stageId: 3,
    title: 'An toàn tài khoản ngân hàng & Phòng chống lừa đảo trực tuyến',
    shortDescription: 'Giữ chặt thành quả tiết kiệm trước các kịch bản lừa đảo OTP, link giả và việc nhẹ lương cao.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Nhận diện 4 kịch bản lừa đảo tài chính nhắm vào sinh viên hiện nay.',
        'Thực hành nguyên tắc bất di bất dịch: KHÔNG chia sẻ mã OTP, mật khẩu, CVV và KHÔNG bấm link lạ.',
        'Thiết lập giới hạn hạn mức chuyển khoản ngày và xác thực sinh trắc học.',
      ],
      paragraphs: [
        'Tiết kiệm cả năm trời nhưng chỉ một phút mất cảnh giác trước kịch bản lừa đảo có thể khiến tài khoản bốc hơi sạch. Các thủ đoạn phổ biến nhất với người trẻ gồm: tuyển cộng tác viên "việc nhẹ lương cao, nạp tiền làm nhiệm vụ", giả danh shipper/công an/nhân viên ngân hàng gửi link cập nhật sinh trắc học, hoặc giả tài khoản bạn bè nhắn tin mượn tiền gấp.',
        'Hãy xây "tường lửa cá nhân": (1) Tuyệt đối không đọc mã OTP, mã PIN hay mã CVV sau thẻ cho bất kỳ ai kể cả người tự xưng nhân viên ngân hàng; (2) Khi bạn bè nhắn tin mượn tiền qua mạng xã hội, LUÔN gọi điện thoại trực tiếp kiểm chứng giọng nói; (3) Không bao giờ nạp tiền vào bất kỳ công việc part-time nào yêu cầu "ứng tiền đặt cọc để nhận hoa hồng".',
      ],
      exampleTitle: 'Ví dụ thực tế: Tin nhắn mượn 2 triệu từ tài khoản Facebook bị hack',
      exampleBody:
        'Buổi trưa, Vy nhận tin nhắn từ Facebook của người bạn thân hỏi mượn gấp 2.000.000 đ chuyển vào một số tài khoản tên người lạ. Nhớ quy tắc xác minh, Vy gọi thẳng vào số di động của bạn và phát hiện Facebook bạn vừa bị chiếm quyền 15 phút trước.',
      vibeQuote: 'Tiết kiệm đã khó, giữ tiền khỏi kẻ gian còn quan trọng gấp đôi — tuyệt đối giữ kín OTP!',
      interaction: {
        type: 'classification',
        prompt:
          'Hãy phân loại 4 tình huống dưới đây thành "Thao tác an toàn" hoặc "Dấu hiệu lừa đảo cần chặn ngay":',
        categoryALabel: 'Thao tác an toàn',
        categoryBLabel: 'Dấu hiệu lừa đảo',
        items: [
          {
            id: 'sec-call',
            label: 'Gọi điện thoại trực tiếp xác nhận khi bạn bè nhắn tin mượn tiền qua mạng xã hội',
            detail: 'Kiểm tra đúng chủ tài khoản trước khi chuyển tiền',
            correctCategory: 'need',
            explanation:
              'Xác minh qua kênh độc lập chặn đứng chiêu lừa hack tài khoản mượn tiền → Thao tác an toàn.',
          },
          {
            id: 'sec-bio',
            label: 'Cập nhật sinh trắc học trực tiếp trên ứng dụng chính thức của ngân hàng',
            detail: 'Tải app từ App Store / Google Play chính chủ, không qua đường link lạ',
            correctCategory: 'need',
            explanation:
              'Chỉ thực hiện thao tác bảo mật ngay trong app chính thức của ngân hàng → Thao tác an toàn.',
          },
          {
            id: 'sec-task',
            label: 'Công việc online yêu cầu chuyển 500k làm nhiệm vụ đặt đơn để nhận lại 600k',
            detail: 'Hứa hẹn hoa hồng cao sau khi nạp tiền',
            correctCategory: 'want',
            explanation:
              'Mô hình nạp tiền làm nhiệm vụ là lừa đảo chiếm đoạt tài sản cực kỳ phổ biến → Dấu hiệu lừa đảo.',
          },
          {
            id: 'sec-otp',
            label: 'Người tự xưng nhân viên ngân hàng gọi yêu cầu đọc mã OTP để "hủy phí thường niên"',
            detail: 'Thúc giục thao tác gấp trong 60 giây',
            correctCategory: 'want',
            explanation:
              'Ngân hàng không bao giờ hỏi mã OTP hay mật khẩu qua điện thoại → Dấu hiệu lừa đảo.',
          },
        ],
        summaryExplanation:
          'Chậm lại 1 phút để kiểm chứng luôn rẻ hơn mất sạch quỹ dự phòng! Bảo vệ thông tin cá nhân là kỹ năng tài chính sống còn thời đại số.',
      },
    },
  },
  56: {
    lessonId: 'day-56',
    dayNumber: 56,
    stageId: 3,
    title: 'Kế hoạch sinh tồn khi đột ngột mất thu nhập',
    shortDescription: 'Quy trình 72 giờ đầu tiên để giữ bình tĩnh, cắt chi khẩn cấp và kéo dài tuổi thọ quỹ dự phòng.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Nắm rõ 3 hành động cần làm ngay trong 72 giờ đầu khi mất việc hoặc giảm mạnh thu nhập.',
        'Biết cách chuyển sang "Ngân sách Sinh tồn" (Bare-Bones Budget) để kéo dài quỹ dự phòng.',
        'Giữ tâm lý vững vàng, tránh hoảng loạn vay nóng.',
      ],
      paragraphs: [
        'Mất việc làm thêm hay bị cắt giảm nhân sự là cú sốc mà ai cũng có thể gặp ít nhất một lần trong đời. Điều quyết định bạn vượt qua êm ái hay rơi vào khủng hoảng nằm ở phản ứng trong 72 giờ đầu tiên.',
        'Hãy kích hoạt ngay "Chế độ Ngân sách Sinh tồn": tạm dừng 100% các gói giải trí, mua sắm, ăn hàng và chỉ giữ đúng nhóm Chi phí sống còn (tiền trọ, cơm cơ bản, điện nước, di chuyển đi phỏng vấn). Chỉ riêng bước này có thể kéo dài một quỹ dự phòng 3 tháng lên thành 4–4,5 tháng, cho bạn đủ thời gian tìm công việc mới chất lượng hơn.',
      ],
      exampleTitle: 'Bài toán thực tế: Kéo dài quỹ dự phòng 12.000.000 đ',
      exampleBody:
        'Bình thường chi tiêu tổng của Long là 6.000.000 đ/tháng (quỹ dự phòng 12.000.000 đ chỉ trụ được 2 tháng). Khi công ty cắt giảm, Long lập tức chuyển sang Ngân sách Sinh tồn 4.000.000 đ/tháng để tập trung tìm việc mới.',
      vibeQuote: 'Chuyển sang chế độ tiết kiệm pin ngay khi mất nguồn thu để đi đường dài!',
      interaction: {
        type: 'calculation',
        prompt:
          'Với quỹ dự phòng 12.000.000 đ, khi Long chuyển sang Ngân sách Sinh tồn 4.000.000 đ/tháng, quỹ này giúp Long trụ vững được bao nhiêu tháng?',
        formulaHint: 'Gợi ý phép tính: 12.000.000 đ ÷ 4.000.000 đ/tháng',
        options: [
          { id: 'opt-2m', label: '2 tháng', value: 2 },
          { id: 'opt-3m', label: '3 tháng', value: 3 },
          { id: 'opt-4m', label: '4 tháng', value: 4 },
          { id: 'opt-6m', label: '6 tháng', value: 6 },
        ],
        correctValue: 3,
        explanation:
          'Chính xác: 12.000.000 đ ÷ 4.000.000 đ/tháng = 3 tháng (tăng thêm trọn 1 tháng quý giá so với mức chi thường ngày). Bạn cũng có thể trải nghiệm kịch bản này trong trò chơi "Mất việc đột ngột" ở tab Hồ sơ khó!',
      },
    },
  },
  57: {
    lessonId: 'day-57',
    dayNumber: 57,
    stageId: 3,
    title: 'Bảo hiểm y tế (BHYT) – Lá chắn rẻ nhất bảo vệ túi tiền',
    shortDescription: 'Hiểu vì sao không bao giờ nên tiếc tiền đóng BHYT sinh viên hay tự nguyện.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu rủi ro tài chính khủng khiếp của viện phí đột xuất khi không có BHYT.',
        'Nắm lợi ích thiết thực của BHYT sinh viên (được Nhà nước hỗ trợ một phần mức đóng).',
        'Biết cách dùng BHYT đúng tuyến và tích hợp thẻ BHYT lên VssID / VNeID.',
      ],
      paragraphs: [
        'Một ngày nào đó bị đau ruột thừa hay tai nạn giao thông nhẹ phải nằm viện vài ngày, hóa đơn viện phí có thể lên tới 10–30 triệu đồng. Chỉ một biến cố sức khỏe duy nhất đủ xóa sạch cả năm tích góp nếu bạn không có lá chắn bảo hiểm.',
        'Bảo hiểm y tế (BHYT) là khoản bảo vệ có hiệu quả chi phí cao nhất thế giới dành cho người trẻ: sinh viên được Nhà nước hỗ trợ một phần phí đóng, chi phí mỗi năm chỉ tương đương vài ly trà sữa mỗi tháng nhưng có thể thanh toán tới 80%–100% chi phí khám chữa bệnh đúng tuyến theo quy định.',
      ],
      exampleTitle: 'Ví dụ thực tế: Ca mổ ruột thừa 14.000.000 đ',
      exampleBody:
        'Duy bị viêm ruột thừa cấp phải phẫu thuật tại bệnh viện công với tổng chi phí thuộc danh mục BHYT là 14.000.000 đ. Nhờ luôn đóng BHYT sinh viên đầy đủ và xuất trình thẻ trên VNeID, BHYT chi trả 80% (11.200.000 đ), Duy chỉ phải tự thanh toán 2.800.000 đ từ quỹ dự phòng.',
      vibeQuote: 'Đóng BHYT đầy đủ là mua sự bình an giá sinh viên cho cả năm trời!',
      interaction: {
        type: 'calculation',
        prompt:
          'Nếu chi phí khám chữa bệnh thuộc phạm vi BHYT là 10.000.000 đ và thẻ BHYT đúng tuyến thanh toán 80%, số tiền bạn cần tự chi trả là bao nhiêu?',
        formulaHint: 'Gợi ý phép tính: 10.000.000 đ × 20%',
        options: [
          { id: 'opt-1m', label: '1.000.000 đ', value: 1000000 },
          { id: 'opt-2m', label: '2.000.000 đ', value: 2000000 },
          { id: 'opt-5m', label: '5.000.000 đ', value: 5000000 },
          { id: 'opt-8m', label: '8.000.000 đ', value: 8000000 },
        ],
        correctValue: 2000000,
        explanation:
          'Chính xác: BHYT gánh 8.000.000 đ (80%), bạn chỉ tự chi 2.000.000 đ (20%). Kết hợp BHYT + Quỹ dự phòng tạo thành cặp lá chắn tài chính cực kỳ chắc chắn.',
      },
    },
  },
  58: {
    lessonId: 'day-58',
    dayNumber: 58,
    stageId: 3,
    title: 'Đàm phán giảm chi phí cố định: Tiền trọ, mạng và điện thoại',
    shortDescription: 'Tối ưu 1 lần ở chi phí cố định giúp bạn tiết kiệm tự động suốt 12 tháng.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu đòn bẩy của việc giảm chi phí cố định so với chỉ thắt lưng buộc bụng các khoản nhỏ.',
        'Biết các cách hợp lý để tối ưu tiền phòng, gói cước di động, internet và đi lại.',
        'Tính tổng số tiền tích lũy được trong năm từ một lần điều chỉnh thông minh.',
      ],
      paragraphs: [
        'Nếu bạn cắt một ly trà sữa, bạn chỉ tiết kiệm đúng 1 lần. Nhưng nếu bạn đổi từ gói cước 4G đắt đỏ sang gói sinh viên phù hợp, chia tiền Wi-Fi hợp lý hoặc tìm phòng trọ ở ghép gọn gàng gần trường để đỡ tiền xăng — bạn chỉ cần quyết định MỘT LẦN nhưng tiết kiệm đều đặn suốt 12 tháng liền.',
        'Hãy dành một buổi cuối tuần rà soát 4 khoản cố định lớn nhất: Tiền trọ (nên giữ khoảng 25%–35% thu nhập nếu có thể), Điện/nước (tắt thiết bị chờ, vệ sinh điều hòa định kỳ), Gói di động/Internet và Vé xe buýt/gửi xe theo tháng.',
      ],
      exampleTitle: 'Bài toán thực tế: Tiết kiệm 350.000 đ/tháng từ gói cước & vé tháng',
      exampleBody:
        'Châu chuyển sang gói 4G sinh viên (giảm 90.000 đ/tháng), mua vé tháng xe buýt thay vì gọi xe công nghệ đi học (giảm 260.000 đ/tháng). Tổng chi phí cố định giảm 350.000 đ mỗi tháng mà chất lượng sinh hoạt vẫn rất thoải mái.',
      vibeQuote: 'Tối ưu chi phí cố định 1 lần, ví hưởng lợi cả năm không cần gồng!',
      interaction: {
        type: 'calculation',
        prompt:
          'Khi Châu tối ưu gói cước và di chuyển giúp giảm cố định 350.000 đ mỗi tháng, tổng số tiền Châu tiết kiệm thêm được trong 12 tháng là bao nhiêu?',
        formulaHint: 'Gợi ý phép tính: 350.000 đ × 12 tháng',
        options: [
          { id: 'opt-3500k', label: '3.500.000 đ', value: 3500000 },
          { id: 'opt-4000k', label: '4.000.000 đ', value: 4000000 },
          { id: 'opt-4200k', label: '4.200.000 đ', value: 4200000 },
          { id: 'opt-4800k', label: '4.800.000 đ', value: 4800000 },
        ],
        correctValue: 4200000,
        explanation:
          'Chính xác: 350.000 đ × 12 tháng = 4.200.000 đ/năm — gần đủ một tháng sinh hoạt phí cơ bản chỉ từ hai điều chỉnh rất nhỏ!',
      },
    },
  },
  59: {
    lessonId: 'day-59',
    dayNumber: 59,
    stageId: 3,
    title: 'Buổi tổng kiểm tra tài chính cuối tháng (Monthly Money Date)',
    shortDescription: 'Dành 20 phút mỗi cuối tháng trò chuyện với số liệu để khóa sổ gọn gàng.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Xây dựng nghi thức "Hẹn hò với tiền" 20 phút vào ngày cuối tháng.',
        'Thực hành checklist 4 bước khóa sổ tháng trên MoneyCare.',
        'Dùng Trợ lý MoneyCare AI để nhận phân tích nhanh xu hướng chi tiêu.',
      ],
      paragraphs: [
        'Thay vì chỉ nhìn số dư tài khoản trong lo âu, hãy biến ngày 30 hằng tháng thành một buổi "Money Date" nhẹ nhàng kéo dài 20 phút: mở một bản nhạc yêu thích, pha ly trà và mở tab Thống kê + Ngân sách trên MoneyCare.',
        'Checklist 4 bước cực gọn: (1) Đối chiếu tổng thu, tổng chi và số dư thực tế; (2) Xem 3 danh mục tốn nhiều nhất tháng này; (3) Kiểm tra tiến độ Quỹ dự phòng và mọi hóa đơn định kỳ/thẻ tín dụng đã đóng đủ chưa; (4) Viết ra đúng 1 điều cần cải thiện cho tháng sau (chỉ 1 điều để dễ làm thành công!).',
      ],
      exampleTitle: 'Ví dụ thực tế: 20 phút tối ngày 30 của Minh Anh',
      exampleBody:
        'Mỗi tối ngày 30, Minh Anh mở MoneyCare xem biểu đồ cột 6 tháng gần nhất và hỏi Trợ lý MoneyCare AI: "Tháng này danh mục nào tăng mạnh nhất so với hạn mức?". Nhờ 20 phút đều đặn này, Minh Anh luôn bước sang tháng mới với tâm thế chủ động 100%.',
      vibeQuote: 'Hẹn hò với chiếc ví 20 phút mỗi cuối tháng — mối quan hệ bền vững nhất đời!',
      interaction: {
        type: 'quiz',
        prompt:
          'Trong buổi tổng kết tài chính cuối tháng (20 phút), việc nào mang lại giá trị cải thiện rõ nhất cho tháng tiếp theo?',
        options: [
          {
            id: 'A',
            text: 'Tự trách mắng bản thân thật nặng nề nếu tháng này có 1 khoản chi vượt hạn mức.',
          },
          {
            id: 'B',
            text: 'Đối chiếu thu chi, kiểm tra các khoản thanh toán định kỳ và chọn 1 hành động cụ thể để tối ưu tháng tới.',
          },
          {
            id: 'C',
            text: 'Xóa hết lịch sử giao dịch tháng cũ để bắt đầu lại từ trang giấy trắng.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Giữ lịch sử giao dịch đầy đủ, nhìn số liệu khách quan không phán xét và chọn 1 cải tiến cụ thể mỗi tháng tạo ra sự thay đổi cực lớn sau 1 năm.',
      },
    },
  },
  60: {
    lessonId: 'day-60',
    dayNumber: 60,
    stageId: 3,
    title: 'Tổng kết Chương 3 – Phòng thủ vững vàng, tạm biệt cảnh ăn mì cuối tháng',
    shortDescription: 'Chốt lại toàn bộ hàng phòng ngự tài chính cá nhân và mở khóa Chương 4.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hệ thống hóa các lá chắn tài chính của Chương 3: Pay Yourself First, Quỹ dự phòng, Sinking Fund, BHYT, CIC và quản lý nợ/thẻ.',
        'Nhận diện rõ hành vi củng cố an toàn tài chính và hành vi phá hủy lớp phòng thủ.',
        'Chính thức sẵn sàng bước sang Chương 4: Tích lũy, lãi kép và kiến thức đầu tư cơ bản.',
      ],
      paragraphs: [
        'Xin chúc mừng! Bạn đã đi qua trọn vẹn 30 bài học của Chương 3 — chặng đường quan trọng bậc nhất giúp bạn chuyển từ thế bị động sang chủ động phòng thủ tài chính. Khi đã có quỹ dự phòng, hiểu luật chơi thẻ tín dụng, tránh xa bẫy vay nóng và giữ điểm CIC sạch, bạn gần như miễn nhiễm với cảnh cuối tháng ăn mì gói.',
        'Chỉ khi hàng phòng ngự đã chắc chắn, chúng ta mới tự tin chuyển sang mặt trận "tấn công" ở Chương 4: hiểu lạm phát, sức mạnh của lãi kép, mục tiêu dài hạn và những kiến thức đầu tư nền tảng an toàn cho người mới.',
      ],
      exampleTitle: 'Cột mốc hoàn thành 60/90 bài học!',
      exampleBody:
        'Bạn đã đi được 2/3 chặng đường của MoneyCare Academy! Từ ghi chép (Chương 1) → lập ngân sách (Chương 2) → xây quỹ dự phòng và kiểm soát nợ (Chương 3), nền móng tài chính cá nhân của bạn đã vững vàng hơn rất nhiều người cùng trang lứa.',
      vibeQuote: 'Hàng phòng thủ 10 điểm! Bấm hoàn thành để mở khóa Chương 4 – hành trình trưởng thành tài chính!',
      interaction: {
        type: 'classification',
        prompt:
          'Ôn tập cuối Chương 3 — Hãy phân loại 4 hành động dưới đây thành "Bảo vệ tài chính vững chắc" hoặc "Rủi ro cao cần tránh":',
        categoryALabel: 'Bảo vệ vững chắc',
        categoryBLabel: 'Rủi ro cần tránh',
        items: [
          {
            id: 'c3-pyf',
            label: 'Tự động trích 15% thu nhập vào quỹ dự phòng ngay sau ngày nhận lương',
            detail: 'Tách riêng khỏi tài khoản thanh toán mua sắm hằng ngày',
            correctCategory: 'need',
            explanation:
              'Tự động hóa Pay Yourself First giúp quỹ dự phòng tăng đều không phụ thuộc ý chí → Bảo vệ vững chắc.',
          },
          {
            id: 'c3-fullpay',
            label: 'Thanh toán 100% dư nợ sao kê thẻ tín dụng trước ngày đến hạn',
            detail: 'Hưởng trọn miễn lãi và giữ điểm CIC sạch đẹp',
            correctCategory: 'need',
            explanation:
              'Trả đủ 100% sao kê đúng hạn tránh hoàn toàn lãi suất cao và bảo vệ điểm CIC → Bảo vệ vững chắc.',
          },
          {
            id: 'c3-cash',
            label: 'Rút tiền mặt từ thẻ tín dụng hoặc vay app 7 ngày khi thiếu tiền cuối tháng',
            detail: 'Chịu phí rút, lãi suất cực cao và rủi ro lộ thông tin cá nhân',
            correctCategory: 'want',
            explanation:
              'Rút tiền thẻ tín dụng và app vay nóng dễ đẩy bạn vào vòng xoáy nợ → Rủi ro cần tránh.',
          },
          {
            id: 'c3-cosign',
            label: 'Đứng tên CCCD mua trả góp hộ người quen vì cả nể',
            detail: 'Gánh toàn bộ nghĩa vụ pháp lý và nguy cơ nợ xấu CIC thay người khác',
            correctCategory: 'want',
            explanation:
              'Đứng tên vay/trả góp hộ tiềm ẩn rủi ro mất cả tiền lẫn điểm tín dụng → Rủi ro cần tránh.',
          },
        ],
        summaryExplanation:
          'Tuyệt vời! Bạn đã hoàn thành trọn vẹn 30/30 bài Chương 3 và sẵn sàng mở khóa Chương 4: "Ví chưa giàu nhưng đã trưởng thành"!',
      },
    },
  },
};
