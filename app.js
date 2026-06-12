// =============================================
// 1. LIKE BUTTON
// =============================================
const likes = document.querySelectorAll('.likee');

likes.forEach(like => {
  like.addEventListener('click', () => {
    like.classList.toggle('active');
    if (like.classList.contains('active')) {
      like.textContent = '❤️';
    } else {
      like.textContent = '🤍';
    }
  });
});

// =============================================
// 2. SEE ALL BUTTON (toggle hidden cards)
// =============================================
const btn = document.querySelector('.btn');
const hiddenCards = document.querySelectorAll('.card.hidden');
let expanded = false;

btn.addEventListener('click', () => {
  expanded = !expanded;

  hiddenCards.forEach(card => {
    if (expanded) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });

  if (expanded) {
    btn.textContent = 'Close ▴';
  } else {
    btn.textContent = 'See all ▾';
  }
});

// =============================================
// 3. SEARCH / FILTER CARDS
// =============================================
const productInp = document.querySelector('#productInp');
const cards = document.querySelectorAll('.card');

productInp.addEventListener('input', () => {
  const value = productInp.value.toLowerCase().trim();

  cards.forEach(card => {
    const title = card.querySelector('h3').textContent.toLowerCase();

    // Agar karta "hidden" klassida bo'lsa va qidiruv bo'sh bo'lsa – yashiramiz
    const isHiddenByDefault = card.classList.contains('hidden');

    if (value === '') {
      // Qidiruv bo'sh bo'lganda asl holatga qaytamiz
      if (!expanded && isHiddenByDefault) {
        card.style.display = 'none';
      } else {
        card.style.display = 'flex';
      }
    } else {
      // Qidiruv bo'yicha filtrlash
      if (title.includes(value)) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    }
  });
});//
//======================================

//===========================