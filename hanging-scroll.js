// Asset: hanging_scroll | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Traditional East Asian silk-mounted hanging scroll (kakejiku) with turned roller finials, wind-strips, tassels, and procedural ink-wash artwork.
export const meta = {
  id: 'hanging_scroll',
  name: 'Traditional Hanging Scroll',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'decorative_signage', 'customizable_colorway'],
  sceneTags: ['scroll', 'calligraphy', 'east_asia', 'wall_decor', 'banner', 'signage'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall mounting anchor centered on the upper brass rosette',
    slot_1: 'Bottom center of weighted roller for hanging charms or small lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_gold',
      options: ['imperial_gold', 'jade_bamboo', 'crimson_temple']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scrollWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.46,
      max: 0.86,
      step: 0.04
    },
    scrollHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.96,
      max: 1.64,
      step: 0.08
    },
    hasWindStrips: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTassels: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Imperial Gold Scroll',
      values: { colorway: 'imperial_gold', accentColor: '', scrollWidth: 0.62, scrollHeight: 1.28, hasWindStrips: true, hasTassels: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Bamboo Study',
      values: { colorway: 'jade_bamboo', accentColor: '', scrollWidth: 0.46, scrollHeight: 0.96, hasWindStrips: false, hasTassels: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Temple Scroll',
      values: { colorway: 'crimson_temple', accentColor: '', scrollWidth: 0.86, scrollHeight: 1.64, hasWindStrips: true, hasTassels: true, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern-Lit Shrine Scroll',
      values: { colorway: 'crimson_temple', accentColor: '#FF9E2C', scrollWidth: 0.66, scrollHeight: 1.36, hasWindStrips: true, hasTassels: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Gallery Landscape',
      values: { colorway: 'jade_bamboo', accentColor: '#00E5FF', scrollWidth: 0.78, scrollHeight: 1.04, hasWindStrips: true, hasTassels: false, nightMode: false }
    }
  },
  relatedAssets: [
    'paper_wall_lantern',
    'lacquered_calligraphy_desk',
    'ceramic_incense_burner',
    'wooden_shoji_screen'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_gold', 'jade_bamboo', 'crimson_temple'], 'imperial_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scrollWidth = clamp(options.scrollWidth, 0.46, 0.86, 0.62);
  const scrollHeight = clamp(options.scrollHeight, 0.96, 1.64, 1.28);
  const hasWindStrips = options.hasWindStrips !== undefined ? Boolean(options.hasWindStrips) : true;
  const hasTassels = options.hasTassels !== undefined ? Boolean(options.hasTassels) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scrollWidth, scrollHeight, hasWindStrips, hasTassels, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    imperial_gold: {
      brocade: '#B5893E', trimSilk: '#E4C274', paper: '#F5ECD8', wood: '#4A2B18',
      brass: '#D4A24C', finial: '#EDE3CE', cord: '#9E322C', glow: '#FF9E2C',
      inkDark: '#232830', inkMid: '#5A6775', sunHex: '#C93B4B', sealHex: '#B82E2E'
    },
    jade_bamboo: {
      brocade: '#3E6B5C', trimSilk: '#A8C4B0', paper: '#F3EFE4', wood: '#3A2A1E',
      brass: '#C9A458', finial: '#8BBFA8', cord: '#2D5246', glow: '#00E5FF',
      inkDark: '#1F2D28', inkMid: '#4E6B60', sunHex: '#D4A24C', sealHex: '#C43838'
    },
    crimson_temple: {
      brocade: '#7E2429', trimSilk: '#D9A74A', paper: '#F7EFE0', wood: '#2B1B16',
      brass: '#E2B452', finial: '#F0E4CC', cord: '#C93B4B', glow: '#FF9E2C',
      inkDark: '#241E22', inkMid: '#6A5B62', sunHex: '#D9433B', sealHex: '#C92A2A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const sheetD = 0.016;
  const rTopRod = 0.015;
  const rBotRoller = 0.024;
  const rPeg = 0.014;
  const rFinial = 0.027;
  const cordDrop = Math.max(0.14, scrollWidth * 0.28);
  const botRollerY = rBotRoller + (hasTassels ? 0.16 : 0.02);
  const topRodY = botRollerY + scrollHeight;
  const pegY = topRodY + cordDrop;
  const pegZ = 0.036;
  const sheetCenterY = (topRodY + botRollerY) * 0.5;
  const innerW = scrollWidth - 0.09;
  const innerH = scrollHeight - 0.24;
  const artW = innerW - 0.05;
  const artH = innerH - 0.10;
  const artCenterY = sheetCenterY + 0.015;
  const eyeletX = scrollWidth * 0.34;
  const futaiX = scrollWidth * 0.24;
  const futaiW = Math.min(0.058, scrollWidth * 0.09);
  const futaiH = Math.min(0.28, scrollHeight * 0.22);

  const L = strictLayout({
    scrollW: scrollWidth, scrollH: scrollHeight, sheetD,
    rTopRod, rBotRoller, rPeg, rFinial,
    cordDrop, botRollerY, topRodY, pegY, pegZ,
    sheetCenterY, innerW, innerH, artW, artH, artCenterY,
    eyeletX, futaiX, futaiW, futaiH,
    rodW: scrollWidth + 0.032,
    rollerW: scrollWidth + 0.024
  });

  const matBrocade = makeMat('mat_scroll_brocade', 'cloth_accent', {
    color: pal.brocade, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matTrimSilk = makeMat('mat_scroll_trim_silk', 'secondary_trim', {
    color: pal.trimSilk, roughness: 0.72, metalness: 0.06,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_scroll_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matWood = makeMat('mat_scroll_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.62, metalness: 0.04
  });
  const matBrass = makeMat('mat_scroll_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFinial = makeMat('mat_scroll_finial', 'stone_mineral', {
    color: pal.finial, roughness: 0.34, metalness: 0.06
  });
  const matCord = makeMat('mat_scroll_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.82, metalness: 0.02
  });
  const matGlow = makeMat('mat_scroll_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scroll_brocade) matByName.mat_scroll_brocade.color.set(p.brocade);
    if (matByName.mat_scroll_trim_silk) matByName.mat_scroll_trim_silk.color.set(p.trimSilk);
    if (matByName.mat_scroll_paper) matByName.mat_scroll_paper.color.set(p.paper);
    if (matByName.mat_scroll_wood) matByName.mat_scroll_wood.color.set(p.wood);
    if (matByName.mat_scroll_brass) matByName.mat_scroll_brass.color.set(p.brass);
    if (matByName.mat_scroll_finial) matByName.mat_scroll_finial.color.set(p.finial);
    if (matByName.mat_scroll_cord) matByName.mat_scroll_cord.color.set(p.cord);
    if (matByName.mat_scroll_glow) {
      matByName.mat_scroll_glow.color.set(gHex);
      setDayEmissive(matByName.mat_scroll_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_scroll_glow, gHex, 1.35);
    }
  });

  // 1. Static Wall Mounting Rosette & Peg (z = 0 flush back)
  const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036, 0], [0.038, 0.006], [0.030, 0.012], [0.018, 0.016], [0, 0.016]
  ], lodSeg(18, 12)));
  rosetteGeo.rotateX(Math.PI * 0.5);
  const rosetteMesh = markNamedPart(makeMesh('scroll_wall_rosette', rosetteGeo, matBrass));
  rosetteMesh.position.set(0, L.pegY, 0);
  animGroup.add(rosetteMesh);
  rosetteGeo.dispose();

  const pegGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.008], [L.rPeg * 0.72, 0.008], [L.rPeg * 0.64, 0.032],
    [L.rPeg * 1.05, 0.042], [L.rPeg * 0.96, 0.052], [0, 0.056]
  ], lodSeg(14, 10)));
  pegGeo.rotateX(Math.PI * 0.5);
  const pegMesh = markNamedPart(makeMesh('scroll_wall_peg', pegGeo, matWood));
  pegMesh.position.set(0, L.pegY, 0);
  animGroup.add(pegMesh);
  pegGeo.dispose();

  // 2. Zeroed Pendulum Sway Pivot at Wall Peg Axis
  const swayPivot = markNamedPart(mountPivotAtLocal('flag_scroll_pivot', animGroup, [0, L.pegY, L.pegZ], {
    role: 'scroll_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-5, 10], z: [-6, 6] },
    idleMotion: { swayAmpDeg: 1.5, swayHz: 0.35 }
  }));

  const localTopY = L.topRodY - L.pegY;
  const localBotY = L.botRollerY - L.pegY;
  const localSheetY = L.sheetCenterY - L.pegY;
  const localArtY = L.artCenterY - L.pegY;

  // 3. Hanging Silk Cord, Knot, Eyelets & Top Stave (Hasso)
  const cordGeo = makeTaperedTube([
    [-L.eyeletX, localTopY + L.rTopRod * 0.95, 0],
    [-L.eyeletX * 0.48, localTopY * 0.45, 0.003],
    [0, 0.006, 0],
    [L.eyeletX * 0.48, localTopY * 0.45, 0.003],
    [L.eyeletX, localTopY + L.rTopRod * 0.95, 0]
  ], 0.0055, lodSeg(20, 12), lodSeg(8, 6), { profile: 'round', capEnds: true });
  const cordMesh = markNamedPart(makeMesh('scroll_cord', cordGeo, matCord));
  swayPivot.add(cordMesh);
  cordGeo.dispose();

  const knotGeo = makeRoundedBox(0.032, 0.024, 0.018, 0.007, 1, 2.2);
  const knotMesh = makeMesh('scroll_cord_knot', knotGeo, matCord);
  knotMesh.position.set(0, -0.016, 0.004);
  swayPivot.add(knotMesh);
  knotGeo.dispose();

  const topRodGeo = makeLatheProfile([
    [0, -L.rodW * 0.5], [L.rTopRod, -L.rodW * 0.5], [L.rTopRod, L.rodW * 0.5], [0, L.rodW * 0.5]
  ], lodSeg(14, 10));
  topRodGeo.rotateZ(-Math.PI * 0.5);
  const topRod = markNamedPart(makeMesh('scroll_top_rod', topRodGeo, matWood));
  topRod.position.set(0, localTopY, 0);
  swayPivot.add(topRod);
  topRodGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rTopRod * 1.12, 0], [L.rTopRod * 1.12, 0.022], [L.rTopRod * 0.85, 0.028], [0, 0.030]
  ], lodSeg(14, 10)));
  const eyeletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.018, 0.014, 0.004, 1, 2.5));
  const ringGeo = new THREE.TorusGeometry(0.011, 0.0032, 6, 12);

  for (const s of [-1, 1]) {
    const tag = s > 0 ? 'l' : 'r';
    const cap = makeMesh(`scroll_top_cap_${tag}`, topCapGeo, matBrass);
    cap.rotation.z = s > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(s * (L.rodW * 0.5 - 0.010), localTopY, 0);
    swayPivot.add(cap);

    const eyelet = makeMesh(`scroll_eyelet_${tag}`, eyeletGeo, matBrass);
    eyelet.position.set(s * L.eyeletX, localTopY + L.rTopRod * 0.72, 0);
    swayPivot.add(eyelet);

    const ring = makeMesh(`scroll_ring_${tag}`, ringGeo, matBrass);
    ring.position.set(s * L.eyeletX, localTopY + L.rTopRod * 1.45, 0);
    swayPivot.add(ring);
  }
  topCapGeo.dispose(); eyeletGeo.dispose(); ringGeo.dispose();

  // 4. Stepped Brocade Mounting & Rice Paper Artwork Panel (Zero Z-Fighting)
  const outerGeo = makeRoundedBox(L.scrollW, L.scrollH, L.sheetD, 0.004, 2, 2.3);
  const outerMesh = markNamedPart(makeMesh('scroll_brocade_outer', outerGeo, matBrocade));
  outerMesh.position.set(0, localSheetY, 0);
  swayPivot.add(outerMesh);
  outerGeo.dispose();

  const innerGeo = makeRoundedBox(L.innerW, L.innerH, 0.008, 0.003, 1, 2.4);
  const innerMesh = markNamedPart(makeMesh('scroll_brocade_inner', innerGeo, matTrimSilk));
  innerMesh.position.set(0, localArtY, L.sheetD * 0.5 + 0.002);
  swayPivot.add(innerMesh);
  innerGeo.dispose();

  const artGeo = makeRoundedBox(L.artW, L.artH, 0.008, 0.002, 1, 2.5);
  const artPanel = markNamedPart(makeMesh('scroll_art_panel', artGeo, matPaper));
  artPanel.position.set(0, localArtY, L.sheetD * 0.5 + 0.008);
  swayPivot.add(artPanel);
  artGeo.dispose();

  // Back-3/4 Polish: Horizontal Wooden Stiffening Battens on Rear Face
  const battenGeo = makeRoundedBox(L.scrollW * 0.84, 0.022, 0.008, 0.003, 1, 2.4);
  const battenTop = makeMesh('scroll_back_batten_top', battenGeo, matWood);
  battenTop.position.set(0, localArtY + L.innerH * 0.44, -L.sheetD * 0.5 - 0.002);
  swayPivot.add(battenTop);
  const battenBot = makeMesh('scroll_back_batten_bot', battenGeo, matWood);
  battenBot.position.set(0, localArtY - L.innerH * 0.44, -L.sheetD * 0.5 - 0.002);
  swayPivot.add(battenBot);
  battenGeo.dispose();

  // 5. Procedural 512x768 Ink-Wash Landscape & Calligraphy Decal
  const matArtDecal = makeCanvasDecal('mat_scroll_artwork_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paper;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle double ink frame
    ctx2d.strokeStyle = pal.inkMid;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.lineWidth = 1.5;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    // Rising sun / golden moon disc
    ctx2d.fillStyle = pal.sunHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.68, h * 0.24, w * 0.125, 0, Math.PI * 2);
    ctx2d.fill();

    // Distant misty mountain range
    ctx2d.fillStyle = pal.inkMid;
    ctx2d.globalAlpha = 0.42;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.28, h * 0.44, w * 0.52, h * 0.62);
    ctx2d.quadraticCurveTo(w * 0.74, h * 0.40, w - 28, h * 0.68);
    ctx2d.lineTo(w - 28, h - 28);
    ctx2d.lineTo(28, h - 28);
    ctx2d.closePath();
    ctx2d.fill();

    // Foreground mountain peak
    ctx2d.fillStyle = pal.inkDark;
    ctx2d.globalAlpha = 0.82;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.82);
    ctx2d.quadraticCurveTo(w * 0.22, h * 0.58, w * 0.44, h * 0.74);
    ctx2d.quadraticCurveTo(w * 0.64, h * 0.62, w * 0.86, h * 0.84);
    ctx2d.lineTo(w - 28, h - 28);
    ctx2d.lineTo(28, h - 28);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.globalAlpha = 1.0;

    // Stylized bamboo stalks on right margin
    ctx2d.strokeStyle = pal.inkDark;
    ctx2d.lineWidth = 7;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.82, h - 32);
    ctx2d.quadraticCurveTo(w * 0.78, h * 0.66, w * 0.84, h * 0.42);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    for (const [bx, by, dx, dy] of [[0.81, 0.56, -0.14, -0.05], [0.80, 0.64, -0.11, -0.02], [0.83, 0.48, -0.12, -0.06]]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * bx, h * by);
      ctx2d.quadraticCurveTo(w * (bx + dx * 0.6), h * (by + dy * 1.4), w * (bx + dx), h * (by + dy));
      ctx2d.stroke();
    }

    // Vertical calligraphy inscription on upper-left
    ctx2d.fillStyle = pal.inkDark;
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    const glyphs = ['山', '水', '清', '風'];
    for (let i = 0; i < glyphs.length; i++) {
      ctx2d.fillText(glyphs[i], w * 0.22, h * (0.16 + i * 0.088), w * 0.18);
    }

    // Vermilion artist's hanko chop seal
    ctx2d.fillStyle = pal.sealHex;
    ctx2d.fillRect(w * 0.165, h * 0.49, 44, 44);
    ctx2d.strokeStyle = pal.paper;
    ctx2d.lineWidth = 2.5;
    ctx2d.strokeRect(w * 0.165 + 6, h * 0.49 + 6, 32, 32);
  }, { width: 512, height: 768, roughness: 0.86, metalness: 0.0, transparent: false });

  mountSurfaceDecal('scroll_artwork_decal', artPanel, matArtDecal, [L.artW * 0.94, L.artH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: swayPivot
  });

  // 6. Optional Silk Wind-Strips (Futai) — Structure Knob
  if (hasWindStrips) {
    const futaiGeo = makeSubdividedSheet(L.futaiW, L.futaiH, 0.005, {
      segX: 4, segY: 8, curveZ: 0.008, topWidthRatio: 0.92, bottomWidthRatio: 1.0, centered: false
    });
    const futaiTabGeo = makeRoundedBox(L.futaiW * 0.82, 0.016, 0.028, 0.004, 1, 2.2);
    const futaiTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.futaiW * 1.06, 0.014, 0.009, 0.003, 1, 2.5));

    for (const s of [-1, 1]) {
      const tag = s > 0 ? 'l' : 'r';
      const tab = makeMesh(`scroll_futai_tab_${tag}`, futaiTabGeo, matTrimSilk);
      tab.position.set(s * L.futaiX, localTopY - 0.008, 0.014);
      swayPivot.add(tab);

      const strip = markNamedPart(makeMesh(`scroll_futai_${tag}`, futaiGeo, matTrimSilk));
      strip.position.set(s * L.futaiX, localTopY - 0.010, L.sheetD * 0.5 + 0.018);
      swayPivot.add(strip);

      const tip = makeMesh(`scroll_futai_tip_${tag}`, futaiTipGeo, matBrass);
      tip.position.set(s * L.futaiX, localTopY - 0.010 - L.futaiH, L.sheetD * 0.5 + 0.025);
      swayPivot.add(tip);
    }
    futaiGeo.dispose(); futaiTabGeo.dispose(); futaiTipGeo.dispose();
  }

  // 7. Weighted Bottom Roller (Jikubou), Collars, Turned Finials (Jikusaki) & Emissive Seal Boss
  const rollerGeo = makeLatheProfile([
    [0, -L.rollerW * 0.5], [L.rBotRoller, -L.rollerW * 0.5],
    [L.rBotRoller, L.rollerW * 0.5], [0, L.rollerW * 0.5]
  ], lodSeg(18, 12));
  rollerGeo.rotateZ(-Math.PI * 0.5);
  const rollerMesh = markNamedPart(makeMesh('scroll_bottom_roller', rollerGeo, matWood));
  rollerMesh.position.set(0, localBotY, 0);
  swayPivot.add(rollerMesh);
  rollerGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBotRoller * 1.12, 0], [L.rBotRoller * 1.16, 0.008],
    [L.rBotRoller * 1.12, 0.016], [0, 0.016]
  ], lodSeg(16, 10)));

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBotRoller * 0.96, 0], [L.rFinial, 0.014],
    [L.rFinial * 1.04, 0.036], [L.rFinial * 0.82, 0.050], [0, 0.054]
  ], lodSeg(16, 10)));

  const capGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011, 0)));

  for (const s of [-1, 1]) {
    const tag = s > 0 ? 'l' : 'r';
    const collar = makeMesh(`scroll_collar_${tag}`, collarGeo, matBrass);
    collar.rotation.z = s > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    collar.position.set(s * (L.rollerW * 0.5 - 0.004), localBotY, 0);
    swayPivot.add(collar);

    const finial = markNamedPart(makeMesh(`scroll_finial_${tag}`, finialGeo, matFinial));
    finial.rotation.z = s > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(s * (L.rollerW * 0.5 + 0.010), localBotY, 0);
    swayPivot.add(finial);

    const capGem = makeMesh(`scroll_cap_gem_${tag}`, capGemGeo, matGlow, false);
    capGem.position.set(s * (L.rollerW * 0.5 + 0.064), localBotY, 0);
    swayPivot.add(capGem);
  }
  collarGeo.dispose(); finialGeo.dispose(); capGemGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.034, 0.016, 0.006, 1, 2.6));
  const bossMesh = markNamedPart(makeMesh('scroll_roller_boss', bossGeo, matBrass));
  bossMesh.position.set(0, localBotY, L.rBotRoller + 0.002);
  swayPivot.add(bossMesh);
  bossGeo.dispose();

  const sealGem = markNamedPart(makeMesh('scroll_seal_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014, 0))), matGlow, false));
  sealGem.position.set(0, localBotY, L.rBotRoller + 0.013);
  swayPivot.add(sealGem);

  // 8. Optional Hanging Roller-End Silk Tassels — Structure Knob
  if (hasTassels) {
    const tasselRingGeo = new THREE.TorusGeometry(0.009, 0.0028, 6, 10);
    const tasselCordGeo = makeLatheProfile([
      [0, -0.042], [0.0042, -0.042], [0.0042, 0.004], [0, 0.004]
    ], lodSeg(8, 6));
    const tasselBeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.011], [0.010, -0.006], [0.011, 0], [0.010, 0.006], [0, 0.011]
    ], lodSeg(12, 8)));
    const tasselSkirtGeo = makeLatheProfile([
      [0, -0.095], [0.018, -0.092], [0.015, -0.048], [0.008, -0.008], [0, 0]
    ], lodSeg(12, 8));

    for (const s of [-1, 1]) {
      const tag = s > 0 ? 'l' : 'r';
      const tx = s * (L.rollerW * 0.5 + 0.004);
      const ty = localBotY - L.rBotRoller * 1.08;

      const tRing = makeMesh(`scroll_tassel_ring_${tag}`, tasselRingGeo, matBrass);
      tRing.position.set(tx, ty, 0);
      swayPivot.add(tRing);

      const tCord = makeMesh(`scroll_tassel_cord_${tag}`, tasselCordGeo, matCord);
      tCord.position.set(tx, ty - 0.006, 0);
      swayPivot.add(tCord);

      const tBead = makeMesh(`scroll_tassel_bead_${tag}`, tasselBeadGeo, matBrass);
      tBead.position.set(tx, ty - 0.050, 0);
      swayPivot.add(tBead);

      const tSkirt = markNamedPart(makeMesh(`scroll_tassel_skirt_${tag}`, tasselSkirtGeo, matCord));
      tSkirt.position.set(tx, ty - 0.058, 0);
      swayPivot.add(tSkirt);
    }
    tasselRingGeo.dispose(); tasselCordGeo.dispose(); tasselBeadGeo.dispose(); tasselSkirtGeo.dispose();
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('wall_mount', animGroup, [0, L.pegY, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['vfx_status']
  });
  addSocket('slot_1', swayPivot, [0, localBotY - L.rBotRoller, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_hanging_scroll',
    type: 'box',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}