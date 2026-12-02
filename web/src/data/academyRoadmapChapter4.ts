import type { RoadmapDay } from './academyRoadmap';

export const CHAPTER_4_LESSONS: Record<number, RoadmapDay> = {
  61: {
    lessonId: 'day-61',
    dayNumber: 61,
    stageId: 4,
    title: 'Lạm phát là gì? Vì sao tiền để yên lại "bốc hơi" sức mua?',
    shortDescription: 'Hiểu quy luật tăng giá theo thời gian để biết vì sao chỉ cất tiền mặt không đủ cho dài hạn.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu khái niệm lạm phát thông qua giá cả quen thuộc hằng ngày (bát phở, ổ bánh mì).',
        'Phân biệt giữa "giá trị danh nghĩa" (tờ 100.000 đ) và "sức mua thực tế".',
        'Nhận ra vì sao tích lũy dài hạn cần kênh sinh lời cao hơn mức lạm phát.',
      ],
      paragraphs: [
        'Cách đây 10 năm, 100.000 đ có thể mua được 4 bát phở ngon. Hôm nay, cùng tờ 100.000 đ đó chỉ còn mua được khoảng 2 bát phở. Con số trên tờ tiền không hề thay đổi, nhưng lượng hàng hóa nó mua được đã giảm đi một nửa — đó chính là LẠM PHÁT.',
        'Lạm phát ở mức vừa phải (khoảng 3%–4%/năm tại Việt Nam) là hiện tượng bình thường của nền kinh tế. Tuy nhiên, nếu bạn để toàn bộ tiền tích lũy dài hạn nằm im trong tài khoản không lãi suất (0,1%/năm), sức mua của bạn sẽ âm thầm bị bào mòn mỗi năm. Hiểu lạm phát là cánh cửa đầu tiên dẫn vào thế giới tích lũy và đầu tư.',
      ],
      exampleTitle: 'Ví dụ thực tế: Sức mua của 10.000.000 đ sau 1 năm lạm phát 4%',
      exampleBody:
        'Nếu bạn cất 10.000.000 đ tiền mặt trong tủ suốt 1 năm khi lạm phát là 4%/năm, sang năm số tiền vẫn là 10.000.000 đ nhưng hàng hóa vốn có giá 10.000.000 đ nay đã tăng lên khoảng 10.400.000 đ. Bạn bị mất sức mua một cách vô hình.',
      vibeQuote: 'Tiền nằm im dưới gối không mất tờ nào, chỉ mất dần sức mua mỗi năm!',
      interaction: {
        type: 'quiz',
        prompt:
          'Nếu lạm phát trong năm là 4%/năm, còn tiền của bạn gửi tài khoản thanh toán hưởng lãi 0,2%/năm, điều gì xảy ra với sức mua thực tế của bạn?',
        options: [
          {
            id: 'A',
            text: 'Sức mua tăng mạnh vì số dư vẫn có thêm tiền lãi 0,2%.',
          },
          {
            id: 'B',
            text: 'Sức mua thực tế bị giảm đi vì lãi suất thấp hơn đáng kể so với tốc độ tăng giá (lạm phát).',
          },
          {
            id: 'C',
            text: 'Lạm phát chỉ ảnh hưởng đến doanh nghiệp lớn, không ảnh hưởng đến sinh viên.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Lãi suất thực = Lãi suất danh nghĩa − Lạm phát. Khi lãi 0,2% < lạm phát 4%, lãi suất thực bị âm, nghĩa là sức mua của khoản tiền đó đang giảm dần.',
      },
    },
  },
  62: {
    lessonId: 'day-62',
    dayNumber: 62,
    stageId: 4,
    title: 'Lãi đơn và Lãi kép: Kỳ quan thứ 8 của thế giới',
    shortDescription: 'Hiểu cơ chế "tiền đẻ ra tiền, rồi tiền lãi lại tiếp tục đẻ ra tiền".',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Phân biệt rõ Lãi đơn (chỉ tính trên gốc ban đầu) và Lãi kép (lãi nhập gốc sinh lãi tiếp).',
        'Tính được số tiền sau 2 năm khi áp dụng lãi kép.',
        'Nhận thấy vai trò quyết định của 3 yếu tố: Số vốn đều đặn, Tỷ suất sinh lời hợp lý và Thời gian đủ dài.',
      ],
      paragraphs: [
        'Lãi đơn chỉ tính tiền lãi trên số vốn gốc ban đầu mỗi kỳ (ví dụ gửi 10 triệu lãi 10%/năm thì năm nào cũng nhận đúng 1 triệu). Lãi kép khác ở chỗ: tiền lãi của năm trước KHÔNG rút ra tiêu mà được cộng dồn vào vốn gốc để tiếp tục sinh lãi trong các năm sau.',
        'Trong 2–3 năm đầu, lãi kép nhìn có vẻ chậm và ít ấn tượng. Nhưng từ năm thứ 7, thứ 10 trở đi, đường cong tài sản bắt đầu dốc lên mạnh mẽ. Đó là lý do người trẻ bắt đầu tích lũy sớm từ tuổi 20 với số tiền nhỏ lại có lợi thế khổng lồ so với người 35 tuổi mới bắt đầu.',
      ],
      exampleTitle: 'Bài toán thực tế: 10.000.000 đ sinh lời 10%/năm theo lãi kép trong 2 năm',
      exampleBody:
        'Bạn đầu tư 10.000.000 đ với tỷ suất 10%/năm và tái đầu tư toàn bộ lãi. Hết năm 1 bạn có 10.000.000 + 1.000.000 = 11.000.000 đ. Sang năm 2, mức 10% được tính trên toàn bộ 11.000.000 đ!',
      vibeQuote: 'Bắt đầu sớm dù nhỏ — thời gian chính là đồng đội mạnh nhất của người trẻ!',
      interaction: {
        type: 'calculation',
        prompt:
          'Gửi 10.000.000 đ với lãi kép 10%/năm (tái đầu tư toàn bộ lãi). Hết năm 1 bạn có 11.000.000 đ; vậy hết NĂM 2 bạn sẽ có tổng cộng bao nhiêu tiền?',
        formulaHint: 'Gợi ý phép tính: 11.000.000 đ × 1,10',
        options: [
          { id: 'opt-11500k', label: '11.500.000 đ', value: 11500000 },
          { id: 'opt-12000k', label: '12.000.000 đ', value: 12000000 },
          { id: 'opt-12100k', label: '12.100.000 đ', value: 12100000 },
          { id: 'opt-12500k', label: '12.500.000 đ', value: 12500000 },
        ],
        correctValue: 12100000,
        explanation:
          'Chính xác: Năm 2 bạn nhận thêm 10% của 11.000.000 đ = 1.100.000 đ → Tổng là 12.100.000 đ (nhiều hơn lãi đơn 100.000 đ ngay ở năm thứ 2, và khoảng cách sẽ nhân lên gấp nhiều lần sau 10–20 năm!).',
      },
    },
  },
  63: {
    lessonId: 'day-63',
    dayNumber: 63,
    stageId: 4,
    title: 'Quy tắc 72: Tính nhẩm thời gian nhân đôi tài sản trong 3 giây',
    shortDescription: 'Công thức toán tài chính cực tiện để ước lượng tốc độ tăng trưởng tiền hoặc nợ.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Thuộc lòng công thức Quy tắc 72: Số năm nhân đôi ≈ 72 ÷ Tỷ suất sinh lời (%/năm).',
        'Áp dụng Quy tắc 72 để ước lượng tốc độ tăng tài sản VÀ tốc độ nhân đôi của nợ lãi cao.',
        'So sánh tác động khác biệt giữa lãi suất 6%/năm và 12%/năm trong dài hạn.',
      ],
      paragraphs: [
        'Không cần máy tính tài chính phức tạp, Quy tắc 72 cho phép bạn nhẩm nhanh số năm để một khoản tiền tăng gấp đôi theo lãi kép: chỉ cần lấy 72 chia cho lãi suất (%/năm). Ví dụ ở mức 6%/năm, tiền mất khoảng 72 ÷ 6 = 12 năm để tăng gấp đôi.',
        'Điều đáng suy ngẫm là Quy tắc 72 cũng đúng với LÃI NỢ và LẠM PHÁT: nếu bạn để nợ thẻ tín dụng lãi 36%/năm chạy không trả, khoản nợ của bạn sẽ nhân đôi chỉ sau 72 ÷ 36 = 2 năm! Quy tắc nhỏ này giúp bạn nhìn rõ cả hai mặt của lãi kép.',
      ],
      exampleTitle: 'Bài toán thực tế: So sánh kênh tăng trưởng 9%/năm',
      exampleBody:
        'Một quỹ đầu tư dài hạn có tỷ suất sinh lời kép trung bình khoảng 9%/năm. Áp dụng Quy tắc 72, bạn dễ dàng ước tính bao lâu thì khoản đầu tư ban đầu sẽ tăng gấp đôi.',
      vibeQuote: 'Lấy 72 chia lãi suất năm — nhẩm 3 giây biết ngay khi nào tiền nhân đôi!',
      interaction: {
        type: 'calculation',
        prompt:
          'Theo Quy tắc 72, nếu một khoản đầu tư đạt tỷ suất sinh lời kép trung bình 9%/năm, cần khoảng bao nhiêu năm để số tiền tăng gấp đôi?',
        formulaHint: 'Gợi ý phép tính: 72 ÷ 9',
        options: [
          { id: 'opt-6', label: '6 năm', value: 6 },
          { id: 'opt-8', label: '8 năm', value: 8 },
          { id: 'opt-9', label: '9 năm', value: 9 },
          { id: 'opt-12', label: '12 năm', value: 12 },
        ],
        correctValue: 8,
        explanation:
          'Chính xác: 72 ÷ 9 = 8 năm. Như vậy, một sinh viên 22 tuổi đầu tư sớm có thể trải qua tới 4–5 chu kỳ nhân đôi tài sản trước tuổi nghỉ hưu!',
      },
    },
  },
  64: {
    lessonId: 'day-64',
    dayNumber: 64,
    stageId: 4,
    title: 'Đặt mục tiêu tài chính SMART (Ngắn, Trung và Dài hạn)',
    shortDescription: 'Biến ước mơ mơ hồ "muốn có nhiều tiền" thành lộ trình có con số và hạn chót rõ ràng.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu 5 chữ cái SMART (Cụ thể, Đo được, Khả thi, Thực tế, Có thời hạn) trong tài chính cá nhân.',
        'Phân loại mục tiêu thành 3 khung thời gian: Ngắn hạn (<1 năm), Trung hạn (1–5 năm), Dài hạn (>5 năm).',
        'Biết cách chọn công cụ tích lũy tương ứng với từng khung thời gian.',
      ],
      paragraphs: [
        'Nói "mình muốn tiết kiệm nhiều tiền" giống như lên xe mà không nhập địa chỉ vào bản đồ — bạn rất dễ bỏ cuộc giữa chừng. Một mục tiêu SMART phải có đủ số tiền và thời hạn cụ thể: ví dụ "Tích lũy 15.000.000 đ trong 10 tháng để mua laptop phục vụ công việc bằng cách trích 1.500.000 đ/tháng".',
        'Phân chia khung thời gian cực kỳ quan trọng vì nó quyết định NƠI ĐẶT TIỀN: mục tiêu ngắn hạn (<1 năm như mua máy tính, học phí) ưu tiên an toàn tuyệt đối (tiết kiệm ngân hàng); mục tiêu trung hạn (1–5 năm như mua xe, học thạc sĩ) kết hợp an toàn và tăng trưởng vừa phải; mục tiêu dài hạn (>5 năm như mua nhà, hưu trí) mới phù hợp với các tài sản tăng trưởng.',
      ],
      exampleTitle: 'Ví dụ thực tế: 3 mục tiêu SMART rõ ràng của người trẻ 23 tuổi',
      exampleBody:
        '(1) Ngắn hạn 6 tháng: Xây quỹ dự phòng 9.000.000 đ (1,5 triệu/tháng, gửi tiết kiệm online). (2) Trung hạn 2 năm: Tích lũy 36.000.000 đ học chứng chỉ chuyên môn và đổi xe máy. (3) Dài hạn 15 năm: Đầu tư định kỳ chứng chỉ quỹ cổ phiếu để xây quỹ tự do tài chính.',
      vibeQuote: 'Mục tiêu càng rõ số tiền và ngày đích, ví bạn càng có động lực chạy tới!',
      interaction: {
        type: 'quiz',
        prompt: 'Mục tiêu nào dưới đây đạt chuẩn SMART trong tài chính cá nhân?',
        options: [
          {
            id: 'A',
            text: 'Sắp tới sẽ cố gắng tiết kiệm càng nhiều tiền càng tốt để nhanh giàu.',
          },
          {
            id: 'B',
            text: 'Tích lũy 12.000.000 đ trong 12 tháng tới để đóng khóa học tiếng Anh chuyên ngành bằng cách tự động trích 1.000.000 đ/tháng.',
          },
          {
            id: 'C',
            text: 'Muốn kiếm được 1 tỷ đồng trong 2 tháng tới từ số vốn 5 triệu.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Phương án B có đầy đủ 5 yếu tố SMART: cụ thể mục đích, đo được (12 triệu), khả thi với kế hoạch hành động rõ (1 triệu/tháng), thực tế và có hạn chót 12 tháng.',
      },
    },
  },
  65: {
    lessonId: 'day-65',
    dayNumber: 65,
    stageId: 4,
    title: 'Tài sản ròng (Net Worth): Thước đo sự giàu có thực sự',
    shortDescription: 'Thu nhập cao chưa chắc đã giàu — học cách tính Tài sản ròng = Tài sản − Nợ.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu công thức Tài sản ròng (Net Worth) = Tổng Tài sản − Tổng Nợ phải trả.',
        'Nhận ra vì sao người lương 10 triệu tiết kiệm đều có thể có tài sản ròng cao hơn người lương 25 triệu nhưng nợ ngập đầu.',
        'Tập thói quen kiểm tra Tài sản ròng mỗi 6 tháng để đo lường tiến bộ thật sự.',
      ],
      paragraphs: [
        'Nhiều người nhìn mức lương hay chiếc điện thoại đời mới để đánh giá độ giàu có của ai đó. Nhưng thước đo trung thực nhất trong tài chính cá nhân là TÀI SẢN RÒNG (Net Worth): lấy toàn bộ những gì bạn sở hữu có giá trị (tiền mặt, sổ tiết kiệm, khoản đầu tư...) trừ đi toàn bộ các khoản nợ bạn đang mang (nợ thẻ tín dụng, trả góp, nợ vay).',
        'Đừng ngại nếu lúc còn là sinh viên tài sản ròng của bạn mới chỉ vài triệu đồng hoặc thậm chí gần bằng 0. Điều quan trọng là XU HƯỚNG: mỗi quý tài sản ròng tăng lên nhờ bạn tăng tiết kiệm và giảm nợ, nghĩa là bạn đang thực sự trưởng thành về tài chính.',
      ],
      exampleTitle: 'Bài toán thực tế: Tính Tài sản ròng của Việt',
      exampleBody:
        'Việt đang có 15.000.000 đ trong sổ tiết kiệm và 5.000.000 đ trong tài khoản thanh toán (tổng tài sản tiền mặt 20.000.000 đ). Đồng thời Việt còn dư nợ trả góp laptop 6.000.000 đ.',
      vibeQuote: 'Lương là tốc độ xe chạy, còn Tài sản ròng mới là quãng đường bạn đã đi được!',
      interaction: {
        type: 'calculation',
        prompt:
          'Với tổng tài sản 20.000.000 đ và tổng nợ phải trả là 6.000.000 đ, Tài sản ròng (Net Worth) hiện tại của Việt là bao nhiêu?',
        formulaHint: 'Gợi ý phép tính: Tổng Tài sản (20.000.000 đ) − Tổng Nợ (6.000.000 đ)',
        options: [
          { id: 'opt-6m', label: '6.000.000 đ', value: 6000000 },
          { id: 'opt-14m', label: '14.000.000 đ', value: 14000000 },
          { id: 'opt-20m', label: '20.000.000 đ', value: 20000000 },
          { id: 'opt-26m', label: '26.000.000 đ', value: 26000000 },
        ],
        correctValue: 14000000,
        explanation:
          'Chính xác: 20.000.000 đ − 6.000.000 đ = 14.000.000 đ. Khi Việt trả hết 6 triệu nợ hoặc tiết kiệm thêm, Tài sản ròng sẽ tăng lên tương ứng.',
      },
    },
  },
  66: {
    lessonId: 'day-66',
    dayNumber: 66,
    stageId: 4,
    title: 'Điều kiện tiên quyết trước khi đầu tư 1 đồng đầu tiên',
    shortDescription: 'Kiểm tra checklist 3 bước bắt buộc để đầu tư trong tâm thế vững vàng, không bán tháo.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Nắm chắc 3 điều kiện trước khi bước vào đầu tư: Không còn nợ lãi cao, Đã có quỹ dự phòng, Dùng tiền nhàn rỗi dài hạn.',
        'Hiểu vì sao dùng tiền đóng học phí hay tiền trọ để đầu tư luôn dẫn tới quyết định sai lầm.',
        'Chuẩn bị tâm lý bình tĩnh trước biến động ngắn hạn của thị trường.',
      ],
      paragraphs: [
        'Rất nhiều bạn trẻ nghe bạn bè kể lời 20% từ chứng khoán hay crypto liền vội rút cả tiền đóng học phí hoặc quỹ dự phòng đi đầu tư. Kết quả là đúng lúc thị trường giảm tạm thời 15%, họ cần tiền đóng học nên buộc phải bán cắt lỗ ngay đáy.',
        'Hãy coi đầu tư là tầng 2 của ngôi nhà tài chính — chỉ xây khi tầng 1 đã xong 3 cột trụ: (1) Đã thanh toán hết nợ lãi cao (thẻ tín dụng, vay tiêu dùng >15%/năm); (2) Đã có quỹ dự phòng khẩn cấp ít nhất 3 tháng chi phí; (3) Chỉ dùng khoản TIỀN NHÀN RỖI mà bạn chắc chắn chưa cần đụng tới trong ít nhất 3–5 năm.',
      ],
      exampleTitle: 'Ví dụ thực tế: Khi nào nên trả nợ thay vì đầu tư?',
      exampleBody:
        'Nếu bạn đang nợ thẻ tín dụng lãi suất 30%/năm và có dư 5.000.000 đ, việc đem trả nợ thẻ tín dụng mang lại mức "lợi nhuận chắc chắn 100%" tương đương 30%/năm — không có kênh đầu tư an toàn nào đánh bại nổi mức đó!',
      vibeQuote: 'Xây móng quỹ dự phòng chắc rồi hẵng đầu tư, đừng bao giờ đem tiền học phí đi lướt sóng!',
      interaction: {
        type: 'quiz',
        prompt:
          'Trong 3 người dưới đây, ai đang ở trạng thái SẴN SÀNG NHẤT để bắt đầu trích một phần thu nhập hàng tháng đi đầu tư dài hạn?',
        options: [
          {
            id: 'A',
            text: 'Người A đang nợ thẻ tín dụng 8 triệu lãi 30%/năm và chưa có đồng quỹ dự phòng nào.',
          },
          {
            id: 'B',
            text: 'Người B đang cầm 10 triệu tiền học phí sẽ phải đóng vào tháng sau.',
          },
          {
            id: 'C',
            text: 'Người C không có nợ lãi cao, đã đủ quỹ dự phòng 3 tháng và mỗi tháng dư đều 1.500.000 đ tiền nhàn rỗi dài hạn.',
          },
        ],
        correctOptionId: 'C',
        explanation:
          'Người C đáp ứng trọn vẹn cả 3 nguyên tắc nền tảng: sạch nợ lãi cao, có quỹ dự phòng bảo vệ và chỉ đầu tư bằng dòng tiền nhàn rỗi dài hạn.',
      },
    },
  },
  67: {
    lessonId: 'day-67',
    dayNumber: 67,
    stageId: 4,
    title: 'Đầu tư vào bản thân: Kênh sinh lời cao nhất ở tuổi 20',
    shortDescription: 'Trước khi tìm cách kiếm 10%/năm từ 5 triệu, hãy học cách nâng thu nhập thêm 30%–50%.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu đòn bẩy khổng lồ của việc tăng thu nhập chủ động ở giai đoạn khởi đầu sự nghiệp.',
        'Phân biệt "đầu tư bản thân thực chất" (kỹ năng tạo ra giá trị) và "mua khóa học cho đỡ FOMO".',
        'Cân bằng giữa tích lũy tài chính và ngân sách phát triển kỹ năng.',
      ],
      paragraphs: [
        'Giả sử bạn có 10.000.000 đ đầu tư cực giỏi đạt 15%/năm, một năm bạn lời 1.500.000 đ. Nhưng nếu bạn dành 3.000.000 đ học vững tiếng Anh chuyên ngành, phân tích dữ liệu hay kỹ năng nghề giúp mức lương tăng thêm 2.000.000 đ/tháng, thì chỉ trong 1 năm thu nhập của bạn đã tăng thêm tới 24.000.000 đ!',
        'Ở độ tuổi 18–25, tài sản lớn nhất của bạn chính là NĂNG LỰC TẠO THU NHẬP trong 30–40 năm phía trước. Tuy nhiên, hãy đầu tư bản thân có chọn lọc: chỉ chi cho sách, chứng chỉ, công cụ hoặc khóa học thực sự gắn với lộ trình nghề nghiệp và cam kết học xong làm được việc, tránh mua hàng loạt khóa học giảm giá rồi bỏ xó.',
      ],
      exampleTitle: 'Ví dụ thực tế: Đầu tư chứng chỉ ngoại ngữ giúp tăng lương khởi điểm',
      exampleBody:
        'Thay vì cố tìm mẹo lướt sóng kiếm vài trăm nghìn với số vốn 4.000.000 đ, Hoàng dành số tiền đó luyện thi chứng chỉ ngoại ngữ và hoàn thiện dự án cá nhân. Khi ra trường, Hoàng trúng tuyển vị trí thực tập sinh có lương cao hơn mức trung bình 3.000.000 đ/tháng.',
      vibeQuote: 'Nâng cấp bản thân là khoản đầu tư không ai đánh thuế và không bao giờ mất giá!',
      interaction: {
        type: 'quiz',
        prompt:
          'Với một sinh viên năm 3 có 5.000.000 đ nhàn rỗi (ngoài quỹ dự phòng), lựa chọn nào thường mang lại hiệu quả tài chính dài hạn cao nhất?',
        options: [
          {
            id: 'A',
            text: 'Dành phần hợp lý nâng cấp kỹ năng chuyên môn/ngoại ngữ cốt lõi gắn với nghề nghiệp tương lai và phần còn lại tập đầu tư định kỳ học hỏi.',
          },
          {
            id: 'B',
            text: 'Bỏ toàn bộ 5 triệu vào một đồng tiền ảo vô danh với hy vọng nhân 10 lần sau một đêm.',
          },
          {
            id: 'C',
            text: 'Mua 10 khóa học giảm giá trên mạng đủ mọi lĩnh vực dù không có thời gian xem.',
          },
        ],
        correctOptionId: 'A',
        explanation:
          'Kết hợp nâng cao năng lực tạo thu nhập cốt lõi cùng việc thực hành đầu tư kỷ luật với số vốn nhỏ là chiến lược tăng trưởng kép thông minh nhất cho tuổi 20.',
      },
    },
  },
  68: {
    lessonId: 'day-68',
    dayNumber: 68,
    stageId: 4,
    title: 'Mối quan hệ Bất Biến: Lợi nhuận kỳ vọng và Rủi ro',
    shortDescription: 'Nguyên tắc vàng giúp bạn miễn nhiễm với mọi lời mời gọi "lãi siêu cao, không rủi ro".',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu quy luật sắt trong tài chính: Lợi nhuận kỳ vọng càng cao thì biến động và rủi ro càng lớn.',
        'Định vị sơ bộ các lớp tài sản phổ biến theo thang rủi ro – lợi nhuận.',
        'Nhận ra ngay dấu hiệu lừa đảo khi nghe lời cam kết "lãi 5%–10%/tháng, cam kết bảo toàn gốc".',
      ],
      paragraphs: [
        'Trong tài chính chính thống, KHÔNG tồn tại bữa trưa miễn phí mang tên "lợi nhuận cực cao nhưng rủi ro bằng 0". Tiết kiệm ngân hàng rất an toàn nên lãi suất vừa phải (khoảng 4%–6%/năm); trái phiếu chất lượng tốt cao hơn một chút; cổ phiếu và quỹ cổ phiếu có thể mang lại trung bình 10%–12%/năm trong dài hạn nhưng có những năm giảm 20%–30%.',
        'Nắm vững quy luật này là chiếc khiên bảo vệ mạnh nhất: bất kỳ ai mời bạn tham gia sàn ngoại hối lạ, gói ủy thác hay dự án "cam kết lợi nhuận 3%–10%/tháng, rút lúc nào cũng được" gần như 100% là mô hình lừa đảo lấy tiền người sau trả người trước (Ponzi).',
      ],
      exampleTitle: 'Ví dụ thực tế: Thang rủi ro từ thấp đến cao',
      exampleBody:
        'Gửi tiết kiệm ngân hàng (rủi ro rất thấp, lợi nhuận ổn định thấp) → Quỹ trái phiếu (rủi ro thấp–trung bình) → Quỹ chỉ số ETF / Quỹ cổ phiếu (rủi ro trung bình–cao trong ngắn hạn, tăng trưởng tốt trong dài hạn) → Cổ phiếu riêng lẻ / Tiền mã hóa / Phái sinh (biến động rất mạnh, có thể mất phần lớn vốn nếu thiếu kiến thức).',
      vibeQuote: 'Ai hứa lãi cao chót vót mà không có rủi ro thì thứ duy nhất chắc chắn là rủi ro mất sạch!',
      interaction: {
        type: 'quiz',
        prompt:
          'Một người quen trên mạng mời bạn góp 5.000.000 đ vào dự án "cam kết trả lãi cố định 10%/tháng (120%/năm), tuyệt đối không rủi ro". Nhận định nào chính xác?',
        options: [
          {
            id: 'A',
            text: 'Cơ hội hiếm có, nên góp ngay để mau giàu.',
          },
          {
            id: 'B',
            text: 'Trái hoàn toàn với quy luật Rủi ro – Lợi nhuận và mang dấu hiệu đặc trưng của lừa đảo tài chính, cần từ chối tuyệt đối.',
          },
          {
            id: 'C',
            text: 'Nên vay thêm tiền bạn bè để góp nhiều hơn vào tháng đầu.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Không có hoạt động kinh doanh hợp pháp nào cam kết trả lãi cố định 10%/tháng mà không rủi ro. Hiểu quy luật Rủi ro – Lợi nhuận giúp bạn né sạch các cạm bẫy tài chính.',
      },
    },
  },
  69: {
    lessonId: 'day-69',
    dayNumber: 69,
    stageId: 4,
    title: 'Tổng quan các kênh tích lũy & đầu tư phổ biến tại Việt Nam',
    shortDescription: 'Nhìn rõ bản chất 5 kênh quen thuộc: Tiết kiệm, Vàng, Trái phiếu, Cổ phiếu và Chứng chỉ quỹ.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Phân biệt được bản chất tạo ra giá trị của từng kênh đầu tư chính thống.',
        'Hiểu sự khác nhau giữa tài sản sinh dòng tiền/tăng trưởng (cổ phiếu, trái phiếu) và tài sản trú ẩn (vàng).',
        'Biết kênh nào phù hợp cho người mới bận học, bận làm.',
      ],
      paragraphs: [
        'Tại Việt Nam, người mới thường tiếp xúc với 5 kênh chính thống: (1) Tiền gửi tiết kiệm (an toàn, dễ rút, hợp quỹ dự phòng & mục tiêu ngắn hạn); (2) Vàng (giữ giá trị trước biến động/lạm phát dài hạn, nhưng không tạo ra dòng tiền hay cổ tức và có chênh lệch mua–bán); (3) Trái phiếu (cho doanh nghiệp/Chính phủ vay hưởng lãi cố định); (4) Cổ phiếu (sở hữu một phần doanh nghiệp); và (5) Chứng chỉ quỹ / ETF (góp vốn cùng nhiều người để chuyên gia hoặc chỉ số thị trường đầu tư đa dạng).',
        'Không có kênh nào "tốt nhất cho tất cả mọi người". Người trưởng thành tài chính sẽ phối hợp nhiều kênh khác nhau theo đúng mục tiêu và độ tuổi của mình.',
      ],
      exampleTitle: 'Ví dụ thực tế: So sánh mua vàng và sở hữu cổ phần doanh nghiệp',
      exampleBody:
        'Nếu bạn mua 1 chỉ vàng cất tủ 10 năm sau mở ra, nó vẫn là đúng 1 chỉ vàng (giá tăng hay giảm tùy thị trường). Nếu bạn sở hữu cổ phần của một doanh nghiệp làm ăn tốt (hoặc quỹ ETF chứa hàng chục doanh nghiệp đầu ngành), các doanh nghiệp đó liên tục bán sản phẩm, mở rộng quy mô, tạo ra lợi nhuận và chia cổ tức theo thời gian.',
      vibeQuote: 'Hiểu rõ tính cách từng kênh đầu tư trước khi rước em nào về ví nhé!',
      interaction: {
        type: 'classification',
        prompt:
          'Hãy phân loại 4 kênh dưới đây thành "Thiên về An toàn / Phòng thủ" hoặc "Thiên về Tăng trưởng dài hạn (biến động cao hơn)":',
        categoryALabel: 'An toàn / Phòng thủ',
        categoryBLabel: 'Tăng trưởng dài hạn',
        items: [
          {
            id: 'inv-save',
            label: 'Sổ tiết kiệm ngân hàng kỳ hạn 1–6 tháng',
            detail: 'Bảo toàn gốc, lãi suất biết trước, thanh khoản cao',
            correctCategory: 'need',
            explanation:
              'Sổ tiết kiệm là kênh phòng thủ nền tảng cho quỹ dự phòng và mục tiêu ngắn hạn → An toàn / Phòng thủ.',
          },
          {
            id: 'inv-bondfund',
            label: 'Chứng chỉ quỹ trái phiếu chất lượng cao / Trái phiếu Chính phủ',
            detail: 'Biến động thấp, hướng tới lãi suất ổn định nhỉnh hơn tiết kiệm',
            correctCategory: 'need',
            explanation:
              'Quỹ trái phiếu uy tín giúp giảm xóc cho danh mục → An toàn / Phòng thủ.',
          },
          {
            id: 'inv-etf',
            label: 'Quỹ chỉ số ETF cổ phiếu đầu ngành (như VN30 / VN100)',
            detail: 'Biến động mạnh theo thị trường ngắn hạn nhưng tăng trưởng tốt sau 5–10 năm',
            correctCategory: 'want',
            explanation:
              'Quỹ cổ phiếu mang lại tiềm năng tăng trưởng vượt lạm phát trong dài hạn → Tăng trưởng dài hạn.',
          },
          {
            id: 'inv-stock',
            label: 'Cổ phiếu doanh nghiệp tăng trưởng trên sàn chứng khoán',
            detail: 'Lợi nhuận tiềm năng cao nhưng đòi hỏi hiểu doanh nghiệp và chịu được biến động',
            correctCategory: 'want',
            explanation:
              'Cổ phiếu riêng lẻ thuộc nhóm tài sản tăng trưởng có độ biến động cao → Tăng trưởng dài hạn.',
          },
        ],
        summaryExplanation:
          'Kết hợp hài hòa giữa tài sản phòng thủ và tài sản tăng trưởng giúp danh mục của bạn vừa ngủ ngon mỗi tối vừa lớn mạnh theo thời gian.',
      },
    },
  },
  70: {
    lessonId: 'day-70',
    dayNumber: 70,
    stageId: 4,
    title: 'Cổ phiếu là gì? Tư duy làm "đồng chủ doanh nghiệp"',
    shortDescription: 'Thoát khỏi góc nhìn "đánh bạc xanh đỏ" để hiểu bản chất sở hữu doanh nghiệp.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu cổ phiếu là giấy chứng nhận quyền sở hữu một phần nhỏ của doanh nghiệp thực sự.',
        'Biết 2 nguồn lợi nhuận từ cổ phiếu: tăng giá cổ phiếu (lãi vốn) và cổ tức.',
        'Phân biệt giữa "đầu tư dài hạn" và "đầu cơ lướt sóng theo tin đồn".',
      ],
      paragraphs: [
        'Nhiều người nhìn bảng điện chứng khoán nhảy xanh đỏ mỗi giây liền tưởng cổ phiếu giống trò dự đoán may rủi. Thực chất, mỗi cổ phiếu đại diện cho một phần sở hữu của một doanh nghiệp có thật đang hoạt động ngoài đời — từ ngân hàng bạn gửi tiền, công ty bán lẻ bạn mua hàng, tới tập đoàn công nghệ bạn sử dụng dịch vụ.',
        'Trong ngắn hạn vài ngày hay vài tháng, giá cổ phiếu lên xuống mạnh theo tâm lý đám đông. Nhưng trong dài hạn 5–10 năm, giá cổ phiếu luôn đi theo kết quả kinh doanh và lợi nhuận thực của doanh nghiệp. Mua cổ phiếu không tìm hiểu công ty làm gì giống như góp vốn mở quán cùng người lạ mà không hỏi họ bán món gì.',
      ],
      exampleTitle: 'Ví dụ thực tế: Hai nguồn lợi nhuận của cổ đông',
      exampleBody:
        'Giả sử bạn mua 100 cổ phiếu của một doanh nghiệp sản xuất tiêu dùng tốt với giá 50.000 đ/cổ phiếu (vốn 5.000.000 đ). Trong năm, doanh nghiệp chia cổ tức tiền mặt 2.000 đ/cổ phiếu (bạn nhận 200.000 đ), và sau 3 năm làm ăn tăng trưởng, giá cổ phiếu tăng lên 68.000 đ/cổ phiếu.',
      vibeQuote: 'Đằng sau mỗi mã cổ phiếu là một doanh nghiệp thật — đừng mua chỉ vì nghe 3 chữ cái!',
      interaction: {
        type: 'quiz',
        prompt: 'Hai nguồn sinh lời chính khi bạn đầu tư vào cổ phiếu của một doanh nghiệp tốt là gì?',
        options: [
          {
            id: 'A',
            text: 'Chênh lệch tăng giá cổ phiếu theo tăng trưởng doanh nghiệp và Cổ tức (tiền mặt hoặc cổ phiếu) được chia từ lợi nhuận.',
          },
          {
            id: 'B',
            text: 'Tiền lãi cố định hằng tháng do sàn chứng khoán cam kết trả như sổ tiết kiệm.',
          },
          {
            id: 'C',
            text: 'Tiền thưởng khi giới thiệu thêm bạn bè mở tài khoản.',
          },
        ],
        correctOptionId: 'A',
        explanation:
          'Cổ đông kiếm lời từ sự tăng trưởng giá trị của doanh nghiệp (lãi vốn) và phần lợi nhuận chia lại (cổ tức). Cổ phiếu không bao giờ cam kết lãi suất cố định.',
      },
    },
  },
  71: {
    lessonId: 'day-71',
    dayNumber: 71,
    stageId: 4,
    title: 'Chứng chỉ quỹ mở & Quỹ ETF: Lựa chọn tinh gọn cho người mới bận rộn',
    shortDescription: 'Đầu tư ngay vào rổ 30–50 doanh nghiệp lớn chỉ từ vài trăm nghìn mỗi tháng.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu cách hoạt động của Quỹ mở (Mutual Fund) và Quỹ chỉ số ETF.',
        'Thấy rõ 3 lợi ích cho người mới: Đa dạng hóa tức thì, Tiết kiệm thời gian, Số vốn khởi đầu nhỏ.',
        'Biết kiểm tra các loại phí quan trọng của quỹ (phí quản lý, phí mua/bán).',
      ],
      paragraphs: [
        'Không phải sinh viên hay nhân viên văn phòng nào cũng có 2–3 tiếng mỗi ngày để đọc báo cáo tài chính doanh nghiệp. Chứng chỉ quỹ mở và Quỹ ETF ra đời chính cho nhóm này: thay vì tự chọn 1–2 cổ phiếu đầy rủi ro, bạn mua 1 chứng chỉ quỹ và lập tức gián tiếp sở hữu một "giỏ" gồm 20–50 doanh nghiệp hàng đầu nền kinh tế.',
        'Quỹ mở chủ động được điều hành bởi đội ngũ chuyên gia phân tích của công ty quản lý quỹ (được Ủy ban Chứng khoán Nhà nước cấp phép), còn Quỹ ETF mô phỏng sát một chỉ số thị trường (như rổ VN30, VN100) với mức phí quản lý thường rất thấp. Chỉ từ 100.000–500.000 đ bạn đã có thể bắt đầu tích sản.',
      ],
      exampleTitle: 'Ví dụ thực tế: Tích sản quỹ chỉ số thay vì đoán mã cổ phiếu',
      exampleBody:
        'Hải học ngành kỹ thuật và rất bận làm đồ án nên không có thời gian theo dõi bảng điện. Thay vì mua theo "phím hàng" trên hội nhóm, Hải chọn đầu tư đều đặn 1.000.000 đ/tháng vào một quỹ mở cổ phiếu uy tín để chuyên gia phân bổ vào hơn 30 doanh nghiệp lớn, giúp Hải toàn tâm học tập và làm nghề.',
      vibeQuote: 'Bận học bận làm thì chọn "giỏ" Chứng chỉ quỹ / ETF — vừa đa dạng vừa nhẹ đầu!',
      interaction: {
        type: 'quiz',
        prompt:
          'Ưu điểm lớn nhất của Quỹ mở / Quỹ ETF đối với sinh viên và người mới đi làm bận rộn là gì?',
        options: [
          {
            id: 'A',
            text: 'Đảm bảo giá chỉ có tăng mỗi ngày, không bao giờ giảm.',
          },
          {
            id: 'B',
            text: 'Tự động đa dạng hóa vào nhiều doanh nghiệp lớn với số vốn nhỏ, tiết kiệm thời gian theo dõi bảng điện.',
          },
          {
            id: 'C',
            text: 'Miễn hoàn toàn mọi loại rủi ro thị trường.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Quỹ mở và ETF vẫn biến động theo thị trường chung, nhưng giúp giảm mạnh rủi ro đặt cược sai vào 1 công ty đơn lẻ và cực kỳ phù hợp cho người bận rộn đầu tư dài hạn.',
      },
    },
  },
  72: {
    lessonId: 'day-72',
    dayNumber: 72,
    stageId: 4,
    title: 'Đa dạng hóa: Đừng bỏ tất cả trứng vào một giỏ',
    shortDescription: 'Giảm thiểu rủi ro mất trắng bằng cách phân bổ tài sản hợp lý.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu nguyên tắc đa dạng hóa (Diversification) ở cả cấp độ loại tài sản lẫn cấp độ ngành nghề.',
        'Nhận diện rủi ro "All-in" (dồn toàn bộ vốn vào một mã hoặc một kênh duy nhất).',
        'Biết cách đa dạng hóa vừa đủ gọn gàng, không dàn trải quá loãng.',
      ],
      paragraphs: [
        'Ngay cả những công ty từng rất lớn trên thế giới cũng có lúc gặp khủng hoảng không ai lường trước. Nếu bạn dồn 100% tiền tiết kiệm vào duy nhất 1 mã cổ phiếu hay 1 đồng coin, chỉ một biến cố bất ngờ có thể thổi bay 70%–90% thành quả nhiều năm.',
        'Đa dạng hóa nghĩa là chia tài sản vào nhiều nhóm không biến động giống hệt nhau: một phần gửi tiết kiệm/trái phiếu an toàn, một phần quỹ cổ phiếu đại diện nhiều ngành (ngân hàng, công nghệ, bán lẻ, tiêu dùng...), hoặc thêm một tỷ trọng nhỏ vàng phòng thủ. Khi một mảng gặp khó, các mảng khác giúp giữ nhịp ổn định cho toàn bộ danh mục.',
      ],
      exampleTitle: 'Ví dụ thực tế: Danh mục 100% một mã vs Danh mục phân bổ',
      exampleBody:
        'Hai người cùng có 20.000.000 đ. Người 1 dồn 100% vào một cổ phiếu bất động sản nghe đồn sắp tăng mạnh và mất 60% khi doanh nghiệp gặp rắc rối dòng tiền. Người 2 giữ 10 triệu quỹ dự phòng tiết kiệm, 7 triệu quỹ cổ phiếu đa ngành và 3 triệu quỹ trái phiếu — dù thị trường biến động, tổng tài sản vẫn rất vững vàng.',
      vibeQuote: 'Chia trứng ra vài giỏ chắc chắn — rơi một quả cũng chẳng vỡ cả bữa sáng!',
      interaction: {
        type: 'quiz',
        prompt: 'Cách nào dưới đây thể hiện nguyên tắc ĐA DẠNG HÓA đúng nghĩa?',
        options: [
          {
            id: 'A',
            text: 'Mua 4 mã cổ phiếu nhưng cả 4 mã đều thuộc cùng một ngành có rủi ro giống hệt nhau.',
          },
          {
            id: 'B',
            text: 'Phân bổ hợp lý giữa tài sản an toàn (tiết kiệm/trái phiếu) và tài sản tăng trưởng trải rộng nhiều ngành nghề khác nhau.',
          },
          {
            id: 'C',
            text: 'Dồn toàn bộ 100% tiền có được vào 1 kênh đang tăng nóng nhất tháng này.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Đa dạng hóa thực sự là kết hợp các lớp tài sản và ngành nghề có mức tương quan thấp, giúp bảo vệ danh mục khi một lĩnh vực gặp chu kỳ suy giảm.',
      },
    },
  },
  73: {
    lessonId: 'day-73',
    dayNumber: 73,
    stageId: 4,
    title: 'Trung bình giá định kỳ (DCA): Vũ khí đánh bại tâm lý đoán đỉnh – bắt đáy',
    shortDescription: 'Đầu tư một số tiền cố định đều đặn mỗi tháng bất kể thị trường tăng hay giảm.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu cơ chế Trung bình giá định kỳ (Dollar-Cost Averaging – DCA).',
        'Tính được giá vốn trung bình khi mua đều đặn qua các tháng giá lên xuống khác nhau.',
        'Loại bỏ căng thẳng đoán thị trường và biến đầu tư thành thói quen tự động.',
      ],
      paragraphs: [
        'Ngay cả các chuyên gia Phố Wall cũng không thể dự đoán chính xác ngày mai thị trường tăng hay giảm. Chiến lược Trung bình giá (DCA) giải quyết triệt để bài toán này: bạn cam kết đầu tư MỘT SỐ TIỀN CỐ ĐỊNH vào một ngày cố định hằng tháng (ví dụ 1.000.000 đ vào ngày mùng 5 mỗi tháng) vào một quỹ uy tín.',
        'Điểm kỳ diệu của DCA là: khi giá thị trường cao, 1.000.000 đ mua được ít chứng chỉ quỹ hơn; khi giá thị trường giảm, cùng 1.000.000 đ đó tự động mua được NHIỀU chứng chỉ quỹ hơn! Nhờ vậy, giá vốn trung bình của bạn được kéo xuống thấp mà không cần thức đêm canh biểu đồ.',
      ],
      exampleTitle: 'Bài toán thực tế: 2 tháng đầu tư DCA 1.000.000 đ/tháng',
      exampleBody:
        'Tháng 1 giá chứng chỉ quỹ là 20.000 đ → với 1.000.000 đ bạn mua được 50 chứng chỉ. Tháng 2 thị trường giảm còn 10.000 đ → với 1.000.000 đ bạn mua được 100 chứng chỉ! Tổng cộng bạn đã bỏ 2.000.000 đ và sở hữu 150 chứng chỉ.',
      vibeQuote: 'Đều đặn DCA mỗi tháng — thị trường giảm lại là mùa sale để gom thêm!',
      interaction: {
        type: 'calculation',
        prompt:
          'Sau 2 tháng DCA như ví dụ trên, bạn có tổng cộng 150 chứng chỉ quỹ với tổng vốn 2.000.000 đ. Nếu sang Tháng 3 giá chỉ cần hồi nhẹ lên 16.000 đ/chứng chỉ (vẫn thấp hơn giá Tháng 1!), tổng giá trị danh mục của bạn là bao nhiêu?',
        formulaHint: 'Gợi ý phép tính: 150 chứng chỉ × 16.000 đ',
        options: [
          { id: 'opt-1800k', label: '1.800.000 đ', value: 1800000 },
          { id: 'opt-2000k', label: '2.000.000 đ', value: 2000000 },
          { id: 'opt-2400k', label: '2.400.000 đ', value: 2400000 },
          { id: 'opt-3000k', label: '3.000.000 đ', value: 3000000 },
        ],
        correctValue: 2400000,
        explanation:
          'Chính xác: 150 × 16.000 đ = 2.400.000 đ (lãi ngay 400.000 đ tức +20% dù giá vẫn thấp hơn lúc bạn mua tháng đầu!). Đó là sức mạnh kỷ luật của DCA trên các tài sản dài hạn uy tín.',
      },
    },
  },
  74: {
    lessonId: 'day-74',
    dayNumber: 74,
    stageId: 4,
    title: 'Trái phiếu và Quỹ trái phiếu: Hiểu đúng trước khi chọn',
    shortDescription: 'Phân biệt trái phiếu Chính phủ, trái phiếu doanh nghiệp an toàn và bẫy lãi cao rủi ro.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu bản chất trái phiếu là một hợp đồng cho tổ chức phát hành vay tiền có kỳ hạn và lãi suất.',
        'Phân biệt mức độ an toàn giữa Trái phiếu Chính phủ/Ngân hàng và Trái phiếu doanh nghiệp rủi ro cao.',
        'Biết vì sao người mới nên tiếp cận qua Quỹ trái phiếu uy tín thay vì mua lẻ 1 trái phiếu doanh nghiệp.',
      ],
      paragraphs: [
        'Khi mua trái phiếu, bạn đóng vai trò là CHỦ NỢ cho Chính phủ hoặc doanh nghiệp vay vốn và nhận lãi định kỳ cùng tiền gốc vào ngày đáo hạn. Khác với tiền gửi tiết kiệm có bảo hiểm tiền gửi và giám sát chặt của ngân hàng, trái phiếu doanh nghiệp phụ thuộc hoàn toàn vào khả năng trả nợ của chính doanh nghiệp đó.',
        'Bài học lớn trên thị trường những năm gần đây: tuyệt đối KHÔNG bị nhân viên tư vấn thuyết phục chuyển sổ tiết kiệm sang mua trái phiếu doanh nghiệp riêng lẻ chỉ vì thấy lãi suất cao hơn 3%–4% mà không hiểu rõ rủi ro mất khả năng thanh toán. Nếu muốn đầu tư phân khúc này, nhà đầu tư cá nhân nhỏ lẻ nên tìm hiểu các Quỹ mở trái phiếu đại chúng minh bạch do tổ chức lớn quản lý.',
      ],
      exampleTitle: 'Ví dụ thực tế: Đọc kỹ giấy tờ trước khi ký tại quầy ngân hàng',
      exampleBody:
        'Khi đi gửi tiết kiệm, nếu được giới thiệu một sản phẩm "lãi cao hơn sổ tiết kiệm 3%/năm", hãy hỏi thẳng 2 câu: "Đây là sổ tiết kiệm ngân hàng hay trái phiếu doanh nghiệp/bảo hiểm liên kết đầu tư?" và "Nếu tôi cần rút sớm trước hạn thì điều kiện thế nào?".',
      vibeQuote: 'Trái phiếu KHÔNG phải sổ tiết kiệm — luôn hỏi kỹ bản chất sản phẩm trước khi ký!',
      interaction: {
        type: 'quiz',
        prompt: 'Điểm khác biệt cốt lõi giữa Tiền gửi tiết kiệm ngân hàng và Trái phiếu doanh nghiệp là gì?',
        options: [
          {
            id: 'A',
            text: 'Hai sản phẩm hoàn toàn giống nhau, chỉ khác tên gọi.',
          },
          {
            id: 'B',
            text: 'Trái phiếu doanh nghiệp có rủi ro doanh nghiệp chậm/mất khả năng trả nợ và thanh khoản bán lại thấp hơn sổ tiết kiệm ngân hàng.',
          },
          {
            id: 'C',
            text: 'Trái phiếu doanh nghiệp luôn an toàn hơn tiền gửi ngân hàng.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Trái phiếu doanh nghiệp không phải tiền gửi tiết kiệm; lãi suất cao hơn luôn đi kèm rủi ro tín dụng và rủi ro thanh khoản cao hơn.',
      },
    },
  },
  75: {
    lessonId: 'day-75',
    dayNumber: 75,
    stageId: 4,
    title: 'Vàng trong danh mục cá nhân: Khi nào nên mua và mua loại nào?',
    shortDescription: 'Hiểu đúng vai trò phòng thủ của vàng và tránh mất tiền vì chênh lệch mua – bán.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu vai trò của vàng là kênh giữ giá trị phòng thủ (thường chiếm 5%–15% danh mục), không phải kênh lướt sóng ngắn hạn.',
        'Phân biệt chênh lệch mua–bán giữa vàng nhẫn trơn 9999, vàng miếng và vàng trang sức.',
        'Tránh sai lầm mua vàng trang sức có tiền công cao để tích lũy.',
      ],
      paragraphs: [
        'Người Việt có truyền thống tích trữ vàng rất lâu đời vì vàng giữ giá trị tốt khi lạm phát tăng cao hoặc kinh tế thế giới bất ổn. Tuy nhiên, nếu dùng vàng để "lướt sóng vài tuần", bạn rất dễ lỗ ngay lập tức vì chênh lệch giữa giá tiệm bán ra và mua vào (spread) thường từ vài trăm nghìn đến vài triệu đồng mỗi lượng.',
        'Nếu chọn tích lũy vàng dài hạn (trên 2–3 năm), nên ưu tiên vàng nhẫn trơn 9999 ép vỉ tại thương hiệu uy tín (giữ hóa đơn rõ ràng) vì ít bị mất tiền công chế tác như vàng trang sức, và chỉ phân bổ một tỷ trọng vừa phải trong tổng tài sản.',
      ],
      exampleTitle: 'Bài toán thực tế: Chênh lệch mua – bán của vàng trang sức',
      exampleBody:
        'Một chiếc dây chuyền vàng có giá mua 8.000.000 đ trong đó đã gồm 1.200.000 đ tiền công chế tác. Nếu tuần sau mang ra bán lại khi giá vàng chưa đổi, bạn lập tức mất toàn bộ 1.200.000 đ tiền công cộng thêm chênh lệch mua–bán.',
      vibeQuote: 'Mua trang sức để đeo cho đẹp thì vui, còn để tích lũy thì nhớ né tiền công cao nhé!',
      interaction: {
        type: 'quiz',
        prompt:
          'Nếu muốn tích lũy một phần nhỏ tài sản bằng vàng vật chất cho mục tiêu dài hạn, lựa chọn nào tối ưu chi phí hơn?',
        options: [
          {
            id: 'A',
            text: 'Vàng trang sức thiết kế cầu kỳ có tiền công chế tác cao.',
          },
          {
            id: 'B',
            text: 'Vàng nhẫn trơn 9999 tại thương hiệu uy tín có hóa đơn chứng từ, giữ dài hạn và chênh lệch mua–bán thấp.',
          },
          {
            id: 'C',
            text: 'Vay thẻ tín dụng mua vàng vào ngày giá lập đỉnh vì sợ hết hàng.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Vàng nhẫn trơn 9999 không tốn tiền công chế tác cao như trang sức và dễ thanh khoản theo từng phân/chỉ, phù hợp hơn nhiều cho mục đích tích lũy dài hạn.',
      },
    },
  },
  76: {
    lessonId: 'day-76',
    dayNumber: 76,
    stageId: 4,
    title: 'Kiểm soát tâm lý đầu tư: FOMO và Hoảng loạn bán tháo',
    shortDescription: 'Kẻ thù lớn nhất của lợi nhuận không phải thị trường, mà là cảm xúc của chính ta.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Nhận diện vòng lặp tâm lý chết người: "Thấy tăng nóng thì FOMO mua đỉnh – Thấy giảm sâu thì sợ hãi bán đáy".',
        'Hiểu cách giảm nhiễu thông tin từ các hội nhóm "phím lệnh" trên mạng xã hội.',
        'Xây dựng nguyên tắc viết sẵn kịch bản đầu tư trước khi xuống tiền.',
      ],
      paragraphs: [
        'Nghiên cứu tài chính hành vi cho thấy phần đông nhà đầu tư cá nhân đạt lợi nhuận thấp hơn chính quỹ mà họ mua — đơn giản vì họ đổ tiền vào lúc thị trường đã tăng nóng rực trên báo đài (do FOMO), rồi hoảng loạn rút sạch ra lúc thị trường điều chỉnh giảm 20% (do sợ hãi).',
        'Để giữ cái đầu lạnh: (1) Không mở app chứng khoán kiểm tra giá 20 lần mỗi ngày nếu bạn đang đầu tư cho 5–10 năm tới; (2) Rời khỏi các hội nhóm khoe lãi ảo hàng trăm phần trăm; (3) Ghi lại lý do mua ngay lúc bình tĩnh để đọc lại mỗi khi thị trường rung lắc.',
      ],
      exampleTitle: 'Ví dụ thực tế: Cú điều chỉnh 18% của thị trường',
      exampleBody:
        'Khi quỹ cổ phiếu giảm 18% trong một quý do tin tức kinh tế vĩ mô, Minh hoảng loạn bán sạch và chốt lỗ thật. Ngược lại, Linh vẫn giữ nguyên lịch DCA 1.000.000 đ/tháng vì mục tiêu của Linh là 7 năm nữa; 18 tháng sau thị trường hồi phục và danh mục của Linh tăng trưởng vượt trội.',
      vibeQuote: 'Thị trường lên xuống là chuyện bình thường — đừng để cảm xúc bấm nút bán hộ bạn!',
      interaction: {
        type: 'quiz',
        prompt:
          'Bạn đang tích sản dài hạn 5 năm vào một quỹ chỉ số uy tín bằng tiền nhàn rỗi. Đột nhiên thị trường giảm 15% trong 2 tháng. Phản ứng nào thể hiện bản lĩnh nhà đầu tư trưởng thành?',
        options: [
          {
            id: 'A',
            text: 'Bán tháo toàn bộ ngay lập tức để thoát khỏi cảm giác nhìn số đỏ.',
          },
          {
            id: 'B',
            text: 'Giữ bình tĩnh, kiểm tra lại mục tiêu 5 năm của mình và duy trì kế hoạch DCA đều đặn trong khả năng.',
          },
          {
            id: 'C',
            text: 'Vay nóng thêm tiền để đánh cược gấp 5 lần gỡ lỗ trong tuần này.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Với quỹ chỉ số đại diện nền kinh tế và tiền nhàn rỗi dài hạn, biến động 15% là điều bình thường. Giữ kỷ luật kế hoạch giúp bạn tránh bán đáy và mua được giá tốt hơn.',
      },
    },
  },
  77: {
    lessonId: 'day-77',
    dayNumber: 77,
    stageId: 4,
    title: 'Đòn bẩy tài chính (Margin / Futures): Con dao hai lưỡi với người mới',
    shortDescription: 'Hiểu vì sao vay tiền để đầu tư có thể thổi bay tài khoản nhanh gấp 10 lần.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu cơ chế đòn bẩy (Margin / Futures): khuếch đại cả lợi nhuận LẪN thua lỗ.',
        'Tính được mức lỗ khi dùng đòn bẩy cao nếu giá chỉ giảm nhẹ.',
        'Đặt nguyên tắc bất di bất dịch cho người mới: KHÔNG dùng đòn bẩy, KHÔNG vay tiền đi đầu tư.',
      ],
      paragraphs: [
        'Đòn bẩy tài chính cho phép bạn bỏ 1 đồng vốn nhưng điều khiển tài sản trị giá 2 đồng, 5 đồng, thậm chí 20 đồng bằng tiền vay từ công ty chứng khoán hoặc sàn giao dịch. Nghe thì rất hấp dẫn vì giá tăng 10% là bạn lời gấp nhiều lần — nhưng mặt trái cực kỳ tàn khốc.',
        'Nếu bạn dùng đòn bẩy x10, chỉ cần giá đi ngược chiều đúng 10% là toàn bộ 100% vốn của bạn lập tức bị thanh lý ("cháy tài khoản"), không còn cơ hội chờ thị trường hồi phục. Chưa kể bạn phải chịu lãi vay margin hằng ngày. Với người mới, tuyệt đối chỉ đầu tư bằng tiền thật của chính mình (đòn bẩy x1).',
      ],
      exampleTitle: 'Bài toán thực tế: Cháy sạch 5.000.000 đ với đòn bẩy x5',
      exampleBody:
        'Một người bỏ 5.000.000 đ dùng đòn bẩy x5 để mua vị thế trị giá 25.000.000 đ. Chỉ cần giá tài sản giảm 20% (mất 5.000.000 đ trên tổng 25.000.000 đ), toàn bộ vốn gốc 5.000.000 đ đã bốc hơi sạch 100%!',
      vibeQuote: 'Đòn bẩy giống xe đua F1 — tay lái mới cầm vô lăng là đâm tường ngay!',
      interaction: {
        type: 'calculation',
        prompt:
          'Nếu bạn dùng 10.000.000 đ vốn tự có kèm đòn bẩy x5 (tổng giá trị vị thế 50.000.000 đ) và giá tài sản giảm 10%, số tiền bạn bị LỖ trên vốn tự có là bao nhiêu?',
        formulaHint: 'Gợi ý phép tính: 50.000.000 đ × 10%',
        options: [
          { id: 'opt-1m', label: '1.000.000 đ (lỗ 10% vốn)', value: 1000000 },
          { id: 'opt-2500k', label: '2.500.000 đ (lỗ 25% vốn)', value: 2500000 },
          { id: 'opt-5m', label: '5.000.000 đ (lỗ 50% vốn)', value: 5000000 },
          { id: 'opt-10m', label: '10.000.000 đ (lỗ 100% vốn)', value: 10000000 },
        ],
        correctValue: 5000000,
        explanation:
          'Chính xác: Giá chỉ giảm 10% nhưng với đòn bẩy x5 bạn đã mất ngay 5.000.000 đ — tức bốc hơi MỘT NỬA số vốn gốc! Người mới hãy nói KHÔNG tuyệt đối với đòn bẩy và vay tiền đầu tư.',
      },
    },
  },
  78: {
    lessonId: 'day-78',
    dayNumber: 78,
    stageId: 4,
    title: 'Nhận diện lừa đảo đầu tư: Sàn giả, hội nhóm "thầy đọc lệnh" và Ponzi',
    shortDescription: 'Trang bị radar phát hiện nhanh 5 chiêu trò lừa đảo đầu tư phổ biến nhất.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Nhận diện mô hình đa cấp tài chính / Ponzi lấy tiền người sau trả lãi người trước.',
        'Cảnh giác với app đầu tư cài ngoài kho ứng dụng, sàn Forex/BO trái phép và nhóm Telegram khoe xe sang.',
        'Biết cách kiểm tra tính pháp lý của tổ chức tài chính tại Việt Nam trước khi chuyển tiền.',
      ],
      paragraphs: [
        'Mỗi năm hàng nghìn bạn trẻ mất sạch tiền tích góp vì những cái bẫy được ngụy trang cực kỳ chuyên nghiệp: nhóm Telegram có "chuyên gia đọc lệnh bao thắng", ứng dụng giao dịch cổ phiếu/vàng giả mạo logo công ty chứng khoán lớn, hay sàn quyền chọn nhị phân (BO) khoe lãi mỗi tối.',
        'Bẫy chung của tất cả mô hình này là: ban đầu cho bạn nạp 1–2 triệu và rút lời vài trăm nghìn rất dễ để tạo niềm tin; đến khi bạn nạp toàn bộ tiền tiết kiệm hoặc vay mượn nạp thêm, hệ thống lập tức báo "lỗi tài khoản, cần đóng 20% phí thuế để rút tiền" và biến mất. Luôn kiểm tra giấy phép chính thức từ Ngân hàng Nhà nước hoặc Ủy ban Chứng khoán Nhà nước!',
      ],
      exampleTitle: 'Ví dụ thực tế: Cái bẫy "đóng phí giải băng để rút lợi nhuận"',
      exampleBody:
        'Một sinh viên nạp 3.000.000 đ vào app "đầu tư vàng quốc tế" tải từ đường link lạ. Màn hình app hiển thị số dư ảo tăng lên 9.000.000 đ, nhưng khi bấm rút, app đòi chuyển thêm 2.000.000 đ "phí xác minh thuế". Đây 100% là kịch bản lừa đảo — các tổ chức hợp pháp không bao giờ bắt nộp thêm tiền ngoài để rút tiền của chính bạn.',
      vibeQuote: 'Thầy nào có công thức bao thắng mỗi ngày thì thầy tự giàu rồi, đâu cần rủ bạn nạp tiền!',
      interaction: {
        type: 'classification',
        prompt:
          'Hãy phân loại 4 đặc điểm dưới đây thành "Kênh đầu tư hợp pháp" hoặc "Cảnh báo lừa đảo đầu tư":',
        categoryALabel: 'Kênh hợp pháp',
        categoryBLabel: 'Cảnh báo lừa đảo',
        items: [
          {
            id: 'scam-ssc',
            label: 'Công ty chứng khoán / Công ty quản lý quỹ có giấy phép của Ủy ban Chứng khoán Nhà nước',
            detail: 'Nộp/rút tiền minh bạch qua tài khoản ngân hàng định danh chính chủ',
            correctCategory: 'need',
            explanation:
              'Tổ chức được cấp phép và giám sát bởi cơ quan quản lý Nhà nước → Kênh hợp pháp.',
          },
          {
            id: 'scam-risk',
            label: 'Tài liệu quỹ công bố minh bạch cả lịch sử lãi lẫn năm lỗ và không cam kết lợi nhuận cố định',
            detail: 'Tôn trọng sự thật về biến động thị trường',
            correctCategory: 'need',
            explanation:
              'Minh bạch rủi ro và không hứa hẹn lợi nhuận cố định là chuẩn mực chuyên nghiệp → Kênh hợp pháp.',
          },
          {
            id: 'scam-vip',
            label: 'Nhóm kín "chuyên gia đọc lệnh bao lời 5%/ngày", yêu cầu chuyển tiền vào STK cá nhân lạ',
            detail: 'Tải app từ file cài đặt ngoài App Store / Google Play',
            correctCategory: 'want',
            explanation:
              'Chuyển tiền vào tài khoản cá nhân và hứa bao lời mỗi ngày là dấu hiệu lừa đảo chắc chắn → Cảnh báo lừa đảo.',
          },
          {
            id: 'scam-tax',
            label: 'App hiển thị lãi gấp 3 nhưng bắt nạp thêm 20% "phí thuế / phí mở khóa" mới cho rút tiền',
            detail: 'Kịch bản chiếm đoạt tiền nối tiếp',
            correctCategory: 'want',
            explanation:
              'Yêu cầu nạp thêm tiền mới cho rút là chiêu lừa đảo kinh điển → Cảnh báo lừa đảo.',
          },
        ],
        summaryExplanation:
          'Kiểm chứng pháp lý trước khi chuyển 1 đồng nào sẽ giúp bạn bảo vệ trọn vẹn công sức lao động của bản thân và gia đình.',
      },
    },
  },
  79: {
    lessonId: 'day-79',
    dayNumber: 79,
    stageId: 4,
    title: 'Thuế thu nhập cá nhân (TNCN) cơ bản cho người đi làm',
    shortDescription: 'Hiểu giảm trừ gia cảnh, thuế lũy tiến và quyết toán thuế để không bỡ ngỡ khi nhận lương.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu khái niệm thu nhập chịu thuế, bảo hiểm bắt buộc và mức giảm trừ gia cảnh bản thân.',
        'Hiểu bản chất biểu thuế lũy tiến từng phần (chỉ phần vượt ngưỡng mới tính bậc thuế cao hơn).',
        'Biết lưu chứng từ khấu trừ thuế 10% khi làm việc tự do/thực tập để làm hoàn thuế cuối năm.',
      ],
      paragraphs: [
        'Khi bắt đầu đi thực tập hoặc đi làm chính thức, bạn sẽ nghe tới cụm từ "Thuế TNCN" và "Giảm trừ gia cảnh". Hiểu đơn giản: bạn KHÔNG bị đánh thuế trên toàn bộ tiền lương. Trước khi tính thuế, thu nhập được trừ đi bảo hiểm bắt buộc (10,5%) và khoản giảm trừ gia cảnh cho bản thân (hiện là 11.000.000 đ/tháng theo quy định hiện hành, và có thể cập nhật theo luật thuế từng thời kỳ) cùng người phụ thuộc nếu có.',
        'Một lưu ý cực hữu ích cho sinh viên làm cộng tác viên/freelance: khi nhận khoản thù lao vãng lai từ 2.000.000 đ/lần trở lên không ký hợp đồng dài hạn, doanh nghiệp thường khấu trừ tạm 10% thuế TNCN. Nếu tổng thu nhập cả năm của bạn chưa tới mức phải đóng thuế, hãy giữ chứng từ khấu trừ thuế để làm thủ tục HOÀN THUẾ vào đầu năm sau và nhận lại khoản tiền này!',
      ],
      exampleTitle: 'Ví dụ thực tế: Sinh viên làm cộng tác viên được hoàn thuế TNCN',
      exampleBody:
        'Trong năm, Khôi làm cộng tác viên viết nội dung 6 lần, mỗi lần nhận 3.000.000 đ và bị khấu trừ tạm 10% (300.000 đ/lần, tổng 1.800.000 đ cả năm). Vì tổng thu nhập cả năm của Khôi chỉ 18.000.000 đ (thấp hơn rất nhiều ngưỡng giảm trừ bản thân), Khôi lưu đầy đủ chứng từ khấu trừ điện tử và nộp hồ sơ quyết toán hoàn thuế qua eTax Mobile để nhận lại đủ 1.800.000 đ.',
      vibeQuote: 'Hiểu luật thuế không những giúp bạn sống chuẩn mà còn tránh bỏ quên tiền hoàn thuế!',
      interaction: {
        type: 'quiz',
        prompt:
          'Sinh viên đi làm cộng tác viên bị công ty khấu trừ tạm 10% thuế TNCN cho các lần nhận thù lao ≥ 2 triệu, nhưng tổng thu nhập cả năm thấp hơn mức giảm trừ bản thân. Bạn có thể làm gì?',
        options: [
          {
            id: 'A',
            text: 'Chấp nhận mất hẳn số tiền đó vì đã trừ rồi không lấy lại được.',
          },
          {
            id: 'B',
            text: 'Yêu cầu công ty cấp chứng từ khấu trừ thuế TNCN và thực hiện quyết toán hoàn thuế theo quy định vào năm sau.',
          },
          {
            id: 'C',
            text: 'Không cần quan tâm đến mã số thuế cá nhân cho tới tuổi 30.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Khoản khấu trừ 10% chỉ là tạm thu. Nếu cả năm chưa đến ngưỡng chịu thuế, bạn hoàn toàn có quyền giữ chứng từ khấu trừ để làm thủ tục hoàn thuế hợp pháp.',
      },
    },
  },
  80: {
    lessonId: 'day-80',
    dayNumber: 80,
    stageId: 4,
    title: 'BHXH và Bảo vệ thu nhập: Hiểu quyền lợi dài hạn của người lao động',
    shortDescription: 'Biết rõ 10,5% tiền bảo hiểm trừ trên bảng lương thực sự đi đâu và bảo vệ bạn thế nào.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu 3 thành phần trong 10,5% bảo hiểm bắt buộc: 8% BHXH, 1,5% BHYT, 1% BHTN.',
        'Nhận ra khoản đóng góp lớn hơn (~21,5%) mà doanh nghiệp đóng thêm cho quyền lợi của bạn.',
        'Cân nhắc cẩn trọng tác động dài hạn trước quyết định rút BHXH một lần.',
      ],
      paragraphs: [
        'Khi nhìn bảng lương đầu tiên bị trừ 10,5% bảo hiểm bắt buộc, nhiều bạn trẻ thấy xót tiền. Nhưng thực tế, song song với 10,5% bạn đóng, doanh nghiệp phải đóng thêm khoảng 21,5% trên mức lương đóng bảo hiểm cho bạn — nghĩa là bạn đang được hưởng một hệ thống an sinh lớn gấp 3 lần số tiền tự trích.',
        'Hệ thống này bảo vệ bạn qua 3 lớp: BHYT chăm lo khám chữa bệnh, Bảo hiểm thất nghiệp (BHTN) trợ cấp khi tạm mất việc, và Bảo hiểm xã hội (BHXH) hỗ trợ ốm đau, thai sản và lương hưu tuổi già. Hãy cài ứng dụng VssID để thường xuyên kiểm tra xem công ty có đóng đủ bảo hiểm cho mình không.',
      ],
      exampleTitle: 'Bài toán thực tế: 10,5% trên mức lương đóng bảo hiểm 10.000.000 đ',
      exampleBody:
        'Với mức lương làm căn cứ đóng bảo hiểm là 10.000.000 đ/tháng, người lao động trích 8% BHXH (800.000 đ), 1,5% BHYT (150.000 đ) và 1% BHTN (100.000 đ) — tổng cộng 1.050.000 đ/tháng, trong khi doanh nghiệp đóng thêm hơn 2.150.000 đ cho các quỹ quyền lợi của bạn.',
      vibeQuote: 'Cài VssID để tự theo dõi sổ BHXH của mình — quyền lợi của bạn phải do bạn nắm rõ!',
      interaction: {
        type: 'calculation',
        prompt:
          'Với mức lương đóng bảo hiểm bắt buộc là 10.000.000 đ/tháng và tỷ lệ người lao động đóng là 10,5% (8% BHXH + 1,5% BHYT + 1% BHTN), tổng số tiền bảo hiểm khấu trừ từ lương mỗi tháng là bao nhiêu?',
        formulaHint: 'Gợi ý phép tính: 10.000.000 đ × 10,5%',
        options: [
          { id: 'opt-800k', label: '800.000 đ', value: 800000 },
          { id: 'opt-1000k', label: '1.000.000 đ', value: 1000000 },
          { id: 'opt-1050k', label: '1.050.000 đ', value: 1050000 },
          { id: 'opt-1500k', label: '1.500.000 đ', value: 1500000 },
        ],
        correctValue: 1050000,
        explanation:
          'Chính xác: 10.000.000 đ × 10,5% = 1.050.000 đ/tháng. Hiểu đúng cấu trúc bảng lương giúp bạn dễ dàng đối chiếu thu nhập thực nhận và đàm phán lương minh bạch.',
      },
    },
  },
  81: {
    lessonId: 'day-81',
    dayNumber: 81,
    stageId: 4,
    title: 'Đa dạng nguồn thu nhập: Xây thêm "chân kiềng" cho chiếc ví',
    shortDescription: 'Giảm rủi ro phụ thuộc vào một nguồn lương duy nhất một cách bền vững.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Phân biệt Thu nhập chủ động (đổi thời gian/kỹ năng lấy tiền) và Thu nhập thụ động/bán thụ động.',
        'Biết cách xây nguồn thu thứ hai dựa trên chính chuyên môn đang học thay vì chạy theo việc vặt kiệt sức.',
        'Tránh cái bẫy "chạy nhiều job phụ làm hỏng công việc chính và sức khỏe".',
      ],
      paragraphs: [
        'Tiết kiệm có giới hạn sàn (bạn không thể giảm chi phí ăn ở xuống 0 đồng), nhưng thu nhập thì có tiềm năng tăng trưởng rất rộng. Tuy nhiên, sai lầm của nhiều bạn trẻ là làm thêm dàn trải những công việc lặp đi lặp lại không tăng kỹ năng, đến mức kiệt sức và tụt điểm học tập.',
        'Cách xây nguồn thu phụ thông minh nhất là "tận dụng kỹ năng lõi": học IT có thể làm dự án nhỏ/trợ giảng, giỏi ngoại ngữ có thể dạy kèm hoặc biên dịch, học thiết kế/marketing có thể nhận job cộng tác. Và song song đó, phần tiền tiết kiệm đem đi đầu tư định kỳ sẽ dần tạo thành dòng thu nhập thụ động nuôi lớn tương lai.',
      ],
      exampleTitle: 'Ví dụ thực tế: Chọn 1 việc phụ bổ trợ nghề chính',
      exampleBody:
        'Yến học ngành Thiết kế đồ họa. Thay vì nhận 2 ca phục vụ khuya làm ảnh hưởng sức khỏe, Yến nhận thiết kế slide và poster cho các câu lạc bộ và shop nhỏ 8 tiếng/tuần. Yến vừa có thêm 2.500.000 đ/tháng, vừa có sản phẩm thật đưa vào hồ sơ xin việc (portfolio).',
      vibeQuote: 'Làm thêm giỏi nhất là công việc vừa mang lại tiền, vừa nâng cấp CV của bạn!',
      interaction: {
        type: 'quiz',
        prompt:
          'Khi muốn tạo thêm nguồn thu nhập phụ trong giai đoạn sinh viên / mới đi làm, tiêu chí nào nên được ưu tiên hàng đầu?',
        options: [
          {
            id: 'A',
            text: 'Nhận càng nhiều việc càng tốt kể cả phải thức trắng đêm và bỏ học trên lớp.',
          },
          {
            id: 'B',
            text: 'Ưu tiên công việc hợp pháp có liên quan hoặc bổ trợ cho kỹ năng nghề nghiệp chính, đảm bảo sức khỏe và tiến độ học tập.',
          },
          {
            id: 'C',
            text: 'Tham gia các công việc online yêu cầu đóng tiền cọc trước để nhận hoa hồng cao.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Nguồn thu phụ gắn với chuyên môn mang lại "lợi ích kép": vừa có tiền ngay hôm nay vừa tích lũy kinh nghiệm giúp nhảy bậc lương mạnh sau khi ra trường.',
      },
    },
  },
  82: {
    lessonId: 'day-82',
    dayNumber: 82,
    stageId: 4,
    title: 'Lạm phát lối sống (Lifestyle Inflation): Vì sao lương tăng nhưng vẫn hết tiền?',
    shortDescription: 'Kiểm soát cơn cám dỗ nâng cấp mọi thứ ngay khi vừa được tăng lương.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu hiện tượng Lạm phát lối sống (Lifestyle Inflation / Lifestyle Creep).',
        'Áp dụng quy tắc "50/50 khi tăng lương": dùng một nửa phần tăng để cải thiện chất lượng sống, một nửa tăng tỷ lệ tích lũy.',
        'Tính được khoản tích lũy tăng thêm mỗi năm nhờ kiểm soát lạm phát lối sống.',
      ],
      paragraphs: [
        'Bạn có từng thắc mắc vì sao hồi sinh viên sống với 4 triệu vẫn ổn, nhưng khi ra trường lương 12 triệu rồi 18 triệu vẫn thấy cuối tháng vừa hết sạch? Thủ phạm mang tên Lạm phát lối sống: lương tăng tới đâu, phòng trọ rộng hơn, cà phê đắt hơn, quần áo xịn hơn và đồ công nghệ cũng tự động nâng cấp tới đó.',
        'Bạn hoàn toàn xứng đáng tận hưởng thành quả lao động khi lương tăng — nhưng hãy áp dụng Quy tắc 50/50: mỗi khi thu nhập tăng thêm, chỉ dùng tối đa 50% phần tăng đó để nâng cấp cuộc sống, và tự động đưa 50% còn lại vào quỹ tiết kiệm/đầu tư. Bạn vừa thấy đời sống sướng hơn rõ rệt, vừa tăng tốc tự do tài chính.',
      ],
      exampleTitle: 'Bài toán thực tế: Tăng lương từ 9.000.000 đ lên 13.000.000 đ',
      exampleBody:
        'Sau một năm cố gắng, Phúc được tăng lương thực nhận thêm 4.000.000 đ/tháng (từ 9 triệu lên 13 triệu). Áp dụng quy tắc 50/50, Phúc dùng 2.000.000 đ để ăn uống chất lượng hơn và tự động nâng mức đầu tư hàng tháng thêm 2.000.000 đ.',
      vibeQuote: 'Lương tăng nhớ chia đôi niềm vui: nửa cho hiện tại, nửa gửi tặng tương lai!',
      interaction: {
        type: 'calculation',
        prompt:
          'Khi Phúc tăng lương thêm 4.000.000 đ/tháng và áp dụng quy tắc 50/50 (trích thêm 2.000.000 đ/tháng vào tích lũy), chỉ riêng phần tăng thêm này sau 1 năm (12 tháng) giúp Phúc tích lũy thêm bao nhiêu?',
        formulaHint: 'Gợi ý phép tính: 2.000.000 đ × 12 tháng',
        options: [
          { id: 'opt-12m', label: '12.000.000 đ', value: 12000000 },
          { id: 'opt-18m', label: '18.000.000 đ', value: 18000000 },
          { id: 'opt-24m', label: '24.000.000 đ', value: 24000000 },
          { id: 'opt-48m', label: '48.000.000 đ', value: 48000000 },
        ],
        correctValue: 24000000,
        explanation:
          'Chính xác: 2.000.000 đ × 12 tháng = 24.000.000 đ tích lũy tăng thêm mỗi năm mà cuộc sống của Phúc vẫn thoải mái hơn trước tận 2 triệu/tháng!',
      },
    },
  },
  83: {
    lessonId: 'day-83',
    dayNumber: 83,
    stageId: 4,
    title: 'Phân bổ tài sản theo độ tuổi và khẩu vị rủi ro',
    shortDescription: 'Thiết kế tỷ trọng An toàn / Tăng trưởng phù hợp với chính bạn thay vì sao chép người khác.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu khái niệm Phân bổ tài sản (Asset Allocation) — yếu tố quyết định phần lớn độ biến động danh mục.',
        'Đánh giá khẩu vị rủi ro cá nhân qua 2 chiều: Khả năng chịu rủi ro (thời gian, thu nhập) và Tâm lý chịu rủi ro.',
        'Tham khảo các tỷ lệ phân bổ mẫu cho người trẻ (thận trọng, cân bằng, tăng trưởng).',
      ],
      paragraphs: [
        'Nhiều người dành 90% công sức để hỏi "nên mua mã nào", trong khi các nghiên cứu tài chính chỉ ra rằng PHÂN BỔ TÀI SẢN (bao nhiêu % vào kênh an toàn như tiết kiệm/trái phiếu, bao nhiêu % vào kênh tăng trưởng như quỹ cổ phiếu) mới quyết định phần lớn độ êm ái của danh mục.',
        'Người 22 tuổi có thời gian dài phía trước nên có lợi thế nắm giữ tỷ trọng tài sản tăng trưởng cao hơn người 55 tuổi. Tuy nhiên, nếu danh mục giảm 15% khiến bạn mất ngủ thì bạn vẫn nên tăng phần tài sản an toàn lên (ví dụ 50% An toàn / 50% Tăng trưởng thay vì 20% / 80%). Danh mục tốt nhất là danh mục giúp bạn kiên trì giữ được qua nhiều năm.',
      ],
      exampleTitle: 'Ví dụ thực tế: Ba hồ sơ phân bổ tài sản tham khảo (ngoài quỹ dự phòng)',
      exampleBody:
        '(1) Thận trọng: 70% Tiết kiệm & Quỹ trái phiếu / 30% Quỹ cổ phiếu — biến động nhỏ, ngủ ngon. (2) Cân bằng: 50% An toàn / 50% Quỹ cổ phiếu — hài hòa tăng trưởng và phòng thủ. (3) Tăng trưởng dài hạn (>7 năm): 25% An toàn / 75% Quỹ cổ phiếu — chấp nhận biến động lớn để tối ưu dài hạn.',
      vibeQuote: 'Đừng mặc chiếc áo rủi ro quá rộng so với trái tim của mình nhé!',
      interaction: {
        type: 'quiz',
        prompt:
          'Bạn 24 tuổi, có khoản tiền đầu tư dài hạn 10 năm nhưng tính cách khá cẩn trọng, không chịu được biến động quá mạnh. Cách phân bổ nào phù hợp hơn?',
        options: [
          {
            id: 'A',
            text: 'Bỏ 100% vào một đồng tiền mã hóa biến động mạnh vì đang còn trẻ.',
          },
          {
            id: 'B',
            text: 'Chọn tỷ lệ cân bằng hoặc thận trọng (ví dụ 50%–60% tiết kiệm/quỹ trái phiếu và 40%–50% quỹ cổ phiếu uy tín) để vừa tăng trưởng vừa yên tâm duy trì lâu dài.',
          },
          {
            id: 'C',
            text: 'Để 100% tiền mặt không lãi suất suốt 10 năm.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Phân bổ cân bằng tôn trọng đúng tâm lý chịu rủi ro của bạn, giúp bạn vượt lạm phát mà không hoảng loạn bỏ cuộc giữa chừng.',
      },
    },
  },
  84: {
    lessonId: 'day-84',
    dayNumber: 84,
    stageId: 4,
    title: 'Tái cân bằng danh mục mỗi năm một lần (Rebalancing)',
    shortDescription: 'Kỷ luật "chốt bớt nơi tăng nóng, mua thêm nơi đang rẻ" hoàn toàn tự động.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu vì sao tỷ trọng tài sản sẽ bị lệch khỏi kế hoạch ban đầu sau 1 năm thị trường biến động.',
        'Biết cách Tái cân bằng (Rebalancing) đơn giản 1–2 lần/năm bằng dòng tiền mới nạp vào.',
        'Thấy được lợi ích: kiểm soát rủi ro và tự nhiên thực hiện nguyên tắc "mua thấp, bán cao".',
      ],
      paragraphs: [
        'Giả sử bạn đặt mục tiêu phân bổ cân bằng 50% Quỹ cổ phiếu và 50% Tiết kiệm/Trái phiếu. Sau một năm thị trường cổ phiếu tăng mạnh, tỷ trọng của bạn có thể lệch thành 65% Cổ phiếu / 35% An toàn — lúc này mức độ rủi ro danh mục đã cao hơn nhiều so với ý định ban đầu.',
        'Tái cân bằng (Rebalancing) chỉ đơn giản là mỗi năm 1 lần (ví dụ vào ngày sinh nhật hoặc cuối năm) đưa tỷ trọng trở về đúng mốc 50/50 ban đầu — bạn có thể làm cực nhẹ nhàng bằng cách nạp tiền tiết kiệm mới ưu tiên vào phần đang thiếu tỷ trọng mà không cần mua đi bán lại nhiều tốn phí.',
      ],
      exampleTitle: 'Ví dụ thực tế: Tái cân bằng nhẹ nhàng vào cuối năm',
      exampleBody:
        'Danh mục mục tiêu của Trang là 60% Quỹ cổ phiếu / 40% An toàn. Cuối năm, tổng danh mục đạt 50.000.000 đ nhưng cổ phiếu tăng mạnh chiếm 70% (35 triệu), phần an toàn chỉ còn 30% (15 triệu). Trang dùng tiền thưởng cuối năm bổ sung vào phần An toàn để kéo danh mục về gần mốc 60/40.',
      vibeQuote: 'Tái cân bằng mỗi năm một lần giống như đi bảo dưỡng xe — giữ hành trình êm ru!',
      interaction: {
        type: 'quiz',
        prompt: 'Tác dụng chính của việc Tái cân bằng danh mục (Rebalancing) định kỳ 1 lần/năm là gì?',
        options: [
          {
            id: 'A',
            text: 'Giao dịch liên tục mỗi ngày để đóng nhiều phí giao dịch hơn.',
          },
          {
            id: 'B',
            text: 'Đưa mức độ rủi ro danh mục trở lại đúng kế hoạch ban đầu và tránh bị lệch nặng vào một kênh đang tăng nóng.',
          },
          {
            id: 'C',
            text: 'Bán hết tài sản đang tăng tốt để tiêu xài mua sắm cuối năm.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Tái cân bằng giúp duy trì đúng khẩu vị rủi ro ban đầu và rèn kỷ luật đầu tư không bị cuốn theo sự hưng phấn nhất thời của thị trường.',
      },
    },
  },
  85: {
    lessonId: 'day-85',
    dayNumber: 85,
    stageId: 4,
    title: 'Hiểu về Bảo hiểm nhân thọ & Tránh mua nhầm khi chưa cần',
    shortDescription: 'Biết khi nào cần bảo vệ người phụ thuộc và đừng nhầm bảo hiểm với kênh gửi tiết kiệm.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu đúng bản chất cốt lõi của bảo hiểm nhân thọ: BẢO VỆ THU NHẬP cho người phụ thuộc khi trụ cột gặp rủi ro.',
        'Biết sinh viên/người chưa có người phụ thuộc nên ưu tiên BHYT + Quỹ dự phòng trước.',
        'Cảnh giác với lời chào mời "gửi tiết kiệm lãi cao kèm bảo hiểm" không minh bạch phí ban đầu.',
      ],
      paragraphs: [
        'Bảo hiểm nhân thọ là một sản phẩm tài chính nhân văn khi dùng ĐÚNG MỤC ĐÍCH: bảo vệ tài chính cho con nhỏ, cha mẹ già hoặc vợ/chồng đang phụ thuộc vào thu nhập của bạn. Tuy nhiên, nếu bạn là sinh viên chưa có người phụ thuộc tài chính, bạn CHƯA CẦN vội mua hợp đồng bảo hiểm nhân thọ dài 15–20 năm vượt quá khả năng đóng phí đều đặn.',
        'Nguyên tắc quan trọng khi tìm hiểu bảo hiểm sau này: (1) Tách bạch tư duy Bảo vệ và Đầu tư; (2) Tổng phí bảo hiểm nhân thọ không nên vượt quá 8%–10% thu nhập năm; (3) Đọc thật kỹ bảng minh họa phí ban đầu, quyền lợi loại trừ và cam kết hủy hợp đồng trước khi đặt bút ký.',
      ],
      exampleTitle: 'Ví dụ thực tế: Thứ tự ưu tiên bảo vệ theo giai đoạn cuộc đời',
      exampleBody:
        'Giai đoạn 20–24 tuổi (độc thân, đang học/mới đi làm): ưu tiên số 1 là BHYT đầy đủ + Quỹ dự phòng 3–6 tháng. Giai đoạn 28+ tuổi (lập gia đình, có con nhỏ hoặc cha mẹ phụ thuộc thu nhập): lúc này bảo hiểm nhân thọ bảo vệ trụ cột trở nên cực kỳ ý nghĩa.',
      vibeQuote: 'Bảo hiểm là để bảo vệ người thân khi cần, KHÔNG phải sổ tiết kiệm rút lúc nào cũng có lời!',
      interaction: {
        type: 'quiz',
        prompt:
          'Đối với một sinh viên 21 tuổi còn độc thân, chưa có người phụ thuộc tài chính và thu nhập còn hạn chế, thứ tự ưu tiên bảo vệ nào hợp lý nhất?',
        options: [
          {
            id: 'A',
            text: 'Ký ngay hợp đồng bảo hiểm nhân thọ cam kết đóng 15 triệu/năm trong 15 năm.',
          },
          {
            id: 'B',
            text: 'Đảm bảo có BHYT đầy đủ và xây vững Quỹ dự phòng khẩn cấp trước, tìm hiểu bảo hiểm nhân thọ khi thu nhập ổn định hoặc có người phụ thuộc.',
          },
          {
            id: 'C',
            text: 'Không cần cả BHYT lẫn quỹ dự phòng vì còn trẻ nên không bao giờ ốm.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Mua bảo hiểm vượt quá khả năng tài chính khi chưa có người phụ thuộc rất dễ dẫn đến hủy hợp đồng sớm và mất phần lớn phí đã đóng. Hãy đi đúng thứ tự: BHYT → Quỹ dự phòng → Tích lũy → Bảo hiểm nhân thọ khi thực sự cần.',
      },
    },
  },
  86: {
    lessonId: 'day-86',
    dayNumber: 86,
    stageId: 4,
    title: 'Độc lập tài chính (FIRE) và Quy tắc 4% nhìn từ thực tế',
    shortDescription: 'Hiểu khái niệm Tự do tài chính một cách thực tế, truyền cảm hứng và không ảo tưởng.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu khái niệm Độc lập tài chính: khi tài sản sinh lời đủ trang trải chi phí sống cơ bản.',
        'Biết cách ước tính con số Độc lập tài chính cơ bản theo quy tắc 25 lần chi phí năm (Quy tắc 4%).',
        'Nhìn nhận các nấc thang thực tế: An toàn tài chính → Linh hoạt tài chính → Độc lập tài chính.',
      ],
      paragraphs: [
        'Trào lưu FIRE (Financial Independence, Retire Early – Độc lập tài chính, nghỉ hưu sớm) rất phổ biến với giới trẻ. Điểm cốt lõi của nó không phải là "ngồi không không làm gì ở tuổi 35", mà là đạt tới sự TỰ DO LỰA CHỌN: bạn đi làm vì yêu thích và cống hiến chứ không bị ép buộc vì áp lực hóa đơn cuối tháng.',
        'Theo nghiên cứu lịch sử (Quy tắc 4%), nếu bạn sở hữu một danh mục đầu tư đa dạng bằng khoảng 25 lần chi phí sống một năm và chỉ rút khoảng 4%/năm, danh mục có khả năng duy trì lâu dài nhiều thập kỷ. Đừng choáng ngợp bởi con số lớn — hãy chinh phục từng nấc thang gần trước: 6 tháng dự phòng → 1 năm chi phí → 3 năm chi phí!',
      ],
      exampleTitle: 'Bài toán thực tế: Ước tính con số Tự do tài chính theo Quy tắc 25×',
      exampleBody:
        'Giả sử chi phí sống thoải mái trong tương lai của một người là 10.000.000 đ/tháng, tức 120.000.000 đ/năm. Theo Quy tắc 25 lần chi phí năm (tương ứng rút 4%/năm), họ có thể tính ngay cột mốc mục tiêu dài hạn của cả cuộc đời.',
      vibeQuote: 'Độc lập tài chính không phải nghỉ làm — mà là có quyền chọn công việc mình yêu!',
      interaction: {
        type: 'calculation',
        prompt:
          'Với chi phí sống là 120.000.000 đ/năm (10 triệu/tháng), theo Quy tắc 25 lần chi phí năm (Quy tắc 4%), con số tài sản đầu tư cho mục tiêu Độc lập tài chính là bao nhiêu tỷ đồng?',
        formulaHint: 'Gợi ý phép tính: 120 triệu × 25 = 3.000 triệu (tính theo đơn vị tỷ đồng)',
        options: [
          { id: 'opt-1', label: '1 tỷ đồng', value: 1 },
          { id: 'opt-2', label: '2 tỷ đồng', value: 2 },
          { id: 'opt-3', label: '3 tỷ đồng', value: 3 },
          { id: 'opt-5', label: '5 tỷ đồng', value: 5 },
        ],
        correctValue: 3,
        explanation:
          'Chính xác: 120.000.000 đ × 25 = 3.000.000.000 đ (3 tỷ đồng). Con số nghe lớn nhưng với sức mạnh lãi kép và việc tăng thu nhập theo sự nghiệp trong 15–25 năm, đây là mục tiêu hoàn toàn có thể từng bước chạm tới!',
      },
    },
  },
  87: {
    lessonId: 'day-87',
    dayNumber: 87,
    stageId: 4,
    title: 'Lập kế hoạch mua tài sản lớn: Xe máy, Laptop hay Căn nhà đầu tiên',
    shortDescription: 'Tính tổng chi phí sở hữu (TCO) để mua tài sản lớn mà không bị kiệt quệ dòng tiền.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu khái niệm Tổng chi phí sở hữu (Total Cost of Ownership – TCO): giá mua + chi phí nuôi tài sản.',
        'Áp dụng nguyên tắc chuẩn bị vốn đối ứng tối thiểu (ví dụ 30%–50% khi vay mua nhà/xe) để tránh áp lực lãi vay.',
        'Đánh giá xem chi phí vận hành hằng tháng có khớp với ngân sách hiện tại không.',
      ],
      paragraphs: [
        'Khi mua một tài sản lớn như xe máy, ô tô hay căn hộ, giá niêm yết mới chỉ là phần nổi của tảng băng. Phía dưới là "Tổng chi phí sở hữu" (TCO): phí đăng ký/biển số, bảo hiểm, gửi xe hằng tháng, xăng dầu, bảo dưỡng định kỳ, nội thất và lãi vay ngân hàng nếu có.',
        'Ví dụ, nhiều người mới đi làm cố vay mua ô tô khi chỉ nhìn số tiền trả góp hàng tháng mà quên tính thêm 4–6 triệu/tháng tiền gửi xe, xăng, bảo hiểm và bảo dưỡng. Luôn lập bảng dự toán đầy đủ cả giá mua LẪN chi phí nuôi mỗi tháng trước khi xuống tiền cho bất kỳ tài sản lớn nào.',
      ],
      exampleTitle: 'Ví dụ thực tế: Mua xe máy 35.000.000 đ cần chuẩn bị bao nhiêu?',
      exampleBody:
        'Ngoài giá xe 35.000.000 đ, bạn cần dự trù khoảng 4.000.000 đ phí trước bạ, biển số, bảo hiểm bắt buộc và mũ bảo hiểm chuẩn (tổng ban đầu ~39 triệu), cộng thêm ~500.000 đ/tháng cho xăng, gửi xe và thay nhớt định kỳ.',
      vibeQuote: 'Đừng chỉ tính tiền rước tài sản về nhà — hãy tính cả tiền nuôi nó mỗi tháng!',
      interaction: {
        type: 'quiz',
        prompt:
          'Trước khi quyết định mua một tài sản lớn (như xe máy hoặc ô tô), yếu tố nào bạn CẦN tính cùng với giá bán niêm yết?',
        options: [
          {
            id: 'A',
            text: 'Chỉ cần nhìn giá bán niêm yết, mọi chi phí khác sau này tính sau.',
          },
          {
            id: 'B',
            text: 'Toàn bộ chi phí lăn bánh ban đầu + chi phí nuôi hằng tháng (xăng, gửi xe, bảo dưỡng, bảo hiểm) + khoản trả góp nếu vay.',
          },
          {
            id: 'C',
            text: 'Chỉ cần xem bạn bè có khen đẹp hay không.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Tính đủ Tổng chi phí sở hữu (TCO) giúp bạn mua được tài sản đúng tầm với, tận hưởng tiện ích mà vẫn giữ dòng tiền hằng tháng khỏe mạnh.',
      },
    },
  },
  88: {
    lessonId: 'day-88',
    dayNumber: 88,
    stageId: 4,
    title: 'Tiền bạc trong mối quan hệ: Chia sẻ minh bạch với gia đình và người yêu',
    shortDescription: 'Xây dựng văn hóa giao tiếp tài chính văn minh, không ngại ngùng và không gồng ép.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Nhận ra tiền bạc là nguyên nhân gây căng thẳng hàng đầu nếu thiếu giao tiếp trung thực.',
        'Biết cách chia sẻ chi phí hẹn hò, ở ghép hoặc hỗ trợ gia đình một cách tôn trọng và bền vững.',
        'Giữ ranh giới tài chính lành mạnh khi chưa kết hôn.',
      ],
      paragraphs: [
        'Tài chính cá nhân không chỉ là con số trên app mà còn gắn liền với những người bạn yêu thương. Khi ở ghép cùng bạn trọ, thỏa thuận rõ cách chia tiền điện, nước, đồ dùng chung ngay từ ngày đầu giúp giữ hòa khí cả năm. Khi hẹn hò, việc chia sẻ chi phí công bằng theo khả năng hai bên giúp tình cảm nhẹ nhàng thay vì một người phải âm thầm gồng nợ.',
        'Với gia đình, nếu bạn đã đi làm và muốn gửi tiền phụ giúp cha mẹ, hãy đưa khoản "Biếu gia đình" thành một dòng cố định rõ ràng trong ngân sách hằng tháng để vừa tròn chữ hiếu, vừa vẫn đảm bảo bản thân có quỹ dự phòng vững vàng.',
      ],
      exampleTitle: 'Ví dụ thực tế: Thỏa thuận rõ ràng khi hẹn hò thời sinh viên',
      exampleBody:
        'Nam và Chi thống nhất quy tắc "chia sẻ tự nhiên": buổi này Nam mời ăn tối thì buổi sau Chi mời cà phê hoặc chia đôi khi đi chơi xa. Cả hai đều thoải mái tận hưởng thời gian bên nhau mà không ai bị áp lực cuối tháng.',
      vibeQuote: 'Rõ ràng về tiền bạc từ đầu giúp những mối quan hệ đẹp bền lâu gấp bội!',
      interaction: {
        type: 'quiz',
        prompt: 'Nguyên tắc giao tiếp tài chính nào lành mạnh nhất với bạn cùng phòng hoặc người yêu?',
        options: [
          {
            id: 'A',
            text: 'Im lặng tự trả hết mọi chi phí chung dù bản thân đang âm ví vì ngại nhắc chuyện tiền.',
          },
          {
            id: 'B',
            text: 'Trao đổi thẳng thắn, tôn trọng, chia sẻ minh bạch các khoản chi chung và tôn trọng ngân sách cá nhân của mỗi người.',
          },
          {
            id: 'C',
            text: 'Gộp toàn bộ tài khoản tiết kiệm cá nhân vào một tài khoản chung ngay tuần đầu quen nhau.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Sự minh bạch, tôn trọng và đồng thuận về chi phí chung bảo vệ cả túi tiền lẫn tình cảm lâu dài của cả hai phía.',
      },
    },
  },
  89: {
    lessonId: 'day-89',
    dayNumber: 89,
    stageId: 4,
    title: 'Bản kế hoạch tài chính cá nhân 1 trang cho 12 tháng tới',
    shortDescription: 'Tóm gọn toàn bộ chiến lược thu – chi – dự phòng – đầu tư trên đúng 1 trang giấy.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Xây dựng được Bản kế hoạch tài chính 1 trang gồm 5 mục cốt lõi dễ nhớ, dễ theo dõi.',
        'Kết nối kế hoạch năm với thói quen theo dõi hằng ngày trên MoneyCare.',
        'Biết cách rà soát lại bản kế hoạch mỗi quý (3 tháng/lần).',
      ],
      paragraphs: [
        'Kế hoạch tài chính dài 20 trang Excel thường bị bỏ quên ngay sau tuần đầu tiên. Một kế hoạch thực chiến chỉ cần gói gọn trong ĐÚNG 1 TRANG với 5 dòng cốt lõi: (1) Thu nhập thực nhận mục tiêu & cách nâng kỹ năng; (2) Tỷ lệ ngân sách tháng cài sẵn trên MoneyCare; (3) Mục tiêu Quỹ dự phòng & Sinking Fund; (4) Kế hoạch xóa sạch nợ lãi cao (nếu có); (5) Lịch tích lũy/đầu tư định kỳ tự động mỗi tháng.',
        'Hãy dán hoặc lưu bản kế hoạch 1 trang này trên điện thoại và xem lại mỗi 3 tháng một lần. Cuộc sống thay đổi thì bạn cứ linh hoạt cập nhật lại các con số — miễn là bạn luôn giữ vững chiếc la bàn.',
      ],
      exampleTitle: 'Ví dụ thực tế: Bản kế hoạch 1 trang cực gọn của sinh viên năm cuối',
      exampleBody:
        '• Thu nhập mục tiêu: 6.000.000 đ/tháng (gia đình + thực tập).\n• Ngân sách MoneyCare: 60% Thiết yếu (3,6tr) – 20% Cá nhân (1,2tr) – 20% Tích lũy (1,2tr).\n• Quỹ dự phòng: Đạt mốc 10.000.000 đ trong 8 tháng.\n• Nợ lãi cao: Giữ bằng 0 đ.\n• Đầu tư bản thân: Hoàn thành chứng chỉ tiếng Anh trước tháng 9.',
      vibeQuote: 'Một trang kế hoạch rõ ràng hơn trăm ý định nằm mãi trong đầu!',
      interaction: {
        type: 'classification',
        prompt:
          'Hãy phân loại 4 thành phần dưới đây thành "Nên đưa vào Bản kế hoạch tài chính 1 trang" hoặc "Không nên đưa vào kế hoạch":',
        categoryALabel: 'Nên đưa vào kế hoạch',
        categoryBLabel: 'Không nên đưa vào',
        items: [
          {
            id: 'plan-budget',
            label: 'Hạn mức chi tiêu tháng & tỷ lệ tiết kiệm tự động ngay sau ngày nhận tiền',
            detail: 'Con số đo lường được và kiểm tra hằng tháng trên MoneyCare',
            correctCategory: 'need',
            explanation:
              'Hạn mức chi và tỷ lệ tiết kiệm là xương sống của mọi kế hoạch tài chính → Nên đưa vào kế hoạch.',
          },
          {
            id: 'plan-em',
            label: 'Mục tiêu Quỹ dự phòng, quỹ học phí/Tết và lịch tích sản định kỳ dài hạn',
            detail: 'Gắn rõ số tiền mục tiêu và thời hạn hoàn thành',
            correctCategory: 'need',
            explanation:
              'Các mục tiêu SMART giúp định hướng rõ dòng tiền suốt 12 tháng → Nên đưa vào kế hoạch.',
          },
          {
            id: 'plan-luck',
            label: 'Dự kiến trúng số hoặc nhân 10 tài khoản nhờ kèo đầu cơ may rủi',
            detail: 'Dựa vào may mắn không thể kiểm soát',
            correctCategory: 'want',
            explanation:
              'Kế hoạch tài chính nghiêm túc chỉ dựa trên thu nhập và kỷ luật kiểm soát được → Không nên đưa vào.',
          },
          {
            id: 'plan-hide',
            label: 'Bỏ qua các khoản nợ trả góp hiện tại để bảng kế hoạch nhìn cho đẹp',
            detail: 'Che giấu nghĩa vụ tài chính thật sự',
            correctCategory: 'want',
            explanation:
              'Bỏ sót nợ làm sai lệch hoàn toàn dòng tiền thực tế → Không nên đưa vào.',
          },
        ],
        summaryExplanation:
          'Một bản kế hoạch trung thực, gọn nhẹ và gắn chặt với hành động hằng tháng sẽ dẫn dắt chiếc ví của bạn đi rất xa!',
      },
    },
  },
  90: {
    lessonId: 'day-90',
    dayNumber: 90,
    stageId: 4,
    title: 'Tốt nghiệp Lộ trình 90 bài học – Ví chưa giàu nhưng đã trưởng thành!',
    shortDescription: 'Chúc mừng cột mốc 90/90 bài học và kích hoạt hành trình làm chủ tài chính trọn đời cùng MoneyCare.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Nhìn lại trọn vẹn hành trình 4 Chương – 90 bài học tài chính cá nhân thực chiến.',
        'Củng cố 4 trụ cột bền vững: Ghi chép minh bạch – Ngân sách tỉnh táo – Phòng thủ vững vàng – Tích lũy dài hạn.',
        'Duy trì thói quen quản lý tài chính hằng ngày trên MoneyCare như một phong cách sống.',
      ],
      paragraphs: [
        'Xin chúc mừng bạn đã đi tới BÀI HỌC THỨ 90 — bài học cuối cùng của MoneyCare Academy! Dù hôm nay số dư trong ví bạn đang là vài triệu hay vài chục triệu, bạn đã sở hữu thứ tài sản quý giá hơn rất nhiều: TƯ DUY VÀ KỶ LUẬT TÀI CHÍNH TRƯỞNG THÀNH.',
        'Bạn đã đi trọn 4 chặng đường: biết tiền đi đâu hết (Chương 1), giữ lý trí trước cám dỗ mua sắm (Chương 2), dựng tường thành quỹ dự phòng và tránh sạch bẫy nợ (Chương 3), và nắm chắc nguyên lý lạm phát, lãi kép, đầu tư an toàn cùng kế hoạch 1 trang (Chương 4). Từ hôm nay, kiến thức chỉ thật sự tỏa sáng khi bạn tiếp tục ghi chép, theo dõi ngân sách và đồng hành cùng MoneyCare mỗi ngày!',
      ],
      exampleTitle: 'Tuyên ngôn của Người Trưởng Thành Tài Chính MoneyCare',
      exampleBody:
        'Tôi hiểu rõ dòng tiền của chính mình • Tôi tiêu tiền có chủ đích, không bị cảm xúc hay khuyến mãi dẫn dắt • Tôi luôn giữ quỹ dự phòng và tôn trọng uy tín tín dụng • Tôi kiên nhẫn tích lũy, đầu tư vào bản thân và tôn trọng sức mạnh của thời gian.',
      vibeQuote: '90/90 bài học! Ví Bé cực kỳ tự hào về bạn — chào mừng Thủ khoa Tài chính MoneyCare!',
      interaction: {
        type: 'classification',
        prompt:
          'Thử thách tốt nghiệp Bài 90 — Hãy ghép 4 nguyên tắc cốt lõi sau vào đúng nhóm "Tư duy Tài chính Trưởng thành" hoặc "Thói quen cũ cần bỏ lại":',
        categoryALabel: 'Tư duy trưởng thành',
        categoryBLabel: 'Thói quen cũ cần bỏ',
        items: [
          {
            id: 'grad-system',
            label: 'Ghi chép thu chi trên MoneyCare, trích tiết kiệm đầu tháng và giữ quỹ dự phòng 3–6 tháng',
            detail: 'Quản trị dòng tiền chủ động và phòng thủ vững chắc',
            correctCategory: 'need',
            explanation:
              'Đây là bộ nền móng vững chắc nhất của Chương 1, 2 và 3 → Tư duy trưởng thành.',
          },
          {
            id: 'grad-longterm',
            label: 'Đầu tư nâng cấp bản thân, tích sản đa dạng dài hạn bằng tiền nhàn rỗi và tránh đòn bẩy rủi ro',
            detail: 'Kiên nhẫn tận dụng sức mạnh lãi kép và thời gian',
            correctCategory: 'need',
            explanation:
              'Tư duy dài hạn, kỷ luật và tỉnh táo trước rủi ro của Chương 4 → Tư duy trưởng thành.',
          },
          {
            id: 'grad-impulse',
            label: 'Chốt đơn theo Flash Sale bằng Ví trả sau rồi cuối tháng mới lo tìm tiền trả',
            detail: 'Chi tiêu cảm xúc và tiêu trước thu nhập tương lai',
            correctCategory: 'want',
            explanation:
              'Vòng xoáy mua sắm bốc đồng và nợ tiêu dùng → Thói quen cũ cần bỏ.',
          },
          {
            id: 'grad-fomo',
            label: 'Vay tiền hoặc rút quỹ dự phòng chạy theo lời mời gọi "đầu tư lãi 10%/tháng không rủi ro"',
            detail: 'Thiếu kiểm chứng rủi ro và để lòng tham dẫn dắt',
            correctCategory: 'want',
            explanation:
              'Cạm bẫy FOMO và lừa đảo tài chính cần tránh tuyệt đối → Thói quen cũ cần bỏ.',
          },
        ],
        summaryExplanation:
          'CHÚC MỪNG BẠN ĐÃ HOÀN THÀNH TRỌN VẸN 90/90 BÀI HỌC CỦA MONEYCARE ACADEMY! Hãy bấm "Hoàn thành bài học" để ghi nhận cột mốc 100% Lộ trình lên tài khoản của bạn nhé!',
      },
    },
  },
};
