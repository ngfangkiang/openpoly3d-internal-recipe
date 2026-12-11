// Asset: farm_scarecrow | Pack: farm | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Harvest Scarecrow on tilled mound with flannel tunic, straw tufts, tilted hat, optional crow & brass lantern.

export const meta = {
  id: 'farm_scarecrow',
  name: 'Farm Scarecrow',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'night_lantern', 'customizable_colorway', 'farm_landmark'],
  sceneTags: ['farm', 'scarecrow', 'harvest', 'autumn', 'rural', 'pumpkin', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front soil mound edge for placing harvest baskets, pumpkins, or small props',
    roof_mount: 'Crown of straw hat for perching birds, butterflies, or quest signifiers',
    arm_hang_r: 'Right crossbar hook for hanging lanterns, chimes, or harvest pouches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harvest_autumn',
      options: ['harvest_autumn', 'sunlit_meadow', 'twilight_hollow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scarecrowHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.50,
      max: 2.25,
      step: 0.05
    },
    hatTiltDeg: {
      type: 'number',
      group: 'proportion',
      default: 10,
      min: 0,
      max: 20,
      step: 2
    },
    hasLanternAndCrow: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harvest Autumn Scarecrow',
      values: { colorway: 'harvest_autumn', accentColor: '', scarecrowHeight: 1.85, hatTiltDeg: 10, hasLanternAndCrow: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Garden Sprout Scarecrow',
      values: { colorway: 'sunlit_meadow', accentColor: '', scarecrowHeight: 1.50, hatTiltDeg: 4, hasLanternAndCrow: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Orchard Guardian',
      values: { colorway: 'harvest_autumn', accentColor: '', scarecrowHeight: 2.25, hatTiltDeg: 14, hasLanternAndCrow: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Lantern Watch Twilight',
      values: { colorway: 'twilight_hollow', accentColor: '#FF9E2C', scarecrowHeight: 1.90, hatTiltDeg: 12, hasLanternAndCrow: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Breezy Meadow Sentry',
      values: { colorway: 'sunlit_meadow', accentColor: '#FF8A80', scarecrowHeight: 2.05, hatTiltDeg: 18, hasLanternAndCrow: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'farm_wooden_barn',
    'farm_hay_bale_stack',
    'farm_pumpkin_patch',
    'farm_windmill_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harvest_autumn', 'sunlit_meadow', 'twilight_hollow'], 'harvest_autumn');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scarecrowHeight = clamp(options.scarecrowHeight, 1.50, 2.25, 1.85);
  const hatTiltDeg = clamp(options.hatTiltDeg, 0, 20, 10);
  const hasLanternAndCrow = options.hasLanternAndCrow !== undefined ? Boolean(options.hasLanternAndCrow) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, scarecrowHeight, hatTiltDeg, hasLanternAndCrow, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    harvest_autumn: {
      soil: '#6E5038', wood: '#8B5E38', straw: '#E3B95E', burlap: '#D8BE94',
      tunic: '#B84239', patch: '#3B6E8C', scarf: '#D97B2B', rope: '#A68352',
      pumpkin: '#E67324', grass: '#6C9A3E', crow: '#2B303C', brass: '#D4A24C', glow: '#FF9E2C'
    },
    sunlit_meadow: {
      soil: '#785A40', wood: '#9C6B3F', straw: '#EDD072', burlap: '#E4CEAA',
      tunic: '#2F6FD6', patch: '#D99A3B', scarf: '#C93B4B', rope: '#B59260',
      pumpkin: '#EB8228', grass: '#56A846', crow: '#313847', brass: '#D9AA54', glow: '#FFB84D'
    },
    twilight_hollow: {
      soil: '#4F4038', wood: '#63442E', straw: '#C9A458', burlap: '#BFA786',
      tunic: '#5B4378', patch: '#8C4E3B', scarf: '#C96A2B', rope: '#8A6F4A',
      pumpkin: '#D9641E', grass: '#47703C', crow: '#232833', brass: '#C49442', glow: '#FF8C24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.harvest_autumn;
  const glowHex = resolveHex(accentColor, pal.glow);
  const scarfHex = resolveHex(accentColor, pal.scarf);

  const totalH = scarecrowHeight * S;
  const moundH = 0.16 * S;
  const rMound = 0.46 * S;
  const rPostBot = 0.056 * S;
  const rPostTop = 0.040 * S;
  const torsoBotY = moundH + totalH * 0.25;
  const torsoH = totalH * 0.34;
  const shoulderY = torsoBotY + torsoH * 0.84;
  const armHalfW = Math.min(0.76 * S, totalH * 0.38);
  const neckY = torsoBotY + torsoH + 0.02 * S;
  const rHead = 0.175 * S;
  const headCenterY = neckY + rHead * 0.96;
  const hatBaseY = headCenterY + rHead * 0.62;
  const hatTopY = hatBaseY + 0.24 * S;
  const postTopY = headCenterY + rHead * 0.35;
  const rPumpkin = 0.145 * S;
  const rLantern = 0.072 * S;

  const L = strictLayout({
    S, totalH, moundH, rMound, rPostBot, rPostTop,
    torsoBotY, torsoH, shoulderY, armHalfW, neckY,
    rHead, headCenterY, hatBaseY, hatTopY, postTopY,
    rPumpkin, rLantern, hatTiltRad: (hatTiltDeg * Math.PI) / 180
  });

  const matSoil = makeMat('mat_scarecrow_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_scarecrow_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
  });
  const matStraw = makeMat('mat_scarecrow_straw', 'primary_surface', {
    color: pal.straw, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
  });
  const matBurlap = makeMat('mat_scarecrow_burlap', 'primary_surface', {
    color: pal.burlap, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTunic = makeMat('mat_scarecrow_tunic', 'cloth_accent', {
    color: pal.tunic, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPatch = makeMat('mat_scarecrow_patch', 'secondary_trim', {
    color: pal.patch, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matScarf = makeMat('mat_scarecrow_scarf', 'cloth_accent', {
    color: scarfHex, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_scarecrow_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
  });
  const matPumpkin = makeMat('mat_scarecrow_pumpkin', 'organic_skin', {
    color: pal.pumpkin, roughness: 0.44, metalness: 0.02
  });
  const matGrass = makeMat('mat_scarecrow_grass', 'primary_surface', {
    color: pal.grass, roughness: 0.82, metalness: 0.02
  });
  const matCrow = makeMat('mat_scarecrow_crow', 'organic_skin', {
    color: pal.crow, roughness: 0.40, metalness: 0.06
  });
  const matButton = makeMat('mat_scarecrow_button', 'metal_hardware', {
    color: '#2A2522', roughness: 0.14, metalness: 0.12
  });
  const matBlush = makeMat('mat_scarecrow_blush', 'organic_skin', {
    color: '#FF8A80', roughness: 0.48, metalness: 0.02
  });
  const matBrass = makeMat('mat_scarecrow_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_scarecrow_glass', 'glass_clear', {
    color: '#FFF3D6', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternGlow = makeMat('mat_scarecrow_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harvest_autumn;
    const gHex = rHex(applied.accentColor, p.glow);
    const sHex = rHex(applied.accentColor, p.scarf);
    if (matByName.mat_scarecrow_soil) matByName.mat_scarecrow_soil.color.set(p.soil);
    if (matByName.mat_scarecrow_wood) matByName.mat_scarecrow_wood.color.set(p.wood);
    if (matByName.mat_scarecrow_straw) matByName.mat_scarecrow_straw.color.set(p.straw);
    if (matByName.mat_scarecrow_burlap) matByName.mat_scarecrow_burlap.color.set(p.burlap);
    if (matByName.mat_scarecrow_tunic) matByName.mat_scarecrow_tunic.color.set(p.tunic);
    if (matByName.mat_scarecrow_patch) matByName.mat_scarecrow_patch.color.set(p.patch);
    if (matByName.mat_scarecrow_scarf) matByName.mat_scarecrow_scarf.color.set(sHex);
    if (matByName.mat_scarecrow_pumpkin) matByName.mat_scarecrow_pumpkin.color.set(p.pumpkin);
    if (matByName.mat_scarecrow_grass) matByName.mat_scarecrow_grass.color.set(p.grass);
    if (matByName.mat_scarecrow_crow) matByName.mat_scarecrow_crow.color.set(p.crow);
    if (matByName.mat_scarecrow_brass) matByName.mat_scarecrow_brass.color.set(p.brass);
    if (matByName.mat_scarecrow_glow) {
      matByName.mat_scarecrow_glow.color.set(gHex);
      setDayEmissive(matByName.mat_scarecrow_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_scarecrow_glow, gHex, 1.55);
    }
  });

  // 1. Tilled Soil Mound Plinth, Wedges, Grass & Pumpkins
  const moundGeo = makeLatheProfile([
    [0, 0],
    [L.rMound * 0.96, 0],
    [L.rMound, L.moundH * 0.24],
    [L.rMound * 0.92, L.moundH * 0.58],
    [L.rMound * 0.68, L.moundH * 0.88],
    [L.rMound * 0.34, L.moundH],
    [0, L.moundH]
  ], 18);
  const moundMesh = markNamedPart(makeMesh('scarecrow_soil_mound', moundGeo, matSoil));
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.14 * S, 0.075 * S, 0.012 * S, 1, 2.5, 0.72));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const wedge = makeMesh(`post_wedge_${i + 1}`, wedgeGeo, matWood);
    wedge.position.set(Math.cos(ang) * 0.068 * S, L.moundH + 0.03 * S, Math.sin(ang) * 0.068 * S);
    wedge.rotation.set(Math.sin(ang) * 0.24, -ang, -Math.cos(ang) * 0.24);
    animGroup.add(wedge);
  }
  wedgeGeo.dispose();

  const pebbleGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.05, seed: 11 });
  for (const [pi, px, pz, ps] of [[1, 0.30, 0.18, 1.0], [2, -0.14, 0.33, 0.85], [3, -0.31, -0.16, 1.1], [4, 0.18, -0.28, 0.9]]) {
    const peb = makeMesh(`mound_pebble_${pi}`, pebbleGeo, matSoil);
    peb.position.set(px * S, L.moundH * 0.52, pz * S);
    peb.scale.setScalar(ps);
    peb.rotation.y = rand() * Math.PI;
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  for (let gi = 0; gi < 6; gi++) {
    const gang = (gi / 6) * Math.PI * 2 + 0.32;
    const gx = Math.cos(gang) * L.rMound * 0.78;
    const gz = Math.sin(gang) * L.rMound * 0.78;
    for (let bi = 0; bi < 3; bi++) {
      const bAng = gang + (bi - 1) * 0.45;
      const bladeGeo = makeTaperedTube([
        [gx, L.moundH * 0.42, gz],
        [gx + Math.cos(bAng) * 0.04 * S, L.moundH + 0.07 * S, gz + Math.sin(bAng) * 0.04 * S],
        [gx + Math.cos(bAng) * 0.09 * S, L.moundH + 0.13 * S, gz + Math.sin(bAng) * 0.09 * S]
      ], [0.014 * S, 0.011 * S, 0.002 * S], 6, 5, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0] });
      animGroup.add(makeMesh(`grass_blade_${gi}_${bi}`, bladeGeo, matGrass));
      bladeGeo.dispose();
    }
  }

  // Harvest Pumpkin (front-left) + Companion Gourd (back-right)
  const pumpkinGeo = makeLatheProfile([
    [0, 0],
    [L.rPumpkin * 0.52, 0.004 * S],
    [L.rPumpkin * 0.94, L.rPumpkin * 0.28],
    [L.rPumpkin * 1.04, L.rPumpkin * 0.62],
    [L.rPumpkin * 0.90, L.rPumpkin * 0.96],
    [L.rPumpkin * 0.48, L.rPumpkin * 1.18],
    [0, L.rPumpkin * 1.10]
  ], 14);
  const pumpkinMain = markNamedPart(makeMesh('harvest_pumpkin_main', pumpkinGeo, matPumpkin));
  pumpkinMain.position.set(-0.24 * S, L.moundH * 0.56, 0.18 * S);
  pumpkinMain.rotation.set(0.06, 0.4, -0.08);
  animGroup.add(pumpkinMain);

  const stemGeo = makeTaperedTube([
    [0, L.rPumpkin * 1.04, 0],
    [0.012 * S, L.rPumpkin * 1.32, -0.008 * S],
    [0.042 * S, L.rPumpkin * 1.48, -0.022 * S]
  ], [0.024 * S, 0.016 * S, 0.010 * S], 7, 6);
  const pumpkinStem = makeMesh('harvest_pumpkin_stem', stemGeo, matGrass);
  pumpkinStem.position.copy(pumpkinMain.position);
  pumpkinStem.rotation.copy(pumpkinMain.rotation);
  animGroup.add(pumpkinStem);

  const pumpkinBack = makeMesh('harvest_pumpkin_back', pumpkinGeo, matPumpkin);
  pumpkinBack.position.set(0.24 * S, L.moundH * 0.52, -0.17 * S);
  pumpkinBack.scale.set(0.74, 0.72, 0.74);
  pumpkinBack.rotation.set(-0.08, -0.6, 0.06);
  animGroup.add(pumpkinBack);
  pumpkinGeo.dispose(); stemGeo.dispose();

  // 2. Main Timber Post & Horizontal Crossbar
  const mainPostGeo = makeTaperedTube([
    [0, 0.02 * S, 0],
    [0.012 * S, L.torsoBotY * 0.65, 0.006 * S],
    [-0.008 * S, L.shoulderY, -0.004 * S],
    [0.006 * S, L.postTopY, 0]
  ], [L.rPostBot, L.rPostBot * 0.92, L.rPostTop * 1.05, L.rPostTop], 14, 10);
  const mainPost = markNamedPart(makeMesh('scarecrow_main_post', mainPostGeo, matWood));
  animGroup.add(mainPost);
  mainPostGeo.dispose();

  const crossBarGeo = makeTaperedTube([
    [-L.armHalfW, L.shoulderY - 0.028 * S, 0.006 * S],
    [-L.armHalfW * 0.45, L.shoulderY + 0.010 * S, -0.006 * S],
    [0, L.shoulderY, 0],
    [L.armHalfW * 0.45, L.shoulderY + 0.018 * S, 0.008 * S],
    [L.armHalfW, L.shoulderY - 0.014 * S, -0.006 * S]
  ], [0.028 * S, 0.036 * S, 0.040 * S, 0.036 * S, 0.028 * S], 16, 10);
  const crossBar = markNamedPart(makeMesh('scarecrow_crossbar', crossBarGeo, matWood));
  animGroup.add(crossBar);
  crossBarGeo.dispose();

  // 3. Stuffed Flannel Tunic, Sleeves, Belt, Patches & Bursting Straw
  const tunicGeo = makeLatheProfile([
    [0, 0],
    [0.215 * S, 0.01 * S],
    [0.235 * S, L.torsoH * 0.14],
    [0.185 * S, L.torsoH * 0.40],
    [0.220 * S, L.torsoH * 0.72],
    [0.195 * S, L.torsoH * 0.94],
    [0.105 * S, L.torsoH],
    [0, L.torsoH]
  ], 18, [1.06, 1.0, 0.86]);
  const tunicMesh = markNamedPart(makeMesh('scarecrow_tunic', tunicGeo, matTunic));
  tunicMesh.position.set(0, L.torsoBotY, 0);
  animGroup.add(tunicMesh);
  tunicGeo.dispose();

  // Waist Rope Belt + Brass Buckle + Dangling Rope Ends
  const beltY = L.torsoBotY + L.torsoH * 0.39;
  const beltPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    beltPts.push([Math.cos(a) * 0.205 * S, beltY + Math.sin(a * 2) * 0.008 * S, Math.sin(a) * 0.168 * S]);
  }
  const beltGeo = makeTaperedTube(beltPts, 0.024 * S, 20, 8, { closed: true });
  const beltMesh = markNamedPart(makeMesh('scarecrow_waist_rope', beltGeo, matRope));
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.028 * S, 0.010 * S, 1, 2.8));
  const buckleMesh = makeMesh('scarecrow_belt_buckle', buckleGeo, matBrass);
  buckleMesh.position.set(0.02 * S, beltY, 0.175 * S);
  animGroup.add(buckleMesh);
  buckleGeo.dispose();

  for (const [ti, dx, dz] of [[1, 0.055 * S, 0.178 * S], [2, 0.085 * S, 0.168 * S]]) {
    const tailGeo = makeTaperedTube([
      [dx, beltY, dz],
      [dx + 0.02 * S, beltY - 0.11 * S, dz + 0.018 * S],
      [dx + 0.04 * S, beltY - 0.22 * S, dz + 0.010 * S]
    ], [0.016 * S, 0.014 * S, 0.018 * S], 8, 6);
    animGroup.add(makeMesh(`waist_rope_tail_${ti}`, tailGeo, matRope));
    tailGeo.dispose();
  }

  // Front Stitched Pocket Decal & Sewn Patches (Front + Back 3/4)
  const pocketDecalMat = makeCanvasDecal('mat_scarecrow_pocket_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.patch;
    ctx2d.fillRect(16, 16, w - 32, h - 32);
    ctx2d.strokeStyle = '#F5E6C8';
    ctx2d.lineWidth = 8;
    ctx2d.setLineDash([14, 10]);
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.setLineDash([]);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx2d.lineWidth = 6;
    for (let x = 44; x < w - 36; x += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 22); ctx2d.lineTo(x, h - 22); ctx2d.stroke();
    }
    for (let y = 44; y < h - 36; y += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(22, y); ctx2d.lineTo(w - 22, y); ctx2d.stroke();
    }
  }, { width: 256, height: 256, roughness: 0.82, metalness: 0.02 });
  mountSurfaceDecal('tunic_front_pocket', tunicMesh, pocketDecalMat, [0.11 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [-0.075 * S, 0.075 * S],
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const patchGeo = makeCurvedPatch(0.115 * S, 0.105 * S, 0.010 * S, 0.018 * S, 0.010 * S, { segX: 6, segY: 6 });
  const frontPatch = makeMesh('tunic_patch_front', patchGeo, matPatch);
  frontPatch.position.set(0.088 * S, L.torsoBotY + L.torsoH * 0.22, 0.176 * S);
  frontPatch.rotation.set(0.05, 0.42, -0.14);
  const backPatch = makeMesh('tunic_patch_back', patchGeo, matPatch);
  backPatch.position.set(-0.082 * S, L.torsoBotY + L.torsoH * 0.64, -0.175 * S);
  backPatch.rotation.set(-0.04, Math.PI + 0.35, 0.12);
  animGroup.add(frontPatch, backPatch);
  patchGeo.dispose();

  // Flared Fabric Sleeves, Wrist Cuffs & Bursting Straw Hands
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sleeveEnd = sgn * L.armHalfW * 0.68;
    const sleeveGeo = makeTaperedTube([
      [sgn * 0.16 * S, L.shoulderY - 0.01 * S, 0],
      [sgn * L.armHalfW * 0.42, L.shoulderY - 0.005 * S, 0.004 * S],
      [sleeveEnd, L.shoulderY - 0.018 * S, 0]
    ], [0.095 * S, 0.082 * S, 0.068 * S], 10, 10);
    animGroup.add(markNamedPart(makeMesh(`scarecrow_sleeve_${tag}`, sleeveGeo, matTunic)));
    sleeveGeo.dispose();

    const cuffRope = makeMesh(`wrist_rope_${tag}`, new THREE.TorusGeometry(0.066 * S, 0.014 * S, 7, 14), matRope);
    cuffRope.rotation.y = Math.PI / 2;
    cuffRope.position.set(sleeveEnd - sgn * 0.022 * S, L.shoulderY - 0.016 * S, 0);
    animGroup.add(cuffRope);

    for (let si = 0; si < 5; si++) {
      const sAng = (si / 5) * Math.PI * 2 + sgn * 0.3;
      const spreadY = Math.sin(sAng) * 0.075 * S;
      const spreadZ = Math.cos(sAng) * 0.075 * S;
      const strawGeo = makeTaperedTube([
        [sleeveEnd - sgn * 0.03 * S, L.shoulderY - 0.015 * S, 0],
        [sleeveEnd + sgn * 0.09 * S, L.shoulderY - 0.015 * S + spreadY * 0.55, spreadZ * 0.55],
        [sleeveEnd + sgn * 0.17 * S, L.shoulderY - 0.035 * S + spreadY, spreadZ]
      ], [0.014 * S, 0.011 * S, 0.003 * S], 6, 5);
      animGroup.add(makeMesh(`wrist_straw_${tag}_${si + 1}`, strawGeo, matStraw));
      strawGeo.dispose();
    }
  }

  // Bursting Straw Hem Tufts (360-degree fullness including back_34)
  for (let hi = 0; hi < 10; hi++) {
    const ha = (hi / 10) * Math.PI * 2;
    const rx = Math.cos(ha) * 0.185 * S;
    const rz = Math.sin(ha) * 0.155 * S;
    const hemStrawGeo = makeTaperedTube([
      [rx * 0.85, L.torsoBotY + 0.04 * S, rz * 0.85],
      [rx * 1.12, L.torsoBotY - 0.06 * S, rz * 1.12],
      [rx * 1.28, L.torsoBotY - 0.14 * S + (rand() - 0.5) * 0.02 * S, rz * 1.28]
    ], [0.017 * S, 0.013 * S, 0.004 * S], 6, 5);
    animGroup.add(makeMesh(`hem_straw_${hi + 1}`, hemStrawGeo, matStraw));
    hemStrawGeo.dispose();
  }

  // 4. Neckerchief Collar & Back Knot Tails
  const scarfPts = [];
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    scarfPts.push([Math.cos(a) * 0.125 * S, L.neckY - 0.01 * S, Math.sin(a) * 0.115 * S]);
  }
  const scarfRingGeo = makeTaperedTube(scarfPts, 0.034 * S, 16, 8, { closed: true });
  const scarfRing = markNamedPart(makeMesh('scarecrow_scarf_collar', scarfRingGeo, matScarf));
  animGroup.add(scarfRing);
  scarfRingGeo.dispose();

  const bibGeo = makeBeveledExtrude([
    [-0.12 * S, 0.03 * S], [0.12 * S, 0.03 * S], [0, -0.17 * S]
  ], 0.022 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 });
  const scarfBib = makeMesh('scarecrow_scarf_bib', bibGeo, matScarf);
  scarfBib.position.set(0, L.neckY - 0.035 * S, 0.155 * S);
  scarfBib.rotation.x = -0.32;
  animGroup.add(scarfBib);
  bibGeo.dispose();

  for (const [ki, kx] of [[1, -0.045 * S], [2, 0.045 * S]]) {
    const knotTailGeo = makeTaperedTube([
      [0, L.neckY - 0.01 * S, -0.115 * S],
      [kx, L.neckY - 0.08 * S, -0.18 * S],
      [kx * 1.5, L.neckY - 0.16 * S, -0.21 * S]
    ], [0.022 * S, 0.024 * S, 0.014 * S], 7, 6, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 0, -1] });
    animGroup.add(makeMesh(`scarf_back_tail_${ki}`, knotTailGeo, matScarf));
    knotTailGeo.dispose();
  }

  // 5. Stuffed Burlap Head, Button Eyes, Stitched Smile & Straw Hair
  const headGeo = makeLatheProfile([
    [0, -L.rHead * 0.85],
    [L.rHead * 0.52, -L.rHead * 0.78],
    [L.rHead * 0.96, -L.rHead * 0.34],
    [L.rHead * 1.04, 0.04 * S],
    [L.rHead * 0.92, L.rHead * 0.56],
    [L.rHead * 0.56, L.rHead * 0.92],
    [0, L.rHead]
  ], 20, [1.04, 1.0, 0.96]);
  const headMesh = markNamedPart(makeMesh('scarecrow_burlap_head', headGeo, matBurlap));
  headMesh.position.set(0, L.headCenterY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  const btnGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.008 * S], [0.026 * S, 0.015 * S], [0, 0.014 * S]
  ], 12);
  const blushGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, scaleX: 1.35, scaleY: 0.82, scaleZ: 0.45 });
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const eye = makeMesh(`head_button_eye_${tag}`, btnGeo, matButton);
    eye.position.set(sgn * 0.068 * S, L.headCenterY + 0.022 * S, L.rHead * 0.88);
    eye.rotation.set(Math.PI / 2, 0, -sgn * 0.28);
    animGroup.add(eye);

    const blush = makeMesh(`head_blush_${tag}`, blushGeo, matBlush);
    blush.position.set(sgn * 0.098 * S, L.headCenterY - 0.022 * S, L.rHead * 0.82);
    blush.rotation.y = sgn * 0.45;
    animGroup.add(blush);
  }
  btnGeo.dispose(); blushGeo.dispose();

  const noseGeo = makeBeveledExtrude([
    [-0.024 * S, -0.018 * S], [0.024 * S, -0.018 * S], [0, 0.026 * S]
  ], 0.020 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
  const noseMesh = makeMesh('head_patch_nose', noseGeo, matPatch);
  noseMesh.position.set(0, L.headCenterY - 0.008 * S, L.rHead * 0.96);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  const smilePts = [];
  for (let i = 0; i <= 8; i++) {
    const u = (i / 8) * 2 - 1;
    const ang = u * 0.46;
    smilePts.push([
      Math.sin(ang) * L.rHead * 0.96,
      L.headCenterY - 0.068 * S + u * u * 0.024 * S,
      Math.cos(ang) * L.rHead * 0.96
    ]);
  }
  const smileGeo = makeTaperedTube(smilePts, 0.0065 * S, 12, 6);
  animGroup.add(makeMesh('head_stitched_smile', smileGeo, matButton));
  smileGeo.dispose();

  for (let si = 1; si <= 5; si++) {
    const p = smilePts[si + 1];
    makeStrutBetween(`smile_stitch_${si}`, [p[0], p[1] - 0.016 * S, p[2] + 0.004 * S], [p[0], p[1] + 0.016 * S, p[2] + 0.004 * S], 0.004 * S, matButton, { parent: animGroup, embed: 0.002 * S });
  }

  // Straw Hair Tufts under Hat Brim (Sides + Back)
  for (let ti = 0; ti < 7; ti++) {
    const ha = Math.PI * 0.16 + (ti / 6) * Math.PI * 1.68;
    const sx = Math.cos(ha) * L.rHead * 0.88;
    const sz = -Math.sin(ha) * L.rHead * 0.88;
    const hairGeo = makeTaperedTube([
      [sx * 0.86, L.hatBaseY + 0.01 * S, sz * 0.86],
      [sx * 1.18, L.hatBaseY - 0.055 * S, sz * 1.18],
      [sx * 1.32, L.hatBaseY - 0.125 * S, sz * 1.32]
    ], [0.016 * S, 0.012 * S, 0.003 * S], 6, 5);
    animGroup.add(makeMesh(`head_straw_hair_${ti + 1}`, hairGeo, matStraw));
    hairGeo.dispose();
  }

  // 6. Tilted Wide-Brim Farmer Straw Hat + Sunflower Accent
  const hatGroup = markNamedPart(makeGroup('scarecrow_hat_group'));
  hatGroup.position.set(0, L.hatBaseY, 0);
  hatGroup.rotation.set(-0.08, 0, -L.hatTiltRad);
  animGroup.add(hatGroup);

  const hatBrimGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.18 * S, -0.008 * S],
    [0.34 * S, -0.022 * S],
    [0.38 * S, -0.002 * S],
    [0.34 * S, 0.016 * S],
    [0.18 * S, 0.026 * S],
    [0, 0.024 * S]
  ], 24);
  hatGroup.add(markNamedPart(makeMesh('hat_straw_brim', hatBrimGeo, matStraw)));
  hatBrimGeo.dispose();

  const hatCrownGeo = makeLatheProfile([
    [0, 0.01 * S],
    [0.182 * S, 0.01 * S],
    [0.168 * S, 0.10 * S],
    [0.125 * S, 0.19 * S],
    [0.055 * S, 0.24 * S],
    [0, 0.23 * S]
  ], 20);
  hatGroup.add(markNamedPart(makeMesh('hat_straw_crown', hatCrownGeo, matStraw)));
  hatCrownGeo.dispose();

  const hatBandGeo = makeLatheProfile([
    [0, 0.020 * S],
    [0.190 * S, 0.020 * S],
    [0.186 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 20);
  hatGroup.add(makeMesh('hat_cloth_band', hatBandGeo, matTunic));
  hatBandGeo.dispose();

  // Sunflower Accent on +X side of hatband
  const flowerCenter = makeMesh('hat_sunflower_core', makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, scaleZ: 0.55 }), matWood);
  flowerCenter.position.set(0.185 * S, 0.055 * S, 0.055 * S);
  flowerCenter.rotation.y = Math.PI * 0.42;
  hatGroup.add(flowerCenter);

  const petalGeo = makeSmoothBlob(0.020 * S, { wSeg: 6, hSeg: 5, scaleX: 1.6, scaleY: 0.72, scaleZ: 0.42 });
  for (let pi = 0; pi < 7; pi++) {
    const pa = (pi / 7) * Math.PI * 2;
    const pet = makeMesh(`hat_sunflower_petal_${pi + 1}`, petalGeo, matPumpkin);
    pet.position.set(0.190 * S + Math.sin(pa) * 0.010 * S, 0.055 * S + Math.cos(pa) * 0.038 * S, 0.055 * S + Math.sin(pa) * 0.038 * S);
    pet.rotation.set(pa, Math.PI * 0.42, 0);
    hatGroup.add(pet);
  }
  petalGeo.dispose();

  // 7. Optional Hanging Brass Lantern (right crossbar) & Perched Vinyl Crow (left crossbar)
  if (hasLanternAndCrow) {
    const lanX = -L.armHalfW * 0.84;
    const lanTopY = L.shoulderY - 0.14 * S;
    const lanBotY = lanTopY - 0.21 * S;

    const hookRing = makeMesh('lantern_hook_ring', new THREE.TorusGeometry(0.036 * S, 0.008 * S, 7, 12), matBrass);
    hookRing.rotation.y = Math.PI / 2;
    hookRing.position.set(lanX, L.shoulderY - 0.016 * S, 0);
    animGroup.add(hookRing);

    makeStrutBetween('lantern_chain_link', [lanX, L.shoulderY - 0.042 * S, 0], [lanX, lanTopY + 0.02 * S, 0], 0.009 * S, matBrass, { parent: animGroup, embed: 0.012 * S });

    const lanCapGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.92, 0.035 * S], [L.rLantern * 0.35, 0.068 * S], [0, 0.072 * S]
    ], 12);
    const lanCap = markNamedPart(makeMesh('lantern_brass_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanTopY - 0.05 * S, 0);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.92, 0], [L.rLantern * 1.08, 0.028 * S], [L.rLantern * 0.86, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const lanBase = makeMesh('lantern_brass_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, lanBotY, 0);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.78, 0], [L.rLantern * 0.84, 0.07 * S], [L.rLantern * 0.78, 0.13 * S], [0, 0.13 * S]
    ], 12);
    const lanGlass = makeMesh('lantern_glass_body', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanBotY + 0.036 * S, 0);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const flameGeo = makeSmoothBlob(L.rLantern * 0.42, { wSeg: 8, hSeg: 8, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85 });
    const lanFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matLanternGlow, false));
    lanFlame.position.set(lanX, lanBotY + 0.098 * S, 0);
    animGroup.add(lanFlame);
    flameGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ca = (ci * Math.PI) / 2 + Math.PI / 4;
      const cx = lanX + Math.cos(ca) * L.rLantern * 0.92;
      const cz = Math.sin(ca) * L.rLantern * 0.92;
      makeStrutBetween(`lantern_cage_bar_${ci + 1}`, [cx, lanBotY + 0.032 * S, cz], [cx, lanTopY - 0.042 * S, cz], 0.007 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
    }

    // Perched Stylized Vinyl Crow on left crossbar (+X)
    const crowX = L.armHalfW * 0.82;
    const crowY = L.shoulderY + 0.025 * S;
    const crowGroup = markNamedPart(makeGroup('perched_crow_group'));
    crowGroup.position.set(crowX, crowY, 0);
    crowGroup.rotation.y = -0.55;
    animGroup.add(crowGroup);

    const crowBodyGeo = makeSmoothBlob(0.068 * S, { wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 0.88, scaleY: 0.92, scaleZ: 1.38, seed: 5 });
    const crowBody = makeMesh('crow_body', crowBodyGeo, matCrow);
    crowBody.position.set(0, 0.088 * S, 0);
    crowBody.rotation.x = -0.32;
    crowGroup.add(crowBody);
    crowBodyGeo.dispose();

    const crowHeadGeo = makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, scaleX: 0.94, scaleY: 0.96, scaleZ: 1.08 });
    const crowHead = makeMesh('crow_head', crowHeadGeo, matCrow);
    crowHead.position.set(0, 0.162 * S, 0.058 * S);
    crowGroup.add(crowHead);
    crowHeadGeo.dispose();

    const beakGeo = makeTaperedTube([
      [0, 0.158 * S, 0.092 * S],
      [0, 0.152 * S, 0.148 * S]
    ], [0.017 * S, 0.003 * S], 6, 6);
    crowGroup.add(makeMesh('crow_beak', beakGeo, matBrass));
    beakGeo.dispose();

    const crowEyeGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sgn of [-1, 1]) {
      const ce = makeMesh(`crow_eye_${sgn > 0 ? 'l' : 'r'}`, crowEyeGeo, matButton);
      ce.position.set(sgn * 0.032 * S, 0.172 * S, 0.082 * S);
      crowGroup.add(ce);

      const wingGeo = makeCurvedPatch(0.095 * S, 0.062 * S, 0.012 * S, 0.016 * S, 0.010 * S, { segX: 5, segY: 5 });
      const wing = makeMesh(`crow_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matCrow);
      wing.position.set(sgn * 0.058 * S, 0.092 * S, -0.005 * S);
      wing.rotation.set(-0.28, sgn * Math.PI * 0.5, 0);
      crowGroup.add(wing);
      wingGeo.dispose();

      makeStrutBetween(`crow_leg_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.022 * S, 0.045 * S, 0], [sgn * 0.022 * S, -0.012 * S, 0], 0.007 * S, matBrass, { parent: crowGroup, embed: 0.010 * S });
    }
    crowEyeGeo.dispose();

    const tailGeo = makeBeveledExtrude([
      [-0.022 * S, 0], [0.022 * S, 0], [0.042 * S, -0.105 * S], [-0.042 * S, -0.105 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
    const crowTail = makeMesh('crow_tail', tailGeo, matCrow);
    crowTail.position.set(0, 0.058 * S, -0.072 * S);
    crowTail.rotation.x = 0.85;
    crowGroup.add(crowTail);
    tailGeo.dispose();
  }

  // 8. Standard Sockets & Physics Colliders
  addSocket('front_entry', animGroup, [0, L.moundH * 0.25, L.rMound + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', hatGroup, [0, 0.24 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('arm_hang_r', animGroup, [-L.armHalfW * 0.84, L.shoulderY - 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_scarecrow_trunk',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_scarecrow_arms',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.shoulderY, 0],
    halfExtents: [L.armHalfW, 0.11 * S, 0.14 * S],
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