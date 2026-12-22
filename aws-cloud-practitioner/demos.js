{
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const frame = (el, title, sub, inner) => { el.innerHTML = `<p class="demo-h">Live demo: ${esc(title)}</p><p class="demo-sub">${sub}</p>${inner}`; };
const $ = (el, s) => el.querySelector(s);
const pick = (el, attr, v) => el.querySelectorAll(`[data-${attr}]`).forEach((b) => { const on = b.dataset[attr] === String(v); b.classList.toggle("pri", on); b.setAttribute("aria-pressed", on); });
const btns = (list, attr) => `<div class="row">${list.map((t, i) => `<button type="button" class="dbtn" data-${attr}="${i}">${esc(t)}</button>`).join("")}</div>`;
const line = (ok, t) => `<p class="${ok ? "okline" : "badline"}">${ok ? "✓" : "✗"} ${t}</p>`;

window.Demos = {
  domains(el) {
    const D = [["Technology", 34, "Match a need to a service: compute, storage, databases, networks, AI. The biggest part, so most stations are here."], ["Security", 30, "Shared responsibility, IAM, encryption and the security services."], ["Concepts", 24, "Why the cloud, the Well-Architected Framework, migration and cloud economics."], ["Billing", 12, "Pricing models, cost tools and support plans."]];
    frame(el, "where the marks are", "Share of the 50 scored questions. Press a topic.", btns(D.map((d) => d[0]), "i") + `<div>${D.map((d) => `<div class="bar"><b>${d[0]}</b><i style="width:${d[1] / 34 * 100}%"></i><span>${d[1]}%</span></div>`).join("")}</div><div class="pane" data-o aria-live="polite" style="margin-top:12px"></div>`);
    const go = (i) => { pick(el, "i", i); $(el, "[data-o]").innerHTML = `<b>About ${Math.round(D[i][1] / 2)} of 50 scored questions.</b> ${D[i][2]}`; };
    el.onclick = (e) => { const b = e.target.closest("[data-i]"); if (b) go(+b.dataset.i); };
    go(0);
  },

  layers(el) {
    const L = ["Your data", "Application", "Runtime (like Python)", "Operating system", "Virtual machines", "Physical servers", "Storage hardware", "Network and building"];
    const T = [["On-premises", 8, "You do everything, from the building to the app."], ["IaaS (EC2)", 4, "You get a machine. The operating system and everything above it is yours."], ["PaaS (Beanstalk)", 2, "You bring only code and data."], ["SaaS (Gmail)", 0, "You just use it. The provider runs all of it, though you still choose what you put in and who can see it."]];
    frame(el, "who manages each layer?", "Press a type and watch your part shrink.", btns(T.map((t) => t[0]), "i") + `<div class="tree" data-o></div><p class="demo-sub" style="margin:12px 0 0" data-n aria-live="polite"></p>`);
    const go = (i) => {
      pick(el, "i", i);
      $(el, "[data-o]").innerHTML = L.map((n, k) => { const me = k < T[i][1]; return `<div class="node" style="border-color:var(--${me ? "amber" : "blue"})">${n}<small>${me ? "You" : "Provider"}</small></div>`; }).join("");
      $(el, "[data-n]").textContent = `You manage ${T[i][1]} of 8 layers. ${T[i][2]}`;
    };
    el.onclick = (e) => { const b = e.target.closest("[data-i]"); if (b) go(+b.dataset.i); };
    go(0);
  },

  azfail(el) {
    const S = { n: 0, down: [false, false, false] };
    frame(el, "break a zone", "Choose how many zones the app uses, then switch zones off.", btns(["App in 1 AZ", "App in 2 AZs", "App in 3 AZs"], "n") + `<div class="panes" data-o></div><div data-r aria-live="polite" style="margin-top:12px"></div>`);
    const go = () => {
      pick(el, "n", S.n);
      $(el, "[data-o]").innerHTML = ["a", "b", "c"].map((z, i) => `<div class="pane"><h4>ap-south-1${z}</h4><div>${S.down[i] ? "Power is off" : i <= S.n ? "App copy running" : "Nothing here"}</div><button type="button" class="dbtn" data-z="${i}" style="margin-top:8px">${S.down[i] ? "Repair" : "Break"} zone ${z}</button></div>`).join("");
      const up = S.down.filter((d, i) => !d && i <= S.n).length;
      $(el, "[data-r]").innerHTML = up ? line(true, `The app is up: ${up} of ${S.n + 1} ${S.n ? "copies" : "copy"} running.`) : line(false, "The app is down. Every zone it used has failed.");
    };
    el.onclick = (e) => {
      const b = e.target.closest("[data-n],[data-z]"); if (!b) return;
      const z = b.dataset.z;
      if (z !== undefined) S.down[+z] = !S.down[+z]; else S.n = +b.dataset.n;
      go();
      if (z !== undefined) $(el, `[data-z="${z}"]`).focus();
    };
    go();
  },

  sorter(el) {
    const Q = [["Guarding the data centre doors", 0, "Physical security is always AWS."], ["Turning on MFA for your users", 1, "Users and sign-in are yours."], ["Patching Windows on an EC2 server", 1, "On EC2 the guest operating system is yours."], ["Patching the operating system under RDS", 0, "RDS is managed, so AWS patches the machine."], ["Making an S3 bucket private", 1, "Access settings are yours."], ["Destroying old hard disks", 0, "Hardware is AWS's, from buying it to destroying it."], ["Setting security group rules", 1, "Firewall rules for your servers are yours."], ["Keeping Lambda's servers updated", 0, "With Lambda you bring only code and settings."]];
    let i = 0, score = 0, done = false;
    frame(el, "AWS or you?", "Eight real tasks. Choose who is responsible.", `<div class="pane" data-q></div><div class="row" style="margin-top:12px"><button type="button" class="dbtn" data-a="0">AWS</button><button type="button" class="dbtn" data-a="1">You, the customer</button><button type="button" class="dbtn pri" data-next hidden>Next</button></div><div data-r aria-live="polite"></div>`);
    const next = $(el, "[data-next]"), ans = el.querySelectorAll("[data-a]");
    const show = () => { done = false; next.hidden = true; ans.forEach((b) => (b.disabled = false)); $(el, "[data-r]").innerHTML = ""; $(el, "[data-q]").innerHTML = `<h4>${i + 1} of ${Q.length}</h4><b>${esc(Q[i][0])}</b>`; };
    el.onclick = (e) => {
      const a = e.target.closest("[data-a]");
      if (a && !done) {
        done = true; const ok = +a.dataset.a === Q[i][1]; score += ok;
        ans.forEach((b) => (b.disabled = true));
        $(el, "[data-r]").innerHTML = line(ok, `${ok ? "Right" : "Not quite"}. ${Q[i][2]}`) + (i === Q.length - 1 ? `<p><b>Score: ${score} of ${Q.length}</b></p>` : "");
        next.textContent = i === Q.length - 1 ? "Start again" : "Next"; next.hidden = false; next.focus();
      } else if (e.target.closest("[data-next]")) { i = (i + 1) % Q.length; if (!i) score = 0; show(); }
    };
    show();
  },

  iamsim(el) {
    const P = [["Allow reading S3 files", "Allow", ["s3:GetObject"]], ["Allow everything in S3", "Allow", ["s3:GetObject", "s3:DeleteObject"]], ["Deny deleting S3 files", "Deny", ["s3:DeleteObject"]]];
    const A = ["s3:GetObject", "s3:DeleteObject", "ec2:StartInstances"], on = [true, false, false];
    let act = 0;
    frame(el, "allow or deny?", "Attach policies to a user, then choose what the user tries to do.", `<p style="margin:0 0 6px"><b>Attached policies</b></p><div class="row">${P.map((p, i) => `<button type="button" class="dbtn" data-p="${i}">${p[0]}</button>`).join("")}</div><p style="margin:0 0 6px"><b>The user tries</b></p>${btns(A, "t")}<div class="pane" data-o aria-live="polite"></div>`);
    const go = () => {
      el.querySelectorAll("[data-p]").forEach((b, i) => { b.classList.toggle("pri", on[i]); b.setAttribute("aria-pressed", on[i]); });
      pick(el, "t", act);
      const hit = (eff) => P.find((p, i) => on[i] && p[1] === eff && p[2].includes(A[act]));
      const d = hit("Deny"), a = hit("Allow");
      $(el, "[data-o]").innerHTML = d ? line(false, "Denied") + `“${d[0]}” is an explicit deny, and that always wins${a ? `, even though “${a[0]}” allows it` : ""}.`
        : a ? line(true, "Allowed") + `“${a[0]}” allows it and nothing denies it.` : line(false, "Denied") + "No policy mentions this action, so the default deny stays.";
    };
    el.onclick = (e) => { const b = e.target.closest("[data-p],[data-t]"); if (!b) return; if (b.dataset.p !== undefined) on[+b.dataset.p] = !on[+b.dataset.p]; else act = +b.dataset.t; go(); };
    go();
  },

  burn(el) {
    frame(el, "how long do credits last?", "Example numbers. Change any of them.", `<div class="cgrid"><label>Credits (USD)<input type="number" min="0" value="100" data-k="c"></label><label>Price per hour (USD)<input type="number" min="0" step="0.01" value="0.05" data-k="p"></label><label>How many running<input type="number" min="0" value="1" data-k="n"></label><label>Hours per day<input type="number" min="0" max="24" value="24" data-k="h"></label></div><div class="pane" data-o aria-live="polite"></div>`);
    const v = (k) => Math.max(0, +$(el, `[data-k="${k}"]`).value || 0);
    const go = () => {
      const day = v("p") * v("n") * Math.min(24, v("h")), days = day ? v("c") / day : Infinity;
      $(el, "[data-o]").innerHTML = day ? `<div>Per 30 days: <b>$${(day * 30).toFixed(2)}</b></div><div>Credits last about <b>${Math.floor(days).toLocaleString("en-US")} days</b></div>` + line(days >= 180, days >= 180 ? "Longer than the 6-month Free plan." : "Credits run out before the 6 months end. Stop it when you're not using it.") : "Nothing is running, so nothing is used.";
    };
    el.oninput = go;
    go();
  },
};
}
