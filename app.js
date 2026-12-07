// MOMCARE Website Interactive Scripts
(function () {
  // 1. Mobile navigation toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => navLinks.classList.remove("open"))
    );
  }

  // 1b. Smooth scrolling on in-page anchor clicks
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (id && id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });

  // 2. Hero dashboard tab switching
  const dashTabs = document.querySelectorAll(".dash-tab");
  const dashPanels = document.querySelectorAll(".dash-panel");
  dashTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      dashTabs.forEach((b) => b.classList.remove("active"));
      dashPanels.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      const target = document.getElementById("tab-" + btn.dataset.tab);
      if (target) target.classList.add("active");
    });
  });

  // 3. Package selection buttons -> scroll to booking form and select option
  const pkgSelect = document.getElementById("pkgSelect");
  document.querySelectorAll(".select-pkg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (pkgSelect && btn.dataset.pkg) {
        pkgSelect.value = btn.dataset.pkg;
      }
      const bookingSection = document.getElementById("dat-lich");
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Set default booking date to tomorrow
  const visitDate = document.getElementById("visitDate");
  if (visitDate) {
    const tmr = new Date();
    tmr.setDate(tmr.getDate() + 1);
    visitDate.value = tmr.toISOString().split("T")[0];
  }

  // 4. Standard 10-item EPDS Screening (Cox et al., 1987)
  // Items 1, 2, 4 scored 0,1,2,3; Items 3, 5, 6, 7, 8, 9, 10 reverse-scored 3,2,1,0
  const epdsItems = [
    {
      q: "1. Trong 7 ngày qua, tôi có thể cười và nhìn thấy khía cạnh vui vẻ của sự việc:",
      opts: [
        { text: "Nhiều như trước đây", score: 0 },
        { text: "Không nhiều như trước", score: 1 },
        { text: "Ít hơn hẳn trước đây", score: 2 },
        { text: "Hoàn toàn không thể", score: 3 },
      ],
    },
    {
      q: "2. Tôi mong đợi những điều tốt đẹp đến với mình với niềm hứng khởi:",
      opts: [
        { text: "Nhiều như tôi từng mong đợi", score: 0 },
        { text: "Ít hơn trước đây một chút", score: 1 },
        { text: "Ít hơn trước đây rất nhiều", score: 2 },
        { text: "Hầu như không còn", score: 3 },
      ],
    },
    {
      q: "3. Tôi tự trách bản thân một cách không cần thiết khi mọi việc không suôn sẻ:",
      opts: [
        { text: "Có, hầu hết mọi lúc", score: 3 },
        { text: "Có, thỉnh thoảng", score: 2 },
        { text: "Không thường xuyên", score: 1 },
        { text: "Không, chưa bao giờ", score: 0 },
      ],
    },
    {
      q: "4. Tôi cảm thấy lo âu hoặc bồn chồn mà không có lý do chính đáng:",
      opts: [
        { text: "Không hề", score: 0 },
        { text: "Hầu như không", score: 1 },
        { text: "Có, đôi lúc", score: 2 },
        { text: "Có, rất thường xuyên", score: 3 },
      ],
    },
    {
      q: "5. Tôi cảm thấy sợ hãi hoặc hoảng loạn mà không có lý do rõ ràng:",
      opts: [
        { text: "Có, khá thường xuyên", score: 3 },
        { text: "Có, đôi khi", score: 2 },
        { text: "Không, hiếm khi", score: 1 },
        { text: "Không hề", score: 0 },
      ],
    },
    {
      q: "6. Mọi việc dồn nén khiến tôi cảm thấy quá tải, không thể xoay xở nổi:",
      opts: [
        { text: "Có, phần lớn thời gian tôi không xoay xở được", score: 3 },
        { text: "Có, đôi lúc không xoay xở tốt như mọi khi", score: 2 },
        { text: "Không, hầu như tôi vẫn xoay xở tốt", score: 1 },
        { text: "Không, tôi vẫn giải quyết tốt như mọi khi", score: 0 },
      ],
    },
    {
      q: "7. Tôi cảm thấy buồn bã hoặc bất hạnh đến mức khó ngủ:",
      opts: [
        { text: "Có, hầu hết thời gian", score: 3 },
        { text: "Có, khá thường xuyên", score: 2 },
        { text: "Không thường xuyên", score: 1 },
        { text: "Không hề", score: 0 },
      ],
    },
    {
      q: "8. Tôi cảm thấy buồn tủi hoặc suy sụp tinh thần:",
      opts: [
        { text: "Có, hầu hết thời gian", score: 3 },
        { text: "Có, khá thường xuyên", score: 2 },
        { text: "Không thường xuyên", score: 1 },
        { text: "Không hề", score: 0 },
      ],
    },
    {
      q: "9. Tôi cảm thấy bất hạnh đến mức bật khóc:",
      opts: [
        { text: "Có, hầu hết thời gian", score: 3 },
        { text: "Có, khá thường xuyên", score: 2 },
        { text: "Chỉ thỉnh thoảng", score: 1 },
        { text: "Không, chưa bao giờ", score: 0 },
      ],
    },
    {
      q: "10. Ý nghĩ tự làm hại bản thân đã từng xuất hiện trong đầu tôi:",
      opts: [
        { text: "Có, khá thường xuyên", score: 3 },
        { text: "Đôi khi", score: 2 },
        { text: "Hầu như không", score: 1 },
        { text: "Chưa bao giờ", score: 0 },
      ],
    },
  ];

  const qContainer = document.getElementById("epdsQuestions");
  if (qContainer) {
    qContainer.innerHTML = epdsItems
      .map(
        (item, idx) => `
      <div class="epds-q">
        <div class="epds-q-title">${item.q}</div>
        <div class="epds-options">
          ${item.opts
            .map(
              (opt, oIdx) => `
            <label class="epds-opt">
              <input type="radio" name="epds_q_${idx}" value="${opt.score}" ${oIdx === 0 ? "" : ""} />
              <span>${opt.text}</span>
            </label>
          `
            )
            .join("")}
        </div>
      </div>
    `
      )
      .join("");
  }

  const epdsForm = document.getElementById("epdsForm");
  const epdsResetBtn = document.getElementById("epdsResetBtn");
  const resultCard = document.getElementById("epdsResultCard");
  const scoreVal = document.getElementById("epdsScoreVal");
  const statusTitle = document.getElementById("epdsStatusTitle");
  const statusDesc = document.getElementById("epdsStatusDesc");
  const actionBtn = document.getElementById("epdsActionBtn");

  if (epdsForm) {
    epdsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let total = 0;
      let q10Score = 0;
      for (let i = 0; i < epdsItems.length; i++) {
        const checked = epdsForm.querySelector(`input[name="epds_q_${i}"]:checked`);
        if (!checked) {
          alert(`Mẹ vui lòng hoàn thành Câu ${i + 1} để hệ thống tính điểm chính xác.`);
          return;
        }
        const val = parseInt(checked.value, 10);
        total += val;
        if (i === 9) q10Score = val;
      }

      scoreVal.textContent = String(total).padStart(2, "0");
      resultCard.classList.remove("level-ok", "level-warn", "level-danger");

      if (total >= 13 || q10Score > 0) {
        resultCard.classList.add("level-danger");
        statusTitle.textContent = "Cảnh báo đỏ: Cần thăm khám chuyên khoa";
        statusDesc.innerHTML =
          "Điểm sàng lọc ở ngưỡng nguy cơ cao hoặc có dấu hiệu cần hỗ trợ tâm lý ngay. Điều dưỡng MOMCARE sẽ kết nối gia đình với <strong>Bác sĩ chuyên khoa / BVĐK vùng Tây Nguyên</strong>.";
        actionBtn.textContent = "Gọi Hotline khẩn: 0945 868 229";
        actionBtn.href = "tel:0945868229";
      } else if (total >= 10) {
        resultCard.classList.add("level-warn");
        statusTitle.textContent = "Mức độ Cần quan tâm (10 – 12 điểm)";
        statusDesc.textContent =
          "Mẹ có dấu hiệu căng thẳng tâm lý sau sinh mức độ nhẹ–trung bình. Khuyến nghị đặt lịch chăm sóc thư giãn tại Trung tâm và sàng lọc lại sau 7–14 ngày.";
        actionBtn.textContent = "Đặt lịch tư vấn tại Trung tâm";
        actionBtn.href = "#dat-lich";
      } else {
        resultCard.classList.add("level-ok");
        statusTitle.textContent = "Trạng thái tâm lý ổn định (0 – 9 điểm)";
        statusDesc.textContent =
          "Sức khỏe tinh thần của mẹ hiện ở ngưỡng an toàn. Mẹ tiếp tục nghỉ ngơi khoa học và làm lại bài test EPDS vào tuần 2 và tuần 6 sau sinh.";
        actionBtn.textContent = "Đặt lịch chăm sóc tại Trung tâm";
        actionBtn.href = "#dat-lich";
      }
    });
  }

  if (epdsResetBtn && epdsForm) {
    epdsResetBtn.addEventListener("click", () => {
      epdsForm.reset();
      scoreVal.textContent = "--";
      resultCard.classList.remove("level-ok", "level-warn", "level-danger");
      statusTitle.textContent = "Chưa thực hiện đánh giá";
      statusDesc.innerHTML =
        'Mẹ hãy chọn phương án phù hợp nhất ở 10 câu hỏi bên cạnh và nhấn <strong>"Tính điểm sàng lọc EPDS"</strong> để nhận tư vấn phân tầng.';
      actionBtn.textContent = "Đặt lịch tư vấn tại Trung tâm";
      actionBtn.href = "#dat-lich";
    });
  }

  // 5. Booking Form Modal
  const bookingForm = document.getElementById("bookingForm");
  const bookingModal = document.getElementById("bookingModal");
  const modalSummary = document.getElementById("modalSummary");
  const modalCode = document.getElementById("modalCode");
  const closeModalBtn = document.getElementById("closeModalBtn");

  if (bookingForm && bookingModal) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("momName").value.trim();
      const phone = document.getElementById("momPhone").value.trim();
      const pkg = document.getElementById("pkgSelect").value;
      const date = document.getElementById("visitDate").value;
      const slot = document.getElementById("visitSlot").value;

      const randId = Math.floor(1000 + Math.random() * 9000);
      modalCode.textContent = `MC-2026-${randId}`;
      modalSummary.innerHTML = `Cảm ơn chị <strong>${name}</strong> (${phone}). Trung tâm MOMCARE đã giữ phòng chăm sóc cho <strong>${pkg}</strong> vào khung giờ <strong>${slot}</strong> ngày <strong>${date}</strong> tại 128 Lý Thường Kiệt, TP. Buôn Ma Thuột.`;
      bookingModal.hidden = false;
    });
  }

  if (closeModalBtn && bookingModal) {
    closeModalBtn.addEventListener("click", () => {
      bookingModal.hidden = true;
    });
    bookingModal.addEventListener("click", (e) => {
      if (e.target === bookingModal) bookingModal.hidden = true;
    });
  }
})();
