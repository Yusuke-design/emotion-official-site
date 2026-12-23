(() => {
  const members = {
    kyoya: {
      name: "KYOYA",
      image: "images/kyoya.png",
      description: "Kから始まる有名私立大学の文系学部出身。真面目・堅実・誠実をモットーとする人物。冷静な視点と探究心を持ち、EMOTiONの世界を支える。",
      role: "正統派担当",
      personality: "真面目・堅実・誠実",
      hobby: "筋トレ・読書",
      age: "22歳",
      stats: { str: 100, int: 88, cre: 68, spd: 57, men: 86, cha: 74 }
    },
    coco: {
      name: "CoCo",
      image: "images/coco.png",
      description: "元は池袋や歌舞伎町でメンコンやっていた。明るく自由奔放な盛り上げ担当。人を楽しませることが大好き。音楽や企画を通して、みんなに笑顔を届ける。",
      role: "盛り上げ担当",
      personality: "明るい・自由奔放",
      hobby: "ゲーム・コスプレ・酒",
      age: "22歳",
      stats: { str: 63, int: 23, cre: 92, spd: 84, men: 75, cha: 96 }
    }
  };

  const profileImage = document.getElementById("member-image");
  const profileName = document.getElementById("member-name");
  const profileDescription = document.getElementById("member-description");
  const profileDetails = document.getElementById("member-details");
  const tabs = document.querySelectorAll(".member-tab");
  const statusTabs = document.querySelectorAll(".rpg-status-tab");

  const statusImage = document.getElementById("status-image");
  const statusName = document.getElementById("status-name");
  const statusRole = document.getElementById("status-role");
  const statusDescription = document.getElementById("status-description");
  const statusAge = document.getElementById("status-age");
  const statusHobby = document.getElementById("status-hobby");
  const statusPersonality = document.getElementById("status-personality");

  function renderMember(key) {
    const member = members[key];
    if (!member) return;

    profileImage.src = member.image;
    profileImage.alt = member.name;
    profileName.textContent = member.name;
    profileDescription.textContent = member.description;
    profileDetails.innerHTML = `<p><span>ROLE</span> ${member.role}</p><p><span>PERSONALITY</span> ${member.personality}</p><p><span>HOBBY</span> ${member.hobby}</p>`;

    statusImage.src = member.image;
    statusImage.alt = member.name;
    statusName.textContent = member.name;
    statusRole.textContent = member.role;
    statusDescription.textContent = member.description;
    statusAge.textContent = member.age;
    statusHobby.textContent = member.hobby;
    statusPersonality.textContent = member.personality;

    document.querySelectorAll(".rpg-stat").forEach((stat) => {
      const value = member.stats[stat.dataset.stat];
      const meter = stat.querySelector(".rpg-stat-track");
      const bar = meter.querySelector("span");
      stat.querySelector(".rpg-stat-label strong").textContent = value;
      meter.setAttribute("aria-valuenow", value);
      bar.style.width = "0%";
      requestAnimationFrame(() => {
        bar.style.width = `${value}%`;
      });
    });

    tabs.forEach((tab) => {
      const isActive = tab.dataset.member === key;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-pressed", String(isActive));
    });

    statusTabs.forEach((tab) => {
      const isActive = tab.dataset.member === key;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-pressed", String(isActive));
    });
  }

  tabs.forEach((tab) => tab.addEventListener("click", () => renderMember(tab.dataset.member)));
  statusTabs.forEach((tab) => tab.addEventListener("click", () => renderMember(tab.dataset.member)));
  renderMember("kyoya");
})();
