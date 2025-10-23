const { spawn } = require('child_process');
const path = require('path');

// 다중 프로젝트 설정
const projects = [
  {
    name: 'brandmoa',
    path: __dirname + '/..',
    port: 8081,
    description: 'BrandMoa 메인 프로젝트'
  }
  // 다른 프로젝트들을 여기에 추가할 수 있습니다
  // {
  //   name: 'other-project',
  //   path: '/path/to/other/project',
  //   port: 8082,
  //   description: '다른 프로젝트'
  // }
];

console.log('🚀 다중 Expo 프로젝트 실행 시작...\n');

projects.forEach((project, index) => {
  console.log(`📱 ${project.name} (포트: ${project.port}) 시작 중...`);
  console.log(`   설명: ${project.description}`);
  console.log(`   경로: ${project.path}\n`);

  const expoProcess = spawn('npx', ['expo', 'start', '--lan', '--port', project.port.toString()], {
    cwd: project.path,
    stdio: 'inherit',
    shell: true
  });

  expoProcess.on('error', (error) => {
    console.error(`❌ ${project.name} 실행 중 오류:`, error);
  });

  expoProcess.on('close', (code) => {
    console.log(`🔴 ${project.name} 종료됨 (코드: ${code})`);
  });
});

console.log('✅ 모든 프로젝트가 시작되었습니다!');
console.log('각 프로젝트는 다른 포트에서 실행됩니다.');
console.log('Expo Go 앱에서 각각의 QR 코드를 스캔하여 접속할 수 있습니다.\n');

// 프로세스 종료 처리
process.on('SIGINT', () => {
  console.log('\n🛑 모든 프로젝트를 종료합니다...');
  process.exit(0);
});



































