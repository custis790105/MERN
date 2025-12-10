/**
 * Node.js 面试题示例：Promise.all 并行计算哈希值
 * 
 * 题目要求：
 * - 计算多个文件的哈希值
 * - 错误提示："each hash is computed in a separate event loop iteration: wrong answer"
 * 
 * 问题分析：
 * - 错误提示说明每个哈希值在单独的事件循环迭代中计算（串行执行）
 * - 应该使用 Promise.all 并行执行所有哈希计算
 * 
 * 关键点：
 * - Promise.all 可以同时启动多个异步操作
 * - 等待所有操作完成后返回结果
 * - 比串行执行快得多
 */

const crypto = require('crypto');
const fs = require('fs').promises;

/**
 * ❌ 错误方式1：不加 await，直接循环
 * 问题：不会等待异步操作完成，无法获取结果
 */
async function wrongWay1(files) {
  const hashes = [];
  files.forEach((file) => {
    fs.readFile(file).then(data => {
      const hash = crypto.createHash('sha256').update(data).digest('hex');
      hashes.push(hash);
    });
  });
  return hashes;  // ❌ 返回空数组，因为异步还没完成
}

/**
 * ⚠️ 错误方式2：串行执行（每个在单独的事件循环迭代中）
 * 问题：一个接一个执行，太慢
 * 这就是题目提示的错误："each hash is computed in a separate event loop iteration"
 */
async function wrongWay2(files) {
  const hashes = [];
  for (const file of files) {
    const data = await fs.readFile(file);  // 等待第一个完成
    const hash = crypto.createHash('sha256').update(data).digest('hex');
    hashes.push(hash);  // 然后才执行第二个
  }
  return hashes;  // ✅ 有结果，但慢（如果每个文件1秒，3个文件需要3秒）
}

/**
 * ✅ 正确方式：使用 Promise.all 并行执行
 * 所有哈希计算在同一个事件循环迭代中启动
 * 等待所有完成后返回结果
 */
async function correctWay(files) {
  // 使用 map 创建 Promise 数组（所有操作同时启动）
  const hashPromises = files.map(async (file) => {
    const data = await fs.readFile(file);
    return crypto.createHash('sha256').update(data).digest('hex');
  });
  
  // 等待所有 Promise 完成
  return await Promise.all(hashPromises);
  // ✅ 有结果，且快（如果每个文件1秒，3个文件只需要1秒，因为并行）
}

/**
 * 测试函数
 */
async function testHashComputation() {
  // 创建测试文件
  const testFiles = ['test1.txt', 'test2.txt', 'test3.txt'];
  
  try {
    // 创建测试文件
    for (const file of testFiles) {
      await fs.writeFile(file, `Content of ${file}`);
    }

    console.log('=== 测试 Promise.all 并行计算哈希值 ===\n');

    // 测试正确方式
    console.log('✅ 正确方式（Promise.all）：');
    const startTime = Date.now();
    const hashes = await correctWay(testFiles);
    const endTime = Date.now();
    console.log('结果:', hashes);
    console.log(`耗时: ${endTime - startTime}ms\n`);

    // 清理测试文件
    for (const file of testFiles) {
      await fs.unlink(file);
    }

    console.log('✅ 所有哈希值并行计算完成！');
  } catch (error) {
    console.error('❌ 错误:', error.message);
  }
}

// 如果直接运行此文件，执行测试
if (require.main === module) {
  testHashComputation();
}

// 导出函数供其他模块使用
module.exports = {
  wrongWay1,
  wrongWay2,
  correctWay,
  testHashComputation
};

