/*
  Ali Raza's email signature: the single source of truth for its HTML.

  Loaded two ways:
  - by preview.html as a normal <script>, which calls buildSignature() to draw
    every preview cell and to fill the clipboard for "Copy signature";
  - by render.mjs (through node:vm) to write the final signature.html.

  Email-client rules this markup follows (Gmail web + app, Outlook desktop /
  web / new Outlook, Apple Mail):
  - tables + inline styles only: no <style>, no classes, no SVG, no background
    images, no image maps, no JavaScript in the output;
  - every text cell names its own font (Arial/Helvetica), because Outlook
    desktop falls back to Times New Roman when the font is only inherited;
  - links carry their color on both the <a> and an inner <span>, so Gmail and
    iOS cannot repaint them in default blue;
  - the whole signature sits on a #161616 card (bgcolor attribute for Outlook,
    background-color style for everyone else). Light text on a dark card is
    what dark-mode clients leave alone, so it looks the same in light and dark
    mode. Clients that fully invert (Gmail iOS) turn it into a light card
    with dark text, which still reads;
  - width="600" for Outlook desktop, width:100% + max-width:600px elsewhere,
    and one single column, so it narrows cleanly to a 375px phone.
  Comments live here, not in the output: Gmail strips HTML comments and they
  would count toward its 10,000 character signature limit.
*/
(function (root) {
  "use strict";

  // ---- links --------------------------------------------------------------
  // Final URLs (no redirect hops). nexdevsolutions.net and
  // /landing-page/book-call both 308-redirect here; tags survive either way.
  var SITE = "https://www.nexdevsolutions.net/";
  var BOOK = "https://www.nexdevsolutions.net/book-call";
  var INSTAGRAM = "https://instagram.com/websitewithaliraza";
  var EMAIL = "info@nexdevsolutions.net";

  // UTM tags on every web link so clicks land in GA4 under
  // Source/medium "email / signature", campaign "ali_signature".
  var UTM = "utm_source=email&amp;utm_medium=signature&amp;utm_campaign=ali_signature&amp;utm_content=";
  function tagged(url, content) {
    return url + (url.indexOf("?") === -1 ? "?" : "&amp;") + UTM + content;
  }

  // ---- brand --------------------------------------------------------------
  var DARK = "#161616";
  var PURPLE = "#5c45fd";
  var LIGHT = "#f5f5f5";
  var LILAC = "#a89bff";
  var WHITE = "#ffffff";
  var FONT = "font-family:Arial,Helvetica,sans-serif;";
  var TABLE = 'role="presentation" cellpadding="0" cellspacing="0" border="0"';

  // Things Ali fills in later. Placeholders render visibly so they can't ship
  // unnoticed.
  var DEFAULTS = {
    assetBase: "https://www.nexdevsolutions.net/email-signature/",
    bannerFile: "banner-v1.png",
    bannerAlt:
      "Websites that sell. Book a strategy call with NeXDev Solutions.",
    phoneDisplay: "[ADD PHONE]",
    phoneTel: "+0000000000",
    whatsappDigits: "",
    linkedinUrl: "https://www.linkedin.com/in/ADD-PROFILE",
  };

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  // One contact line: small lilac label, light value, the value is a link.
  function contactRow(label, href, text, extra) {
    return (
      "<tr>" +
      '<td valign="top" style="' + FONT + "font-size:11px;line-height:22px;letter-spacing:1px;color:" + LILAC + ';padding-right:14px;white-space:nowrap;">' + label + "</td>" +
      '<td valign="top" style="' + FONT + "font-size:14px;line-height:22px;color:" + LIGHT + ';">' +
      '<a href="' + href + '" target="_blank" style="color:' + LIGHT + ';text-decoration:none;"><span style="color:' + LIGHT + ';">' + text + "</span></a>" +
      (extra || "") +
      "</td></tr>"
    );
  }

  // One 24px social icon (48px file), each in its own link.
  function icon(href, file, alt, last) {
    return (
      '<td style="padding-right:' + (last ? 0 : 10) + 'px;">' +
      '<a href="' + href + '" target="_blank" style="text-decoration:none;">' +
      '<img src="' + file + '" width="24" height="24" alt="' + alt + '" style="display:block;width:24px;height:24px;border:0;">' +
      "</a></td>"
    );
  }

  function buildSignature(options) {
    var o = {};
    for (var k in DEFAULTS) o[k] = DEFAULTS[k];
    for (var key in options || {}) if (options[key] != null) o[key] = options[key];

    var a = o.assetBase;
    var banner = o.bannerSrc || a + o.bannerFile;

    // Optional WhatsApp link next to the phone number (only once a number exists).
    var whatsapp = o.whatsappDigits
      ? ' <span style="color:' + LILAC + ';">&middot;</span> <a href="https://wa.me/' + o.whatsappDigits +
        '" target="_blank" style="color:' + LILAC + ';text-decoration:none;"><span style="color:' + LILAC + ';">WhatsApp</span></a>'
      : "";

    return (
      // Card
      "<table " + TABLE + ' width="600" bgcolor="' + DARK + '" style="width:100%;max-width:600px;border-collapse:separate;background-color:' + DARK + ';border-radius:14px;">' +

      // 1. Logo mark + name + title
      '<tr><td style="padding:22px 22px 0 22px;">' +
      "<table " + TABLE + "><tr>" +
      '<td width="48" valign="middle" style="width:48px;padding-right:14px;">' +
      '<a href="' + tagged(SITE, "logo") + '" target="_blank" style="text-decoration:none;">' +
      '<img src="' + a + 'logo-mark-v1.png" width="48" height="48" alt="NeXDev Solutions" style="display:block;width:48px;height:48px;border:0;color:' + WHITE + ";" + FONT + 'font-size:12px;">' +
      "</a></td>" +
      '<td valign="middle" style="' + FONT + '">' +
      '<div style="' + FONT + "font-size:20px;line-height:24px;font-weight:bold;color:" + WHITE + ';">Ali Raza</div>' +
      '<div style="' + FONT + "font-size:14px;line-height:20px;color:" + LILAC + ';padding-top:2px;">Founder &amp; CEO, NeXDev Solutions</div>' +
      "</td></tr></table>" +
      "</td></tr>" +

      // 2. Thin purple divider (a border, which Outlook draws reliably)
      '<tr><td style="padding:16px 22px 0 22px;">' +
      "<table " + TABLE + ' width="100%"><tr><td style="border-top:1px solid ' + PURPLE + ';font-size:0;line-height:0;height:1px;">&nbsp;</td></tr></table>' +
      "</td></tr>" +

      // 3. Contact rows: real mailto:, tel: and https: links
      '<tr><td style="padding:12px 22px 0 22px;">' +
      "<table " + TABLE + ">" +
      contactRow("EMAIL", "mailto:" + EMAIL, EMAIL) +
      contactRow("PHONE", "tel:" + esc(o.phoneTel), esc(o.phoneDisplay), whatsapp) +
      contactRow("WEB", tagged(SITE, "website"), "nexdevsolutions.net") +
      "</table>" +
      "</td></tr>" +

      // 4. Social icons
      '<tr><td style="padding:16px 22px 22px 22px;">' +
      "<table " + TABLE + "><tr>" +
      icon(tagged(esc(o.linkedinUrl), "linkedin"), a + "icon-linkedin-v1.png", "LinkedIn") +
      icon(tagged(INSTAGRAM, "instagram"), a + "icon-instagram-v1.png", "Instagram") +
      icon(tagged(SITE, "website_icon"), a + "icon-website-v1.png", "Website", true) +
      "</tr></table>" +
      "</td></tr>" +

      // 5. Banner: one image, one link to the booking page. The alt text is
      //    styled so it still reads as a white line on the dark card when
      //    images are blocked.
      '<tr><td style="padding:0;font-size:0;line-height:0;">' +
      '<a href="' + tagged(BOOK, "banner") + '" target="_blank" style="text-decoration:none;">' +
      '<img src="' + banner + '" width="600" height="150" alt="' + esc(o.bannerAlt) + '" style="display:block;width:100%;max-width:600px;height:auto;border:0;color:' + WHITE + ";" + FONT + 'font-size:14px;line-height:20px;">' +
      "</a></td></tr>" +

      // 6. Live-text line under the banner (clickable, survives image blocking)
      '<tr><td style="padding:14px 22px 18px 22px;' + FONT + 'font-size:13px;line-height:18px;">' +
      '<a href="' + tagged(SITE, "tagline") + '" target="_blank" style="color:' + LILAC + ';text-decoration:none;">' +
      '<span style="color:' + WHITE + ';font-weight:bold;">Websites that sell.</span> ' +
      '<span style="color:' + LILAC + ';">Built from scratch or rebuilt.</span></a>' +
      "</td></tr>" +

      "</table>"
    );
  }

  root.buildSignature = buildSignature;
  root.SIGNATURE_DEFAULTS = DEFAULTS;
})(typeof globalThis !== "undefined" ? globalThis : this);
