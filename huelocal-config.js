/* HueLocal Pass – CẤU HÌNH GÓI & THANH TOÁN. Chủ dự án chỉnh file này (không cần sửa code khác). */
window.HL_CONFIG = {
  currency: 'USD',                       // 'USD' hoặc 'VND'
  prices: {                              // giá minh họa – thay bằng giá thật của bạn
    plus:    { month: 4.99, year: 49 },  // nếu dùng VND ví dụ: { month: 99000, year: 990000 }
    premium: { month: 9.99, year: 99 }
  },
  trialDays: 7,                          // số ngày dùng thử (mỗi hộ chiếu 1 lần)
  free: { aiPerDay: 5, stamps: 5 },      // giới hạn của gói Free
  bonusPct: { plus: 10, premium: 25 },   // % HuePoints thưởng thêm mỗi dấu mốc
  packBonus: 50,                         // HuePoints thưởng khi hoàn thành 1 bộ nhiệm vụ đặc biệt (Premium)
  payment: {                             // để trống = hệ thống chỉ ghi "sẽ gửi hướng dẫn qua liên hệ"
    bankName: '',
    accountNumber: '',
    accountHolder: '',
    qrImage: ''                          // đường dẫn ảnh mã QR chuyển khoản, ví dụ 'bank-qr.jpg'
  },
  /* Chuỗi bí mật dùng để SINH và KIỂM TRA mã kích hoạt. HÃY ĐỔI thành chuỗi riêng của bạn trước khi dùng thật.
     Lưu ý: vì web chạy hoàn toàn trên trình duyệt nên chuỗi này không thể giấu tuyệt đối; xem hướng dẫn nâng cấp máy chủ. */
  activationSecret: 'DOI-CHUOI-BI-MAT-NAY-TRUOC-KHI-DUNG'
};
