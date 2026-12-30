const s=`---
undefined
---

<h1 id="entity-interfaces" data-id="entity-interfaces">واجهات Entity</h1>
<h2 id="entitystate" data-id="entitystate">EntityState<T></h2>
<p>الـ Entity State واجهة (interface) generic معرّفة مسبقًا لمجموعة (collection) entities معينة، وفيها ما يلي:</p><ngrx-code-example header="EntityState Interface">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> EntityState</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">V</span><span style="color:#ABB2BF;--shiki-light:#383A42">> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ids</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#ABB2BF;--shiki-light:#383A42">[] </span><span style="color:#FFACE6;--shiki-light:#A626A4">|</span><span style="color:#FFB871;--shiki-light:#986801"> number</span><span style="color:#ABB2BF;--shiki-light:#383A42">[];</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  entities</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#ABB2BF;--shiki-light:#383A42"> { [id</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#FFACE6;--shiki-light:#A626A4"> |</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> id</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> number</span><span style="color:#ABB2BF;--shiki-light:#383A42">]</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> V</span><span style="color:#ABB2BF;--shiki-light:#383A42"> };</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
</ngrx-code-example>

<ul>
<li><code>ids</code>: مصفوفة (array) بكل الـ ids الأساسية في المجموعة</li>
<li><code>entities</code>: قاموس (dictionary) للـ entities في المجموعة مفهرس بالـ id الأساسي</li>
</ul>
<p>وسّع هذه الواجهة لإضافة أي خصائص (properties) إضافية إلى حالة (state) الـ entity.</p><p>الاستخدام:</p><ngrx-code-example header="user.reducer.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> User</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  id</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  name</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> State</span><span style="color:#FFACE6;--shiki-light:#A626A4"> extends</span><span style="color:#ABB2BF;--shiki-light:#383A42"> EntityState&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">User</span><span style="color:#ABB2BF;--shiki-light:#383A42">> {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // additional entity state properties</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  selectedUserId</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#FFACE6;--shiki-light:#A626A4"> |</span><span style="color:#FFDCBE;--shiki-light:#016A97"> null</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
</ngrx-code-example>

<h2 id="entityadapter" data-id="entityadapter">EntityAdapter<T></h2>
<p>توفّر واجهة (interface) نوع generic للـ entity adapter المُمرَّر. ويوفّر الـ entity adapter دوالًا (functions) كثيرة خاصة بالمجموعة لإدارة حالة (state) الـ entity.</p><p>الاستخدام:</p><ngrx-code-example header="user.reducer.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> adapter</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> EntityAdapter</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">User</span><span style="color:#ABB2BF;--shiki-light:#383A42">> </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  createEntityAdapter</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">User</span><span style="color:#ABB2BF;--shiki-light:#383A42">>();</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
