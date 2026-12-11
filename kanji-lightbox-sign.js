// Asset: kanji_lightbox_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Freestanding Japanese kanji lightbox street sign with recessed double-sided acrylic panels,
// steel stanchions, rear conduit junction box, optional rain canopy, and asymmetric side chochin lantern.

export const meta = {
  id: 'kanji_lightbox_sign',
  name: 'Kanji Lightbox Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['signage', 'billboard', 'kanji', 'lightbox', 'street', 'japan', 'neon', 'lamp'],
  region: ['east_asia', 'japan'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of sign crown or canopy for rooftop beacons or perched props',
    slot_1: 'Upper right stanchion mount for hanging banners, lanterns, or street sensors',
    front_entry: 'Front ground approach zone for sidewalk interaction or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tokyo_crimson',
      options: ['tokyo_crimson', 'cyber_cyan', 'izakaya_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.65,
      min: 2.20,
      max: 3.40,
      step: 0.15
    },
    hasSideLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopCanopy: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tokyo Ramen Lightbox',
      values: { colorway: 'tokyo_crimson', accentColor: '', signHeight: 2.65, hasSideLantern: true, hasTopCanopy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Sign',
      values: { colorway: 'izakaya_amber', accentColor: '', signHeight: 2.20, hasSideLantern: false, hasTopCanopy: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Neon Pylon',
      values: { colorway: 'cyber_cyan', accentColor: '', signHeight: 3.40, hasSideLantern: true, hasTopCanopy: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Shinjuku Glow',
      values: { colorway: 'cyber_cyan', accentColor: '#FF3B6B', signHeight: 2.80, hasSideLantern: true, hasTopCanopy: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Lantern Stand',
      values: { colorway: 'izakaya_amber', accentColor: '#FF9E2C', signHeight: 2.50, hasSideLantern: true, hasTopCanopy: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'neon_alley_billboard',
    'izakaya_paper_lantern_post',
    'street_vending_kiosk',
    'subway_exit_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tokyo_crimson', 'cyber_cyan', 'izakaya_amber'], 'tokyo_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.20, 3.40, 2.65);
  const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
  const hasTopCanopy = options.hasTopCanopy !== undefined ? Boolean(options.hasTopCanopy) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, hasSideLantern, hasTopCanopy, nightMode, scale: scaleVal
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
    tokyo_crimson: {
      stone: '#7A828E', frame: '#2E343E', trim: '#B8C4D0', brass: '#D4A24C',
      darkMetal: '#3A414A', panelBg: '#FFF6E5', panelInk: '#1F232A',
      stamp: '#C93B4B', neon: '#FF3B6B', lantern: '#E84848', lanternGlow: '#FF7A3D'
    },
    cyber_cyan: {
      stone: '#525964', frame: '#232833', trim: '#98A8B8', brass: '#D4A24C',
      darkMetal: '#2E333B', panelBg: '#E6F9FF', panelInk: '#132238',
      stamp: '#FF3B6B', neon: '#00E5FF', lantern: '#3BD6FF', lanternGlow: '#00E5FF'
    },
    izakaya_amber: {
      stone: '#847D74', frame: '#3C2F28', trim: '#C8B294', brass: '#D4A24C',
      darkMetal: '#3A3532', panelBg: '#FFF2D6', panelInk: '#2B1B12',
      stamp: '#C93B4B', neon: '#FF9E2C', lantern: '#F26B3A', lanternGlow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tokyo_crimson;
  const neonHex = resolveHex(accentColor, pal.neon);

  const S = scaleVal;
  const totalH = signHeight * S;
  const baseW = 0.86 * S;
  const baseD = 0.56 * S;
  const baseH = 0.24 * S;
  const collarH = 0.055 * S;
  const rPost = 0.036 * S;
  const boxW = 0.72 * S;
  const boxD = 0.24 * S;
  const postX = boxW * 0.5 + rPost + 0.032 * S;
  const boxBotY = baseH + collarH + 0.42 * S;
  const canopyClearH = hasTopCanopy ? 0.16 * S : 0.04 * S;
  const boxTopY = totalH - canopyClearH;
  const boxH = Math.max(1.05 * S, boxTopY - boxBotY);
  const boxCenterY = boxBotY + boxH * 0.5;
  const coreD = boxD * 0.44;
  const bayD = boxD * 0.34;
  const bayBorder = 0.058 * S;
  const bayRecess = bayD * 0.62;
  const topSocketY = hasTopCanopy ? boxTopY + 0.17 * S : boxTopY + 0.09 * S;

  const L = strictLayout({
    S, totalH, baseW, baseD, baseH, collarH, rPost,
    boxW, boxD, postX, boxBotY, boxTopY, boxH, boxCenterY,
    coreD, bayD, bayBorder, bayRecess, topSocketY
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matStone = makeMat('mat_sign_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: weather
  });
  const matFrame = makeMat('mat_sign_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.65,
    microTexture: true, microKind: 'panel_lines', weathering: weather
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, weathering: weather
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_sign_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82, weathering: weather
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.20, depthWrite: false, side: THREE.FrontSide
  });
  const matNeon = makeMat('mat_sign_neon', 'emissive_core', {
    color: neonHex, roughness: 0.16, metalness: 0.08,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.22,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLantern = makeMat('mat_sign_lantern', 'emissive_core', {
    color: pal.lantern, roughness: 0.48, metalness: 0.02,
    emissive: pal.lanternGlow, emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: pal.lanternGlow, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.lanternGlow, nightEmissiveIntensity: 1.15
  });

  const drawKanjiPanel = (ctx2d, w, h, isBack) => {
    ctx2d.fillStyle = pal.panelBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(0,0,0,0.06)';
    ctx2d.lineWidth = 2;
    for (let y = 24; y < h; y += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(16, y);
      ctx2d.lineTo(w - 16, y);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = pal.stamp;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = pal.panelInk;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);

    ctx2d.fillStyle = pal.stamp;
    ctx2d.fillRect(42, 42, w - 84, 54);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(isBack ? 'OPEN 24H · TOKYO' : 'RAMEN · IZAKAYA', w * 0.5, 69, w - 104);

    // Bold geometric calligraphy glyphs (rendered via vector strokes for universal headless clarity)
    ctx2d.strokeStyle = pal.panelInk;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    const drawGlyph = (cx, cy, gSize, variant) => {
      const s = gSize * 0.5;
      ctx2d.lineWidth = Math.max(12, gSize * 0.13);
      if (variant === 0) {
        // Stylized Kanji "大 / 天" inspired motif
        ctx2d.beginPath();
        ctx2d.moveTo(cx - s * 0.78, cy - s * 0.65); ctx2d.lineTo(cx + s * 0.78, cy - s * 0.65);
        ctx2d.moveTo(cx - s * 0.90, cy - s * 0.12); ctx2d.lineTo(cx + s * 0.90, cy - s * 0.12);
        ctx2d.moveTo(cx, cy - s * 0.65); ctx2d.quadraticCurveTo(cx - s * 0.08, cy + s * 0.45, cx - s * 0.85, cy + s * 0.88);
        ctx2d.moveTo(cx + s * 0.05, cy - s * 0.05); ctx2d.quadraticCurveTo(cx + s * 0.35, cy + s * 0.50, cx + s * 0.88, cy + s * 0.88);
        ctx2d.stroke();
      } else if (variant === 1) {
        // Stylized Kanji "日 / 味" inspired motif
        ctx2d.beginPath();
        ctx2d.rect(cx - s * 0.62, cy - s * 0.72, s * 1.24, s * 1.44);
        ctx2d.moveTo(cx - s * 0.60, cy); ctx2d.lineTo(cx + s * 0.60, cy);
        ctx2d.moveTo(cx, cy - s * 0.90); ctx2d.lineTo(cx, cy + s * 0.92);
        ctx2d.stroke();
      } else {
        // Stylized Kanji "門 / 屋" inspired motif
        ctx2d.beginPath();
        ctx2d.moveTo(cx - s * 0.82, cy - s * 0.78); ctx2d.lineTo(cx + s * 0.82, cy - s * 0.78);
        ctx2d.moveTo(cx - s * 0.76, cy - s * 0.78); ctx2d.lineTo(cx - s * 0.76, cy + s * 0.85);
        ctx2d.moveTo(cx + s * 0.76, cy - s * 0.78); ctx2d.lineTo(cx + s * 0.76, cy + s * 0.85);
        ctx2d.moveTo(cx - s * 0.36, cy - s * 0.25); ctx2d.lineTo(cx + s * 0.36, cy - s * 0.25);
        ctx2d.moveTo(cx, cy - s * 0.55); ctx2d.lineTo(cx, cy + s * 0.65);
        ctx2d.moveTo(cx - s * 0.45, cy + s * 0.52); ctx2d.lineTo(cx + s * 0.45, cy + s * 0.52);
        ctx2d.stroke();
      }
    };

    drawGlyph(w * 0.5, h * 0.32, 108, isBack ? 1 : 0);
    drawGlyph(w * 0.5, h * 0.56, 108, isBack ? 2 : 1);
    drawGlyph(w * 0.5, h * 0.78, 92, isBack ? 0 : 2);

    // Traditional red hanko stamp seal in lower corner
    ctx2d.fillStyle = pal.stamp;
    ctx2d.fillRect(w - 92, h - 98, 46, 46);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w - 86, h - 92, 34, 34);
    ctx2d.beginPath();
    ctx2d.moveTo(w - 69, h - 86); ctx2d.lineTo(w - 69, h - 64);
    ctx2d.moveTo(w - 80, h - 75); ctx2d.lineTo(w - 58, h - 75);
    ctx2d.stroke();
  };

  const matFrontDecal = makeCanvasDecal('mat_sign_front_decal', (ctx2d, w, h) => drawKanjiPanel(ctx2d, w, h, false), {
    width: 384, height: 512, roughness: 0.28, metalness: 0.04, transparent: false,
    emissive: pal.panelBg, emissiveIntensity: nightMode ? 0.92 : 0.14,
    dayEmissive: pal.panelBg, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.panelBg, nightEmissiveIntensity: 0.92
  });

  const matBackDecal = makeCanvasDecal('mat_sign_back_decal', (ctx2d, w, h) => drawKanjiPanel(ctx2d, w, h, true), {
    width: 384, height: 512, roughness: 0.28, metalness: 0.04, transparent: false,
    emissive: pal.panelBg, emissiveIntensity: nightMode ? 0.88 : 0.12,
    dayEmissive: pal.panelBg, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.panelBg, nightEmissiveIntensity: 0.88
  });

  const matSubPlaqueDecal = makeCanvasDecal('mat_sign_sub_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 04 · OPEN', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.18, transparent: false });

  const matHazardDecal = makeCanvasDecal('mat_sign_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E232B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('220V AC', w * 0.5, h * 0.5, w - 24);
  }, { width: 128, height: 96, roughness: 0.36, metalness: 0.10, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tokyo_crimson;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_sign_stone) matByName.mat_sign_stone.color.set(p.stone);
    if (matByName.mat_sign_frame) matByName.mat_sign_frame.color.set(p.frame);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_dark_metal) matByName.mat_sign_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_sign_neon) {
      matByName.mat_sign_neon.color.set(nHex);
      setDayEmissive(matByName.mat_sign_neon, nHex, 0.22);
      setNightEmissive(matByName.mat_sign_neon, nHex, 1.45);
    }
    if (matByName.mat_sign_lantern) {
      matByName.mat_sign_lantern.color.set(p.lantern);
      setDayEmissive(matByName.mat_sign_lantern, p.lanternGlow, 0.18);
      setNightEmissive(matByName.mat_sign_lantern, p.lanternGlow, 1.15);
    }
    if (matByName.mat_sign_front_decal) {
      setDayEmissive(matByName.mat_sign_front_decal, p.panelBg, 0.14);
      setNightEmissive(matByName.mat_sign_front_decal, p.panelBg, 0.92);
    }
    if (matByName.mat_sign_back_decal) {
      setDayEmissive(matByName.mat_sign_back_decal, p.panelBg, 0.12);
      setNightEmissive(matByName.mat_sign_back_decal, p.panelBg, 0.88);
    }
  });

  // 1. Weighted Concrete Plinth & Cast-Iron Base Collar
  const plinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, { segments: 2, smoothness: smooth, taper: 0.93 });
  const plinthMesh = markNamedPart(makeMesh('sign_concrete_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.92, L.collarH, L.baseD * 0.82, 0.014 * S, { segments: 2, smoothness: smooth }));
  const collarMesh = markNamedPart(makeMesh('sign_base_collar', collarGeo, matDarkMetal));
  collarMesh.position.set(0, L.baseH + L.collarH * 0.5 - 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.045 * S, 0.11 * S, 0.010 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`base_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matFrame);
      pad.position.set(sx * (L.baseW * 0.5 - 0.045 * S), 0.024 * S, sz * (L.baseD * 0.5 - 0.045 * S));
      animGroup.add(pad);

      const bolt = makeMesh(`base_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.40), L.baseH + L.collarH - 0.002 * S, sz * (L.baseD * 0.32));
      animGroup.add(bolt);
    }
  }
  footPadGeo.dispose();
  boltGeo.dispose();

  // 2. Twin Steel Stanchion Posts, Flanged Collars & Cross-Brace
  const postTopY = L.boxTopY + (hasTopCanopy ? 0.04 * S : 0.05 * S);
  const postBaseY = L.baseH + L.collarH - 0.02 * S;
  const postLen = postTopY - postBaseY;
  const postProfile = [
    [0, 0],
    [L.rPost * 1.48, 0],
    [L.rPost * 1.48, 0.04 * S],
    [L.rPost * 1.05, 0.08 * S],
    [L.rPost, postLen - 0.04 * S],
    [L.rPost * 1.18, postLen - 0.02 * S],
    [L.rPost * 0.92, postLen],
    [0, postLen]
  ];
  const postGeo = makeLatheProfile(postProfile, 12);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.7, 0.052 * S, L.rPost * 2.7, 0.010 * S, 1, 2.8));
  const braceBarGeo = makeRoundedBox(0.085 * S, 0.042 * S, 0.055 * S, 0.008 * S, 1, 2.8);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`stanchion_post_${side}`, postGeo, matDarkMetal));
    post.position.set(sx * L.postX, postBaseY, 0);
    animGroup.add(post);

    for (const [ci, cy] of [[1, L.boxBotY + 0.14 * S], [2, L.boxCenterY], [3, L.boxTopY - 0.14 * S]]) {
      const clampMesh = makeMesh(`stanchion_clamp_${side}_${ci}`, clampGeo, matTrim);
      clampMesh.position.set(sx * L.postX, cy, 0);
      animGroup.add(clampMesh);

      const bridge = makeMesh(`stanchion_bridge_${side}_${ci}`, braceBarGeo, matDarkMetal);
      bridge.position.set(sx * (L.postX - 0.042 * S), cy, 0);
      animGroup.add(bridge);
    }
  }
  postGeo.dispose();
  clampGeo.dispose();
  braceBarGeo.dispose();

  // Lower Cross-Beam & Sub-Plaque
  const lowerBarY = L.baseH + L.collarH + 0.21 * S;
  const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2.02, 0.044 * S, 0.052 * S, 0.008 * S, 1, 2.8));
  const crossBeam = markNamedPart(makeMesh('lower_cross_beam', crossBeamGeo, matDarkMetal));
  crossBeam.position.set(0, lowerBarY, 0);
  animGroup.add(crossBeam);
  crossBeamGeo.dispose();

  const subPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.72, 0.19 * S, 0.046 * S, 0.010 * S, { segments: 2, smoothness: smooth }));
  const subPlaque = markNamedPart(makeMesh('lower_sub_plaque', subPlaqueGeo, matFrame));
  subPlaque.position.set(0, lowerBarY, 0);
  animGroup.add(subPlaque);
  subPlaqueGeo.dispose();

  mountSurfaceDecal('sub_plaque_front_decal', subPlaque, matSubPlaqueDecal, [L.boxW * 0.64, 0.15 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Main Vertical Lightbox Cabinet (Core + Front/Back Recessed Bays + Acrylic Decals + Glass)
  const coreGeo = makeRoundedBox(L.boxW - 0.016 * S, L.boxH - 0.016 * S, L.coreD, 0.020 * S, { segments: 2, smoothness: smooth });
  const coreMesh = markNamedPart(makeMesh('lightbox_cabinet_core', coreGeo, matFrame));
  coreMesh.position.set(0, L.boxCenterY, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const innerW = L.boxW - L.bayBorder * 2.08;
  const innerH = L.boxH - L.bayBorder * 2.08;
  const bayOffsetZ = L.coreD * 0.5 + L.bayD * 0.5 - 0.012 * S;
  const backPlaneZ = L.coreD * 0.5 + L.bayD - 0.012 * S - L.bayRecess;

  const frontBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.boxW, L.boxH, L.bayD, L.bayBorder, L.bayRecess, 0.012 * S, { upAxis: '+z' }));
  const frontBay = markNamedPart(makeMesh('lightbox_frame_front', frontBayGeo, matTrim));
  frontBay.position.set(0, L.boxCenterY, bayOffsetZ);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  const backBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.boxW, L.boxH, L.bayD, L.bayBorder, L.bayRecess, 0.012 * S, { upAxis: '-z' }));
  const backBay = markNamedPart(makeMesh('lightbox_frame_back', backBayGeo, matTrim));
  backBay.position.set(0, L.boxCenterY, -bayOffsetZ);
  animGroup.add(backBay);
  backBayGeo.dispose();

  const backingGeo = makeRoundedBox(innerW, innerH, 0.014 * S, 0.004 * S, 1, 2.8);
  const frontBacking = markNamedPart(makeMesh('lightbox_acrylic_front', backingGeo, matFrame));
  frontBacking.position.set(0, L.boxCenterY, backPlaneZ + 0.008 * S);
  animGroup.add(frontBacking);

  const backBacking = markNamedPart(makeMesh('lightbox_acrylic_back', backingGeo, matFrame));
  backBacking.position.set(0, L.boxCenterY, -(backPlaneZ + 0.008 * S));
  animGroup.add(backBacking);
  backingGeo.dispose();

  mountSurfaceDecal('kanji_panel_front_decal', frontBacking, matFrontDecal, [innerW * 0.96, innerH * 0.96], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('kanji_panel_back_decal', backBacking, matBackDecal, [innerW * 0.96, innerH * 0.96], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const glassGeo = makeRoundedBox(innerW * 0.98, innerH * 0.98, 0.008 * S, 0.002 * S, 1, 2.8);
  const glassFront = makeMesh('lightbox_glass_front', glassGeo, matGlass, false);
  glassFront.position.set(0, L.boxCenterY, backPlaneZ + 0.032 * S);
  animGroup.add(glassFront);

  const glassBack = makeMesh('lightbox_glass_back', glassGeo, matGlass, false);
  glassBack.position.set(0, L.boxCenterY, -(backPlaneZ + 0.032 * S));
  animGroup.add(glassBack);
  glassGeo.dispose();

  // Chunky Corner Gusset Brackets & Brass Rivets
  const cornerLGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.048 * S], [0.048 * S, 0.048 * S], [0.048 * S, 0.010 * S], [-0.010 * S, 0.010 * S], [-0.010 * S, -0.048 * S], [-0.048 * S, -0.048 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 6);
  const frameOuterZ = bayOffsetZ + L.bayD * 0.5;

  for (const sz of [-1, 1]) {
    const faceTag = sz > 0 ? 'f' : 'b';
    for (const [ci, sx, sy, rotZ] of [
      [1, -1, 1, 0],
      [2, 1, 1, -Math.PI * 0.5],
      [3, 1, -1, Math.PI],
      [4, -1, -1, Math.PI * 0.5]
    ]) {
      const bracket = makeMesh(`cabinet_corner_${faceTag}_${ci}`, cornerLGeo, matDarkMetal);
      bracket.position.set(sx * (L.boxW * 0.5 - 0.030 * S), L.boxCenterY + sy * (L.boxH * 0.5 - 0.030 * S), sz * (frameOuterZ + 0.006 * S));
      bracket.rotation.z = rotZ;
      animGroup.add(bracket);

      const rivet = makeMesh(`cabinet_rivet_${faceTag}_${ci}`, rivetGeo, matBrass);
      rivet.rotation.x = Math.PI * 0.5;
      rivet.position.set(sx * (L.boxW * 0.5 - 0.042 * S), L.boxCenterY + sy * (L.boxH * 0.5 - 0.042 * S), sz * (frameOuterZ + 0.015 * S));
      animGroup.add(rivet);
    }
  }
  cornerLGeo.dispose();
  rivetGeo.dispose();

  // Side Recessed Cooling Vents & Localized Vertical Neon Accent Strips
  const ventW = 0.030 * S;
  const ventH = L.boxH * 0.24;
  const ventD = L.coreD * 0.72;
  const ventGeoL = makeRecessedPanel(ventW, ventH, ventD, 0.016 * S, 0.016 * S, 0.004 * S, { upAxis: '+x' });
  const ventGeoR = makeRecessedPanel(ventW, ventH, ventD, 0.016 * S, 0.016 * S, 0.004 * S, { upAxis: '-x' });
  const ventL = makeMesh('cabinet_vent_l', ventGeoL, matDarkMetal);
  ventL.position.set(L.boxW * 0.5 - 0.006 * S, L.boxBotY + L.boxH * 0.24, 0);
  animGroup.add(ventL);
  const ventR = makeMesh('cabinet_vent_r', ventGeoR, matDarkMetal);
  ventR.position.set(-(L.boxW * 0.5 - 0.006 * S), L.boxBotY + L.boxH * 0.24, 0);
  animGroup.add(ventR);
  ventGeoL.dispose();
  ventGeoR.dispose();

  const rNeon = 0.010 * S;
  for (const sx of [-1, 1]) {
    const neonPts = [
      [sx * (L.boxW * 0.5 + 0.006 * S), L.boxBotY + 0.10 * S, frameOuterZ - 0.010 * S],
      [sx * (L.boxW * 0.5 + 0.006 * S), L.boxTopY - 0.10 * S, frameOuterZ - 0.010 * S]
    ];
    const neonGeo = makeTaperedTube(neonPts, rNeon, 8, 8);
    const neonTube = makeMesh(`neon_trim_strip_${sx > 0 ? 'l' : 'r'}`, neonGeo, matNeon, false);
    animGroup.add(neonTube);
    neonGeo.dispose();
  }

  // 4. Back-3/4 Electrical Junction Box & Armored Power Conduit
  const jBoxW = 0.20 * S;
  const jBoxH = 0.22 * S;
  const jBoxD = 0.10 * S;
  const jBoxX = -L.postX * 0.55;
  const jBoxY = lowerBarY + 0.04 * S;
  const jBoxZ = -0.068 * S;

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(jBoxW, jBoxH, jBoxD, 0.012 * S, { segments: 2, smoothness: smooth }));
  const jBox = markNamedPart(makeMesh('rear_junction_box', jBoxGeo, matDarkMetal));
  jBox.position.set(jBoxX, jBoxY, jBoxZ);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  mountSurfaceDecal('junction_hazard_decal', jBox, matHazardDecal, [jBoxW * 0.68, jBoxH * 0.44], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rConduit = 0.014 * S;
  const conduitPts = [
    [jBoxX, L.baseH + L.collarH - 0.015 * S, jBoxZ],
    [jBoxX, jBoxY - jBoxH * 0.35, jBoxZ],
    [jBoxX, jBoxY + jBoxH * 0.45, jBoxZ],
    [jBoxX * 0.65, L.boxBotY - 0.06 * S, -0.05 * S],
    [jBoxX * 0.45, L.boxBotY + 0.02 * S, -0.02 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, rConduit, 18, 8);
  const conduitMesh = markNamedPart(makeMesh('rear_power_conduit', conduitGeo, matTrim));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 5. Top-Down Crown Detail (Maintenance Hatch, Lifting Eyes & Status Beacon)
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.56, 0.026 * S, L.boxD * 0.68, 0.008 * S, 1, 2.8));
  const hatchMesh = markNamedPart(makeMesh('top_maintenance_hatch', hatchGeo, matDarkMetal));
  hatchMesh.position.set(0, L.boxTopY + 0.010 * S, 0);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const eyeRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
  for (const sx of [-1, 1]) {
    const eye = makeMesh(`top_lifting_eye_${sx > 0 ? 'l' : 'r'}`, eyeRingGeo, matBrass);
    eye.position.set(sx * (L.boxW * 0.36), L.boxTopY + 0.024 * S, 0);
    animGroup.add(eye);
  }
  eyeRingGeo.dispose();

  const beaconGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.018 * S],
    [0.026 * S, 0.022 * S], [0.024 * S, 0.052 * S], [0.012 * S, 0.068 * S], [0, 0.072 * S]
  ], 10);
  const beaconMesh = markNamedPart(makeMesh('top_status_beacon', beaconGeo, matNeon, false));
  beaconMesh.position.set(-L.boxW * 0.18, L.boxTopY + 0.018 * S, 0);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  // 6. Optional Structure Knob 1: Curved Top Rain Canopy & Diagonal Struts
  if (hasTopCanopy) {
    const canopyW = L.boxW + 0.28 * S;
    const canopyProf = [
      [-0.24 * S, 0.00],
      [-0.22 * S, 0.045 * S],
      [-0.08 * S, 0.115 * S],
      [0.08 * S, 0.125 * S],
      [0.24 * S, 0.065 * S],
      [0.27 * S, 0.015 * S],
      [0.24 * S, -0.012 * S],
      [0.06 * S, 0.075 * S],
      [-0.08 * S, 0.070 * S],
      [-0.22 * S, -0.012 * S]
    ];
    const canopyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(canopyProf, canopyW, 0.010 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const canopyMesh = markNamedPart(makeMesh('top_rain_canopy', canopyGeo, matFrame));
    canopyMesh.position.set(0, L.boxTopY + 0.045 * S, 0.02 * S);
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    const lipBarGeo = makeRoundedBox(canopyW * 0.94, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.8);
    const lipBar = makeMesh('canopy_front_neon_bar', lipBarGeo, matNeon, false);
    lipBar.position.set(0, L.boxTopY + 0.042 * S, 0.255 * S);
    animGroup.add(lipBar);
    lipBarGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `canopy_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.postX, L.boxTopY - 0.14 * S, 0.015 * S],
        [sx * (L.postX - 0.02 * S), L.boxTopY + 0.095 * S, 0.19 * S],
        0.013 * S,
        matTrim,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // 7. Optional Structure Knob 2: Asymmetric Cantilevered Side Chochin Lantern
  if (hasSideLantern) {
    const armY = L.boxTopY - 0.18 * S;
    const armEndX = L.postX + 0.26 * S;
    const armPts = [
      [L.postX - 0.01 * S, armY, 0],
      [L.postX + 0.14 * S, armY + 0.02 * S, 0],
      [armEndX, armY, 0],
      [armEndX + 0.03 * S, armY + 0.035 * S, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.018 * S, 0.015 * S, 0.013 * S, 0.010 * S], 12, 8);
    const armMesh = markNamedPart(makeMesh('side_lantern_arm', armGeo, matDarkMetal));
    animGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      'side_lantern_brace',
      [L.postX, armY - 0.18 * S, 0],
      [L.postX + 0.17 * S, armY + 0.01 * S, 0],
      0.011 * S,
      matDarkMetal,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );

    // Bridge arm to lantern top cap with zero floating gap
    const lanternTopY = armY - 0.075 * S;
    makeStrutBetween(
      'side_lantern_chain',
      [armEndX, armY + 0.005 * S, 0],
      [armEndX, lanternTopY - 0.010 * S, 0],
      0.008 * S,
      matBrass,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );

    const lanternH = 0.34 * S;
    const rLantern = 0.105 * S;
    const lanternBotY = lanternTopY - lanternH;
    const lanternProf = [
      [0, 0],
      [rLantern * 0.48, 0],
      [rLantern * 0.88, lanternH * 0.16],
      [rLantern * 1.00, lanternH * 0.35],
      [rLantern * 0.96, lanternH * 0.50],
      [rLantern * 1.00, lanternH * 0.65],
      [rLantern * 0.88, lanternH * 0.84],
      [rLantern * 0.48, lanternH],
      [0, lanternH]
    ];
    const lanternGeo = makeLatheProfile(lanternProf, 14);
    const lanternBody = markNamedPart(makeMesh('side_chochin_lantern', lanternGeo, matLantern, false));
    lanternBody.position.set(armEndX, lanternBotY, 0);
    animGroup.add(lanternBody);
    lanternGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [rLantern * 0.56, 0], [rLantern * 0.56, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const capTop = makeMesh('side_lantern_cap_top', capGeo, matBrass);
    capTop.position.set(armEndX, lanternTopY - 0.016 * S, 0);
    animGroup.add(capTop);

    const capBot = makeMesh('side_lantern_cap_bot', capGeo, matBrass);
    capBot.position.set(armEndX, lanternBotY - 0.010 * S, 0);
    animGroup.add(capBot);
    capGeo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0.01 * S], [0.012 * S, 0.075 * S], [0.015 * S, 0.095 * S], [0, 0.105 * S]
    ], 8);
    const tassel = makeMesh('side_lantern_tassel', tasselGeo, matBrass);
    tassel.position.set(armEndX, lanternBotY - 0.105 * S, 0);
    animGroup.add(tassel);
    tasselGeo.dispose();
  }

  // 8. Standard Sockets & Low-Poly Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.postX + 0.24 * S, L.boxTopY - 0.18 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.baseD * 0.5 + 0.18 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, collarMesh], {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([coreMesh, frontBay, backBay], {
    name: 'col_sign_cabinet',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}