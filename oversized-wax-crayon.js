// Asset: oversized_wax_crayon | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Oversized Vinyl-Chibi Wax Crayon with Paper Wrapper, Scallop Ink Bands, Star Clip, Optional Box Cradle & Curled Wax Shavings

export const meta = {
  id: 'oversized_wax_crayon',
  name: 'Oversized Wax Crayon',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'obstacle_prop', 'customizable_colorway', 'stackable_top'],
  sceneTags: ['toy', 'crayon', 'art', 'playroom', 'casual', 'minigame', 'oversized', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Rounded wax tip apex for balancing mini props, hats, or status VFX',
    front_entry: 'Front wrapper label face for attaching badges or stickers',
    interior_socket: 'Base cradle or lower floor anchor for companion pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_red',
      options: ['crimson_red', 'cobalt_blue', 'sunshine_gold', 'mint_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crayonHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.30,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    hasBoxCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWaxCurls: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Jumbo Crimson Crayon',
      values: { colorway: 'crimson_red', accentColor: '', crayonHeight: 1.30, hasBoxCradle: true, hasWaxCurls: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Freestanding Crayon',
      values: { colorway: 'cobalt_blue', accentColor: '', crayonHeight: 0.95, hasBoxCradle: false, hasWaxCurls: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Towering Golden Crayon',
      values: { colorway: 'sunshine_gold', accentColor: '', crayonHeight: 1.65, hasBoxCradle: true, hasWaxCurls: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glow-Star Night Crayon',
      values: { colorway: 'cobalt_blue', accentColor: '#00E5FF', crayonHeight: 1.35, hasBoxCradle: true, hasWaxCurls: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Studio Sketching Crayon',
      values: { colorway: 'mint_emerald', accentColor: '#FF9E2C', crayonHeight: 1.15, hasBoxCradle: false, hasWaxCurls: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'oversized_pencil_sharpener',
    'giant_pink_eraser',
    'jumbo_paint_bucket',
    'giant_building_block'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_red', 'cobalt_blue', 'sunshine_gold', 'mint_emerald'], 'crimson_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crayonHeight = clamp(options.crayonHeight, 0.95, 1.65, 1.30);
  const hasBoxCradle = options.hasBoxCradle !== undefined ? Boolean(options.hasBoxCradle) : true;
  const hasWaxCurls = options.hasWaxCurls !== undefined ? Boolean(options.hasWaxCurls) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crayonHeight, hasBoxCradle, hasWaxCurls, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    crimson_red:   { wax: '#D93B48', paper: '#F59CA4', ink: '#4A1B24', box: '#F4C95D', boxTrim: '#2E6F40', brass: '#D4A24C', glow: '#FF9E2C', label: 'CRIMSON RED', code: '#01' },
    cobalt_blue:   { wax: '#2F6FD6', paper: '#8EC0F8', ink: '#1B2F52', box: '#F4C95D', boxTrim: '#C93B4B', brass: '#D4A24C', glow: '#00E5FF', label: 'COBALT BLUE', code: '#04' },
    sunshine_gold: { wax: '#F2B83B', paper: '#FCE29B', ink: '#5C3A16', box: '#3B8C5A', boxTrim: '#C93B4B', brass: '#D4A24C', glow: '#FF3B6B', label: 'SUNSHINE GOLD', code: '#07' },
    mint_emerald:  { wax: '#35A86E', paper: '#9BE3BE', ink: '#1B4A33', box: '#F4C95D', boxTrim: '#2F6FD6', brass: '#D4A24C', glow: '#FF9E2C', label: 'MINT EMERALD', code: '#12' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = crayonHeight * S;
  const rWax = 0.155 * S;
  const rWrapper = rWax + 0.011 * S;
  const rInkBand = rWrapper + 0.006 * S;
  const rCuff = rWrapper + 0.005 * S;
  const rTipTop = 0.032 * S;
  const rNub = 0.044 * S;
  const rStar = 0.056 * S;

  const boxW = rWrapper * 2 + 0.16 * S;
  const boxD = boxW;
  const boxH = 0.28 * S;
  const boxWall = 0.036 * S;
  const boxRecess = boxH * 0.72;
  const boxFootH = 0.026 * S;
  const crayonBaseY = hasBoxCradle ? (boxFootH + boxH - boxRecess - 0.008 * S) : 0;

  const heelH = 0.065 * S;
  const wrapBotLocalY = heelH + (hasBoxCradle ? 0.06 * S : 0.03 * S);
  const coneBaseLocalY = totalH * 0.74;
  const wrapTopLocalY = coneBaseLocalY - 0.04 * S;
  const wrapH = wrapTopLocalY - wrapBotLocalY;
  const inkBandH = 0.044 * S;
  const crayonTopY = crayonBaseY + totalH;

  const L = strictLayout({
    S, totalH, rWax, rWrapper, rInkBand, rCuff, rTipTop, rNub, rStar,
    boxW, boxD, boxH, boxWall, boxRecess, boxFootH, crayonBaseY,
    heelH, wrapBotLocalY, wrapTopLocalY, wrapH, coneBaseLocalY, inkBandH, crayonTopY
  });

  const matWax = makeMat('mat_crayon_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.38, metalness: 0.02,
    clearcoat: 0.18, clearcoatRoughness: 0.36, aoMode: 'warm'
  });
  const matPaper = makeMat('mat_paper_wrapper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth', aoMode: 'warm'
  });
  const matInk = makeMat('mat_wrapper_ink', 'secondary_trim', {
    color: pal.ink, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
  });
  const matBox = makeMat('mat_box_cradle', 'wood_natural', {
    color: pal.box, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cork', aoMode: 'warm'
  });
  const matBoxTrim = makeMat('mat_box_trim', 'secondary_trim', {
    color: pal.boxTrim, roughness: 0.68, metalness: 0.04, aoMode: 'warm'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_glow_star', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crayon_wax) matByName.mat_crayon_wax.color.set(p.wax);
    if (matByName.mat_paper_wrapper) matByName.mat_paper_wrapper.color.set(p.paper);
    if (matByName.mat_wrapper_ink) matByName.mat_wrapper_ink.color.set(p.ink);
    if (matByName.mat_box_cradle) matByName.mat_box_cradle.color.set(p.box);
    if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.boxTrim);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_glow_star) {
      matByName.mat_glow_star.color.set(gHex);
      setDayEmissive(matByName.mat_glow_star, gHex, 0.18);
      setNightEmissive(matByName.mat_glow_star, gHex, 1.35);
    }
  });

  const radialSeg = lodSeg(24, 14);
  const waxProfile = [
    [0, 0],
    [L.rWax * 0.86, 0],
    [L.rWax * 0.97, 0.014 * S],
    [L.rWax, 0.036 * S],
    [L.rWax, L.coneBaseLocalY - 0.018 * S],
    [L.rWax * 0.96, L.coneBaseLocalY],
    [L.rWax * 0.84, L.coneBaseLocalY + 0.032 * S],
    [L.rTipTop * 1.45, L.totalH - 0.028 * S],
    [L.rTipTop, L.totalH - 0.006 * S],
    [L.rTipTop * 0.55, L.totalH],
    [0, L.totalH]
  ];
  const waxGeo = makeLatheProfile(waxProfile, radialSeg, null, 38);
  const waxMesh = markNamedPart(makeMesh('crayon_wax_body', waxGeo, matWax));
  waxMesh.position.set(0, L.crayonBaseY, 0);
  animGroup.add(waxMesh);
  waxGeo.dispose();

  const wrapperProfile = [
    [0, L.wrapBotLocalY],
    [L.rWax * 0.98, L.wrapBotLocalY],
    [L.rWrapper, L.wrapBotLocalY + 0.008 * S],
    [L.rWrapper, L.wrapTopLocalY - 0.008 * S],
    [L.rWax * 0.98, L.wrapTopLocalY],
    [0, L.wrapTopLocalY]
  ];
  const wrapperGeo = makeLatheProfile(wrapperProfile, radialSeg, null, 35);
  const wrapperMesh = markNamedPart(makeMesh('crayon_paper_wrapper', wrapperGeo, matPaper));
  wrapperMesh.position.set(0, L.crayonBaseY, 0);
  animGroup.add(wrapperMesh);
  wrapperGeo.dispose();

  const cuffProfile = [
    [0, 0],
    [L.rWrapper * 0.98, 0],
    [L.rCuff, 0.006 * S],
    [L.rCuff, 0.018 * S],
    [L.rWrapper * 0.98, 0.024 * S],
    [0, 0.024 * S]
  ];
  const cuffGeo = makeLatheProfile(cuffProfile, radialSeg, null, 35);
  const cuffBot = makeMesh('crayon_cuff_bot', cuffGeo, matPaper);
  cuffBot.position.set(0, L.crayonBaseY + L.wrapBotLocalY + 0.004 * S, 0);
  animGroup.add(cuffBot);
  const cuffTop = makeMesh('crayon_cuff_top', cuffGeo, matPaper);
  cuffTop.position.set(0, L.crayonBaseY + L.wrapTopLocalY - 0.028 * S, 0);
  animGroup.add(cuffTop);
  cuffGeo.dispose();

  const inkBandProfile = [
    [0, 0],
    [L.rWrapper * 0.99, 0],
    [L.rInkBand, 0.006 * S],
    [L.rInkBand, L.inkBandH - 0.006 * S],
    [L.rWrapper * 0.99, L.inkBandH],
    [0, L.inkBandH]
  ];
  const inkBandGeo = makeLatheProfile(inkBandProfile, radialSeg, null, 35);
  const botBandY = L.crayonBaseY + L.wrapBotLocalY + L.wrapH * 0.14;
  const topBandY = L.crayonBaseY + L.wrapTopLocalY - L.wrapH * 0.14 - L.inkBandH;
  const inkBandBot = markNamedPart(makeMesh('crayon_ink_band_bot', inkBandGeo, matInk));
  inkBandBot.position.set(0, botBandY, 0);
  animGroup.add(inkBandBot);
  const inkBandTop = markNamedPart(makeMesh('crayon_ink_band_top', inkBandGeo, matInk));
  inkBandTop.position.set(0, topBandY, 0);
  animGroup.add(inkBandTop);
  inkBandGeo.dispose();

  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.016 * S, 0.006 * S, 1, 2.5));
  const studCount = 8;
  for (let i = 0; i < studCount; i++) {
    const ang = (i / studCount) * Math.PI * 2 + Math.PI / studCount;
    const sx = Math.sin(ang) * (L.rInkBand + 0.003 * S);
    const sz = Math.cos(ang) * (L.rInkBand + 0.003 * S);
    const topStud = makeMesh(`crayon_wave_stud_top_${i}`, studGeo, matInk);
    topStud.position.set(sx, topBandY + L.inkBandH * 0.5, sz);
    topStud.rotation.set(0, ang, (i % 2 === 0 ? 1 : -1) * 0.22);
    animGroup.add(topStud);

    const botStud = makeMesh(`crayon_wave_stud_bot_${i}`, studGeo, matInk);
    botStud.position.set(sx, botBandY + L.inkBandH * 0.5, sz);
    botStud.rotation.set(0, ang, (i % 2 === 0 ? -1 : 1) * 0.22);
    animGroup.add(botStud);
  }
  studGeo.dispose();

  const seamGeo = makeRoundedBox(0.016 * S, L.wrapH - 0.024 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const seamMesh = makeMesh('crayon_wrapper_seam', seamGeo, matPaper);
  const seamAng = Math.PI * 0.78;
  seamMesh.position.set(
    Math.sin(seamAng) * (L.rWrapper + 0.002 * S),
    L.crayonBaseY + L.wrapBotLocalY + L.wrapH * 0.5,
    Math.cos(seamAng) * (L.rWrapper + 0.002 * S)
  );
  seamMesh.rotation.y = seamAng;
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_crayon_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF7EA';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.46, h * 0.44, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.wax;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.41, h * 0.37, 0, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.ink;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText(pal.label, w * 0.5, h * 0.44, w * 0.72);
    ctx2d.fillStyle = pal.wax;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('JUMBO WAX · NON-TOXIC', w * 0.5, h * 0.66, w * 0.66);
  }, { width: 512, height: 256, roughness: 0.78, metalness: 0.0 });

  mountSurfaceDecal('crayon_front_label_decal', wrapperMesh, matFrontDecal, [L.rWrapper * 1.48, L.wrapH * 0.42], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_crayon_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.ink;
    for (let b = 0; b < 14; b++) {
      const bx = 30 + b * 14;
      const bw = b % 3 === 0 ? 7 : 4;
      ctx2d.fillRect(bx, 24, bw, 46);
    }
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText(`STUDIO WAX ${pal.code}`, w * 0.5, h * 0.78, w * 0.82);
  }, { width: 256, height: 128, roughness: 0.82, metalness: 0.0 });

  mountSurfaceDecal('crayon_back_stamp_decal', wrapperMesh, matBackDecal, [L.rWrapper * 1.12, L.wrapH * 0.24], {
    face: '-z',
    offsetUV: [0, -0.04 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const starPts = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + Math.PI * 0.5;
    const rad = i % 2 === 0 ? L.rStar : L.rStar * 0.48;
    starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.022 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const clipBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.088 * S, 0.024 * S, 0.008 * S, 1, roleProfile.smoothness));
  const starAng = 0.52;
  const starY = topBandY + L.inkBandH * 0.5;
  const clipBack = markNamedPart(makeMesh('crayon_star_clip_back', clipBackGeo, matBrass));
  clipBack.position.set(
    Math.sin(starAng) * (L.rInkBand + 0.006 * S),
    starY,
    Math.cos(starAng) * (L.rInkBand + 0.006 * S)
  );
  clipBack.rotation.y = starAng;
  animGroup.add(clipBack);

  const starEmblem = markNamedPart(makeMesh('crayon_star_emblem', starGeo, matGlow, false));
  starEmblem.position.set(
    Math.sin(starAng) * (L.rInkBand + 0.020 * S),
    starY + 0.004 * S,
    Math.cos(starAng) * (L.rInkBand + 0.020 * S)
  );
  starEmblem.rotation.set(0, starAng, -0.14);
  animGroup.add(starEmblem);
  starGeo.dispose();
  clipBackGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rWax * 0.99, 0.008 * S, 8, radialSeg);
  const glowRing = markNamedPart(makeMesh('crayon_glow_ring', glowRingGeo, matGlow, false));
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, L.crayonBaseY + L.coneBaseLocalY - 0.012 * S, 0);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  const colliderTargets = [waxMesh, wrapperMesh];

  if (hasBoxCradle) {
    const boxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.boxWall, L.boxRecess, 0.014 * S, { upAxis: '+y' });
    const boxMesh = markNamedPart(makeMesh('crayon_box_cradle', boxGeo, matBox));
    boxMesh.position.set(0, L.boxFootH + L.boxH * 0.5, 0);
    animGroup.add(boxMesh);
    boxGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.022 * S, 0.036 * S, L.boxD + 0.022 * S, 0.010 * S, 1, roleProfile.smoothness));
    const rimMesh = makeMesh('crayon_box_rim', rimGeo, matBoxTrim);
    rimMesh.position.set(0, L.boxFootH + 0.022 * S, 0);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.boxH + 0.012 * S, 0.056 * S, 0.010 * S, 1, 2.8));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.boxFootH, 0.088 * S, 0.010 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const corner = makeMesh(`crayon_box_corner_${tag}`, cornerGeo, matBrass);
        corner.position.set(sx * (L.boxW * 0.5 - 0.014 * S), L.boxFootH + L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.014 * S));
        animGroup.add(corner);

        const foot = makeMesh(`crayon_box_foot_${tag}`, footGeo, matInk);
        foot.position.set(sx * (L.boxW * 0.5 - 0.054 * S), L.boxFootH * 0.5, sz * (L.boxD * 0.5 - 0.054 * S));
        animGroup.add(foot);
      }
    }
    cornerGeo.dispose();
    footGeo.dispose();

    const matBoxDecal = makeCanvasDecal('mat_crayon_box_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF7EA';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.boxTrim;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = pal.ink;
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = 'bold 40px sans-serif';
      ctx2d.fillText('COLOR BOX', w * 0.5, h * 0.5, w * 0.80);
    }, { width: 256, height: 128, roughness: 0.78, metalness: 0.0 });

    mountSurfaceDecal('crayon_box_decal', boxMesh, matBoxDecal, [L.boxW * 0.56, L.boxH * 0.42], {
      face: '+z',
      offsetUV: [0, 0.018 * S],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    addAutoCollider(boxMesh, {
      name: 'col_box_cradle',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  if (hasWaxCurls) {
    const clearanceR = hasBoxCradle ? (L.boxW * 0.5 + 0.065 * S) : (L.rWrapper + 0.055 * S);
    const curlConfigs = [
      { id: 1, x: clearanceR + 0.04 * S, z: 0.14 * S, yaw: 0.4 },
      { id: 2, x: -clearanceR - 0.03 * S, z: 0.12 * S, yaw: -1.1 },
      { id: 3, x: -clearanceR - 0.02 * S, z: -0.15 * S, yaw: 2.3 }
    ];
    for (const cfg of curlConfigs) {
      const curlPts = [
        [0, 0.012 * S, 0],
        [0.038 * S, 0.026 * S, 0.022 * S],
        [0.052 * S, 0.044 * S, -0.018 * S],
        [0.018 * S, 0.038 * S, -0.044 * S],
        [0.008 * S, 0.022 * S, -0.016 * S]
      ];
      const curlGeo = makeTaperedTube(curlPts, [0.007 * S, 0.014 * S, 0.013 * S, 0.009 * S, 0.005 * S], 14, 6, {
        profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0]
      });
      const curlMesh = makeMesh(`wax_curl_${cfg.id}`, curlGeo, matWax);
      curlMesh.position.set(cfg.x, 0, cfg.z);
      curlMesh.rotation.y = cfg.yaw + (rand() - 0.5) * 0.12;
      animGroup.add(curlMesh);
      curlGeo.dispose();
    }

    const nubLen = 0.24 * S;
    const nubWaxGeo = makeLatheProfile([
      [0, -nubLen * 0.5],
      [L.rNub * 0.88, -nubLen * 0.5],
      [L.rNub, -nubLen * 0.42],
      [L.rNub, nubLen * 0.20],
      [L.rNub * 0.36, nubLen * 0.48],
      [0, nubLen * 0.5]
    ], lodSeg(16, 10), null, 35);
    const nubWrapGeo = makeLatheProfile([
      [0, -nubLen * 0.36],
      [L.rNub + 0.004 * S, -nubLen * 0.34],
      [L.rNub + 0.004 * S, nubLen * 0.12],
      [0, nubLen * 0.14]
    ], lodSeg(16, 10), null, 35);
    const nubBandGeo = makeLatheProfile([
      [0, -0.010 * S],
      [L.rNub + 0.007 * S, -0.008 * S],
      [L.rNub + 0.007 * S, 0.008 * S],
      [0, 0.010 * S]
    ], lodSeg(16, 10), null, 35);

    const nubX = clearanceR + 0.06 * S;
    const nubZ = -0.10 * S;
    const nubYaw = 0.62;
    const nubGroup = K.makeGroup('mini_crayon_nub');
    nubGroup.position.set(nubX, L.rNub + 0.004 * S, nubZ);
    nubGroup.rotation.set(0, nubYaw, -Math.PI * 0.5);

    const nubWax = markNamedPart(makeMesh('mini_crayon_wax', nubWaxGeo, matWax));
    const nubWrap = makeMesh('mini_crayon_wrap', nubWrapGeo, matPaper);
    const nubBand1 = makeMesh('mini_crayon_band_1', nubBandGeo, matInk);
    nubBand1.position.y = -nubLen * 0.24;
    const nubBand2 = makeMesh('mini_crayon_band_2', nubBandGeo, matInk);
    nubBand2.position.y = nubLen * 0.02;
    nubGroup.add(nubWax, nubWrap, nubBand1, nubBand2);
    animGroup.add(nubGroup);
    nubWaxGeo.dispose();
    nubWrapGeo.dispose();
    nubBandGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.crayonTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.crayonBaseY + L.wrapBotLocalY + L.wrapH * 0.5, L.rWrapper + 0.016 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, hasBoxCradle ? (L.boxFootH + L.boxH * 0.6) : 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(colliderTargets, {
    name: 'col_crayon_shaft',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}