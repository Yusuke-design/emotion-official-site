<template>
  <div class="preview-shell">
    <Header />

    <main class="preview-content" aria-labelledby="preview-title">
      <p class="preview-label">MIGRATION FOUNDATION / 01</p>
      <h1 id="preview-title">A NEW<br /><span>FRAMEWORK.</span></h1>
      <p class="preview-copy">
        Vue.js の導入準備ができました。既存ページはそのまま利用できます。
      </p>
      <a class="preview-link" href="/index.html">既存サイトへ戻る <span aria-hidden="true">↗</span></a>
    </main>

    <Footer class="preview-footer">EMOTiON OFFICIAL / VUE PREVIEW</Footer>
  </div>
</template>

<script setup>
import Footer from "./components/Footer.vue";
import Header from "./components/Header.vue";
</script>
