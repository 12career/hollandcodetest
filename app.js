const questions = [
  { id: 1, text: "我對籌辦活動或比賽感興趣", type: "E" },
  { id: 2, text: "我享受說服別人接受我的想法", type: "E" },
  { id: 3, text: "我喜歡學習實用技能（如烹飪、木工、電器維修）", type: "R" },
  { id: 4, text: "我享受與不同的人交流和相處", type: "S" },
  { id: 5, text: "我對藝術表演（如戲劇、舞蹈）感興趣", type: "A" },
  { id: 6, text: "我享受按照步驟完成任務", type: "C" },
  { id: 7, text: "我願意在眾人面前演講或表演", type: "E" },
  { id: 8, text: "我喜歡表達自己的想法和感受", type: "A" },
  { id: 9, text: "我喜歡整理資料或文件", type: "C" },
  { id: 10, text: "我對處理數字或統計數據感興趣", type: "C" },
  { id: 11, text: "我喜歡照顧或輔導他人", type: "S" },
  { id: 12, text: "我樂於幫助同學解決困難", type: "S" },
  { id: 13, text: "我對了解自然現象的原理感興趣", type: "I" },
  { id: 14, text: "我重視準確性和細節", type: "C" },
  { id: 15, text: "我享受繪畫、寫作或音樂創作", type: "A" },
  { id: 16, text: "我喜歡進行科學實驗和研究", type: "I" },
  { id: 17, text: "我喜歡設計海報、短片或其他創意作品", type: "A" },
  { id: 18, text: "我對探索新知識充滿好奇心", type: "I" },
  { id: 19, text: "我喜歡親手製作物品或模型", type: "R" },
  { id: 20, text: "我喜歡參加創意比賽或設計展覽", type: "A" },
  { id: 21, text: "我喜歡動手做或維修東西", type: "R" },
  { id: 22, text: "我喜歡推廣產品或宣傳理念", type: "E" },
  { id: 23, text: "我喜歡參與義工服務或社區活動", type: "S" },
  { id: 24, text: "我對參與團隊合作活動感興趣", type: "S" },
  { id: 25, text: "我享受閱讀科普書籍或文章", type: "I" },
  { id: 26, text: "我喜歡在小組中擔任領導角色", type: "E" },
  { id: 27, text: "我對操作機械或工具感興趣", type: "R" },
  { id: 28, text: "我享受在戶外參與體力活動", type: "R" },
  { id: 29, text: "我喜歡制定計劃並按計劃執行", type: "C" },
  { id: 30, text: "我喜歡分析數據和解決邏輯問題", type: "I" }
];

const riasecTypes = {
  R: {
    name: "實際型",
    english: "Realistic",
    description: "你傾向喜歡動手做、操作機械工具，以及在戶外工作。你重視實際成果，適合從事技術性、工程或手工藝相關的工作。",
    subjects: "物理、化學、設計與科技",
    careers: "工程師、技術員、廚師、機械維修員",
    color: "#8B4513"
  },
  I: {
    name: "研究型",
    english: "Investigative",
    description: "你喜歡探索、研究和分析事物，對科學和知識充滿好奇。你善於邏輯思考，適合從事研究、分析或學術相關的工作。",
    subjects: "生物、化學、數學、物理",
    careers: "科學家、研究員、醫生、數據分析師",
    color: "#4169E1"
  },
  A: {
    name: "藝術型",
    english: "Artistic",
    description: "你富有創意和想像力，喜歡透過不同方式表達自己。你重視美感和原創性，適合從事創意、設計或表演相關的工作。",
    subjects: "視覺藝術、音樂、中文、英文",
    careers: "設計師、作家、藝術家、攝影師、演員",
    color: "#9370DB"
  },
  S: {
    name: "社會型",
    english: "Social",
    description: "你關心他人，善於與人溝通和合作。你樂於助人，適合從事教育、輔導或社會服務相關的工作。",
    subjects: "通識教育、中國歷史、地理",
    careers: "教師、社工、護士、輔導員、心理學家",
    color: "#32CD32"
  },
  E: {
    name: "企業型",
    english: "Enterprising",
    description: "你有領導才能，善於說服和影響他人。你勇於挑戰，適合從事管理、銷售或商業相關的工作。",
    subjects: "經濟、企業會計與財務概論、商業管理",
    careers: "經理、市場推廣專員、銷售員、創業家",
    color: "#FF8C00"
  },
  C: {
    name: "常規型",
    english: "Conventional",
    description: "你做事有條理，注重細節和準確性。你喜歡按部就班地工作，適合從事行政、會計或數據管理相關的工作。",
    subjects: "數學、經濟、企業會計與財務概論",
    careers: "會計師、行政人員、文員、統計員",
    color: "#808080"
  }
};

// Application State
class RiasecTest {
  constructor() {
    this.currentQuestion = 0;
    this.answers = {};
    this.scores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    this.currentPage = 'welcome';
    this.chart = null;
    
    this.initializeApp();
  }

  initializeApp() {
    this.bindEvents();
    this.showPage('welcome');
    this.setupKeyboardNavigation();
  }

  bindEvents() {
    // Welcome page
    document.getElementById('start-test-btn').addEventListener('click', () => {
      this.startTest();
    });

    // Test navigation
    document.getElementById('next-btn').addEventListener('click', () => {
      this.nextQuestion();
    });

    document.getElementById('prev-btn').addEventListener('click', () => {
      this.prevQuestion();
    });

    // Answer selection
    document.addEventListener('change', (e) => {
      if (e.target.name === 'answer') {
        this.selectAnswer(parseInt(e.target.value));
      }
    });

    // Restart button
    document.getElementById('restart-btn').addEventListener('click', () => {
      this.restartTest();
    });
  }

  setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      if (this.currentPage === 'test') {
        const key = e.key;
        
        // Number keys 1-5 for answers
        if (key >= '1' && key <= '5') {
          e.preventDefault();
          const radio = document.querySelector(`input[name="answer"][value="${key}"]`);
          if (radio) {
            radio.checked = true;
            this.selectAnswer(parseInt(key));
          }
        }
        
        // Enter key for next question
        if (key === 'Enter' && !document.getElementById('next-btn').disabled) {
          e.preventDefault();
          this.nextQuestion();
        }
        
        // Escape key for previous question
        if (key === 'Escape' && !document.getElementById('prev-btn').disabled) {
          e.preventDefault();
          this.prevQuestion();
        }
      }
    });
  }

  showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
      page.classList.remove('active');
    });
    
    // Show target page
    document.getElementById(`${pageId}-page`).classList.add('active');
    this.currentPage = pageId;
  }

  startTest() {
    this.currentQuestion = 0;
    this.answers = {};
    this.scores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    this.showPage('test');
    this.displayQuestion();
  }

  displayQuestion() {
    const question = questions[this.currentQuestion];
    
    // Update question text
    document.getElementById('question-text').textContent = question.text;
    
    // Update progress
    document.getElementById('question-counter').textContent = `題目 ${this.currentQuestion + 1}/30`;
    document.getElementById('progress-fill').style.width = `${((this.currentQuestion + 1) / 30) * 100}%`;
    
    // Clear previous answers
    document.querySelectorAll('input[name="answer"]').forEach(input => {
      input.checked = false;
    });
    
    // Restore previous answer if exists
    const savedAnswer = this.answers[this.currentQuestion + 1];
    if (savedAnswer) {
      document.querySelector(`input[name="answer"][value="${savedAnswer}"]`).checked = true;
      document.getElementById('next-btn').disabled = false;
    } else {
      document.getElementById('next-btn').disabled = true;
    }
    
    // Update navigation buttons
    document.getElementById('prev-btn').disabled = this.currentQuestion === 0;
    
    // Update next button text
    const nextBtn = document.getElementById('next-btn');
    nextBtn.textContent = this.currentQuestion === 29 ? '完成測驗' : '下一題';
    
    // Auto-focus on first answer option
    setTimeout(() => {
      document.querySelector('input[name="answer"]').focus();
    }, 100);
  }

  selectAnswer(value) {
    this.answers[this.currentQuestion + 1] = value;
    document.getElementById('next-btn').disabled = false;
  }

  nextQuestion() {
    if (this.currentQuestion < 29) {
      this.currentQuestion++;
      this.displayQuestion();
    } else {
      // Test completed
      this.calculateResults();
      this.showResults();
    }
  }

  prevQuestion() {
    if (this.currentQuestion > 0) {
      this.currentQuestion--;
      this.displayQuestion();
    }
  }

  calculateResults() {
    // Reset scores
    this.scores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    
    // Calculate scores based on answers
    questions.forEach((question, index) => {
      const answer = this.answers[index + 1];
      if (answer) {
        this.scores[question.type] += answer;
      }
    });
  }

  showResults() {
    this.showPage('results');
    this.displayScores();
    this.displayMainTypes();
    this.displayDetailedResults();
    this.createChart();
  }

  displayScores() {
    const scoresList = document.getElementById('scores-list');
    const sortedTypes = Object.entries(this.scores)
      .sort(([,a], [,b]) => b - a);
    
    scoresList.innerHTML = '';
    
    sortedTypes.forEach(([type, score], index) => {
      const typeInfo = riasecTypes[type];
      const scoreItem = document.createElement('div');
      scoreItem.className = `score-item ${index < 2 ? 'highlight' : ''}`;
      scoreItem.innerHTML = `
        <span>${type}（${typeInfo.name}）</span>
        <span class="score-value">${score} 分</span>
      `;
      scoresList.appendChild(scoreItem);
    });
  }

  displayMainTypes() {
    const mainTypesDiv = document.getElementById('main-types');
    const sortedTypes = Object.entries(this.scores)
      .sort(([,a], [,b]) => b - a);
    
    const topTwo = sortedTypes.slice(0, 2);
    const mainTypesText = topTwo.map(([type]) => {
      const typeInfo = riasecTypes[type];
      return `${type}（${typeInfo.name}）`;
    }).join(' + ');
    
    mainTypesDiv.innerHTML = `
      <h3>你的主要性向</h3>
      <div class="main-types-text">→ ${mainTypesText}</div>
    `;
  }

  displayDetailedResults() {
    const detailedResultsDiv = document.getElementById('detailed-results');
    const sortedTypes = Object.entries(this.scores)
      .sort(([,a], [,b]) => b - a);
    
    const topTwo = sortedTypes.slice(0, 2);
    
    detailedResultsDiv.innerHTML = '';
    
    topTwo.forEach(([type]) => {
      const typeInfo = riasecTypes[type];
      const typeDetail = document.createElement('div');
      typeDetail.className = 'type-detail';
      typeDetail.style.borderLeft = `4px solid ${typeInfo.color}`;
      
      typeDetail.innerHTML = `
        <h4 style="color: ${typeInfo.color}">${type}（${typeInfo.name}）- ${typeInfo.english}</h4>
        <p class="type-description">${typeInfo.description}</p>
        <div class="type-info">
          <div class="info-section">
            <h5>適合學科</h5>
            <p>${typeInfo.subjects}</p>
          </div>
          <div class="info-section">
            <h5>適合職業</h5>
            <p>${typeInfo.careers}</p>
          </div>
        </div>
      `;
      
      detailedResultsDiv.appendChild(typeDetail);
    });
  }

  createChart() {
    const ctx = document.getElementById('results-chart').getContext('2d');
    
    // Destroy existing chart if it exists
    if (this.chart) {
      this.chart.destroy();
    }
    
    const labels = Object.keys(this.scores).map(type => {
      return `${type}（${riasecTypes[type].name}）`;
    });
    
    const data = Object.values(this.scores);
    const colors = Object.keys(this.scores).map(type => riasecTypes[type].color);
    
    this.chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: '得分',
          data: data,
          backgroundColor: colors,
          borderColor: colors.map(color => color + '88'),
          borderWidth: 2,
          borderRadius: 6,
          borderSkipped: false
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          title: {
            display: true,
            text: 'RIASEC 類型得分分析',
            font: {
              size: 16,
              weight: 'bold'
            },
            color: '#134252'
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 25,
            ticks: {
              stepSize: 5,
              font: {
                size: 12
              }
            },
            grid: {
              color: 'rgba(0,0,0,0.1)'
            }
          },
          x: {
            ticks: {
              font: {
                size: 11
              },
              maxRotation: 45
            },
            grid: {
              display: false
            }
          }
        },
        animation: {
          duration: 1000,
          easing: 'easeInOutQuart'
        }
      }
    });
  }

  restartTest() {
    if (confirm('確定要重新開始測驗嗎？所有答案將會被清除。')) {
      this.currentQuestion = 0;
      this.answers = {};
      this.scores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
      
      if (this.chart) {
        this.chart.destroy();
        this.chart = null;
      }
      
      this.showPage('welcome');
    }
  }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new RiasecTest();
});

document.addEventListener('submit', (e) => {
  e.preventDefault();
});