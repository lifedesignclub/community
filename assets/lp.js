(function(global,factory){typeof exports==="object"&&typeof module!=="undefined"?module.exports=factory():typeof define==="function"&&define.amd?define(factory):(global=global||self,global.morphdom=factory())})(this,function(){"use strict";var DOCUMENT_FRAGMENT_NODE=11;function morphAttrs(fromNode,toNode){var toNodeAttrs=toNode.attributes;var attr;var attrName;var attrNamespaceURI;var attrValue;var fromValue;if(toNode.nodeType===DOCUMENT_FRAGMENT_NODE||fromNode.nodeType===DOCUMENT_FRAGMENT_NODE){return}for(var i=toNodeAttrs.length-1;i>=0;i--){attr=toNodeAttrs[i];attrName=attr.name;attrNamespaceURI=attr.namespaceURI;attrValue=attr.value;if(attrNamespaceURI){attrName=attr.localName||attrName;fromValue=fromNode.getAttributeNS(attrNamespaceURI,attrName);if(fromValue!==attrValue){if(attr.prefix==="xmlns"){attrName=attr.name}fromNode.setAttributeNS(attrNamespaceURI,attrName,attrValue)}}else{fromValue=fromNode.getAttribute(attrName);if(fromValue!==attrValue){fromNode.setAttribute(attrName,attrValue)}}}var fromNodeAttrs=fromNode.attributes;for(var d=fromNodeAttrs.length-1;d>=0;d--){attr=fromNodeAttrs[d];attrName=attr.name;attrNamespaceURI=attr.namespaceURI;if(attrNamespaceURI){attrName=attr.localName||attrName;if(!toNode.hasAttributeNS(attrNamespaceURI,attrName)){fromNode.removeAttributeNS(attrNamespaceURI,attrName)}}else{if(!toNode.hasAttribute(attrName)){fromNode.removeAttribute(attrName)}}}}var range;var NS_XHTML="http://www.w3.org/1999/xhtml";var doc=typeof document==="undefined"?undefined:document;var HAS_TEMPLATE_SUPPORT=!!doc&&"content"in doc.createElement("template");var HAS_RANGE_SUPPORT=!!doc&&doc.createRange&&"createContextualFragment"in doc.createRange();function createFragmentFromTemplate(str){var template=doc.createElement("template");template.innerHTML=str;return template.content.childNodes[0]}function createFragmentFromRange(str){if(!range){range=doc.createRange();range.selectNode(doc.body)}var fragment=range.createContextualFragment(str);return fragment.childNodes[0]}function createFragmentFromWrap(str){var fragment=doc.createElement("body");fragment.innerHTML=str;return fragment.childNodes[0]}function toElement(str){str=str.trim();if(HAS_TEMPLATE_SUPPORT){return createFragmentFromTemplate(str)}else if(HAS_RANGE_SUPPORT){return createFragmentFromRange(str)}return createFragmentFromWrap(str)}function compareNodeNames(fromEl,toEl){var fromNodeName=fromEl.nodeName;var toNodeName=toEl.nodeName;var fromCodeStart,toCodeStart;if(fromNodeName===toNodeName){return true}fromCodeStart=fromNodeName.charCodeAt(0);toCodeStart=toNodeName.charCodeAt(0);if(fromCodeStart<=90&&toCodeStart>=97){return fromNodeName===toNodeName.toUpperCase()}else if(toCodeStart<=90&&fromCodeStart>=97){return toNodeName===fromNodeName.toUpperCase()}else{return false}}function createElementNS(name,namespaceURI){return!namespaceURI||namespaceURI===NS_XHTML?doc.createElement(name):doc.createElementNS(namespaceURI,name)}function moveChildren(fromEl,toEl){var curChild=fromEl.firstChild;while(curChild){var nextChild=curChild.nextSibling;toEl.appendChild(curChild);curChild=nextChild}return toEl}function syncBooleanAttrProp(fromEl,toEl,name){if(fromEl[name]!==toEl[name]){fromEl[name]=toEl[name];if(fromEl[name]){fromEl.setAttribute(name,"")}else{fromEl.removeAttribute(name)}}}var specialElHandlers={OPTION:function(fromEl,toEl){var parentNode=fromEl.parentNode;if(parentNode){var parentName=parentNode.nodeName.toUpperCase();if(parentName==="OPTGROUP"){parentNode=parentNode.parentNode;parentName=parentNode&&parentNode.nodeName.toUpperCase()}if(parentName==="SELECT"&&!parentNode.hasAttribute("multiple")){if(fromEl.hasAttribute("selected")&&!toEl.selected){fromEl.setAttribute("selected","selected");fromEl.removeAttribute("selected")}parentNode.selectedIndex=-1}}syncBooleanAttrProp(fromEl,toEl,"selected")},INPUT:function(fromEl,toEl){syncBooleanAttrProp(fromEl,toEl,"checked");syncBooleanAttrProp(fromEl,toEl,"disabled");if(fromEl.value!==toEl.value){fromEl.value=toEl.value}if(!toEl.hasAttribute("value")){fromEl.removeAttribute("value")}},TEXTAREA:function(fromEl,toEl){var newValue=toEl.value;if(fromEl.value!==newValue){fromEl.value=newValue}var firstChild=fromEl.firstChild;if(firstChild){var oldValue=firstChild.nodeValue;if(oldValue==newValue||!newValue&&oldValue==fromEl.placeholder){return}firstChild.nodeValue=newValue}},SELECT:function(fromEl,toEl){if(!toEl.hasAttribute("multiple")){var selectedIndex=-1;var i=0;var curChild=fromEl.firstChild;var optgroup;var nodeName;while(curChild){nodeName=curChild.nodeName&&curChild.nodeName.toUpperCase();if(nodeName==="OPTGROUP"){optgroup=curChild;curChild=optgroup.firstChild;if(!curChild){curChild=optgroup.nextSibling;optgroup=null}}else{if(nodeName==="OPTION"){if(curChild.hasAttribute("selected")){selectedIndex=i;break}i++}curChild=curChild.nextSibling;if(!curChild&&optgroup){curChild=optgroup.nextSibling;optgroup=null}}}fromEl.selectedIndex=selectedIndex}}};var ELEMENT_NODE=1;var DOCUMENT_FRAGMENT_NODE$1=11;var TEXT_NODE=3;var COMMENT_NODE=8;function noop(){}function defaultGetNodeKey(node){if(node){return node.getAttribute&&node.getAttribute("id")||node.id}}function morphdomFactory(morphAttrs){return function morphdom(fromNode,toNode,options){if(!options){options={}}if(typeof toNode==="string"){if(fromNode.nodeName==="#document"||fromNode.nodeName==="HTML"){var toNodeHtml=toNode;toNode=doc.createElement("html");toNode.innerHTML=toNodeHtml}else if(fromNode.nodeName==="BODY"){var toNodeBody=toNode;toNode=doc.createElement("html");toNode.innerHTML=toNodeBody;var bodyElement=toNode.querySelector("body");if(bodyElement){toNode=bodyElement}}else{toNode=toElement(toNode)}}else if(toNode.nodeType===DOCUMENT_FRAGMENT_NODE$1){toNode=toNode.firstElementChild}var getNodeKey=options.getNodeKey||defaultGetNodeKey;var onBeforeNodeAdded=options.onBeforeNodeAdded||noop;var onNodeAdded=options.onNodeAdded||noop;var onBeforeElUpdated=options.onBeforeElUpdated||noop;var onElUpdated=options.onElUpdated||noop;var onBeforeNodeDiscarded=options.onBeforeNodeDiscarded||noop;var onNodeDiscarded=options.onNodeDiscarded||noop;var onBeforeElChildrenUpdated=options.onBeforeElChildrenUpdated||noop;var skipFromChildren=options.skipFromChildren||noop;var addChild=options.addChild||function(parent,child){return parent.appendChild(child)};var childrenOnly=options.childrenOnly===true;var fromNodesLookup=Object.create(null);var keyedRemovalList=[];function addKeyedRemoval(key){keyedRemovalList.push(key)}function walkDiscardedChildNodes(node,skipKeyedNodes){if(node.nodeType===ELEMENT_NODE){var curChild=node.firstChild;while(curChild){var key=undefined;if(skipKeyedNodes&&(key=getNodeKey(curChild))){addKeyedRemoval(key)}else{onNodeDiscarded(curChild);if(curChild.firstChild){walkDiscardedChildNodes(curChild,skipKeyedNodes)}}curChild=curChild.nextSibling}}}function removeNode(node,parentNode,skipKeyedNodes){if(onBeforeNodeDiscarded(node)===false){return}if(parentNode){parentNode.removeChild(node)}onNodeDiscarded(node);walkDiscardedChildNodes(node,skipKeyedNodes)}function indexTree(node){if(node.nodeType===ELEMENT_NODE||node.nodeType===DOCUMENT_FRAGMENT_NODE$1){var curChild=node.firstChild;while(curChild){var key=getNodeKey(curChild);if(key){fromNodesLookup[key]=curChild}indexTree(curChild);curChild=curChild.nextSibling}}}indexTree(fromNode);function handleNodeAdded(el){onNodeAdded(el);var curChild=el.firstChild;while(curChild){var nextSibling=curChild.nextSibling;var key=getNodeKey(curChild);if(key){var unmatchedFromEl=fromNodesLookup[key];if(unmatchedFromEl&&compareNodeNames(curChild,unmatchedFromEl)){curChild.parentNode.replaceChild(unmatchedFromEl,curChild);morphEl(unmatchedFromEl,curChild)}else{handleNodeAdded(curChild)}}else{handleNodeAdded(curChild)}curChild=nextSibling}}function cleanupFromEl(fromEl,curFromNodeChild,curFromNodeKey){while(curFromNodeChild){var fromNextSibling=curFromNodeChild.nextSibling;if(curFromNodeKey=getNodeKey(curFromNodeChild)){addKeyedRemoval(curFromNodeKey)}else{removeNode(curFromNodeChild,fromEl,true)}curFromNodeChild=fromNextSibling}}function morphEl(fromEl,toEl,childrenOnly){var toElKey=getNodeKey(toEl);if(toElKey){delete fromNodesLookup[toElKey]}if(!childrenOnly){var beforeUpdateResult=onBeforeElUpdated(fromEl,toEl);if(beforeUpdateResult===false){return}else if(beforeUpdateResult instanceof HTMLElement){fromEl=beforeUpdateResult;indexTree(fromEl)}morphAttrs(fromEl,toEl);onElUpdated(fromEl);if(onBeforeElChildrenUpdated(fromEl,toEl)===false){return}}if(fromEl.nodeName!=="TEXTAREA"){morphChildren(fromEl,toEl)}else{specialElHandlers.TEXTAREA(fromEl,toEl)}}function morphChildren(fromEl,toEl){var skipFrom=skipFromChildren(fromEl,toEl);var curToNodeChild=toEl.firstChild;var curFromNodeChild=fromEl.firstChild;var curToNodeKey;var curFromNodeKey;var fromNextSibling;var toNextSibling;var matchingFromEl;outer:while(curToNodeChild){toNextSibling=curToNodeChild.nextSibling;curToNodeKey=getNodeKey(curToNodeChild);while(!skipFrom&&curFromNodeChild){fromNextSibling=curFromNodeChild.nextSibling;if(curToNodeChild.isSameNode&&curToNodeChild.isSameNode(curFromNodeChild)){curToNodeChild=toNextSibling;curFromNodeChild=fromNextSibling;continue outer}curFromNodeKey=getNodeKey(curFromNodeChild);var curFromNodeType=curFromNodeChild.nodeType;var isCompatible=undefined;if(curFromNodeType===curToNodeChild.nodeType){if(curFromNodeType===ELEMENT_NODE){if(curToNodeKey){if(curToNodeKey!==curFromNodeKey){if(matchingFromEl=fromNodesLookup[curToNodeKey]){if(fromNextSibling===matchingFromEl){isCompatible=false}else{fromEl.insertBefore(matchingFromEl,curFromNodeChild);if(curFromNodeKey){addKeyedRemoval(curFromNodeKey)}else{removeNode(curFromNodeChild,fromEl,true)}curFromNodeChild=matchingFromEl;curFromNodeKey=getNodeKey(curFromNodeChild)}}else{isCompatible=false}}}else if(curFromNodeKey){isCompatible=false}isCompatible=isCompatible!==false&&compareNodeNames(curFromNodeChild,curToNodeChild);if(isCompatible){morphEl(curFromNodeChild,curToNodeChild)}}else if(curFromNodeType===TEXT_NODE||curFromNodeType==COMMENT_NODE){isCompatible=true;if(curFromNodeChild.nodeValue!==curToNodeChild.nodeValue){curFromNodeChild.nodeValue=curToNodeChild.nodeValue}}}if(isCompatible){curToNodeChild=toNextSibling;curFromNodeChild=fromNextSibling;continue outer}if(curFromNodeKey){addKeyedRemoval(curFromNodeKey)}else{removeNode(curFromNodeChild,fromEl,true)}curFromNodeChild=fromNextSibling}if(curToNodeKey&&(matchingFromEl=fromNodesLookup[curToNodeKey])&&compareNodeNames(matchingFromEl,curToNodeChild)){if(!skipFrom){addChild(fromEl,matchingFromEl)}morphEl(matchingFromEl,curToNodeChild)}else{var onBeforeNodeAddedResult=onBeforeNodeAdded(curToNodeChild);if(onBeforeNodeAddedResult!==false){if(onBeforeNodeAddedResult){curToNodeChild=onBeforeNodeAddedResult}if(curToNodeChild.actualize){curToNodeChild=curToNodeChild.actualize(fromEl.ownerDocument||doc)}addChild(fromEl,curToNodeChild);handleNodeAdded(curToNodeChild)}}curToNodeChild=toNextSibling;curFromNodeChild=fromNextSibling}cleanupFromEl(fromEl,curFromNodeChild,curFromNodeKey);var specialElHandler=specialElHandlers[fromEl.nodeName];if(specialElHandler){specialElHandler(fromEl,toEl)}}var morphedNode=fromNode;var morphedNodeType=morphedNode.nodeType;var toNodeType=toNode.nodeType;if(!childrenOnly){if(morphedNodeType===ELEMENT_NODE){if(toNodeType===ELEMENT_NODE){if(!compareNodeNames(fromNode,toNode)){onNodeDiscarded(fromNode);morphedNode=moveChildren(fromNode,createElementNS(toNode.nodeName,toNode.namespaceURI))}}else{morphedNode=toNode}}else if(morphedNodeType===TEXT_NODE||morphedNodeType===COMMENT_NODE){if(toNodeType===morphedNodeType){if(morphedNode.nodeValue!==toNode.nodeValue){morphedNode.nodeValue=toNode.nodeValue}return morphedNode}else{morphedNode=toNode}}}if(morphedNode===toNode){onNodeDiscarded(fromNode)}else{if(toNode.isSameNode&&toNode.isSameNode(morphedNode)){return}morphEl(morphedNode,toNode,childrenOnly);if(keyedRemovalList){for(var i=0,len=keyedRemovalList.length;i<len;i++){var elToRemove=fromNodesLookup[keyedRemovalList[i]];if(elToRemove){removeNode(elToRemove,elToRemove.parentNode,false)}}}}if(!childrenOnly&&morphedNode!==fromNode&&fromNode.parentNode){if(morphedNode.actualize){morphedNode=morphedNode.actualize(fromNode.ownerDocument||doc)}fromNode.parentNode.replaceChild(morphedNode,fromNode)}return morphedNode}}var morphdom=morphdomFactory(morphAttrs);return morphdom});
(function(){

function esc(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function look(path,scope){var o=scope;var ps=path.split('.');for(var i=0;i<ps.length;i++){if(o==null)return undefined;o=o[ps[i]];}return o;}
function interp(str,scope,H){
  str=str.replace(/onClick="\{\{\s*([\w.]+)\s*\}\}"/g,function(m,p){var f=look(p,scope);H.push(f);return 'data-act="'+(H.length-1)+'"';});
  return str.replace(/\{\{\s*([\w.]+)\s*\}\}/g,function(m,p){return esc(look(p,scope));});
}
function closeIdx(str,from,tag){
  var depth=1,i=from,open='<'+tag,close='</'+tag+'>';
  while(depth>0){var a=str.indexOf(open,i),b=str.indexOf(close,i);if(b<0)throw new Error('unclosed '+tag);
    if(a>=0&&a<b){depth++;i=a+open.length;}else{depth--;i=b+close.length;if(depth===0)return b;}}
}
function render(str,scope,H){
  var out='',i=0;
  while(true){
    var a=str.indexOf('<sc-for',i),b=str.indexOf('<sc-if',i);
    var n=(a<0)?b:(b<0?a:Math.min(a,b));
    if(n<0){out+=interp(str.slice(i),scope,H);break;}
    out+=interp(str.slice(i,n),scope,H);
    var tag=(n===a)?'sc-for':'sc-if';
    var gt=str.indexOf('>',n);var head=str.slice(n,gt+1);
    var end=closeIdx(str,gt+1,tag);var inner=str.slice(gt+1,end);
    if(tag==='sc-for'){
      var list=look(/list="\{\{\s*([\w.]+)\s*\}\}"/.exec(head)[1],scope)||[];var as=/as="(\w+)"/.exec(head)[1];
      for(var k=0;k<list.length;k++){var s=Object.assign({},scope);s[as]=list[k];out+=render(inner,s,H);}
    }else{
      if(look(/value="\{\{\s*([\w.]+)\s*\}\}"/.exec(head)[1],scope))out+=render(inner,scope,H);
    }
    i=end+tag.length+3;
  }
  return out;
}

var comp,handlers=[],root,mounted=false,TPL='';
var SLOTS={'Photo｜海・ジャーナリング':'hero','Photo｜MARIKA':'marika','Photo｜ライブセッション':'live','Photo｜交流会':'meetup','Screenshot｜コミュニティの画面（Circle）':'circle'};
function DCLogic(){this.state={};this.props={enFont:'times',headFont:'sans'};}
DCLogic.prototype.setState=function(p){this.state=Object.assign({},this.state,p);if(mounted)paint();};
const FEATURES = [{"n": "01", "en": "Live lectures", "jp": "テーマ別のライブセッション", "lead": "毎月のテーマを、​ライブで深める。", "body": "月ごとのテーマに沿って開催されるライブセッション（3月からは毎月第1土曜・1時間半）​と、​月一回のグループコーチング。参加できなかった回も、ご自身のプランの回はアーカイブでいつでも何度でも視聴できます。", "premium": false, "photo": "ライブセッション"}, {"n": "02", "en": "Expert sessions", "jp": "専門家による特別セッション", "lead": "知らなかった視点に、出会う。", "body": "心理学、​キャリア、​ウェルネス。​人生をデザインするヒントを持つ専門家・講師を招いた特別講義を、​3ヶ月に1回開催します。", "premium": false, "photo": "専門家セッション"}, {"n": "03", "en": "Workbook library", "jp": "永久保存のワークシート", "lead": "書くことで、自分がわかる。", "body": "The Reset Guide、Find Your IKIGAI、Affirmation Worksheet、価値観ワーク、強み発掘ワーク、マンダラチャート、ビジョンボードの作り方など。在籍中にダウンロードして、ずっと使えます。", "premium": false, "photo": "ワークシート"}, {"n": "04", "en": "Challenge room", "jp": "チャレンジ部屋", "lead": "一人では続かないことも、仲間となら。", "body": "毎月ひとつのテーマを決めて、メンバー同士で応援し合いながら実践します。続けにくい習慣も、楽しみながら自分のものに。", "premium": false, "photo": "チャレンジ"}, {"n": "05", "en": "Offline meetups", "jp": "メンバー限定オフライン交流会", "lead": "画面の外でも、人生を語り合う。", "body": "書く・話す・身体を動かす。こういう場だからこそ話せる、人生の話がある。メンバー同士で直接会える交流会を、不定期で開催します。オンラインストアの全アイテム10%OFFクーポンも、在籍中ずっと使えます。", "premium": false, "photo": "交流会"}, {"n": "06", "en": "Business course", "jp": "ビジネス・副業・起業の講座", "lead": "好きなことを、仕事と収入に。", "body": "「自分は誰の役に立てるのか」「あなただから、と選ばれるには」。ペルソナ設定シートや商品コンセプト設計シートを使いながら、好きなことを仕事と収入につなげる方法を学びます。", "premium": true, "photo": "ビジネス講座"}, {"n": "07", "en": "Group coaching", "jp": "グループコーチング", "lead": "月に一度、本気の壁打ち。", "body": "仕事やビジネスの壁打ち、​経済的自立についての学びも含めて、​月1回、コーチにリアルな悩みをその場で相談できる時間です。", "premium": true, "photo": "グループコーチング"}];
const FAQS = [{"q": "どんな​方が​参加していますか？", "a": "20〜40代の​女性を​中心に、​会社員の​方、​個人で​事業を​されている​方、​ご自身で​会社を​経営されている​方など、​さまざまな​方に​ご参加いただいています。​「自分の​人生を​自分で​切り​拓きたい」と​いう​想いを​お持ちの​方を​歓迎しています。"}, {"q": "住んでいる​場所は​関係ありますか？", "a": "ライブや​特別講義は​オンラインで​行う​ため、​お住まいの​地域を​問わず​ご参加いただけます。​海外から​ご参加の​メンバーも​いらっしゃいます。"}, {"q": "目標が​まだ​はっきりしていなくても​大丈夫ですか？", "a": "はい、​問題ございません。​ワークブックと​仲間との​対話を​通じて、​ご自身の​大切に​したい​ことから​整理していきます。​目標を​見つける​ところから​始めていただけます。"}, {"q": "大人数で​話すのが​苦手です。", "a": "聞くだけの​ご参加も​もちろん​歓迎です。​ただ、​同じ​学びを​持つ​仲間と​話す​ことで​新たな​視点が​得られたり、​コミュニティの​価値を​より​実感して​いただけます。​新しい​挑戦の​一歩として、​ぜひ​お話し​しましょう。​もちろん​強制では​ありませんので、​お好きな​形で​ご参加ください。"}, {"q": "ライブに​参加できない​場合は​どうなりますか？", "a": "アーカイブを​いつでも​ご視聴いただけます。​ワークブックも、​ご自身の​ペースで​進めていただけます。"}, {"q": "入会金は​いつ​お支払いしますか？", "a": "ご入会時に​一度だけ、​33,000円を​お支払いいただきます。​更新時には​かかりません。​入会金には、​ワークシートの​教材一式が​含まれます​（経済的自立の​ワークは​Premiumメンバー限定です）。※一度​退会してから​再入会される​場合は、​再度​入会金が​かかりますので​ご注意ください。"}, {"q": "お支払い​方法を​教えてください。", "a": "クレジットカード（またはPayPal）でのお支払いとなります。現在、​銀行振込には​対応しておりません。"}, {"q": "解約したい​場合は、​どうすればよいですか？", "a": "自動更新の​停止​（解約）は、​次回更新日の​7日前までに​お手続きいただけます。​コミュニティプラットフォーム内の​DMにて、​Life Design Club 運営事務局まで​「解約希望」の​旨を​直接ご連絡ください。"}, {"q": "返金は​できますか？", "a": "オンラインで​提供する​コンテンツと​コミュニティと​いう​性質上、​当社の​事情で​サービスを​ご提供できない​場合を​除き、​お客様の​ご都合に​よる​返金は​承って​おりません。​内容を​ご確認の​うえ、​お申し込みください。"}];
const FAQS_RN = [{"q": "継続しない​場合は、​どうなりますか？", "a": "2027年1月31日で​ご利用終了と​なります。​自動で​更新・​請求される​ことは​ありません。​ワークシート・アーカイブ・コミュニティへの​アクセスも​同日で​終了します。"}, {"q": "どんな​方が​参加していますか？", "a": "20〜40代の​女性を​中心に、​会社員の​方、​個人で​事業を​されている​方、​ご自身で​会社を​経営されている​方など、​さまざまな​方に​ご参加いただいています。​「自分の​人生を​自分で​切り​拓きたい」と​いう​想いを​お持ちの​方を​歓迎しています。"}, {"q": "住んでいる​場所は​関係ありますか？", "a": "ライブや​特別講義は​オンラインで​行う​ため、​お住まいの​地域を​問わず​ご参加いただけます。​海外から​ご参加の​メンバーも​いらっしゃいます。"}, {"q": "目標が​まだ​はっきりしていなくても​大丈夫ですか？", "a": "はい、​問題ございません。​ワークブックと​仲間との​対話を​通じて、​ご自身の​大切に​したい​ことから​整理していきます。​目標を​見つける​ところから​始めていただけます。"}, {"q": "大人数で​話すのが​苦手です。", "a": "聞くだけの​ご参加も​もちろん​歓迎です。​ただ、​同じ​学びを​持つ​仲間と​話す​ことで​新たな​視点が​得られたり、​コミュニティの​価値を​より​実感して​いただけます。​新しい​挑戦の​一歩として、​ぜひ​お話し​しましょう。​もちろん​強制では​ありませんので、​お好きな​形で​ご参加ください。"}, {"q": "ライブに​参加できない​場合は​どうなりますか？", "a": "アーカイブを​いつでも​ご視聴いただけます。​ワークブックも、​ご自身の​ペースで​進めていただけます。"}, {"q": "継続メンバーも、​入会金は​かかりますか？", "a": "継続メンバーの​方は、​入会金​（33,000円）が​免除と​なります。​2027年1月31日までに​継続の​お申し込みを​いただいた​方への​特典です。​一度​ご利用を​終了された​あとに​再入会される​場合は、​入会金が​かかります。"}, {"q": "お支払い​方法を​教えてください。", "a": "クレジットカード（またはPayPal）でのお支払いとなります。現在、​銀行振込には​対応しておりません。"}, {"q": "解約したい​場合は、​どうすればよいですか？", "a": "自動更新の​停止​（解約）は、​次回更新日の​7日前までに​お手続きいただけます。​コミュニティプラットフォーム内の​DMにて、​Life Design Club 運営事務局まで​「解約希望」の​旨を​直接ご連絡ください。"}, {"q": "返金は​できますか？", "a": "オンラインで​提供する​コンテンツと​コミュニティと​いう​性質上、​当社の​事情で​サービスを​ご提供できない​場合を​除き、​お客様の​ご都合に​よる​返金は​承って​おりません。​内容を​ご確認の​うえ、​お申し込みください。"}];
const ABOUT = [{"en": "Mission", "jp": "私たちの​ミッション", "d": "あなたの​「心から​生きたい​人生を​実現させる」ことが、​私たちの​ミッションです。​なんとなく​生きる​人生ではなく、​自らの​手で​人生を​切り拓く​生き方へ。​自分らしい​人生を​生きる​ための​インスピレーション、​きっかけを​届けています。"}, {"en": "Why", "jp": "なぜ、​やっているのか", "d": "Life Design Clubは、​代表MARIKAの​実体験から​生まれました。​自分の​本音や、​どう​生きたいかが​見えなくなっていた​時期。​大切な​人との​別れ、​将来や​キャリアへの​迷いや​不安。​希望を​見失った​中で​支えになったのが、​言葉や​対話の​力、​書くこと、​自分を​深く​知ること、​そして​「自分の心に従う」と​決めることでした。​SNSでの​発信活動を​する中で​寄せられた​多くの​ご相談から、​同じ​迷いを​抱える​方が​大勢​いることを​知り、​自身を​支えてくれた​考え方や​ツールを、​わかりやすい​形で​届けたいと​考えました。​一度きりの​人生。​誰もが、​自分らしい​人生を​生きていい。​その​想いが、​すべての​原点です。"}, {"en": "What", "jp": "なにを、​届けているのか", "d": "言葉で、​背中を​押す。​モノで、​日々を​支える。​コミュニティで、​人生を​動かす。​Life Design Clubが​お届けしているのは、​この3つです。​一歩を​踏み出す​勇気をくれる​言葉や、​自分の​人生と​向き合う​時間に​寄り添う​ノートや​カード、​挑戦を​応援し合える​コミュニティ。​そのすべては​「自分の人生を生きる」と​決めた​あなたが、​今日から​動き出すために​あります。"}, {"en": "For", "jp": "どんな​方に、​届いているのか", "d": "20〜40代を​中心に​「自分らしく​生きたい」​「今の​人生を​変えたい」と​感じている​方々に​ご支持​いただいています。​これまで​Life Design Clubの​プロダクトを​手に取って​くださった方や、​全国から​コミュニティイベントに​ご参加​くださった方から、​「このブランドに​出会ってよかった」​「生き方を​変える​きっかけになった」​「あの時の​おかげで​救われた」​という​お声を​たくさん​いただいております。"}];
const DEADLINES = [{"at": "2026-12-26T00:00:00+09:00", "label": "2026年12月26日（土）0:00 先行入会受付スタート"}];
const NEXT = [{"date": "1/9", "tag": "1月｜自由に生きる", "theme": "1月｜自由に​生きる", "en": "基準値", "title": "生き方の​基準値を​上げる🚀", "pts": ["2026年を​振り返る", "今の​基準値に​気づく", "2027年の​新しい​基準を​決める"], "ws": ["02 1年の振り返り"]}, {"date": "1/23", "tag": "Premium限定", "theme": "1月｜自由に​生きる", "en": "GREAT LIFE", "title": "一度しかない​人生を​最高の​人生に​する​方法🪄", "pts": ["『GREAT LIFE』の​100の​方法から​TOP10を​紹介", "人生を​小さくしている​「見えない​設定」に​気づく", "恐れや​不安を、​前に​進む​力に​変える​考え方", "「知っている」を​「やっている」に​変える​今週の​一歩を​決める​ワーク"], "ws": ["01 リセット・ガイド"]}, {"date": "2/6", "tag": "2月｜セルフラブ", "theme": "2月｜セルフラブ", "en": "セルフラブ", "title": "セルフラブ：​過去の​わたしを​抱きしめよう🫂", "pts": ["自分を​大切に​するということ", "自分に​「愛しているよ」と​伝える", "幼少期・​10代・​20代と​さかのぼって、​過去の​わたしを​抱きしめる"], "ws": ["03 ライフジャーニー・マップ", "11 アファメーション・ワークシート"]}, {"date": "2/20", "tag": "2月｜セルフラブ", "theme": "2月｜セルフラブ", "en": "設計図", "title": "自分を​大切にする​「豊かな​人生の​設計図」を​描く🗺️", "pts": ["人生の​8分野から​理想の​1年を​描く", "季節ごとに​逆算", "今月の​一歩に​落とし込む"], "ws": ["07 ライフデザイン・マップ"]}, {"date": "3/6", "tag": "3月｜動き出す", "theme": "3月｜動き出す", "en": "夢と目標", "title": "最高な​人生に​するための​「夢と​目標」の​描き方🎨", "pts": ["夢と​目標の​違い", "なりたい姿・​なりたくない姿", "一年後から​逆算する​目標の​立て方"], "ws": ["08 目標設定シート", "09 マンダラチャート"]}, {"date": "4/3", "tag": "4月｜根を張る", "theme": "4月｜根を​張る", "en": "価値観", "title": "自分の​価値観を​知り、​ブレない​生き方を​する💎", "pts": ["自分の​価値観を​知る​ワーク", "これまでを​振り返り、​違和感の​あるものに​気づく", "手放すものと、​大切に​していくものを​決める"], "ws": ["04 価値観ワーク"]}];
const ARCH = [{"date": "8/8", "tag": "アーカイブ", "theme": "2026年8月", "en": "10の共通点", "title": "人生を​変え、​成功を​収めてきた​人たちの​10の​共通点", "pts": ["人生を​変えてきた​人たちの​10の​共通点", "今の​自分に​必要な​ものの​自己診断", "理想の​自分を​言葉に​する​実践ワーク"]}, {"date": "9/19", "tag": "アーカイブ", "theme": "9月｜リセット＆新たな基準値", "en": "ビジョンボード", "title": "目標を​叶える​ビジョンボードの​作り方", "pts": ["理想の​未来を、​目に​見える​形に​する​ビジョンボードの​作り方"]}, {"date": "10/3", "tag": "アーカイブ", "theme": "10月｜新しい自分を生きる", "en": "脳と意識", "title": "思考と​感情を​使って、​現実を​書き換える​方法", "pts": ["なぜ、​人は​変われないのか", "脳は、​何歳からでも​書き換えられる", "新しい​自分を​生きる、​毎朝の​4つの​ステップ"]}, {"date": "10/17", "tag": "アーカイブ", "theme": "10月｜新しい​自分を​生きる", "en": "すでに、持っている", "title": "あなたは、​すでに​持っている。", "pts": ["アイデンティティから​現実を​変える​考え方", "想定の​法則 4つの​ステップ", "宣言​「私は、​すでに​＿＿である」"]}, {"date": "11/14", "tag": "アーカイブ", "theme": "11月｜動いて、叶える", "en": "行動力", "title": "圧倒的に​行動できるように​なる​仕組みと​マインドセット", "pts": ["動けなく​なる​4つの​理由", "行動できるように​なる​5つの​ステップ", "今週の​「最初の​一歩」を​決める​ワーク"]}];
const LESSONS = [{"label": "レッスン 1", "no": "01", "title": "人生を​デザインするとは", "kicker": "人生は、​自分で​つくっていける", "body": "人生を​デザインするとは、​起きる​ことを​待つのではなく、​どう​生きたいかを​自分で​決めて、​形に​していく​ことです。\n完璧な​計画は​いりません。​思い描いて、​小さく​試して、​合わなければ直す。​その​繰り返しで、​人生は​少し​ずつ​自分の​ものになっていきます。\n大切なのは、​「どうせ無理」ではなく​「どうしたい？」から​始める​ことです。", "pts": [{"k": "ポイント", "t": "正解を​探すより、​まず​「本当は​どうしたい？」と​自分に​聞く"}, {"k": "ポイント", "t": "大きく変えなくていい。​今日の小さな選択から変えられる"}], "work": true, "q": "もし​何でも​叶うとしたら、​1年後どんな​毎日を​送っていたい？", "ph": "例：朝は海辺を散歩して、好きな仕事を自分のペースでしている。"}, {"label": "レッスン 2", "no": "02", "title": "自分を​大切に​する", "kicker": "セルフラブは、​自分との​関係づくり", "body": "自分を​大切に​するとは、​ただ​甘やかす​ことではありません。\n自分の​気持ちに​気づき、​自分との​約束を​守り、​自分の​最大の​味方で​いる​ことです。\n人生は、​自分が​自分を​どのように​扱うかが、​そのまま​反映されます。​自分を​後回しに​していると、​やりたいことも​後回しに​なっていきます。\nいちばん長く​一緒に​いる​相手は、​自分です。​その​関係から​整えることで、​人生が​変わり​始めます。", "pts": [{"k": "試してみる", "t": "大切な​友人に​かける​言葉を、​そのまま​自分に​かけてみる"}, {"k": "試してみる", "t": "1日に​5分、​自分の​ためだけの​時間を​予定に​入れる"}], "work": true, "q": "今日、​自分を​大切に​する​ために​できる​小さな​ことは？ ひとつ​書いてみよう。", "ph": "例：寝る前の10分、スマホを置いてお茶を飲む。"}, {"label": "レッスン 3", "no": "03", "title": "夢と​目標の​見つけ方", "kicker": "ワクワクは、​進む方向を​教えてくれる", "body": "夢や​目標は、​頭で​考えて​探す​ものではなく、​心が​動いた​瞬間から​見つかる​もの。\n時間を​忘れて​夢中に​なった​こと。​誰かを​見て​「いいな」と​感じた​こと。​子どもの​頃に​好きだった​こと。​ヒントは​たくさんの​場面に​隠されています。\nあなたが​やってみたい、​ワクワクする​ことは​何ですか？​それを​一つ​試してみましょう。​すると、​次の​「やってみたい」が​見えてきます。", "pts": [{"k": "ヒント", "t": "「うらやましい」は、​自分も​本当は​やりたい​ことの​サイン"}, {"k": "ヒント", "t": "できるかどうかの​前に、​「制限が​なかったら​何を​するか」を​書いてみる"}], "work": true, "q": "最近、​心が​動いた​瞬間は？ ​そこから​生まれた​「やってみたい」を​ひとつ​書いてみよう。", "ph": "例：友人の個展を見て、また絵を描いてみたくなった。"}];
class Component extends DCLogic {
componentDidMount() { this.timer = setInterval(() => this.setState({ now: Date.now() }), 1000); this.initReveal(); }
initReveal() {
if (!('IntersectionObserver' in window)) return;
const roots = Array.prototype.slice.call(document.querySelectorAll('[data-rv-root]'));
const els = [];
const tag = (el, d, from, t) => { el.classList.add('rv'); if (d) el.style.setProperty('--d', d); if (from) el.style.setProperty('--from', from); if (t) el.style.setProperty('--t', t); els.push(el); };
roots.forEach((root) => {
if (root.classList.contains('rvon')) return;
Array.prototype.slice.call(root.querySelectorAll('[data-rv-el]')).forEach((el) => tag(el, el.getAttribute('data-d'), el.getAttribute('data-from'), el.getAttribute('data-t')));
Array.prototype.slice.call(root.querySelectorAll('section')).forEach((sec) => {
if (sec.hasAttribute('data-rv-manual')) return;
const box = sec.firstElementChild;
if (!box) return;
Array.prototype.slice.call(box.children).forEach((ch) => {
const kids = Array.prototype.slice.call(ch.children);
const isGrid = getComputedStyle(ch).display === 'grid' || ch.classList.contains('rail');
if (isGrid && kids.length > 1 && kids.length < 13) { kids.forEach((k, i) => tag(k, (Math.min(i, 5) * 0.12).toFixed(2) + 's')); }
else if (ch.classList.contains('head') || ch.classList.contains('big') || ((ch.tagName === 'H2' || ch.tagName === 'P') && ch.querySelector('.ph'))) { (ch.classList.contains('head') ? Array.prototype.slice.call(ch.children) : [ch]).forEach((el, i) => { if (!el.classList.contains('rv')) tag(el, (Math.min(i, 6) * 0.12).toFixed(2) + 's'); }); } else { tag(ch); }
});
});
Array.prototype.slice.call(root.querySelectorAll('[data-rv-seq]')).forEach((el) => { el.classList.add('rv'); el.style.setProperty('--d', '0s'); el.style.setProperty('--t', el.getAttribute('data-t') || '.7s'); if (el.getAttribute('data-from')) el.style.setProperty('--from', el.getAttribute('data-from')); });
Array.prototype.slice.call(root.querySelectorAll('[data-rv-lines]')).forEach((box) => { Array.prototype.slice.call(box.children).forEach((u, i) => tag(u, (Math.min(i, 8) * 0.12).toFixed(2) + 's')); });
root.classList.add('rvon');
});
this.io = new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); this.io.unobserve(e.target); const t0 = e.target; setTimeout(() => t0.classList.add('rvd'), 3200); } }); }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
setTimeout(() => els.forEach((e) => this.io.observe(e)), 200);
setTimeout(() => { Array.prototype.slice.call(document.querySelectorAll('[data-rv-seqbox]')).forEach((box) => { const items = Array.prototype.slice.call(box.querySelectorAll('[data-rv-seq]')); const io2 = new IntersectionObserver((es) => { es.forEach((e) => { if (!e.isIntersecting) return; io2.unobserve(box); items.forEach((it, i) => setTimeout(() => { it.classList.add('in'); setTimeout(() => it.classList.add('rvd'), 3200); }, i * 700)); }); }, { threshold: 0.15, rootMargin: '0px 0px -12% 0px' }); io2.observe(box); }); }, 200);
}
componentWillUnmount() { clearInterval(this.timer); if (this.io) this.io.disconnect(); }
renderVals() {
const st = this.state || {};
const y = false;
const of = st.openF || {};
const oq = st.openQ || {};
const base = 'min-height:40px;padding:0 clamp(10px,3.4cqw,20px);border:none;border-radius:999px;font-family:inherit;font-size:clamp(11px,3.1cqw,13px);font-weight:600;letter-spacing:0.02em;cursor:pointer;white-space:nowrap;transition:background .35s,color .35s,box-shadow .35s;';
const on = base + 'background:#FFFFFF;color:#1D2B33;box-shadow:0 1px 4px rgba(29,43,51,.2)';
const off = base + 'background:transparent;color:#56636B';
const now = st.now || Date.now();
const RN = (window.LDC_LP || {}).mode === 'renewal';
const DL = RN ? [{ at: '2027-01-31T23:59:59+09:00', label: '継続のお申し込み締切：2027年1月31日（日）23:59' }] : DEADLINES;
const next = DL.find(d => new Date(d.at).getTime() > now);
let cd = { open: false, closed: true, label: '', d: '00', h: '00', m: '00', s: '00' };
if (next) {
const diff = Math.max(0, new Date(next.at).getTime() - now);
const p = (n) => String(n).padStart(2, '0');
cd = { open: true, closed: false, label: next.label, d: p(Math.floor(diff / 86400000)), h: p(Math.floor(diff / 3600000) % 24), m: p(Math.floor(diff / 60000) % 60), s: p(Math.floor(diff / 1000) % 60) };
}
const NY = new Date('2027-01-01T00:00:00+09:00').getTime();
const liveAt = (x) => new Date('2027-' + x.date.split('/').map((v) => v.padStart(2, '0')).join('-') + 'T10:00:00+09:00').getTime();
const nl = (!RN && !cd.open && now >= NY) ? NEXT.find((x) => (x.tag || '').indexOf('Premium限定') < 0 && liveAt(x) > now) : null;
const lv = { on: !!nl, d: '00', h: '00', m: '00', s: '00', note: '' };
if (nl) {
const ld = liveAt(nl) - now, q = (n) => String(n).padStart(2, '0');
const [lm, ldd] = nl.date.split('/');
lv.d = q(Math.floor(ld / 86400000)); lv.h = q(Math.floor(ld / 3600000) % 24); lv.m = q(Math.floor(ld / 60000) % 60); lv.s = q(Math.floor(ld / 1000) % 60);
lv.note = lm + '月' + ldd + '日（土）10:00〜｜' + nl.title.replace(/[\u200b\ufe0f]/g, '').replace(/[\u{1F000}-\u{1FFFF}]/gu, '');
}
const ctab = st.ctab || 'next';
const clist = ctab === 'next' ? NEXT : ARCH;
const csel = Math.min(st.csel || 0, clist.length - 1);
const ctb = 'min-height:44px;padding:0 20px;border:none;border-radius:999px;font-weight:600;font-family:inherit;font-size:13px;letter-spacing:0.06em;cursor:pointer;transition:background .35s ease,color .35s ease,box-shadow .35s ease;';
const crow = 'display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;min-height:72px;padding:14px 20px;border-radius:20px;font-family:inherit;cursor:pointer;transition:background .35s ease,color .35s ease,box-shadow .35s ease;';
const cc = clist[csel];
const cop = st.cop || {};
const lstep = Math.min(st.lstep || 0, LESSONS.length - 1);
const lpill = 'min-height:42px;padding:0 clamp(12px,4cqw,20px);white-space:nowrap;border-radius:999px;font-family:inherit;font-size:clamp(12px,3.2cqw,13px);font-weight:600;letter-spacing:0.04em;cursor:pointer;transition:background .35s ease,color .35s ease,box-shadow .35s ease;';
const fM = "'Shippori Mincho','Hiragino Mincho ProN','Yu Mincho',serif";
const fS = "'Hiragino Sans','Hiragino Kaku Gothic ProN','Noto Sans JP',sans-serif";
const hm = this.props.headFont || 'sans';
const ef = this.props.enFont === 'playfair' ? ";--ef:'Playfair Display','Instrument Serif',Georgia,serif;--el:-0.015em" : (this.props.enFont === 'instrument' ? ";--ef:'Instrument Serif',Georgia,serif;--el:0" : ";--ef:'Times New Roman',Times,serif;--el:0");
const hf = (hm === 'mincho' ? "--hf:" + fM + ";--hw:500;--hl:0.06em" : "--hf:" + fS + ";--hw:600;--hl:-0.01em") + (hm === 'sans' ? ";--xf:" + fS + ";--xw:600;--xl:-0.01em" : ";--xf:" + fM + ";--xw:500;--xl:0.06em") + ef;
return {
joinLabel: now >= new Date('2026-12-26T00:00:00+09:00').getTime() ? 'コミュニティに入る' : 'プランを見る',
openChip: cd.open ? '2026年12月26日 先行入会受付スタート' : (now < new Date('2027-01-01T00:00:00+09:00').getTime() ? '先行入会受付中' : '入会受付中'),
cdSecStyle: (cd.open || !RN) ? 'padding-top:clamp(40px,5cqw,64px);padding-bottom:clamp(40px,5cqw,64px);text-align:center' : 'display:none',
cdLabel: cd.open ? '12月26日（土）0:00 先行入会受付スタート！' : (now < NY ? '＼ 2027年メンバー 先行受付中 ／' : '2027年メンバー'),
      cdHead: cd.open ? '入会受付スタートまで、\u200bあと' : (now < NY ? 'コミュニティ、\u200bオープンしました！' : '今日から、\u200b2027年を始めよう。'),
cdSubStyle: lv.on ? 'font-size:14px;color:#BFD8D2' : 'display:none',
cdNoteStyle2: lv.on ? 'font-size:13px;color:#BFD8D2;margin-top:-14px' : 'display:none',
cdNote2: lv.note,
cdx: lv.on ? lv : cd,
cdGridStyle: (cd.open || lv.on) ? 'display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;width:100%;max-width:520px' : 'display:none',
cdNoteStyle: cd.open ? 'font-size:13px;color:#BFD8D2' : 'display:none',
stdHref: (window.LDC_LP || {})[y ? 'stdYear' : 'std'] || '#plans',
preHref: (window.LDC_LP || {})[y ? 'preYear' : 'pre'] || '#plans',
legalHref: (window.LDC_LP || {}).legal || '/policies/legal-notice',
companyHref: (window.LDC_LP || {}).company || '/pages/about',
fontVars: hf,
lsteps: LESSONS.map((x, i) => ({ label: x.label, on: i === lstep ? 'true' : 'false', pick: () => this.setState({ lstep: i, lread: false, lwrite: false }), style: lpill + (i === lstep ? 'background:#FFFFFF;color:#1D2B33;border:none;box-shadow:0 1px 4px rgba(29,43,51,.2)' : 'background:transparent;color:#56636B;border:none') })),
les: LESSONS[lstep],
lanim: 'animation:lf' + lstep + ' 1.1s ease both',
lqs: LESSONS.map((x, i) => ({ q: x.q, ph: x.ph, st: i === lstep ? 'display:flex;flex-direction:column;gap:8px;padding-bottom:14px' : 'display:none' })),
bodyStyle: 'font-size:clamp(15px,1.5cqw,17px);line-height:2;white-space:pre-line;color:#33424A;overflow:hidden;transition:max-height .7s cubic-bezier(.28,.11,.32,1),-webkit-mask-image .5s ease;' + (st.lread ? 'max-height:60em' : 'max-height:8em;-webkit-mask-image:linear-gradient(#000 60%,transparent);mask-image:linear-gradient(#000 60%,transparent)'),
readCls: st.lread ? 'acc on' : 'acc',
writeCls: st.lwrite ? 'acc on' : 'acc',
lswStyle: 'transition:padding .55s cubic-bezier(.28,.11,.32,1),background-color .45s ease;' + (st.lwrite ? '' : 'background:transparent;padding:0'),
closeWrite: () => this.setState({ lwrite: false }),
lreadOn: st.lread ? 'true' : 'false',
readLabel: st.lread ? '閉じる' : '続きを読む ›',
toggleRead: () => this.setState({ lread: !st.lread }),
openWrite: () => this.setState({ lwrite: true }),
writeBtnStyle: st.lwrite ? 'display:none' : 'flex:1 1 0;min-width:0;box-sizing:border-box;min-height:50px;padding:0 16px;border-radius:999px;border:1px solid #DDE2DF;background:#FFFFFF;color:#1D2B33;font-family:inherit;font-size:14px;font-weight:600;cursor:pointer',
lesNext: () => this.setState({ lstep: (lstep + 1) % LESSONS.length, lread: false, lwrite: false }),
lesNextLabel: lstep === LESSONS.length - 1 ? 'もう一度はじめから' : '次へ進む',
pickNext: () => this.setState({ ctab: 'next', csel: 0, cop: null }),
pickArch: () => this.setState({ ctab: 'arch', csel: 0, cop: null }),
nextStyle: ctab === 'next' ? on : off,
archStyle: ctab === 'arch' ? on : off,
citems: clist.map((x, i) => { const o = !!cop[i]; return { date: x.date, tag: (x.tag || '').indexOf('｜') >= 0 ? '' : x.tag, title: x.title, on: o ? 'true' : 'false', pick: (ev) => { const box = ev && ev.currentTarget && ev.currentTarget.closest ? ev.currentTarget.closest('.ci') : null; const grid = box ? box.parentElement : null; const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; if (!grid || calm || !box.animate) { this.setState({ cop: { ...cop, [i]: !o } }); return; } const els = Array.prototype.slice.call(grid.querySelectorAll('.ci')); const before = els.map((e) => e.getBoundingClientRect()); grid.classList.add('ciflip'); this.setState({ cop: { ...cop, [i]: !o } }); requestAnimationFrame(() => requestAnimationFrame(() => { const D = 620, E = 'cubic-bezier(.32,.72,0,1)'; els.forEach((e, k) => { if (!e.isConnected) return; const r = e.getBoundingClientRect(), p = before[k]; const dx = p.left - r.left, dy = p.top - r.top; if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(p.width - r.width) < 1 && Math.abs(p.height - r.height) < 1) return; e.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)', width: p.width + 'px', height: p.height + 'px', overflow: 'hidden', zIndex: e === box ? 2 : 1 }, { transform: 'translate(0,0)', width: r.width + 'px', height: r.height + 'px', overflow: 'hidden', zIndex: e === box ? 2 : 1 }], { duration: D, easing: E }); }); const inner = box.querySelector('.acc'); if (inner && !o) inner.animate([{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1 }], { duration: D + 120, easing: 'ease' }); setTimeout(() => grid.classList.remove('ciflip'), D + 40); })); }, cls: o ? 'acc on' : 'acc', bstyle: 'position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:6px;width:100%;box-sizing:border-box;padding:16px 16px 16px;background:none;border:none;font-family:inherit;cursor:pointer;text-align:left;' + (o ? 'min-height:0' : 'min-height:178px'), pts: x.pts.map((t, k) => ({ n: '0' + (k + 1), t: t })), ws: (x.ws || []).map((w) => ({ n: w.slice(0, 2), t: w.slice(3) })), wsStyle: (x.ws && x.ws.length) ? 'display:flex;flex-direction:column;gap:6px;margin-top:18px' : 'display:none', signStyle: 'display:inline-block;flex:none;font-size:26px;font-weight:300;line-height:1;color:#3F6763;transition:transform .45s cubic-bezier(.28,.11,.32,1);' + (o ? 'transform:rotate(45deg)' : ''), style: 'width:100%;box-sizing:border-box;border-radius:20px;transition:background .35s ease,border-color .35s ease;' + (o ? 'grid-column:1/-1;background:#FFFFFF;border:1px solid #1D2B33' : 'background:transparent;border:1px solid #D5DBD8') }; }),
ccur: { date: cc.date, en: cc.en, title: cc.title, theme: cc.theme, pts: cc.pts.map((t, i) => ({ n: '0' + (i + 1), t: t })) },
cd: cd,
clabel: ctab === 'next' ? 'ライブセッション｜これから' : 'ライブセッション｜アーカイブ',
access: y ? '12ヶ月ごとに自動更新' : '半年ごとに自動更新',
features: FEATURES.map((f, i) => ({ ...f, open: !!of[i], sign: of[i] ? '−' : '+', label: of[i] ? '閉じる' : '続きを読む', toggle: () => this.setState({ openF: { ...of, [i]: !of[i] } }) })),
abouts: ABOUT.map((f, i) => ({ ...f, open: !!(st.openA || {})[i], cls: (st.openA || {})[i] ? 'acc on' : 'acc', sign: (st.openA || {})[i] ? '−' : '+', label: (st.openA || {})[i] ? '閉じる' : '読む', toggle: () => this.setState({ openA: { ...(st.openA || {}), [i]: !(st.openA || {})[i] } }) })),
faqs: (RN ? FAQS_RN : FAQS).map((f, i) => ({ ...f, open: !!oq[i], sents: (f.a.match(/[^。]+。?/g) || [f.a]).map((t, k) => ({ t: t, st: 'transition-delay:' + (0.2 + k * 0.3).toFixed(2) + 's' + (t.charAt(0) === '※' ? ';display:block;margin-top:1em' : '') })), cls: oq[i] ? 'acc on' : 'acc', signStyle: 'display:inline-block;font-size:26px;font-weight:300;line-height:1;color:#3F6763;transition:transform .45s cubic-bezier(.28,.11,.32,1);' + (oq[i] ? 'transform:rotate(45deg)' : ''), toggle: () => this.setState({ openQ: { ...oq, [i]: !oq[i] } }) })),
isYear: y,
pickYear: () => this.setState({ billing: 'year' }),
pickMonth: () => this.setState({ billing: 'month' }),
yearBtnStyle: y ? on : off,
monthBtnStyle: y ? off : on,
toggleNote: y ? '1年分を​まとめて​お支払い。​12ヶ月ごとに​自動更新されます。' : '半年ごとに​自動更新されます。',
stdPrice: y ? '¥66,000' : '¥5,500',
stdUnit: y ? '年一括 ' : '月あたり ',
stdDay: y ? '12ヶ月ごとに自動更新' : '半年ごとに ¥33,000・自動更新',
stdSub: y ? '月あたり ¥5,500・12ヶ月分' : '半年ごとに自動更新',
stdFirst: y ? '初回お支払い ¥99,000（入会金込み）' : '初回お支払い ¥66,000（入会金込み）',
stdPill: RN ? '半年ごとの更新【入会金なし】' : '半年ごとの更新【入会金33,000円】',
prePrice: y ? '¥132,000' : '¥11,000',
preUnit: y ? '年一括 ' : '月あたり ',
preSub: y ? '月あたり ¥11,000・12ヶ月分' : '半年ごとに自動更新',
preFirst: y ? '初回お支払い ¥165,000（入会金込み）' : '初回お支払い ¥99,000（入会金込み）',
preDay: y ? '12ヶ月ごとに自動更新' : '半年ごとに ¥66,000・自動更新',
prePill: RN ? '半年ごとの更新【入会金なし】' : '半年ごとの更新【入会金33,000円】'
};
}
}
function html(){handlers=[];return render(TPL,comp.renderVals(),handlers);}
function photos(){
  var imgs=(window.LDC_LP||{}).imgs||{};
  Array.prototype.forEach.call(root.querySelectorAll('.phx'),function(el){
    var key=SLOTS[el.textContent.replace(/\u200b/g,'').trim()];
    if(key&&imgs[key])el.innerHTML=imgs[key];
    else if(key==='live')el.innerHTML='<p class="lab">Coming soon</p>';
  });
}
function paint(){
  var next=document.createElement('div');next.innerHTML=html();
  window.morphdom(root.firstElementChild,next.firstElementChild,{
    onBeforeElUpdated:function(from,to){
      if(from.tagName==='INPUT'||from.tagName==='TEXTAREA')return false;
      if(from.classList.contains('phx'))return false;
      if(from.classList.contains('rv')){to.classList.add('rv');if(from.classList.contains('in'))to.classList.add('in');if(from.classList.contains('rvm'))to.classList.add('rvm');if(from.classList.contains('rvd'))to.classList.add('rvd');
        ['--d','--from','--t'].forEach(function(k){var v=from.style.getPropertyValue(k);if(v)to.style.setProperty(k,v);});}
      if(from.classList.contains('rvon'))to.classList.add('rvon');
      return !from.isEqualNode(to);
    }
  });
}
function start(){
  root=document.getElementById('ldc-lp-root');var t=document.getElementById('ldc-lp-tpl');
  if(!root||!t||!window.morphdom)return;
  TPL=t.textContent;
  comp=new Component();
  root.innerHTML=html();photos();mounted=true;
  root.addEventListener('click',function(e){var el=e.target.closest('[data-act]');if(!el||!root.contains(el))return;var f=handlers[+el.getAttribute('data-act')];if(typeof f==='function'){e.preventDefault();f();}});
  var go=function(){if(comp.componentDidMount)comp.componentDidMount();};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
}
start();
})();
