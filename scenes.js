// Illustrated banners for the inner pages. The subject sits on the right of a 1600x400 drawing:
// the left stays calm for the title, and narrow screens crop to the subject.
// Backgrounds run past the edges to fill wide screens.
const scenes = {
    // A climbing wall, close up. Now and then the orange route lights up hold by hold, and a bit of
    // chalk falls once it is dark again.
    skills: `
        <svg class="banner-scene" viewBox="0 0 1600 400" aria-hidden="true">
            <defs>
                <linearGradient id="gym" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#0b1422"/>
                    <stop offset="1" stop-color="#15294a"/>
                </linearGradient>
                <radialGradient id="hold-glow">
                    <stop offset="0" stop-color="#ffb070" stop-opacity="0.55"/>
                    <stop offset="1" stop-color="#ffb070" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="chalk-cloud">
                    <stop offset="0" stop-color="#eef3f9" stop-opacity="0.7"/>
                    <stop offset="1" stop-color="#eef3f9" stop-opacity="0"/>
                </radialGradient>
                <pattern id="bolts" width="36" height="36" patternUnits="userSpaceOnUse">
                    <circle cx="18" cy="18" r="1.4" fill="#12233f"/>
                </pattern>
            </defs>

            <rect x="-3000" width="7600" height="400" fill="url(#gym)"/>
            <rect x="-3000" y="346" width="7600" height="54" fill="#0c1729"/>
            <rect x="-3000" y="342" width="7600" height="4" fill="#1d3455"/>

            <!-- Wall: three panels leaning at different angles, running off the page -->
            <path d="M1130 0h160l60 346h-290z" fill="#2c4f7d"/>
            <path d="M1290 0h3310v346h-3250z" fill="#254470"/>
            <path d="M1290 0l60 346 140-190z" fill="#33598a"/>
            <path d="M1095 174l225-4M1490 156h3110" stroke="#1d3860" stroke-width="2"/>
            <path d="M1130 0h3470v346h-3540z" fill="url(#bolts)"/>

            <path d="M1123 234Q1125 238 1122 241Q1118 244 1113 246Q1108 248 1104 245Q1101 242 1099 237Q1098 233 1103 232Q1109 230 1114 230Q1120 230 1123 234zM1280 300Q1283 306 1278 311Q1273 316 1263 315Q1253 315 1246 309Q1240 304 1241 298Q1242 292 1250 289Q1259 286 1267 290Q1276 294 1280 300zM1346 240Q1346 245 1342 248Q1337 251 1331 249Q1324 247 1322 241Q1320 236 1322 231Q1323 227 1329 227Q1335 227 1340 231Q1346 235 1346 240zM1196 115Q1197 118 1196 122Q1195 125 1190 126Q1185 126 1181 124Q1177 121 1177 118Q1177 114 1180 112Q1184 110 1189 110Q1194 111 1196 115zM1436 283Q1441 286 1439 292Q1437 297 1429 300Q1421 302 1415 300Q1409 298 1408 293Q1407 288 1412 283Q1416 278 1424 279Q1431 280 1436 283zM1479 203Q1482 210 1475 214Q1467 218 1456 217Q1445 215 1437 208Q1428 201 1433 196Q1437 190 1445 188Q1454 186 1465 191Q1476 195 1479 203zM1411 122Q1412 126 1411 130Q1409 134 1404 135Q1398 136 1394 133Q1390 130 1390 126Q1391 122 1394 119Q1398 116 1404 117Q1410 118 1411 122zM1518 88Q1524 91 1520 97Q1516 103 1509 106Q1503 109 1494 110Q1486 110 1486 104Q1486 98 1491 93Q1496 89 1504 87Q1512 84 1518 88zM1553 267Q1556 271 1552 275Q1549 278 1542 278Q1536 278 1533 274Q1530 269 1530 265Q1530 261 1535 260Q1540 258 1545 260Q1551 262 1553 267zM1589 172Q1591 177 1586 180Q1582 184 1575 181Q1568 178 1562 173Q1557 169 1561 165Q1564 161 1570 159Q1576 157 1581 162Q1586 166 1589 172zM1461 39Q1464 42 1462 46Q1461 51 1454 52Q1448 52 1444 49Q1440 46 1439 42Q1437 37 1443 35Q1448 32 1453 34Q1458 35 1461 39zM1662 246Q1668 251 1663 257Q1658 263 1649 266Q1641 269 1632 267Q1623 266 1624 260Q1624 255 1629 249Q1635 243 1645 242Q1656 242 1662 246zM1718 125Q1721 130 1717 134Q1712 138 1704 138Q1696 138 1692 133Q1688 128 1689 123Q1691 119 1696 116Q1701 113 1708 116Q1715 120 1718 125zM1797 211Q1800 216 1797 220Q1794 225 1786 227Q1779 229 1773 225Q1767 221 1767 216Q1768 211 1773 207Q1779 204 1787 205Q1795 206 1797 211zM1876 95Q1878 101 1874 104Q1869 107 1862 107Q1856 107 1852 102Q1849 97 1850 92Q1851 87 1857 86Q1863 85 1869 88Q1875 90 1876 95z" fill="#0d1a2e" opacity="0.35"/>
            <path d="M1120 228Q1122 232 1119 235Q1115 238 1110 240Q1105 242 1101 239Q1098 236 1096 231Q1095 227 1100 226Q1106 224 1111 224Q1117 224 1120 228zM1277 294Q1280 300 1275 305Q1270 310 1260 309Q1250 309 1243 303Q1237 298 1238 292Q1239 286 1247 283Q1256 280 1264 284Q1273 288 1277 294zM1343 234Q1343 239 1339 242Q1334 245 1328 243Q1321 241 1319 235Q1317 230 1319 225Q1320 221 1326 221Q1332 221 1337 225Q1343 229 1343 234zM1193 109Q1194 112 1193 116Q1192 119 1187 120Q1182 120 1178 118Q1174 115 1174 112Q1174 108 1177 106Q1181 104 1186 104Q1191 105 1193 109zM1433 277Q1438 280 1436 286Q1434 291 1426 294Q1418 296 1412 294Q1406 292 1405 287Q1404 282 1409 277Q1413 272 1421 273Q1428 274 1433 277zM1476 197Q1479 204 1472 208Q1464 212 1453 211Q1442 209 1434 202Q1425 195 1430 190Q1434 184 1442 182Q1451 180 1462 185Q1473 189 1476 197zM1408 116Q1409 120 1408 124Q1406 128 1401 129Q1395 130 1391 127Q1387 124 1387 120Q1388 116 1391 113Q1395 110 1401 111Q1407 112 1408 116zM1515 82Q1521 85 1517 91Q1513 97 1506 100Q1500 103 1491 104Q1483 104 1483 98Q1483 92 1488 87Q1493 83 1501 81Q1509 78 1515 82zM1550 261Q1553 265 1549 269Q1546 272 1539 272Q1533 272 1530 268Q1527 263 1527 259Q1527 255 1532 254Q1537 252 1542 254Q1548 256 1550 261zM1586 166Q1588 171 1583 174Q1579 178 1572 175Q1565 172 1559 167Q1554 163 1558 159Q1561 155 1567 153Q1573 151 1578 156Q1583 160 1586 166zM1458 33Q1461 36 1459 40Q1458 45 1451 46Q1445 46 1441 43Q1437 40 1436 36Q1434 31 1440 29Q1445 26 1450 28Q1455 29 1458 33zM1659 240Q1665 245 1660 251Q1655 257 1646 260Q1638 263 1629 261Q1620 260 1621 254Q1621 249 1626 243Q1632 237 1642 236Q1653 236 1659 240zM1715 119Q1718 124 1714 128Q1709 132 1701 132Q1693 132 1689 127Q1685 122 1686 117Q1688 113 1693 110Q1698 107 1705 110Q1712 114 1715 119zM1794 205Q1797 210 1794 214Q1791 219 1783 221Q1776 223 1770 219Q1764 215 1764 210Q1765 205 1770 201Q1776 198 1784 199Q1792 200 1794 205zM1873 89Q1875 95 1871 98Q1866 101 1859 101Q1853 101 1849 96Q1846 91 1847 86Q1848 81 1854 80Q1860 79 1866 82Q1872 84 1873 89z" fill="#4a78a8"/>
            <path d="M1115 226Q1117 229 1114 231Q1112 233 1108 235Q1105 236 1103 234Q1100 232 1099 229Q1098 226 1102 225Q1105 224 1109 223Q1113 223 1115 226zM1270 292Q1272 296 1268 299Q1265 302 1258 302Q1252 302 1247 298Q1242 294 1243 290Q1244 286 1250 284Q1255 282 1261 285Q1267 288 1270 292zM1338 230Q1338 234 1335 236Q1332 238 1327 236Q1323 235 1322 231Q1320 228 1321 224Q1322 221 1326 221Q1331 221 1334 224Q1338 227 1338 230zM1189 107Q1190 109 1189 111Q1188 114 1185 114Q1181 114 1179 113Q1177 111 1176 109Q1176 106 1179 105Q1181 103 1185 104Q1188 104 1189 107zM1428 276Q1431 279 1430 282Q1428 286 1423 288Q1418 289 1414 288Q1409 287 1409 283Q1408 280 1411 276Q1414 273 1419 273Q1425 274 1428 276zM1467 193Q1469 199 1464 201Q1459 204 1452 203Q1444 202 1438 197Q1433 192 1436 189Q1439 185 1444 184Q1450 182 1458 185Q1465 188 1467 193zM1404 114Q1405 117 1404 120Q1403 122 1399 123Q1395 124 1392 122Q1389 120 1390 117Q1390 114 1392 112Q1395 110 1399 111Q1403 111 1404 114zM1509 82Q1513 85 1511 89Q1508 93 1503 95Q1499 97 1493 97Q1487 97 1487 93Q1488 89 1491 86Q1494 83 1500 81Q1505 80 1509 82zM1545 258Q1547 261 1545 264Q1542 266 1538 266Q1533 266 1531 263Q1529 260 1529 257Q1529 254 1533 253Q1536 252 1540 254Q1544 255 1545 258zM1580 162Q1582 166 1579 168Q1575 170 1571 168Q1566 167 1562 163Q1559 160 1561 157Q1564 155 1568 154Q1572 152 1575 155Q1579 158 1580 162zM1454 31Q1456 33 1455 36Q1454 39 1449 39Q1445 40 1442 38Q1439 36 1439 33Q1438 30 1441 28Q1445 26 1448 27Q1452 29 1454 31zM1652 240Q1656 244 1652 248Q1649 252 1643 254Q1637 256 1631 255Q1625 254 1626 250Q1626 246 1630 242Q1633 238 1641 238Q1648 237 1652 240zM1709 116Q1711 119 1708 122Q1705 125 1700 125Q1694 125 1692 122Q1689 118 1690 115Q1691 112 1694 110Q1698 108 1702 110Q1707 113 1709 116zM1789 204Q1791 207 1788 210Q1786 213 1781 214Q1776 216 1772 213Q1768 210 1768 207Q1768 204 1772 201Q1776 199 1782 200Q1787 200 1789 204zM1868 87Q1869 90 1866 92Q1863 94 1859 94Q1854 94 1852 91Q1850 87 1850 84Q1851 81 1855 80Q1859 79 1863 81Q1867 83 1868 87z" fill="#5b8cbd"/>
            <path d="M1106 232a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM1256 296a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM1328 232a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM1182 112a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM1418 284a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM1450 196a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM1396 120a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM1498 92a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM1536 262a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM1570 164a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM1446 36a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM1638 250a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM1698 120a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM1778 210a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM1858 90a2 2 0 1 0 4 0a2 2 0 1 0-4 0z" fill="#0d1a2e"/>
            <path d="M1149 295Q1153 300 1148 305Q1144 310 1135 310Q1125 310 1119 306Q1114 301 1115 297Q1116 292 1122 288Q1128 285 1136 287Q1144 290 1149 295zM1210 245Q1214 247 1212 252Q1210 257 1205 261Q1199 264 1193 262Q1188 260 1186 256Q1183 252 1188 247Q1192 243 1199 242Q1205 242 1210 245zM1191 185Q1192 191 1188 196Q1184 201 1174 198Q1164 195 1156 191Q1148 186 1151 181Q1154 177 1162 175Q1169 174 1180 176Q1190 179 1191 185zM1278 147Q1282 153 1280 158Q1277 164 1271 166Q1264 168 1257 167Q1249 166 1250 160Q1251 154 1255 149Q1259 144 1267 143Q1275 142 1278 147zM1257 87Q1261 92 1256 96Q1251 100 1242 101Q1233 101 1227 97Q1221 93 1220 88Q1219 82 1227 80Q1235 77 1244 79Q1254 82 1257 87zM1336 40Q1342 43 1341 49Q1340 55 1333 60Q1326 65 1319 63Q1312 61 1310 56Q1308 51 1312 46Q1316 40 1324 39Q1331 38 1336 40z" fill="#0d1a2e" opacity="0.35"/>
            <path d="M1146 289Q1150 294 1145 299Q1141 304 1132 304Q1122 304 1116 300Q1111 295 1112 291Q1113 286 1119 282Q1125 279 1133 281Q1141 284 1146 289zM1207 239Q1211 241 1209 246Q1207 251 1202 255Q1196 258 1190 256Q1185 254 1183 250Q1180 246 1185 241Q1189 237 1196 236Q1202 236 1207 239zM1188 179Q1189 185 1185 190Q1181 195 1171 192Q1161 189 1153 185Q1145 180 1148 175Q1151 171 1159 169Q1166 168 1177 170Q1187 173 1188 179zM1275 141Q1279 147 1277 152Q1274 158 1268 160Q1261 162 1254 161Q1246 160 1247 154Q1248 148 1252 143Q1256 138 1264 137Q1272 136 1275 141zM1254 81Q1258 86 1253 90Q1248 94 1239 95Q1230 95 1224 91Q1218 87 1217 82Q1216 76 1224 74Q1232 71 1241 73Q1251 76 1254 81zM1333 34Q1339 37 1338 43Q1337 49 1330 54Q1323 59 1316 57Q1309 55 1307 50Q1305 45 1309 40Q1313 34 1321 33Q1328 32 1333 34z" fill="#d9844a"/>
            <path d="M1139 287Q1142 291 1139 294Q1136 297 1129 297Q1123 297 1119 294Q1115 291 1116 288Q1117 285 1121 282Q1125 280 1130 282Q1136 283 1139 287zM1202 238Q1205 240 1204 243Q1203 246 1199 249Q1195 251 1191 250Q1188 248 1186 246Q1184 243 1187 240Q1191 237 1195 236Q1199 236 1202 238zM1180 176Q1181 181 1179 184Q1176 187 1169 185Q1162 183 1157 180Q1151 177 1154 174Q1156 171 1161 170Q1166 169 1173 171Q1180 172 1180 176zM1270 141Q1273 145 1271 149Q1269 152 1265 154Q1260 155 1255 155Q1250 154 1251 150Q1251 145 1254 142Q1257 139 1262 138Q1268 137 1270 141zM1247 79Q1250 82 1246 85Q1243 88 1237 88Q1231 89 1227 86Q1223 83 1222 79Q1221 76 1227 74Q1232 72 1239 74Q1245 75 1247 79zM1329 34Q1332 36 1332 40Q1331 44 1326 48Q1322 51 1317 50Q1312 49 1311 45Q1309 42 1312 38Q1315 34 1320 33Q1325 33 1329 34z" fill="#ec9c60"/>
            <path d="M1126 292a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM1194 246a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM1166 180a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM1260 150a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM1234 84a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM1320 44a2 2 0 1 0 4 0a2 2 0 1 0-4 0z" fill="#0d1a2e"/>

            <g>
                <g class="hold-light" style="animation-delay:1s">
                    <circle cx="1128" cy="292" r="52" fill="url(#hold-glow)"/>
                    <path d="M1146 289Q1150 294 1145 299Q1141 304 1132 304Q1122 304 1116 300Q1111 295 1112 291Q1113 286 1119 282Q1125 279 1133 281Q1141 284 1146 289z" fill="#ffc78f"/>
                    <path d="M1139 287Q1142 291 1139 294Q1136 297 1129 297Q1123 297 1119 294Q1115 291 1116 288Q1117 285 1121 282Q1125 280 1130 282Q1136 283 1139 287z" fill="#fff0da"/>
                </g>
                <g class="hold-light" style="animation-delay:1.5s">
                    <circle cx="1196" cy="246" r="52" fill="url(#hold-glow)"/>
                    <path d="M1207 239Q1211 241 1209 246Q1207 251 1202 255Q1196 258 1190 256Q1185 254 1183 250Q1180 246 1185 241Q1189 237 1196 236Q1202 236 1207 239z" fill="#ffc78f"/>
                    <path d="M1202 238Q1205 240 1204 243Q1203 246 1199 249Q1195 251 1191 250Q1188 248 1186 246Q1184 243 1187 240Q1191 237 1195 236Q1199 236 1202 238z" fill="#fff0da"/>
                </g>
                <g class="hold-light" style="animation-delay:2s">
                    <circle cx="1168" cy="180" r="52" fill="url(#hold-glow)"/>
                    <path d="M1188 179Q1189 185 1185 190Q1181 195 1171 192Q1161 189 1153 185Q1145 180 1148 175Q1151 171 1159 169Q1166 168 1177 170Q1187 173 1188 179z" fill="#ffc78f"/>
                    <path d="M1180 176Q1181 181 1179 184Q1176 187 1169 185Q1162 183 1157 180Q1151 177 1154 174Q1156 171 1161 170Q1166 169 1173 171Q1180 172 1180 176z" fill="#fff0da"/>
                </g>
                <g class="hold-light" style="animation-delay:2.5s">
                    <circle cx="1262" cy="150" r="52" fill="url(#hold-glow)"/>
                    <path d="M1275 141Q1279 147 1277 152Q1274 158 1268 160Q1261 162 1254 161Q1246 160 1247 154Q1248 148 1252 143Q1256 138 1264 137Q1272 136 1275 141z" fill="#ffc78f"/>
                    <path d="M1270 141Q1273 145 1271 149Q1269 152 1265 154Q1260 155 1255 155Q1250 154 1251 150Q1251 145 1254 142Q1257 139 1262 138Q1268 137 1270 141z" fill="#fff0da"/>
                </g>
                <g class="hold-light" style="animation-delay:3s">
                    <circle cx="1236" cy="84" r="52" fill="url(#hold-glow)"/>
                    <path d="M1254 81Q1258 86 1253 90Q1248 94 1239 95Q1230 95 1224 91Q1218 87 1217 82Q1216 76 1224 74Q1232 71 1241 73Q1251 76 1254 81z" fill="#ffc78f"/>
                    <path d="M1247 79Q1250 82 1246 85Q1243 88 1237 88Q1231 89 1227 86Q1223 83 1222 79Q1221 76 1227 74Q1232 72 1239 74Q1245 75 1247 79z" fill="#fff0da"/>
                </g>
                <g class="hold-light" style="animation-delay:3.5s">
                    <circle cx="1322" cy="44" r="52" fill="url(#hold-glow)"/>
                    <path d="M1333 34Q1339 37 1338 43Q1337 49 1330 54Q1323 59 1316 57Q1309 55 1307 50Q1305 45 1309 40Q1313 34 1321 33Q1328 32 1333 34z" fill="#ffc78f"/>
                    <path d="M1329 34Q1332 36 1332 40Q1331 44 1326 48Q1322 51 1317 50Q1312 49 1311 45Q1309 42 1312 38Q1315 34 1320 33Q1325 33 1329 34z" fill="#fff0da"/>
                </g>
            </g>
            <g class="chalk" style="animation-delay:9s" fill="url(#chalk-cloud)">
                <circle cx="1158" cy="189" r="13"/>
                <circle cx="1171" cy="192" r="16"/>
                <circle cx="1181" cy="188" r="11"/>
                <circle cx="1166" cy="200" r="12"/>
            </g>
            <path class="chalk chalk-slow" style="animation-delay:9s" d="M1160.1 195.8h0M1164.1 196.9h0M1171.8 187.2h0M1153.4 201.1h0M1160.8 190.2h0M1182.9 194.5h0M1178.1 194.6h0M1172.2 188.7h0M1172.0 201.6h0M1168.7 199.3h0M1173.1 187.2h0M1175.7 196.6h0M1162.0 186.6h0M1179.0 194.5h0M1174.6 201.8h0M1174.4 202.6h0" stroke="#eef3f9" stroke-width="1.3" stroke-linecap="round"/>
            <g class="chalk" style="animation-delay:21s" fill="url(#chalk-cloud)">
                <circle cx="1442" cy="205" r="13"/>
                <circle cx="1455" cy="208" r="16"/>
                <circle cx="1465" cy="204" r="11"/>
                <circle cx="1450" cy="216" r="12"/>
            </g>
            <path class="chalk chalk-slow" style="animation-delay:21s" d="M1443.8 219.3h0M1440.8 214.7h0M1439.6 206.5h0M1467.0 205.8h0M1456.3 210.3h0M1450.6 210.9h0M1442.8 216.9h0M1439.7 206.2h0M1437.6 206.8h0M1449.2 218.2h0M1448.4 204.0h0M1444.8 219.8h0M1438.9 213.2h0M1448.3 213.9h0M1447.2 214.4h0M1451.9 213.7h0" stroke="#eef3f9" stroke-width="1.3" stroke-linecap="round"/>

        </svg>
    `,

    // A gaming desk at night. The screen slowly switches between a frontier sunset and an overgrown city.
    games: `
        <svg class="banner-scene" style="--subject: 1287" viewBox="0 0 1600 400" aria-hidden="true">
            <defs>
                <linearGradient id="room-wall" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#0b1422"/>
                    <stop offset="1" stop-color="#15294a"/>
                </linearGradient>
                <linearGradient id="screen-sunset" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#8c3b4a"/>
                    <stop offset="0.55" stop-color="#e8804f"/>
                    <stop offset="1" stop-color="#ffd08a"/>
                </linearGradient>
                <linearGradient id="screen-city" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#2b6f8f"/>
                    <stop offset="1" stop-color="#a5dcd0"/>
                </linearGradient>
                <radialGradient id="glow-warm">
                    <stop offset="0" stop-color="#ff9a62" stop-opacity="0.5"/>
                    <stop offset="1" stop-color="#ff9a62" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="glow-cool">
                    <stop offset="0" stop-color="#6fc3d6" stop-opacity="0.5"/>
                    <stop offset="1" stop-color="#6fc3d6" stop-opacity="0"/>
                </radialGradient>
                <clipPath id="monitor"><rect x="1130" y="84" width="280" height="158" rx="4"/></clipPath>
            </defs>

            <rect x="-3000" width="7600" height="400" fill="url(#room-wall)"/>
            <rect x="-3000" y="306" width="7600" height="94" fill="#0c1729"/>
            <rect x="-3000" y="302" width="7600" height="4" fill="#1d3455"/>

            <!-- Window -->
            <g class="scene-aside">
                <rect x="906" y="70" width="104" height="142" rx="5" fill="#223c61"/>
                <rect x="913" y="77" width="90" height="128" fill="#0f2440"/>
                <circle cx="976" cy="108" r="13" fill="#dcebf7"/>
                <g fill="#a3d1f0"><circle cx="930" cy="98" r="1.5"/><circle cx="946" cy="128" r="1.5"/><circle cx="990" cy="150" r="1.5"/><circle cx="926" cy="168" r="1.5"/></g>
                <path d="M958 77v128M913 141h90" stroke="#223c61" stroke-width="5"/>
            </g>

            <!-- Light from the screen -->
            <ellipse class="screen-cool" cx="1270" cy="175" rx="400" ry="235" fill="url(#glow-cool)"/>
            <ellipse class="screen-warm" cx="1270" cy="175" rx="400" ry="235" fill="url(#glow-warm)"/>

            <!-- Shelf with game boxes -->
            <rect x="1462" y="150" width="104" height="6" rx="2" fill="#2b4a74"/>
            <g>
                <rect x="1470" y="112" width="9" height="38" fill="#6ba3d6"/>
                <rect x="1481" y="112" width="9" height="38" fill="#3d6796"/>
                <rect x="1492" y="112" width="9" height="38" fill="#c4574f"/>
                <rect x="1503" y="112" width="9" height="38" fill="#a3d1f0"/>
                <rect x="1514" y="112" width="9" height="38" fill="#3d6796"/>
                <rect x="1530" y="113" width="9" height="38" fill="#5fc78a" transform="rotate(14 1534 150)"/>
            </g>

            <!-- Monitor -->
            <rect x="1122" y="76" width="296" height="174" rx="9" fill="#070d17"/>
            <g clip-path="url(#monitor)">
                <rect x="1130" y="84" width="280" height="158" fill="url(#screen-city)"/>
                <path d="M1130 242v-62h22v-26h26v40h16v-66h30v50h20v-28l34-10v60h18v-84h28v70h20v-38h30v52h36v42z" fill="#4f97a0"/>
                <path d="M1130 242v-34h34v-44h34v36h26v-20h22l12-64 30 7-8 82h40v-30h34v40h56v27z" fill="#1f5560"/>
                <path d="M1130 242v-18q20-14 42-3 18-16 44-2 26-14 50 0 30-15 54 1 26-14 46 0 24-10 44 2v20z" fill="#123a35"/>
                <g class="screen-warm">
                    <rect x="1130" y="84" width="280" height="158" fill="url(#screen-sunset)"/>
                    <circle cx="1318" cy="176" r="27" fill="#fff0c9"/>
                    <path d="M1130 242v-58l20-4 8-30h46l9 32 34 8 60 6 22-3 6-22h34l7 25 34 6v40z" fill="#a8474a"/>
                    <path d="M1130 242v-28q70-16 140-3t140-7v38z" fill="#4a1f33"/>
                    <path d="M1181 222v-44q0-5 5-5t5 5v20h7v-11q0-4 4-4t4 4v19h-15v16zM1181 208h-12v-15q0-4 4-4t4 4v7h4z" fill="#4a1f33" transform="translate(88 8)"/>
                </g>
            </g>

            <path d="M1258 250h24l4 14h-32z" fill="#070d17"/>

            <!-- PC with a glass side: fan and graphics card -->
            <path d="M1058 260h9v4h-9zM1097 260h9v4h-9z" fill="#070d17"/>
            <rect x="1053" y="163" width="58" height="98" rx="5" fill="#0a1322"/>
            <rect x="1058" y="168" width="39" height="88" rx="2" fill="#1d3a5e"/>
            <rect x="1058" y="238" width="39" height="18" fill="#0f2038"/>
            <circle cx="1077.5" cy="189" r="11" class="screen-rim"/>
            <path d="M1077.5 181v16M1069.5 189h16" stroke="#0f2038" stroke-width="3"/>
            <rect x="1062" y="213" width="31" height="14" rx="2" fill="#0a1322"/>
            <path d="M1066 217h23" class="screen-rim"/>
            <path d="M1101 175h6M1101 182h6M1101 189h6" stroke="#33547e" stroke-width="2"/>
            <circle cx="1104" cy="249" r="2" fill="#a3d1f0"/>

            <!-- Desk with keyboard, mouse and mug -->
            <path d="M1054 274h10v72h-10zM1462 274h10v72h-10z" fill="#1b3252"/>
            <rect x="1386" y="274" width="76" height="58" fill="#1b3252"/>
            <path d="M1386 302h76M1416 288h16M1416 316h16" stroke="#3d6796" stroke-width="2"/>
            <rect x="1036" y="264" width="450" height="10" rx="3" fill="#2f5480"/>
            <rect x="1146" y="257" width="180" height="7" rx="2" fill="#0a1322"/>
            <path d="M1150 257h172" class="screen-rim"/>
            <path d="M1342 264q0-8 11-8t11 8z" fill="#0a1322"/>
            <path d="M1424 242h20v22h-20z" fill="#dcebf7"/>
            <path d="M1444 246q8 0 8 6t-8 6" fill="none" stroke="#dcebf7" stroke-width="3"/>

            <!-- Plant -->
            <path d="M1508 300q-34-44-22-82 20 26 24 62 0-50 20-82 16 42-6 84 12-30 38-38-6 38-40 58z" fill="#1d5a50"/>
            <path d="M1490 292h46l-7 46h-32z" fill="#33547e"/>

            <!-- Someone in a headset who should be in bed -->
            <ellipse cx="1232" cy="390" rx="92" ry="8" fill="#070d17" opacity="0.6"/>
            <path d="M1172 344q2-50 48-52v-12h24v12q46 2 48 52z" fill="#0d1a2e"/>
            <circle cx="1232" cy="258" r="25" fill="#0d1a2e"/>
            <path d="M1205 256a27 27 0 0 1 54 0" class="screen-rim"/>
            <rect x="1199" y="248" width="11" height="24" rx="5" fill="#33547e"/>
            <rect x="1254" y="248" width="11" height="24" rx="5" fill="#33547e"/>

            <!-- Chair -->
            <path d="M1228 366h8v18h-8zM1188 386l40-10h8l40 10v4l-44-7-44 7z" fill="#0a1322"/>
            <rect x="1160" y="322" width="22" height="10" rx="5" fill="#0a1322"/>
            <rect x="1282" y="322" width="22" height="10" rx="5" fill="#0a1322"/>
            <rect x="1180" y="300" width="104" height="70" rx="20" fill="#234a73"/>
            <path d="M1206 300h52v70h-52z" fill="#1a3858"/>
            <path d="M1196 301h72" class="screen-rim"/>
        </svg>
    `,

    // A reading corner on a rainy night. Lightning shows that someone is standing outside:
    // the figure has the colour of the night, so it only appears against the flash.
    books: `
        <svg class="banner-scene" style="--subject: 1300" viewBox="0 0 1600 400" aria-hidden="true">
            <defs>
                <linearGradient id="study-wall" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#0b1422"/>
                    <stop offset="1" stop-color="#15294a"/>
                </linearGradient>
                <radialGradient id="lamp-glow">
                    <stop offset="0" stop-color="#ffc98a" stop-opacity="0.55"/>
                    <stop offset="0.45" stop-color="#ffb070" stop-opacity="0.2"/>
                    <stop offset="1" stop-color="#ffb070" stop-opacity="0"/>
                </radialGradient>
                <clipPath id="window-glass"><rect x="1040" y="56" width="150" height="180"/></clipPath>
            </defs>

            <rect x="-3000" width="7600" height="400" fill="url(#study-wall)"/>
            <rect x="-3000" y="306" width="7600" height="94" fill="#0c1729"/>
            <rect x="-3000" y="302" width="7600" height="4" fill="#1d3455"/>
            <path class="lightning" d="M1046 322h138l-40 78h-172z" fill="#a9cdea" fill-opacity="0.16"/>

            <!-- Window -->
            <rect x="1030" y="46" width="170" height="200" rx="5" fill="#2b4a74"/>
            <g clip-path="url(#window-glass)">
                <rect x="1040" y="56" width="150" height="180" fill="#0f2440"/>
                <rect class="lightning" x="1040" y="56" width="150" height="180" fill="#b9d9f0"/>
                <g fill="#0f2440">
                    <path d="M1118 240v-34q2-24 22-28-7-8-7-20 0-20 18-20t18 20q0 12-7 20 20 4 22 28v34z"/>
                    <path d="M1036 240l10-92-12-22 4-2 11 18 3-34 4 1-2 40 17-24 3 2-19 33-9 80z"/>
                </g>
                <g class="rain" fill="none" stroke="#8fb9dc" stroke-width="1.5" stroke-linecap="round" opacity="0.55">
                    <path d="M1048 94l-3 18M1052 74l-3 20M1058 149l-3 21M1064 185l-3 15M1070 78l-3 18M1079 73l-3 15M1082 197l-3 18M1088 200l-3 13M1095 205l-3 12M1104 205l-3 18M1106 112l-3 12M1116 90l-3 16M1121 92l-3 20M1124 202l-3 16M1134 102l-3 13M1140 202l-3 22M1143 151l-3 13M1152 72l-3 21M1154 108l-3 19M1164 165l-3 17M1169 205l-3 19M1174 132l-3 15M1179 118l-3 13M1188 132l-3 20M1193 143l-3 19"/>
                    <path d="M1048 94l-3 18M1052 74l-3 20M1058 149l-3 21M1064 185l-3 15M1070 78l-3 18M1079 73l-3 15M1082 197l-3 18M1088 200l-3 13M1095 205l-3 12M1104 205l-3 18M1106 112l-3 12M1116 90l-3 16M1121 92l-3 20M1124 202l-3 16M1134 102l-3 13M1140 202l-3 22M1143 151l-3 13M1152 72l-3 21M1154 108l-3 19M1164 165l-3 17M1169 205l-3 19M1174 132l-3 15M1179 118l-3 13M1188 132l-3 20M1193 143l-3 19" transform="translate(0 -180)"/>
                </g>
            </g>
            <path d="M1115 56v180M1040 146h150" stroke="#2b4a74" stroke-width="6"/>
            <rect x="1020" y="244" width="190" height="9" rx="2" fill="#33547e"/>

            <!-- Bookcase -->
            <rect x="1474" y="92" width="110" height="252" rx="4" fill="#1b3252"/>
            <path d="M1482 100h94v50h-94zM1482 156h94v56h-94zM1482 218h94v56h-94zM1482 280h94v56h-94z" fill="#0d1a2e"/>
            <rect x="1486" y="109" width="9" height="41" fill="#3d6796"/><rect x="1496" y="116" width="11" height="34" fill="#a3d1f0"/><rect x="1520" y="106" width="7" height="44" fill="#5fc78a"/><rect x="1528" y="107" width="9" height="43" fill="#d9a066"/><rect x="1538" y="117" width="11" height="33" fill="#c4574f"/><rect x="1550" y="107" width="11" height="43" fill="#6ba3d6"/><rect x="1562" y="108" width="9" height="42" fill="#d9a066"/><rect x="1486" y="169" width="9" height="43" fill="#5fc78a"/><rect x="1496" y="173" width="7" height="39" fill="#3d6796"/><rect x="1504" y="180" width="11" height="32" fill="#c4574f"/><rect x="1516" y="169" width="8" height="43" fill="#4f7fae"/><rect x="1525" y="179" width="11" height="33" fill="#4f7fae"/><rect x="1537" y="178" width="9" height="34" fill="#c4574f"/><rect x="1547" y="175" width="11" height="37" fill="#4f7fae"/><rect x="1559" y="178" width="8" height="34" fill="#a3d1f0"/><rect x="1486" y="232" width="8" height="42" fill="#d9a066"/><rect x="1495" y="238" width="8" height="36" fill="#a3d1f0"/><rect x="1504" y="234" width="11" height="40" fill="#5fc78a"/><rect x="1516" y="231" width="8" height="43" fill="#6ba3d6"/><rect x="1525" y="229" width="11" height="45" fill="#4f7fae"/><rect x="1537" y="236" width="11" height="38" fill="#d9a066"/><rect x="1549" y="242" width="11" height="32" fill="#2f5f8f"/><rect x="1561" y="240" width="11" height="34" fill="#6ba3d6"/>
            <path d="M1490 322h52v14h-52zM1496 309h40v13h-40z" fill="#3d6796"/>

            <!-- Light from the lamp -->
            <ellipse cx="1262" cy="170" rx="330" ry="215" fill="url(#lamp-glow)"/>

            <!-- Armchair, just left -->
            <ellipse cx="1356" cy="350" rx="128" ry="12" fill="#070d17" opacity="0.6"/>
            <path d="M1296 336h12v16h-9zM1404 336h12l-3 16h-9z" fill="#0a1322"/>
            <rect x="1284" y="164" width="144" height="150" rx="38" fill="#2c5a88"/>
            <rect x="1284" y="286" width="144" height="54" rx="8" fill="#234a73"/>
            <rect x="1296" y="262" width="120" height="36" rx="12" fill="#3a6fa3"/>
            <rect x="1262" y="232" width="42" height="108" rx="19" fill="#34669a"/>
            <rect x="1408" y="232" width="42" height="108" rx="19" fill="#27507b"/>
            <path d="M1322 262q17-10 34-2 17-8 34 2l6 9q-22-8-40 0-18-8-40 0z" fill="#f1e6d2"/>
            <path d="M1356 260v11" stroke="#b9a98c" stroke-width="2"/>

            <!-- Lamp -->
            <path d="M1244 146v198" stroke="#0a1322" stroke-width="5"/>
            <rect x="1220" y="342" width="48" height="7" rx="3.5" fill="#0a1322"/>
            <path d="M1224 100h40l18 48h-76z" fill="#ffd9a0"/>

            <!-- Pile of books with a mug -->
            <rect x="1112" y="334" width="84" height="13" rx="2" fill="#c4574f"/>
            <rect x="1120" y="321" width="72" height="13" rx="2" fill="#3d6796"/>
            <rect x="1114" y="309" width="76" height="12" rx="2" fill="#d9a066"/>
            <rect x="1124" y="298" width="62" height="11" rx="2" fill="#5fc78a"/>
            <path d="M1142 278h24v20h-24z" fill="#dcebf7"/>
            <path d="M1166 282q9 0 9 6t-9 6" fill="none" stroke="#dcebf7" stroke-width="3"/>
        </svg>
    `,

    // A night train through the cities of the four languages. The board greets in the language of
    // the city outside, see startSplitFlapBoard().
    languages: `
        <svg class="banner-scene" style="--subject: 1285" viewBox="0 0 1600 400" aria-hidden="true">
            <defs>
                <linearGradient id="train-wall" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#0b1422"/>
                    <stop offset="1" stop-color="#15294a"/>
                </linearGradient>
                <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#1d3a63"/>
                    <stop offset="0.6" stop-color="#5b6c9c"/>
                    <stop offset="1" stop-color="#e09a7e"/>
                </linearGradient>
                <radialGradient id="train-glow">
                    <stop offset="0" stop-color="#ffc98a" stop-opacity="0.34"/>
                    <stop offset="1" stop-color="#ffb070" stop-opacity="0"/>
                </radialGradient>
                <clipPath id="train-window"><rect x="1110" y="84" width="350" height="162" rx="14"/></clipPath>
            </defs>

            <rect x="-3000" width="7600" height="400" fill="url(#train-wall)"/>
            <rect x="-3000" y="346" width="7600" height="54" fill="#0c1729"/>
            <rect x="-3000" y="342" width="7600" height="4" fill="#1d3455"/>
            <ellipse cx="1285" cy="190" rx="400" ry="185" fill="url(#train-glow)"/>

            <!-- Window -->
            <rect x="1098" y="72" width="374" height="186" rx="22" fill="#2b4a74"/>
            <g clip-path="url(#train-window)">
                <rect x="1110" y="84" width="350" height="162" fill="url(#dusk)"/>
                <path class="train-far" d="M1010 246v-34q175-60 350 0t350 0q175-60 350 0t350 0q175-60 350 0t350 0v34z" fill="#3a5581"/>
                <g class="train-cities">
                        <g id="city-lyon" transform="translate(1285 0)">
                            <path d="M-250 246q90-8 150-32t100-14 100 14 150 32z" fill="#173a4a"/>
                            <path d="M-29.5 152h11v52h-11z" fill="#f0d9ae"/>
                            <path d="M-22 152h3.5v52h-3.5z" fill="#c9a877"/>
                            <path d="M-31 149h2.4v3h-2.4zM-27.4 149h2.4v3h-2.4zM-23.8 149h2.4v3h-2.4zM-20.2 149h2.4v3h-2.4zM-16.6 149h2.4v3h-2.4zM-31 152h14v3h-14z" fill="#f0d9ae"/>
                            <path d="M-29.7 173v-13.7a1.3 1.3 0 0 1 2.6 0v13.7zM-25.3 173v-13.7a1.3 1.3 0 0 1 2.6 0v13.7zM-20.9 173v-13.7a1.3 1.3 0 0 1 2.6 0v13.7z" fill="#4a4560"/>
                            <path d="M-30.5 176h13v2.2h-13z" fill="#c9a877"/>
                            <path d="M-25.8 149L-24 132l1.8 17zM-24.5 127h1v7h-1zM-26 128.6h4v1h-4z" fill="#a9b8cf"/>
                            <path d="M-26.5 188a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0zM-26.5 206a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0z" fill="#4a4560"/>
                            <path d="M-17 122h14v82h-14z" fill="#f0d9ae"/>
                            <path d="M-7.5 122h4.5v82h-4.5z" fill="#c9a877"/>
                            <path d="M-18.5 119h2.4v3h-2.4zM-14.9 119h2.4v3h-2.4zM-11.3 119h2.4v3h-2.4zM-7.7 119h2.4v3h-2.4zM-4.1 119h2.4v3h-2.4zM-18.5 122h17v3h-17z" fill="#f0d9ae"/>
                            <path d="M-15.7 143v-13.7a1.3 1.3 0 0 1 2.6 0v13.7zM-11.3 143v-13.7a1.3 1.3 0 0 1 2.6 0v13.7zM-6.9 143v-13.7a1.3 1.3 0 0 1 2.6 0v13.7z" fill="#4a4560"/>
                            <path d="M-18 146h16v2.2h-16z" fill="#c9a877"/>
                            <path d="M-11.8 119L-10 102l1.8 17zM-10.5 97h1v7h-1zM-12 98.6h4v1h-4z" fill="#a9b8cf"/>
                            <path d="M-12.5 158a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0zM-12.5 176a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0z" fill="#4a4560"/>
                            <path d="M29 125h14v79h-14z" fill="#f0d9ae"/>
                            <path d="M38.5 125h4.5v79h-4.5z" fill="#c9a877"/>
                            <path d="M27.5 122h2.4v3h-2.4zM31.1 122h2.4v3h-2.4zM34.7 122h2.4v3h-2.4zM38.3 122h2.4v3h-2.4zM41.9 122h2.4v3h-2.4zM27.5 125h17v3h-17z" fill="#f0d9ae"/>
                            <path d="M30.3 146v-13.7a1.3 1.3 0 0 1 2.6 0v13.7zM34.7 146v-13.7a1.3 1.3 0 0 1 2.6 0v13.7zM39.1 146v-13.7a1.3 1.3 0 0 1 2.6 0v13.7z" fill="#4a4560"/>
                            <path d="M28 149h16v2.2h-16z" fill="#c9a877"/>
                            <path d="M34.2 122L36 105l1.8 17zM35.5 100h1v7h-1zM34 101.6h4v1h-4z" fill="#a9b8cf"/>
                            <path d="M33.5 161a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0zM33.5 179a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0z" fill="#4a4560"/>
                            <path d="M-2 146h30v58h-30zM-2 146q15-10 30 0z" fill="#f0d9ae"/>
                            <path d="M20 146h8v58h-8z" fill="#c9a877"/>
                            <path d="M-3.5 145h33v3h-33z" fill="#c9a877"/>
                            <path d="M0.5 180v-23.5a2.5 2.5 0 0 1 5 0v23.5zM10.5 180v-23.5a2.5 2.5 0 0 1 5 0v23.5zM20.5 180v-23.5a2.5 2.5 0 0 1 5 0v23.5z" fill="#4a4560"/>
                            <path d="M-7 184h40v20h-40z" fill="#f0d9ae"/>
                            <path d="M-8 183h42v2h-42z" fill="#c9a877"/>
                            <path d="M-4.7 200v-8.3a1.7 1.7 0 0 1 3.4 0v8.3zM0.3 200v-8.3a1.7 1.7 0 0 1 3.4 0v8.3zM5.3 200v-8.3a1.7 1.7 0 0 1 3.4 0v8.3zM10.3 200v-8.3a1.7 1.7 0 0 1 3.4 0v8.3zM15.3 200v-8.3a1.7 1.7 0 0 1 3.4 0v8.3zM20.3 200v-8.3a1.7 1.7 0 0 1 3.4 0v8.3zM25.3 200v-8.3a1.7 1.7 0 0 1 3.4 0v8.3z" fill="#4a4560"/>
                            <path d="M10 141l1-3h4l1 3zM12 138l.4-8h1.4l.6 8zM12 131l-3-4 1-1 3 3 3-3 1 1-3 4z" fill="#6fb59c"/>
                            <path d="M-49 166h12v38h-12zM-50 166q1-10 7-13q6 3 7 13z" fill="#f0d9ae"/>
                            <path d="M-41 166h4v38h-4z" fill="#c9a877"/>
                            <path d="M-50 165h14v2h-14z" fill="#c9a877"/>
                            <path d="M-47.6 179v-7.8a1.2 1.2 0 0 1 2.4 0v7.8zM-44.2 179v-7.8a1.2 1.2 0 0 1 2.4 0v7.8zM-40.8 179v-7.8a1.2 1.2 0 0 1 2.4 0v7.8zM-44.5 186h3v8h-3z" fill="#4a4560"/>
                            <path d="M-45 153l.6-9q1.4-3 2.8 0l.6 9zM-44.6 141.5a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0z" fill="#ffd04f"/>
                            <path d="M-60 206q2-8 9-5 3-6 10-2 5-5 11 0 6-5 11 1 6-5 12 0 6-5 12 0 7-5 12 1 6-5 11 1 7-4 11 1 8-3 9 5z" fill="#1d4a50"/>
                            <path d="M104 212l7-62 1-20 1 20 7 62M105.5 200l12-14-10 0 9-16-7 0 5-16M118.5 200l-12-14M116 186l-8-16M114.5 170l-5-16M106 196h12" stroke="#a9b8cf" stroke-width="1.2" fill="none"/>
                            <path d="M108 168h8v3h-8z" fill="#a9b8cf"/>
                            <circle cx="112" cy="129" r="1.8" fill="#ff7a66"/>
                            <path d="M-170 246v-26l13-8 13 8v26zM-144 246v-34l11-7 11 7v34zM-122 246v-24l14-9 14 9v24zM-94 246v-32l12-8 12 8v32zM-70 246v-22l13-8 13 8v22zM60 246v-32l14-9 14 9v32zM88 246v-26l11-7 11 7v26zM110 246v-34l13-8 13 8v34zM136 246v-22l12-8 12 8v22z" fill="#14304f"/>
                            <path d="M-165 224h4v5h-4zM-165 235h4v5h-4zM-156 224h4v5h-4zM-156 235h4v5h-4zM-139 216h4v5h-4zM-139 227h4v5h-4zM-108 226h4v5h-4zM-89 218h4v5h-4zM-89 229h4v5h-4zM-80 218h4v5h-4zM-80 229h4v5h-4zM-65 228h4v5h-4zM65 229h4v5h-4zM74 218h4v5h-4zM102 235h4v5h-4zM124 216h4v5h-4zM124 227h4v5h-4zM141 228h4v5h-4zM150 228h4v5h-4z" fill="#ffd9a0"/>
                        </g>
                        <g id="city-london" transform="translate(1985 0)">
                            <path d="M-170 246v-38h26v-16h30v54zM130 246v-50h24v-18h26v68z" fill="#14304f"/>
                            <path d="M-157 214h4v5h-4zM-157 225h4v5h-4zM-130 214h4v5h-4zM-130 225h4v5h-4zM134 213h4v5h-4zM134 224h4v5h-4zM134 235h4v5h-4zM143 213h4v5h-4zM143 224h4v5h-4zM152 202h4v5h-4zM152 213h4v5h-4zM152 224h4v5h-4zM152 235h4v5h-4zM161 213h4v5h-4zM161 224h4v5h-4zM161 235h4v5h-4zM170 213h4v5h-4zM170 224h4v5h-4z" fill="#ffd9a0"/>
                            <path d="M-52 204h82v5h-82z" fill="#66728a"/>
                            <path d="M-52 209h82v37h-82z" fill="#e6bf7f"/>
                            <path d="M-50 203h2.6v43h-2.6zM-50.4 203l1.7-9 1.7 9zM-39 203h2.6v43h-2.6zM-39.4 203l1.7-9 1.7 9zM-28 203h2.6v43h-2.6zM-28.4 203l1.7-9 1.7 9zM-17 203h2.6v43h-2.6zM-17.4 203l1.7-9 1.7 9zM-6 203h2.6v43h-2.6zM-6.4 203l1.7-9 1.7 9zM5 203h2.6v43h-2.6zM4.6 203l1.7-9 1.7 9zM16 203h2.6v43h-2.6zM15.6 203l1.7-9 1.7 9zM27 203h2.6v43h-2.6zM26.6 203l1.7-9 1.7 9z" fill="#bd935a"/>
                            <path d="M-46.3 221v-6.7a1.3 1.3 0 0 1 2.6 0v6.7zM-46.3 234v-7.7a1.3 1.3 0 0 1 2.6 0v7.7zM-42.5 221v-6.7a1.3 1.3 0 0 1 2.6 0v6.7zM-42.5 234v-7.7a1.3 1.3 0 0 1 2.6 0v7.7zM-35.3 221v-6.7a1.3 1.3 0 0 1 2.6 0v6.7zM-35.3 234v-7.7a1.3 1.3 0 0 1 2.6 0v7.7zM-31.5 221v-6.7a1.3 1.3 0 0 1 2.6 0v6.7zM-31.5 234v-7.7a1.3 1.3 0 0 1 2.6 0v7.7zM-24.3 221v-6.7a1.3 1.3 0 0 1 2.6 0v6.7zM-24.3 234v-7.7a1.3 1.3 0 0 1 2.6 0v7.7zM-20.5 221v-6.7a1.3 1.3 0 0 1 2.6 0v6.7zM-20.5 234v-7.7a1.3 1.3 0 0 1 2.6 0v7.7zM-13.3 221v-6.7a1.3 1.3 0 0 1 2.6 0v6.7zM-13.3 234v-7.7a1.3 1.3 0 0 1 2.6 0v7.7zM-9.5 221v-6.7a1.3 1.3 0 0 1 2.6 0v6.7zM-9.5 234v-7.7a1.3 1.3 0 0 1 2.6 0v7.7zM-2.3 221v-6.7a1.3 1.3 0 0 1 2.6 0v6.7zM-2.3 234v-7.7a1.3 1.3 0 0 1 2.6 0v7.7zM1.5 221v-6.7a1.3 1.3 0 0 1 2.6 0v6.7zM1.5 234v-7.7a1.3 1.3 0 0 1 2.6 0v7.7zM8.7 221v-6.7a1.3 1.3 0 0 1 2.6 0v6.7zM8.7 234v-7.7a1.3 1.3 0 0 1 2.6 0v7.7zM12.5 221v-6.7a1.3 1.3 0 0 1 2.6 0v6.7zM12.5 234v-7.7a1.3 1.3 0 0 1 2.6 0v7.7zM19.7 221v-6.7a1.3 1.3 0 0 1 2.6 0v6.7zM19.7 234v-7.7a1.3 1.3 0 0 1 2.6 0v7.7zM23.5 221v-6.7a1.3 1.3 0 0 1 2.6 0v6.7zM23.5 234v-7.7a1.3 1.3 0 0 1 2.6 0v7.7z" fill="#5a4634"/>
                            <path d="M-76 168h24v78h-24z" fill="#e6bf7f"/>
                            <path d="M-57 168h5v78h-5z" fill="#bd935a"/>
                            <path d="M-72 174v72M-68 174v72M-64 174v72M-60 174v72" stroke="#a57d48" stroke-width="1" fill="none"/>
                            <path d="M-77 186h26v1.6h-26zM-77 206h26v1.6h-26zM-77 226h26v1.6h-26z" fill="#bd935a"/>
                            <path d="M-78 138h28v30h-28z" fill="#e6bf7f"/>
                            <path d="M-79 166h30v3h-30zM-79 136h30v3h-30z" fill="#bd935a"/>
                            <path d="M-75.3 136v-5.7a1.3 1.3 0 0 1 2.6 0v5.7zM-71.3 136v-5.7a1.3 1.3 0 0 1 2.6 0v5.7zM-67.3 136v-5.7a1.3 1.3 0 0 1 2.6 0v5.7zM-63.3 136v-5.7a1.3 1.3 0 0 1 2.6 0v5.7zM-59.3 136v-5.7a1.3 1.3 0 0 1 2.6 0v5.7zM-55.3 136v-5.7a1.3 1.3 0 0 1 2.6 0v5.7z" fill="#5a4634"/>
                            <path d="M-79 136l7-15h16l7 15z" fill="#66728a"/>
                            <path d="M-71 113h14v8h-14z" fill="#ffd27a"/>
                            <path d="M-68 113v8M-64 113v8M-60 113v8" stroke="#5a4634" stroke-width="1.2" fill="none"/>
                            <path d="M-72 113l8-21 8 21z" fill="#66728a"/>
                            <path d="M-64.5 86h1v8h-1zM-66 88h4v1h-4zM-79 136l1-7 1 7zM-51 136l1-7 1 7z" fill="#ffd27a"/>
                            <circle cx="-64" cy="152" r="11" fill="#fffaf0" stroke="#a57d48" stroke-width="2"/>
                            <path d="M-56 152L-54.4 152M-57.1 156L-55.7 156.8M-60 158.9L-59.2 160.3M-64 160L-64 161.6M-68 158.9L-68.8 160.3M-70.9 156L-72.3 156.8M-72 152L-73.6 152M-70.9 148L-72.3 147.2M-68 145.1L-68.8 143.7M-64 144L-64 142.4M-60 145.1L-59.2 143.7M-57.1 148L-55.7 147.2M-64 152v-7.5M-64 152l4.5 2.5" stroke="#22304a" stroke-width="1.3" fill="none"/>
                            <path d="M84 180L126 180M84 180L122.8 196.1M84 180L113.7 209.7M84 180L100.1 218.8M84 180L84 222M84 180L67.9 218.8M84 180L54.3 209.7M84 180L45.2 196.1M84 180L42 180M84 180L45.2 163.9M84 180L54.3 150.3M84 180L67.9 141.2M84 180L84 138M84 180L100.1 141.2M84 180L113.7 150.3M84 180L122.8 163.9" stroke="#8fb4dc" stroke-width="0.6" fill="none"/>
                            <circle cx="84" cy="180" r="42" fill="none" stroke="#c5def5" stroke-width="2.5"/>
                            <path d="M127.2 180a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0zM125 193.9a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0zM118.6 206.5a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0zM108.7 216.4a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0zM96.1 222.8a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0zM82.2 225a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0zM68.3 222.8a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0zM55.7 216.4a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0zM45.8 206.5a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0zM39.4 193.9a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0zM37.2 180a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0zM39.4 166.1a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0zM45.8 153.5a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0zM55.7 143.6a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0zM68.3 137.2a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0zM82.2 135a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0zM96.1 137.2a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0zM108.7 143.6a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0zM118.6 153.5a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0zM125 166.1a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0z" fill="#fff"/>
                            <path d="M68 246l16-66 16 66" stroke="#c5def5" stroke-width="3" fill="none"/>
                            <path d="M-38 243v-17q0-2 2-2h26q2 0 2 2v17z" fill="#d8433b"/>
                            <path d="M-35 227h4.4v4h-4.4zM-35 235h4.4v4h-4.4zM-29 227h4.4v4h-4.4zM-29 235h4.4v4h-4.4zM-23 227h4.4v4h-4.4zM-23 235h4.4v4h-4.4zM-17 227h4.4v4h-4.4zM-17 235h4.4v4h-4.4z" fill="#ffe9c4"/>
                            <path d="M-34 243a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0zM-17 243a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0z" fill="#0c1626"/>
                        </g>
                        <g id="city-berlin" transform="translate(2685 0)">
                            <path d="M-62 246v-44h34v44zM26 246v-36h40v36zM72 246v-62h30v62zM108 246v-44h48v44zM-200 246v-26h32v26z" fill="#14304f"/>
                            <path d="M-58 219h4v5h-4zM-49 230h4v5h-4zM-40 208h4v5h-4zM-40 219h4v5h-4zM-40 230h4v5h-4zM30 216h4v5h-4zM39 216h4v5h-4zM39 227h4v5h-4zM48 216h4v5h-4zM48 227h4v5h-4zM57 227h4v5h-4zM76 190h4v5h-4zM76 201h4v5h-4zM76 223h4v5h-4zM76 234h4v5h-4zM85 190h4v5h-4zM85 201h4v5h-4zM85 212h4v5h-4zM85 234h4v5h-4zM94 190h4v5h-4zM94 201h4v5h-4zM94 212h4v5h-4zM94 234h4v5h-4zM112 208h4v5h-4zM112 230h4v5h-4zM121 219h4v5h-4zM121 230h4v5h-4zM130 208h4v5h-4zM130 219h4v5h-4zM130 230h4v5h-4zM139 208h4v5h-4zM148 208h4v5h-4zM148 219h4v5h-4zM148 230h4v5h-4z" fill="#ffd9a0"/>
                            <path d="M-6 246l3.6-88h4.8l3.6 88z" fill="#d3dbe6"/>
                            <path d="M1 158h1.4l3.6 88h-4z" fill="#a3b0c4"/>
                            <path d="M-3 128h6v8h-6z" fill="#a3b0c4"/>
                            <path d="M-1.5 128l.7-20h1.6l.7 20z" fill="#f2f4f8"/>
                            <path d="M-1.4 121h2.8v3.5h-2.8zM-1.1 113h2.2v3.5h-2.2zM-0.5 95h1v13h-1z" fill="#e0564c"/>
                            <circle cx="0" cy="146" r="12" fill="#b9c6d8"/>
                            <path d="M-9 138a12 12 0 0 1 12-3.6q-6 3-7 10z" fill="#eef3f9"/>
                            <path d="M-11.9 147h23.8l-1 4h-21.8z" fill="#33415c"/>
                            <path d="M-11 149h22" stroke="#ffd27a" stroke-width="1.8" stroke-dasharray="2.4 1.2" fill="none"/>
                            <circle cx="0" cy="94" r="2" fill="#ff7a66"/>
                            <g transform="translate(-12 0)">
                            <path d="M-152 214h72v32h-72z" fill="#5b4a46"/>
                            <path d="M-145.5 214h11v32h-11zM-132.5 214h11v32h-11zM-119.5 214h11v32h-11zM-106.5 214h11v32h-11zM-93.5 214h11v32h-11z" fill="#33507c"/>
                            <path d="M-152 214h6v32h-6zM-138.5 214h6v32h-6zM-125.5 214h6v32h-6zM-112.5 214h6v32h-6zM-99.5 214h6v32h-6zM-86 214h6v32h-6z" fill="#f2c56f"/>
                            <path d="M-148 214h2v32h-2zM-134.5 214h2v32h-2zM-121.5 214h2v32h-2zM-108.5 214h2v32h-2zM-95.5 214h2v32h-2zM-82 214h2v32h-2z" fill="#c08f42"/>
                            <path d="M-156 206h80v8h-80zM-151 198h70v6h-70zM-129 195h26v9h-26z" fill="#f2c56f"/>
                            <path d="M-158 204h84v2.4h-84zM-125 198h18v4h-18zM-152 208.5h3v4h-3zM-146 208.5h3v4h-3zM-140 208.5h3v4h-3zM-134 208.5h3v4h-3zM-128 208.5h3v4h-3zM-122 208.5h3v4h-3zM-116 208.5h3v4h-3zM-110 208.5h3v4h-3zM-104 208.5h3v4h-3zM-98 208.5h3v4h-3zM-92 208.5h3v4h-3zM-86 208.5h3v4h-3z" fill="#c08f42"/>
                            <path d="M-127 195l1-7 2-3 2 2-1 2v6zM-121.5 195l1-7 2-3 2 2-1 2v6zM-105 195l-1-7-2-3-2 2 1 2v6zM-110.5 195l-1-7-2-3-2 2 1 2v6zM-118 186h4v9h-4zM-116.5 186v-6l-3-3 3.5 1 3.5-1-3 3v6z" fill="#7fc0a4"/>
                            <path d="M-174 222h18v24h-18z" fill="#f2c56f"/>
                            <path d="M-175 220h20v3h-20z" fill="#c08f42"/>
                            <path d="M-172 226h3v20h-3zM-166.5 226h3v20h-3zM-161 226h3v20h-3z" fill="#33507c"/>
                            <path d="M-76 222h18v24h-18z" fill="#f2c56f"/>
                            <path d="M-77 220h20v3h-20z" fill="#c08f42"/>
                            <path d="M-74 226h3v20h-3zM-68.5 226h3v20h-3zM-63 226h3v20h-3z" fill="#33507c"/>
                            </g>
                        </g>
                        <g id="city-warsaw" transform="translate(3385 0)">
                            <path d="M82 246v-82l26-10v92zM114 246v-60h28v60zM148 246v-36h34v36zM-190 246v-30l12-8 12 8v30zM-166 246v-38l11-7 11 7v38zM-144 246v-28l13-8 13 8v28zM-118 246v-36l11-7 11 7v36z" fill="#14304f"/>
                            <path d="M-185 220h4v5h-4zM-185 231h4v5h-4zM-176 220h4v5h-4zM-161 212h4v5h-4zM-161 223h4v5h-4zM-152 234h4v5h-4zM-113 214h4v5h-4zM-113 225h4v5h-4zM-104 214h4v5h-4zM86 183h4v5h-4zM86 194h4v5h-4zM86 227h4v5h-4zM95 172h4v5h-4zM95 183h4v5h-4zM95 205h4v5h-4zM95 216h4v5h-4zM95 227h4v5h-4zM118 203h4v5h-4zM118 214h4v5h-4zM127 203h4v5h-4zM127 214h4v5h-4zM136 203h4v5h-4zM136 225h4v5h-4z" fill="#ffd9a0"/>
                            <path d="M-21 156h42v90h-42zM-21 156l.8-4.5.8 4.5zM-18 156l.8-4.5.8 4.5zM-15 156l.8-4.5.8 4.5zM-12 156l.8-4.5.8 4.5zM-9 156l.8-4.5.8 4.5zM-6 156l.8-4.5.8 4.5zM-3 156l.8-4.5.8 4.5zM0 156l.8-4.5.8 4.5zM3 156l.8-4.5.8 4.5zM6 156l.8-4.5.8 4.5zM9 156l.8-4.5.8 4.5zM12 156l.8-4.5.8 4.5zM15 156l.8-4.5.8 4.5zM18 156l.8-4.5.8 4.5zM21 156l.8-4.5.8 4.5z" fill="#ead3a4"/>
                            <path d="M9.2 156h11.8v90h-11.8zM-22 156h44v2.2h-44z" fill="#bf9f70"/>
                            <path d="M-18 162h1.8v3h-1.8zM-18 167.5h1.8v3h-1.8zM-18 173h1.8v3h-1.8zM-18 178.5h1.8v3h-1.8zM-18 184h1.8v3h-1.8zM-18 189.5h1.8v3h-1.8zM-18 195h1.8v3h-1.8zM-18 200.5h1.8v3h-1.8zM-18 206h1.8v3h-1.8zM-18 211.5h1.8v3h-1.8zM-18 217h1.8v3h-1.8zM-18 222.5h1.8v3h-1.8zM-14 162h1.8v3h-1.8zM-14 167.5h1.8v3h-1.8zM-14 173h1.8v3h-1.8zM-14 178.5h1.8v3h-1.8zM-14 184h1.8v3h-1.8zM-14 189.5h1.8v3h-1.8zM-14 195h1.8v3h-1.8zM-14 200.5h1.8v3h-1.8zM-14 206h1.8v3h-1.8zM-14 211.5h1.8v3h-1.8zM-14 217h1.8v3h-1.8zM-14 222.5h1.8v3h-1.8zM-10 162h1.8v3h-1.8zM-10 167.5h1.8v3h-1.8zM-10 173h1.8v3h-1.8zM-10 178.5h1.8v3h-1.8zM-10 184h1.8v3h-1.8zM-10 189.5h1.8v3h-1.8zM-10 195h1.8v3h-1.8zM-10 200.5h1.8v3h-1.8zM-10 206h1.8v3h-1.8zM-10 211.5h1.8v3h-1.8zM-10 217h1.8v3h-1.8zM-10 222.5h1.8v3h-1.8zM-6 162h1.8v3h-1.8zM-6 167.5h1.8v3h-1.8zM-6 173h1.8v3h-1.8zM-6 178.5h1.8v3h-1.8zM-6 184h1.8v3h-1.8zM-6 189.5h1.8v3h-1.8zM-6 195h1.8v3h-1.8zM-6 200.5h1.8v3h-1.8zM-6 206h1.8v3h-1.8zM-6 211.5h1.8v3h-1.8zM-6 217h1.8v3h-1.8zM-6 222.5h1.8v3h-1.8zM-2 162h1.8v3h-1.8zM-2 167.5h1.8v3h-1.8zM-2 173h1.8v3h-1.8zM-2 178.5h1.8v3h-1.8zM-2 184h1.8v3h-1.8zM-2 189.5h1.8v3h-1.8zM-2 195h1.8v3h-1.8zM-2 200.5h1.8v3h-1.8zM-2 206h1.8v3h-1.8zM-2 211.5h1.8v3h-1.8zM-2 217h1.8v3h-1.8zM-2 222.5h1.8v3h-1.8zM2 162h1.8v3h-1.8zM2 167.5h1.8v3h-1.8zM2 173h1.8v3h-1.8zM2 178.5h1.8v3h-1.8zM2 184h1.8v3h-1.8zM2 189.5h1.8v3h-1.8zM2 195h1.8v3h-1.8zM2 200.5h1.8v3h-1.8zM2 206h1.8v3h-1.8zM2 211.5h1.8v3h-1.8zM2 217h1.8v3h-1.8zM2 222.5h1.8v3h-1.8zM6 162h1.8v3h-1.8zM6 167.5h1.8v3h-1.8zM6 173h1.8v3h-1.8zM6 178.5h1.8v3h-1.8zM6 184h1.8v3h-1.8zM6 189.5h1.8v3h-1.8zM6 195h1.8v3h-1.8zM6 200.5h1.8v3h-1.8zM6 206h1.8v3h-1.8zM6 211.5h1.8v3h-1.8zM6 217h1.8v3h-1.8zM6 222.5h1.8v3h-1.8zM10 162h1.8v3h-1.8zM10 167.5h1.8v3h-1.8zM10 173h1.8v3h-1.8zM10 178.5h1.8v3h-1.8zM10 184h1.8v3h-1.8zM10 189.5h1.8v3h-1.8zM10 195h1.8v3h-1.8zM10 200.5h1.8v3h-1.8zM10 206h1.8v3h-1.8zM10 211.5h1.8v3h-1.8zM10 217h1.8v3h-1.8zM10 222.5h1.8v3h-1.8zM14 162h1.8v3h-1.8zM14 167.5h1.8v3h-1.8zM14 173h1.8v3h-1.8zM14 178.5h1.8v3h-1.8zM14 184h1.8v3h-1.8zM14 189.5h1.8v3h-1.8zM14 195h1.8v3h-1.8zM14 200.5h1.8v3h-1.8zM14 206h1.8v3h-1.8zM14 211.5h1.8v3h-1.8zM14 217h1.8v3h-1.8zM14 222.5h1.8v3h-1.8zM18 162h1.8v3h-1.8zM18 167.5h1.8v3h-1.8zM18 173h1.8v3h-1.8zM18 178.5h1.8v3h-1.8zM18 184h1.8v3h-1.8zM18 189.5h1.8v3h-1.8zM18 195h1.8v3h-1.8zM18 200.5h1.8v3h-1.8zM18 206h1.8v3h-1.8zM18 211.5h1.8v3h-1.8zM18 217h1.8v3h-1.8zM18 222.5h1.8v3h-1.8z" fill="#5b4d52"/>
                            <path d="M-9 135h18v21h-18zM-9 135l.8-4.5.8 4.5zM-6 135l.8-4.5.8 4.5zM-3 135l.8-4.5.8 4.5zM0 135l.8-4.5.8 4.5zM3 135l.8-4.5.8 4.5zM6 135l.8-4.5.8 4.5zM9 135l.8-4.5.8 4.5zM-6.5 120h13v15h-13z" fill="#ead3a4"/>
                            <path d="M4 135h5v21h-5zM3 120h3.5v15h-3.5zM-10 134h20v2h-20zM-7.5 119h15v1.8h-15z" fill="#bf9f70"/>
                            <path d="M-6.7 150v-8.8a1.2 1.2 0 0 1 2.4 0v8.8zM-3 150v-8.8a1.2 1.2 0 0 1 2.4 0v8.8zM0.7 150v-8.8a1.2 1.2 0 0 1 2.4 0v8.8zM4.4 150v-8.8a1.2 1.2 0 0 1 2.4 0v8.8z" fill="#5b4d52"/>
                            <circle cx="0" cy="127.5" r="4.6" fill="#fffaf0" stroke="#8a6c45"/>
                            <path d="M0 127.5v-3.2M0 127.5l2 1" stroke="#22304a" stroke-width="0.9" fill="none"/>
                            <path d="M-6.5 119l4-8h5l4 8z" fill="#66728a"/>
                            <path d="M-1.6 111l1.1-24h1l1.1 24z" fill="#ffd04f"/>
                            <path d="M-39 202h15v44h-15zM-39 202l.8-4.5.8 4.5zM-36 202l.8-4.5.8 4.5zM-33 202l.8-4.5.8 4.5zM-30 202l.8-4.5.8 4.5zM-27 202l.8-4.5.8 4.5zM-24 202l.8-4.5.8 4.5z" fill="#ead3a4"/>
                            <path d="M-28.2 202h4.2v44h-4.2zM-40 202h17v2.2h-17z" fill="#bf9f70"/>
                            <path d="M-37 208h1.8v3h-1.8zM-37 213.5h1.8v3h-1.8zM-37 219h1.8v3h-1.8zM-37 224.5h1.8v3h-1.8zM-37 230h1.8v3h-1.8zM-33 208h1.8v3h-1.8zM-33 213.5h1.8v3h-1.8zM-33 219h1.8v3h-1.8zM-33 224.5h1.8v3h-1.8zM-33 230h1.8v3h-1.8zM-29 208h1.8v3h-1.8zM-29 213.5h1.8v3h-1.8zM-29 219h1.8v3h-1.8zM-29 224.5h1.8v3h-1.8zM-29 230h1.8v3h-1.8z" fill="#5b4d52"/>
                            <path d="M24 202h15v44h-15zM24 202l.8-4.5.8 4.5zM27 202l.8-4.5.8 4.5zM30 202l.8-4.5.8 4.5zM33 202l.8-4.5.8 4.5zM36 202l.8-4.5.8 4.5zM39 202l.8-4.5.8 4.5z" fill="#ead3a4"/>
                            <path d="M34.8 202h4.2v44h-4.2zM23 202h17v2.2h-17z" fill="#bf9f70"/>
                            <path d="M26 208h1.8v3h-1.8zM26 213.5h1.8v3h-1.8zM26 219h1.8v3h-1.8zM26 224.5h1.8v3h-1.8zM26 230h1.8v3h-1.8zM30 208h1.8v3h-1.8zM30 213.5h1.8v3h-1.8zM30 219h1.8v3h-1.8zM30 224.5h1.8v3h-1.8zM30 230h1.8v3h-1.8zM34 208h1.8v3h-1.8zM34 213.5h1.8v3h-1.8zM34 219h1.8v3h-1.8zM34 224.5h1.8v3h-1.8zM34 230h1.8v3h-1.8z" fill="#5b4d52"/>
                            <path d="M-10 198h20v48h-20zM-10 198l.8-4.5.8 4.5zM-7 198l.8-4.5.8 4.5zM-4 198l.8-4.5.8 4.5zM-1 198l.8-4.5.8 4.5zM2 198l.8-4.5.8 4.5zM5 198l.8-4.5.8 4.5zM8 198l.8-4.5.8 4.5z" fill="#ead3a4"/>
                            <path d="M4.4 198h5.6v48h-5.6zM-11 198h22v2.2h-22z" fill="#bf9f70"/>
                            <path d="M-8 204h1.8v3h-1.8zM-8 209.5h1.8v3h-1.8zM-8 215h1.8v3h-1.8zM-8 220.5h1.8v3h-1.8zM-8 226h1.8v3h-1.8zM-4 204h1.8v3h-1.8zM-4 209.5h1.8v3h-1.8zM-4 215h1.8v3h-1.8zM-4 220.5h1.8v3h-1.8zM-4 226h1.8v3h-1.8zM0 204h1.8v3h-1.8zM0 209.5h1.8v3h-1.8zM0 215h1.8v3h-1.8zM0 220.5h1.8v3h-1.8zM0 226h1.8v3h-1.8zM4 204h1.8v3h-1.8zM4 209.5h1.8v3h-1.8zM4 215h1.8v3h-1.8zM4 220.5h1.8v3h-1.8zM4 226h1.8v3h-1.8zM8 204h1.8v3h-1.8zM8 209.5h1.8v3h-1.8zM8 215h1.8v3h-1.8zM8 220.5h1.8v3h-1.8zM8 226h1.8v3h-1.8z" fill="#5b4d52"/>
                            <path d="M-50 228h100v18h-100z" fill="#ead3a4"/>
                            <path d="M-51 226h102v2.6h-102z" fill="#bf9f70"/>
                            <path d="M-47 232h3v14h-3zM-41 232h3v14h-3zM-35 232h3v14h-3zM-29 232h3v14h-3zM-23 232h3v14h-3zM-17 232h3v14h-3zM-11 232h3v14h-3zM-5 232h3v14h-3zM1 232h3v14h-3zM7 232h3v14h-3zM13 232h3v14h-3zM19 232h3v14h-3zM25 232h3v14h-3zM31 232h3v14h-3zM37 232h3v14h-3zM43 232h3v14h-3z" fill="#5b4d52"/>
                            <path d="M-12 224h24v22h-24z" fill="#ead3a4"/>
                            <path d="M-13 222h26v3h-26z" fill="#bf9f70"/>
                            <path d="M-9.5 228h2.6v18h-2.6zM-5.5 228h2.6v18h-2.6zM-1.5 228h2.6v18h-2.6zM2.5 228h2.6v18h-2.6zM6.5 228h2.6v18h-2.6z" fill="#ffb766"/>
                        </g>
                        <use href="#city-lyon" x="2800"/>
                        <path d="M843 246v-8q0-9 9 -9t9 9v8zM869 246v-14q0-12 12 -12t12 12v14zM901 246v-7q0-10 10 -10t10 10v7zM929 246v-16q0-13 13 -13t13 13v16zM963 246v-9q0-10 10 -10t10 10v9zM993 246v-13q0-12 12 -12t12 12v13zM1023 246v-6q0-9 9 -9t9 9v6zM1543 246v-8q0-9 9 -9t9 9v8zM1569 246v-14q0-12 12 -12t12 12v14zM1601 246v-7q0-10 10 -10t10 10v7zM1629 246v-16q0-13 13 -13t13 13v16zM1663 246v-9q0-10 10 -10t10 10v9zM1693 246v-13q0-12 12 -12t12 12v13zM1723 246v-6q0-9 9 -9t9 9v6zM2243 246v-8q0-9 9 -9t9 9v8zM2269 246v-14q0-12 12 -12t12 12v14zM2301 246v-7q0-10 10 -10t10 10v7zM2329 246v-16q0-13 13 -13t13 13v16zM2363 246v-9q0-10 10 -10t10 10v9zM2393 246v-13q0-12 12 -12t12 12v13zM2423 246v-6q0-9 9 -9t9 9v6zM2943 246v-8q0-9 9 -9t9 9v8zM2969 246v-14q0-12 12 -12t12 12v14zM3001 246v-7q0-10 10 -10t10 10v7zM3029 246v-16q0-13 13 -13t13 13v16zM3063 246v-9q0-10 10 -10t10 10v9zM3093 246v-13q0-12 12 -12t12 12v13zM3123 246v-6q0-9 9 -9t9 9v6zM3643 246v-8q0-9 9 -9t9 9v8zM3669 246v-14q0-12 12 -12t12 12v14zM3701 246v-7q0-10 10 -10t10 10v7zM3729 246v-16q0-13 13 -13t13 13v16zM3763 246v-9q0-10 10 -10t10 10v9zM3793 246v-13q0-12 12 -12t12 12v13zM3823 246v-6q0-9 9 -9t9 9v6z" fill="#0f2640"/>
                        <rect x="900" y="243" width="3600" height="5" fill="#0c1f36"/>
                </g>
                <path class="train-pole" d="M1480 84h6v162h-6zM1464 100h38v4h-38z" fill="#0b1422"/>
                <path d="M1150 246l90-162h26l-90 162zM1196 246l90-162h8l-90 162z" fill="#fff" opacity="0.05"/>
            </g>
            <path d="M1110 84h30q-4 80-22 110 2 30-8 52zM1460 84h-30q4 80 22 110-2 30 8 52z" fill="#2c5a88"/>

            <!-- Split-flap board -->
            ${splitFlapBoard()}

            <!-- Seats facing each other -->
            <g id="train-seat">
                <rect x="1012" y="140" width="48" height="176" rx="20" fill="#2c5a88"/>
                <rect x="1018" y="148" width="44" height="42" rx="14" fill="#3a6fa3"/>
                <rect x="1020" y="276" width="104" height="36" rx="14" fill="#3a6fa3"/>
                <path d="M1028 312h84v34h-84z" fill="#1b3252"/>
            </g>
            <use href="#train-seat" transform="translate(2570 0) scale(-1 1)"/>

            <!-- Backpack -->
            <rect x="1070" y="222" width="46" height="56" rx="16" fill="#c4574f"/>
            <rect x="1077" y="248" width="32" height="24" rx="6" fill="#a8474a"/>
            <path d="M1084 223q0-10 9-10t9 10" fill="none" stroke="#a8474a" stroke-width="4"/>

            <!-- Table with a coffee and a phrasebook -->
            <path d="M1279 276h12v70h-12z" fill="#1b3252"/>
            <rect x="1196" y="268" width="178" height="9" rx="4" fill="#33547e"/>
            <path d="M1222 240h22l-3 28h-16z" fill="#dcebf7"/>
            <path d="M1220 236h26v6h-26zM1223.5 250h19l-1 9h-17z" fill="#d9a066"/>
            <rect x="1288" y="259" width="58" height="9" rx="2" fill="#5fc78a"/>
            <rect x="1284" y="251" width="54" height="8" rx="2" fill="#d9a066"/>
            <path d="M1326 251v13l3-3 3 3v-13z" fill="#c4574f"/>
        </svg>
    `,
};


// Where the landmark of each city stands in the train scene, to show it on the tickets
const cityPositions = { lyon: 1285, london: 1945, berlin: 2685, warsaw: 3385 };


// Split-flap board, like in old train stations. Every letter is a cell with two fixed halves and
// two flaps that turn over them. Nested <svg> elements clip each letter to its half.
function splitFlapBoard() {
    const half = (name, isTop) => `
        <g class="${name}">
            <svg y="${isTop ? 0 : 17}" width="26" height="17" viewBox="0 ${isTop ? 0 : 17} 26 17">
                <rect width="26" height="34" rx="3" fill="${isTop ? '#1b2636' : '#223044'}"/>
                <text x="13" y="26.5"></text>
            </svg>
        </g>`;

    const cells = [...'BONJOUR'].map((letter, i) => `
        <g class="flap-cell" transform="translate(${1188 + i * 28} 27)">
            ${half('flap-top', true)}${half('flap-bottom', false)}
            ${half('flap-falling', true)}${half('flap-landing', false)}
            <path d="M0 17h26" stroke="#070d17" stroke-width="0.7"/>
        </g>`.replaceAll('></text>', `>${letter}</text>`));

    return `<rect x="1179" y="20" width="212" height="48" rx="6" fill="#070d17"/>${cells.join('')}`;
}


function startSplitFlapBoard(banner) {
    const words = ['BONJOUR', ' HELLO ', ' HALLO ', ' CZEŚĆ '];
    const secondsPerCity = 12;
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const cells = [...banner.querySelectorAll('.flap-cell')];

    // No animation means reduced motion: the board stays on the first word
    const [trip] = banner.querySelector('.train-cities').getAnimations();
    if (!trip) return;

    const turn = async (cell, letter) => {
        const part = name => cell.querySelector(`.flap-${name}`);
        const write = (name, text) => { part(name).querySelector('text').textContent = text; };
        const falling = { transform: ['scaleY(1)', 'scaleY(0)'] };
        const landing = { transform: ['scaleY(0)', 'scaleY(1)'] };

        // The old top falls and uncovers the new one, then the new bottom lands on the old one
        write('falling', part('top').querySelector('text').textContent);
        write('top', letter);
        write('landing', letter);
        part('landing').style.visibility = 'hidden';
        part('falling').style.visibility = 'visible';
        await part('falling').animate(falling, { duration: 55, easing: 'ease-in' }).finished;
        part('falling').style.visibility = 'hidden';
        part('landing').style.visibility = 'visible';
        await part('landing').animate(landing, { duration: 55, easing: 'ease-out' }).finished;
        write('bottom', letter);
    };

    // Cells further right rattle a little longer, so the word settles from left to right
    const show = word => cells.forEach(async (cell, i) => {
        for (let n = 0; n < 5 + i; n++) {
            await turn(cell, letters[Math.floor(Math.random() * letters.length)]);
        }
        await turn(cell, word[i]);
    });

    // Following the clock of the trip keeps the words and the cities together
    let current = 0;
    const timer = setInterval(() => {
        if (!banner.isConnected) return clearInterval(timer);
        if (document.hidden) return; // flaps would pile up in a background tab

        const next = Math.round(trip.currentTime / 1000 / secondsPerCity) % words.length;
        if (next !== current) {
            current = next;
            show(words[current]);
        }
    }, 250);
}
