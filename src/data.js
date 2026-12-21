// ============================================================
// 书签数据配置文件（ES Module 版本）
// 说明：换 token / 加线路 / 加账号，编辑本文件即可。
// ============================================================
// 【如何更换过期链接】
//   在下方 groups 中找到对应账号，直接整体替换其 url 即可
//   （新链接从浏览器地址栏复制，带完整 https:// 前缀）。
//
// 【如何新增一条线路（域名）】
//   在 lines 数组末尾追加一项，例如：
//   { "id": "xx", "name": "新域名", "host": "xxx.example.com", "path": "/login.php", "color": "#f59e0b" }
//   path 表示登录入口路径，不同线路可能不同（/login.php 或 /dldl 等）。
//   账号的默认线路会根据 url 中的域名自动匹配 lines 里的 host，
//   无需手动指定；匹配不到时回退到第一条线路。
//
// 【如何新增账号】
//   在某个 groups 项的 accounts 数组里追加：
//   { "name": "新账号", "url": "https://域名/login.php?gid=...&token=...&time=...&sign=..." }
// ============================================================
export default {
  "lines": [
    {
      "id": "1",
      "name": "50pk",
      "host": "dldl.50pk.com",
      "path": "/login.php",
      "color": "#22c55e"
    },
    {
      "id": "2",
      "name": "z7xz",
      "host": "app.xxh5.z7xz.com",
      "path": "/login.php",
      "color": "#3b82f6"
    },
    {
      "id": "4",
      "name": "新玩",
      "host": "xinwan.xinwanwl.com",
      "path": "/login.php",
      "color": "#a855f7"
    }
  ],
  "groups": [
    {
      "name": "大号",
      "accounts": [
        {
          "name": "大鬼",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64ZjA2Y3lCckVzdWZFak9JTkVtcmNHb1JGOEl5MVFjQlM2KzUwbzNYUy8xNDBqSlBTNkhVYkxGZ1JJU3IxNENTS09ZMmFVSVQwTDZQblhIYXR4QzNsZUh1UXE5bG9RSklpRko2UGJpdGlYcEVXWHQ0R1NaMzZzNmZiSVRxRGJXS2JBK2VlN1o1Zi83L2c3RUQ0ZkVpd1d1eVI3VkQraXNJWm5QTy9Dd2pQcGFGN3VjdHpRcDcwK2U4dHRTYU1FTlM5SU1hWmg3eFB6TVUxemRTN0RWOUlpQVgyMmFPVElPbjFxRXRXVStaWlkyZ25yVWRsbkFBU1RFbG5NSUZWTDJIbTJDd3JibUlTb3J6VkFNOXpEUmdBaUpiUg==&time=1797424844&sign=15e5a10803436d4f2127a33c390d231e&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "中鬼",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64YzIwOXBmQXRhQTEvL2JlUFpBSVZaUmxXSE0yMnBwMkViOW1OWnY0SlJxUEZiTXBFK1VWRDFCWHBhaVVRZW9tTnJtVTNRUkNDRTNBRUg1NUJpRDQ0cWlWdkM3RUkwb09paU5ndldGQlhENzNIaGo1dmZSSUNPZWVxKzNuMzVpQjBsMW5MNUFhUEdqZDlDN2RwWEtRUTdydjhneGo3amlvVG5tQ2g3cWdBc2Rzc0NYRGVMeG54bGtaQmF1c2RhL1YzUFI0VGVRQzFFenVVc29TcithRjlVVDdlUEM5UVpTbHF3NlNLL25LWTE1cUFodlBjM0JBbXFEUGFpbjdNU2M1eE55c0grdVE4MVd2ci9hNUtPWXpl&time=1797424910&sign=c6c7a361fbf690ca0db2d2b5a552e8a5&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "小鬼",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64YzljY2NDNEZFZ1N5RDBmMHlXS2J3bmROdzRGc3pRS2NuNFJ2OWZJTFExaGNsb3ByR09sTkN3MTM4UHcrQjFNWk9qZUVYSVNncVp6YzdNalZDZlhhcFhjTGdGaVVsQmdtOXFLeHphbldnTy9vNXA0TFYwMmF2VUZDSTM2ZXdicElWRHhkaC9OVUY0WmtyUUNnWldCbmlXclBNWTNNSGEweGxEQzY5K3lUMTlrUmROTFNqRDVpNzJheVVZSFJoTUVnSEpQYmtmeFVwZzkyL3RGczI5dXc0SHRvYURZTi9XcHB0aXNUY28vZ2M5NFBFSnVKR0VYVlNPLzV2Z3Jmb3ZjNk9nS0FQQWd3Q0FFeTZnVWdENkpj&time=1797424983&sign=6de20ee2f3bb96f14d961a083b4853fa&appVer=1020&platCode=37wan&IMEI=356597838607247&isPcLauncher=true"
        },
        {
          "name": "霸气",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64YzAzODhWcnZ1R2FmckVDMUpGTXVLRFRjNTJ0K1RMMGRDQ0J1Q2JBc0wrS0xPOWI4Y2Y0RTVoOVYwZ0dqRUpSUnNoMnVZUXZqb0ZtNjJPVHZxUXMwNXIralhSTEg5WWNhMExvNVpoenduKzFzbmxhSVhxTkFrTFc1T2VoZmhHbnlaTklYaFZtVVV4SUNZV0R5R0dncTl5a3NqVUNnYy9YcVRncGl4OE1QRHVPenRYWEN3YW1CWUZ0eElnU21aSVZrVWRIY3YrS1VQZFc4c3RFTE1aMEl6RU9ZUmtnbVg3MERra3Eramp5ZWFWMUViQm10dEJGQ09qUmdQZXVick1WcnFQV2FzQzdaVHovYmM0WUZ6VzBJ&time=1797424958&sign=dcacfd909302be3e4330a6eb8c4377c3&appVer=1020&platCode=37wan&IMEI=356597838607247&isPcLauncher=true"
        },
        {
          "name": "辞风",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64Y2Y5MkxhTzhxQXB1cmNta1dZQ1VXRnVidkZIbzVFUU5Xd1VoWitFOVdrL0xQWDRVbTJOMXZKdEV5cHRBL3I4RGFLbGozTzg5SWM0RUlUNVZyQkdMcjBOY3VRVzhJc2trNmh2ZElWYURKblRNL2VXOXk0bWdqc09wakZLNmNiUWF5REllK0ZBRTgrZk1HcmNLdFowUUZzaVp4Z1Y0aGR3N05aamFnUWZ1bWh2amFvbTNDMWNhWHdFOEs0WXJzRTFHUDdKR2F2MTBSRzRLTnlRQVFxd0hub2Y5Ri9nVGFNME4wMXlEWFl5QXNhekdtMDhEN2FyZGpmKzA2eXE3UE03WC9TcmltT1ViR1lwVEVaSEszMUQ1&time=1797425067&sign=3c8f7cd551acdceedb2a7c2a346ccd0b&appVer=1020&platCode=37wan&IMEI=356597838607247&isPcLauncher=true"
        },
        {
          "name": "火苗",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64MzcwZmt5TEpGY04rdUIyOXBTUThVeFVoMGtwOUgwanVleWE0Q0dPTUZkZVEzbU5SSTNxa014eHV4a2xaWU56RDhjK2wwT1dUVjJSVVBrb2ZlUWF3YlVhQ0xGcGkyUE1KT0wwV3dUaW1jTnpsdUl2TzZIMlIyTGp6ckpvU01zQUpxM2FIdmRhdlpRZHdsVk1rMk41R0krTzdJZXR6OVRuNnd1TDcwSk1DdWQyYlVsY25qRFRqY0svbzhDdjFSRUJxc05NRDRqUE9iZHYrUE9Qc1Rsa2w5Ny94SkkzcEJtQkxzd3FBSktOZkxhSm5rOGlnNmlKQmYrSEpDc3ZLUHpXdmZyOVd2Z0s0bmc0ZGZuWUJySVNaNmMwQQ==&time=1797425016&sign=c4428fa9ef4166830579a1c512a7ad92&appVer=1020&platCode=37wan&IMEI=356597838607247&isPcLauncher=true"
        },
        {
          "name": "兔子",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64N2Q3Y21IWS9LNXgybUxIdy9zTDhzY0ZEREZLQUQweFVMZWgzTURmdUhmbW1wYVROa3ZLNEJuUXNWSloyamY1SmMxcDFtOSsvY0ZNcWljdEhzSTJROWF5RkIwdHlYY29idUw2SG5aalFhUEV3dStBQjJmRjlmemVPWkw2RTVNeFI0clBabHFrQU9sbTRWVlFkSkY0ZUg1aFBWMVJkMTBBZDhzb1MrdHptcG5PcHJkR2NTdS9YQ29pazF2ZmVmUzhDL1dram9NS2t3SUJTd0paOU1MY0ZTcnlIU3NsbmJNMU1weDhmZHVhQmQyNUtWTk1OMWVORjlQelYzWEVEbktwdytjM2tmYWlLU3MyM0dVUzhKallC&time=1797425100&sign=801f1a2a09c1cd475a53968880c7878c&appVer=1020&platCode=37wan&IMEI=356597838607247&isPcLauncher=true"
        },
        {
          "name": "厉害",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64Nzk4N2loa0ZBL0QyRTk2dmJxYS9PNVNxY1g1Nm5VVUJJNlpMV0NCMUE2SXlQSFJrZklqaTZnNmNSRTVhUEpESFNnTzZ6UFkvR3M3RFR3dHVKQmxtUU10L3djSkMxbEoydTdlSWRUMm1VRVFTd0xCYXcrd2Z4dnhZenVhVmtlNlNVWnllWkpCSUhWMGhNSjlUdGU3MWJPMzZFeDVxLzhSM0UvYW42SW1XajBoQ1JFeW8rV0hWSHptUmRpMm1uUU5kek9aNzdQTzhZUFFJR3AwcHZTempIejFNWWNoUm1jSU05Z2lHem1EcWR5OFFFeVA5Vm05YkttWDNpQkk3MUNrK0Z5RHQwd2U0SjZWZjJGWU96cFNh&time=1797425128&sign=56ae9f1f6c5ce8e1266efa641b27d522&appVer=1020&platCode=37wan&IMEI=356597838607247&isPcLauncher=true"
        },
        {
          "name": "浅陌",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64ODBkM0RtM2JvL2RnWEZlNWd2Yzl4Qzl5dGQxTnZDQStROHNCbGZ4MUkyaFM1b2xaN1c3aUsxVi9xR3VaMnNtWk81V0doQmI1eFhUTEU0RGtMcjREKzBuQlBvVlpFazFjRTlXd1dpTFdRZjY3V3V3RHRBdTVBVmpSZzZUaU9lcStHbE54MHV6SmJPQ2tNelNaTnFialNwT2xUelRuR2RRajJFTHVXR0RWZjhpNFhIdVk4QkIwQ3V6dzNMN1pGcVFvV2pxUUdncVZVdktMTXVYTVJqS0t0SzJzMURiTE1zZUJhNmVxTEEwcjlDMGxXUTVrSUovM3JDRXhOUEVSWWJ3MHRoS2ZHZm5KMDhFY0drOUhxYWJB&time=1797425154&sign=4661bc435ecfdac59936a04b664538c1&appVer=1020&platCode=37wan&IMEI=356597838607247&isPcLauncher=true"
        },
        {
          "name": "雾",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64MTEzNWdFYVdHckk5czArSUhnYTMyM1ZrY1loVmsvL3hGcGZUVGlXU1lhNmFSRDM0MU0raWxKTUVXSm5EUkZ5VGVVNXNFTE1hZ1ZjUU9seDl4OWVWdU40RTFmVHY5SHowdlB6UGp3QkpPQkp0WG0rSUtDamJnRWw4YXd6eXdMQzloQ0JKNGhKQXFTQStkaTF1SWFVaVlJVUxnNVV0Mk5iWnlaemZyclRHNzQ4d1UzV3M4ZTE3bWZwTzFkbEE5dW9HaE9yVXV5NmlRTHNzdThQOGhock1Oa09YTlB5K1lYendDWmN4SmwydWR1UGh4RWlpZjhYNlRBL3VBK1RvN2xBYWZiTFhjMm1Pb1dKMXBOSElmVWZl&time=1797425041&sign=40b9e8eb4353db2df3bcd1a2707a5085&appVer=1020&platCode=37wan&IMEI=356597838607247&isPcLauncher=true"
        },
        {
          "name": "图图图",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64MTk3NzRBUEs0OFBGWmkycy91cHlOdDVRakdtRm90UUdwWDdEN2k0YW5UMWx2Z3I2V1lrZTdCSEo5Wk44akxlTFhpYkVoYjYwYUxLRDJLOUpGRzZ5YzA4Uk1Wa2JZYkgvNk92VCtzZ2c1TmE3TEFPcWZ0SnE5VERUNUtxQmlXTEIwbDJlQVlvS1VHTkVkNUxyWWo3Z3htSVpNTmFPbGgxd0hWSkdjUGhMZjlET2p5QTBHeTdtWlVBeHNyVUJZRFNuc2ZUdFlCS1B1cmZNbS9PWHJFQmdSdkpiWmM5aUkrb0dveTliUlJrQ3dKYmsvUnA5S0Z1TEFYVUhZQXMrUUVWYlV4bk0xbjQ0ZHBDb3BFdzBQMll1&time=1797425208&sign=020e6e4b1a83d2d3c6d71cdc00b0909a&appVer=1020&platCode=37wan&IMEI=356597838607247&isPcLauncher=true"
        }
      ]
    },
    {
      "name": "小号",
      "accounts": [
        {
          "name": "可爱",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64Y2U5YWwvYlQzaFhCTVlwRlNPYnJwTmxiOFg2YVV4V2dJMEQyQ05qTVp3V1VTaVE3V1FibUE1Z2xZOW9zWWJWb1BleWsyTXlRSHVRcUJoRUVKMWc1SlBma25xT3BXbi9OVFB3T1B4SmdqOVBhYUxLUU1nOVhjRmpiVlZHcGx5UG5ZTWsyUktmZkV3REozaEV2YmU0U3Q2VXBpNEdYY1JFczIxYnBOVGxjNVltSDJYNm1ETFpBOEswSUlwV0NMU0lEL0ZvUU84SittZjlOdk56dDJqa1ZuYUtFMUxsVTFOVVhlVlFIeGVsL3VoVHYvSmMxYWI5bkxmcHNPekVkSU5kVlFOdnNFZUM3T3FPVlB1SzZldCtw&time=1797425248&sign=081390fa63252ab05a6db425905d9666&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "八倍",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64YTVkNHdObGl6RUNTR1ZKb1U4N3AwcDFvcENlc3J3TGpDS0pEcHpBU0loaGxETFdBeHQ2d25xNnQ4Tzk5UUlqT21jaUJPbDhXeGd6ZHNKV1h4L1NqV1pyWHNLdXBlZmtkMEV0SW11TGI2SktmSUpjNDVFcjlMZEgram14WXU4VlpzUG1qZnJST2JORnE2WDR6OERCTTNFbmdnTmJiSHZOVi8xakM4MWR5Q2ZjTEhlaEI2Q3dzaWx2ZkZSemxlQ0JVQUg3S0EwaGdZRFJpRVlNMzhoUHl3QU5vNHlidFkrYU5jL24zNWZvMWxPVEZwd3Fkdnk4TWRBUTByNUtDNE5XZ3hHK3VBWkJ6OUxzUzMyMHViMW5m&time=1797425273&sign=3533b8073bd5b62a7368bca845d5dcf5&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "鬼",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64M2RhNW43V2dpZGhZbVNJTEYwblpjVUZtVUJVdllGQWU3cmtmR29BdnR4ZlgrUzdoaDNNYkY4Z0NGbGdkWnNXcTNIc3dWUFhkb3YzajY2VXU4U3VIVEhwbnAxRlp6K1pqK1djUlEvQVhwbDdqbFp6aXZYZEVvbVJsYUI1NDBJYkJNejVpUWJzaEFkd3RlTk9zVTU3ZURQcTBiNkFUQ25kQmpoZXdjbTkvL0Q1blNpelVnTUlwRlk0QTdWODJlUEN3RzlBa0dodW5Kbyt3bHloOU5EblJCdmxtRGdZR21RWHA0VHhCb0JFZkYxWnVzMzVkRUM2S0NldGdRWlRvVU9pMWNXTUVwajVKQ29SY2Z6NmNoZ0h2&time=1797425294&sign=2a33af370a2b36cda6fe359ccdd6d0c8&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "飘逸",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64ZjlkOFpCMlJTVlBtZlVRUEdPa1VXRjJjZm9NTXlLdW9FNkVpK0F2L2F3SlA3Z2tRNG1rcXRGSkU1Z3VxRnc3bVhJbHVWZWl3OFA1eVZZT0VSbHlGOGJNTEdKcE1TQmtDeU5lUUszV2U0ckhGTEdiTHg5ZUZLeHJnNWdSQ2RtbWRIcXlVSy9ENHZpRVllSG5SOVU2V013UnFDSGVyblYxbjc2MGtSZG5GSFlyV0t5TFk1OFkyVzM5Ym51V25uM0cvMUxiU1lhVTlPZTZVMSt6b0NxQitRZm9XaGIvSU51NEVyZlNmdy9PM0xWMzQyeTU4SjZuS2c2Njl4UllpRGw3aWhtUUNJeDFFUTlmOGRkMXFlL1Ry&time=1797425328&sign=32c89260f16be5b7d06435d1a60bd79d&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "动情",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64NjhmZXlUdEMrL3k5cHFNb2RXd1RWdEVZa1djUEcyb1JYVlM2ZGtzMHJyRmNtMXdJWnUvM2cvSndPK2dNVXVpVk0wVXJOaTh1eE44bFhocDdFTld6ci9aVEMxQmZFdFo2UzBWSnpKOGYxSXdFeUY2eHdtSy9GdUZvZVViS2ZpbXVDV1dlSzdkSU5ob0FLNWpYWWlBTUVxN3hHSU9PQzFJajBaL3VENS9PcW9WSHNxSnc1WHNBNDZ2eWdaMVdlSGtWeFk3N3NEd21SbEllWHNKSDdsVXpRVTlubWgzTGVPYWtEbmZKam5uS3NWZlhwUWNyaEoyeFFIbWVBVUJEcXE4N0MyVUVzUmxsMU9iaWdWVkdRK1ZE&time=1797425351&sign=50bc913144d217b1ed8b59f587f9a32d&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "潇洒",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64NTM0MTNHNGJEUjFlY3hpM210WWw3SGNnUGJCUUIrQTd5MWxIZStUVm43S3JQTVBiR3pxck12VFhCbmt0cDRMM0Nmc3JNbGFVbFBUQVZlN3lqbE9MZ3BJODVIUEgrOXlnT1NEbjlzNVNQNFNlTnVNdjdSR0dXVlJlUUVXcXdZeThCVVBUZTEzWFppbzRnMTR0Z1lxdDdGbUltelY1ejBjakRjYnZiS1ExNlNpZlhXNVFBejkrZXVyRmVQS3pRdTlBekplUUhnYUkwVG9KNVgzT1JnT1pJTDBaTlRvbWV1emZLVUVuQ1I1VlBpcjRabVdBVHFHUVcxSUE3YS9XSC9xZDJXUEQvbUQ4dkxKWEJrSE1iK2JuUWxsZA==&time=1797425371&sign=040aba249049e3697e39e5bd3f078296&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "勤奋",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64MGVhM1Q5NkpSN1lVWWIvWGlzRGFpb2FieCttVDlvbzhPSktoQkZpNWNraGJmL0U1cGVSbEZkREdoNnU4SU5MS21zRndKUGgwU2dKSVRTaHdiczJ6aXRPcUYyNSt6Q3kvOFJKSGMwbFFMUXJ4dHoxZkU2eEI2clNza0JmR2FmYzVValA1VUZNRHc2RTZaVG9LTmFaQmgycC9oV3c4MXdoOCtlM2hkejlER0E1bVFSRjVuZm1KNms4aTZtVExrVTUzSlhkcGVPNzRDaFg3YUhqR2JNdVVsNW5KYm9MNjlJSkNTMHFDaUJUZnlod29XdlhXbk1EclBHdDlBTWVyNlpYaXFUNW1Wa0VNajlpVUxzZTI5NmRa&time=1797425394&sign=f2bacc8d058025b9737765dbf25a0822&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "绝美",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64NzYxM3BwRnJGQTVUSmk1Um16L2lVQW1MSElMbUxwWjJBR3BMYTJGYVdScStzRS9mcklMeExTRnE0VWZVVCtNSTlsNnZBcjcyR094Z3k0Nlk0S0FWcEszUm5KbFRKeEJ3amFBL2FTQ3pJUXdQSWhKYVR0eTJveDV3T2VPZENqUHpNc1dRcklqUWxPT0VERnZDSVJGV2FsTDRvclZ2a2VJcnc3VWgzdXJXWldOcGxodHBZc1hnMVFRWlB2cEd0VFJjU0VQOFdSSzJSS3dOVWFiL1AwK1hUQzZITldmL2NENkNPZG5CZjJYMGdMc1l2R0MySUhjeUM0OWZwOFZSNC94aGFUUUF4aE9JeEM0TkhQVFdGZmg2&time=1797425440&sign=03611f49208da3d8313d20b77bc9f8ad&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "痴情",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64MmEwMC9YRGlMaGxScVZqYWVaeEV5N1JmTGlKQjNtL0NnSXlCcXN2MlZZQmdCa3NMa1E0Z3V4YWk5TWVQRHpjTHhHUXZTNlI2d2YwaWZJeW5RMzdyMDdHZTgxS1owL3ZZSHFIK3J4dlZONi8vVjUzRmlnaEhpTklnZHZzNWJRcHU1TnprMGE4RFNuNWZFTi9RQ25YVGs5RVJYYmVUejFLNDBrTnpHbGZ3L2FWZ3RydDdKT2MrUU00QnR1OFVBekNFRW1zY2d5S2paTWtLOEZUS1Uya3lRT3JmUzRTVFE2N29YSHZ0bktCTXU0VDF0ZDJUOUlFcUprVUp2T29naUcxYXdyTmluSmNJa0o0UVF6RmdJMlhXSXp5Kw==&time=1797425499&sign=23a1b7178c096f0a44bd4d1602f99d94&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "迷情",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64NzBhNkNjSzBjMExuY2JsQlI5VjQyRHRzU2ZNcGtjeWlhd2lzL1BiMTJCM1REcGVlaVNDNWhKdFdBV2lLVVNySHhVRjdmRXAzbDlBeGNZaGQwRHBlb25oRVRGV0hnaUxoRTFQRzRaUE03MElWNmorU25QWG9iVzN6SUhqWFFFTUtyUEZubm5OTDc3YmZ5Y3FqRHd0cENKaEF5bE11RXFydXZUeGdHZUJlV2F6eUlTMnBPbC93UDhTYWZFVExJYWI3dkRxWlQ5aWlyaU1XdUNhVnVYYzdBckVtK2ZRa3ZZVllKVVRkT1RlWHhVc3llQkpZcHF0TSt0ZUNWalo5b3JIYThhQ3ZuZXpYWjdHSVFONzZYV05Z&time=1797425531&sign=5b079923a151a72c7df9b5728478864a&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "炸天",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64OGJjNXlBcCsxN0pkK0ZlR2JSUTdiZnI5NkVZeHpyd1lGN2tzYmFTVFhnZDVrTWlQdk5mOUZEK3Jia3ZMZStNdlp0Y2pVNEZOSXUwWGRPN0N0MHh3eTFyVE1TMEpvV3RsZlpyZm4xUDBTQXNISkU3OHFJa2pTVWwyc3ZKL0syOEJlWGFueWJ1NTQxbWVmRmYyTU9rUHlkWFVibmVSMGFtZHEvamR0TkVzSXdYemN2VHhjOXVRSWtucGpSeVNuV3BsV0FCcG1VL3NnUlBrMlNRQzRYOVJiQlJ1Qkl1MzBSZG50TXBBNjAxTklVQXhZVWFUdElrLzZxbXpGcUxVTzJnaXV6Y3lzZHpKOHVCV0FsMnpkbWdh&time=1797425549&sign=276a7514cac1f62677fa4a517ec1ce97&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "内涵",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64MTJkNlUxd0hFdVNtZ25ReGUrNUl6aVkzc1RyQnhSejBUeXZwNW9CVGxGVXB6YkdKMWlOeFM3bEtKQTJTT0lxYzdvamtLaWErZUd4TTJCWk5PYjlDN3NTVXBGWjBPTlpxcUszcTI0a0ZlNWZRdVVvc0J0SVNjQ3o0OVpHRGZHSXc3cVo1Ykg3WkJjYXZrcGpNbitLUDFTRDAzZ2RhUjBoM2tjSnNzdWhqNVZkdUpCU0lTdTdjam9KUnladjE2N3pPMC9LbUQyT1dFd0VhTVhRcjVjRlRseTBjVWhmVTNXWWp2dWJmWnJwOEtyZW41bE5ic01Fb2hZa0xMMlJvNlVhYWt2RjFlOWUwRXJLQ1RQUytyTUVyTHRkag==&time=1797425596&sign=e1656a3289461ebea82387228dfe3700&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "九哥",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64Mjk0ZXd3ZUhBdm5vUS81ZEdaWTVyZkFsYWM0S0hJRldudjdYUTlGWk9jT3E4czRBakxnc1FJOWNYc0NOVTBUZTk3dEIzVUlVNmJKQzBkSkpKdlY2dVBkUTJXR1Nja2UwektwVGZqSUl1dHB6OEsxN1V4NWNuNzduOGs1VGphZXI0SEVRYmE3NnRNS1RtcnAwTEpkckRLMllYdzZhbTJyUmI1UmVDajEzWE5MRTE2ODVpSEppS3lqV3gySjZ2dmh2V0o4NEJlaU9IZTE5Kzl3Rm01eFJ2endxeUFCV3pYY0xBQzY2SW5BRXR5NDYwMklmek5zMWxYRjJpQVF2eWxMSGlseUw1eEVyd1pUTlNZOEludE0r&time=1797425712&sign=b477bcbe14ecf3134292338dab1c8024&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "南宫",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64MGQ0NEV5c2t5djVvSDJZR2MvRTQ2NjR4SS9Bb0V0NmE1cDFrcHR6NUNpS2F6ZVZuTDZsRkNYTXdIVTl1K1F4czh0dUg5ZGZLZmUvUkhHb3FaVWhWRmtuandENktSdkwveWRnRTF1NmROL2FweFQxQ3dUYnJVb3J1SUZLMEo0YXVMdUxaK3VxdG1zYUdMME94K1F1TjFOb1hzRUk1OUFGLzFNa09RVVZ1RCtDWTRlalpDaGJ3VTJoVUF1cTBUZUM2T0RBbXlnMjZXaE5ncWx3b2hBdnRzSWcxOHpnN1RTWklLMmNHbnd5OS9reFpWU1FtV200d1cxa2NpMy9yeDZySXJ3Vk1DZE1aek9PbVB3djN6Rk9O&time=1797425689&sign=365555fa33842113d85e6ba7a25342bb&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "幻影",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64ZTIwZGxxUzg4b2VqZjF5SWJhWlh6elNpTFh1ck9jM1JFRHFuQ1lOdVdLejU3U1dJcDA2Z3ZDRU81djVwVEV1L0FpcFJodHRnNDFZOTdITnUrWlJYdnl1cmFPYUcxMjBySXdENFhJZUk0ZlpTTXp1dkRtWi9kNVpZY1ZvL1lmQTZ2U1ZmNkpmWXVncjJMU05DaVh1TFQ0dEhhdHlseUQ1L2FTN0dkcTQxZnRFZ2JrSDh6emtqUEV6QllCNWRLUVBOQjlSbnhsWXd2T3RMdTBreDlvS3Y1SER0NGl6b1FheGVHWXhHanFqYjhtTndLVWFocVdOelRFYnVBV29Udjlld0RaWjF4cGN5dTNMVVBpRHBNZHZX&time=1797425841&sign=5526199e25d6e45659a8402a18e9b6a2&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
      ]
    },
    {
      "name": "小号",
      "accounts": [
        {
          "name": "三少",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64YThhNUo4MGdDazBlSUxOQmtvS1QyTEYrVmFKM2VyVEhmVldTZWd1Y3haUFRJK2VOYW5ZdjhPYndlUWFFZ0lRNzlxejdsUElzS3pVYTE5OERnOUYybGNLVFZYWWxXME5QMWNwSFoxeXdpYmFjYVcyL0FFLzFmWjBtMUlCR0dQVUxuR01WYnZBOUpHRStiTGtOTHI4ZUJyTHZzVHB2YUJDZUoxY1BtakhJc0w1TEVTNUl0REw0OExLY3BiWHE0U0NadjF4bExoWUhSTWxWL2NueFYwV0V5TE5aNVVaaVNuaTdPOXNORHpldjdkMGdCWU9KYndiMisyZEJYYzZ0Qlg3NWlpT3lzZXA3WHBzQUVEOVVpUFdw&time=1797425816&sign=6bfa2a0e3cef9f7323d21916216e8ff8&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "玉麒麟",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64MDVkMExteHIyejVkY0V6dGJvVTBqRDYxQ05MSWU4Ung4SG5VeHI1cWRsdFY4dWorM2YrWkYrUVk5eDI5RCtDZzRzOVk4cGJBcG9ta0NiL1lNSDd0ZkVOZkNmaXRjRVJwNnZtMjlYSVlodE1wbk1jSzBLTlJpemh4bEZNanY0bG93S3ZwdkNmVnFwRkNCdS9TOUhEUWQ0cmJFWEdEYzk5UWlUdEh3akdJWGNrQVNWb0pORkpuTzN1U21jTmxpYkNaTFpLUjMxV2kwTTJOczVURDVnUFFRSy9CNG9CZlcxM0hnWFFYZkhBSG9sbml2UCs2NUFFSk5nTTdZc2laZHVvRHIzQVp5SE92M3BxU2xzNjNkQko3&time=1797425900&sign=9d7855ac43f57f5b831a39dc17d98277&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "宗政",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64NWU3NXAyUXVSNTY1TndQWkR4UVZFekl1dnJhYzNHUE44VXNVRDBmZzJEZ1RKa0srN2JkU2NtdGp1UVR1dTVGcU5abFhLNC80OWt1SVhwdCtobi9uejZSVWRLRGdKQkVmbVdubmk1ejhXQmRTS3BFQVlCWFUrVFVrYTFsUitoRnF4V0hzcGZlOVZTSW9iMDlhSWtqdVg2SzE4SXVjTWgySXJ1b284aW1vWUtMbC9NbGhhc1o3anhtd2VLTExud3BvZmM5SWtiREJ5ODhqVWE5azZRMWM2RGVaMDBkMlB6QVdubkg2dWJab1haSmNDVjFEb3lRVHI0QnFjbUdsQ1psalJnV3ZyUURZT0N6dU9BSmlXejZJUEhpbA==&time=1797425863&sign=81ac28c0de9c02961126f3cd53c4866d&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "邪恶",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64YzFjNUlra2ZZbVBvMjhTeko0L2t6MjVRVU1qN3JvZVZCRUVIUXZYTEdnNmVkbWRncVdpMXprN0ZEV3pGcjZ5R2h6YVFKU3FtNG41a1Z6NGhNV0VFcjNyL1ZodmR6RGFSKzBNV0wvZTRLdmNjYy9XOUVLUVhKQWlVMGRnY1FoWDA2bzVLenVVZVl0VzZVSWcxclBlNEpOejVVWFYvYXAwdExobnJZQ1VNTjYxczZMMTZDVUFNbjdnTXlsc1R3R2g1R3AzbmZ5bU1yM0NRaHI5VVk0bUR6OXc5RnZJcDhZbWRHL3pyUTNkYlU3UlljeDZ6Y0ZvcURMT3BnWkFUYnZ1anhDZnNGNXMzL2V4VmxsekFsMnRMajA1bA==&time=1797425568&sign=43b64f49c8ecb4146d44bdd96ddbe5b1&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "毁灭",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64MTgwOENMaUtCZUhUdjJrcm9KbHNuTWlENGhzeFJUd25Lam56dkpNU0Z1SXp5LzVhWXZGRE82alRVaFE4bkhXMGtKUTljQ0hFN1lCTVVoRGlocllHL1lDQXZna2RPdXN0YjF0aGRmNS9uc0s0NEhzM0duYUxLY0UrV2JwVjVCMWdKNEc3V2VPdFFJZDhZdWlqaDdVeEIwaFFSNkc3alNwT0R4QnI4eEdkalIwSnJ1T01DcUJUekJPQXJtOEVFWitibXlqaU85KzdaOGdPREJ4RHB6SEcxTmNmbGwyWHUzekUwOStnODRiQWZXa3cwQ0tsalgvZjFjNzZKOW1CRUtVZGgrb2pyVnV1N29IWm5YNmZ5dUg3RlNvQQ==&time=1797425413&sign=555f01b27bbff59827931a693d92181d&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "七罪",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64NDJkY1hQaUdnMEFxWDQrNUFYRGFnanVXYjZZUkJLUU9ZSytibGhPRnFYRGw2N1Z3NGpzekwxTFR0WnVyay9kVENrV0pJcnF3K2k2ZEhjbVVidmJLZ1VjYzNZM2tmMTk0azVacm94QkZjcysyM0FBcTN6WVRpaDVWM0RTc1BvOGwwNlFYeCtmc3pvZDlqZUhGUjJYWmp3YWlZQmNPa2pRankyYjRzWDlPek44TDlCZGppUk5rWUhqam5UWkllRXFqN3RSSHBJTEc0ZG0xTlViNzRtT2xpb01YdjRYU3RqVU5qVFl6RmVoS05vZDdkampDMzNRU0YzQlNRQW1Dbk9ycFFFejZVVXgwYmtHMTdMMGZHRjcw&time=1797425663&sign=d6ce4a622e8357adcf0f9a59a15031e5&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "傲天",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64Y2M2Ykt2MExjM21IaVV0Ni9BdEtaRVhQQU1kNExZMjMwci9odlgxV2NGQVBrSURmWGhubTl5bW9WZFE0L3U2YUtqVG1uZ0ZVNkhDQWdoYmsrQkhLNm1SRTZhelRvYS82ZDJPY0RVNEdQTm0xL2hDMFBNMDhENzEwa0RhUGkxZURQUDdLOVNacjN2Wkc4TFBZSUhtVXhHUWVVWGN3QmFsejd5czhRakdtTXIzYzRXOGNOUDhsSkxmWW9tOTNjQ1U1YVVZYlM5Y1R5dU8yaFZsS01tdHcybWtLNlEwbUh4MGFsbGN2Vm9mb3BXTjduam1ucFBtWXRSYXRBSVNMc2JkRzdneFpoRG8xejNJbHV5YUxCc05I&time=1797425759&sign=1769df68a3e8f61f81277b81689894d9&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "琉璃",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64YzliMjZrTkRqbXZQK2h0b0hVNDNaRHltVkwwU09mYVlhYnNIZHhNRHRJSjBReXlBQnppSVJubnJPY2lSMmx4c0FnVGZiS2lHTS9WdnlqY25ZR3dGczRNZXhiMG9IajlXbVM2SXF5UHBON2NyREt5UStzMEE4ZFh0TXlvbkdEakZMaVp6REJ1M29aWWNQbjEvc2hDZFV3TkZiTUZHT1ZTYmp6WDZIMEhXUTRRT1lyc00vdFp5VmF3YWNFeUppK3BXV3J3S0R2V0tuVURNYWpOM2dzSlBlZks3SE9MV0tiR09HRnhGNEdmcmNERklpMjdXT1dVRXFPZEZJb0YwVTFkWStyVkt4eEFwbGg1VXdQakFQRXVP&time=1797425780&sign=37bcfadcd2844c20580a736ab9d28c3e&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "飞雪",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64NzgxNDVnbnJpTUVhOUlzUE95K0cvK3ZVZjJEbEtiV0U0ZmdwbkRXdXIvYmE2NnJqbnVMWG5YOGlMaEc2K1FtYkJFQzlsb2p5K1FDQjZUUEN3V3Rjdk9VNCt3NmJiblJBRkgvVnBjaXhsYlFSZG9GVGsveGlrWGxyc084YXVseitoK1R1MEtYZUdpaStRNnMzN0MwMGZMWTRKSVkxVEZ2U3MzWWF5amdFQTcydjVVbFhzWmJZM1VoWXBCbUcxR3JHMk5mUmhDNUxiY3FVeTZ3SlUvQlR0aURyWk1JQm1TRHEwK0gxdGUvL0tJR1VKdWFIV0dzUGJCM0VMUVFNSkVnaXdqS1Rrc1NKN2hTa0JBSFNRN0ov&time=1797425796&sign=5b5ace92bb5ed03ca0a98ca38a208a95&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "koc",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64NWE1ODR0YUpHMExkMUdhNkk3OElMUDI0OHl0eEFHRXl3WURqZ2t1bzE5d3VUVTljeVk4VzQ4b2w3WWsyTkYxTGY5ZVlhSzF6NlJjQ2lHbFdMSVpCMFpZQlByNVFCN3Z0TTRoQ2R0R1p6dUhjYnJRVWErOXA2TWY2YjFycVB4NkJtQldza1dMNStMeURpQWxsaWE5WXduVmVJaFhkc20xVWxqZlB6cnhac2ZOMG9wcHp1L1lHR3d0QVhGMUkrQmtwYmJkV2ZHMy9WY3VpcTd5RHM3Kzc4ZWcwRjh6aGpJZmd3emhscXNLbEx2MkdqVXo0YVZOcVo3WkxTUG5VVENhcktEMWY2RWJBbmFKNXdzaGFTb01w&time=1797425920&sign=97b823c65e92bada2f61f09d0430934f&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "农丁军",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64NmQxNzNXQWdGY0pCUTZYLzJXZmJKUDdURnZEM0xwNUVHM0ZhTWZRb0plcm5TQ2hGV0VLV0NrNUh6SUVYVW9mcGUvRm5TUlIzNkxxS3JpQWYzSXFYNExVdnV0MWpuL3FlMTRDT0dwZnd6RDM3T0NiUEk1MnpqNFlKOVpGZVFES1R6TWhFUG1IL0M1cklXemtvalFwZ010S0c5alFQYXV6K3ZkRXF2Qkt0M3RLQlQrTUI1TDFVU0I2MUZnTUMzeldkWCtvVmpiWVhnLzh5NkIvbDV3VGdWQlhod2NLbTZIcHZKODh0QjVvY3VaaWdSMEdZV1JveS9zQWN1amlPUGtxOHJ3OGdRMmhlRWdvWXpRZmg2bTMz&time=1797425938&sign=262c6a03782de1e71722eb42b5a37a68&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "修罗",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64ZjJjMytoZHlCOVZsWmViWTJHTVVzOXQ0U2xnVDlwcVJhWDBWbWpLelZuQXp2OUlCUldLKzYrcUoyd1grUnloaVhQZnI2amZqcWNncG9vQlB4MEU3V2J6UjJhS3R4S0x6VzhZWERzSGVyZHk0N1ZxMGNtZDVFUUg5UDU4cTNqY2IwSktzZk9kVVBhWkdiRnR3aG1MbW9Na3RjVmVUdzdsS0FDU0h1QlRjSlloUkRJdy96M3A4eTJsMmZENXFuUEtHREV5cGVUelE3UHJLLzZQVUErSzdjK0tCUVRrbnRlbzVuV3JVK2lMeUR6c1cxUnRGUWdvWktBOUY1VUtDQ29WOW0vVTlJb2h5NTA5MUtmSVVIQWZvanJ4WA==&time=1797425959&sign=7f13a72d3dbfd010bbd82bd579ce7803&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "唐潇",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64YWFjZGdaeHd1RlJia1MwMzZINHpBOThpdVA0S2M3YjVvaklkbDRpTFMrekdrR1dHZ2dtbVlkNVRZMDBOVG83N29xNVhVdCtNQ1JEQ0lwTkRZTjFjTFAvMzRQclkzQXBOUUtocWxGT3NCUWxEQVp6TU9iaUE3QW9iRHRud2JRWmcrZjVvTldjZ2tYUGVCaExuYnlldlJBY1ZheVBWL0dQa09Hd0ozYWk4L3ZFWXNtcGFuajZ0QXNtSmRsOGpBbG01RkVtSTcrVjkwU2JlUVorNjMrTFZrcG83UjlRN0lDbTR4S3NRbDJVbTN4Sk9oby9QUmExRVk2TGlNd3V2OWRqc1pncis3TFVVc1A3QUZ4UWxyVkx0&time=1797425981&sign=d7952759d387a11aa4b9a000b9e485ed&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "梦梦",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64ZDhiN1V6SG41Z2dkSlh6cCtDVkMvQW9QemJJSWpUSWgydmdnR2xXbStWSDAxeWhpblZLSGxLbTVLbnptQ1JrMU9hYW43cmZ3VmgweURDckY2emFJeWZneTdtRUhkNTFPUGZHUXYrR1pySUt6amIwUEx3bVFKN0lRdnlIbmFvZ0RLRFdVbzZ5cS9iazlod2tTMDhqWnNsVDJNZXcwTm1VVDF6MjJkNWh1bUQ1WlFIRXBpb3NXZEhncVBMVzUrVEI3aWV4MWdTSTVVdjFiL0lmV1hjSkhqRWxKV0dKU3ZmWE4weHFzRWYyZzRVYitSQThkVnc1YnpMNkhOcWtHbWlLb2g0cS9LOVhHTkRSZkJPTGs5UUFW&time=1797426002&sign=671a5b26966c74acd87405cc5d807bec&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        },
        {
          "name": "温柔",
          "url": "https://app.xxh5.z7xz.com/login.php?gid=1002997&pid=1&token=BASE64YWMyYWZxbkl5eEEyZGFxWWdrOTJMOE1aekdJZnhhbDNSdDZGVFNEOE9KcXpITndkekQ4N2JzY0I3VENWYnU2VXVHd2tQQll2UDRPb0dHanQrY25YeVUxS0R0bVBnUC8rWVpYclZodk81YjFzRHB1cGlxU2RzNEJoNDAwVU9ad2MvbGRwYndlcStBV0FGK1FjSWl4K0diUStxdyt6bVZHMlFmeU5STmFpN2tLYkgxY2FDckJIQ3VLRHpYVDZjQ3g4eXRNV2pweWg2K1d1b3l0MFJRUjVQVTZxNm9XSFpsS3ZvQWk4SW1ZcmgrOTJvZHZHQk1vbms1T3lnZSszSmhBY1JmUEdqWXN1dS9JWWkvL3A0Ym9s&time=1797425636&sign=3c3e673f1ea84ca3cb2ddb5c95899f44&appVer=1020&platCode=37wan&IMEI=356597535607247&isPcLauncher=true"
        }
      ]
    },
    {
      "name": "玄烨",
      "accounts": [
        {
          "name": "东方",
          "url": "https://dldl.50pk.com/login.php?gid=1002997&pid=1&token=BASE64NWY3OFJUSTZWUTR2ZnRiUFBDemxNYVoyVEd6RnFMM3ZJSW50VkNsSDEwUkVwRFpoc3FlcWp2bFB3eHUxdTZmZ0REVHgwVzZpRUFpbEZvQUZpQjd5MjJnNi9DNlRneENEQzZHREtMZFpyWXAyazgvWlZ3RERWRnA1Y2Y3V3pnUFdpZmFTd0hmZnJhOThZRTR1a1hMKzdGZldlSDZ1ZUo0MjVES254bFVnZ1ZoYnZTa1Z3VVkyVDByanpoWUxBRE1PeFplWkMzVGlsVFRqanRMNGJ6Zjc5OFh1eWdiNzE2WWFNUi8vVVlrZFNXMTFvUTNvV0lkMXhoNG9LYXMzVmU5OC9YM2pLdnc1ZlFjd3hjS2pxUWRxVVo5TlYxUm44RW5LWDN6ZDFsc2I=&time=1797588503&sign=2cd14e963a5a50190291d8dec9e7fc0a&appVer=1030&platCode=37wan&IMEI=356595213588244&isPcLauncher=true"
        },
        {
          "name": "龍門丶筱筱",
          "url": "https://dldl.50pk.com/login.php?gid=1002997&pid=1&token=BASE64ZTU5ZGxyU2ROQTIrVXRKTnp6Znh5Y0c0MFhMYVRaQzJHNGFiWGgweXc5WmR4V2Zkekh4K0EzK2VZWjlMMldYQVpQSkFERDNqdEVKSDcwY0ozUHg5WjVqOG5CNXpjNG5aYXIyd2k2ekJDQmtONDZ4UjVuZyt5aWJMVVowTFh0VEFGRHZpVDh2bUlsaENjVVNjdW9hUGpDTjY1SjU3TXUvNGNKZUd3VWN2NDN0cmZ1VVVmc0NoSnc1amljeURuUk4zVzRtQlpMdDJLZCtxS3d5THhFZ2lkTjBpaFJDdlRpd3VVVlhuSXpDUnRrbHlsNnNpOVZDcEtySTl2M2lFVFB2Z2NhdENPOGd4U2xEcDBvMGhFd2xI&time=1797588486&sign=b52b09b1d604bc7b48160bf3ace26fa2&appVer=1030&platCode=37wan&IMEI=356595213588244&isPcLauncher=true"
        },
        {
          "name": "龍門丶門主",
          "url": "https://dldl.50pk.com/login.php?gid=1002997&pid=1&token=BASE64YzQ4NVdMTGl0d244RG1MVncweGZ1YWh5dXN4anFNZUJDWXgvVkFlQkViNmpleVpNYlFZcFV4OXp4ZlQzOFpKdGEraXh1anZMSEZDRnQwa2owaHpPMGFreElNdVRFNHN0UmNmSWpVbjZOUVY0WHp3Q3dUMDNmanREc1RBT21hVk5sdVp6Z0Ezb1VDbk5tT3FYT1Y4SVB0VnNkV1I1MXdTalYrTUNyanhSMDhaeFpHdytYWUt0OHdMWldSNWZBNFhxMm1PUnBwQWxSdUgzRzJPYUJ3Q3N0dmdSd1c5UXhaTUxMSjBSV2RZMmpQNDMwZ1U4ZmlGOUZOSkhpV1lOaVV1K3VRMksremJZQmt4YktrRjE3U0k=&time=1797588461&sign=b609032718ba4782a1fafe9fbfdfed3e&appVer=1030&platCode=37wan&IMEI=356595213588244&isPcLauncher=true"
        },
        {
          "name": "冉向天",
          "url": "https://dldl.50pk.com/login.php?gid=1002997&pid=1&token=BASE64YWYwNkF4aVEyMHFRVjlWY3o3R05iOExJdlV2Y3hKaURmZnUyOFQ1MHlCK3dqdTROQm5abXRrZE1ySnRYSGRNUVBiRlh5VlNIYkF5SEI4VGZRRmpSLzhIcTA5UC9LK08yNE43NU56ZXNLNWMrYVF2anZ1YTFtcjFkSlF4SThWbDlDUXhoV2huSG9teXFFYWlObEdLUGhGSU8rYjFNQU1UL3VlVVRnbmhnOWN0b201emxhdVRYNldlZzBqQUdjUTMyVXUrL28xMjNKM0dKUlpMaUppSVRIM29rZFovWnpDdnN1ZUdRZzh2VmFmSHNQVUZSNnNsT1BJVjRaVUhFZ2Z0OW9DbGpuUkFTNnZKWXRFYnh4dUdO&time=1797588422&sign=a82510b1b5bc3838b1f0f6d111c7fbc7&appVer=1030&platCode=37wan&IMEI=356595213588244&isPcLauncher=true"
        },
        {
          "name": "星眠এ玄烨",
          "url": "https://dldl.50pk.com/login.php?gid=1002997&pid=1&token=BASE64ZTg1N0lBdDVtMXNKb3dpbmVIY0FacWZESXNLTjIvYVRVN1dLNWpUeXBENGxZM1dYZDNYOVlCdW5jUGFJS1I4TTM0RU01SlgrcnBhZ0xOOVdlUnZxQmhkbjUyRGxyT3JETE83dEtYTE9rdmc0M2d0dnBDaFg5cHgrT0VMUGFCQVJBU3NhZzZ4Y3lqdnhBQzloQmFGKzJzRGs2ZWR0dWZpUUU5NkxEb0tRTHN3MTJJQWtWMlhTNG5GeFQwUzFoa1dNcENtaW5FVUQzaEZFOXdXOHFUWlEydytWZ2xwN2l5NWdiZStwakdvam55WWVtTVRhY3J6cENic1g4OFkrREJVSFVpaVRwa2JBckZCWUJmL1o3VTZr&time=1797588374&sign=03101ef8abfdabf26dcf62fd9e2077ea&appVer=1030&platCode=37wan&IMEI=356595213588244&isPcLauncher=true"
        },
        {
          "name": "星眠এ疏影",
          "url": "https://dldl.50pk.com/login.php?gid=1002997&pid=1&token=BASE64OWIzNGFpYS9mQkQwK1ZramJwS054NGdWZkxqQS9BSFdJM2pqdEx2L3U1SlNGVEhXNzQ5Rit1T2xaZTlHRGFJaXpMcjFlVmNoV2JWdHVPTlZ3aGgybTlJQm0vNFU1d2tSRDJRUlAxYzRGRVlnczJRcnU5bVU1SU1MSUhRNlFJRzJiTHliZnp0cWZrWU5FRmdsS1FmL21BQUo2RzJQbmV1M0piSVpwaVBJYm9wUnUvd3BnL0dNVU9KOGpLNDVxQVE4MFZVOWFWNzlRb09BWjRjM3BlWkJxMlJDQThGMHpJK1czQVdCdjNCTTBaYUpqV0I5QzdwVUphdGhuNjAyLzM5TEQ4UUEzM1gxUnNCNVdSekVuTWM0&time=1797588314&sign=8f516c3d340a3e4aedc6c91120f10c90&appVer=1030&platCode=37wan&IMEI=356595213588244&isPcLauncher=true"
        },
        {
          "name": "龍門丶千亿",
          "url": "https://dldl.50pk.com/login.php?gid=1002997&pid=1&token=BASE64NWRkMFQwaUNYcG1oK2tybkxZbmkyai83QzZTcFBNL0s1cUdyNlFPRGJBSVlRWTBnWExGNHd5SzdFblhabHFyQi9NMEdJWGNma2U2akE2bXF3amhUNTZJcEpmYW5pMWE2emxRaUZpWXJ3eGRDcXJmRnZLY2dmUWtTK095aHNySElGd2c3VUlwd0NVaktMOXVlRHQ2ZXFMOUw4MkZwaGJTY1krRlhyN1l3SFRHNmt1blZac2FGaUxNWW82NFdxRnpqcmxKNGRmVEJORHJvUDk5Z212Y1VMc29TcHd5THlYckN5V2kyWm1RbUovRk5uRXBZQTIvb0kwR0NPMHh0REYrYzAvREh0TEdTYzBkbWZwRVVlYmFI&time=1797588288&sign=334c22c18b75d8538d55647557ae5591&appVer=1030&platCode=37wan&IMEI=356595213588244&isPcLauncher=true"
        },
        {
          "name": "星眠এ辞风",
          "url": "https://dldl.50pk.com/login.php?gid=1002997&pid=1&token=BASE64ZGM0NEMrVXA2NFBER1J0bHRJL3dxWEF6bGp4YmtnV3NOcU4vaVROczNNejNqR3owd2RGYnR2OWxjWnU5V0EybTVZRHhleXZZVWtUUkErTWY5N1BNNHRaOGxMWlBQczZ3VDU2TWlxK09oSm8rbXUvRU0wYnlzOXdDamYvcXNCWG9UaVNBanJSaktLbkdwSWZFS0VRU2pJZjIyREdJTTRzRXR5M3FVMFVldjlSNGc2ZHNLSnFaMHJGUVJ0YkR6dEhkZStwYm1BYnEvM2h4NkZVVUZrZW4yMVJ4OE5MVDBxL1ZDenVsbmtJUVRubmhMVUFvT1c2Zk9wTWtTN211Y0kvclBER1FGUG5wZC8rUHJDSlF3c3Vx&time=1797588186&sign=d062b76ed0e58429b4a25fc1a136087d&appVer=1030&platCode=37wan&IMEI=356595213588244&isPcLauncher=true"
        },
        {
          "name": "龍門丶财神",
          "url": "https://dldl.50pk.com/login.php?gid=1002997&pid=1&token=BASE64ZGI4ZnNLL1dyeWMrbzcyMHZ1Y3VkTnRueStvcUVlL3NGa3ppNkJhOS9UL3Y0a1E0SDVUait1aTg3ekNmRTBvTmJFUFVxclBsOVlrMUw4RU1UeXVLMUdNclM2VGFOLzczSXJTTm5ZVmJPR1VNM3BGSHMrMHV5Ym9xWU80WjF3MmFFVUlzQTVnc21QdmM3MW5vQkh5WlRNV213T3pkZTMxVGJTY2VFYlBOUVZBMlo3a2Q4WDNDOE1VcEJvang2emozMjNKSHVmK2w5UktQQWFQVHlFa1RFRjl2N1JtV0MzRDdxQUxUa1p1L3BuWjBFeXlxemFGRmkvQ3FzWHhCbnMxZDVSUXpIeVpmeWxrQVBLNFRpY3RO&time=1797588392&sign=fc974977a32185bad65379ab7fa4bed7&appVer=1030&platCode=37wan&IMEI=356595213588244&isPcLauncher=true"
        },
      ]
    }
  ]
};
