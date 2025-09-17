const showCouponBtn = document.querySelector('.show-coupon');
const modal = document.getElementById('couponModal');
const closeBtn = document.querySelector('.close');
const decreaseBtn = document.querySelector('.decrease');
const increaseBtn = document.querySelector('.increase');
const couponCount = document.getElementById('couponCount');
const confirmBtn = document.querySelector('.confirm-btn');

// 点击显示优惠券按钮，显示模态框
showCouponBtn.addEventListener('click', function () {
  modal.style.display = 'block';
});

// 点击关闭按钮，隐藏模态框
closeBtn.addEventListener('click', function () {
  modal.style.display = 'none';
});

// 点击模态框外部，隐藏模态框
window.addEventListener('click', function (event) {
  if (event.target === modal) {
    modal.style.display = 'none';
  }
});

// 减少优惠券张数
decreaseBtn.addEventListener('click', function () {
  let count = parseInt(couponCount.textContent);
  if (count > 1) {
    couponCount.textContent = count - 1;
  }
});

// 增加优惠券张数
increaseBtn.addEventListener('click', function () {
  let count = parseInt(couponCount.textContent);
  // 假设最多可以选择 9 张（因为持有 9 张）
  if (count < 9) {
    couponCount.textContent = count + 1;
  }
});

// 点击确认按钮的逻辑（这里只是简单的提示，可根据实际需求修改）
confirmBtn.addEventListener('click', function () {
  alert(`您选择使用 ${couponCount.textContent} 张优惠券`);
  modal.style.display = 'none';
});