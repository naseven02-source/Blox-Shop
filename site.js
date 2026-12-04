
// ===== ຟັງຊັນກາງ ໃຊ້ທຸກໜ້າ =====

// ເຊື່ອມຕໍ່ Supabase
const db = (
  window.supabase &&
  typeof SUPABASE_URL !== "undefined" &&
  typeof SUPABASE_KEY !== "undefined" &&
  SUPABASE_URL.indexOf("YOUR_") < 0
)
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
  : null;


// ປ້ອງກັນ HTML Injection
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c];
  });
}


// ຈັດຮູບແບບລາຄາ
function fmt(n) {
  return Number(n || 0).toLocaleString("en-US") + " ₭";
}


// ລິ້ງຕິດຕໍ່ຮ້ານ
function chatLink(msg) {
  if (typeof SITE !== "undefined" && SITE.whatsapp) {
    return "https://wa.me/" + SITE.whatsapp +
      "?text=" + encodeURIComponent(msg);
  }

  if (typeof SITE !== "undefined" && SITE.chatUrl) {
    return SITE.chatUrl;
  }

  return "#";
}


// ຕັ້ງຄ່າສ່ວນກາງຂອງເວັບ
function setupCommon() {

  // ຊື່ຮ້ານ
  var bMain = document.getElementById("bMain");
  var bAcc = document.getElementById("bAcc");

  if (bMain && typeof SITE !== "undefined") {
    bMain.textContent = SITE.brandMain || "BLOX";
  }

  if (bAcc && typeof SITE !== "undefined") {
    bAcc.textContent = SITE.brandAccent || "SHOP";
  }


  // ປຸ່ມຕິດຕໍ່
  var fab = document.getElementById("fab");

  if (fab) {
    fab.href = chatLink("ສະບາຍດີ ຢາກສອບຖາມສິນຄ້າ");
  }


  // ເອັບເຟັກຫິມະ
  var snow = document.getElementById("snow");

  if (snow && snow.children.length === 0) {

    for (var i = 0; i < 30; i++) {

      var f = document.createElement("div");

      f.className = "flake";
      f.textContent = "❄";

      f.style.left = Math.random() * 100 + "vw";
      f.style.fontSize = (10 + Math.random() * 14) + "px";
      f.style.animationDuration = (6 + Math.random() * 8) + "s";
      f.style.animationDelay = (-Math.random() * 10) + "s";

      snow.appendChild(f);
    }
  }
}
