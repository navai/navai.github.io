(function() {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();

  // --- Chart: 三框架能力雷达图 ---
  var radarEl = document.getElementById('chart-radar');
  if (radarEl) {
    var chart = echarts.init(radarEl, null, { renderer: 'svg' });
    chart.setOption({
      animation: false,
      color: [accent, accent2, muted],
      tooltip: { appendToBody: true },
      legend: {
        data: ['RuoYi 若依', 'JeecgBoot', 'BladeX'],
        bottom: 0,
        textStyle: { color: ink }
      },
      radar: {
        indicator: [
          { name: '代码可读性', max: 5 },
          { name: '低代码能力', max: 5 },
          { name: '微服务成熟度', max: 5 },
          { name: '上手友好度', max: 5 },
          { name: '企业落地度', max: 5 }
        ],
        axisName: { color: ink, fontSize: 13 },
        splitLine: { lineStyle: { color: rule } },
        splitArea: { areaStyle: { color: [bg2, 'transparent'] } },
        axisLine: { lineStyle: { color: rule } }
      },
      series: [{
        type: 'radar',
        data: [
          { value: [5, 2, 3, 5, 4], name: 'RuoYi 若依' },
          { value: [3, 5, 3, 3, 4], name: 'JeecgBoot' },
          { value: [4, 3, 5, 2, 5], name: 'BladeX' }
        ]
      }]
    });
    window.addEventListener('resize', function() { chart.resize(); });
  }
})();
