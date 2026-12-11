// Asset: egyptian_canopic_jar | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Blueprint: Hollow alabaster/obsidian canopic vessel on sandstone plinth with hinged jackal/falcon nemes lid and glowing interior scarab relic.

export const meta = {
  id: 'egyptian_canopic_jar',
  name: 'Egyptian Canopic Jar',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['egypt', 'canopic', 'jar', 'relic', 'tomb', 'dungeon', 'anubis', 'artifact'],
  region: ['ancient_egypt'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow canopic jar cavity for sacred relics or glowing essence pickups',
    top_stack: 'Crown of the guardian lid for small ritual offerings or floating status runes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alabaster_gold',
      options: ['alabaster_gold', 'obsidian_anubis', 'turquoise_faience']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.04,
      step: 0.04
    },
    guardianHead: {
      type: 'select',
      group: 'structure',
      default: 'jackal',
      options: ['jackal', 'falcon']
    },
    hasSacredRelic: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Alabaster Anubis Jar',
      values: { colorway: 'alabaster_gold', accentColor: '', jarHeight: 0.78, guardianHead: 'jackal', hasSacredRelic: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Faience Falcon',
      values: { colorway: 'turquoise_faience', accentColor: '', jarHeight: 0.58, guardianHead: 'falcon', hasSacredRelic: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Obsidian Reliquary',
      values: { colorway: 'obsidian_anubis', accentColor: '', jarHeight: 1.04, guardianHead: 'jackal', hasSacredRelic: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Awakened Tomb Relic',
      values: { colorway: 'obsidian_anubis', accentColor: '#00E5FF', jarHeight: 0.82, guardianHead: 'jackal', hasSacredRelic: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Solar Horus Vessel',
      values: { colorway: 'alabaster_gold', accentColor: '#FF9E2C', jarHeight: 0.86, guardianHead: 'falcon', hasSacredRelic: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'egyptian_sarcophagus',
    'scarab_amulet_relic',
    'tomb_offering_brazier',
    'hieroglyph_stele_tablet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCreatureHeadLoft, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alabaster_gold', 'obsidian_anubis', 'turquoise_faience'], 'alabaster_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jarHeight = clamp(options.jarHeight, 0.58, 1.04, 0.78);
  const guardianHead = pick(options.guardianHead, ['jackal', 'falcon'], 'jackal');
  const hasSacredRelic = options.hasSacredRelic !== undefined ? Boolean(options.hasSacredRelic) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, jarHeight, guardianHead, hasSacredRelic, openAmount, nightMode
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
    alabaster_gold:    { stone: '#EDE3CF', plinth: '#C8A97E', head: '#2B303A', gold: '#E0AE42', lapis: '#1E4D8C', bronze: '#5B4634', linen: '#3A2E24', gem: '#00E5FF' },
    obsidian_anubis:   { stone: '#262B34', plinth: '#4A4644', head: '#1B1F26', gold: '#E8B84B', lapis: '#8C2A3C', bronze: '#3A3E48', linen: '#1F1B1D', gem: '#FF9E2C' },
    turquoise_faience: { stone: '#3BA39C', plinth: '#C9B38C', head: '#256B6E', gold: '#DFB048', lapis: '#1A3E6E', bronze: '#4F4A3E', linen: '#293334', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.alabaster_gold;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = jarHeight / 0.78;
  const plinthW = 0.44 * S;
  const plinthH = 0.085 * S;
  const plinthTierH = 0.036 * S;
  const jarBaseY = plinthH + plinthTierH - 0.008 * S;
  const vesselH = jarHeight;
  const rFoot = 0.142 * S;
  const rLower = 0.168 * S;
  const rBelly = 0.218 * S;
  const rShoulder = 0.238 * S;
  const rNeck = 0.172 * S;
  const rRimOuter = 0.184 * S;
  const rRimInner = 0.146 * S;
  const cavityFloorY = jarBaseY + vesselH * 0.56;
  const lidHingeY = jarBaseY + vesselH;
  const lidHingeZ = -rRimOuter;
  const lidCollarH = 0.058 * S;
  const headCenterY = lidCollarH + 0.125 * S;
  const lidTopY = guardianHead === 'jackal' ? headCenterY + 0.24 * S : headCenterY + 0.25 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthTierH, jarBaseY, vesselH,
    rFoot, rLower, rBelly, rShoulder, rNeck, rRimOuter, rRimInner,
    cavityFloorY, lidHingeY, lidHingeZ, lidCollarH, headCenterY, lidTopY
  });

  const matJarStone = makeMat('mat_jar_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.48,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_plinth_sandstone', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matHeadStone = makeMat('mat_head_stone', 'primary_surface', {
    color: pal.head,
    roughness: 0.42,
    metalness: 0.08,
    microTexture: true,
    microKind: 'stone'
  });
  const matGold = makeMat('mat_gold_trim', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matLapis = makeMat('mat_lapis_inlay', 'secondary_trim', {
    color: pal.lapis,
    roughness: 0.36,
    metalness: 0.14
  });
  const matBronze = makeMat('mat_bronze_dark', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matLinen = makeMat('mat_interior_linen', 'cloth_accent', {
    color: pal.linen,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_eye_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.4 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alabaster_gold;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_jar_stone) matByName.mat_jar_stone.color.set(p.stone);
    if (matByName.mat_plinth_sandstone) matByName.mat_plinth_sandstone.color.set(p.plinth);
    if (matByName.mat_head_stone) matByName.mat_head_stone.color.set(p.head);
    if (matByName.mat_gold_trim) matByName.mat_gold_trim.color.set(p.gold);
    if (matByName.mat_lapis_inlay) matByName.mat_lapis_inlay.color.set(p.lapis);
    if (matByName.mat_bronze_dark) matByName.mat_bronze_dark.color.set(p.bronze);
    if (matByName.mat_interior_linen) matByName.mat_interior_linen.color.set(p.linen);
    if (matByName.mat_eye_gem) {
      matByName.mat_eye_gem.color.set(gHex);
      setDayEmissive(matByName.mat_eye_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_eye_gem, gHex, 1.4);
    }
  });

  // 1. Stepped Sandstone Plinth & Corner Hardware
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.016 * S, {
    segments: 2, smoothness: 2.45, taper: 0.94
  }));
  const plinthMesh = markNamedPart(makeMesh('jar_plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTierGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 1.24, 0],
    [L.rFoot * 1.22, L.plinthTierH * 0.55],
    [L.rFoot * 1.12, L.plinthTierH],
    [0, L.plinthTierH]
  ], 24);
  const plinthTier = markNamedPart(makeMesh('jar_plinth_tier', plinthTierGeo, matGold));
  plinthTier.position.set(0, L.plinthH - 0.004 * S, 0);
  animGroup.add(plinthTier);
  plinthTierGeo.dispose();

  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.plinthH + 0.008 * S, 0.068 * S, 0.010 * S, 1, 2.8));
  const studGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matBronze);
      cap.position.set(sx * (L.plinthW * 0.5 - 0.028 * S), L.plinthH * 0.5, sz * (L.plinthW * 0.5 - 0.028 * S));
      animGroup.add(cap);

      const stud = makeMesh(`plinth_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matGold);
      stud.position.set(sx * (L.plinthW * 0.5 - 0.026 * S), L.plinthH + 0.006 * S, sz * (L.plinthW * 0.5 - 0.026 * S));
      animGroup.add(stud);
    }
  }
  cornerCapGeo.dispose();
  studGeo.dispose();

  // 2. Hollow Canopic Vessel Body (Continuous Watertight Lathe with True Interior Cavity)
  const vesselProfile = [
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 1.05, L.vesselH * 0.05],
    [L.rLower, L.vesselH * 0.18],
    [L.rBelly * 0.92, L.vesselH * 0.36],
    [L.rBelly, L.vesselH * 0.54],
    [L.rShoulder * 0.99, L.vesselH * 0.72],
    [L.rShoulder, L.vesselH * 0.80],
    [L.rShoulder * 0.92, L.vesselH * 0.87],
    [L.rNeck, L.vesselH * 0.93],
    [L.rRimOuter, L.vesselH * 0.965],
    [L.rRimOuter, L.vesselH * 1.0],
    [L.rRimInner, L.vesselH * 1.0],
    [L.rRimInner, L.vesselH * 0.93],
    [L.rRimInner * 1.08, L.vesselH * 0.76],
    [L.rRimInner * 0.98, L.vesselH * 0.60],
    [L.rRimInner * 0.74, L.vesselH * 0.56],
    [0, L.vesselH * 0.56]
  ];
  const vesselGeo = makeLatheProfile(vesselProfile, 32);
  const vesselMesh = markNamedPart(makeMesh('jar_body', vesselGeo, matJarStone));
  vesselMesh.position.set(0, L.jarBaseY, 0);
  animGroup.add(vesselMesh);
  vesselGeo.dispose();

  const linerGeo = makeLatheProfile([
    [0, 0],
    [L.rRimInner * 0.92, 0],
    [L.rRimInner * 0.96, 0.018 * S],
    [0, 0.018 * S]
  ], 20);
  const linerMesh = makeMesh('jar_cavity_liner', linerGeo, matLinen);
  linerMesh.position.set(0, L.cavityFloorY + 0.006 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // 3. Gilded & Lapis Decorative Bands, Lotus Shoulder Petals & Side Handles
  const ringDefs = [
    ['jar_band_foot', L.rFoot * 1.055, 0.014 * S, L.jarBaseY + L.vesselH * 0.06, matGold],
    ['jar_band_lower_lapis', L.rLower * 1.025, 0.012 * S, L.jarBaseY + L.vesselH * 0.19, matLapis],
    ['jar_band_shoulder_gold', L.rShoulder * 1.005, 0.015 * S, L.jarBaseY + L.vesselH * 0.80, matGold],
    ['jar_band_shoulder_lapis', L.rShoulder * 0.955, 0.013 * S, L.jarBaseY + L.vesselH * 0.855, matLapis],
    ['jar_collar_rim', L.rRimOuter * 1.01, 0.015 * S, L.jarBaseY + L.vesselH * 0.975, matGold]
  ];
  for (const [rName, rMaj, rTube, yPos, rMat] of ringDefs) {
    const rGeo = new THREE.TorusGeometry(rMaj, rTube, 10, 28);
    const rMesh = makeMesh(rName, rGeo, rMat);
    rMesh.rotation.x = Math.PI * 0.5;
    rMesh.position.set(0, yPos, 0);
    animGroup.add(rMesh);
    rGeo.dispose();
  }

  // Sculpted Lotus-Petal Shoulder Collar (10 petals around circumference for 360° & top-down polish)
  const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.026 * S, 0],
    [0.026 * S, 0],
    [0.018 * S, -0.056 * S],
    [0, -0.082 * S],
    [-0.018 * S, -0.056 * S]
  ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const petalCount = 10;
  for (let i = 0; i < petalCount; i++) {
    const ang = (i / petalCount) * Math.PI * 2 + Math.PI / petalCount;
    const petal = makeMesh(`jar_lotus_petal_${i + 1}`, petalGeo, i % 2 === 0 ? matGold : matLapis);
    const rPetal = L.rShoulder * 0.99;
    petal.position.set(Math.sin(ang) * rPetal, L.jarBaseY + L.vesselH * 0.79, Math.cos(ang) * rPetal);
    petal.rotation.set(0.18, ang, 0);
    animGroup.add(petal);
  }
  petalGeo.dispose();

  // Twin Bronze Side Carrying Ring Handles (+X / -X)
  const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.095 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  const handleRingGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 16);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const esc = makeMesh(`jar_handle_plate_${side}`, escutcheonGeo, matBronze);
    esc.position.set(sx * (L.rBelly * 0.99), L.jarBaseY + L.vesselH * 0.56, 0);
    animGroup.add(esc);

    const ring = markNamedPart(makeMesh(`jar_handle_ring_${side}`, handleRingGeo, matGold));
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.rBelly + 0.022 * S), L.jarBaseY + L.vesselH * 0.52, 0);
    animGroup.add(ring);
  }
  escutcheonGeo.dispose();
  handleRingGeo.dispose();

  // Front Hieroglyphic Cartouche Plaque + Procedural Decal
  const cartoucheW = 0.145 * S;
  const cartoucheH = 0.255 * S;
  const cartoucheGeo = bakeConvexEdgeHighlight(makeRoundedBox(cartoucheW, cartoucheH, 0.026 * S, 0.014 * S, 1, 2.6));
  const cartoucheMesh = markNamedPart(makeMesh('jar_front_cartouche', cartoucheGeo, matGold));
  cartoucheMesh.position.set(0, L.jarBaseY + L.vesselH * 0.49, L.rBelly + 0.004 * S);
  cartoucheMesh.rotation.x = -0.11;
  animGroup.add(cartoucheMesh);
  cartoucheGeo.dispose();

  const matHieroglyphDecal = makeCanvasDecal('mat_jar_hieroglyph_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
      bgColor: '#2A2218',
      primaryColor: '#E0AE42',
      accentColor: '#3BA39C',
      transparentBg: false
    });
    ctx2d.strokeStyle = '#E8B84B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F2C964';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.24, 24, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillRect(w * 0.5 - 5, h * 0.30, 10, 48);
    ctx2d.fillRect(w * 0.5 - 24, h * 0.37, 48, 9);
  }, { width: 256, height: 384, roughness: 0.42, metalness: 0.22, transparent: false });
  mountSurfaceDecal('jar_front_hieroglyphs', cartoucheMesh, matHieroglyphDecal, [cartoucheW * 0.80, cartoucheH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front Rim Latch Catch & Rear Sacred Seal Medallion (360° back detail)
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.028 * S, 0.007 * S, 1, 2.8));
  const frontCatch = makeMesh('jar_front_catch', catchGeo, matBronze);
  frontCatch.position.set(0, L.lidHingeY - 0.032 * S, L.rRimOuter + 0.006 * S);
  animGroup.add(frontCatch);
  catchGeo.dispose();

  const catchGem = makeMesh('jar_front_catch_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0))), matGem, false);
  catchGem.position.set(0, L.lidHingeY - 0.032 * S, L.rRimOuter + 0.022 * S);
  animGroup.add(catchGem);

  const backSealGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.088 * S, 0.022 * S],
    [-0.045 * S, 0.046 * S],
    [0.045 * S, 0.046 * S],
    [0.088 * S, 0.022 * S],
    [0.052 * S, -0.036 * S],
    [0, -0.056 * S],
    [-0.052 * S, -0.036 * S]
  ], 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const backSeal = makeMesh('jar_back_winged_seal', backSealGeo, matGold);
  backSeal.position.set(0, L.jarBaseY + L.vesselH * 0.50, -(L.rBelly + 0.002 * S));
  backSeal.rotation.set(0.11, Math.PI, 0);
  animGroup.add(backSeal);
  backSealGeo.dispose();

  // Rear Hinge Knuckle Base
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const hingeBase = makeMesh('jar_hinge_base', hingeBaseGeo, matBronze);
  hingeBase.position.set(0, L.lidHingeY - 0.014 * S, L.lidHingeZ - 0.010 * S);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.086 * S, 10);
  const hingePin = makeMesh('jar_hinge_pin', hingePinGeo, matGold);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ - 0.012 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // 4. Interior Sacred Scarab Relic (Conditional Structure Knob)
  if (hasSacredRelic) {
    const cushionGeo = makeSmoothBlob(0.082 * S, {
      wSeg: 12, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 1.0, scaleY: 0.36, scaleZ: 1.0, seed: 11
    });
    const cushion = makeMesh('relic_cushion', cushionGeo, matLapis);
    cushion.position.set(0, L.cavityFloorY + 0.034 * S, 0);
    animGroup.add(cushion);
    cushionGeo.dispose();

    const scarabBodyGeo = makeSmoothBlob(0.048 * S, {
      wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 0.84, scaleY: 0.56, scaleZ: 1.18, seed: 19
    });
    const scarabBody = markNamedPart(makeMesh('relic_scarab_body', scarabBodyGeo, matGold));
    scarabBody.position.set(0, L.cavityFloorY + 0.078 * S, 0);
    animGroup.add(scarabBody);
    scarabBodyGeo.dispose();

    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0.022 * S],
      [0.068 * S, 0.032 * S],
      [0.082 * S, -0.008 * S],
      [0.036 * S, -0.028 * S],
      [0, -0.018 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const wing = makeMesh(`relic_scarab_wing_${side}`, wingGeo, matGold);
      wing.position.set(sx * 0.028 * S, L.cavityFloorY + 0.084 * S, 0);
      wing.rotation.set(0.35, sx > 0 ? -0.18 : Math.PI + 0.18, sx * 0.15);
      animGroup.add(wing);
    }
    wingGeo.dispose();

    const coreGem = markNamedPart(makeMesh('relic_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))), matGem, false));
    coreGem.position.set(0, L.cavityFloorY + 0.104 * S, 0.018 * S);
    coreGem.rotation.set(0.3, 0.6, 0.1);
    animGroup.add(coreGem);
  }

  // 5. Hinged Guardian Head Lid (Zeroed Rest Pose on lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });
  const lidCenterZ = L.rRimOuter;

  // Lid Stepped Stopper Collar
  const lidCollarGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rRimInner * 0.92, -0.022 * S],
    [L.rRimInner * 0.94, 0.004 * S],
    [L.rRimOuter * 1.04, 0.006 * S],
    [L.rRimOuter * 1.02, L.lidCollarH * 0.55],
    [L.rRimOuter * 0.86, L.lidCollarH],
    [0, L.lidCollarH]
  ], 28);
  const lidCollar = markNamedPart(makeMesh('lid_collar', lidCollarGeo, matGold));
  lidCollar.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidCollar);
  lidCollarGeo.dispose();

  const lidHingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.042 * S, 0.036 * S, 0.007 * S, 1, 2.8));
  const lidHingeLeaf = makeMesh('lid_hinge_leaf', lidHingeLeafGeo, matBronze);
  lidHingeLeaf.position.set(0, 0.016 * S, -0.008 * S);
  lidOffset.add(lidHingeLeaf);
  lidHingeLeafGeo.dispose();

  const lidClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.052 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const lidClasp = makeMesh('lid_front_clasp', lidClaspGeo, matGold);
  lidClasp.position.set(0, -0.004 * S, lidCenterZ + L.rRimOuter + 0.010 * S);
  lidOffset.add(lidClasp);
  lidClaspGeo.dispose();

  // Royal Striped Nemes Headdress Mantle (Shared Crown + Cheek Lappets + Rear Queue)
  const nemesCrownGeo = makeSmoothBlob(0.145 * S, {
    wSeg: 18, hSeg: 14, amp: 0.03, freq: 2.0, scaleX: 1.18, scaleY: 0.94, scaleZ: 1.06, seed: 23
  });
  const nemesCrown = markNamedPart(makeMesh('lid_nemes_crown', nemesCrownGeo, matLapis));
  nemesCrown.position.set(0, L.headCenterY + 0.016 * S, lidCenterZ - 0.016 * S);
  lidOffset.add(nemesCrown);
  nemesCrownGeo.dispose();

  const browBandGeo = makeTaperedTube([
    [-0.145 * S, L.headCenterY + 0.052 * S, lidCenterZ + 0.025 * S],
    [-0.088 * S, L.headCenterY + 0.082 * S, lidCenterZ + 0.095 * S],
    [0, L.headCenterY + 0.092 * S, lidCenterZ + 0.116 * S],
    [0.088 * S, L.headCenterY + 0.082 * S, lidCenterZ + 0.095 * S],
    [0.145 * S, L.headCenterY + 0.052 * S, lidCenterZ + 0.025 * S]
  ], 0.015 * S, 16, 10, { profile: 'strap', aspect: 1.6 });
  const browBand = makeMesh('lid_nemes_brow_band', browBandGeo, matGold);
  lidOffset.add(browBand);
  browBandGeo.dispose();

  const lappetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.034 * S, 0.085 * S],
    [0.034 * S, 0.085 * S],
    [0.044 * S, -0.058 * S],
    [0.018 * S, -0.088 * S],
    [-0.028 * S, -0.088 * S],
    [-0.042 * S, -0.042 * S]
  ], 0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }));
  const stripeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.013 * S, 0.038 * S, 0.004 * S, 1, 2.8));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const lappet = makeMesh(`lid_nemes_lappet_${side}`, lappetGeo, matLapis);
    lappet.position.set(sx * 0.118 * S, L.headCenterY - 0.035 * S, lidCenterZ + 0.042 * S);
    lappet.rotation.set(-0.18, sx * -0.34, sx * -0.14);
    lidOffset.add(lappet);

    for (let sIdx = 0; sIdx < 3; sIdx++) {
      const bar = makeMesh(`lid_lappet_stripe_${side}_${sIdx + 1}`, stripeBarGeo, matGold);
      bar.position.set(sx * 0.120 * S, L.headCenterY - 0.018 * S - sIdx * 0.034 * S, lidCenterZ + 0.050 * S + sIdx * 0.006 * S);
      bar.rotation.set(-0.18, sx * -0.34, sx * -0.14);
      lidOffset.add(bar);
    }
  }
  lappetGeo.dispose();
  stripeBarGeo.dispose();

  // Rear Pleated Nemes Tail (back_34 detail)
  const nemesTailGeo = makeTaperedTube([
    [0, L.headCenterY + 0.025 * S, lidCenterZ - 0.115 * S],
    [0, L.headCenterY - 0.042 * S, lidCenterZ - 0.148 * S],
    [0, L.lidCollarH + 0.008 * S, lidCenterZ - 0.142 * S]
  ], [0.044 * S, 0.034 * S, 0.022 * S], 12, 10, { profile: 'd_trim', normalHint: [0, 0, -1] });
  const nemesTail = makeMesh('lid_nemes_tail', nemesTailGeo, matGold);
  lidOffset.add(nemesTail);
  nemesTailGeo.dispose();

  // Forehead Uraeus Cobra Crest
  const uraeusGeo = makeTaperedTube([
    [0, L.headCenterY + 0.082 * S, lidCenterZ + 0.112 * S],
    [0, L.headCenterY + 0.118 * S, lidCenterZ + 0.132 * S],
    [0, L.headCenterY + 0.146 * S, lidCenterZ + 0.126 * S]
  ], [0.014 * S, 0.022 * S, 0.012 * S], 10, 8, { profile: 'ribbon', aspect: 1.5, normalHint: [0, 0, 1] });
  const uraeus = makeMesh('lid_uraeus_crest', uraeusGeo, matGold);
  lidOffset.add(uraeus);
  uraeusGeo.dispose();

  const uraeusGem = makeMesh('lid_uraeus_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0))), matGem, false);
  uraeusGem.position.set(0, L.headCenterY + 0.118 * S, lidCenterZ + 0.144 * S);
  lidOffset.add(uraeusGem);

  // 6. Sculpted Guardian Head (Structure Knob: 'jackal' vs 'falcon')
  if (guardianHead === 'jackal') {
    const jackalHeadGeo = makeCreatureHeadLoft({
      headProfile: 'canine_fox',
      headLen: 0.255 * S,
      craniumW: 0.155 * S,
      craniumH: 0.145 * S,
      snoutW: 0.068 * S,
      snoutH: 0.064 * S,
      snoutDrop: 0.018 * S,
      browRidge: 0.014 * S,
      tubularSeg: 18,
      radialSeg: 16
    });
    const jackalHead = markNamedPart(makeMesh('lid_jackal_head', jackalHeadGeo, matHeadStone));
    jackalHead.position.set(0, L.headCenterY, lidCenterZ + 0.012 * S);
    lidOffset.add(jackalHead);
    jackalHeadGeo.dispose();

    // Sculpted Nose Tip & Gold Muzzle Collar
    const noseGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, scaleX: 1.15, scaleY: 0.82, scaleZ: 0.9, seed: 31 });
    const noseMesh = makeMesh('lid_jackal_nose', noseGeo, matGold);
    noseMesh.position.set(0, L.headCenterY - 0.014 * S, lidCenterZ + 0.222 * S);
    lidOffset.add(noseMesh);
    noseGeo.dispose();

    // Tall Pointed Anubis Jackal Ears + Gold Inner-Ear Plates
    const earOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.032 * S, 0],
      [0.032 * S, 0],
      [0.022 * S, 0.115 * S],
      [0, 0.178 * S],
      [-0.022 * S, 0.115 * S]
    ], 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }));
    const earInnerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.017 * S, 0.014 * S],
      [0.017 * S, 0.014 * S],
      [0.010 * S, 0.098 * S],
      [0, 0.142 * S],
      [-0.010 * S, 0.098 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));

    const eyeGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
    const eyeRimGeo = new THREE.TorusGeometry(0.021 * S, 0.005 * S, 8, 14);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const earOuter = markNamedPart(makeMesh(`lid_jackal_ear_${side}`, earOuterGeo, matHeadStone));
      earOuter.position.set(sx * 0.066 * S, L.headCenterY + 0.072 * S, lidCenterZ + 0.008 * S);
      earOuter.rotation.set(-0.08, sx * 0.18, sx * -0.10);
      lidOffset.add(earOuter);

      const earInner = makeMesh(`lid_jackal_ear_inlay_${side}`, earInnerGeo, matGold);
      earInner.position.set(sx * 0.068 * S, L.headCenterY + 0.074 * S, lidCenterZ + 0.020 * S);
      earInner.rotation.set(-0.08, sx * 0.18, sx * -0.10);
      lidOffset.add(earInner);

      const eye = makeMesh(`lid_jackal_eye_${side}`, eyeGeo, matGem, false);
      eye.scale.set(0.85, 0.72, 1.15);
      eye.position.set(sx * 0.056 * S, L.headCenterY + 0.024 * S, lidCenterZ + 0.098 * S);
      lidOffset.add(eye);

      const eyeRim = makeMesh(`lid_jackal_eye_rim_${side}`, eyeRimGeo, matGold);
      eyeRim.position.set(sx * 0.058 * S, L.headCenterY + 0.024 * S, lidCenterZ + 0.102 * S);
      eyeRim.rotation.y = sx * 0.48;
      lidOffset.add(eyeRim);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();
    eyeGeo.dispose();
    eyeRimGeo.dispose();
  } else {
    const falconHeadGeo = makeCreatureHeadLoft({
      headProfile: 'avian_raptor',
      headLen: 0.195 * S,
      craniumW: 0.168 * S,
      craniumH: 0.158 * S,
      snoutW: 0.072 * S,
      snoutH: 0.068 * S,
      snoutDrop: 0.024 * S,
      browRidge: 0.018 * S,
      tubularSeg: 18,
      radialSeg: 16
    });
    const falconHead = markNamedPart(makeMesh('lid_falcon_head', falconHeadGeo, matHeadStone));
    falconHead.position.set(0, L.headCenterY + 0.006 * S, lidCenterZ + 0.016 * S);
    lidOffset.add(falconHead);
    falconHeadGeo.dispose();

    // Hooked Gilded Horus Beak
    const beakGeo = makeTaperedTube([
      [0, L.headCenterY + 0.012 * S, lidCenterZ + 0.125 * S],
      [0, L.headCenterY + 0.002 * S, lidCenterZ + 0.182 * S],
      [0, L.headCenterY - 0.036 * S, lidCenterZ + 0.196 * S]
    ], [0.034 * S, 0.022 * S, 0.006 * S], 14, 10, { profile: 'd_trim', normalHint: [0, 1, 0] });
    const beakMesh = markNamedPart(makeMesh('lid_falcon_beak', beakGeo, matGold));
    lidOffset.add(beakMesh);
    beakGeo.dispose();

    // Royal Solar Disk Crown + Twin Curved Gold Horns
    const diskGeo = makeLatheProfile([
      [0, -0.022 * S],
      [0.056 * S, -0.022 * S],
      [0.068 * S, -0.008 * S],
      [0.068 * S, 0.008 * S],
      [0.056 * S, 0.022 * S],
      [0, 0.022 * S]
    ], 24);
    const solarDisk = markNamedPart(makeMesh('lid_solar_disk', diskGeo, matGold));
    solarDisk.rotation.x = Math.PI * 0.5;
    solarDisk.position.set(0, L.headCenterY + 0.175 * S, lidCenterZ + 0.014 * S);
    lidOffset.add(solarDisk);
    diskGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);
    const eyeRimGeo = new THREE.TorusGeometry(0.023 * S, 0.005 * S, 8, 14);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const hornGeo = makeTaperedTube([
        [sx * 0.032 * S, L.headCenterY + 0.095 * S, lidCenterZ + 0.014 * S],
        [sx * 0.092 * S, L.headCenterY + 0.135 * S, lidCenterZ + 0.014 * S],
        [sx * 0.088 * S, L.headCenterY + 0.215 * S, lidCenterZ + 0.014 * S],
        [sx * 0.058 * S, L.headCenterY + 0.245 * S, lidCenterZ + 0.014 * S]
      ], [0.016 * S, 0.013 * S, 0.010 * S, 0.005 * S], 14, 10);
      const horn = makeMesh(`lid_solar_horn_${side}`, hornGeo, matGold);
      lidOffset.add(horn);
      hornGeo.dispose();

      const eye = makeMesh(`lid_falcon_eye_${side}`, eyeGeo, matGem, false);
      eye.position.set(sx * 0.062 * S, L.headCenterY + 0.022 * S, lidCenterZ + 0.095 * S);
      lidOffset.add(eye);

      const eyeRim = makeMesh(`lid_falcon_eye_rim_${side}`, eyeRimGeo, matGold);
      eyeRim.position.set(sx * 0.064 * S, L.headCenterY + 0.022 * S, lidCenterZ + 0.099 * S);
      eyeRim.rotation.y = sx * 0.55;
      lidOffset.add(eyeRim);
    }
    eyeGeo.dispose();
    eyeRimGeo.dispose();
  }

  // 7. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.042 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopY, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_canopic_jar',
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