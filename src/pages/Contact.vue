<script setup>
import CommonButton from "../components/CommonButton.vue";
import Footer from "../components/Footer.vue";
import Header from "../components/Header.vue";
import PageHero from "../components/PageHero.vue";
import SectionHeading from "../components/SectionHeading.vue";

const googleFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSfa7SwBB-xbGtgzF1lK2kk8xqUQGtMiGroHzUV4yj_jzeF3Fw/viewform";
const xContactUrl = "https://x.com/mafuyu91228496";
</script>

<template>
  <div class="contact-page">
    <Header current-page="contact" />

    <main>
      <PageHero label="07 / GET IN TOUCH" title="CONTACT" description="EMOTiONへのお問い合わせはこちら。" />

      <section class="section" aria-labelledby="contact-heading">
        <SectionHeading label="01 / CONTACT US" title="GET IN TOUCH" />
        <p>
          お仕事のご依頼、コラボレーション、その他のお問い合わせは
          以下の窓口からお願いいたします。
        </p>

        <div class="contact-container">
          <article class="contact-card">
            <div class="contact-icon" aria-hidden="true">✉</div>
            <h3>GOOGLE FORM</h3>
            <p>お問い合わせは専用フォームからお願いいたします。</p>
            <CommonButton :href="googleFormUrl" target="_blank" label="SEND INQUIRY" appearance="streaming">
              <span aria-hidden="true">↗</span>
            </CommonButton>
          </article>

          <article class="contact-card">
            <div class="contact-icon" aria-hidden="true">X</div>
            <h3>SOCIAL MEDIA</h3>
            <p>SNSからのお問い合わせはこちら</p>
            <CommonButton :href="xContactUrl" target="_blank" label="CONTACT ON X" appearance="streaming">
              <span aria-hidden="true">↗</span>
            </CommonButton>
          </article>
        </div>
      </section>

      <section class="section contact-message">
        <SectionHeading label="02 / MESSAGE" title="LET'S CREATE EMOTION." />
        <p>私たちと一緒に、新しいエンターテインメントを創りませんか？</p>
      </section>
    </main>

    <Footer copyright="© 2026 EMOTiON. ALL RIGHTS RESERVED." />
  </div>
</template>
