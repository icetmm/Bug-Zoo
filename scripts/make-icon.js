const sharp = require("sharp");

// 用法：node scripts/make-icon.js <plate> <out> [--primary]
// 例：node scripts/make-icon.js public/plates/nul-01.jpg public/icon-alt-snail.png
(async () => {
  const plate = process.argv[2] || "public/plates/env-01.jpg";
  const out = process.argv[3] || "public/icon-512.png";
  const primary = process.argv.includes("--primary");
  const cropArg = process.argv.find((a) => a.startsWith("--crop="));
  const shiftArg = process.argv.find((a) => a.startsWith("--shift="));
  const cropSize = cropArg ? Number(cropArg.split("=")[1]) : 980;
  const shiftY = shiftArg ? Number(shiftArg.split("=")[1]) : 0;
  const cropLeft = Math.round((1920 - cropSize) / 2);
  const cropTop = Math.round((1920 - cropSize) / 2 + shiftY);

  const W = 512;
  const circle = Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><circle cx="200" cy="200" r="200" fill="#fff"/></svg>'
  );
  const ring = Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">' +
      '<circle cx="256" cy="256" r="200" fill="none" stroke="#0F1210" stroke-width="10"/>' +
      '<circle cx="256" cy="256" r="190" fill="none" stroke="#0F1210" stroke-opacity="0.28" stroke-width="2.5"/>' +
      "</svg>"
  );

  const photo = await sharp(plate)
    .extract({ left: cropLeft, top: cropTop, width: cropSize, height: cropSize })
    .resize(400, 400)
    .png()
    .toBuffer();

  const masked = await sharp(photo)
    .composite([{ input: circle, blend: "dest-in" }])
    .png()
    .toBuffer();

  const buf = await sharp({ create: { width: W, height: W, channels: 4, background: "#F4EFE5" } })
    .composite([{ input: masked, top: 56, left: 56 }, { input: ring }])
    .png()
    .toBuffer();

  await sharp(buf).toFile(out);

  if (primary) {
    await sharp(buf).resize(180, 180).png().toFile("app/apple-icon.png");
    await sharp(buf).resize(512, 512).png().toFile("app/icon.png");
    await sharp(buf).resize(512, 512).png().toFile("public/icon-512.png");
  }

  console.log("done", plate, "->", out);
})();
