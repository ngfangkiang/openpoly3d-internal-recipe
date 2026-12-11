// Asset: wooden_soroban_abacus | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sculpted Japanese 1:4 wooden soroban abacus with biconical lathe beads, brass corner clasps, quick-reset lever, and optional desk display cradle.

export const meta = {
  id: 'wooden_soroban_abacus',
  name: 'Wooden Soroban Abacus',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'desktop_prop', 'customizable_colorway'],
  sceneTags: ['soroban', 'abacus', 'wood', 'japanese', 'calculator', 'retro_tech', 'desk', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the upper frame rail for small desk charms or status markers',
    slot_1: 'Front desk-edge tray slot for a stylus, chalk, or miniature brass weight'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hinoki_classic',
      options: ['hinoki_classic', 'ebony_lacquer', 'birch_academy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rodCount: {
      type: 'number',
      group: 'proportion',
      default: 11,
      min: 7,
      max: 15,
      step: 2
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    resetPressed: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Hinoki Classic Soroban',
      values: { colorway: 'hinoki_classic', accentColor: '', rodCount: 11, hasDisplayStand: true, resetPressed: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Desk Flat',
      values: { colorway: 'birch_academy', accentColor: '', rodCount: 7, hasDisplayStand: false, resetPressed: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ebony Master 15-Rod',
      values: { colorway: 'ebony_lacquer', accentColor: '', rodCount: 15, hasDisplayStand: true, resetPressed: 0.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Ebony Reset Illuminated',
      values: { colorway: 'ebony_lacquer', accentColor: '#FF9E2C', rodCount: 11, hasDisplayStand: true, resetPressed: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Flat 13-Rod Mid-Clear',
      values: { colorway: 'hinoki_classic', accentColor: '#00E5FF', rodCount: 13, hasDisplayStand: false, resetPressed: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_desk_inkwell',
    'wooden_calligraphy_brush_rack',
    'vintage_mechanical_calculator',
    'japanese_ledger_book'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hinoki_classic', 'ebony_lacquer', 'birch_academy'], 'hinoki_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rawRods = clampInt(options.rodCount, 7, 15, 11);
  const rodCount = rawRods % 2 === 0 ? rawRods + 1 : rawRods;
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const resetPressed = clamp(options.resetPressed, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rodCount, hasDisplayStand, resetPressed, nightMode, scale: scaleVal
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
    hinoki_classic: {
      frame: '#7D4F2B',
      bead: '#B97A45',
      beam: '#4B2E19',
      bamboo: '#DFC08A',
      brass: '#D4A24C',
      felt: '#32423A',
      inlay: '#FFF3D6',
      glow: '#FF9E2C'
    },
    ebony_lacquer: {
      frame: '#2B272B',
      bead: '#8F5830',
      beam: '#1E1B1F',
      bamboo: '#C9A875',
      brass: '#E2B454',
      felt: '#4C2026',
      inlay: '#F2E5C6',
      glow: '#00E5FF'
    },
    birch_academy: {
      frame: '#A67C52',
      bead: '#D5A774',
      beam: '#6E4726',
      bamboo: '#E7CFA0',
      brass: '#B89B6A',
      felt: '#394652',
      inlay: '#FFF6E5',
      glow: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hinoki_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rodPitch = 0.056 * S;
  const rBead = 0.0255 * S;
  const beadLen = 0.032 * S;
  const rRod = 0.0046 * S;
  const rRivet = 0.0065 * S;
  const rDot = 0.0055 * S;

  const innerW = rodCount * rodPitch + 0.026 * S;
  const frameThickX = 0.038 * S;
  const frameThickZ = 0.038 * S;
  const frameW = innerW + 2 * frameThickX;
  const frameH = 0.068 * S;

  const heavenSpan = 2.05 * beadLen;
  const beamD = 0.028 * S;
  const beamH = 0.044 * S;
  const earthSpan = 5.15 * beadLen;
  const innerD = heavenSpan + beamD + earthSpan;
  const frameD = innerD + 2 * frameThickZ;

  const zTopRail = -innerD * 0.5 - frameThickZ * 0.5;
  const zBotRail = innerD * 0.5 + frameThickZ * 0.5;
  const zHeavenMin = -innerD * 0.5;
  const zHeavenMax = zHeavenMin + heavenSpan;
  const zBeam = zHeavenMax + beamD * 0.5;
  const zEarthMin = zHeavenMax + beamD;
  const zEarthMax = innerD * 0.5;

  const footH = 0.014 * S;
  const standTiltRad = hasDisplayStand ? 0.38 : 0.0;
  const standBaseH = 0.020 * S;
  const bodyCenterY = hasDisplayStand
    ? standBaseH + frameH * 0.5 * Math.cos(standTiltRad) + frameD * 0.5 * Math.sin(standTiltRad)
    : footH + frameH * 0.5;

  const slot1Y = hasDisplayStand ? standBaseH + 0.004 * S : footH;
  const slot1Z = hasDisplayStand ? frameD * 0.5 * Math.cos(standTiltRad) + 0.052 * S : frameD * 0.5 + 0.048 * S;

  const L = strictLayout({
    S, rodCount, rodPitch, rBead, beadLen, rRod, rRivet, rDot,
    innerW, frameThickX, frameThickZ, frameW, frameH,
    heavenSpan, beamD, beamH, earthSpan, innerD, frameD,
    zTopRail, zBotRail, zHeavenMin, zHeavenMax, zBeam, zEarthMin, zEarthMax,
    footH, standTiltRad, standBaseH, bodyCenterY, slot1Y, slot1Z
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const matFrame = makeMat('mat_soroban_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matBead = makeMat('mat_soroban_bead', 'primary_surface', {
    color: pal.bead, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'wood'
  });
  const matBeam = makeMat('mat_soroban_beam', 'secondary_trim', {
    color: pal.beam, roughness: 0.64, metalness: 0.03
  });
  const matBamboo = makeMat('mat_soroban_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.58, metalness: 0.02
  });
  const matBrass = makeMat('mat_soroban_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFelt = makeMat('mat_soroban_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'cloth'
  });
  const matInlay = makeMat('mat_soroban_inlay', 'emissive_core', {
    color: pal.inlay, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hinoki_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_soroban_frame) matByName.mat_soroban_frame.color.set(p.frame);
    if (matByName.mat_soroban_bead) matByName.mat_soroban_bead.color.set(p.bead);
    if (matByName.mat_soroban_beam) matByName.mat_soroban_beam.color.set(p.beam);
    if (matByName.mat_soroban_bamboo) matByName.mat_soroban_bamboo.color.set(p.bamboo);
    if (matByName.mat_soroban_brass) matByName.mat_soroban_brass.color.set(p.brass);
    if (matByName.mat_soroban_felt) matByName.mat_soroban_felt.color.set(p.felt);
    if (matByName.mat_soroban_inlay) {
      matByName.mat_soroban_inlay.color.set(p.inlay);
      setDayEmissive(matByName.mat_soroban_inlay, gHex, 0.12);
      setNightEmissive(matByName.mat_soroban_inlay, gHex, 1.25);
    }
  });

  const sorobanBody = markNamedPart(makeGroup('soroban_body'));
  sorobanBody.position.set(0, L.bodyCenterY, 0);
  sorobanBody.rotation.set(L.standTiltRad, 0, 0);
  animGroup.add(sorobanBody);

  // Outer mortise-and-tenon wooden frame rails
  const horizRailGeo = makeRoundedBox(L.frameW, L.frameH, L.frameThickZ, 0.010 * S, 2, smoothVal);
  const topRail = markNamedPart(makeMesh('frame_rail_top', horizRailGeo, matFrame));
  topRail.position.set(0, 0, L.zTopRail);
  sorobanBody.add(topRail);

  const botRail = markNamedPart(makeMesh('frame_rail_bottom', horizRailGeo, matFrame));
  botRail.position.set(0, 0, L.zBotRail);
  sorobanBody.add(botRail);
  horizRailGeo.dispose();

  const sideStileGeo = makeRoundedBox(L.frameThickX, L.frameH - 0.006 * S, L.innerD + 0.012 * S, 0.009 * S, 2, smoothVal);
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const stile = markNamedPart(makeMesh(`frame_stile_${sideTag}`, sideStileGeo, matFrame));
    stile.position.set(sx * (L.innerW * 0.5 + L.frameThickX * 0.5), 0, 0);
    sorobanBody.add(stile);
  }
  sideStileGeo.dispose();

  // Horizontal reckoning bar (hari) dividing heaven (5s) and earth (1s) decks
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.014 * S, L.beamH, L.beamD, 0.006 * S, 2, 2.5));
  const beamMesh = markNamedPart(makeMesh('reckoning_beam', beamGeo, matBeam));
  beamMesh.position.set(0, 0.004 * S, L.zBeam);
  sorobanBody.add(beamMesh);
  beamGeo.dispose();

  // Underside cross-braces for back-3/4 authenticity
  const backBraceGeo = makeRoundedBox(L.innerW + 0.012 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.4);
  for (const [bi, bz] of [[1, L.zHeavenMin + L.heavenSpan * 0.5], [2, L.zEarthMin + L.earthSpan * 0.5]]) {
    const brace = makeMesh(`frame_back_brace_${bi}`, backBraceGeo, matBeam);
    brace.position.set(0, -L.frameH * 0.5 + 0.009 * S, bz);
    sorobanBody.add(brace);
  }
  backBraceGeo.dispose();

  // Chunky corner brass L-clasps and 1.5x domed rivets
  const claspXGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.frameH + 0.008 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  const claspZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.frameH + 0.008 * S, 0.056 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.frameW * 0.5 - 0.022 * S);
      const cz = sz * (L.frameD * 0.5 - 0.008 * S);
      const claspX = makeMesh(`corner_clasp_x_${tag}`, claspXGeo, matBrass);
      claspX.position.set(cx, 0, cz);
      sorobanBody.add(claspX);

      const claspZ = makeMesh(`corner_clasp_z_${tag}`, claspZGeo, matBrass);
      claspZ.position.set(sx * (L.frameW * 0.5 - 0.008 * S), 0, sz * (L.frameD * 0.5 - 0.022 * S));
      sorobanBody.add(claspZ);

      const rivetTop = makeMesh(`corner_rivet_top_${tag}`, rivetGeo, matBrass);
      rivetTop.position.set(sx * (L.frameW * 0.5 - 0.022 * S), L.frameH * 0.5 + 0.005 * S, sz * (L.frameD * 0.5 - 0.022 * S));
      sorobanBody.add(rivetTop);
    }
  }
  claspXGeo.dispose();
  claspZGeo.dispose();
  rivetGeo.dispose();

  // Bamboo rods, biconical lathe beads, and unit-marker dots
  const rodGeo = new THREE.CylinderGeometry(L.rRod, L.rRod, L.innerD + 0.024 * S, lodSeg(8, 6));
  const beadProfile = [
    [0, -L.beadLen * 0.5],
    [L.rBead * 0.44, -L.beadLen * 0.5],
    [L.rBead, -L.beadLen * 0.08],
    [L.rBead, L.beadLen * 0.08],
    [L.rBead * 0.44, L.beadLen * 0.5],
    [0, L.beadLen * 0.5]
  ];
  const beadGeo = makeLatheProfile(beadProfile, lodSeg(12, 8), null, 48);
  const dotGeo = new THREE.CylinderGeometry(L.rDot, L.rDot * 1.15, 0.006 * S, 8);

  const centerIdx = Math.floor(L.rodCount * 0.5);
  const sampleDigits = [0, 0, 2, 0, 2, 6, 8, 4, 1, 5, 3, 7, 9, 2, 4];

  for (let i = 0; i < L.rodCount; i++) {
    const xRod = (i - centerIdx) * L.rodPitch;
    const rod = makeMesh(`soroban_rod_${i + 1}`, rodGeo, matBamboo);
    rod.rotation.x = Math.PI * 0.5;
    rod.position.set(xRod, 0, 0);
    sorobanBody.add(rod);

    if ((i - centerIdx) % 3 === 0) {
      const dot = makeMesh(`unit_marker_dot_${i + 1}`, dotGeo, matInlay, false);
      dot.position.set(xRod, 0.004 * S + L.beamH * 0.5 + 0.002 * S, L.zBeam);
      sorobanBody.add(dot);
    }

    const digit = sampleDigits[(i + 2) % sampleDigits.length];
    const hasHeaven = digit >= 5;
    const earthActive = digit % 5;

    // Heaven bead (value 5)
    const zHClear = L.zHeavenMin + L.beadLen * 0.5 + 0.002 * S;
    const zHActive = L.zHeavenMax - L.beadLen * 0.5 - 0.002 * S;
    const zHeaven = hasHeaven ? zHActive + (zHClear - zHActive) * resetPressed : zHClear;

    const hBead = makeMesh(`bead_h_${i + 1}`, beadGeo, matBead);
    hBead.rotation.x = Math.PI * 0.5;
    hBead.position.set(xRod, 0, zHeaven);
    sorobanBody.add(hBead);

    // 4 Earth beads (value 1 each)
    for (let b = 0; b < 4; b++) {
      const zEClear = L.zEarthMax - (3 - b + 0.5) * L.beadLen - 0.002 * S;
      const zEActive = L.zEarthMin + (b + 0.5) * L.beadLen + 0.002 * S;
      const zEarth = b < earthActive ? zEActive + (zEClear - zEActive) * resetPressed : zEClear;

      const eBead = makeMesh(`bead_e_${i + 1}_${b + 1}`, beadGeo, matBead);
      eBead.rotation.x = Math.PI * 0.5;
      eBead.position.set(xRod, 0, zEarth);
      sorobanBody.add(eBead);
    }
  }
  rodGeo.dispose();
  beadGeo.dispose();
  dotGeo.dispose();

  // Articulated quick-reset brass lever & internal sweep bar (hinge_mechanism contract)
  const resetBarGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, L.innerW + 0.012 * S, 8);
  const resetBar = markNamedPart(makeMesh('reset_sweep_bar', resetBarGeo, matBrass));
  resetBar.rotation.z = Math.PI * 0.5;
  resetBar.position.set(0, L.frameH * 0.34, L.zHeavenMin + 0.005 * S);
  sorobanBody.add(resetBar);
  resetBarGeo.dispose();

  const leverHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.020 * S, 0.032 * S, 0.005 * S, 1, 2.6));
  const leverHousing = markNamedPart(makeMesh('reset_lever_housing', leverHousingGeo, matBrass));
  leverHousing.position.set(-L.frameW * 0.5 + 0.092 * S, L.frameH * 0.5 + 0.006 * S, L.zTopRail);
  sorobanBody.add(leverHousing);
  leverHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', sorobanBody, [
    -L.frameW * 0.5 + 0.092 * S,
    L.frameH * 0.5 + 0.014 * S,
    L.zTopRail - 0.008 * S
  ], {
    role: 'reset_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 0] },
    defaultOpenRatio: resetPressed
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [-resetPressed * 0.42, 0, 0] });

  const leverPaddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.014 * S, 0.038 * S, 0.005 * S, 2, 2.6));
  const leverPaddle = markNamedPart(makeMesh('reset_lever_paddle', leverPaddleGeo, matBrass));
  leverPaddle.position.set(0, 0.008 * S, 0.014 * S);
  leverOffset.add(leverPaddle);
  leverPaddleGeo.dispose();

  const leverGemGeo = makeRoundedBox(0.028 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  const leverGem = makeMesh('reset_lever_inlay', leverGemGeo, matInlay, false);
  leverGem.position.set(0, 0.016 * S, 0.022 * S);
  leverOffset.add(leverGem);
  leverGemGeo.dispose();

  // Maker's plaque canvas decals (front bottom rail + back top rail)
  const matFrontPlaque = makeCanvasDecal('mat_soroban_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B10';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SOROBAN · 1:4', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('soroban_front_plaque', botRail, matFrontPlaque, [0.16 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: sorobanBody
  });

  // Desk display cradle OR flat desk pads
  if (hasDisplayStand) {
    const cradleBaseW = L.frameW * 0.78;
    const cradleBaseD = L.frameD * 0.96 + 0.065 * S;
    const plinthGeo = makeRoundedBox(cradleBaseW, L.standBaseH, cradleBaseD, 0.006 * S, 2, 2.4);
    const plinth = markNamedPart(makeMesh('display_stand_base', plinthGeo, matBeam));
    plinth.position.set(0, L.standBaseH * 0.5, 0.022 * S);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const frontLipGeo = makeRoundedBox(cradleBaseW * 0.96, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.4);
    const frontLip = makeMesh('display_stand_lip', frontLipGeo, matFrame);
    frontLip.position.set(0, L.standBaseH + 0.008 * S, L.frameD * 0.5 * Math.cos(L.standTiltRad) + 0.020 * S);
    animGroup.add(frontLip);
    frontLipGeo.dispose();

    const trayFeltGeo = makeRoundedBox(cradleBaseW * 0.84, 0.005 * S, 0.034 * S, 0.002 * S, 1, 2.2);
    const trayFelt = makeMesh('display_stand_tray_felt', trayFeltGeo, matFelt);
    trayFelt.position.set(0, L.standBaseH + 0.002 * S, L.slot1Z);
    animGroup.add(trayFelt);
    trayFeltGeo.dispose();

    // Contoured side saddle cheeks matching the tilted underside of the soroban
    const backSupportH = L.standBaseH + L.frameD * 0.78 * Math.sin(L.standTiltRad);
    const cheekPts = [
      [-L.frameD * 0.44, 0],
      [L.frameD * 0.44, 0],
      [L.frameD * 0.44, 0.018 * S],
      [-L.frameD * 0.36, backSupportH]
    ];
    const cheekGeo = makeBeveledExtrude(cheekPts, 0.028 * S, 0.005 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
    });
    for (const [cTag, sx] of [['l', -1], ['r', 1]]) {
      const cheek = markNamedPart(makeMesh(`display_stand_cheek_${cTag}`, cheekGeo, matFrame));
      cheek.position.set(sx * (L.frameW * 0.31), L.standBaseH - 0.004 * S, -0.004 * S);
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const rearTieGeo = makeRoundedBox(L.frameW * 0.60, 0.026 * S, 0.022 * S, 0.005 * S, 1, 2.4);
    const rearTie = makeMesh('display_stand_rear_tie', rearTieGeo, matBeam);
    rearTie.position.set(0, L.standBaseH + backSupportH * 0.52, -L.frameD * 0.34);
    animGroup.add(rearTie);
    rearTieGeo.dispose();
  } else {
    const padGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, L.footH, 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pad = makeMesh(`desk_pad_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matFelt);
        pad.position.set(
          sx * (L.frameW * 0.5 - 0.048 * S),
          L.footH * 0.5,
          sz * (L.frameD * 0.5 - 0.042 * S)
        );
        animGroup.add(pad);
      }
    }
    padGeo.dispose();
  }

  addSocket('top_stack', sorobanBody, [0, L.frameH * 0.5, L.zTopRail], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.slot1Y, L.slot1Z], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_soroban_body',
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