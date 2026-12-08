function imgPath(file) {
  if (!file) return '';
  var isSub = location.pathname.indexOf('/en/') !== -1
         || location.pathname.indexOf('/zh/') !== -1
         || location.pathname.indexOf('/ru/') !== -1
         || location.pathname.indexOf('/es/') !== -1;
  return (isSub ? '../img/' : 'img/') + file.toLowerCase();
}

function detailUrl(id) {
  var isZh = location.pathname.indexOf('/zh/') !== -1;
  var isEs = location.pathname.indexOf('/es/') !== -1;
  var isEn = location.pathname.indexOf('/en/') !== -1;
  var isRu = location.pathname.indexOf('/ru/') !== -1;
  var prefix = (isZh || isEn || isRu || isEs) ? 'product.html' : 'en/product.html';
  return prefix + '?id=' + id;
}

function renderProducts(containerId, cat, onlyFeatured, limit) {
  var container = document.getElementById(containerId);
  if (!container) {
    console.warn('[render] container not found:', containerId);
    return;
  }

  var list = window.PRODUCTS.filter(function (x) {
    if (cat && x.cat !== cat) return false;
    if (onlyFeatured && !x.featured) return false;
    return true;
  });

  if (limit && limit > 0) {
    list = list.slice(0, limit);
  }

  if (!list.length) {
    container.innerHTML = '<p style="padding:40px;text-align:center;">No products found.</p>';
    return;
  }

  var html = '<div class="product-grid">';
  list.forEach(function (p) {
    var saveBadge = '';
    if (p.originalPrice && p.originalPrice > p.price) {
      var pct = Math.round((1 - p.price / p.originalPrice) * 100);
      saveBadge = '<span class="badge-save" style="background:#c9a96e !important; color:#ffffff !important; font-weight:600 !important; padding:4px 10px !important; border-radius:4px !important; border:none !important; box-shadow:none !important;" style="background:#c9a96e !important; color:#ffffff !important; font-weight:bold !important; padding:4px 10px !important; border-radius:4px !important; border:none !important; box-shadow:none !important; text-shadow:none !important; font-size:12px !important;">Final Clearance</span>';
    }
    var outOfStock = (p.stock <= 0);
    html += ''
      + '<div class="product-card" style="display:flex;flex-direction:column;">'
      +   '<a href="' + detailUrl(p.id) + '" style="text-decoration:none;color:inherit;">'
      +     '<div class="img-wrap">'
      +       '<img src="' + imgPath(p.images[0]) + '" alt="' + p.name + '" loading="lazy" style="width:100%; height:220px; object-fit:contain; background:#f9f9f9;">'
      +       saveBadge
      +     '</div>'
      +     '<h3>' + p.name + '</h3>'
      +     '<p class="sku">' + p.id.toUpperCase() + '</p>'
      +     '<div class="price">'
      +       '<b>$' + p.price + '</b>'
      +       (p.originalPrice ? '<s>$' + p.originalPrice + '</s>' : '')
      +     '</div>'
      +     '<div class="meta">' + p.dimensions + ' | Stock: ' + p.stock + '</div>'
      +   '</a>'
      +   '<div style="padding:0 16px 16px;">'
      +     (outOfStock
              ? '<button disabled style="width:100%;background:#ccc;color:#fff;padding:10px;border:none;border-radius:6px;cursor:not-allowed;">Out of Stock</button>'
              : '<button onclick="addToCart(\'' + p.id + '\')" style="width:100%;background:#c9a96e;color:#fff;padding:10px;border:none;border-radius:6px;font-weight:600;cursor:pointer;">Add to Cart</button>')
      +   '</div>'
      + '</div>';
  });
  html += '</div>';
  container.innerHTML = html;
}
