import type { RoadmapDay } from './academyRoadmap';

export const CHAPTER_2_LESSONS: Record<number, RoadmapDay> = {
  16: {
    lessonId: 'day-16',
    dayNumber: 16,
    stageId: 2,
    title: 'Ngân sách không phải nhà tù tài chính',
    shortDescription: 'Hiểu đúng bản chất của ngân sách để chi tiêu thoải mái mà không lo cháy ví.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Thay đổi góc nhìn sai lầm rằng lập ngân sách là sống kham khổ.',
        'Hiểu ngân sách là kế hoạch chủ động giao nhiệm vụ cho từng đồng tiền.',
        'Biết cách bắt đầu đặt hạn mức tháng đầu tiên trên MoneyCare.',
      ],
      paragraphs: [
        'Nhiều sinh viên và người mới đi làm ngại lập ngân sách vì sợ cảm giác bị trói buộc, lúc nào cũng phải từ chối bạn bè. Thực tế hoàn toàn ngược lại: ngân sách giúp bạn biết chính xác mình ĐƯỢC PHÉP tiêu bao nhiêu cho vui chơi mà vẫn trả đủ tiền nhà và có khoản để dành.',
        'Khi không có ngân sách, mỗi lần quẹt thẻ hay bấm đặt hàng bạn đều mang cảm giác áy náy mơ hồ. Khi đã chia sẵn từng phần tiền ngay từ đầu tháng, khoản tiền nằm trong hạn mức giải trí có thể được chi hoàn toàn thoải mái, không chút tội lỗi.',
      ],
      exampleTitle: 'Ví dụ thực tế: Hai cách tiêu 500.000 đ cuối tuần',
      exampleBody:
        'Minh và Khoa đều có thu nhập 5.000.000 đ/tháng. Minh không đặt ngân sách nên khi đi ăn và xem phim hết 500.000 đ vào tuần đầu, bạn thấy lo lắng vì không rõ cuối tháng có đủ đóng tiền trọ không. Khoa đặt sẵn hạn mức giải trí 700.000 đ/tháng trên MoneyCare, nên khi tiêu 500.000 đ bạn biết mình vẫn còn 200.000 đ an toàn và tận hưởng buổi đi chơi trọn vẹn.',
      vibeQuote: 'Ngân sách không cấm bạn tiêu tiền — nó giúp bạn tiêu tiền trong an tâm!',
      interaction: {
        type: 'quiz',
        prompt: 'Mục đích thực sự của việc thiết lập ngân sách tháng trên MoneyCare là gì?',
        options: [
          {
            id: 'A',
            text: 'Cắt giảm toàn bộ chi tiêu ăn uống và giải trí xuống mức 0 đồng.',
          },
          {
            id: 'B',
            text: 'Chủ động phân bổ tiền cho từng nhóm chi để tiêu trong vùng an toàn và đạt mục tiêu tiết kiệm.',
          },
          {
            id: 'C',
            text: 'Chỉ dùng cho người có thu nhập từ 20 triệu đồng/tháng trở lên.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Ngân sách là bản đồ phân bổ dòng tiền giúp bất kỳ ai — dù thu nhập 3 triệu hay 30 triệu — chủ động bảo vệ nhu cầu thiết yếu, tiết kiệm đều và tận hưởng phần chi tiêu cá nhân không áp lực.',
      },
    },
  },
  17: {
    lessonId: 'day-17',
    dayNumber: 17,
    stageId: 2,
    title: 'Quy tắc 50/30/20 – Công thức chia lương quốc dân',
    shortDescription: 'Làm chủ cách phân bổ thu nhập thực nhận theo tỷ lệ 50% Cần – 30% Muốn – 20% Tiết kiệm.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Nắm rõ ý nghĩa 3 nhóm tỷ lệ trong quy tắc 50/30/20.',
        'Thực hành tính nhanh hạn mức từng nhóm theo thu nhập thực tế.',
        'Biết cách sử dụng tỷ lệ này như điểm khởi đầu linh hoạt.',
      ],
      paragraphs: [
        'Quy tắc 50/30/20 do chuyên gia tài chính Elizabeth Warren phổ biến là công thức dễ nhớ nhất cho người mới: 50% thu nhập thực nhận cho Nhu cầu thiết yếu (tiền trọ, ăn uống cơ bản, đi lại, hóa đơn), 30% cho Mong muốn cá nhân (mua sắm, cà phê, giải trí), và 20% cho Tiết kiệm hoặc trả nợ.',
        'Điểm hay của công thức này là bạn chỉ cần quản lý 3 chiếc giỏ lớn thay vì phải đau đầu chia nhỏ 20 danh mục ngay lập tức. Sau 1–2 tháng quen tay, bạn hoàn toàn có thể tinh chỉnh tỷ lệ cho sát cuộc sống sinh viên tại thành phố lớn.',
      ],
      exampleTitle: 'Bài toán thực tế: Chia lương thực nhận 8.000.000 đ',
      exampleBody:
        'Lan vừa tốt nghiệp và có thu nhập thực nhận 8.000.000 đ/tháng. Áp dụng quy tắc 50/30/20, Lan dành 50% (4.000.000 đ) cho tiền phòng, ăn uống và đi lại; 30% (2.400.000 đ) cho mua sắm, gặp gỡ bạn bè; và trích ngay phần 20% còn lại vào tài khoản tiết kiệm ngay khi nhận lương.',
      vibeQuote: 'Chia lương thành 3 giỏ ngay ngày đầu tháng, cuối tháng khỏi phải cầu cứu!',
      interaction: {
        type: 'calculation',
        prompt:
          'Với thu nhập thực nhận 8.000.000 đ/tháng theo quy tắc 50/30/20, khoản tiền dành cho nhóm Tiết kiệm (20%) là bao nhiêu?',
        formulaHint: 'Gợi ý phép tính: 8.000.000 đ × 20%',
        options: [
          { id: 'opt-800k', label: '800.000 đ', value: 800000 },
          { id: 'opt-1200k', label: '1.200.000 đ', value: 1200000 },
          { id: 'opt-1600k', label: '1.600.000 đ', value: 1600000 },
          { id: 'opt-2400k', label: '2.400.000 đ', value: 2400000 },
        ],
        correctValue: 1600000,
        explanation:
          'Chính xác: 8.000.000 đ × 20% = 1.600.000 đ/tháng. Duy trì đều 12 tháng, riêng khoản tiết kiệm này đã giúp bạn tích lũy được 19.200.000 đ (chưa tính lãi)!',
      },
    },
  },
  18: {
    lessonId: 'day-18',
    dayNumber: 18,
    stageId: 2,
    title: 'Tùy biến 50/30/20 cho sinh viên thành phố lớn',
    shortDescription: 'Điều chỉnh tỷ lệ ngân sách khi tiền trọ và sinh hoạt phí chiếm hơn 50% thu nhập.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Nhận ra khi nào cần linh hoạt điều chỉnh công thức 50/30/20.',
        'Biết các tỷ lệ thay thế thực tế như 65/20/15 hoặc 70/20/10.',
        'Giữ vững nguyên tắc không bao giờ để phần Tiết kiệm về 0%.',
      ],
      paragraphs: [
        'Tại TP.HCM hay Hà Nội, nếu thu nhập hoặc tiền trợ cấp của bạn là 4.500.000 đ/tháng thì riêng tiền trọ, điện nước và ăn uống cơ bản đã có thể chiếm 65%–70%. Nếu ép cứng theo mức 50% cho nhu cầu thiết yếu, bạn sẽ thấy bất khả thi và bỏ cuộc ngay tuần đầu.',
        'Giải pháp thông minh là đổi sang tỷ lệ 65/20/15 hoặc 70/20/10: ưu tiên đủ sống khỏe mạnh trước, thu gọn phần Mong muốn xuống 20%, và giữ tối thiểu 10%–15% cho Tiết kiệm. Thói quen đều đặn quan trọng hơn con số phần trăm hoàn hảo.',
      ],
      exampleTitle: 'Ví dụ thực tế: Ngân sách 4.500.000 đ tại TP.HCM',
      exampleBody:
        'Tuấn ở ghép tại Thủ Đức với tổng nguồn tiền 4.500.000 đ/tháng. Chi phí bắt buộc (trọ 1.400.000 đ, ăn cơ bản 1.500.000 đ, xăng xe & điện thoại 250.000 đ) là 3.150.000 đ (70%). Tuấn chọn mô hình 70/20/10: giữ 900.000 đ cho tụ tập, cà phê, mua đồ dùng thêm và cất chắc 450.000 đ mỗi tháng vào quỹ dự phòng.',
      vibeQuote: 'Công thức là để phục vụ mình, không phải để mình chạy theo công thức!',
      interaction: {
        type: 'quiz',
        prompt:
          'Chi phí trọ và ăn uống cơ bản của bạn chiếm 68% thu nhập sinh viên. Cách điều chỉnh ngân sách nào bền vững nhất?',
        options: [
          {
            id: 'A',
            text: 'Bỏ hẳn việc lập ngân sách vì không áp dụng được đúng tỷ lệ 50/30/20.',
          },
          {
            id: 'B',
            text: 'Cắt giảm bữa ăn chính xuống còn 1 bữa/ngày để ép nhóm Thiết yếu về đúng 50%.',
          },
          {
            id: 'C',
            text: 'Điều chỉnh sang tỷ lệ thực tế như 70/20/10, thu gọn nhóm Mong muốn và giữ thói quen tiết kiệm tối thiểu 10%.',
          },
        ],
        correctOptionId: 'C',
        explanation:
          'Điều chỉnh tỷ lệ sang 70/20/10 giúp bảo vệ sức khỏe và học tập, vẫn có khoảng thở cho giải trí và giữ được kỷ luật tiết kiệm đều mỗi tháng.',
      },
    },
  },
  19: {
    lessonId: 'day-19',
    dayNumber: 19,
    stageId: 2,
    title: 'Shopee gọi, lý trí có nghe? Giải mã bẫy Flash Sale',
    shortDescription: 'Hiểu các chiêu tâm lý khiến bạn bấm mua dù trước đó không hề có nhu cầu.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Nhận diện 3 bẫy tâm lý phổ biến trên sàn thương mại điện tử: đếm ngược, khan hiếm giả và giá gạch ngang.',
        'Phân biệt giữa "mua hời món đang cần" và "tốn tiền cho món chưa cần".',
        'Xây dựng phản xạ dừng 10 giây trước khi nhấn nút Thanh toán.',
      ],
      paragraphs: [
        'Các sàn thương mại điện tử đầu tư hàng triệu đô để tối ưu giao diện kích thích cảm xúc: đồng hồ đếm ngược 00:14:59 tạo áp lực thời gian, dòng chữ "Chỉ còn 2 sản phẩm" đánh vào nỗi sợ bỏ lỡ (FOMO), và giá gốc 500.000 đ gạch ngang còn 199.000 đ khiến não bộ tưởng mình vừa "lời" 301.000 đ.',
        'Hãy nhớ một quy luật vàng: mua một món đồ giảm giá 50% mà bạn không thực sự cần KHÔNG phải là tiết kiệm được 50%, mà là lãng phí 100% số tiền vừa bỏ ra. Khuyến mãi chỉ thực sự có lợi khi món đồ đó đã nằm trong danh sách cần mua của bạn từ trước.',
      ],
      exampleTitle: 'Ví dụ thực tế: Đêm săn sale ngày đôi 11/11',
      exampleBody:
        'Trang chỉ định lên sàn mua chai sữa rửa mặt hết 150.000 đ. Nhưng vì lướt banner Flash Sale 0h, Trang chốt thêm 2 chiếc áo phông giảm giá, 1 đèn ngủ mini và 1 ốp lưng điện thoại hết tổng cộng 620.000 đ. Một tháng sau, chiếc đèn ngủ vẫn nằm trong hộp và Trang hụt tiền ăn tuần cuối.',
      vibeQuote: 'Sale 50% món không cần = lỗ thẳng 100% số tiền bỏ ra đấy nhé!',
      interaction: {
        type: 'quiz',
        prompt:
          'Bạn thấy một chiếc tai nghe giảm giá từ 800.000 đ xuống 400.000 đ chỉ trong 20 phút tới, nhưng tai nghe hiện tại của bạn vẫn dùng rất tốt. Đánh giá nào đúng nhất?',
        options: [
          {
            id: 'A',
            text: 'Mua ngay để tiết kiệm được 400.000 đ.',
          },
          {
            id: 'B',
            text: 'Bỏ qua vì bạn đang mất 400.000 đ cho một món chưa nằm trong nhu cầu thực tế.',
          },
          {
            id: 'C',
            text: 'Mua trước rồi nếu không dùng thì để đó cho đỡ tiếc kèo sale.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Khi tai nghe cũ vẫn hoạt động tốt, việc chi 400.000 đ vì sợ hết giờ sale là chi tiêu do FOMO. Bỏ qua giao dịch này mới là giữ lại trọn vẹn 400.000 đ cho mục tiêu quan trọng hơn.',
      },
    },
  },
  20: {
    lessonId: 'day-20',
    dayNumber: 20,
    stageId: 2,
    title: 'Quy tắc 48 giờ – Phanh khẩn cấp cho giỏ hàng',
    shortDescription: 'Áp dụng khoảng nghỉ 48 giờ để lọc bỏ tới 70% đơn hàng mua theo cảm xúc.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu cách cảm xúc hưng phấn (dopamine) giảm mạnh sau 24–48 giờ.',
        'Áp dụng quy tắc "thêm vào giỏ – đóng app – chờ 48 giờ" cho mọi khoản mua không thiết yếu.',
        'Đặt ngưỡng tiền kích hoạt quy tắc chờ phù hợp với thu nhập cá nhân.',
      ],
      paragraphs: [
        'Khoảnh khắc bạn nhìn thấy một món đồ đẹp trên TikTok Shop hay Shopee, não bộ tiết ra dopamine khiến bạn cảm thấy "phải có nó ngay bây giờ". Nhưng cảm giác thôi thúc này thường chỉ kéo dài vài tiếng đồng hồ.',
        'Quy tắc 48 giờ rất đơn giản: với bất kỳ món đồ không thiết yếu nào (ví dụ trên 150.000 đ đối với sinh viên), bạn cứ cho vào giỏ hàng nhưng KHÔNG thanh toán ngay. Đóng ứng dụng và quay lại sau đúng 2 ngày. Nếu sau 48 giờ bạn vẫn thấy cần và nằm trong hạn mức ngân sách, hãy mua; còn nếu thấy "thôi cũng không cần lắm", bạn vừa cứu ví mình một bàn thua trông thấy.',
      ],
      exampleTitle: 'Ví dụ thực tế: Giỏ hàng 980.000 đ sau 2 ngày',
      exampleBody:
        'Tối thứ Sáu, Hưng lướt livestream và bỏ 4 món vào giỏ hàng trị giá 980.000 đ. Thay vì bấm đặt ngay, Hưng đặt lịch nhắc sau 48 giờ. Đến tối Chủ Nhật mở lại, Hưng tự cười vì thấy 3 món hoàn toàn thừa thãi và chỉ mua duy nhất chiếc dây sạc dự phòng 160.000 đ đang cần thật.',
      vibeQuote: 'Cho vào giỏ thì miễn phí, chờ 48 tiếng cho lý trí dậy uống trà đã!',
      interaction: {
        type: 'quiz',
        prompt:
          'Cách áp dụng Quy tắc 48 giờ nào đúng nhất khi bạn vừa xem một buổi livestream bán áo khoác giá 450.000 đ?',
        options: [
          {
            id: 'A',
            text: 'Chốt đơn ngay vì sợ hết mã giảm giá, rồi 2 ngày sau mới nghĩ có cần không.',
          },
          {
            id: 'B',
            text: 'Lưu lại sản phẩm, đóng ứng dụng và chờ 48 giờ để kiểm tra lại nhu cầu cùng hạn mức ngân sách.',
          },
          {
            id: 'C',
            text: 'Xóa ứng dụng mua sắm vĩnh viễn và không bao giờ mua quần áo nữa.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Chờ 48 giờ giúp cảm xúc bốc đồng dịu xuống, trả lại quyền quyết định cho lý trí mà không khiến bạn cảm thấy bị cấm đoán cực đoan.',
      },
    },
  },
  21: {
    lessonId: 'day-21',
    dayNumber: 21,
    stageId: 2,
    title: 'Bẫy Freeship và Combo: Mua thêm để tiết kiệm hay tốn hơn?',
    shortDescription: 'Tính toán tỉnh táo trước chiêu "mua thêm 80k để được miễn phí ship 20k".',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Nhận diện nghịch lý chi thêm nhiều tiền chỉ để miễn một khoản phí ship nhỏ.',
        'Tính chính xác tổng số tiền thực chi (Out-of-pocket) giữa hai phương án.',
        'Biết khi nào nên gộp đơn thông minh và khi nào nên chấp nhận trả phí ship.',
      ],
      paragraphs: [
        'Một trong những bẫy tinh vi nhất của mua sắm online là thanh tiến trình "Mua thêm 85.000 đ để được Freeship 22.000 đ" hoặc "Mua 2 giảm 10%". Não bộ rất ghét cảm giác phải trả tiền ship vì thấy mình không cầm được món đồ vật lý nào, nên dễ tặc lưỡi nhặt thêm món phụ không cần thiết.',
        'Hãy luôn nhìn vào TỔNG SỐ TIỀN RỜI KHỎI TÀI KHOẢN. Nếu bạn chưa cần thêm món nào khác trong tháng này, trả 22.000 đ phí ship vẫn rẻ hơn rất nhiều so với việc bỏ thêm 85.000 đ mua một món đồ bỏ xó.',
      ],
      exampleTitle: 'Bài toán thực tế: Đơn hàng 115.000 đ cần đủ 200.000 đ để Freeship',
      exampleBody:
        'Ngọc cần mua cuốn giáo trình giá 115.000 đ, phí giao hàng là 25.000 đ (tổng 140.000 đ). Sàn gợi ý: "Mua thêm 85.000 đ để được miễn phí vận chuyển!". Nếu Ngọc cố chọn thêm chiếc móc khóa 90.000 đ chưa cần dùng, tổng thanh toán sẽ nhảy lên 205.000 đ.',
      vibeQuote: 'Chi thêm 90k để đỡ 25k tiền ship — bài toán này Ví Bé nhìn là biết lỗ!',
      interaction: {
        type: 'calculation',
        prompt:
          'Nếu Ngọc chọn mua thêm chiếc móc khóa 90.000 đ để được Freeship (tổng 205.000 đ) thay vì chỉ mua giáo trình + phí ship (140.000 đ), Ngọc đã tốn THÊM thực tế bao nhiêu tiền?',
        formulaHint: 'Gợi ý phép tính: 205.000 đ − 140.000 đ',
        options: [
          { id: 'opt-25k', label: '25.000 đ', value: 25000 },
          { id: 'opt-65k', label: '65.000 đ', value: 65000 },
          { id: 'opt-90k', label: '90.000 đ', value: 90000 },
          { id: 'opt-115k', label: '115.000 đ', value: 115000 },
        ],
        correctValue: 65000,
        explanation:
          'Chính xác: 205.000 đ − 140.000 đ = 65.000 đ. Dù tiết kiệm được 25.000 đ phí ship nhưng vì bỏ ra 90.000 đ cho món chưa cần, thực tế ví của Ngọc bị hụt thêm 65.000 đ. Chỉ nên gộp đơn khi bạn mua thêm món tiêu dùng thiết yếu chắc chắn dùng ngay (như kem đánh răng, vở viết) hoặc rủ bạn đặt chung.',
      },
    },
  },
  22: {
    lessonId: 'day-22',
    dayNumber: 22,
    stageId: 2,
    title: 'Chi phí mỗi lần sử dụng (Cost Per Use)',
    shortDescription: 'Đánh giá món đồ đắt hay rẻ dựa trên số lần dùng thực tế thay vì chỉ nhìn giá niêm yết.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu công thức Cost Per Use = Giá mua ÷ Số lần sử dụng thực tế.',
        'Phân biệt đồ giá rẻ nhưng dùng 1 lần (đắt ngầm) với đồ chất lượng dùng bền lâu.',
        'Ra quyết định mua sắm thông minh cho quần áo, giày dép và đồ học tập.',
      ],
      paragraphs: [
        'Nhiều người nghĩ mua đồ rẻ mới là tiết kiệm, nhưng đôi khi đồ quá rẻ lại khiến bạn tốn kém hơn. Một chiếc áo 250.000 đ mua vì bắt trend nhưng chỉ mặc đúng 2 lần có chi phí mỗi lần mặc lên tới 125.000 đ. Trong khi một đôi giày thể thao êm chân giá 900.000 đ bạn đi học suốt 300 ngày chỉ tốn 3.000 đ mỗi lần dùng.',
        'Công thức Cost Per Use giúp bạn phân bổ ngân sách khôn ngoan: sẵn sàng đầu tư hợp lý cho những thứ dùng hằng ngày (giày đi học, balo, ghế ngồi, bình giữ nhiệt), và cực kỳ chặt tay với những món chỉ dùng vài lần rồi bỏ tủ.',
      ],
      exampleTitle: 'Bài toán thực tế: So sánh hai chiếc balo đi học',
      exampleBody:
        'Balo A giá 180.000 đ nhưng chỉ dùng được 30 buổi đã rách khóa kéo (6.000 đ/buổi). Balo B giá 600.000 đ, chống thấm và bền chắc suốt 200 buổi đi học đi làm.',
      vibeQuote: 'Rẻ mà nằm trong góc tủ là cực đắt; bền mà dùng mỗi ngày mới là hời!',
      interaction: {
        type: 'calculation',
        prompt:
          'Balo B có giá 600.000 đ và được sử dụng đều đặn trong 200 buổi đi học. Chi phí mỗi lần sử dụng (Cost Per Use) của Balo B là bao nhiêu?',
        formulaHint: 'Gợi ý phép tính: 600.000 đ ÷ 200 buổi',
        options: [
          { id: 'opt-2000', label: '2.000 đ/buổi', value: 2000 },
          { id: 'opt-3000', label: '3.000 đ/buổi', value: 3000 },
          { id: 'opt-6000', label: '6.000 đ/buổi', value: 6000 },
          { id: 'opt-12000', label: '12.000 đ/buổi', value: 12000 },
        ],
        correctValue: 3000,
        explanation:
          'Chính xác: 600.000 đ ÷ 200 buổi = 3.000 đ/buổi — chỉ bằng một nửa chi phí mỗi lần dùng so với Balo A (6.000 đ/buổi), lại giúp bảo vệ laptop và vai lưng tốt hơn.',
      },
    },
  },
  23: {
    lessonId: 'day-23',
    dayNumber: 23,
    stageId: 2,
    title: 'Đổi giá món đồ sang "Số giờ làm việc"',
    shortDescription: 'Thước đo cực hiệu quả giúp bạn cảm nhận đúng giá trị mồ hôi công sức trước khi mua.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Biết cách quy đổi mức lương tháng hoặc lương part-time ra thu nhập mỗi giờ.',
        'Tập thói quen quy đổi giá món đồ sang số giờ lao động cần bỏ ra.',
        'Tránh mua sắm vượt quá giá trị thời gian và sức lực của bản thân.',
      ],
      paragraphs: [
        'Những con số như 450.000 đ hay 1.200.000 đ trên màn hình điện thoại đôi khi rất trừu tượng, khiến bạn bấm chuyển khoản chỉ trong 3 giây. Nhưng khi quy đổi sang thời gian lao động thực tế, não bộ sẽ cảm nhận sức nặng của số tiền đó rõ ràng hơn rất nhiều.',
        'Nếu bạn làm thêm được 30.000 đ/giờ, một bữa ăn vặt kèm trà sữa 120.000 đ tương đương 4 tiếng đứng ca liên tục. Câu hỏi "Món này có xứng đáng với 15 tiếng đi làm của mình không?" sẽ giúp bạn đưa ra quyết định cực kỳ tỉnh táo.',
      ],
      exampleTitle: 'Bài toán thực tế: Đôi sneaker 1.500.000 đ đáng giá bao nhiêu giờ làm thêm?',
      exampleBody:
        'Dũng làm thêm tại quán cà phê với mức lương thực nhận 30.000 đ/giờ. Khi thấy một đôi giày phiên bản giới hạn giá 1.500.000 đ, thay vì vội đặt mua, Dũng tính xem mình phải làm bao nhiêu giờ để mua được đôi giày đó.',
      vibeQuote: 'Tiền là thời gian sống của bạn được đóng gói lại — hãy tiêu thật xứng đáng!',
      interaction: {
        type: 'calculation',
        prompt:
          'Với mức lương làm thêm 30.000 đ/giờ, Dũng cần làm bao nhiêu giờ để đủ tiền mua đôi giày giá 1.500.000 đ?',
        formulaHint: 'Gợi ý phép tính: 1.500.000 đ ÷ 30.000 đ/giờ',
        options: [
          { id: 'opt-20', label: '20 giờ', value: 20 },
          { id: 'opt-35', label: '35 giờ', value: 35 },
          { id: 'opt-50', label: '50 giờ', value: 50 },
          { id: 'opt-60', label: '60 giờ', value: 60 },
        ],
        correctValue: 50,
        explanation:
          'Chính xác: 1.500.000 đ ÷ 30.000 đ/giờ = 50 giờ làm việc (tương đương hơn 10 ca làm thêm 5 tiếng). Khi nhìn thấy con số 50 giờ, bạn sẽ tự biết món đồ đó có thực sự đáng để đánh đổi hay không.',
      },
    },
  },
  24: {
    lessonId: 'day-24',
    dayNumber: 24,
    stageId: 2,
    title: 'Quản lý chi tiêu ăn uống: Tự nấu vs Ăn ngoài',
    shortDescription: 'Cân bằng giữa tiết kiệm tiền ăn, thời gian học tập và dinh dưỡng hằng ngày.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'So sánh chi phí thực tế giữa đặt đồ ăn giao tận nơi, ăn cơm quán và tự nấu.',
        'Áp dụng chiến lược "nấu gộp" (meal prep) hoặc kết hợp linh hoạt 50/50 cho sinh viên bận rộn.',
        'Hạn chế rò rỉ từ phí ship, phí dịch vụ và món gọi kèm trên app giao đồ ăn.',
      ],
      paragraphs: [
        'Ăn uống thường là nhóm chi biến đổi lớn nhất của sinh viên. Một suất cơm 40.000 đ khi đặt qua app dễ đội lên 58.000–65.000 đ vì phí giao hàng, phí nền tảng và ly nước gọi thêm cho đủ mã giảm giá. Chỉ cần 20 bữa đặt app mỗi tháng, khoản chênh lệch đã lên tới hơn 400.000 đ.',
        'Bạn không cần tự nấu 100% nếu lịch học quá dày. Chỉ cần tự nấu bữa tối và mang cơm trưa 3–4 ngày/tuần, tự luộc trứng hoặc ăn sáng đơn giản ở nhà, bạn vừa kiểm soát được vệ sinh dinh dưỡng vừa giữ ngân sách ăn uống gọn gàng.',
      ],
      exampleTitle: 'Ví dụ thực tế: Thử thách giảm nửa số đơn đặt đồ ăn',
      exampleBody:
        'Thảo từng đặt đồ ăn qua app trung bình 12 bữa/tuần hết khoảng 720.000 đ/tuần (gần 2.900.000 đ/tháng). Sau khi chuyển sang tự nấu cơm tối 4 bữa/tuần và ra quán gần trọ ăn thay vì đặt ship, tiền ăn của Thảo giảm còn 1.900.000 đ/tháng mà bữa ăn lại nhiều rau và đủ chất hơn.',
      vibeQuote: 'Cắt bớt phí ship và phụ phí app ăn uống là đỡ ngay mấy trăm nghìn mỗi tháng!',
      interaction: {
        type: 'classification',
        prompt:
          'Hãy phân loại 4 thói quen ăn uống dưới đây thành "Giúp tối ưu ngân sách" hoặc "Dễ gây đội chi phí":',
        categoryALabel: 'Tối ưu ngân sách',
        categoryBLabel: 'Dễ đội chi phí',
        items: [
          {
            id: 'eat-list',
            label: 'Lên thực đơn 3–4 ngày và mua nguyên liệu 1 lần',
            detail: 'Giảm lãng phí thực phẩm hỏng và tránh mua vặt khi đói',
            correctCategory: 'need',
            explanation:
              'Lên thực đơn trước giúp mua đúng lượng cần dùng và kiểm soát tiền chợ rất tốt → Tối ưu ngân sách.',
          },
          {
            id: 'eat-water',
            label: 'Mang theo bình nước cá nhân khi đi học/đi làm',
            detail: 'Tiết kiệm 15k–35k nước đóng chai hoặc trà sữa mỗi ngày',
            correctCategory: 'need',
            explanation:
              'Mang bình nước cá nhân vừa tốt cho sức khỏe vừa tránh hàng trăm nghìn tiền mua nước lẻ → Tối ưu ngân sách.',
          },
          {
            id: 'eat-hungry-app',
            label: 'Mở app giao đồ ăn lúc đang đói cồn cào lúc 22h',
            detail: 'Dễ gọi dư món và chịu phí ship khuya cao',
            correctCategory: 'want',
            explanation:
              'Đặt đồ lúc đói và khuya khiến bạn gọi quá mức cần thiết kèm phụ phí cao → Dễ đội chi phí.',
          },
          {
            id: 'eat-voucher-add',
            label: 'Gọi thêm bánh tráng và trà đào cho đủ đơn 100k để áp mã giảm 20k',
            detail: 'Tổng đơn thực tế tăng từ 45k lên 85k',
            correctCategory: 'want',
            explanation:
              'Cố mua thêm để áp mã giảm giá làm tổng số tiền thực chi tăng gần gấp đôi → Dễ đội chi phí.',
          },
        ],
        summaryExplanation:
          'Ăn uống thông minh không phải là nhịn ăn, mà là cắt những khoản phí trung gian và đơn hàng gọi dư lúc đói bụng.',
      },
    },
  },
  25: {
    lessonId: 'day-25',
    dayNumber: 25,
    stageId: 2,
    title: 'Chi tiêu xã giao và áp lực đồng trang lứa',
    shortDescription: 'Giữ tình bạn đẹp mà không phải gồng ví theo những buổi tụ tập quá sức.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Nhận diện áp lực đồng trang lứa (Peer Pressure) trong ăn chơi và mua sắm.',
        'Biết cách đề xuất phương án tụ tập vui vẻ, vừa túi tiền mà không ngại ngùng.',
        'Thiết lập hạn mức xã giao riêng trong ngân sách tháng.',
      ],
      paragraphs: [
        'Rất nhiều bạn trẻ chi vượt ngân sách không phải vì bản thân muốn, mà vì ngại nói "không" khi nhóm bạn rủ đi ăn buffet 350.000 đ hay ngồi quán cà phê check-in đắt đỏ. Nỗi sợ bị chê "keo kiệt" hoặc bị bỏ lại phía sau dễ đẩy ví tiền vào cảnh âm cuối tháng.',
        'Bạn bè thực sự sẽ tôn trọng giới hạn tài chính của bạn. Thay vì từ chối cứng nhắc, bạn có thể chủ động gợi ý: "Tuần này mình đang tiết kiệm cho khóa học, tụi mình đổi sang quán ăn bình dân hoặc tụ tập nấu lẩu ở phòng cho vui và thoải mái nhé!"',
      ],
      exampleTitle: 'Ví dụ thực tế: Nghệ thuật nói "không" khéo léo',
      exampleBody:
        'Trong một tuần, nhóm bạn rủ Phương đi 3 buổi: cà phê 70.000 đ, nướng 280.000 đ và xem phim 150.000 đ (tổng 500.000 đ — vượt hạn mức giải trí cả tuần). Phương chọn đi buổi nướng cùng nhóm, khéo léo hẹn dịp khác cho buổi xem phim và rủ bạn thân tự pha trà nói chuyện ở công viên.',
      vibeQuote: 'Bạn tốt quý con người bạn, không quý hóa đơn bạn cố gồng để trả!',
      interaction: {
        type: 'quiz',
        prompt:
          'Cuối tháng bạn chỉ còn đủ tiền sinh hoạt cơ bản, nhưng nhóm bạn rủ đi ăn nhà hàng 300.000 đ/người. Phản ứng nào trưởng thành và lành mạnh nhất?',
        options: [
          {
            id: 'A',
            text: 'Vay tạm bạn khác hoặc quẹt thẻ tín dụng đi cho bằng bạn bằng bè.',
          },
          {
            id: 'B',
            text: 'Thẳng thắn và vui vẻ báo mình đang giữ ngân sách tháng này, hẹn nhóm dịp đầu tháng sau hoặc gợi ý kèo nhẹ nhàng hơn.',
          },
          {
            id: 'C',
            text: 'Im lặng không trả lời tin nhắn của cả nhóm.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Giao tiếp chân thành về ngân sách giúp bạn vừa bảo vệ ví tiền, vừa duy trì mối quan hệ lành mạnh mà không cần vay mượn hay né tránh.',
      },
    },
  },
  26: {
    lessonId: 'day-26',
    dayNumber: 26,
    stageId: 2,
    title: 'Chia nhỏ ngân sách tháng thành ngân sách tuần',
    shortDescription: 'Tránh tình trạng "đầu tháng huy hoàng, cuối tháng ăn mì" bằng hạn mức theo tuần.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu vì sao nhìn con số cả tháng dễ tạo ảo giác "còn nhiều tiền".',
        'Biết cách chia ngân sách chi tiêu biến đổi thành 4 phần bằng nhau theo tuần.',
        'Kiểm soát tốc độ tiêu tiền ngay từ tuần 1 thay vì đợi đến ngày 25 mới hoảng.',
      ],
      paragraphs: [
        'Khi nhìn thấy còn 2.400.000 đ tiền sinh hoạt cho cả tháng, não bộ dễ nghĩ "ô, nhiều quá, tiêu 500.000 đ hôm nay chắc không sao". Nhưng chỉ cần 3 ngày phóng tay như vậy là hơn nửa ngân sách tháng đã bốc hơi ngay trong tuần đầu tiên.',
        'Mẹo cực kỳ hiệu quả là chia ngân sách chi tiêu biến đổi cho 4 tuần. Ví dụ 2.400.000 đ/tháng tương đương 600.000 đ/tuần. Nếu tuần 1 bạn lỡ tiêu 700.000 đ, bạn biết ngay tuần 2 cần gói gọn còn 500.000 đ để tự cân bằng lại ngay lập tức.',
      ],
      exampleTitle: 'Bài toán thực tế: Chia hạn mức sinh hoạt 2.800.000 đ thành 4 tuần',
      exampleBody:
        'Sau khi trừ tiền trọ và tiết kiệm, Đạt còn 2.800.000 đ cho ăn uống, xăng xe và giải trí trong 4 tuần. Đạt chia đều thành 700.000 đ mỗi tuần và kiểm tra mục Thống kê trên MoneyCare vào mỗi tối Chủ Nhật.',
      vibeQuote: 'Chia tháng thành 4 tuần giúp bạn thấy phanh sớm trước khi ví lao dốc!',
      interaction: {
        type: 'calculation',
        prompt:
          'Ngân sách biến đổi của Đạt là 2.800.000 đ cho 4 tuần (700.000 đ/tuần). Nếu Tuần 1 Đạt lỡ chi 850.000 đ, để tổng 2 tuần đầu không vượt kế hoạch thì Tuần 2 Đạt chỉ nên chi tối đa bao nhiêu?',
        formulaHint: 'Gợi ý: Hạn mức 2 tuần = 1.400.000 đ; trừ đi 850.000 đ đã tiêu ở Tuần 1',
        options: [
          { id: 'opt-450k', label: '450.000 đ', value: 450000 },
          { id: 'opt-550k', label: '550.000 đ', value: 550000 },
          { id: 'opt-650k', label: '650.000 đ', value: 650000 },
          { id: 'opt-700k', label: '700.000 đ', value: 700000 },
        ],
        correctValue: 550000,
        explanation:
          'Chính xác: 1.400.000 đ − 850.000 đ = 550.000 đ. Điều chỉnh nhỏ 150.000 đ ngay ở Tuần 2 nhẹ nhàng hơn rất nhiều so với việc để dồn thành khoản hụt cả triệu vào cuối tháng.',
      },
    },
  },
  27: {
    lessonId: 'day-27',
    dayNumber: 27,
    stageId: 2,
    title: 'Đặt hạn mức từng danh mục trên MoneyCare',
    shortDescription: 'Tập trung kiểm soát 2–3 danh mục hay vượt chi thay vì bó buộc mọi khoản.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Hiểu lợi ích của việc đặt hạn mức tổng kết hợp hạn mức cho các danh mục trọng điểm.',
        'Nhận biết ý nghĩa 3 vùng cảnh báo ngân sách trên MoneyCare (An toàn, Cảnh báo ≥80%, Vượt mức >100%).',
        'Biết cách chọn 2–3 danh mục hay rò rỉ nhất để đặt hạn mức riêng.',
      ],
      paragraphs: [
        'Đặt tổng ngân sách tháng giúp bạn giữ trần chung, nhưng đôi khi tổng chi vẫn ổn trong khi riêng mục Mua sắm lại âm thầm ăn lẹm vào tiền Ăn uống. Vì vậy, trang Ngân sách trên MoneyCare cho phép bạn đặt thêm hạn mức riêng cho từng danh mục.',
        'Bạn không cần đặt hạn mức cho tất cả 8 danh mục nếu thấy rắc rối. Hãy nhìn lại biểu đồ Thống kê tháng trước, chọn ra 2–3 danh mục hay "trượt tay" nhất (thường là Ăn uống, Mua sắm, Giải trí) và đặt trần rõ ràng. Khi thanh tiến trình chạm mức 80% màu vàng, đó là tín hiệu tuyệt vời để giảm tốc kịp thời.',
      ],
      exampleTitle: 'Ví dụ thực tế: Cảnh báo vàng 80% cứu nguy giữa tháng',
      exampleBody:
        'Vân đặt hạn mức Mua sắm là 600.000 đ/tháng trên MoneyCare. Đến ngày 14, sau khi mua 2 món mỹ phẩm hết 500.000 đ, thanh ngân sách báo 83,3% (vùng Cảnh báo). Nhờ thấy cảnh báo sớm, Vân tạm dừng lướt sàn mua sắm suốt 2 tuần còn lại và giữ trọn kế hoạch tháng.',
      vibeQuote: 'Thấy đèn vàng 80% là nhả ga ngay, đừng đợi đèn đỏ mới thắng gấp nhé!',
      interaction: {
        type: 'quiz',
        prompt:
          'Ngày 15 trong tháng, danh mục "Giải trí" của bạn trên MoneyCare đã báo đạt 85% hạn mức (vùng cảnh báo vàng). Hành động nào hiệu quả nhất?',
        options: [
          {
            id: 'A',
            text: 'Xóa hạn mức danh mục Giải trí để không phải nhìn thấy cảnh báo màu vàng.',
          },
          {
            id: 'B',
            text: 'Chủ động chọn các hoạt động giải trí miễn phí hoặc ít tốn kém trong nửa tháng còn lại.',
          },
          {
            id: 'C',
            text: 'Chuyển các hóa đơn xem phim sang ghi vào danh mục "Hóa đơn" cho đẹp biểu đồ.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Cảnh báo 80% tồn tại để giúp bạn điều chỉnh hành vi sớm. Che giấu hay đổi sai danh mục chỉ làm sai lệch số liệu thật của chính bạn.',
      },
    },
  },
  28: {
    lessonId: 'day-28',
    dayNumber: 28,
    stageId: 2,
    title: 'Cắt "lãng phí im lặng": Đăng ký gói dịch vụ và phí ẩn',
    shortDescription: 'Rà soát các gói tự động gia hạn đang âm thầm rút tiền mỗi tháng.',
    durationMinutes: 4,
    isAvailable: true,
    content: {
      objectives: [
        'Nhận diện các khoản đăng ký định kỳ (subscription) dễ bị lãng quên.',
        'Thực hành buổi "tổng kiểm tra 10 phút" các gói đang trừ tiền tự động.',
        'Tính số tiền tiết kiệm được trong cả năm khi hủy các gói ít dùng.',
      ],
      paragraphs: [
        'Gói nghe nhạc 59.000 đ, gói xem phim 70.000 đ, dung lượng cloud 45.000 đ, gói hội viên giao hàng 29.000 đ, app chỉnh ảnh quên hủy sau 7 ngày dùng thử... Mỗi khoản chỉ vài chục nghìn và tự trừ âm thầm qua ví điện tử hoặc thẻ, nên nhiều người mất tiền suốt nửa năm mà không để ý.',
        'Hãy đặt lịch mỗi 3 tháng rà soát mục "Gói đăng ký" trên App Store/Google Play và lịch sử thanh toán tự động trên ví điện tử. Quy tắc đơn giản: gói nào 30 ngày qua bạn dùng chưa tới 2 lần thì hủy gia hạn ngay; khi nào cần dùng lại vẫn có thể đăng ký trong 1 phút.',
      ],
      exampleTitle: 'Bài toán thực tế: Dọn dẹp 3 gói thuê bao bỏ quên',
      exampleBody:
        'Bảo kiểm tra lại ví điện tử và phát hiện mình đang bị trừ tự động 3 gói ít dùng: app xem phim 70.000 đ/tháng, gói lưu trữ 45.000 đ/tháng và app học tiếng Anh đã bỏ 2 tháng nay giá 85.000 đ/tháng (tổng 200.000 đ/tháng).',
      vibeQuote: 'Hủy gói không dùng không làm bạn mất niềm vui — nó chỉ dừng cảnh mất tiền oan!',
      interaction: {
        type: 'calculation',
        prompt:
          'Nếu Bảo hủy 3 gói đăng ký không còn sử dụng với tổng phí 200.000 đ/tháng, Bảo sẽ giữ lại được bao nhiêu tiền trong 1 năm (12 tháng)?',
        formulaHint: 'Gợi ý phép tính: 200.000 đ × 12 tháng',
        options: [
          { id: 'opt-1200k', label: '1.200.000 đ', value: 1200000 },
          { id: 'opt-1800k', label: '1.800.000 đ', value: 1800000 },
          { id: 'opt-2400k', label: '2.400.000 đ', value: 2400000 },
          { id: 'opt-3000k', label: '3.000.000 đ', value: 3000000 },
        ],
        correctValue: 2400000,
        explanation:
          'Chính xác: 200.000 đ × 12 tháng = 2.400.000 đ/năm — đủ để đóng một khóa học kỹ năng hoặc nạp thẳng vào quỹ dự phòng của bạn!',
      },
    },
  },
  29: {
    lessonId: 'day-29',
    dayNumber: 29,
    stageId: 2,
    title: 'Khi lỡ vượt ngân sách: Xử lý bình tĩnh, không bỏ cuộc',
    shortDescription: 'Biết cách xử lý thông minh khi tháng này phát sinh vượt hạn mức thay vì chán nản bỏ ghi chép.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Tránh hiệu ứng "đã lỡ rồi thì tiêu tới luôn" khi vượt ngân sách.',
        'Phân biệt vượt ngân sách do sự cố bất khả kháng và do mất kiểm soát mua sắm.',
        'Áp dụng quy trình 3 bước điều chỉnh ngân sách lành mạnh.',
      ],
      paragraphs: [
        'Rất nhiều người bỏ app quản lý chi tiêu ngay tháng đầu chỉ vì thấy thanh ngân sách chuyển sang màu đỏ vượt 105%. Họ có tâm lý "thôi tháng này hỏng rồi, để tháng sau làm lại" và thả phanh tiêu thêm cả triệu đồng.',
        'Ngân sách không phải bài thi trắc nghiệm chỉ có Đậu hoặc Trượt. Khi lỡ vượt hạn mức, hãy thực hiện 3 bước: (1) Tìm nguyên nhân (do sửa xe/khám bệnh hay do mua sắm bốc đồng?), (2) Cân đối lại bằng cách thu gọn nhóm Mong muốn ở các tuần còn lại, và (3) Tinh chỉnh hạn mức tháng tới thực tế hơn nếu hạn mức cũ quá chật.',
      ],
      exampleTitle: 'Ví dụ thực tế: Vượt ngân sách 300.000 đ vì sửa xe giữa tháng',
      exampleBody:
        'Tháng 11, xe máy của Huy bị thủng lốp và thay nhông xích mất 450.000 đ khiến ngân sách vượt 300.000 đ. Thay vì bỏ ghi chép, Huy vẫn nhập đầy đủ giao dịch vào MoneyCare, tạm giảm 200.000 đ tiền mua sắm và 100.000 đ tiền cà phê để kéo tổng chi cuối tháng về đúng kế hoạch.',
      vibeQuote: 'Lỡ vấp thì đứng dậy đi tiếp, đừng thấy đèn đỏ rồi tắt app luôn nhé!',
      interaction: {
        type: 'quiz',
        prompt:
          'Ngày 20 trong tháng, bạn phát hiện tổng chi tiêu đã vượt ngân sách dự kiến 250.000 đ. Cách phản ứng nào tốt nhất?',
        options: [
          {
            id: 'A',
            text: 'Ngừng ghi chép 10 ngày cuối tháng để đỡ thấy số đỏ, tháng sau ghi lại từ đầu.',
          },
          {
            id: 'B',
            text: 'Tiếp tục ghi chép trung thực, xem nguyên nhân vượt chi và thu gọn các khoản không thiết yếu trong 10 ngày còn lại.',
          },
          {
            id: 'C',
            text: 'Tăng gấp đôi hạn mức ngân sách cho đỡ báo đỏ dù thu nhập không đổi.',
          },
        ],
        correctOptionId: 'B',
        explanation:
          'Tiếp tục ghi chép trung thực và điều chỉnh sớm giúp mức vượt dừng lại ở 250.000 đ thay vì phình to thành 1.000.000 đ, đồng thời cho bạn dữ liệu chuẩn để lập ngân sách tháng sau.',
      },
    },
  },
  30: {
    lessonId: 'day-30',
    dayNumber: 30,
    stageId: 2,
    title: 'Tổng kết Chương 2 – Làm chủ ngân sách & mua sắm tỉnh táo',
    shortDescription: 'Hệ thống lại bộ công cụ ngân sách và kiểm soát mua sắm để mở khóa Chương 3.',
    durationMinutes: 5,
    isAvailable: true,
    content: {
      objectives: [
        'Ôn tập trọn bộ kỹ năng Chương 2: 50/30/20 linh hoạt, chia ngân sách tuần, quy tắc 48h, Cost Per Use.',
        'Phân biệt rõ chiến lược mua sắm thông minh và cái bẫy tiêu dùng cảm xúc.',
        'Sẵn sàng bước sang Chương 3: Tiết kiệm, quỹ dự phòng và quản lý nợ/thẻ tín dụng.',
      ],
      paragraphs: [
        'Chúc mừng bạn đã hoàn thành chặng đường Chương 2! Từ giờ, mỗi lần Shopee báo Flash Sale hay ví điện tử gửi mã giảm giá, bạn đã có đủ bộ "giáp lý trí": ngân sách rõ ràng, quy tắc chờ 48 giờ, thước đo giờ làm việc và chỉ số chi phí mỗi lần dùng.',
        'Kiểm soát chi tiêu tốt chính là đòn bẩy để tạo ra tiền dư mỗi tháng. Ở Chương 3 tiếp theo, chúng ta sẽ cùng học cách giữ chặt khoản tiền dư đó bằng quỹ dự phòng khẩn cấp và tránh những cái bẫy nợ nần nguy hiểm.',
      ],
      exampleTitle: 'Nhìn lại nâng cấp của chiếc ví sau Chương 2',
      exampleBody:
        'Người làm chủ Chương 2 không còn sợ cuối tháng: họ chia tiền ngay ngày nhận lương, biết cách nói "không" khéo léo trước cám dỗ mua sắm và luôn kiểm tra cảnh báo ngân sách trước khi rút ví.',
      vibeQuote: 'Lý trí đã thắng Shopee! Chào mừng bạn chuẩn bị mở khóa Chương 3 nhé!',
      interaction: {
        type: 'classification',
        prompt:
          'Ôn tập cuối Chương 2 — Hãy phân loại 4 hành vi mua sắm dưới đây thành "Lý trí lên tiếng" hoặc "Cảm xúc dẫn dắt":',
        categoryALabel: 'Lý trí lên tiếng',
        categoryBLabel: 'Cảm xúc dẫn dắt',
        items: [
          {
            id: 'c2-48h',
            label: 'Cho món đồ 350k vào giỏ và chờ 48 giờ trước khi quyết định',
            detail: 'Kiểm tra lại nhu cầu và hạn mức ngân sách sau 2 ngày',
            correctCategory: 'need',
            explanation:
              'Chờ 48 giờ loại bỏ quyết định bốc đồng theo dopamine → Lý trí lên tiếng.',
          },
          {
            id: 'c2-cpu',
            label: 'Đầu tư đôi giày bền 800k đi học suốt cả năm thay vì mua 3 đôi rẻ mau hỏng',
            detail: 'Tính theo chi phí mỗi lần sử dụng (Cost Per Use)',
            correctCategory: 'need',
            explanation:
              'Đánh giá theo độ bền và tần suất dùng thực tế giúp tiết kiệm dài hạn → Lý trí lên tiếng.',
          },
          {
            id: 'c2-freeship',
            label: 'Nhặt thêm đồ lặt vặt 120k chưa cần chỉ để miễn phí ship 20k',
            detail: 'Tổng số tiền rời ví tăng thêm 100k',
            correctCategory: 'want',
            explanation:
              'Chi thêm nhiều tiền hơn để tránh một khoản phí ship nhỏ là bẫy tâm lý → Cảm xúc dẫn dắt.',
          },
          {
            id: 'c2-giveup',
            label: 'Thấy ngân sách vượt 10% nên bỏ ghi chép luôn và mua sắm xả stress',
            detail: 'Hiệu ứng "đã lỡ rồi thì tiêu tới luôn"',
            correctCategory: 'want',
            explanation:
              'Bỏ cuộc khi vượt ngân sách khiến thâm hụt phình to không kiểm soát → Cảm xúc dẫn dắt.',
          },
        ],
        summaryExplanation:
          'Xuất sắc! Bạn đã hoàn thành trọn vẹn Chương 2. Hãy bấm Hoàn thành bài học để tự động mở khóa Chương 3: "Cuối tháng không ăn mì gói"!',
      },
    },
  },
};
