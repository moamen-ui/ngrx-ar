const s=`---
undefined
---

<h1 id="on-function-explicit-return-type" data-id="on-function-explicit-return-type">on-function-explicit-return-type</h1>
<p>يجب أن يكون للدالة <code>on</code> نوع إرجاع (return type) صريح.</p><ul>
<li><strong>النوع</strong>: اقتراح</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: لا</li>
<li><strong>تقدّم اقتراحات</strong>: نعم</li>
<li><strong>تتطلب فحص الأنواع</strong>: لا</li>
<li><strong>قابلة للضبط</strong>: لا</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>عندما نستخدم الدالة <code>on</code> لإنشاء الـ reducers، فإننا عادةً ننسخ الحالة (state) إلى كائن (object) جديد، ثم نضيف بعد ذلك الخصائص (properties) التي تتغير عقب الـ action المعيّن. وقد يؤدي هذا إلى مشكلات غير متوقعة في الأنواع، إذ يمكننا إضافة خصائص جديدة إلى الحالة لم تكن موجودة من قبل. ولا يعدّ TypeScript هذا مشكلة، وقد يغيّر واجهة (interface) الحالة. والحل هو تحديد نوع إرجاع صريح للـ callback الخاص بالدالة <code>on</code>.</p><p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> AppState</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  username</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> reducer</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createReducer</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">AppState</span><span style="color:#ABB2BF;--shiki-light:#383A42">>(</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  { username: </span><span style="color:#98C379;--shiki-light:#2F7D2E">''</span><span style="color:#ABB2BF;--shiki-light:#383A42"> },</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  on</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">setUsername</span><span style="color:#ABB2BF;--shiki-light:#383A42">, (state, action) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> ({</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    ...</span><span style="color:#FFB871;--shiki-light:#986801">state</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    username: action.payload,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    newProperty: </span><span style="color:#FFB871;--shiki-light:#986801">1</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// we added a property that does not exist on \`AppState\`, and TS won't catch this problem</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  }))</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
</ngrx-code-example>

<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> AppState</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  username</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> reducer</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createReducer</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">AppState</span><span style="color:#ABB2BF;--shiki-light:#383A42">>(</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  { username: </span><span style="color:#98C379;--shiki-light:#2F7D2E">''</span><span style="color:#ABB2BF;--shiki-light:#383A42"> },</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  on</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    setUsername</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    (state, action)</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> AppState</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =></span><span style="color:#ABB2BF;--shiki-light:#383A42"> ({</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">      ...</span><span style="color:#FFB871;--shiki-light:#986801">state</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      username: action.payload,</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">      // adding new properties that do not exist on \`AppState\` is impossible, as the function return type is explicitly stated</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    })</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  )</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
