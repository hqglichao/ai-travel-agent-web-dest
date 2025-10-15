"use strict";
(self["webpackChunkai_frontend"] = self["webpackChunkai_frontend"] || []).push([["page"],{

/***/ "./src/comp/LeftNav.tsx":
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LeftNav: () => (/* binding */ LeftNav)
/* harmony export */ });
/* harmony import */ var _douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("./node_modules/.pnpm/@douyinfe+semi-ui@2.86.0_biqbaboplfbrettd7655fr4n2y/node_modules/@douyinfe/semi-ui/lib/es/index.js");
/* harmony import */ var _douyinfe_semi_icons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("./node_modules/.pnpm/@douyinfe+semi-icons@2.86.0_react@18.2.0/node_modules/@douyinfe/semi-icons/lib/es/icons/IconSemiLogo.js");
/* harmony import */ var _douyinfe_semi_icons_lab__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__("./node_modules/.pnpm/@douyinfe+semi-icons-lab@2.86.0_biqbaboplfbrettd7655fr4n2y/node_modules/@douyinfe/semi-icons-lab/lib/es/icons/IconAvatar.js");
/* harmony import */ var _douyinfe_semi_icons_lab__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__("./node_modules/.pnpm/@douyinfe+semi-icons-lab@2.86.0_biqbaboplfbrettd7655fr4n2y/node_modules/@douyinfe/semi-icons-lab/lib/es/icons/IconDescriptions.js");
/* harmony import */ var _douyinfe_semi_icons_lab__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__("./node_modules/.pnpm/@douyinfe+semi-icons-lab@2.86.0_biqbaboplfbrettd7655fr4n2y/node_modules/@douyinfe/semi-icons-lab/lib/es/icons/IconTree.js");
/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__("./node_modules/.pnpm/react@18.2.0/node_modules/react/jsx-dev-runtime.js");
/* provided dependency */ var __react_refresh_utils__ = __webpack_require__("./node_modules/.pnpm/@pmmmwh+react-refresh-webpack-plugin@0.5.16_phm5aeff5rlvdegtd57h5bsbfu/node_modules/@pmmmwh/react-refresh-webpack-plugin/lib/runtime/RefreshUtils.js");
__webpack_require__.$Refresh$.runtime = __webpack_require__("./node_modules/.pnpm/react-refresh@0.14.2/node_modules/react-refresh/runtime.js");

var _jsxFileName = "/Users/bytedance/Project/Github/ai-agent/ai-travel-agent-web/src/comp/LeftNav.tsx";




// eslint-disable-next-line arrow-body-style

const LeftNav = () => {
  return /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_0__.Nav, {
    bodyStyle: {
      height: window.innerHeight - 250
    },
    items: [{
      itemKey: 'union',
      text: '旅游路线推荐',
      icon: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxDEV)(_douyinfe_semi_icons_lab__WEBPACK_IMPORTED_MODULE_3__["default"], {}, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 18,
        columnNumber: 17
      }, undefined)
    }, {
      itemKey: 'user',
      text: '私人定制',
      icon: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxDEV)(_douyinfe_semi_icons_lab__WEBPACK_IMPORTED_MODULE_2__["default"], {}, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 20,
        columnNumber: 48
      }, undefined)
    }, {
      text: '旅游计划',
      icon: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxDEV)(_douyinfe_semi_icons_lab__WEBPACK_IMPORTED_MODULE_4__["default"], {}, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 23,
        columnNumber: 17
      }, undefined),
      itemKey: 'job',
      items: ['出行安排', '旅游计划查询']
    }],
    header: {
      logo: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxDEV)(_douyinfe_semi_icons__WEBPACK_IMPORTED_MODULE_1__["default"], {
        style: {
          height: '36px',
          fontSize: 36
        }
      }, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 29,
        columnNumber: 15
      }, undefined),
      text: 'AI 旅游智推'
    },
    footer: {
      collapseButton: true
    },
    onSelect: data => console.log('trigger onSelect: ', data),
    onClick: data => console.log('trigger onClick: ', data)
  }, void 0, false, {
    fileName: _jsxFileName,
    lineNumber: 12,
    columnNumber: 5
  }, undefined);
};
_c = LeftNav;
var _c;
__webpack_require__.$Refresh$.register(_c, "LeftNav");

var $ReactRefreshModuleId$ = __webpack_require__.$Refresh$.moduleId;
var $ReactRefreshCurrentExports$ = __react_refresh_utils__.getModuleExports(
	$ReactRefreshModuleId$
);

function $ReactRefreshModuleRuntime$(exports) {
	if (true) {
		var errorOverlay;
		if (true) {
			errorOverlay = false;
		}
		var testMode;
		if (typeof __react_refresh_test__ !== 'undefined') {
			testMode = __react_refresh_test__;
		}
		return __react_refresh_utils__.executeRuntime(
			exports,
			$ReactRefreshModuleId$,
			module.hot,
			errorOverlay,
			testMode
		);
	}
}

if (typeof Promise !== 'undefined' && $ReactRefreshCurrentExports$ instanceof Promise) {
	$ReactRefreshCurrentExports$.then($ReactRefreshModuleRuntime$);
} else {
	$ReactRefreshModuleRuntime$($ReactRefreshCurrentExports$);
}

/***/ }),

/***/ "./src/comp/TravelAsk.tsx":
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TravelAsk: () => (/* binding */ TravelAsk)
/* harmony export */ });
/* harmony import */ var _data_city__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("./src/data/city.ts");
/* harmony import */ var _douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("./node_modules/.pnpm/@douyinfe+semi-ui@2.86.0_biqbaboplfbrettd7655fr4n2y/node_modules/@douyinfe/semi-ui/lib/es/index.js");
/* harmony import */ var _internal__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__("./src/internal.ts");
/* harmony import */ var mobx_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__("./node_modules/.pnpm/mobx-react@9.2.1_affmlvh6twmgr7oebvghlayiky/node_modules/mobx-react/dist/mobxreact.esm.js");
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__("./node_modules/.pnpm/date-fns@4.1.0/node_modules/date-fns/addDays.js");
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__("./node_modules/.pnpm/date-fns@4.1.0/node_modules/date-fns/set.js");
/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__("./node_modules/.pnpm/react@18.2.0/node_modules/react/jsx-dev-runtime.js");
/* provided dependency */ var __react_refresh_utils__ = __webpack_require__("./node_modules/.pnpm/@pmmmwh+react-refresh-webpack-plugin@0.5.16_phm5aeff5rlvdegtd57h5bsbfu/node_modules/@pmmmwh/react-refresh-webpack-plugin/lib/runtime/RefreshUtils.js");
__webpack_require__.$Refresh$.runtime = __webpack_require__("./node_modules/.pnpm/react-refresh@0.14.2/node_modules/react-refresh/runtime.js");

var _jsxFileName = "/Users/bytedance/Project/Github/ai-agent/ai-travel-agent-web/src/comp/TravelAsk.tsx",
  _s = __webpack_require__.$Refresh$.signature();
/* eslint-disable prettier/prettier */






const TravelAsk = _s((0,mobx_react__WEBPACK_IMPORTED_MODULE_3__.observer)(_c = _s(() => {
  _s();
  const {
    askData
  } = (0,_internal__WEBPACK_IMPORTED_MODULE_2__.useStore)();
  const disabledDate = (date, options) => {
    const {
      rangeStart,
      rangeEnd
    } = options;
    if (!rangeStart) {
      return false;
    }
    if (rangeStart && rangeEnd) {
      return false;
    }
    const baseDate = date_fns__WEBPACK_IMPORTED_MODULE_5__.set(rangeStart, {
      hours: 0,
      minutes: 0,
      seconds: 0,
      milliseconds: 0
    });
    return date_fns__WEBPACK_IMPORTED_MODULE_4__.addDays(baseDate, 5) < date;
  };
  return /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("div", {
    className: "col-content",
    children: [/*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("div", {
      className: "row-content",
      children: ["\u9009\u62E9\u65C5\u6E38\u65E5\u671F:", /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("div", {
        style: {
          marginTop: 5
        }
      }, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 28,
        columnNumber: 7
      }, undefined), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_1__.DatePicker
      // 双面板同步切换
      , {
        syncSwitchMonth: true,
        type: "dateRange",
        style: {
          width: 400
        },
        disabledDate: disabledDate,
        onChange: (d, date) => {
          askData.setStartTime(date[0]);
          askData.setEndTime(date[1]);
        }
      }, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 29,
        columnNumber: 7
      }, undefined)]
    }, void 0, true, {
      fileName: _jsxFileName,
      lineNumber: 26,
      columnNumber: 5
    }, undefined), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("div", {
      className: "row-content",
      children: ["\u9009\u62E9\u671F\u671B\u7684\u65C5\u6E38\u57CE\u5E02:", /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("div", {
        style: {
          marginTop: 5
        }
      }, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 44,
        columnNumber: 7
      }, undefined), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_1__.Cascader, {
        style: {
          width: 300
        },
        treeData: _data_city__WEBPACK_IMPORTED_MODULE_0__.treeData,
        placeholder: "\u8BF7\u9009\u62E9\u671F\u671B\u7684\u65C5\u6E38\u57CE\u5E02",
        value: askData.cityName,
        onChange: cityName => {
          askData.setCityName(cityName[0]);
        }
      }, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 45,
        columnNumber: 7
      }, undefined)]
    }, void 0, true, {
      fileName: _jsxFileName,
      lineNumber: 42,
      columnNumber: 5
    }, undefined), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("div", {
      className: "row-content",
      children: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_1__.Button, {
        loading: askData.submit,
        onClick: () => {
          askData.doSubmit();
        },
        children: "\u53D1\u8D77\u89C4\u5212"
      }, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 55,
        columnNumber: 7
      }, undefined)
    }, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 54,
      columnNumber: 5
    }, undefined)]
  }, void 0, true, {
    fileName: _jsxFileName,
    lineNumber: 25,
    columnNumber: 3
  }, undefined);
}, "4+5mxMPhliEWVlAYAbs4fduWs38=", false, function () {
  return [_internal__WEBPACK_IMPORTED_MODULE_2__.useStore];
})), "4+5mxMPhliEWVlAYAbs4fduWs38=", false, function () {
  return [_internal__WEBPACK_IMPORTED_MODULE_2__.useStore];
});
_c2 = TravelAsk;
var _c, _c2;
__webpack_require__.$Refresh$.register(_c, "TravelAsk$observer");
__webpack_require__.$Refresh$.register(_c2, "TravelAsk");

var $ReactRefreshModuleId$ = __webpack_require__.$Refresh$.moduleId;
var $ReactRefreshCurrentExports$ = __react_refresh_utils__.getModuleExports(
	$ReactRefreshModuleId$
);

function $ReactRefreshModuleRuntime$(exports) {
	if (true) {
		var errorOverlay;
		if (true) {
			errorOverlay = false;
		}
		var testMode;
		if (typeof __react_refresh_test__ !== 'undefined') {
			testMode = __react_refresh_test__;
		}
		return __react_refresh_utils__.executeRuntime(
			exports,
			$ReactRefreshModuleId$,
			module.hot,
			errorOverlay,
			testMode
		);
	}
}

if (typeof Promise !== 'undefined' && $ReactRefreshCurrentExports$ instanceof Promise) {
	$ReactRefreshCurrentExports$.then($ReactRefreshModuleRuntime$);
} else {
	$ReactRefreshModuleRuntime$($ReactRefreshCurrentExports$);
}

/***/ }),

/***/ "./src/comp/TravelDetail.tsx":
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TravelDetail: () => (/* binding */ TravelDetail)
/* harmony export */ });
/* harmony import */ var mobx_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("./node_modules/.pnpm/mobx-react@9.2.1_affmlvh6twmgr7oebvghlayiky/node_modules/mobx-react/dist/mobxreact.esm.js");
/* harmony import */ var _douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("./node_modules/.pnpm/@douyinfe+semi-ui@2.86.0_biqbaboplfbrettd7655fr4n2y/node_modules/@douyinfe/semi-ui/lib/es/index.js");
/* harmony import */ var _internal__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__("./src/internal.ts");
/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__("./node_modules/.pnpm/react@18.2.0/node_modules/react/jsx-dev-runtime.js");
/* provided dependency */ var __react_refresh_utils__ = __webpack_require__("./node_modules/.pnpm/@pmmmwh+react-refresh-webpack-plugin@0.5.16_phm5aeff5rlvdegtd57h5bsbfu/node_modules/@pmmmwh/react-refresh-webpack-plugin/lib/runtime/RefreshUtils.js");
__webpack_require__.$Refresh$.runtime = __webpack_require__("./node_modules/.pnpm/react-refresh@0.14.2/node_modules/react-refresh/runtime.js");

var _jsxFileName = "/Users/bytedance/Project/Github/ai-agent/ai-travel-agent-web/src/comp/TravelDetail.tsx",
  _s = __webpack_require__.$Refresh$.signature();
/* eslint-disable arrow-body-style */
/* eslint-disable @typescript-eslint/comma-dangle */
/* eslint-disable prettier/prettier */




const TravelDetail = _s((0,mobx_react__WEBPACK_IMPORTED_MODULE_0__.observer)(_c = _s(() => {
  _s();
  const {
    askData,
    travelDetail
  } = (0,_internal__WEBPACK_IMPORTED_MODULE_2__.useStore)();
  return /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_1__.Row, {
    style: {
      width: '100%',
      display: 'flex',
      justifyContent: 'center'
    },
    children: travelDetail.details.map((item, index) => {
      return /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_1__.Col, {
        span: 24 / travelDetail.detailSize,
        style: {
          display: 'flex',
          justifyContent: 'center'
        },
        children: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_1__.Card, {
          style: {
            whiteSpace: 'pre-wrap',
            lineHeight: 1.6,
            padding: 16,
            backgroundColor: 'var(--semi-color-fill-0)'
          },
          bordered: false,
          headerLine: true,
          title: `${askData.cityName} - Day ${item.date}`,
          children: item.data
        }, void 0, false, {
          fileName: _jsxFileName,
          lineNumber: 16,
          columnNumber: 29
        }, undefined)
      }, index, false, {
        fileName: _jsxFileName,
        lineNumber: 15,
        columnNumber: 25
      }, undefined);
    })
  }, void 0, false, {
    fileName: _jsxFileName,
    lineNumber: 11,
    columnNumber: 9
  }, undefined);
}, "vvl5WFESiJd5jK0obugg8ay5sM8=", false, function () {
  return [_internal__WEBPACK_IMPORTED_MODULE_2__.useStore];
})), "vvl5WFESiJd5jK0obugg8ay5sM8=", false, function () {
  return [_internal__WEBPACK_IMPORTED_MODULE_2__.useStore];
});
_c2 = TravelDetail;
var _c, _c2;
__webpack_require__.$Refresh$.register(_c, "TravelDetail$observer");
__webpack_require__.$Refresh$.register(_c2, "TravelDetail");

var $ReactRefreshModuleId$ = __webpack_require__.$Refresh$.moduleId;
var $ReactRefreshCurrentExports$ = __react_refresh_utils__.getModuleExports(
	$ReactRefreshModuleId$
);

function $ReactRefreshModuleRuntime$(exports) {
	if (true) {
		var errorOverlay;
		if (true) {
			errorOverlay = false;
		}
		var testMode;
		if (typeof __react_refresh_test__ !== 'undefined') {
			testMode = __react_refresh_test__;
		}
		return __react_refresh_utils__.executeRuntime(
			exports,
			$ReactRefreshModuleId$,
			module.hot,
			errorOverlay,
			testMode
		);
	}
}

if (typeof Promise !== 'undefined' && $ReactRefreshCurrentExports$ instanceof Promise) {
	$ReactRefreshCurrentExports$.then($ReactRefreshModuleRuntime$);
} else {
	$ReactRefreshModuleRuntime$($ReactRefreshCurrentExports$);
}

/***/ }),

/***/ "./src/comp/TravelTimeLine.tsx":
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TravelTimeLine: () => (/* binding */ TravelTimeLine)
/* harmony export */ });
/* harmony import */ var _douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("./node_modules/.pnpm/@douyinfe+semi-ui@2.86.0_biqbaboplfbrettd7655fr4n2y/node_modules/@douyinfe/semi-ui/lib/es/index.js");
/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("./node_modules/.pnpm/react@18.2.0/node_modules/react/jsx-dev-runtime.js");
/* provided dependency */ var __react_refresh_utils__ = __webpack_require__("./node_modules/.pnpm/@pmmmwh+react-refresh-webpack-plugin@0.5.16_phm5aeff5rlvdegtd57h5bsbfu/node_modules/@pmmmwh/react-refresh-webpack-plugin/lib/runtime/RefreshUtils.js");
__webpack_require__.$Refresh$.runtime = __webpack_require__("./node_modules/.pnpm/react-refresh@0.14.2/node_modules/react-refresh/runtime.js");

var _jsxFileName = "/Users/bytedance/Project/Github/ai-agent/ai-travel-agent-web/src/comp/TravelTimeLine.tsx";
/* eslint-disable arrow-body-style */
/* eslint-disable @typescript-eslint/comma-dangle */
/* eslint-disable prettier/prettier */


const TravelTimeLine = () => {
  return /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxDEV)("div", {
    style: {
      width: '100%',
      display: 'flex',
      justifyContent: 'center'
    },
    children: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_0__.Row, {
      style: {
        width: '100%'
      },
      children: [/*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_0__.Row, {
        style: {
          width: '100%',
          display: 'flex',
          justifyContent: 'center'
        },
        children: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxDEV)("h2", {
          children: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_0__.Highlight, {
            sourceString: "\u5317\u4EAC\u8F7B\u677E\u6E38",
            searchWords: ['轻松游'],
            highlightStyle: {
              borderRadius: 6,
              marginLeft: 4,
              marginRight: 4,
              paddingLeft: 4,
              paddingRight: 4,
              backgroundColor: 'rgba(var(--semi-teal-5), 1)',
              color: 'rgba(var(--semi-white), 1)'
            }
          }, void 0, false, {
            fileName: _jsxFileName,
            lineNumber: 12,
            columnNumber: 25
          }, undefined)
        }, void 0, false, {
          fileName: _jsxFileName,
          lineNumber: 11,
          columnNumber: 21
        }, undefined)
      }, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 10,
        columnNumber: 17
      }, undefined), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_0__.Row, {
        style: {
          width: '100%',
          display: 'flex',
          justifyContent: 'center'
        },
        children: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_0__.Rating, {
          size: "small",
          defaultValue: 5
        }, void 0, false, {
          fileName: _jsxFileName,
          lineNumber: 28,
          columnNumber: 21
        }, undefined)
      }, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 27,
        columnNumber: 17
      }, undefined), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_0__.Row, {
        style: {
          width: '100%',
          display: 'flex',
          justifyContent: 'center'
        },
        children: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_0__.Timeline, {
          mode: "alternate",
          children: [/*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_0__.Timeline.Item, {
            time: "2019-07-14 10:35",
            extra: "\u8282\u70B9\u8F85\u52A9\u8BF4\u660E\u4FE1\u606F",
            children: "\u7B2C\u4E00\u4E2A\u8282\u70B9\u5185\u5BB9"
          }, void 0, false, {
            fileName: _jsxFileName,
            lineNumber: 32,
            columnNumber: 25
          }, undefined), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_0__.Timeline.Item, {
            time: "2019-06-13 16:17",
            extra: "\u8282\u70B9\u8F85\u52A9\u8BF4\u660E\u4FE1\u606F",
            children: "\u7B2C\u4E8C\u4E2A\u8282\u70B9\u5185\u5BB9"
          }, void 0, false, {
            fileName: _jsxFileName,
            lineNumber: 35,
            columnNumber: 25
          }, undefined), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_0__.Timeline.Item, {
            time: "2019-05-14 18:34",
            extra: "\u8282\u70B9\u8F85\u52A9\u8BF4\u660E\u4FE1\u606F",
            children: "\u7B2C\u4E09\u4E2A\u8282\u70B9\u5185\u5BB9"
          }, void 0, false, {
            fileName: _jsxFileName,
            lineNumber: 38,
            columnNumber: 25
          }, undefined), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_0__.Timeline.Item, {
            time: "2019-05-09 09:12",
            extra: "\u8282\u70B9\u8F85\u52A9\u8BF4\u660E\u4FE1\u606F",
            children: "\u7B2C\u56DB\u4E2A\u8282\u70B9\u5185\u5BB9"
          }, void 0, false, {
            fileName: _jsxFileName,
            lineNumber: 41,
            columnNumber: 25
          }, undefined)]
        }, void 0, true, {
          fileName: _jsxFileName,
          lineNumber: 31,
          columnNumber: 21
        }, undefined)
      }, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 30,
        columnNumber: 17
      }, undefined)]
    }, void 0, true, {
      fileName: _jsxFileName,
      lineNumber: 9,
      columnNumber: 13
    }, undefined)
  }, void 0, false, {
    fileName: _jsxFileName,
    lineNumber: 8,
    columnNumber: 9
  }, undefined);
};
_c = TravelTimeLine;
var _c;
__webpack_require__.$Refresh$.register(_c, "TravelTimeLine");

var $ReactRefreshModuleId$ = __webpack_require__.$Refresh$.moduleId;
var $ReactRefreshCurrentExports$ = __react_refresh_utils__.getModuleExports(
	$ReactRefreshModuleId$
);

function $ReactRefreshModuleRuntime$(exports) {
	if (true) {
		var errorOverlay;
		if (true) {
			errorOverlay = false;
		}
		var testMode;
		if (typeof __react_refresh_test__ !== 'undefined') {
			testMode = __react_refresh_test__;
		}
		return __react_refresh_utils__.executeRuntime(
			exports,
			$ReactRefreshModuleId$,
			module.hot,
			errorOverlay,
			testMode
		);
	}
}

if (typeof Promise !== 'undefined' && $ReactRefreshCurrentExports$ instanceof Promise) {
	$ReactRefreshCurrentExports$.then($ReactRefreshModuleRuntime$);
} else {
	$ReactRefreshModuleRuntime$($ReactRefreshCurrentExports$);
}

/***/ }),

/***/ "./src/data/city.ts":
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   treeData: () => (/* binding */ treeData)
/* harmony export */ });
/* provided dependency */ var __react_refresh_utils__ = __webpack_require__("./node_modules/.pnpm/@pmmmwh+react-refresh-webpack-plugin@0.5.16_phm5aeff5rlvdegtd57h5bsbfu/node_modules/@pmmmwh/react-refresh-webpack-plugin/lib/runtime/RefreshUtils.js");
__webpack_require__.$Refresh$.runtime = __webpack_require__("./node_modules/.pnpm/react-refresh@0.14.2/node_modules/react-refresh/runtime.js");

const treeData = [{
  label: '南京',
  value: '南京'
}, {
  label: '成都',
  value: '成都'
}, {
  label: '西安',
  value: '西安'
}, {
  label: '北京',
  value: '北京'
}, {
  label: '重庆',
  value: '重庆'
}, {
  label: '武汉',
  value: '武汉'
}, {
  label: '长沙',
  value: '长沙'
}, {
  label: '洛阳',
  value: '洛阳'
}, {
  label: '上海',
  value: '上海'
}, {
  label: '广州',
  value: '广州'
}];

var $ReactRefreshModuleId$ = __webpack_require__.$Refresh$.moduleId;
var $ReactRefreshCurrentExports$ = __react_refresh_utils__.getModuleExports(
	$ReactRefreshModuleId$
);

function $ReactRefreshModuleRuntime$(exports) {
	if (true) {
		var errorOverlay;
		if (true) {
			errorOverlay = false;
		}
		var testMode;
		if (typeof __react_refresh_test__ !== 'undefined') {
			testMode = __react_refresh_test__;
		}
		return __react_refresh_utils__.executeRuntime(
			exports,
			$ReactRefreshModuleId$,
			module.hot,
			errorOverlay,
			testMode
		);
	}
}

if (typeof Promise !== 'undefined' && $ReactRefreshCurrentExports$ instanceof Promise) {
	$ReactRefreshCurrentExports$.then($ReactRefreshModuleRuntime$);
} else {
	$ReactRefreshModuleRuntime$($ReactRefreshCurrentExports$);
}

/***/ }),

/***/ "./src/internal.ts":
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AskData: () => (/* reexport safe */ _model_store__WEBPACK_IMPORTED_MODULE_2__.AskData),
/* harmony export */   LeftNav: () => (/* reexport safe */ _comp_LeftNav__WEBPACK_IMPORTED_MODULE_5__.LeftNav),
/* harmony export */   Provider: () => (/* reexport safe */ _model_context__WEBPACK_IMPORTED_MODULE_3__.Provider),
/* harmony export */   Store: () => (/* reexport safe */ _model_store__WEBPACK_IMPORTED_MODULE_2__.Store),
/* harmony export */   TravelAsk: () => (/* reexport safe */ _comp_TravelAsk__WEBPACK_IMPORTED_MODULE_4__.TravelAsk),
/* harmony export */   TravelDetail: () => (/* reexport safe */ _comp_TravelDetail__WEBPACK_IMPORTED_MODULE_7__.TravelDetail),
/* harmony export */   TravelDetailItem: () => (/* reexport safe */ _model_traveldetailModel__WEBPACK_IMPORTED_MODULE_1__.TravelDetailItem),
/* harmony export */   TravelDetailModel: () => (/* reexport safe */ _model_traveldetailModel__WEBPACK_IMPORTED_MODULE_1__.TravelDetailModel),
/* harmony export */   TravelTimeLine: () => (/* reexport safe */ _comp_TravelTimeLine__WEBPACK_IMPORTED_MODULE_6__.TravelTimeLine),
/* harmony export */   createStore: () => (/* reexport safe */ _model_store__WEBPACK_IMPORTED_MODULE_2__.createStore),
/* harmony export */   getStore: () => (/* reexport safe */ _model_store__WEBPACK_IMPORTED_MODULE_2__.getStore),
/* harmony export */   storeInstance: () => (/* reexport safe */ _model_store__WEBPACK_IMPORTED_MODULE_2__.storeInstance),
/* harmony export */   treeData: () => (/* reexport safe */ _data_city__WEBPACK_IMPORTED_MODULE_0__.treeData),
/* harmony export */   useStore: () => (/* reexport safe */ _model_context__WEBPACK_IMPORTED_MODULE_3__.useStore)
/* harmony export */ });
/* harmony import */ var _data_city__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("./src/data/city.ts");
/* harmony import */ var _model_traveldetailModel__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("./src/model/traveldetailModel.ts");
/* harmony import */ var _model_store__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__("./src/model/store.ts");
/* harmony import */ var _model_context__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__("./src/model/context.ts");
/* harmony import */ var _comp_TravelAsk__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__("./src/comp/TravelAsk.tsx");
/* harmony import */ var _comp_LeftNav__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__("./src/comp/LeftNav.tsx");
/* harmony import */ var _comp_TravelTimeLine__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__("./src/comp/TravelTimeLine.tsx");
/* harmony import */ var _comp_TravelDetail__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__("./src/comp/TravelDetail.tsx");
/* provided dependency */ var __react_refresh_utils__ = __webpack_require__("./node_modules/.pnpm/@pmmmwh+react-refresh-webpack-plugin@0.5.16_phm5aeff5rlvdegtd57h5bsbfu/node_modules/@pmmmwh/react-refresh-webpack-plugin/lib/runtime/RefreshUtils.js");
__webpack_require__.$Refresh$.runtime = __webpack_require__("./node_modules/.pnpm/react-refresh@0.14.2/node_modules/react-refresh/runtime.js");

/* eslint-disable prettier/prettier */









var $ReactRefreshModuleId$ = __webpack_require__.$Refresh$.moduleId;
var $ReactRefreshCurrentExports$ = __react_refresh_utils__.getModuleExports(
	$ReactRefreshModuleId$
);

function $ReactRefreshModuleRuntime$(exports) {
	if (true) {
		var errorOverlay;
		if (true) {
			errorOverlay = false;
		}
		var testMode;
		if (typeof __react_refresh_test__ !== 'undefined') {
			testMode = __react_refresh_test__;
		}
		return __react_refresh_utils__.executeRuntime(
			exports,
			$ReactRefreshModuleId$,
			module.hot,
			errorOverlay,
			testMode
		);
	}
}

if (typeof Promise !== 'undefined' && $ReactRefreshCurrentExports$ instanceof Promise) {
	$ReactRefreshCurrentExports$.then($ReactRefreshModuleRuntime$);
} else {
	$ReactRefreshModuleRuntime$($ReactRefreshCurrentExports$);
}

/***/ }),

/***/ "./src/model/context.ts":
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Provider: () => (/* binding */ Provider),
/* harmony export */   useStore: () => (/* binding */ useStore)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("./node_modules/.pnpm/react@18.2.0/node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* provided dependency */ var __react_refresh_utils__ = __webpack_require__("./node_modules/.pnpm/@pmmmwh+react-refresh-webpack-plugin@0.5.16_phm5aeff5rlvdegtd57h5bsbfu/node_modules/@pmmmwh/react-refresh-webpack-plugin/lib/runtime/RefreshUtils.js");
__webpack_require__.$Refresh$.runtime = __webpack_require__("./node_modules/.pnpm/react-refresh@0.14.2/node_modules/react-refresh/runtime.js");

var _s = __webpack_require__.$Refresh$.signature();
/* eslint-disable @typescript-eslint/naming-convention */

const StoreContext = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);
function useStore() {
  _s();
  const store = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(StoreContext);
  if (store === null) {
    throw new Error('Store cannot be null, please add a context provider');
  }
  return store;
}
_s(useStore, "Wl1jJrZzTCxjtMcqth/dX4wg3Uo=");
const {
  Provider
} = StoreContext;


var $ReactRefreshModuleId$ = __webpack_require__.$Refresh$.moduleId;
var $ReactRefreshCurrentExports$ = __react_refresh_utils__.getModuleExports(
	$ReactRefreshModuleId$
);

function $ReactRefreshModuleRuntime$(exports) {
	if (true) {
		var errorOverlay;
		if (true) {
			errorOverlay = false;
		}
		var testMode;
		if (typeof __react_refresh_test__ !== 'undefined') {
			testMode = __react_refresh_test__;
		}
		return __react_refresh_utils__.executeRuntime(
			exports,
			$ReactRefreshModuleId$,
			module.hot,
			errorOverlay,
			testMode
		);
	}
}

if (typeof Promise !== 'undefined' && $ReactRefreshCurrentExports$ instanceof Promise) {
	$ReactRefreshCurrentExports$.then($ReactRefreshModuleRuntime$);
} else {
	$ReactRefreshModuleRuntime$($ReactRefreshCurrentExports$);
}

/***/ }),

/***/ "./src/model/store.ts":
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AskData: () => (/* binding */ AskData),
/* harmony export */   Store: () => (/* binding */ Store),
/* harmony export */   createStore: () => (/* binding */ createStore),
/* harmony export */   getStore: () => (/* binding */ getStore),
/* harmony export */   storeInstance: () => (/* binding */ storeInstance)
/* harmony export */ });
/* harmony import */ var mobx_state_tree__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("./node_modules/.pnpm/mobx-state-tree@7.0.2_pckc6ej57m54j2dp6lyx7tw7om/node_modules/mobx-state-tree/dist/mobx-state-tree.module.js");
/* harmony import */ var mobx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("./node_modules/.pnpm/mobx@6.15.0/node_modules/mobx/dist/mobx.esm.js");
/* harmony import */ var _internal__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__("./src/internal.ts");
/* provided dependency */ var __react_refresh_utils__ = __webpack_require__("./node_modules/.pnpm/@pmmmwh+react-refresh-webpack-plugin@0.5.16_phm5aeff5rlvdegtd57h5bsbfu/node_modules/@pmmmwh/react-refresh-webpack-plugin/lib/runtime/RefreshUtils.js");
__webpack_require__.$Refresh$.runtime = __webpack_require__("./node_modules/.pnpm/react-refresh@0.14.2/node_modules/react-refresh/runtime.js");

/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/naming-convention */



const AskData = mobx_state_tree__WEBPACK_IMPORTED_MODULE_0__.types.model({
  cityName: mobx_state_tree__WEBPACK_IMPORTED_MODULE_0__.types.string,
  startTime: mobx_state_tree__WEBPACK_IMPORTED_MODULE_0__.types.string,
  endTime: mobx_state_tree__WEBPACK_IMPORTED_MODULE_0__.types.string,
  submit: false
}).actions(_c = self => ({
  setCityName(cityName) {
    self.cityName = cityName;
  },
  setStartTime(startTime) {
    self.startTime = startTime;
  },
  setEndTime(endTime) {
    self.endTime = endTime;
  },
  doSubmit() {
    self.submit = true;
  },
  resetSubmit() {
    self.submit = false;
  }
}));
_c2 = AskData;
const Store = mobx_state_tree__WEBPACK_IMPORTED_MODULE_0__.types.model({
  askData: AskData,
  travelDetail: _internal__WEBPACK_IMPORTED_MODULE_2__.TravelDetailModel
});
const global = window;
let storeInstance;
function createStore() {
  const initData = {
    askData: {
      cityName: '',
      startTime: '',
      endTime: ''
    },
    travelDetail: {
      details: []
    }
  };
  // Don't open EventSource until user actually submits.
  let eventSource = null;
  const store = Store.create(initData);
  const {
    askData,
    travelDetail
  } = store;
  (0,mobx__WEBPACK_IMPORTED_MODULE_1__.reaction)(() => askData.submit, submit => {
    if (submit) {
      travelDetail.clear();
      console.log(askData.cityName, askData.startTime, askData.endTime);
      // Close previous EventSource if exists
      if (eventSource) {
        try {
          eventSource.close();
        } catch (err) {
          // ignore
        }
        eventSource = null;
      }
      const clientID = 'client-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
      const url = `http://43.163.242.7/api_agent?clientID=${clientID}&cityName=${askData.cityName}&startDate=${askData.startTime}&endDate=${askData.endTime}`;

      // Open a new EventSource when the user submits
      eventSource = new EventSource(url);

      // 监听连接打开事件
      eventSource.onopen = function (event) {
        console.log('SSE connection opened.');
      };

      // 监听服务器发送的无事件类型消息（即后端只使用 data: 格式发送的消息）
      eventSource.onmessage = function (event) {
        try {
          const data = JSON.parse(event.data);
          // data.data = data.data.replace(/\n/g, '<br/>');
          const hasDetail = travelDetail.details.find(d => d.date === data.date);
          if (hasDetail) {
            return;
          }
          travelDetail.addDetailItem(data);
          console.log('Received message:', data);
        } catch (e) {
          // If data is not JSON, just log raw
          console.log('Received raw message:', event.data);
        }
      };

      // 监听连接错误事件
      eventSource.onerror = function (error) {
        var _eventSource2;
        console.error('SSE Error occurred:', error);
        askData.resetSubmit();
        try {
          var _eventSource;
          (_eventSource = eventSource) === null || _eventSource === void 0 || _eventSource.close();
        } catch (e) {/* ignore */}
        // 根据 readyState 判断连接状态
        if (((_eventSource2 = eventSource) === null || _eventSource2 === void 0 ? void 0 : _eventSource2.readyState) === EventSource.CLOSED) {
          console.log('SSE connection closed by server.');
        } else {
          var _eventSource3;
          // EventSource 会自动尝试重连
          console.log('SSE connection error: ', (_eventSource3 = eventSource) === null || _eventSource3 === void 0 ? void 0 : _eventSource3.readyState);
        }
      };
    }
  });

  // Clean up EventSource when the page unloads
  if (typeof window !== 'undefined') {
    window.addEventListener('beforeunload', () => {
      if (eventSource) {
        try {
          eventSource.close();
        } catch (e) {
          // ignore
        }
      }
    });
  }

  // bindEffect(store);

  global.store = store;
  storeInstance = store;
  return store;
}
const getStore = () => storeInstance;
var _c, _c2;
__webpack_require__.$Refresh$.register(_c, "AskData$types\n  .model({\n    cityName: types.string,\n    startTime: types.string,\n    endTime: types.string,\n    submit: false,\n  })\n  .actions");
__webpack_require__.$Refresh$.register(_c2, "AskData");

var $ReactRefreshModuleId$ = __webpack_require__.$Refresh$.moduleId;
var $ReactRefreshCurrentExports$ = __react_refresh_utils__.getModuleExports(
	$ReactRefreshModuleId$
);

function $ReactRefreshModuleRuntime$(exports) {
	if (true) {
		var errorOverlay;
		if (true) {
			errorOverlay = false;
		}
		var testMode;
		if (typeof __react_refresh_test__ !== 'undefined') {
			testMode = __react_refresh_test__;
		}
		return __react_refresh_utils__.executeRuntime(
			exports,
			$ReactRefreshModuleId$,
			module.hot,
			errorOverlay,
			testMode
		);
	}
}

if (typeof Promise !== 'undefined' && $ReactRefreshCurrentExports$ instanceof Promise) {
	$ReactRefreshCurrentExports$.then($ReactRefreshModuleRuntime$);
} else {
	$ReactRefreshModuleRuntime$($ReactRefreshCurrentExports$);
}

/***/ }),

/***/ "./src/model/traveldetailModel.ts":
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TravelDetailItem: () => (/* binding */ TravelDetailItem),
/* harmony export */   TravelDetailModel: () => (/* binding */ TravelDetailModel)
/* harmony export */ });
/* harmony import */ var mobx_state_tree__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("./node_modules/.pnpm/mobx-state-tree@7.0.2_pckc6ej57m54j2dp6lyx7tw7om/node_modules/mobx-state-tree/dist/mobx-state-tree.module.js");
/* provided dependency */ var __react_refresh_utils__ = __webpack_require__("./node_modules/.pnpm/@pmmmwh+react-refresh-webpack-plugin@0.5.16_phm5aeff5rlvdegtd57h5bsbfu/node_modules/@pmmmwh/react-refresh-webpack-plugin/lib/runtime/RefreshUtils.js");
__webpack_require__.$Refresh$.runtime = __webpack_require__("./node_modules/.pnpm/react-refresh@0.14.2/node_modules/react-refresh/runtime.js");

/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/naming-convention */

const TravelDetailItem = mobx_state_tree__WEBPACK_IMPORTED_MODULE_0__.types.model({
  date: mobx_state_tree__WEBPACK_IMPORTED_MODULE_0__.types.number,
  data: mobx_state_tree__WEBPACK_IMPORTED_MODULE_0__.types.string
});
const TravelDetailModel = mobx_state_tree__WEBPACK_IMPORTED_MODULE_0__.types.model({
  details: mobx_state_tree__WEBPACK_IMPORTED_MODULE_0__.types.array(TravelDetailItem)
}).views(self => ({
  get detailSize() {
    return self.details.length;
  }
})).actions(_c = self => ({
  addDetailItem(item) {
    self.details.push(item);
  },
  clear() {
    self.details.clear();
  }
}));
_c2 = TravelDetailModel;
var _c, _c2;
__webpack_require__.$Refresh$.register(_c, "TravelDetailModel$types.model({\n    details: types.array(TravelDetailItem),\n})\n.views(self=> ({\n    get detailSize() {\n        return self.details.length;\n    },\n}))\n.actions");
__webpack_require__.$Refresh$.register(_c2, "TravelDetailModel");

var $ReactRefreshModuleId$ = __webpack_require__.$Refresh$.moduleId;
var $ReactRefreshCurrentExports$ = __react_refresh_utils__.getModuleExports(
	$ReactRefreshModuleId$
);

function $ReactRefreshModuleRuntime$(exports) {
	if (true) {
		var errorOverlay;
		if (true) {
			errorOverlay = false;
		}
		var testMode;
		if (typeof __react_refresh_test__ !== 'undefined') {
			testMode = __react_refresh_test__;
		}
		return __react_refresh_utils__.executeRuntime(
			exports,
			$ReactRefreshModuleId$,
			module.hot,
			errorOverlay,
			testMode
		);
	}
}

if (typeof Promise !== 'undefined' && $ReactRefreshCurrentExports$ instanceof Promise) {
	$ReactRefreshCurrentExports$.then($ReactRefreshModuleRuntime$);
} else {
	$ReactRefreshModuleRuntime$($ReactRefreshCurrentExports$);
}

/***/ }),

/***/ "./src/routes/index.css":
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin

    if(true) {
      (function() {
        var localsJsonString = undefined;
        // 1760448331410
        var cssReload = __webpack_require__("./node_modules/.pnpm/mini-css-extract-plugin@2.9.4_webpack@5.102.1/node_modules/mini-css-extract-plugin/dist/hmr/hotModuleReplacement.js")(module.id, {});
        // only invalidate when locals change
        if (
          module.hot.data &&
          module.hot.data.value &&
          module.hot.data.value !== localsJsonString
        ) {
          module.hot.invalidate();
        } else {
          module.hot.accept();
        }
        module.hot.dispose(function(data) {
          data.value = localsJsonString;
          cssReload();
        });
      })();
    }
  

/***/ }),

/***/ "./src/routes/page.tsx":
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _index_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("./src/routes/index.css");
/* harmony import */ var _douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("./node_modules/.pnpm/@douyinfe+semi-ui@2.86.0_biqbaboplfbrettd7655fr4n2y/node_modules/@douyinfe/semi-ui/lib/es/index.js");
/* harmony import */ var _internal__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__("./src/internal.ts");
/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__("./node_modules/.pnpm/react@18.2.0/node_modules/react/jsx-dev-runtime.js");
/* provided dependency */ var __react_refresh_utils__ = __webpack_require__("./node_modules/.pnpm/@pmmmwh+react-refresh-webpack-plugin@0.5.16_phm5aeff5rlvdegtd57h5bsbfu/node_modules/@pmmmwh/react-refresh-webpack-plugin/lib/runtime/RefreshUtils.js");
__webpack_require__.$Refresh$.runtime = __webpack_require__("./node_modules/.pnpm/react-refresh@0.14.2/node_modules/react-refresh/runtime.js");

var _jsxFileName = "/Users/bytedance/Project/Github/ai-agent/ai-travel-agent-web/src/routes/page.tsx";
/* eslint-disable prettier/prettier */
const {
  body
} = document;
body.setAttribute('theme-mode', 'dark');




const banner = /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_1__.Banner, {
  type: "success",
  description: "AI \u65C5\u6E38\u667A\u63A8 \u4E3A\u60A8\u63A8\u8350\u6700\u7B26\u5408\u60A8\u9700\u6C42\u7684\u65C5\u6E38\u8DEF\u7EBF\uFF01"
}, void 0, false, {
  fileName: _jsxFileName,
  lineNumber: 10,
  columnNumber: 3
}, undefined);
const Main = () => {
  const {
    Header,
    Footer,
    Sider,
    Content
  } = _douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_1__.Layout;
  const commonStyle = {
    height: 64,
    lineHeight: '64px',
    background: 'var(--semi-color-fill-0)'
  };
  return /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_1__.Layout, {
    className: "components-layout-demo",
    children: [/*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxDEV)(Header, {
      children: banner
    }, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 25,
      columnNumber: 7
    }, undefined), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_1__.Layout, {
      children: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxDEV)(Content, {
        children: [/*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_1__.Row, {
          style: {
            width: '100%',
            height: '30%'
          },
          children: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_1__.Col, {
            span: 24,
            style: {
              display: 'flex',
              justifyContent: 'center'
            },
            children: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxDEV)(_internal__WEBPACK_IMPORTED_MODULE_2__.TravelAsk, {}, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 33,
              columnNumber: 15
            }, undefined)
          }, void 0, false, {
            fileName: _jsxFileName,
            lineNumber: 32,
            columnNumber: 13
          }, undefined)
        }, void 0, false, {
          fileName: _jsxFileName,
          lineNumber: 31,
          columnNumber: 11
        }, undefined), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxDEV)(_douyinfe_semi_ui__WEBPACK_IMPORTED_MODULE_1__.Row, {
          style: {
            width: '100%',
            height: '70%'
          },
          children: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxDEV)(_internal__WEBPACK_IMPORTED_MODULE_2__.TravelDetail, {}, void 0, false, {
            fileName: _jsxFileName,
            lineNumber: 44,
            columnNumber: 13
          }, undefined)
        }, void 0, false, {
          fileName: _jsxFileName,
          lineNumber: 43,
          columnNumber: 11
        }, undefined)]
      }, void 0, true, {
        fileName: _jsxFileName,
        lineNumber: 30,
        columnNumber: 9
      }, undefined)
    }, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 26,
      columnNumber: 7
    }, undefined)]
  }, void 0, true, {
    fileName: _jsxFileName,
    lineNumber: 24,
    columnNumber: 5
  }, undefined);
};
_c = Main;
const Index = () => {
  const store = (0,_internal__WEBPACK_IMPORTED_MODULE_2__.createStore)();
  return /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxDEV)(_internal__WEBPACK_IMPORTED_MODULE_2__.Provider, {
    value: store,
    children: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxDEV)(Main, {}, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 56,
      columnNumber: 7
    }, undefined)
  }, void 0, false, {
    fileName: _jsxFileName,
    lineNumber: 55,
    columnNumber: 5
  }, undefined);
};
_c2 = Index;
/* harmony default export */ __webpack_exports__["default"] = (Index);
var _c, _c2;
__webpack_require__.$Refresh$.register(_c, "Main");
__webpack_require__.$Refresh$.register(_c2, "Index");

var $ReactRefreshModuleId$ = __webpack_require__.$Refresh$.moduleId;
var $ReactRefreshCurrentExports$ = __react_refresh_utils__.getModuleExports(
	$ReactRefreshModuleId$
);

function $ReactRefreshModuleRuntime$(exports) {
	if (true) {
		var errorOverlay;
		if (true) {
			errorOverlay = false;
		}
		var testMode;
		if (typeof __react_refresh_test__ !== 'undefined') {
			testMode = __react_refresh_test__;
		}
		return __react_refresh_utils__.executeRuntime(
			exports,
			$ReactRefreshModuleId$,
			module.hot,
			errorOverlay,
			testMode
		);
	}
}

if (typeof Promise !== 'undefined' && $ReactRefreshCurrentExports$ instanceof Promise) {
	$ReactRefreshCurrentExports$.then($ReactRefreshModuleRuntime$);
} else {
	$ReactRefreshModuleRuntime$($ReactRefreshCurrentExports$);
}

/***/ })

}]);
//# sourceMappingURL=page.js.map
