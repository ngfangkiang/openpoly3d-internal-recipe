// Asset: latex_cleaning_gloves | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Pair of sculpted household latex cleaning gloves on a drip-drainage countertop drying tray with optional scrub-sponge caddy & UV-sanitize indicator.

export const meta = {
  id: 'latex_cleaning_gloves',
  name: 'Latex Cleaning Gloves',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'product_display', 'customizable_colorway'],
  sceneTags: ['cleaning', 'gloves', 'latex', 'household', 'ecommerce', 'product', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating UI callout anchor centered above the glove pair for product specs or badges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_sunshine',
      options: ['classic_sunshine', 'rose_blossom', 'mint_clinical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cuffLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.22,
      max: 0.48,
      step: 0.02
    },
    hasCleaningCaddy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGripTreads: {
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
      label: 'Classic Sunshine Pair',
      values: { colorway: 'classic_sunshine', accentColor: '', cuffLength: 0.34, hasCleaningCaddy: true, hasGripTreads: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Wrist Minimal',
      values: { colorway: 'mint_clinical', accentColor: '', cuffLength: 0.22, hasCleaningCaddy: false, hasGripTreads: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Long Gauntlet Pro Set',
      values: { colorway: 'classic_sunshine', accentColor: '', cuffLength: 0.48, hasCleaningCaddy: true, hasGripTreads: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'UV Sanitize Dock',
      values: { colorway: 'mint_clinical', accentColor: '#00E5FF', cuffLength: 0.36, hasCleaningCaddy: true, hasGripTreads: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Rose Blossom Pair',
      values: { colorway: 'rose_blossom', accentColor: '#FF9E2C', cuffLength: 0.28, hasCleaningCaddy: false, hasGripTreads: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dish_soap_pump_bottle',
    'microfiber_cleaning_cloth_stack',
    'heavy_duty_scrub_brush',
    'multipurpose_spray_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
    bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_sunshine', 'rose_blossom', 'mint_clinical'], 'classic_sunshine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cuffLength = clamp(options.cuffLength, 0.22, 0.48, 0.34);
  const hasCleaningCaddy = options.hasCleaningCaddy !== undefined ? Boolean(options.hasCleaningCaddy) : true;
  const hasGripTreads = options.hasGripTreads !== undefined ? Boolean(options.hasGripTreads) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cuffLength, hasCleaningCaddy, hasGripTreads, nightMode, scale: S
  });

  const PALETTES = {
    classic_sunshine: {
      latex: '#F2C938', cuff: '#FFF1B8', tray: '#2D333C', metal: '#B8C4D0',
      foam: '#F6E27F', scourer: '#3B8C5A', glow: '#00E5FF', bubble: '#DDF6FF'
    },
    rose_blossom: {
      latex: '#E86F88', cuff: '#FFD6DF', tray: '#393238', metal: '#D4A24C',
      foam: '#F7E7CE', scourer: '#5E4B56', glow: '#FF9E2C', bubble: '#FFEBF0'
    },
    mint_clinical: {
      latex: '#4CC2A8', cuff: '#DCF7F1', tray: '#263038', metal: '#C4D0DC',
      foam: '#EBF5FA', scourer: '#2F6FD6', glow: '#00E5FF', bubble: '#E0FAFF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_sunshine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.024 * S;
  const plinthW = 0.90 * S;
  const plinthH = 0.125 * S;
  const plinthD = 0.54 * S;
  const plinthTopY = footH + plinthH;
  const pegCollarTopY = plinthTopY + 0.044 * S;
  const cuffLen = cuffLength * S;
  const palmH = 0.225 * S;
  const gloveSpacingX = 0.225 * S;
  const gloveZ = -0.025 * S;
  const topY = pegCollarTopY + cuffLen + palmH + 0.215 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY, pegCollarTopY,
    cuffLen, palmH, gloveSpacingX, gloveZ, topY,
    hasCleaningCaddy, hasGripTreads
  });

  const matLatex = makeMat('mat_latex_primary', 'primary_surface', {
    color: pal.latex, roughness: 0.34, metalness: 0.02,
    hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.28, microKind: 'rubber'
  });
  const matCuff = makeMat('mat_latex_cuff', 'secondary_trim', {
    color: pal.cuff, roughness: 0.48, metalness: 0.02, microKind: 'rubber'
  });
  const matTray = makeMat('mat_tray_matte', 'stone_mineral', {
    color: pal.tray, roughness: 0.86, metalness: 0.03, microKind: 'stone'
  });
  const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFoam = makeMat('mat_sponge_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.88, metalness: 0.0, microKind: 'cloth'
  });
  const matScourer = makeMat('mat_sponge_scourer', 'wood_natural', {
    color: pal.scourer, roughness: 0.90, metalness: 0.0, microKind: 'woven_basket'
  });
  const matBubble = makeMat('mat_soap_bubble', 'glass_clear', {
    color: pal.bubble, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.56, depthWrite: false
  });
  const matGlow = makeMat('mat_uv_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_sunshine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_latex_primary) matByName.mat_latex_primary.color.set(p.latex);
    if (matByName.mat_latex_cuff) matByName.mat_latex_cuff.color.set(p.cuff);
    if (matByName.mat_tray_matte) matByName.mat_tray_matte.color.set(p.tray);
    if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
    if (matByName.mat_sponge_foam) matByName.mat_sponge_foam.color.set(p.foam);
    if (matByName.mat_sponge_scourer) matByName.mat_sponge_scourer.color.set(p.scourer);
    if (matByName.mat_soap_bubble) matByName.mat_soap_bubble.color.set(p.bubble);
    if (matByName.mat_uv_glow) {
      matByName.mat_uv_glow.color.set(gHex);
      setDayEmissive(matByName.mat_uv_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_uv_glow, gHex, 1.45);
    }
  });

  // 1. Countertop Drying Tray Plinth & Drainage Basin
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness);
  const plinth = markNamedPart(makeMesh('gloves_drying_plinth', plinthGeo, matTray));
  plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const basinGeo = makeRecessedPanel(
    L.plinthW * 0.86, 0.034 * S, L.plinthD * 0.78,
    0.030 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }
  );
  const basin = markNamedPart(makeMesh('gloves_drip_basin', basinGeo, matTray));
  basin.position.set(0, L.plinthTopY + 0.008 * S, 0);
  animGroup.add(basin);
  basinGeo.dispose();

  const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.008 * S, 0.11 * S, 0.012 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`gloves_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.plinthW * 0.39), L.footH * 0.5, sz * (L.plinthD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Front product spec plaque bezel + 512px decal
  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.088 * S, 0.038 * S, 0.011 * S, 2, 2.6));
  const plaqueBezel = markNamedPart(makeMesh('gloves_plaque_bezel', plaqueBezelGeo, matMetal));
  mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueBezelGeo.dispose();

  const matFrontPlaque = makeCanvasDecal('mat_gloves_front_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LATEX PRO GLOVES', w * 0.5, h * 0.40, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('NON-SLIP GRIP · WATERPROOF', w * 0.5, h * 0.74, w - 56);
  }, {
    width: 512, height: 144, roughness: 0.24, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
  });
  mountSurfaceDecal('gloves_plaque_face', plaqueBezel, matFrontPlaque, [0.31 * S, 0.066 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Back-3/4 rear drainage louver & care spec plate
  const rearVentGeo = makeRecessedPanel(0.32 * S, 0.068 * S, 0.032 * S, 0.020 * S, 0.016 * S, 0.005 * S);
  const rearVent = markNamedPart(makeMesh('gloves_rear_drain_vent', rearVentGeo, matMetal));
  rearVent.rotation.y = Math.PI;
  rearVent.position.set(0, L.footH + L.plinthH * 0.50, -L.plinthD * 0.5 + 0.006 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const matRearCare = makeCanvasDecal('mat_gloves_rear_care', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B6';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RINSE & AIR DRY', w * 0.5, h * 0.50, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('gloves_rear_care_label', plinth, matRearCare, [0.22 * S, 0.056 * S], {
    face: '-z', offsetUV: [-0.26 * S, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Center UV-Sanitizer Dome & Core Pivot (Zeroed Rest Pose + idleMotion)
  const hubGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.068 * S, 0.018 * S],
    [0.054 * S, 0.036 * S], [0.032 * S, 0.044 * S], [0, 0.046 * S]
  ], 18);
  const uvHub = markNamedPart(makeMesh('gloves_uv_dock_hub', hubGeo, matMetal));
  uvHub.position.set(0, L.plinthTopY - 0.004 * S, -0.095 * S);
  animGroup.add(uvHub);
  hubGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.plinthTopY + 0.040 * S, -0.095 * S], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const uvRingGeo = new THREE.TorusGeometry(0.048 * S, 0.009 * S, 8, 22);
  const uvRing = makeMesh('gloves_uv_core_ring', uvRingGeo, matGlow, false);
  uvRing.rotation.x = Math.PI * 0.5;
  corePivot.add(uvRing);
  uvRingGeo.dispose();

  const uvBeaconGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  const uvBeacon = makeMesh('gloves_uv_core_orb', uvBeaconGeo, matGlow, false);
  uvBeacon.position.set(0, 0.008 * S, 0);
  corePivot.add(uvBeacon);
  uvBeaconGeo.dispose();

  // Helper to create closed elliptical ring points for cuff rims & grip ribs
  const makeEllipseRingPts = (rx, rz, y, count = 16) => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      pts.push([Math.cos(a) * rx, y, Math.sin(a) * rz]);
    }
    return pts;
  };

  // Shared cross-section loop for smooth latex gauntlet & palm lofts
  const makeOvalProfile = (seg = 16) => {
    const pts = [];
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * Math.PI * 2;
      pts.push([Math.cos(a), Math.sin(a)]);
    }
    return pts;
  };
  const ovalProf = makeOvalProfile(16);

  // 3. Twin Brushed-Steel Drying Pegs + Left & Right Sculpted Latex Gloves
  const collarGeo = makeLatheProfile([
    [0, 0], [0.092 * S, 0], [0.088 * S, 0.022 * S],
    [0.064 * S, 0.046 * S], [0.048 * S, 0.048 * S], [0, 0.048 * S]
  ], 18);
  const pegH = L.cuffLen * 0.82;
  const pegGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.028 * S, pegH * 0.78],
    [0.034 * S, pegH * 0.92], [0.022 * S, pegH], [0, pegH + 0.012 * S]
  ], 14);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const gx = sx * L.gloveSpacingX;
    const pegCollar = makeMesh(`gloves_peg_collar_${sideTag}`, collarGeo, matMetal);
    pegCollar.position.set(gx, L.plinthTopY - 0.004 * S, L.gloveZ);
    animGroup.add(pegCollar);

    const pegPost = makeMesh(`gloves_drying_peg_${sideTag}`, pegGeo, matMetal);
    pegPost.position.set(gx, L.plinthTopY + 0.020 * S, L.gloveZ);
    animGroup.add(pegPost);

    const gloveGrp = markNamedPart(makeGroup(`glove_${sideTag}_assembly`));
    gloveGrp.position.set(gx, L.pegCollarTopY - 0.012 * S, L.gloveZ);
    gloveGrp.rotation.set(0.03, -sx * 0.12, -sx * 0.055);
    animGroup.add(gloveGrp);

    // Forearm Gauntlet (flared cuff tapering cleanly to wrist)
    const gauntletGeo = makeLoftSurface(
      [[0, 0, 0], [0, L.cuffLen * 0.45, 0], [0, L.cuffLen, 0]],
      [
        { t: 0.0, profile: ovalProf, scaleX: 0.116 * S, scaleY: 0.072 * S },
        { t: 0.25, profile: ovalProf, scaleX: 0.106 * S, scaleY: 0.066 * S },
        { t: 0.65, profile: ovalProf, scaleX: 0.092 * S, scaleY: 0.058 * S },
        { t: 1.0, profile: ovalProf, scaleX: 0.088 * S, scaleY: 0.056 * S }
      ],
      { tubularSeg: 12, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    );
    const gauntletMesh = makeMesh(`glove_${sideTag}_gauntlet`, gauntletGeo, matLatex);
    gloveGrp.add(gauntletMesh);
    gauntletGeo.dispose();

    // Sculpted Palm (organic transition from wrist to metacarpal knuckle arch)
    const palmBaseY = L.cuffLen - 0.022 * S;
    const palmTopY = L.cuffLen + L.palmH;
    const palmGeo = makeLoftSurface(
      [
        [0, palmBaseY, 0],
        [0, palmBaseY + L.palmH * 0.45, 0.004 * S],
        [0, palmTopY, 0.008 * S]
      ],
      [
        { t: 0.0, profile: ovalProf, scaleX: 0.089 * S, scaleY: 0.057 * S },
        { t: 0.35, profile: ovalProf, scaleX: 0.114 * S, scaleY: 0.062 * S },
        { t: 0.78, profile: ovalProf, scaleX: 0.120 * S, scaleY: 0.054 * S },
        { t: 1.0, profile: ovalProf, scaleX: 0.104 * S, scaleY: 0.042 * S }
      ],
      { tubularSeg: 10, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    );
    const palmMesh = makeMesh(`glove_${sideTag}_palm`, palmGeo, matLatex);
    gloveGrp.add(palmMesh);
    palmGeo.dispose();

    // Anatomical handedness: thumbDir = -sx points inward toward center X=0 (palms face +Z)
    const thumbDir = -sx;

    // 4 Sculpted Fingers (Index, Middle, Ring, Pinky) with gentle natural curl
    const fingerSpecs = [
      { tag: 'index',  x0: thumbDir * 0.075 * S, len: 0.192 * S, rBase: 0.024 * S, rTip: 0.017 * S, splayX: thumbDir * 0.018 * S, curlZ: 0.024 * S },
      { tag: 'middle', x0: thumbDir * 0.025 * S, len: 0.214 * S, rBase: 0.025 * S, rTip: 0.018 * S, splayX: thumbDir * 0.004 * S, curlZ: 0.028 * S },
      { tag: 'ring',   x0: -thumbDir * 0.026 * S, len: 0.195 * S, rBase: 0.0235 * S, rTip: 0.017 * S, splayX: -thumbDir * 0.008 * S, curlZ: 0.026 * S },
      { tag: 'pinky',  x0: -thumbDir * 0.074 * S, len: 0.152 * S, rBase: 0.021 * S, rTip: 0.015 * S, splayX: -thumbDir * 0.020 * S, curlZ: 0.022 * S }
    ];
    for (const f of fingerSpecs) {
      const yStart = palmTopY - 0.028 * S;
      const pts = [
        [f.x0, yStart, 0.006 * S],
        [f.x0 + f.splayX * 0.45, yStart + f.len * 0.42, 0.009 * S + f.curlZ * 0.35],
        [f.x0 + f.splayX * 0.85, yStart + f.len * 0.78, 0.010 * S + f.curlZ * 0.80],
        [f.x0 + f.splayX, yStart + f.len, 0.010 * S + f.curlZ]
      ];
      const fGeo = makeTaperedTube(pts, [f.rBase, f.rBase * 0.94, f.rTip * 1.05, f.rTip * 0.55], 8, 10, { capEnds: true });
      const fMesh = makeMesh(`glove_${sideTag}_finger_${f.tag}`, fGeo, matLatex);
      gloveGrp.add(fMesh);
      fGeo.dispose();
    }

    // Opposable Sculpted Thumb
    const thumbBaseY = L.cuffLen + L.palmH * 0.30;
    const thumbPts = [
      [thumbDir * 0.072 * S, thumbBaseY, 0.010 * S],
      [thumbDir * 0.122 * S, thumbBaseY + 0.048 * S, 0.022 * S],
      [thumbDir * 0.156 * S, thumbBaseY + 0.104 * S, 0.036 * S],
      [thumbDir * 0.168 * S, thumbBaseY + 0.146 * S, 0.044 * S]
    ];
    const thumbGeo = makeTaperedTube(thumbPts, [0.028 * S, 0.025 * S, 0.022 * S, 0.012 * S], 8, 10, { capEnds: true });
    const thumbMesh = makeMesh(`glove_${sideTag}_thumb`, thumbGeo, matLatex);
    gloveGrp.add(thumbMesh);
    thumbGeo.dispose();

    // Knuckle Contour Ridge on Back of Hand (-Z) for Back-3/4 polish
    const knuckleGeo = makeRoundedBox(0.165 * S, 0.022 * S, 0.024 * S, 0.009 * S, 2, 2.5);
    const knuckleBar = makeMesh(`glove_${sideTag}_knuckle_ridge`, knuckleGeo, matCuff);
    knuckleBar.position.set(0, palmTopY - 0.036 * S, -0.040 * S);
    gloveGrp.add(knuckleBar);
    knuckleGeo.dispose();

    // Structure Knob: Rolled Drip-Catcher Cuff, Cuff Ribs, Hanging Loop & Palm Grip Treads
    if (L.hasGripTreads) {
      const cuffRimGeo = makeTaperedTube(makeEllipseRingPts(0.118 * S, 0.074 * S, 0.014 * S, 16), 0.014 * S, 16, 8, { closed: true });
      const cuffRim = makeMesh(`glove_${sideTag}_cuff_roll`, cuffRimGeo, matCuff);
      gloveGrp.add(cuffRim);
      cuffRimGeo.dispose();

      for (const [rIdx, frac, rx, rz] of [[1, 0.22, 0.107, 0.067], [2, 0.42, 0.099, 0.062]]) {
        const ribGeo = makeTaperedTube(makeEllipseRingPts(rx * S, rz * S, L.cuffLen * frac, 16), 0.0065 * S, 16, 6, { closed: true });
        const ribMesh = makeMesh(`glove_${sideTag}_cuff_rib_${rIdx}`, ribGeo, matCuff);
        gloveGrp.add(ribMesh);
        ribGeo.dispose();
      }

      // Molded Latex Cuff Hanging Loop on outer rim
      const loopGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
      const loopMesh = makeMesh(`glove_${sideTag}_hang_loop`, loopGeo, matCuff);
      loopMesh.position.set(sx * 0.126 * S, 0.030 * S, 0);
      loopMesh.rotation.y = Math.PI * 0.15 * sx;
      gloveGrp.add(loopMesh);
      loopGeo.dispose();

      // Raised Non-Slip Palm Grip Treads (+Z)
      const treadGeo = makeRoundedBox(0.124 * S, 0.013 * S, 0.014 * S, 0.005 * S, 1, 2.4);
      for (const [tIdx, yFrac, wScale] of [[1, 0.28, 0.82], [2, 0.48, 1.0], [3, 0.68, 0.96], [4, 0.84, 0.84]]) {
        const tread = makeMesh(`glove_${sideTag}_palm_tread_${tIdx}`, treadGeo, matCuff);
        tread.position.set(0, L.cuffLen + L.palmH * yFrac, 0.056 * S);
        tread.scale.set(wScale, 1, 1);
        gloveGrp.add(tread);
      }
      treadGeo.dispose();
    }
  }
  collarGeo.dispose();
  pegGeo.dispose();

  // 4. Structure Knob: Front Cleaning Caddy (Dual-Layer Scrubbing Sponge, Stainless Rail & Soap Bubbles)
  if (L.hasCleaningCaddy) {
    const caddyGrp = markNamedPart(makeGroup('gloves_cleaning_caddy'));
    caddyGrp.position.set(0, L.plinthTopY + 0.004 * S, 0.105 * S);
    caddyGrp.rotation.y = 0.18;
    animGroup.add(caddyGrp);

    const foamGeo = makeRoundedBox(0.185 * S, 0.048 * S, 0.115 * S, 0.012 * S, 2, 2.4);
    const foamMesh = makeMesh('gloves_sponge_foam', foamGeo, matFoam);
    foamMesh.position.set(0, 0.024 * S, 0);
    caddyGrp.add(foamMesh);
    foamGeo.dispose();

    const scourGeo = makeRoundedBox(0.178 * S, 0.022 * S, 0.108 * S, 0.008 * S, 2, 2.4);
    const scourMesh = makeMesh('gloves_sponge_scourer', scourGeo, matScourer);
    scourMesh.position.set(0, 0.056 * S, 0);
    caddyGrp.add(scourMesh);
    scourGeo.dispose();

    const railGeo = makeTaperedTube([
      [-0.115 * S, -0.008 * S, 0],
      [-0.112 * S, 0.048 * S, 0],
      [0.112 * S, 0.048 * S, 0],
      [0.115 * S, -0.008 * S, 0]
    ], 0.008 * S, 14, 8, { capEnds: true });
    const railMesh = makeMesh('gloves_caddy_rail', railGeo, matMetal);
    railMesh.position.set(0, 0, 0.068 * S);
    caddyGrp.add(railMesh);
    railGeo.dispose();

    const bubbleSpecs = [
      { tag: '1', pos: [0.058 * S, 0.080 * S, 0.024 * S], rBubble: 0.024 * S },
      { tag: '2', pos: [0.028 * S, 0.075 * S, 0.044 * S], rBubble: 0.016 * S },
      { tag: '3', pos: [-0.064 * S, 0.074 * S, -0.018 * S], rBubble: 0.019 * S }
    ];
    for (const b of bubbleSpecs) {
      const bGeo = new THREE.SphereGeometry(b.rBubble, 12, 10);
      const bMesh = makeMesh(`gloves_soap_bubble_${b.tag}`, bGeo, matBubble, false);
      bMesh.position.set(b.pos[0], b.pos[1], b.pos[2]);
      caddyGrp.add(bMesh);
      bGeo.dispose();
    }
  }

  // 5. Socket & Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.topY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_latex_gloves_showcase',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}