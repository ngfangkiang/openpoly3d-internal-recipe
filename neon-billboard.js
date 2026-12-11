// Asset: neon_billboard | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Stylized neon street billboard with recessed illuminated display, 3D neon tubing, optional service catwalk & gooseneck floodlights.

export const meta = {
  id: 'neon_billboard',
  name: 'Neon Billboard',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'customizable_colorway', 'night_emissive'],
  sceneTags: ['signage', 'billboard', 'neon', 'cyberpunk', 'city', 'street', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top gantry rail mount for auxiliary spotlight, antenna, or roof signifier',
    slot_1: 'Left catwalk or plinth deck anchor for maintenance toolbox or small prop',
    slot_2: 'Right catwalk or plinth deck anchor for safety cone or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_magenta',
      options: ['cyber_magenta', 'arcade_amber', 'metro_cyan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.0,
      max: 3.8,
      step: 0.2
    },
    hasCatwalk: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    spotlightCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 0,
      max: 4,
      step: 1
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cyber Magenta Hero',
      values: { colorway: 'cyber_magenta', accentColor: '', boardWidth: 2.8, hasCatwalk: true, spotlightCount: 3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Metro Sign',
      values: { colorway: 'metro_cyan', accentColor: '', boardWidth: 2.0, hasCatwalk: false, spotlightCount: 0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Arcade Highway Board',
      values: { colorway: 'arcade_amber', accentColor: '', boardWidth: 3.8, hasCatwalk: true, spotlightCount: 4, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Midnight Neon Overdrive',
      values: { colorway: 'cyber_magenta', accentColor: '#00E5FF', boardWidth: 3.0, hasCatwalk: true, spotlightCount: 3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Gantry',
      values: { colorway: 'arcade_amber', accentColor: '#FF3B6B', boardWidth: 3.4, hasCatwalk: false, spotlightCount: 2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cyber_street_lamp',
    'rooftop_neon_sign',
    'hologram_kiosk_stand',
    'street_utility_junction_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_magenta', 'arcade_amber', 'metro_cyan'], 'cyber_magenta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 2.0, 3.8, 2.8);
  const hasCatwalk = options.hasCatwalk !== undefined ? Boolean(options.hasCatwalk) : true;
  const spotlightCount = clampInt(options.spotlightCount, 0, 4, 3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasCatwalk, spotlightCount, nightMode, scale: scaleVal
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
    cyber_magenta: {
      concrete: '#7A828E',
      frame: '#2C3340',
      trim: '#465063',
      steel: '#A8B6C6',
      brass: '#D4A24C',
      neonA: '#FF3B6B',
      neonB: '#00E5FF',
      posterBg: '#161B2E',
      posterSub: '#2A1B3D'
    },
    arcade_amber: {
      concrete: '#827E78',
      frame: '#32363F',
      trim: '#524942',
      steel: '#B4BCC6',
      brass: '#E2AC48',
      neonA: '#FF9E2C',
      neonB: '#FF3B6B',
      posterBg: '#231824',
      posterSub: '#3A1F2B'
    },
    metro_cyan: {
      concrete: '#757E88',
      frame: '#263442',
      trim: '#3D5266',
      steel: '#B8C4D0',
      brass: '#C99B48',
      neonA: '#00E5FF',
      neonB: '#56E39F',
      posterBg: '#10202E',
      posterSub: '#183448'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_magenta;
  const neonAHex = resolveHex(accentColor, pal.neonA);
  const neonBHex = pal.neonB;

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 1.52 * S;
  const boardD = 0.28 * S;
  const recessBorder = 0.11 * S;
  const recessDepth = 0.085 * S;
  const plinthH = 0.34 * S;
  const plinthCapH = 0.065 * S;
  const plinthW = Math.max(boardW * 0.68, 1.48 * S);
  const plinthD = 0.78 * S;
  const pylonSpan = boardW * 0.56;
  const pylonW = 0.15 * S;
  const pylonD = 0.17 * S;
  const boardBotY = 1.88 * S;
  const boardCenterY = boardBotY + boardH * 0.5;
  const boardTopY = boardBotY + boardH;
  const gantryY = boardTopY + 0.11 * S;
  const catwalkY = boardBotY - 0.18 * S;
  const catwalkD = 0.44 * S;
  const catwalkZ = boardD * 0.5 + catwalkD * 0.5 + 0.03 * S;
  const rTube = 0.022 * S;
  const rBolt = 0.016 * S;
  const rArm = 0.018 * S;
  const rRail = 0.017 * S;

  const L = strictLayout({
    S, boardW, boardH, boardD, recessBorder, recessDepth,
    plinthH, plinthCapH, plinthW, plinthD,
    pylonSpan, pylonW, pylonD,
    boardBotY, boardCenterY, boardTopY, gantryY,
    catwalkY, catwalkD, catwalkZ,
    rTube, rBolt, rArm, rRail
  });

  const matConcrete = makeMat('mat_billboard_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_billboard_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.18,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_billboard_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.28
  });
  const matSteel = makeMat('mat_billboard_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_billboard_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_billboard_glass', 'glass_clear', {
    color: '#A8E4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.20, depthWrite: false, side: THREE.FrontSide
  });
  const matNeonA = makeMat('mat_billboard_neon_a', 'emissive_core', {
    color: neonAHex, roughness: 0.14, metalness: 0.08,
    emissive: neonAHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: neonAHex, dayEmissiveIntensity: 0.28,
    nightEmissive: neonAHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matNeonB = makeMat('mat_billboard_neon_b', 'emissive_core', {
    color: neonBHex, roughness: 0.14, metalness: 0.08,
    emissive: neonBHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: neonBHex, dayEmissiveIntensity: 0.22,
    nightEmissive: neonBHex, nightEmissiveIntensity: 1.35
  });

  const matPoster = makeCanvasDecal('mat_billboard_poster', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, pal.posterBg);
    grad.addColorStop(0.55, pal.posterSub);
    grad.addColorStop(1, '#101424');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.22)';
    ctx2d.lineWidth = 2;
    for (let x = 32; x < w; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h * 0.62);
      ctx2d.lineTo(x + (x - w * 0.5) * 0.35, h);
      ctx2d.stroke();
    }
    for (let y = h * 0.66; y < h; y += 18) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = neonAHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.20, h * 0.44, 52, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.posterBg;
    for (let sy = 0; sy < 4; sy++) {
      ctx2d.fillRect(w * 0.20 - 56, h * 0.44 + 8 + sy * 11, 112, 4);
    }

    ctx2d.strokeStyle = neonBHex;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NEON CITY', w * 0.36, h * 0.38, w * 0.56);

    ctx2d.fillStyle = neonBHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('OPEN 24H // ARCADE PLAZA', w * 0.36, h * 0.62, w * 0.56);

    ctx2d.fillStyle = neonAHex;
    ctx2d.fillRect(w * 0.36, h * 0.76, w * 0.32, 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(w * 0.70, h * 0.76, w * 0.14, 12);
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.34,
    metalness: 0.04,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 0.85 : 0.12,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.12,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 0.85
  });

  const matHazard = makeCanvasDecal('mat_billboard_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#242933';
    for (let i = -h; i < w + h; i += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 14, 0);
      ctx2d.lineTo(i - h + 14, h);
      ctx2d.lineTo(i - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#242933';
    ctx2d.fillRect(14, h * 0.24, w - 28, h * 0.52);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLT', w * 0.5, h * 0.50, w - 36);
  }, { width: 192, height: 96, transparent: false, roughness: 0.45, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_magenta;
    const nA = rHex(applied.accentColor, p.neonA);
    if (matByName.mat_billboard_concrete) matByName.mat_billboard_concrete.color.set(p.concrete);
    if (matByName.mat_billboard_frame) matByName.mat_billboard_frame.color.set(p.frame);
    if (matByName.mat_billboard_trim) matByName.mat_billboard_trim.color.set(p.trim);
    if (matByName.mat_billboard_steel) matByName.mat_billboard_steel.color.set(p.steel);
    if (matByName.mat_billboard_brass) matByName.mat_billboard_brass.color.set(p.brass);
    if (matByName.mat_billboard_neon_a) {
      matByName.mat_billboard_neon_a.color.set(nA);
      setDayEmissive(matByName.mat_billboard_neon_a, nA, 0.28);
      setNightEmissive(matByName.mat_billboard_neon_a, nA, 1.55);
    }
    if (matByName.mat_billboard_neon_b) {
      matByName.mat_billboard_neon_b.color.set(p.neonB);
      setDayEmissive(matByName.mat_billboard_neon_b, p.neonB, 0.22);
      setNightEmissive(matByName.mat_billboard_neon_b, p.neonB, 1.35);
    }
    if (matByName.mat_billboard_poster) {
      setDayEmissive(matByName.mat_billboard_poster, '#FFFFFF', 0.12);
      setNightEmissive(matByName.mat_billboard_poster, '#FFFFFF', 0.85);
    }
  });

  const baseNodes = [];
  const frameNodes = [];
  const catwalkNodes = [];

  // 1. Concrete Plinth & Stepped Cap
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, {
    segments: 2, smoothness: 2.35, taper: 0.92
  }));
  const plinthMesh = markNamedPart(makeMesh('billboard_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  baseNodes.push(plinthMesh);
  plinthGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.10 * S, L.plinthCapH, L.plinthD - 0.10 * S, 0.020 * S, {
    segments: 2, smoothness: 2.4
  }));
  const plinthCap = markNamedPart(makeMesh('billboard_plinth_cap', plinthCapGeo, matTrim));
  plinthCap.position.set(0, L.plinthH + L.plinthCapH * 0.5, 0);
  animGroup.add(plinthCap);
  baseNodes.push(plinthCap);
  plinthCapGeo.dispose();

  // 2. Twin Structural Pylons, Base Flanges, Anchor Bolts & Cross-Bracing
  const pylonBaseY = L.plinthH + L.plinthCapH;
  const pylonH = L.boardBotY + 0.18 * S - pylonBaseY;
  const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, pylonH, L.pylonD, 0.022 * S, {
    segments: 2, smoothness: 2.4
  }));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.11 * S, 0.042 * S, L.pylonD + 0.11 * S, 0.012 * S, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.032 * S, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * (L.pylonSpan * 0.5);

    const pylon = markNamedPart(makeMesh(`billboard_pylon_${tag}`, pylonGeo, matSteel));
    pylon.position.set(px, pylonBaseY + pylonH * 0.5 - 0.015 * S, 0);
    animGroup.add(pylon);
    baseNodes.push(pylon);

    const flange = makeMesh(`billboard_flange_${tag}`, flangeGeo, matTrim);
    flange.position.set(px, pylonBaseY + 0.021 * S, 0);
    animGroup.add(flange);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`billboard_anchor_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matBrass);
        bolt.position.set(px + bx * (L.pylonW * 0.5 + 0.028 * S), pylonBaseY + 0.048 * S, bz * (L.pylonD * 0.5 + 0.028 * S));
        animGroup.add(bolt);
      }
    }
  }
  pylonGeo.dispose(); flangeGeo.dispose(); boltGeo.dispose();

  const midBeamY = pylonBaseY + pylonH * 0.48;
  const midBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonSpan + L.pylonW * 0.4, 0.10 * S, 0.11 * S, 0.016 * S, 1, 2.5));
  const midBeam = markNamedPart(makeMesh('billboard_mid_beam', midBeamGeo, matTrim));
  midBeam.position.set(0, midBeamY, 0);
  animGroup.add(midBeam);
  baseNodes.push(midBeam);
  midBeamGeo.dispose();

  // Rear X-bracing struts offset cleanly in Z so zero intersection Z-fighting
  const braceHalfX = L.pylonSpan * 0.5;
  makeStrutBetween('billboard_xbrace_a', [-braceHalfX, pylonBaseY + 0.16 * S, -0.024 * S], [braceHalfX, L.boardBotY - 0.04 * S, -0.024 * S], 0.024 * S, matSteel, { embed: 0.02 * S, parent: animGroup });
  makeStrutBetween('billboard_xbrace_b', [braceHalfX, pylonBaseY + 0.16 * S, 0.024 * S], [-braceHalfX, L.boardBotY - 0.04 * S, 0.024 * S], 0.024 * S, matSteel, { embed: 0.02 * S, parent: animGroup });

  // 3. Main Billboard Cabinet (Recessed Front Display)
  const cabGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.recessBorder, L.recessDepth, 0.020 * S, { face: '+z' });
  const cabMesh = markNamedPart(makeMesh('billboard_cabinet', cabGeo, matFrame));
  cabMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(cabMesh);
  frameNodes.push(cabMesh);
  cabGeo.dispose();

  const innerW = L.boardW - L.recessBorder * 2 - 0.024 * S;
  const innerH = L.boardH - L.recessBorder * 2 - 0.024 * S;
  const backplateD = 0.024 * S;
  const recessBackZ = L.boardD * 0.5 - L.recessDepth;

  const backplateGeo = makeRoundedBox(innerW, innerH, backplateD, 0.008 * S, 1, 2.4);
  const backplate = markNamedPart(makeMesh('billboard_display_backplate', backplateGeo, matTrim));
  backplate.position.set(0, L.boardCenterY, recessBackZ + backplateD * 0.5 + 0.008 * S);
  animGroup.add(backplate);
  backplateGeo.dispose();

  mountSurfaceDecal('billboard_poster_decal', backplate, matPoster, [innerW * 0.96, innerH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(innerW + 0.010 * S, innerH + 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const glassPane = markNamedPart(makeMesh('billboard_glass_pane', glassGeo, matGlass, false));
  glassPane.position.set(0, L.boardCenterY, L.boardD * 0.5 - 0.016 * S);
  animGroup.add(glassPane);
  glassGeo.dispose();

  // 4. Sculpted 3D Neon Border Tubes + Standoff Clips
  const neonZ = L.boardD * 0.5 + 0.030 * S;
  const neonHalfW = L.boardW * 0.5 - 0.055 * S;
  const neonHalfH = L.boardH * 0.5 - 0.055 * S;
  const tubeTopGeo = makeTaperedTube([[-neonHalfW, L.boardCenterY + neonHalfH, neonZ], [neonHalfW, L.boardCenterY + neonHalfH, neonZ]], L.rTube, 10, 8);
  const tubeBotGeo = makeTaperedTube([[-neonHalfW, L.boardCenterY - neonHalfH, neonZ], [neonHalfW, L.boardCenterY - neonHalfH, neonZ]], L.rTube, 10, 8);
  const tubeLeftGeo = makeTaperedTube([[neonHalfW, L.boardCenterY - neonHalfH + 0.04 * S, neonZ], [neonHalfW, L.boardCenterY + neonHalfH - 0.04 * S, neonZ]], L.rTube, 8, 8);
  const tubeRightGeo = makeTaperedTube([[-neonHalfW, L.boardCenterY - neonHalfH + 0.04 * S, neonZ], [-neonHalfW, L.boardCenterY + neonHalfH - 0.04 * S, neonZ]], L.rTube, 8, 8);

  animGroup.add(markNamedPart(makeMesh('billboard_neon_top', tubeTopGeo, matNeonA, false)));
  animGroup.add(markNamedPart(makeMesh('billboard_neon_bottom', tubeBotGeo, matNeonA, false)));
  animGroup.add(markNamedPart(makeMesh('billboard_neon_left', tubeLeftGeo, matNeonB, false)));
  animGroup.add(markNamedPart(makeMesh('billboard_neon_right', tubeRightGeo, matNeonB, false)));
  tubeTopGeo.dispose(); tubeBotGeo.dispose(); tubeLeftGeo.dispose(); tubeRightGeo.dispose();

  for (const [si, sx, sy] of [
    [1, -neonHalfW * 0.65, L.boardCenterY + neonHalfH],
    [2, neonHalfW * 0.65, L.boardCenterY + neonHalfH],
    [3, -neonHalfW * 0.65, L.boardCenterY - neonHalfH],
    [4, neonHalfW * 0.65, L.boardCenterY - neonHalfH],
    [5, neonHalfW, L.boardCenterY],
    [6, -neonHalfW, L.boardCenterY]
  ]) {
    makeStrutBetween(`billboard_neon_clip_${si}`, [sx, sy, L.boardD * 0.5 - 0.012 * S], [sx, sy, neonZ], 0.011 * S, matTrim, { embed: 0.006 * S, parent: animGroup });
  }

  // 5. Top Gantry Rail & Optional Gooseneck Floodlights
  const gantryW = L.boardW - 0.16 * S;
  const gantryGeo = bakeConvexEdgeHighlight(makeRoundedBox(gantryW, 0.075 * S, 0.12 * S, 0.016 * S, 1, 2.5));
  const gantryMesh = markNamedPart(makeMesh('billboard_top_gantry', gantryGeo, matTrim));
  gantryMesh.position.set(0, L.gantryY, 0);
  animGroup.add(gantryMesh);
  frameNodes.push(gantryMesh);
  gantryGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(`billboard_gantry_post_${sx > 0 ? 'l' : 'r'}`, [sx * (gantryW * 0.42), L.boardTopY - 0.02 * S, 0], [sx * (gantryW * 0.42), L.gantryY + 0.02 * S, 0], 0.026 * S, matSteel, { embed: 0.01 * S, parent: animGroup });
  }

  if (spotlightCount > 0) {
    const hoodGeo = makeLatheProfile([
      [0, 0.11 * S],
      [0.032 * S, 0.105 * S],
      [0.056 * S, 0.068 * S],
      [0.088 * S, 0.010 * S],
      [0.092 * S, 0],
      [0, 0]
    ], 12);
    const lensGeo = new THREE.CylinderGeometry(0.072 * S, 0.072 * S, 0.014 * S, 12);

    for (let i = 0; i < spotlightCount; i++) {
      const frac = spotlightCount === 1 ? 0 : (i / (spotlightCount - 1)) * 2 - 1;
      const lx = frac * (L.boardW * 0.36);
      const armPts = [
        [lx, L.gantryY, 0.02 * S],
        [lx, L.gantryY + 0.14 * S, 0.16 * S],
        [lx, L.gantryY + 0.16 * S, 0.44 * S],
        [lx, L.gantryY + 0.06 * S, 0.56 * S]
      ];
      const armGeo = makeTaperedTube(armPts, L.rArm, 12, 8);
      const armMesh = makeMesh(`billboard_lamp_arm_${i + 1}`, armGeo, matSteel);
      animGroup.add(armMesh);
      armGeo.dispose();

      const hood = makeMesh(`billboard_lamp_hood_${i + 1}`, hoodGeo, matTrim);
      hood.position.set(lx, L.gantryY + 0.02 * S, 0.56 * S);
      hood.rotation.x = 0.52;
      animGroup.add(hood);

      const lens = makeMesh(`billboard_lamp_lens_${i + 1}`, lensGeo, matNeonB, false);
      lens.position.set(lx, L.gantryY + 0.008 * S, 0.552 * S);
      lens.rotation.x = 0.52;
      animGroup.add(lens);
    }
    hoodGeo.dispose(); lensGeo.dispose();
  }

  // 6. Hero Asymmetry: Right-Side Arrow Marquee Fin (-X) & Left-Side Transformer Box + Conduit (+X)
  const arrowPts = [
    [0, 0.24 * S],
    [0.34 * S, 0.24 * S],
    [0.52 * S, 0],
    [0.34 * S, -0.24 * S],
    [0, -0.24 * S]
  ];
  const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, 0.08 * S, 0.014 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const arrowFin = markNamedPart(makeMesh('billboard_side_arrow', arrowGeo, matFrame));
  arrowFin.rotation.y = Math.PI;
  arrowFin.position.set(-L.boardW * 0.5 + 0.02 * S, L.boardCenterY + 0.14 * S, 0);
  animGroup.add(arrowFin);
  frameNodes.push(arrowFin);
  arrowGeo.dispose();

  const arrowNeonGeo = makeTaperedTube([
    [-L.boardW * 0.5 - 0.03 * S, L.boardCenterY + 0.30 * S, 0.056 * S],
    [-L.boardW * 0.5 - 0.30 * S, L.boardCenterY + 0.30 * S, 0.056 * S],
    [-L.boardW * 0.5 - 0.44 * S, L.boardCenterY + 0.14 * S, 0.056 * S],
    [-L.boardW * 0.5 - 0.30 * S, L.boardCenterY - 0.02 * S, 0.056 * S],
    [-L.boardW * 0.5 - 0.03 * S, L.boardCenterY - 0.02 * S, 0.056 * S]
  ], 0.016 * S, 16, 8);
  animGroup.add(makeMesh('billboard_side_arrow_neon', arrowNeonGeo, matNeonB, false));
  arrowNeonGeo.dispose();

  const jboxW = 0.24 * S;
  const jboxH = 0.34 * S;
  const jboxD = 0.20 * S;
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(jboxW, jboxH, jboxD, 0.022 * S, { segments: 2, smoothness: 2.4 }));
  const jbox = markNamedPart(makeMesh('billboard_junction_box', jboxGeo, matTrim));
  jbox.position.set(L.pylonSpan * 0.5 + L.pylonW * 0.5 + jboxW * 0.5 - 0.016 * S, midBeamY + 0.08 * S, 0);
  animGroup.add(jbox);
  jboxGeo.dispose();

  mountSurfaceDecal('billboard_hazard_decal', jbox, matHazard, [jboxW * 0.78, jboxH * 0.36], {
    face: '+z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const conduitGeo = makeTaperedTube([
    [L.pylonSpan * 0.5 + L.pylonW * 0.5 + jboxW * 0.45, midBeamY + 0.08 * S + jboxH * 0.45, -0.02 * S],
    [L.pylonSpan * 0.5 + L.pylonW * 0.5 + jboxW * 0.45, L.boardBotY - 0.08 * S, -0.04 * S],
    [L.pylonSpan * 0.5 + 0.02 * S, L.boardBotY + 0.12 * S, -L.boardD * 0.5 - 0.02 * S],
    [L.pylonSpan * 0.34, L.boardCenterY - 0.14 * S, -L.boardD * 0.5 + 0.01 * S]
  ], 0.022 * S, 16, 8);
  animGroup.add(markNamedPart(makeMesh('billboard_power_conduit', conduitGeo, matBrass)));
  conduitGeo.dispose();

  // 7. Back-3/4 Polish: Rear Service Access Panel, Louvers & Upper Support Struts
  const rearPanelW = L.boardW * 0.46;
  const rearPanelH = L.boardH * 0.62;
  const rearPanelGeo = makeRecessedPanel(rearPanelW, rearPanelH, 0.045 * S, 0.045 * S, 0.022 * S, 0.008 * S, { face: '-z' });
  const rearPanel = markNamedPart(makeMesh('billboard_rear_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.boardCenterY, -L.boardD * 0.5 - 0.016 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.036 * S, 0.034 * S, 0.006 * S, 1, 2.4));
  for (const [li, ly] of [[1, 0.22], [2, 0.0], [3, -0.22]]) {
    const louver = makeMesh(`billboard_rear_louver_${li}`, louverGeo, matSteel);
    louver.position.set(-L.boardW * 0.33, L.boardCenterY + ly * S, -L.boardD * 0.5 - 0.014 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  for (const sx of [-1, 1]) {
    const px = sx * (L.pylonSpan * 0.5);
    makeStrutBetween(`billboard_rear_strut_${sx > 0 ? 'l' : 'r'}`, [px, L.boardBotY - 0.22 * S, -L.pylonD * 0.4], [px, L.boardCenterY + 0.34 * S, -L.boardD * 0.5 - 0.01 * S], 0.026 * S, matSteel, { embed: 0.02 * S, parent: animGroup });
  }

  // 8. Optional Front Service Catwalk, Safety Handrails & Side Access Ladder
  if (hasCatwalk) {
    const cwW = L.boardW - 0.14 * S;
    const cwDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(cwW, 0.055 * S, L.catwalkD, 0.014 * S, 1, 2.5));
    const cwDeck = markNamedPart(makeMesh('billboard_catwalk_deck', cwDeckGeo, matSteel));
    cwDeck.position.set(0, L.catwalkY, L.catwalkZ);
    animGroup.add(cwDeck);
    catwalkNodes.push(cwDeck);
    cwDeckGeo.dispose();

    for (const [bi, bx] of [[1, -cwW * 0.38], [2, 0], [3, cwW * 0.38]]) {
      makeStrutBetween(`billboard_catwalk_bracket_${bi}`, [bx, L.catwalkY - 0.30 * S, 0.04 * S], [bx, L.catwalkY - 0.01 * S, L.catwalkZ + L.catwalkD * 0.34], 0.022 * S, matTrim, { embed: 0.018 * S, parent: animGroup });
    }

    const railTopY = L.catwalkY + 0.64 * S;
    const railMidY = L.catwalkY + 0.34 * S;
    const railFrontZ = L.catwalkZ + L.catwalkD * 0.5 - 0.03 * S;
    const railBackZ = L.catwalkZ - L.catwalkD * 0.5 + 0.03 * S;
    const postXs = [-cwW * 0.46, -cwW * 0.16, cwW * 0.16, cwW * 0.46];

    for (const [pi, px] of postXs.entries()) {
      makeStrutBetween(`billboard_rail_post_${pi + 1}`, [px, L.catwalkY, railFrontZ], [px, railTopY, railFrontZ], L.rRail, matSteel, { embed: 0.015 * S, parent: animGroup });
    }
    makeStrutBetween('billboard_rail_top_front', [-cwW * 0.46, railTopY, railFrontZ], [cwW * 0.46, railTopY, railFrontZ], L.rRail, matBrass, { embed: 0.01 * S, parent: animGroup });
    makeStrutBetween('billboard_rail_mid_front', [-cwW * 0.46, railMidY, railFrontZ], [cwW * 0.46, railMidY, railFrontZ], L.rRail * 0.85, matSteel, { embed: 0.01 * S, parent: animGroup });

    for (const sx of [-1, 1]) {
      const sideX = sx * (cwW * 0.46);
      makeStrutBetween(`billboard_rail_side_top_${sx > 0 ? 'l' : 'r'}`, [sideX, railTopY, railFrontZ], [sideX, railTopY, railBackZ], L.rRail, matBrass, { embed: 0.01 * S, parent: animGroup });
      makeStrutBetween(`billboard_rail_side_post_${sx > 0 ? 'l' : 'r'}`, [sideX, L.catwalkY, railBackZ], [sideX, railTopY, railBackZ], L.rRail, matSteel, { embed: 0.015 * S, parent: animGroup });
    }

    // Side Access Ladder along Right Pylon (-X)
    const ladX = -L.pylonSpan * 0.5 - L.pylonW * 0.5 - 0.06 * S;
    const ladHalfZ = 0.12 * S;
    const ladBotY = pylonBaseY;
    const ladTopY = L.catwalkY + 0.06 * S;
    makeStrutBetween('billboard_ladder_rail_f', [ladX, ladBotY, ladHalfZ], [ladX, ladTopY, ladHalfZ], 0.015 * S, matSteel, { embed: 0.015 * S, parent: animGroup });
    makeStrutBetween('billboard_ladder_rail_b', [ladX, ladBotY, -ladHalfZ], [ladX, ladTopY, -ladHalfZ], 0.015 * S, matSteel, { embed: 0.015 * S, parent: animGroup });

    const rungCount = 5;
    for (let r = 0; r < rungCount; r++) {
      const ry = ladBotY + ((r + 0.6) / rungCount) * (ladTopY - ladBotY);
      makeStrutBetween(`billboard_ladder_rung_${r + 1}`, [ladX, ry, -ladHalfZ], [ladX, ry, ladHalfZ], 0.011 * S, matBrass, { embed: 0.01 * S, parent: animGroup });
    }
    makeStrutBetween('billboard_ladder_tie_top', [ladX, ladTopY - 0.18 * S, 0], [-L.pylonSpan * 0.5, ladTopY - 0.18 * S, 0], 0.014 * S, matTrim, { embed: 0.015 * S, parent: animGroup });
  }

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.gantryY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [hasCatwalk ? L.boardW * 0.28 : L.plinthW * 0.30, hasCatwalk ? L.catwalkY + 0.03 * S : L.plinthH + L.plinthCapH, hasCatwalk ? L.catwalkZ : 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [hasCatwalk ? -L.boardW * 0.28 : -L.plinthW * 0.30, hasCatwalk ? L.catwalkY + 0.03 * S : L.plinthH + L.plinthCapH, hasCatwalk ? L.catwalkZ : 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseNodes, {
    name: 'col_billboard_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(frameNodes, {
    name: 'col_billboard_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasCatwalk && catwalkNodes.length > 0) {
    addAutoCollider(catwalkNodes, {
      name: 'col_billboard_catwalk',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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