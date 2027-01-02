/* 청년부 주보 — 종이 주보(A4 가로) 그리기. 편집 화면(jubo_edit.html)과 열람 화면(jubo.html)이 함께 씀.
   원본: 목사님의 "청년부 주보 제작기"(2026-12-14). QR 만들기는 Kazuhiko Arase의 qrcode-generator(MIT). */
//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

var qrcode = function() {

  //---------------------------------------------------------------------
  // qrcode
  //---------------------------------------------------------------------

  /**
   * qrcode
   * @param typeNumber 1 to 40
   * @param errorCorrectionLevel 'L','M','Q','H'
   */
  var qrcode = function(typeNumber, errorCorrectionLevel) {

    var PAD0 = 0xEC;
    var PAD1 = 0x11;

    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];

    var _this = {};

    var makeImpl = function(test, maskPattern) {

      _moduleCount = _typeNumber * 4 + 17;
      _modules = function(moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      }(_moduleCount);

      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);

      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }

      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }

      mapData(_dataCache, maskPattern);
    };

    var setupPositionProbePattern = function(row, col) {

      for (var r = -1; r <= 7; r += 1) {

        if (row + r <= -1 || _moduleCount <= row + r) continue;

        for (var c = -1; c <= 7; c += 1) {

          if (col + c <= -1 || _moduleCount <= col + c) continue;

          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
              || (0 <= c && c <= 6 && (r == 0 || r == 6) )
              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };

    var getBestMaskPattern = function() {

      var minLostPoint = 0;
      var pattern = 0;

      for (var i = 0; i < 8; i += 1) {

        makeImpl(true, i);

        var lostPoint = QRUtil.getLostPoint(_this);

        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }

      return pattern;
    };

    var setupTimingPattern = function() {

      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = (r % 2 == 0);
      }

      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = (c % 2 == 0);
      }
    };

    var setupPositionAdjustPattern = function() {

      var pos = QRUtil.getPatternPosition(_typeNumber);

      for (var i = 0; i < pos.length; i += 1) {

        for (var j = 0; j < pos.length; j += 1) {

          var row = pos[i];
          var col = pos[j];

          if (_modules[row][col] != null) {
            continue;
          }

          for (var r = -2; r <= 2; r += 1) {

            for (var c = -2; c <= 2; c += 1) {

              if (r == -2 || r == 2 || c == -2 || c == 2
                  || (r == 0 && c == 0) ) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };

    var setupTypeNumber = function(test) {

      var bits = QRUtil.getBCHTypeNumber(_typeNumber);

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };

    var setupTypeInfo = function(test, maskPattern) {

      var data = (_errorCorrectionLevel << 3) | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);

      // vertical
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }

      // horizontal
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }

      // fixed module
      _modules[_moduleCount - 8][8] = (!test);
    };

    var mapData = function(data, maskPattern) {

      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);

      for (var col = _moduleCount - 1; col > 0; col -= 2) {

        if (col == 6) col -= 1;

        while (true) {

          for (var c = 0; c < 2; c += 1) {

            if (_modules[row][col - c] == null) {

              var dark = false;

              if (byteIndex < data.length) {
                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
              }

              var mask = maskFunc(row, col - c);

              if (mask) {
                dark = !dark;
              }

              _modules[row][col - c] = dark;
              bitIndex -= 1;

              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }

          row += inc;

          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };

    var createBytes = function(buffer, rsBlocks) {

      var offset = 0;

      var maxDcCount = 0;
      var maxEcCount = 0;

      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);

      for (var r = 0; r < rsBlocks.length; r += 1) {

        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;

        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);

        dcdata[r] = new Array(dcCount);

        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;

        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var i = 0; i < ecdata[r].length; i += 1) {
          var modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
        }
      }

      var totalCodeCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }

      var data = new Array(totalCodeCount);
      var index = 0;

      for (var i = 0; i < maxDcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }

      for (var i = 0; i < maxEcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }

      return data;
    };

    var createData = function(typeNumber, errorCorrectionLevel, dataList) {

      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

      var buffer = qrBitBuffer();

      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
        data.write(buffer);
      }

      // calc num max data.
      var totalDataCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }

      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw 'code length overflow. ('
          + buffer.getLengthInBits()
          + '>'
          + totalDataCount * 8
          + ')';
      }

      // end code
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }

      // padding
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }

      // padding
      while (true) {

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }

      return createBytes(buffer, rsBlocks);
    };

    _this.addData = function(data, mode) {

      mode = mode || 'Byte';

      var newData = null;

      switch(mode) {
      case 'Numeric' :
        newData = qrNumber(data);
        break;
      case 'Alphanumeric' :
        newData = qrAlphaNum(data);
        break;
      case 'Byte' :
        newData = qr8BitByte(data);
        break;
      case 'Kanji' :
        newData = qrKanji(data);
        break;
      default :
        throw 'mode:' + mode;
      }

      _dataList.push(newData);
      _dataCache = null;
    };

    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + ',' + col;
      }
      return _modules[row][col];
    };

    _this.getModuleCount = function() {
      return _moduleCount;
    };

    _this.make = function() {
      if (_typeNumber < 1) {
        var typeNumber = 1;

        for (; typeNumber < 40; typeNumber++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
          var buffer = qrBitBuffer();

          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
            data.write(buffer);
          }

          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }

          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }

        _typeNumber = typeNumber;
      }

      makeImpl(false, getBestMaskPattern() );
    };

    _this.createTableTag = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var qrHtml = '';

      qrHtml += '<table style="';
      qrHtml += ' border-width: 0px; border-style: none;';
      qrHtml += ' border-collapse: collapse;';
      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
      qrHtml += '">';
      qrHtml += '<tbody>';

      for (var r = 0; r < _this.getModuleCount(); r += 1) {

        qrHtml += '<tr>';

        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += ' border-width: 0px; border-style: none;';
          qrHtml += ' border-collapse: collapse;';
          qrHtml += ' padding: 0px; margin: 0px;';
          qrHtml += ' width: ' + cellSize + 'px;';
          qrHtml += ' height: ' + cellSize + 'px;';
          qrHtml += ' background-color: ';
          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
          qrHtml += ';';
          qrHtml += '"/>';
        }

        qrHtml += '</tr>';
      }

      qrHtml += '</tbody>';
      qrHtml += '</table>';

      return qrHtml;
    };

    _this.createSvgTag = function(cellSize, margin, alt, title) {

      var opts = {};
      if (typeof arguments[0] == 'object') {
        // Called by options.
        opts = arguments[0];
        // overwrite cellSize and margin.
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      // Compose alt property surrogate
      alt = (typeof alt === 'string') ? {text: alt} : alt || {};
      alt.text = alt.text || null;
      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

      // Compose title property surrogate
      title = (typeof title === 'string') ? {text: title} : title || {};
      title.text = title.text || null;
      title.id = (title.text) ? title.id || 'qrcode-title' : null;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var c, mc, r, mr, qrSvg='', rect;

      rect = 'l' + cellSize + ',0 0,' + cellSize +
        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

      qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
      qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
      qrSvg += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
          escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
      qrSvg += '>';
      qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
          escapeXml(title.text) + '</title>' : '';
      qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
          escapeXml(alt.text) + '</description>' : '';
      qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg += '<path d="';

      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c) ) {
            mc = c*cellSize+margin;
            qrSvg += 'M' + mc + ',' + mr + rect;
          }
        }
      }

      qrSvg += '" stroke="transparent" fill="black"/>';
      qrSvg += '</svg>';

      return qrSvg;
    };

    _this.createDataURL = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math.floor( (x - min) / cellSize);
          var r = Math.floor( (y - min) / cellSize);
          return _this.isDark(r, c)? 0 : 1;
        } else {
          return 1;
        }
      } );
    };

    _this.createImgTag = function(cellSize, margin, alt) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;

      var img = '';
      img += '<img';
      img += '\u0020src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += '\u0020width="';
      img += size;
      img += '"';
      img += '\u0020height="';
      img += size;
      img += '"';
      if (alt) {
        img += '\u0020alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += '/>';

      return img;
    };

    var escapeXml = function(s) {
      var escaped = '';
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch(c) {
        case '<': escaped += '&lt;'; break;
        case '>': escaped += '&gt;'; break;
        case '&': escaped += '&amp;'; break;
        case '"': escaped += '&quot;'; break;
        default : escaped += c; break;
        }
      }
      return escaped;
    };

    var _createHalfASCII = function(margin) {
      var cellSize = 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r1, r2, p;

      var blocks = {
        '██': '█',
        '█ ': '▀',
        ' █': '▄',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '██': '▀',
        '█ ': '▀',
        ' █': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '█';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '█';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;

      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }

      cellSize -= 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r, p;

      var white = Array(cellSize+1).join('██');
      var black = Array(cellSize+1).join('  ');

      var ascii = '';
      var line = '';
      for (y = 0; y < size; y += 1) {
        r = Math.floor( (y - min) / cellSize);
        line = '';
        for (x = 0; x < size; x += 1) {
          p = 1;

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          line += p ? white : black;
        }

        for (r = 0; r < cellSize; r += 1) {
          ascii += line + '\n';
        }
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
          context.fillRect(row * cellSize, col * cellSize, cellSize, cellSize);
        }
      }
    }

    return _this;
  };

  //---------------------------------------------------------------------
  // qrcode.stringToBytes
  //---------------------------------------------------------------------

  qrcode.stringToBytesFuncs = {
    'default' : function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        bytes.push(c & 0xff);
      }
      return bytes;
    }
  };

  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];

  //---------------------------------------------------------------------
  // qrcode.createStringToBytes
  //---------------------------------------------------------------------

  /**
   * @param unicodeData base64 string of byte array.
   * [16bit Unicode],[16bit Bytes], ...
   * @param numChars
   */
  qrcode.createStringToBytes = function(unicodeData, numChars) {

    // create conversion map.

    var unicodeMap = function() {

      var bin = base64DecodeInputStream(unicodeData);
      var read = function() {
        var b = bin.read();
        if (b == -1) throw 'eof';
        return b;
      };

      var count = 0;
      var unicodeMap = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode( (b0 << 8) | b1);
        var v = (b2 << 8) | b3;
        unicodeMap[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + ' != ' + numChars;
      }

      return unicodeMap;
    }();

    var unknownChar = '?'.charCodeAt(0);

    return function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == 'number') {
            if ( (b & 0xff) == b) {
              // 1byte
              bytes.push(b);
            } else {
              // 2bytes
              bytes.push(b >>> 8);
              bytes.push(b & 0xff);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };

  //---------------------------------------------------------------------
  // QRMode
  //---------------------------------------------------------------------

  var QRMode = {
    MODE_NUMBER :    1 << 0,
    MODE_ALPHA_NUM : 1 << 1,
    MODE_8BIT_BYTE : 1 << 2,
    MODE_KANJI :     1 << 3
  };

  //---------------------------------------------------------------------
  // QRErrorCorrectionLevel
  //---------------------------------------------------------------------

  var QRErrorCorrectionLevel = {
    L : 1,
    M : 0,
    Q : 3,
    H : 2
  };

  //---------------------------------------------------------------------
  // QRMaskPattern
  //---------------------------------------------------------------------

  var QRMaskPattern = {
    PATTERN000 : 0,
    PATTERN001 : 1,
    PATTERN010 : 2,
    PATTERN011 : 3,
    PATTERN100 : 4,
    PATTERN101 : 5,
    PATTERN110 : 6,
    PATTERN111 : 7
  };

  //---------------------------------------------------------------------
  // QRUtil
  //---------------------------------------------------------------------

  var QRUtil = function() {

    var PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

    var _this = {};

    var getBCHDigit = function(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };

    _this.getBCHTypeInfo = function(data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
      }
      return ( (data << 10) | d) ^ G15_MASK;
    };

    _this.getBCHTypeNumber = function(data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
      }
      return (data << 12) | d;
    };

    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };

    _this.getMaskFunction = function(maskPattern) {

      switch (maskPattern) {

      case QRMaskPattern.PATTERN000 :
        return function(i, j) { return (i + j) % 2 == 0; };
      case QRMaskPattern.PATTERN001 :
        return function(i, j) { return i % 2 == 0; };
      case QRMaskPattern.PATTERN010 :
        return function(i, j) { return j % 3 == 0; };
      case QRMaskPattern.PATTERN011 :
        return function(i, j) { return (i + j) % 3 == 0; };
      case QRMaskPattern.PATTERN100 :
        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
      case QRMaskPattern.PATTERN101 :
        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
      case QRMaskPattern.PATTERN110 :
        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
      case QRMaskPattern.PATTERN111 :
        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

      default :
        throw 'bad maskPattern:' + maskPattern;
      }
    };

    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      var a = qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
      }
      return a;
    };

    _this.getLengthInBits = function(mode, type) {

      if (1 <= type && type < 10) {

        // 1 - 9

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 10;
        case QRMode.MODE_ALPHA_NUM : return 9;
        case QRMode.MODE_8BIT_BYTE : return 8;
        case QRMode.MODE_KANJI     : return 8;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 27) {

        // 10 - 26

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 12;
        case QRMode.MODE_ALPHA_NUM : return 11;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 10;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 41) {

        // 27 - 40

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 14;
        case QRMode.MODE_ALPHA_NUM : return 13;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 12;
        default :
          throw 'mode:' + mode;
        }

      } else {
        throw 'type:' + type;
      }
    };

    _this.getLostPoint = function(qrcode) {

      var moduleCount = qrcode.getModuleCount();

      var lostPoint = 0;

      // LEVEL1

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {

          var sameCount = 0;
          var dark = qrcode.isDark(row, col);

          for (var r = -1; r <= 1; r += 1) {

            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }

            for (var c = -1; c <= 1; c += 1) {

              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }

              if (r == 0 && c == 0) {
                continue;
              }

              if (dark == qrcode.isDark(row + r, col + c) ) {
                sameCount += 1;
              }
            }
          }

          if (sameCount > 5) {
            lostPoint += (3 + sameCount - 5);
          }
        }
      };

      // LEVEL2

      for (var row = 0; row < moduleCount - 1; row += 1) {
        for (var col = 0; col < moduleCount - 1; col += 1) {
          var count = 0;
          if (qrcode.isDark(row, col) ) count += 1;
          if (qrcode.isDark(row + 1, col) ) count += 1;
          if (qrcode.isDark(row, col + 1) ) count += 1;
          if (qrcode.isDark(row + 1, col + 1) ) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }

      // LEVEL3

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row, col + 1)
              &&  qrcode.isDark(row, col + 2)
              &&  qrcode.isDark(row, col + 3)
              &&  qrcode.isDark(row, col + 4)
              && !qrcode.isDark(row, col + 5)
              &&  qrcode.isDark(row, col + 6) ) {
            lostPoint += 40;
          }
        }
      }

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row + 1, col)
              &&  qrcode.isDark(row + 2, col)
              &&  qrcode.isDark(row + 3, col)
              &&  qrcode.isDark(row + 4, col)
              && !qrcode.isDark(row + 5, col)
              &&  qrcode.isDark(row + 6, col) ) {
            lostPoint += 40;
          }
        }
      }

      // LEVEL4

      var darkCount = 0;

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount; row += 1) {
          if (qrcode.isDark(row, col) ) {
            darkCount += 1;
          }
        }
      }

      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;

      return lostPoint;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // QRMath
  //---------------------------------------------------------------------

  var QRMath = function() {

    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);

    // initialize tables
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4]
        ^ EXP_TABLE[i - 5]
        ^ EXP_TABLE[i - 6]
        ^ EXP_TABLE[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i] ] = i;
    }

    var _this = {};

    _this.glog = function(n) {

      if (n < 1) {
        throw 'glog(' + n + ')';
      }

      return LOG_TABLE[n];
    };

    _this.gexp = function(n) {

      while (n < 0) {
        n += 255;
      }

      while (n >= 256) {
        n -= 255;
      }

      return EXP_TABLE[n];
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrPolynomial
  //---------------------------------------------------------------------

  function qrPolynomial(num, shift) {

    if (typeof num.length == 'undefined') {
      throw num.length + '/' + shift;
    }

    var _num = function() {
      var offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      var _num = new Array(num.length - offset + shift);
      for (var i = 0; i < num.length - offset; i += 1) {
        _num[i] = num[i + offset];
      }
      return _num;
    }();

    var _this = {};

    _this.getAt = function(index) {
      return _num[index];
    };

    _this.getLength = function() {
      return _num.length;
    };

    _this.multiply = function(e) {

      var num = new Array(_this.getLength() + e.getLength() - 1);

      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
        }
      }

      return qrPolynomial(num, 0);
    };

    _this.mod = function(e) {

      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }

      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

      var num = new Array(_this.getLength() );
      for (var i = 0; i < _this.getLength(); i += 1) {
        num[i] = _this.getAt(i);
      }

      for (var i = 0; i < e.getLength(); i += 1) {
        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
      }

      // recursive call
      return qrPolynomial(num, 0).mod(e);
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // QRRSBlock
  //---------------------------------------------------------------------

  var QRRSBlock = function() {

    var RS_BLOCK_TABLE = [

      // L
      // M
      // Q
      // H

      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],

      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],

      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],

      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],

      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],

      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],

      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],

      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],

      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],

      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],

      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],

      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],

      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],

      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],

      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],

      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],

      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],

      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],

      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],

      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],

      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],

      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],

      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],

      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],

      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],

      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],

      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],

      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],

      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],

      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],

      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],

      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],

      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],

      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],

      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],

      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],

      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],

      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],

      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],

      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];

    var qrRSBlock = function(totalCount, dataCount) {
      var _this = {};
      _this.totalCount = totalCount;
      _this.dataCount = dataCount;
      return _this;
    };

    var _this = {};

    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

      switch(errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default :
        return undefined;
      }
    };

    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

      if (typeof rsBlock == 'undefined') {
        throw 'bad rs block @ typeNumber:' + typeNumber +
            '/errorCorrectionLevel:' + errorCorrectionLevel;
      }

      var length = rsBlock.length / 3;

      var list = [];

      for (var i = 0; i < length; i += 1) {

        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];

        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount) );
        }
      }

      return list;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrBitBuffer
  //---------------------------------------------------------------------

  var qrBitBuffer = function() {

    var _buffer = [];
    var _length = 0;

    var _this = {};

    _this.getBuffer = function() {
      return _buffer;
    };

    _this.getAt = function(index) {
      var bufIndex = Math.floor(index / 8);
      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
    };

    _this.put = function(num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
      }
    };

    _this.getLengthInBits = function() {
      return _length;
    };

    _this.putBit = function(bit) {

      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }

      if (bit) {
        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
      }

      _length += 1;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrNumber
  //---------------------------------------------------------------------

  var qrNumber = function(data) {

    var _mode = QRMode.MODE_NUMBER;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var data = _data;

      var i = 0;

      while (i + 2 < data.length) {
        buffer.put(strToNum(data.substring(i, i + 3) ), 10);
        i += 3;
      }

      if (i < data.length) {
        if (data.length - i == 1) {
          buffer.put(strToNum(data.substring(i, i + 1) ), 4);
        } else if (data.length - i == 2) {
          buffer.put(strToNum(data.substring(i, i + 2) ), 7);
        }
      }
    };

    var strToNum = function(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i) );
      }
      return num;
    };

    var chatToNum = function(c) {
      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      }
      throw 'illegal char :' + c;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrAlphaNum
  //---------------------------------------------------------------------

  var qrAlphaNum = function(data) {

    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var s = _data;

      var i = 0;

      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i) ) * 45 +
          getCode(s.charAt(i + 1) ), 11);
        i += 2;
      }

      if (i < s.length) {
        buffer.put(getCode(s.charAt(i) ), 6);
      }
    };

    var getCode = function(c) {

      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      } else if ('A' <= c && c <= 'Z') {
        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
      } else {
        switch (c) {
        case ' ' : return 36;
        case '$' : return 37;
        case '%' : return 38;
        case '*' : return 39;
        case '+' : return 40;
        case '-' : return 41;
        case '.' : return 42;
        case '/' : return 43;
        case ':' : return 44;
        default :
          throw 'illegal char :' + c;
        }
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qr8BitByte
  //---------------------------------------------------------------------

  var qr8BitByte = function(data) {

    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode.stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _bytes.length;
    };

    _this.write = function(buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrKanji
  //---------------------------------------------------------------------

  var qrKanji = function(data) {

    var _mode = QRMode.MODE_KANJI;
    var _data = data;

    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];
    if (!stringToBytes) {
      throw 'sjis not supported.';
    }
    !function(c, code) {
      // self test for sjis support.
      var test = stringToBytes(c);
      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
        throw 'sjis not supported.';
      }
    }('\u53cb', 0x9746);

    var _bytes = stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };

    _this.write = function(buffer) {

      var data = _bytes;

      var i = 0;

      while (i + 1 < data.length) {

        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

        if (0x8140 <= c && c <= 0x9FFC) {
          c -= 0x8140;
        } else if (0xE040 <= c && c <= 0xEBBF) {
          c -= 0xC140;
        } else {
          throw 'illegal char at ' + (i + 1) + '/' + c;
        }

        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

        buffer.put(c, 13);

        i += 2;
      }

      if (i < data.length) {
        throw 'illegal char at ' + (i + 1);
      }
    };

    return _this;
  };

  //=====================================================================
  // GIF Support etc.
  //

  //---------------------------------------------------------------------
  // byteArrayOutputStream
  //---------------------------------------------------------------------

  var byteArrayOutputStream = function() {

    var _bytes = [];

    var _this = {};

    _this.writeByte = function(b) {
      _bytes.push(b & 0xff);
    };

    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };

    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };

    _this.writeString = function(s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i) );
      }
    };

    _this.toByteArray = function() {
      return _bytes;
    };

    _this.toString = function() {
      var s = '';
      s += '[';
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ',';
        }
        s += _bytes[i];
      }
      s += ']';
      return s;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64EncodeOutputStream
  //---------------------------------------------------------------------

  var base64EncodeOutputStream = function() {

    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = '';

    var _this = {};

    var writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 0x3f) );
    };

    var encode = function(n) {
      if (n < 0) {
        // error.
      } else if (n < 26) {
        return 0x41 + n;
      } else if (n < 52) {
        return 0x61 + (n - 26);
      } else if (n < 62) {
        return 0x30 + (n - 52);
      } else if (n == 62) {
        return 0x2b;
      } else if (n == 63) {
        return 0x2f;
      }
      throw 'n:' + n;
    };

    _this.writeByte = function(n) {

      _buffer = (_buffer << 8) | (n & 0xff);
      _buflen += 8;
      _length += 1;

      while (_buflen >= 6) {
        writeEncoded(_buffer >>> (_buflen - 6) );
        _buflen -= 6;
      }
    };

    _this.flush = function() {

      if (_buflen > 0) {
        writeEncoded(_buffer << (6 - _buflen) );
        _buffer = 0;
        _buflen = 0;
      }

      if (_length % 3 != 0) {
        // padding
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += '=';
        }
      }
    };

    _this.toString = function() {
      return _base64;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64DecodeInputStream
  //---------------------------------------------------------------------

  var base64DecodeInputStream = function(str) {

    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;

    var _this = {};

    _this.read = function() {

      while (_buflen < 8) {

        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw 'unexpected end of file./' + _buflen;
        }

        var c = _str.charAt(_pos);
        _pos += 1;

        if (c == '=') {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\s$/) ) {
          // ignore if whitespace.
          continue;
        }

        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
        _buflen += 6;
      }

      var n = (_buffer >>> (_buflen - 8) ) & 0xff;
      _buflen -= 8;
      return n;
    };

    var decode = function(c) {
      if (0x41 <= c && c <= 0x5a) {
        return c - 0x41;
      } else if (0x61 <= c && c <= 0x7a) {
        return c - 0x61 + 26;
      } else if (0x30 <= c && c <= 0x39) {
        return c - 0x30 + 52;
      } else if (c == 0x2b) {
        return 62;
      } else if (c == 0x2f) {
        return 63;
      } else {
        throw 'c:' + c;
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // gifImage (B/W)
  //---------------------------------------------------------------------

  var gifImage = function(width, height) {

    var _width = width;
    var _height = height;
    var _data = new Array(width * height);

    var _this = {};

    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };

    _this.write = function(out) {

      //---------------------------------
      // GIF Signature

      out.writeString('GIF87a');

      //---------------------------------
      // Screen Descriptor

      out.writeShort(_width);
      out.writeShort(_height);

      out.writeByte(0x80); // 2bit
      out.writeByte(0);
      out.writeByte(0);

      //---------------------------------
      // Global Color Map

      // black
      out.writeByte(0x00);
      out.writeByte(0x00);
      out.writeByte(0x00);

      // white
      out.writeByte(0xff);
      out.writeByte(0xff);
      out.writeByte(0xff);

      //---------------------------------
      // Image Descriptor

      out.writeString(',');
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);

      //---------------------------------
      // Local Color Map

      //---------------------------------
      // Raster Data

      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);

      out.writeByte(lzwMinCodeSize);

      var offset = 0;

      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }

      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0x00);

      //---------------------------------
      // GIF Terminator
      out.writeString(';');
    };

    var bitOutputStream = function(out) {

      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;

      var _this = {};

      _this.write = function(data, length) {

        if ( (data >>> length) != 0) {
          throw 'length over';
        }

        while (_bitLength + length >= 8) {
          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
          length -= (8 - _bitLength);
          data >>>= (8 - _bitLength);
          _bitBuffer = 0;
          _bitLength = 0;
        }

        _bitBuffer = (data << _bitLength) | _bitBuffer;
        _bitLength = _bitLength + length;
      };

      _this.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };

      return _this;
    };

    var getLZWRaster = function(lzwMinCodeSize) {

      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;

      // Setup LZWTable
      var table = lzwTable();

      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i) );
      }
      table.add(String.fromCharCode(clearCode) );
      table.add(String.fromCharCode(endCode) );

      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);

      // clear code
      bitOut.write(clearCode, bitLength);

      var dataIndex = 0;

      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      while (dataIndex < _data.length) {

        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;

        if (table.contains(s + c) ) {

          s = s + c;

        } else {

          bitOut.write(table.indexOf(s), bitLength);

          if (table.size() < 0xfff) {

            if (table.size() == (1 << bitLength) ) {
              bitLength += 1;
            }

            table.add(s + c);
          }

          s = c;
        }
      }

      bitOut.write(table.indexOf(s), bitLength);

      // end code
      bitOut.write(endCode, bitLength);

      bitOut.flush();

      return byteOut.toByteArray();
    };

    var lzwTable = function() {

      var _map = {};
      var _size = 0;

      var _this = {};

      _this.add = function(key) {
        if (_this.contains(key) ) {
          throw 'dup key:' + key;
        }
        _map[key] = _size;
        _size += 1;
      };

      _this.size = function() {
        return _size;
      };

      _this.indexOf = function(key) {
        return _map[key];
      };

      _this.contains = function(key) {
        return typeof _map[key] != 'undefined';
      };

      return _this;
    };

    return _this;
  };

  var createDataURL = function(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y) );
      }
    }

    var b = byteArrayOutputStream();
    gif.write(b);

    var base64 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();

    return 'data:image/gif;base64,' + base64;
  };

  //---------------------------------------------------------------------
  // returns qrcode function.

  return qrcode;
}();

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();

(function (factory) {
  if (typeof define === 'function' && define.amd) {
      define([], factory);
  } else if (typeof exports === 'object') {
      module.exports = factory();
  }
}(function () {
    return qrcode;
}));


/* ───────── 주보 그리기 ─────────
   주일예배: 겉지(표지 + 예배 순서·소식)와 속지(말씀 노트 + 목장 나눔)
   헌신·절기예배: 한 면(왼쪽 예배 순서, 오른쪽 표지·소식), 속지 없음
   종이 한 장 = A4 가로 1123 × 794px (297 × 210mm). 한 면 = 561px.
   글꼴: 겉지 IBM Plex Sans KR · 속지는 굵은 글씨만 IBM Plex Sans KR, 내용은 고운바탕 */
const MM = 3.7795275591;
const p = mm => (mm * MM).toFixed(1) + 'px';
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const INK = '#595959', SUB = '#787878', NOTE = '#5a5a5a', ROSE = '#8c6f66', RULE = '#b9aca6', B1 = '#a99995', B2 = '#d1b4a4';
const SMALL = '#404040', BAND = '#646464';   // 작은 글씨(소식)와 머리말 글씨는 인쇄했을 때 또렷하게 한 단계 진하게
const FAM_OUT = "'IBM Plex Sans KR','JuboSym','Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif";
const FAM_IN = "'Gowun Batang','JuboSym','AppleMyungjo','Batang',serif";
let FAM = FAM_OUT;                 // 지금 그리는 면의 글꼴
const W = 600;                     // 겉지 본문 굵기
const f = (w, size, lh) => `font:${w} ${size}px/${lh} ${FAM}`;
const DOTS = 'height:0;border-top:2px dotted #2b2b2b';   // 순서와 이름 사이 점선 (테두리라서 항상 인쇄됨)

function fmtDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  return m ? `${m[1]}.${m[2]}.${m[3]}` : (iso || '');
}
/* 글자를 한 줄 너비에 고르게 펼치기 (머리말의 넓은 자간) */
function spread(text) {
  return [...String(text || '')].map(ch => ch === ' ' ? '<span style="width:0.9em"></span>' : `<span>${esc(ch)}</span>`).join('');
}
const units = text => [...String(text || '')].reduce((a, ch) => a + (ch === ' ' ? 0.9 : (/[ᄀ-￿]/.test(ch) ? 1.02 : 0.62)), 0);
/* 펼친 글줄의 글자 크기와 너비: 길면 글자를 줄이고, 짧으면 자간이 너무 벌어지지 않게 너비를 줄여 가운데에 둠 */
function spreadBox(text, widthPx, maxFont, maxGapEm) {
  const n = [...String(text || '')].length, u = units(text);
  const fs = Math.min(maxFont, u ? widthPx / u : maxFont);
  const w = maxGapEm == null ? widthPx : Math.min(widthPx, u * fs + Math.max(0, n - 1) * maxGapEm * fs);
  return { fs: fs.toFixed(2), w };
}
/* 머리말: 가는 줄 위에 교회 표어(작게 펼침), 줄 아래에 청년부 표어. 예배 순서가 시작할 높이(mm)를 함께 돌려줌 */
function orderHead(S) {
  const a = (S.motto || '').trim(), b = (S.motto2 || '').trim(), Wd = 130 * MM;
  let h = '';
  if (a) {
    const mb = spreadBox(a, Wd, 9.6, 0.62);
    h += `<div style="position:absolute;top:${p(12.3)};left:${(10.5 * MM + (Wd - mb.w) / 2).toFixed(1)}px;width:${mb.w.toFixed(1)}px;display:flex;justify-content:space-between;font:300 ${mb.fs}px/1 ${FAM};color:${BAND};white-space:nowrap">${spread(a)}</div>`;
  }
  h += `<div style="position:absolute;left:${p(9.5)};width:${p(132)};top:${p(15.3)};border-top:1.6px solid #8a8a8a"></div>`;
  if (b) {
    const fs = Math.min(14, (126 * MM) / Math.max(units(b) * 1.06, 1)).toFixed(1);
    h += `<div style="position:absolute;left:${p(9.5)};width:${p(132)};top:${p(17.3)};text-align:center;font:600 ${fs}px/1.3 ${FAM};letter-spacing:.05em;color:${ROSE};white-space:nowrap"><span data-e="f-motto2">${esc(b)}</span></div>`;
  }
  return { html: h, start: b ? 26 : 21.5 };
}

/* ── 헌금계좌 QR ── */
function accountText(addr) {
  const line = String(addr || '').split('\n').find(l => /계좌/.test(l));
  if (!line) return '';
  const t = line.replace(/^.*?계좌\s*[:：]?\s*/, '').split('/')[0].trim();
  return /\d{3,}/.test(t) ? t : '';
}
const qrCache = {};
function qrSvg(text, size) {
  if (!text || typeof qrcode !== 'function') return '';
  if (!qrCache[text]) {
    try {
      const prev = qrcode.stringToBytes;
      qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
      const q = qrcode(0, 'M'); q.addData(text, 'Byte'); q.make();
      qrcode.stringToBytes = prev;
      const n = q.getModuleCount(), pad = 2; let d = '';
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + pad} ${r + pad}h1v1h-1z`;
      qrCache[text] = { d, n: n + pad * 2 };
    } catch (e) { return ''; }
  }
  const q = qrCache[text];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${q.n} ${q.n}" width="${size}" height="${size}" role="img" aria-label="헌금계좌 QR" shape-rendering="crispEdges" style="display:block"><rect width="${q.n}" height="${q.n}" fill="#ffffff"></rect><path d="${q.d}" fill="#2b2b2b"></path></svg>`;
}
/* 주소·연락처·헌금계좌 세 줄은 면 가운데에, 계좌 QR은 그 아래 가운데에 */
function addrBlock(S, cx, top, fs, lh, qrPx) {
  const qr = S.qrOn ? qrSvg(accountText(S.addr), qrPx) : '';
  return `<div style="position:absolute;left:${p(cx - 66)};width:${p(132)};top:${p(top)};display:flex;flex-direction:column;align-items:center;gap:${p(2.4)}">
<div data-e="f-addr" style="text-align:center;${f(W, fs, lh + 'px')};color:${INK};white-space:pre">${esc(S.addr)}</div>
${qr ? `<div style="display:flex;flex-direction:column;align-items:center;gap:3px">${qr}<span style="${f(W, 8.5, 1)};color:${SUB};white-space:nowrap">계좌번호 QR</span></div>` : ''}
</div>`;
}
/* 로고: 불꽃 그림 + 그 아래 이름 글자(그림이 아니라 글꼴로 써서 또렷함). cx = 가운데 자리(mm), h = 그림 높이(mm) */
function logoBlock(S, logo, cx, top, h, fs) {
  const w = h * 200 / 215, name = (S.logoText || '').trim();
  const bar = `<span style="flex:none;width:${(fs * 1.5).toFixed(0)}px;border-top:1px solid #b4b4b4"></span>`;
  return `<img alt="불꽃 로고" src="${logo}" style="position:absolute;left:${p(cx - w / 2)};top:${p(top)};width:${p(w)};height:${p(h)};object-fit:contain">
${name ? `<div style="position:absolute;left:${p(cx - 62)};width:${p(124)};top:${p(top + h + 1.2)};display:flex;align-items:center;justify-content:center;gap:${(fs * 0.6).toFixed(0)}px;font:700 ${fs}px/1.2 ${FAM_IN};letter-spacing:.12em;color:#6a6a6a;white-space:nowrap">${bar}<span>${esc(name)}</span>${bar}</div>` : ''}`;
}
const dateTag = (S, right, top) => `<div style="position:absolute;right:${p(right)};top:${p(top)};${f(W, 19, 1)};font-style:italic;color:${SUB};white-space:nowrap">${esc(fmtDate(S.date))}</div>`;

/* ── 겉지 · 표지 면 ── */
function coverPanel(S, x, logo) {
  FAM = FAM_OUT;
  const hasQr = S.qrOn && accountText(S.addr);
  return `<div style="position:absolute;left:${x}px;top:0;width:561px;height:794px">
${dateTag(S, 13.2, 11.6)}
<div style="position:absolute;left:${p(8.2)};top:${p(20.3)};width:${p(129.6)};height:${p(180.2)};box-sizing:border-box;border:1px solid ${SUB};border-radius:${p(8.5)}"></div>
${logoBlock(S, logo, 73, 46, 60, 19)}
<div style="position:absolute;left:${p(12)};width:${p(122)};top:${p(hasQr ? 139 : 150)};text-align:center;${f(W, 21, 1.3)};color:${INK}"><span data-e="f-place">${esc(S.place)}</span></div>
${addrBlock(S, 73, hasQr ? 150 : 163, 16, 24, 64)}
</div>`;
}

/* ── 소식 칸 (주일예배·특별예배 공통) ── */
function newsLines(text) {
  const lines = String(text || '').replace(/\t/g, '    ').replace(/\r/g, '').split('\n');
  while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
  return lines.map(line => {
    if (!line.trim()) return '<div style="height:1.29em"></div>';
    const lead = /^\s*/.exec(line)[0];
    const rest = line.slice(lead.length);
    const mk = /^(\d{1,2}[.)]|\(\d{1,2}\)|[-*·•※▶▷■□●○◆◇▲△♡♥✓]|[가-힣]\.)\s+/.exec(rest);
    const hang = lead + (mk ? mk[0] : '');
    const body = mk ? rest.slice(mk[0].length) : rest;
    return `<div style="display:flex"><span style="flex:none;white-space:pre">${esc(hang)}</span><span style="flex:1;min-width:0;white-space:pre-wrap;word-break:keep-all;overflow-wrap:anywhere">${esc(body)}</span></div>`;
  }).join('');
}
function people(text) {
  return String(text || '').split(/\n/).map(s => s.trim()).filter(Boolean).map(s => '♥' + s.replace(/^[♥♡]\s*/, ''));
}
/* 12-14 목사님: 생일자는 그 달 생일자 전부. 제목은 "12월 생일자", 많으면 세 칸으로 나눠 소식 칸을 덜 차지하게
   1-2 목사님: 2027-01-03 주보부터는 그 주(주일–토요일) 생일자만 → 제목은 "이번 주 생일자". 그 전 주보는 예전 제목 그대로 */
const BD_WEEK_FROM = '2027-01-03';
const bdayWeek = date => (date || '') >= BD_WEEK_FROM;
const bdayLabel = date => { if (bdayWeek(date)) return '이번 주 생일자'; const mon = +(/^\d{4}-(\d{2})/.exec(date || '') || [])[1]; return (mon ? mon + '월 ' : '') + '생일자'; };
const BDAY_MANY = 4;
function newsBox(S) {
  const bd = people(S.birthdays), nc = people(S.newcomers);
  const mon = +(/^\d{4}-(\d{2})/.exec(S.date || '') || [])[1], bdLabel = bdayLabel(S.date);
  const many = bd.length > BDAY_MANY;
  const list = (arr, cols) => `<div style="display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));column-gap:8px">${arr.map(s => `<span>${esc(s)}</span>`).join('')}</div>`;
  const block = (label, arr, cols) => `<div data-e="${label === '새신자' ? 'f-newcomers' : 'f-birthdays'}" style="min-width:0"><div>${label}</div>${list(arr, cols)}</div>`;
  let foot = '';
  if (nc.length && bd.length) foot = many
    ? `${block('새신자', nc, 3)}<div style="margin-top:4px">${block(bdLabel, bd, 3)}</div>`
    : `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:8px">${block('새신자', nc, 1)}${block(bdLabel, bd, 1)}</div>`;
  else if (bd.length) foot = block(bdLabel, bd, many ? 3 : 2);
  else if (nc.length) foot = block('새신자', nc, 2);
  return `<div style="position:absolute;left:${p(9)};top:${p(105)};width:${p(130)};height:${p(96.5)};box-sizing:border-box;border:2.3px solid ${B1};border-radius:${p(9)};padding:3.3px;color:${INK}">
<div style="width:100%;height:100%;box-sizing:border-box;border:2.3px solid ${B2};border-radius:${p(7.7)};padding:${p(3.4)} ${p(7.2)} ${p(8)} ${p(7)};display:flex;flex-direction:column">
<div style="flex:none;text-align:center;${f(W, 17, 1.3)}">청년부 소식</div>
<div data-fit="news" style="flex:1 1 0;min-height:0;overflow:hidden;margin-top:${p(1.4)};display:flex;flex-direction:column;${f(W, 12.3, 1.29)};color:${SMALL}"><div data-e="f-news" style="margin:auto 0">${newsLines(S.news) || '&nbsp;'}</div></div>
${foot ? `<div data-fit="newsfoot" style="flex:none;margin-top:6px;${f(W, 12.3, 1.42)};color:${SMALL}">${foot}</div>` : ''}
</div></div>`;
}

/* ── 겉지 · 예배 순서와 소식 면 (주일예배) ── */
const READ_ROW = /성경\s*봉독/;
function orderPanel(S, x) {
  FAM = FAM_OUT;
  const head = orderHead(S);
  const rows = (S.order || []).map((r, i) => ({ r, i })).filter(x => (x.r.l || x.r.m || x.r.r));   // i = 편집 칸의 줄 번호(미리보기에서 눌러 고칠 때 씀)
  const si = rows.findIndex(x => /말씀|설교/.test(x.r.l || ''));
  const readRow = rows.some(x => READ_ROW.test(x.r.l || '') && !(x.r.m || '').trim());   // 12-14 목사님: 본문은 '성경봉독' 줄 가운데에. 그 줄이 있으면 설교 제목 아래에는 다시 적지 않음
  const lines = [];
  if (S.leaderOn && S.leader) lines.push({ t: 'leader' });
  const pushSermon = () => { if (S.title) lines.push({ t: 'title' }); if (S.passage && !readRow) lines.push({ t: 'pass' }); };
  rows.forEach((x, i) => { lines.push({ t: 'row', r: x.r, i: x.i }); if (i === si) pushSermon(); });
  if (si < 0) pushSermon();
  const area = (104.2 - head.start) * MM, n = Math.max(lines.length, 1);
  const rh = Math.max(17, Math.min(27, area / n));
  const fs = Math.min(16, rh * 0.63);
  const dots = `<span style="flex:1 1 0;min-width:8px;margin:0 ${p(3.6)} 0 ${p(4)};${DOTS}"></span>`;
  const body = lines.map(L => {
    if (L.t === 'leader') return `<div style="height:${rh.toFixed(1)}px;display:flex;align-items:center;justify-content:flex-end;white-space:nowrap">인도 : ${esc(S.leader)}</div>`;
    if (L.t === 'title') return `<div style="min-height:${rh.toFixed(1)}px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:${(fs * 1.12).toFixed(1)}px;color:${ROSE};word-break:keep-all"><span data-e="f-title">${esc(S.title)}</span></div>`;   // 설교 제목: 한 단계 크게, 말머리 색으로
    if (L.t === 'pass') return `<div style="min-height:${rh.toFixed(1)}px;display:flex;align-items:center;justify-content:center;text-align:center"><span data-e="f-passage">${esc(S.passage)}</span></div>`;
    const r = L.r, k = L.i, mid = r.m ? [r.m, 'o-m-' + k] : READ_ROW.test(r.l || '') && S.passage ? [S.passage, 'f-passage'] : null;
    return `<div data-row="${k}" style="height:${rh.toFixed(1)}px;display:flex;align-items:center"><span data-e="o-l-${k}" style="flex:0 0 auto;min-width:${p(34)};white-space:nowrap">${esc(r.l)}</span>${mid ? `${dots}<span data-e="${mid[1]}" style="flex:0 0 auto;white-space:nowrap">${esc(mid[0])}</span>${dots}` : dots.replace('<span ', `<span data-e="o-m-${k}" `)}<span data-e="o-r-${k}" style="flex:0 0 auto;min-width:${p(35.4)};text-align:right;white-space:nowrap">${esc(r.r) || '&nbsp;'}</span></div>`;
  }).join('');
  return `<div style="position:absolute;left:${x}px;top:0;width:561px;height:794px;color:${INK}">
${head.html}
<div style="position:absolute;left:${p(17.5)};width:${p(114)};top:${p(head.start)};${f(W, fs.toFixed(1), 1.25)}">${body}</div>
${newsBox(S)}
</div>`;
}
function outerSheet(S, logo) {
  // 12-14 목사님: 반으로 접으면 오른쪽 면이 앞장이므로 표지(로고)는 오른쪽이 기본. 예전의 swap 값은 보지 않음
  return S.coverLeft ? coverPanel(S, 0, logo) + orderPanel(S, 562) : orderPanel(S, 0) + coverPanel(S, 562, logo);
}

/* ── 헌신·절기예배 순서지: 표지와 소식 한 면, 예배 순서 한 면 (A5 두 면).
   12-14 목사님: A4 앞면에 표지 둘, 뒷면에 순서 둘을 나란히 찍어 양면 인쇄한 뒤 가운데를 자르면 순서지 두 장 ── */
const TINTS = { apricot: '#f4e3d6', sky: '#deebf3', green: '#e2edd8', autumn: '#f6e3bd', gray: '#e9e6e2' };
function specialPanels(S, logo) {
  FAM = FAM_OUT;
  const sp = S.sp || {}, rows = (sp.order || []).map((r, i) => Object.assign({ _i: i }, r)).filter(r => (r.l || r.m || r.r));
  const mid = r => r.m || '';
  const two = r => /^(.*?\S)\s*(\([^()]*\))\s*$/.exec(r.r || '');
  const leader = sp.leader ? 1 : 0;
  const TWO = 1.55;                                                  // 직분이 둘째 줄에 붙는 줄의 높이 (한 줄의 1.55배)
  const weight = rows.reduce((a, r) => a + (two(r) ? TWO : 1), 0) + leader * 0.8;
  const cardH = 150.5 * MM, inner = cardH - 30;
  const unit = Math.min(40, inner / Math.max(weight, 1));           // 한 줄 높이: 줄이 많으면 좁아지고 글자도 따라 줄어듦
  const fs = Math.max(8, Math.min(15, unit * 0.58)), small = Math.max(7.5, fs * 0.84);
  const dash = `<span style="flex:1 1 0;min-width:10px;${DOTS}"></span>`;
  const body = rows.map(r => {
    const t = two(r), m = mid(r);
    return `<div data-row="${r._i}" style="min-height:${(unit * (t ? TWO : 1)).toFixed(1)}px;display:grid;grid-template-columns:${p(27)} minmax(0,1fr) ${p(33)};column-gap:${p(3)};align-items:center">
<span data-e="o-l-${r._i}" style="text-align:center;white-space:nowrap">${esc(r.l)}</span>
<span data-e="o-m-${r._i}" style="display:flex;align-items:center;gap:${p(2.4)};min-width:0">${dash}${m ? `<span style="flex:0 1 auto;min-width:0;text-align:center;word-break:keep-all">${esc(m)}</span>${dash}` : ''}</span>
<span data-e="o-r-${r._i}" style="text-align:center;line-height:1.25">${t ? `${esc(t[1])}<br><span style="font-size:${small.toFixed(1)}px">${esc(t[2])}</span>` : esc(r.r)}</span>
</div>`;
  }).join('');
  // 바탕은 종이 끝에서 6mm 들인 둥근 판 (보통 프린터는 종이 끝 4~5mm를 못 찍어 흰 띠가 생기므로)
  const BX = 6, BW = 136.5, BH = 198, box = `position:absolute;left:${p(BX)};top:${p(BX)};width:${p(BW)};height:${p(BH)}`;
  const bg = sp.bgImage
    ? `<img alt="" src="${sp.bgImage}" style="${box};object-fit:cover;border-radius:${p(8)}">`
    : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BW} ${BH}" aria-hidden="true" style="${box};display:block"><rect width="${BW}" height="${BH}" rx="8" fill="${TINTS[sp.bg] || TINTS.apricot}"></rect></svg>`;
  const tb = spreadBox(sp.title || '', 470, 46, 0.02);
  const left = `<div style="position:absolute;left:@X@px;top:0;width:561px;height:794px;color:${INK}">
${bg}
<h1 style="position:absolute;left:0;width:561px;top:${p(18)};margin:0;text-align:center;${f(W, (+tb.fs).toFixed(1), 1.2)};color:#3a3a3a;white-space:nowrap"><span data-e="f-spTitle">${esc(sp.title) || '&nbsp;'}</span></h1>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 126.5 150.5" aria-hidden="true" style="position:absolute;left:${p(10.9)};top:${p(48.2)};width:${p(126.5)};height:${p(150.5)};display:block"><rect width="126.5" height="150.5" rx="9" fill="#ffffff"></rect></svg>
<div data-fit="sporder" data-unit="${unit.toFixed(1)}" style="position:absolute;left:${p(10.9)};top:${p(48.2)};width:${p(126.5)};height:${p(150.5)};box-sizing:border-box;overflow:hidden;border-radius:${p(9)};padding:12px ${p(4)} 12px;${f(W, fs.toFixed(1), 1.3)}">
${leader ? `<div style="height:${(unit * 0.8).toFixed(1)}px;display:flex;align-items:center;justify-content:flex-end;padding-right:${p(3.5)};white-space:nowrap">${esc(sp.leaderLabel || '사회')} : ${esc(sp.leader)}</div>` : ''}
${body}
</div>
</div>`;
  const hasQr = S.qrOn && accountText(S.addr);
  const right = `<div style="position:absolute;left:@X@px;top:0;width:561px;height:794px;color:${INK}">
${dateTag(S, 9.6, 8.6)}
${logoBlock(S, logo, 74, 7.5, 35, 14)}
<div style="position:absolute;left:${p(12)};width:${p(124)};top:${p(hasQr ? 51.5 : 58)};text-align:center;${f(W, 17, 1.3)}"><span data-e="f-place">${esc(S.place)}</span></div>
${addrBlock(S, 74, hasQr ? 59.5 : 70, 14.4, 21.5, 57)}
${newsBox(S)}
</div>`;
  const twice = h => h.replace('@X@', '0') + h.replace('@X@', '562');
  return { cover: twice(right), order: twice(left) };
}

/* ── 세대통합예배 (1-2 목사님): 카톡 공지용 한 장. 표지(로고 · 예배 안내 · 주소 · 계좌)와 청년부 소식만, 세로 A5 한 면 ──
   예배 안내는 이 양식만의 칸(S.un.place, 기본 "주일 11시 중앙성서교회 본당")을 써서 다른 주일의 "주일 2시"를 건드리지 않음 */
const UNITY_PLACE = '주일 11시 중앙성서교회 본당';
const isOne = S => !!S && S.mode === 'unity';
const unityPlace = S => ((S.un || {}).place || '').trim() || UNITY_PLACE;
function onePanel(S, logo) {
  FAM = FAM_OUT;
  const hasQr = S.qrOn && accountText(S.addr);
  return `<div style="position:absolute;left:0;top:0;width:561px;height:794px;color:${INK}">
${dateTag(S, 9.6, 8.6)}
${logoBlock(S, logo, 74, 7.5, 35, 14)}
<div style="position:absolute;left:${p(12)};width:${p(124)};top:${p(hasQr ? 51.5 : 58)};text-align:center;${f(W, 17, 1.3)}"><span data-e="f-unPlace">${esc(unityPlace(S))}</span></div>
${addrBlock(S, 74, hasQr ? 59.5 : 70, 14.4, 21.5, 57)}
${newsBox(S)}
</div>`;
}
async function juboPdfOne(sheet) {
  const fontEmbedCSS = await juboFonts();
  if (!window.htmlToImage) await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html-to-image/1.11.11/html-to-image.min.js');
  if (!window.jspdf) await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
  const pdf = new window.jspdf.jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a5', compress: true });
  const url = await window.htmlToImage.toJpeg(sheet, { quality: 0.93, pixelRatio: 3, width: 561, height: 794, backgroundColor: '#ffffff', fontEmbedCSS, style: { transform: 'none', margin: '0', boxShadow: 'none' } });
  pdf.addImage(url, 'JPEG', 0, 0, 148, 210, undefined, 'FAST');
  return pdf.output('blob');
}

/* ── 속지 공통 조각 ──
   굵은 글씨(면 제목·순서 이름·말머리)는 겉지와 같은 IBM Plex Sans KR, 읽는 내용은 고운바탕 */
const HEAD = (size, lh) => `font:600 ${size}px/${lh} ${FAM_OUT}`;
const BODY = (w, size, lh) => `font:${w} ${size}px/${lh} ${FAM_IN}`;
/* 속지 머리말 글: 연도 + 로고 아래 이름 (예: 2027 중앙성서교회 청년부) */
const bandText = S => [(S.date || '').slice(0, 4), (S.logoText || '').trim() || '중앙성서교회 청년부'].filter(Boolean).join(' ');
function headBand(text) {
  const sb = spreadBox(text, 449, 10, 1.2);   // 글자 사이가 너무 벌어지지 않게 너비를 줄여 가운데에
  return `<div style="border-top:1.6px solid #8a8a8a"></div>
<div style="display:flex;justify-content:space-between;width:${sb.w.toFixed(1)}px;margin:6px auto 0;font:300 ${sb.fs}px/1 ${FAM_OUT};color:${BAND};white-space:nowrap">${spread(text)}</div>`;
}
const ruleLine = h => `<div style="height:${h}px;box-sizing:border-box;border-bottom:1px solid ${RULE}"></div>`;
const rules = (n, h) => Array.from({ length: Math.max(0, n) }, () => ruleLine(h)).join('');
const pageTitle = (title, side) => `<div style="display:flex;align-items:baseline;justify-content:space-between;margin-top:16px">
<h1 style="margin:0;${HEAD(23, 1.25)};color:${INK}">${title}</h1>
<div style="${HEAD(15, 1)};font-style:italic;color:${SUB};white-space:nowrap">${side}</div>
</div>`;

/* ── 속지 2판 (2026-12-16 목사님 지시서): 2027년부터는 모임 순서와 안내 글을 고정하고, 질문 네 개와 '함께 기도' 문장만 주마다 바꿈.
   S.frame 이 있으면 그 값(1 예전 틀, 2 새 틀), 없으면 날짜로 정함. 예전 주보는 예전 틀 그대로 그려짐 ── */
const FRAME2_FROM = '2026-12-27';   // 12-20 목사님: 속지를 묵상 나눔 + 기도 중심으로 바꾼 뒤 첫 주보부터
const frame2 = S => S && S.frame ? +S.frame === 2 : ((S && S.date) || '') >= FRAME2_FROM;
const HELP2 = {
  note: '설교의 주요 내용과 그 근거가 되는 말씀을 적어 보세요.',
  hold: '오늘 설교에서 마음에 남은 성경 한 구절을 적어 보세요. 목장에서 함께 나눕니다.',
  week: '지난주에 나눈 말씀이나 기도제목과 관련하여 나누고 싶은 일이 있나요?',
  open: '오늘 붙잡은 말씀 한 구절과 그 이유를 돌아가며 나눕니다.',
  read: '설교 본문을 함께 소리 내어 읽습니다.',
  check: '성경 본문에서 답을 찾아 함께 이야기합니다.',
  share: '말씀에 비추어 자신을 돌아보며 생각을 적고 서로의 이야기를 나눕니다.',
  pray: '오늘 나눈 말씀과 삶을 기억하며 서로를 위해 기도합니다.',
  prayShare: '서로의 기도제목을 나누고, 들은 기도제목을 붙들고 함께 기도합니다.',
  /* 12-20 목사님: 속지 맨 아래에는 통독 일정 대신 함께 드리는 기도 세 가지 */
  topics: ['나라와 민족을 위해', '세계 열방과 선교를 위해', '교회와 청년부를 위해']
};
/* 질문 끝의 근거 장절 "(9:7–10)" 이 한 줄에 홀로 떨어지지 않게: 괄호와 그 앞 낱말을 한 덩이로 묶음 */
function keepRef(html) {
  return String(html).replace(/(\S+)\s+(\([^()]*\d[^()]*\))\s*$/, '<span style="white-space:nowrap">$1 $2</span>');
}

/* ── 속지 왼쪽 · 말씀 노트 ── */
function notePanel(S, nLines) {
  FAM = FAM_IN;
  const yr = (S.date || '').slice(0, 4), gap = S.lineGap || 30, F2 = frame2(S);
  const preacher = ((S.order || []).find(r => /말씀|설교/.test(r.l || '')) || {}).r || '';
  const meta = (label, val) => `<div style="display:flex;align-items:baseline;gap:12px"><span style="flex:none;${HEAD(13.5, 1.55)};color:${ROSE}">${label}</span><span style="flex:1;min-width:0;border-bottom:1px solid ${RULE};${BODY(700, 14.5, 1.55)}">${val || '&nbsp;'}</span></div>`;
  return `<div style="position:absolute;left:0;top:0;width:561px;height:794px;box-sizing:border-box;padding:42px 46px 42px 42px;display:flex;flex-direction:column;color:${INK}">
${F2 ? '' : headBand(bandText(S))}
${pageTitle('말씀 노트', esc(fmtDate(S.date)))}
<div style="margin-top:12px;display:flex;flex-direction:column;gap:5px">
${meta('제목', `<span data-e="f-title">${esc(S.title) || '&nbsp;'}</span>`)}
${meta('본문', [S.passage, preacher].filter(Boolean).map(esc).join('<span style="color:' + B1 + '"> · </span>'))}
</div>
${F2 ? `<div style="flex:none;margin-top:13px;display:flex;align-items:baseline;gap:10px;flex-wrap:wrap"><span style="${HEAD(14.5, 1.3)};color:${INK}">설교의 흐름</span><span style="${BODY(400, 12.5, 1.3)};color:${NOTE}">${HELP2.note}</span></div>` : ''}
<div data-fit="notelines" style="flex:1 1 0;min-height:0;overflow:hidden;margin-top:${F2 ? 0 : 8}px">${rules(nLines, gap)}</div>
${F2 ? `<div style="flex:none;margin-top:20px;background:#f5efeb;border-left:4px solid ${ROSE};border-radius:0 12px 12px 0;padding:12px 20px 18px 18px">
<div style="${HEAD(15, 1.3)};color:${ROSE}">오늘 붙잡은 말씀</div>
<div style="margin-top:2px;${BODY(400, 12.5, 1.35)};color:${NOTE};word-break:keep-all">${HELP2.hold}</div>
${rules(2, 27)}
</div>` : `<div style="flex:none;margin-top:22px;border:2.3px solid ${B1};border-radius:26px;padding:3.3px">
<div style="border:2.3px solid ${B2};border-radius:21px;padding:11px 20px 17px">
<div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap"><span style="${HEAD(14.5, 1.3)};color:${INK}">오늘 붙잡은 말씀</span><span style="${BODY(400, 12.5, 1.3)};color:${NOTE};word-break:keep-all">예배 중에 한 구절만 적어 두세요. 목장 첫 나눔이 됩니다.</span></div>
${rules(2, 27)}
</div></div>`}
</div>`;
}

/* ── 속지 오른쪽 · 목장 나눔 ── */
const OLD_HELP_PRAY = '옆 사람의 나눔을 붙들고 한 문장씩 기도합니다.';
const HELP = {
  open: '노트에 적은 한 구절을 한 사람씩 읽습니다. 이유는 한 문장만.',
  check: '괄호 안의 구절을 찾아 읽고, 먼저 찾은 사람이 답합니다.',
  share: '먼저 한 줄씩 적은 뒤, 한 사람씩 짧게 나눕니다.',
  pray: '함께 나눈 삶과 각자의 기도제목을 붙들고 다같이 기도합니다.'
};
function sharePanel(S, cfg) {
  FAM = FAM_IN;
  const H = Object.assign({}, HELP, S.help || {});
  if (H.pray === OLD_HELP_PRAY) H.pray = HELP.pray;
  const yr = (S.date || '').slice(0, 4), k = cfg.scale || 1, F2 = frame2(S);
  const fs = v => (v * k).toFixed(1);
  let no = 0;
  const head = (title, first) => `<div style="display:flex;align-items:center;gap:8px;margin-top:${first ? 0 : Math.round(9 * k)}px">
<span style="flex:none;width:18px;height:18px;box-sizing:border-box;border:1.3px solid ${ROSE};border-radius:50%;display:flex;align-items:center;justify-content:center;font:600 11px/1 ${FAM_OUT};color:${ROSE}">${++no}</span>
<span style="flex:none;${HEAD(fs(15.5), 1.3)};color:${INK}">${title}</span>
</div>`;
  const help = t => t && t.trim() ? `<div style="margin:2px 0 0 26px;${BODY(400, fs(12.5), 1.35)};color:${NOTE};word-break:keep-all">${esc(t)}</div>` : '';
  const q = (label, text, n, id) => `<div style="display:flex;align-items:baseline;gap:9px;margin:${Math.round(5 * k)}px 0 0 26px">
<span style="flex:none;${HEAD(fs(13), 1.5)};color:${ROSE}">${label}</span><span style="flex:1;min-width:0;${BODY(700, fs(14.5), 1.5)};white-space:pre-wrap;word-break:keep-all;overflow-wrap:anywhere" data-e="${id}">${(F2 ? keepRef(esc(text)) : esc(text)) || '&nbsp;'}</span></div>
${n ? `<div style="margin:0 0 4px 26px">${rules(n, 24)}</div>` : ''}`;
  const parts = [];
  if (F2) {   // 2판(12-20 목사님이 줄임): ① 묵상 나눔(질문 둘) → ② 기도제목 나눔(적는 줄). 앞선 순서(지난 한 주 · 붙잡은 말씀 · 본문 읽기 · 본문 살펴보기)는 목장리더가 익혀 목장 형편에 맞게 진행하므로 주보에 싣지 않음
    parts.push(head('묵상 나눔', true) + help(HELP2.share) + q('질문 1', S.s1, cfg.s1, 'f-s1') + q('질문 2', S.s2, cfg.s2, 'f-s2'));
    if (S.prayOn) parts.push(head('기도제목 나눔', false) +
      `<div style="margin:2px 0 0 26px;${BODY(400, fs(12.5), 1.4)};color:${NOTE};white-space:pre-wrap;word-break:keep-all" data-e="f-prayLine">${esc((S.prayLine || '').trim() || HELP2.prayShare)}</div>` +
      (cfg.p ? `<div style="margin-left:26px">${rules(cfg.p, 26)}</div>` : ''));
  } else {
  if (S.openOn) parts.push(head('붙잡은 말씀 나누기', !parts.length) + help(H.open));
  parts.push(head('설교 요약', !parts.length) +
    `<div style="margin:${Math.round(6 * k)}px 0 0 26px;border:1.3px solid ${B2};border-radius:14px;padding:${Math.round(7 * k)}px 14px ${Math.round(7 * k)}px;${BODY(700, fs(14), 1.6)};white-space:pre-wrap;word-break:keep-all;overflow-wrap:anywhere" data-e="f-summary">${esc(S.summary) || '&nbsp;'}</div>`);
  parts.push(head('본문 확인', false) + help(H.check) + q('질문 1', S.q1, cfg.c, 'f-q1') + q('질문 2', S.q2, cfg.c, 'f-q2'));
  parts.push(head('묵상과 나눔', false) + help(H.share) + q('질문 3', S.s1, cfg.s1, 'f-s1') + q('질문 4', S.s2, cfg.s2, 'f-s2'));
  if (S.prayOn) parts.push(head('함께 기도', false) + help(H.pray) + (cfg.p ? `<div style="margin-left:26px">${rules(cfg.p, 24)}</div>` : ''));
  }
  return `<div style="position:absolute;left:562px;top:0;width:561px;height:794px;box-sizing:border-box;padding:42px 42px 42px 46px;display:flex;flex-direction:column;color:${INK}">
${F2 ? '' : headBand(bandText(S))}
${pageTitle('목장 나눔', esc(S.passage))}
<div data-fit="share" style="flex:1 1 0;min-height:0;overflow:hidden;margin-top:13px">${parts.join('\n')}</div>
${F2 ? `<div style="flex:none;margin-top:10px;border-top:1px solid ${RULE};padding-top:9px"><div style="display:flex;align-items:baseline;gap:10px"><span style="flex:none;${HEAD(14, 1.4)};color:${ROSE}">함께 드리는 기도</span><span style="${BODY(400, 12, 1.4)};color:${NOTE}">모임을 마치며 한마음으로 기도합니다.</span></div>
<div style="margin-top:5px;display:flex;gap:6px">${HELP2.topics.map((t, i) => `<div style="flex:1 1 0;min-width:0;border:1.2px solid ${B2};border-radius:11px;padding:7px 2px;text-align:center;${BODY(700, 12.5, 1.35)};white-space:nowrap;letter-spacing:-.02em;color:${INK}"><span style="color:${ROSE};${HEAD(11.5, 1.35)}">${i + 1}</span> ${t}</div>`).join('')}</div></div>` : S.reading ? `<div style="flex:none;margin-top:8px;border-top:1px solid ${RULE};padding-top:7px;display:flex;align-items:baseline;gap:10px;color:${NOTE}"><span style="flex:none;${HEAD(12, 1.45)};color:${ROSE}">이번 주 통독</span><span style="flex:1;min-width:0;${BODY(400, 12.5, 1.45)};white-space:pre-wrap;word-break:keep-all" data-e="f-reading">${esc(S.reading)}</span></div>` : ''}
</div>`;
}

/* ── 종이에 넣고, 넘치면 줄이고 남으면 줄을 더하기 ── */
function over(el) { return el && el.scrollHeight > el.clientHeight + 1; }
function drawOuter(sheet, S, logo) {
  if (isOne(S)) { sheet.dataset.one = '1'; sheet.style.width = '561px'; } else { delete sheet.dataset.one; sheet.style.width = ''; }
  sheet.innerHTML = isOne(S) ? onePanel(S, logo) : S.mode === 'special' ? specialPanels(S, logo).cover : outerSheet(S, logo);
  const all = q => [...sheet.querySelectorAll(q)], newsAll = all('[data-fit="news"]'), footAll = all('[data-fit="newsfoot"]'), news = newsAll[0];   // 순서지는 같은 면이 둘이라 둘 다 맞춤
  let size = 12.3, lh = 1.29, small = false, cut = false;
  const set = () => { newsAll.forEach(n => { n.style.fontSize = size + 'px'; n.style.lineHeight = lh; }); footAll.forEach(f => { f.style.fontSize = Math.min(size, 13) + 'px'; }); };
  if (!over(news)) {            // 칸이 남으면: 글자를 14px까지, 줄 사이를 1.4까지 키워 채움
    while (size < 14) { const was = size; size = +(size + 0.3).toFixed(1); set(); if (over(news)) { size = was; set(); break; } }
    while (lh < 1.4) { const was = lh; lh = +(lh + 0.03).toFixed(2); set(); if (over(news)) { lh = was; set(); break; } }
  }
  while (over(news) && size > 9.4) { size = +(size - 0.5).toFixed(1); set(); small = true; }
  if (over(news)) { lh = 1.2; set(); }
  if (over(news)) cut = true;
  const card = sheet.querySelector('[data-fit="sporder"]');
  return { newsSize: size, small, cut, orderCut: !!card && over(card), orderTiny: !!card && +card.dataset.unit < 18 };
}
function drawInner(sheet, S) {
  if (isOne(S)) { sheet.innerHTML = ''; return { cut: false, scale: 1 }; }   // 세대통합예배: 한 장뿐이라 속지가 없음
  if (S.mode === 'special') {   // 순서지 뒷면: 예배 순서 둘
    sheet.innerHTML = specialPanels(S, '').order;
    const card = sheet.querySelector('[data-fit="sporder"]');
    return { cut: false, scale: 1, orderCut: !!card && over(card), orderTiny: !!card && +card.dataset.unit < 18 };
  }
  // 왼쪽: 남는 높이만큼 줄 긋기
  sheet.innerHTML = notePanel(S, 0);
  const area = sheet.querySelector('[data-fit="notelines"]');
  const n = Math.floor(area.clientHeight / (S.lineGap || 30));
  const left = notePanel(S, n);
  // 오른쪽: 질문 3·4 아래 두 줄씩, 기도 한 줄에서 시작. 넘치면 기도 줄 → 질문 3 줄 → 질문 4 줄 → 글자 순으로 줄이고, 남으면 줄을 더함
  const F2 = frame2(S), pMin = F2 && S.prayOn ? 2 : 0;   // 2판: 기도제목 줄은 두 줄 아래로 줄이지 않음
  const cfg = { c: 0, s1: 2, s2: 2, p: S.prayOn ? (F2 ? 2 : 1) : 0, scale: 1 };
  const put = () => { sheet.innerHTML = left + sharePanel(S, cfg); return sheet.querySelector('[data-fit="share"]'); };
  let body = put(), guard = 0;
  while (over(body) && guard++ < 24) {
    if (cfg.p > pMin) cfg.p--; else if (cfg.s1 > 1) cfg.s1--; else if (cfg.s2 > 1) cfg.s2--;
    else if (cfg.scale > 0.83) cfg.scale = +(cfg.scale - 0.04).toFixed(2); else if (cfg.s1 > 0) cfg.s1--; else if (cfg.s2 > 0) cfg.s2--; else break;
    body = put();
  }
  const cut = over(body);
  if (!cut && cfg.scale === 1) {
    const max = { p: S.prayOn ? (F2 ? 8 : 2) : 0, c: F2 ? 0 : 1, s1: F2 ? 4 : 3, s2: F2 ? 4 : 3 };   // 2판(12-21 목사님): 질문 아래에도 답 쓰는 줄을 두고, 남는 자리는 기도제목 줄과 질문 줄에 번갈아 나눔
    for (const key of ['p', 's2', 's1', 'c', 's2', 's1', 'p']) {
      if (cfg[key] >= max[key]) continue;
      cfg[key]++; body = put();
      if (over(body)) { cfg[key]--; body = put(); }
    }
    for (let grew = F2; grew;) {
      grew = false;
      for (const key of ['p', 's1', 's2']) {
        if (cfg[key] >= max[key]) continue;
        cfg[key]++; body = put();
        if (over(body)) { cfg[key]--; body = put(); } else grew = true;
      }
    }
  }
  return { scale: cfg.scale, cut, noteLines: n };
}

/* ───────── 두 화면이 함께 쓰는 것 (2026-12-14 CBSR에 붙이며 더함) ───────── */
const JUBO_LOGO = new URL('img/jubo_logo.png', location.href).href;
/* 이번 주 주일(오늘이 주일이면 오늘) */
function comingSunday(from) {
  const d = from ? new Date(from) : new Date(); d.setDate(d.getDate() + ((7 - d.getDay()) % 7));
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
/* 글꼴(약 2.7MB)은 처음 필요할 때 한 번만 받음. PDF에 넣을 글꼴 글도 이것을 씀 */
function juboFonts() {
  if (!juboFonts.p) juboFonts.p = fetch('jubo_font.css').then(r => { if (!r.ok) throw new Error('글꼴을 받지 못했습니다'); return r.text(); }).then(async css => {
    let el = document.getElementById('fontcss');
    if (!el) { el = document.createElement('style'); el.id = 'fontcss'; document.head.appendChild(el); }
    el.textContent = css;
    if (document.fonts && document.fonts.load) {
      await Promise.all(["300 12px 'IBM Plex Sans KR'", "600 12px 'IBM Plex Sans KR'", "400 12px 'Gowun Batang'", "700 12px 'Gowun Batang'", "400 12px 'JuboSym'"].map(x => document.fonts.load(x, '가♥').catch(() => null)));
    }
    return css;
  }).catch(e => { juboFonts.p = null; throw e; });
  return juboFonts.p;
}
function loadScript(src) {
  return new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('도구를 불러오지 못했습니다')); document.head.appendChild(s); });
}
/* 그려 둔 종이(1123×794)들을 A4 가로 PDF 한 파일로 */
async function juboPdf(sheets) {
  if (sheets[0] && sheets[0].dataset.one) return juboPdfOne(sheets[0]);
  const fontEmbedCSS = await juboFonts();
  if (!window.htmlToImage) await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html-to-image/1.11.11/html-to-image.min.js');
  if (!window.jspdf) await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
  const pdf = new window.jspdf.jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4', compress: true });
  for (let i = 0; i < sheets.length; i++) {
    const url = await window.htmlToImage.toJpeg(sheets[i], { quality: 0.93, pixelRatio: 3, width: 1123, height: 794, backgroundColor: '#ffffff', fontEmbedCSS, style: { transform: 'none', margin: '0', boxShadow: 'none' } });
    if (i) pdf.addPage('a4', 'landscape');
    pdf.addImage(url, 'JPEG', 0, 0, 297, 210, undefined, 'FAST');
  }
  return pdf.output('blob');
}
/* 종이 한 면을 PNG 그림으로(보관함 묶어서 내려받기). pixelRatio 2 = 2246×1588 */
async function juboPng(sheet) {
  const fontEmbedCSS = await juboFonts();
  if (sheet.dataset.one) {   // 세대통합예배 한 장(카톡 공지용): 세로 1683×2382
    if (!window.htmlToImage) await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html-to-image/1.11.11/html-to-image.min.js');
    return window.htmlToImage.toBlob(sheet, { pixelRatio: 3, width: 561, height: 794, backgroundColor: '#ffffff', fontEmbedCSS, style: { transform: 'none', margin: '0', boxShadow: 'none' } });
  }
  if (!window.htmlToImage) await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html-to-image/1.11.11/html-to-image.min.js');
  return window.htmlToImage.toBlob(sheet, { pixelRatio: 2, width: 1123, height: 794, backgroundColor: '#ffffff', fontEmbedCSS, style: { transform: 'none', margin: '0', boxShadow: 'none' } });
}
/* zip 묶기: 압축하지 않고 담기만 함(PDF·PNG는 이미 줄여져 있음). 한글 파일 이름(UTF-8) */
const CRC_T = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(u8) { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = CRC_T[(c ^ u8[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function juboZip() {
  const parts = [], cen = []; let off = 0;
  const now = new Date(), dt = ((now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)) & 0xFFFF, dd = (((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()) & 0xFFFF;
  return {
    async add(name, blob) {
      const data = new Uint8Array(await blob.arrayBuffer()), nm = new TextEncoder().encode(name), crc = crc32(data);
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true); h.setUint16(10, dt, true); h.setUint16(12, dd, true);
      h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, nm.length, true); h.setUint16(28, 0, true);
      parts.push(h.buffer, nm, data);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true); c.setUint16(12, dt, true); c.setUint16(14, dd, true);
      c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, nm.length, true); c.setUint32(42, off, true);
      cen.push(c.buffer, nm);
      off += 30 + nm.length + data.length;
    },
    blob() {
      const size = cen.reduce((a, b) => a + (b.byteLength || b.length), 0), n = cen.length / 2;
      const e = new DataView(new ArrayBuffer(22));
      e.setUint32(0, 0x06054b50, true); e.setUint16(8, n, true); e.setUint16(10, n, true); e.setUint32(12, size, true); e.setUint32(16, off, true);
      return new Blob(parts.concat(cen, [e.buffer]), { type: 'application/zip' });
    }
  };
}
const juboFileName = (date, ext) => '청년부주보_' + String(date || '').replace(/-/g, '').slice(2) + '.' + ext;
/* 파일 내려받기(휴대폰에서도 됨) */
function juboDownload(blob, name) {
  const url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = name; a.hidden = true; document.body.appendChild(a); a.click();
  setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 60000);
}

/* 소식 속 사람 이름 가리기: "박상우 형제" → "박○○ 형제". 호칭이 붙은 이름만 찾으므로 미리보기로 꼭 확인 */
const TITLES = '형제|자매|집사|권사|장로|목사|전도사|강도사|간사|선교사|사모|선생님|교수';
const NOT_NAME = /^(담임|부목|원로|협동|모범|전체|우리|모든|여러|담당|교육|청년|초등부|중등부|고등부|유치부|교회|각|새|전|현|前|現)$/;
function maskNames(t) {
  return String(t || '').replace(new RegExp('(^|[^가-힣])([가-힣])([가-힣]{1,3})(\\s*)(' + TITLES + ')', 'g'), (all, pre, a, b, sp, title) =>
    NOT_NAME.test(a + b) ? all : pre + a + '○'.repeat(b.length) + sp + title);   // 이름과 호칭 사이가 여러 칸 떨어져도 가림
}
/* 생일자·새신자 칸은 이름만 적는 칸이므로 호칭이 없어도 가림: "김새봄" → "김○○", "12/13 강나무" → "12/13 강○○". 괄호 안과 호칭은 그대로 */
const TITLE_RE = new RegExp('^(' + TITLES + ')$');
function maskList(t) {
  return maskNames(t).split(/(\([^()]*\))/).map((part, i) => i % 2 ? part
    : part.replace(/[가-힣]{2,4}/g, w => TITLE_RE.test(w) || NOT_NAME.test(w) ? w : w[0] + '○'.repeat(w.length - 1))).join('');
}
