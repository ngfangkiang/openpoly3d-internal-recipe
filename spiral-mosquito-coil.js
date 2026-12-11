// Asset: spiral_mosquito_coil | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Iconic pressed pyrethrum spiral mosquito coil on a stamped steel prong inside a glazed ash-catcher dish.
// Includes glowing ember tip, drooping ash segment, optional wire carry bail, curling smoke plume, and camp matchbox.

export const meta = {
  id: 'spiral_mosquito_coil',
  name: 'Spiral Mosquito Coil',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'ambient_emitter', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'summer', 'mosquito_coil', 'incense', 'prop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Glowing ember tip of the mosquito coil for live smoke particles',
    top_stack: 'Center overhead anchor above the ash-catcher dish'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_emerald',
      options: ['classic_emerald', 'lavender_dusk', 'charcoal_camp']
    },
    coilTurns: {
      type: 'number',
      group: 'proportion',
      default: 3.25,
      min: 2.5,
      max: 4.0,
      step: 0.25
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.4,
      step: 0.05
    },
    hasCarryBail: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSmokePlume: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMatchbox: {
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
      label: 'Classic Veranda Coil',
      values: { colorway: 'classic_emerald', coilTurns: 3.25, scale: 1.0, hasCarryBail: true, hasSmokePlume: true, hasMatchbox: true, nightMode: false }
    },
    compact_min: {
      label: 'Minimal Travel Dish',
      values: { colorway: 'charcoal_camp', coilTurns: 2.5, scale: 0.75, hasCarryBail: false, hasSmokePlume: false, hasMatchbox: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Camp Coil',
      values: { colorway: 'classic_emerald', coilTurns: 4.0, scale: 1.35, hasCarryBail: true, hasSmokePlume: true, hasMatchbox: true, nightMode: false }
    },
    night_or_state: {
      label: 'Twilight Ember Glow',
      values: { colorway: 'lavender_dusk', coilTurns: 3.5, scale: 1.05, hasCarryBail: true, hasSmokePlume: true, hasMatchbox: false, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Terrace Saucer',
      values: { colorway: 'lavender_dusk', coilTurns: 3.0, scale: 1.0, hasCarryBail: false, hasSmokePlume: true, hasMatchbox: true, nightMode: false }
    }
  },
  relatedAssets: [
    'brass_camping_lantern',
    'folding_canvas_camp_chair',
    'enamel_camp_mug',
    'portable_gas_camp_stove'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_emerald', 'lavender_dusk', 'charcoal_camp'], 'classic_emerald');
  const coilTurns = clamp(options.coilTurns, 2.5, 4.0, 3.25);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);
  const hasCarryBail = options.hasCarryBail !== undefined ? Boolean(options.hasCarryBail) : true;
  const hasSmokePlume = options.hasSmokePlume !== undefined ? Boolean(options.hasSmokePlume) : true;
  const hasMatchbox = options.hasMatchbox !== undefined ? Boolean(options.hasMatchbox) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, coilTurns, scale: scaleVal, hasCarryBail, hasSmokePlume, hasMatchbox, nightMode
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
    classic_emerald: {
      coil: '#2E6F40',
      dish: '#EAE2CE',
      dishTrim: '#D4A24C',
      stand: '#B8C4D0',
      ash: '#C5C2B8',
      wood: '#9C6B3F',
      ember: '#FF5A1F',
      emberHalo: '#FF9E2C',
      matchbox: '#C93B4B',
      smoke: '#EDEBE4'
    },
    lavender_dusk: {
      coil: '#6B4F87',
      dish: '#C76D4B',
      dishTrim: '#C99852',
      stand: '#9EA8B4',
      ash: '#CFC9C2',
      wood: '#7A4E2D',
      ember: '#FF6B35',
      emberHalo: '#FFB14A',
      matchbox: '#2F6FD6',
      smoke: '#F0EAF4'
    },
    charcoal_camp: {
      coil: '#343A40',
      dish: '#4C664A',
      dishTrim: '#B8C4D0',
      stand: '#525964',
      ash: '#B8B8B4',
      wood: '#6E4726',
      ember: '#FF4B1A',
      emberHalo: '#FF8C2B',
      matchbox: '#D48A3B',
      smoke: '#E5E7EB'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_emerald;

  const S = scaleVal;
  const dishFootH = 0.012 * S;
  const dishBaseY = 0.009 * S;
  const dishOuterR = 0.195 * S;
  const dishInnerR = 0.168 * S;
  const dishRimY = 0.066 * S;
  const dishWellY = 0.028 * S;
  const standBaseR = 0.036 * S;
  const standBaseH = 0.014 * S;
  const coilY = dishWellY + 0.044 * S;
  const rSpiralStart = 0.017 * S;
  const rSpiralEnd = dishInnerR * 0.85;
  const pitch = (rSpiralEnd - rSpiralStart) / coilTurns;
  const coilHalfW = Math.min(0.0086 * S, pitch * 0.30);
  const matchboxW = 0.074 * S;
  const matchboxH = 0.026 * S;
  const matchboxD = 0.112 * S;
  const matchboxDist = dishOuterR + Math.hypot(matchboxW * 0.5, matchboxD * 0.5) + 0.032 * S;

  const L = strictLayout({
    S, dishFootH, dishBaseY, dishOuterR, dishInnerR, dishRimY, dishWellY,
    standBaseR, standBaseH, coilY, rSpiralStart, rSpiralEnd, pitch, coilHalfW,
    matchboxW, matchboxH, matchboxD, matchboxDist,
    coilTurns, hasCarryBail, hasSmokePlume, hasMatchbox
  });

  const matDish = makeMat('mat_dish_body', 'primary_surface', {
    color: pal.dish,
    roughness: 0.36,
    metalness: 0.04,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.dishTrim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matStand = makeMat('mat_metal_stand', 'metal_hardware', {
    color: pal.stand,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matCoil = makeMat('mat_coil_body', 'stone_mineral', {
    color: pal.coil,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cork',
    microTexture: true
  });
  const matAsh = makeMat('mat_coil_ash', 'stone_mineral', {
    color: pal.ash,
    roughness: 0.92,
    metalness: 0.0,
    microKind: 'stone',
    microTexture: true
  });
  const matWood = makeMat('mat_wood_accent', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'wood',
    microTexture: true
  });
  const matFootPad = makeMat('mat_foot_rubber', 'secondary_trim', {
    color: '#343A40',
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'rubber',
    microTexture: true
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: pal.ember,
    roughness: 0.22,
    metalness: 0.06,
    emissive: pal.ember,
    emissiveIntensity: nightMode ? 2.15 : 0.75,
    dayEmissive: pal.ember,
    dayEmissiveIntensity: 0.75,
    nightEmissive: pal.ember,
    nightEmissiveIntensity: 2.15
  });
  const matEmberHalo = makeMat('mat_ember_halo', 'emissive_core', {
    color: pal.emberHalo,
    roughness: 0.30,
    metalness: 0.04,
    emissive: pal.emberHalo,
    emissiveIntensity: nightMode ? 1.35 : 0.30,
    dayEmissive: pal.emberHalo,
    dayEmissiveIntensity: 0.30,
    nightEmissive: pal.emberHalo,
    nightEmissiveIntensity: 1.35
  });
  const matSmoke = makeMat('mat_smoke_wisp', 'glass_clear', {
    color: pal.smoke,
    roughness: 0.78,
    metalness: 0.0,
    transparent: true,
    opacity: 0.56,
    depthWrite: false
  });
  const matMatchbox = makeMat('mat_matchbox_sleeve', 'cloth_accent', {
    color: pal.matchbox,
    roughness: 0.76,
    metalness: 0.02
  });
  const matMatchTray = makeMat('mat_matchbox_tray', 'secondary_trim', {
    color: '#E5D3B3',
    roughness: 0.82,
    metalness: 0.0
  });
  const matMatchHead = makeMat('mat_match_head', 'primary_surface', {
    color: '#C93B4B',
    roughness: 0.62,
    metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_emerald;
    if (matByName.mat_dish_body) matByName.mat_dish_body.color.set(p.dish);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.dishTrim);
    if (matByName.mat_metal_stand) matByName.mat_metal_stand.color.set(p.stand);
    if (matByName.mat_coil_body) matByName.mat_coil_body.color.set(p.coil);
    if (matByName.mat_coil_ash) matByName.mat_coil_ash.color.set(p.ash);
    if (matByName.mat_wood_accent) matByName.mat_wood_accent.color.set(p.wood);
    if (matByName.mat_smoke_wisp) matByName.mat_smoke_wisp.color.set(p.smoke);
    if (matByName.mat_matchbox_sleeve) matByName.mat_matchbox_sleeve.color.set(p.matchbox);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(p.ember);
      setDayEmissive(matByName.mat_ember_core, p.ember, 0.75);
      setNightEmissive(matByName.mat_ember_core, p.ember, 2.15);
    }
    if (matByName.mat_ember_halo) {
      matByName.mat_ember_halo.color.set(p.emberHalo);
      setDayEmissive(matByName.mat_ember_halo, p.emberHalo, 0.30);
      setNightEmissive(matByName.mat_ember_halo, p.emberHalo, 1.35);
    }
  });

  const dishGeo = makeLatheProfile([
    [0, L.dishBaseY],
    [L.dishOuterR * 0.64, L.dishBaseY],
    [L.dishOuterR * 0.70, L.dishBaseY + 0.005 * S],
    [L.dishOuterR * 0.86, L.dishBaseY + 0.016 * S],
    [L.dishOuterR * 0.96, L.dishRimY - 0.016 * S],
    [L.dishOuterR, L.dishRimY - 0.004 * S],
    [L.dishOuterR - 0.006 * S, L.dishRimY],
    [L.dishOuterR - 0.017 * S, L.dishRimY],
    [L.dishOuterR - 0.023 * S, L.dishRimY - 0.008 * S],
    [L.dishInnerR * 0.90, L.dishWellY + 0.006 * S],
    [L.dishInnerR * 0.70, L.dishWellY],
    [0, L.dishWellY]
  ], 36);
  const dishMesh = markNamedPart(makeMesh('coil_dish_body', dishGeo, matDish));
  animGroup.add(dishMesh);
  dishGeo.dispose();

  const rimRingGeo = new THREE.TorusGeometry(L.dishOuterR - 0.011 * S, 0.0055 * S, 10, 36);
  const rimRing = markNamedPart(makeMesh('coil_dish_rim_trim', rimRingGeo, matTrim));
  rimRing.rotation.x = Math.PI / 2;
  rimRing.position.set(0, L.dishRimY - 0.001 * S, 0);
  animGroup.add(rimRing);
  rimRingGeo.dispose();

  const footRingGeo = new THREE.TorusGeometry(L.dishOuterR * 0.56, 0.006 * S, 8, 28);
  const footRing = makeMesh('coil_dish_foot_ring', footRingGeo, matTrim);
  footRing.rotation.x = Math.PI / 2;
  footRing.position.set(0, L.dishBaseY + 0.001 * S, 0);
  animGroup.add(footRing);
  footRingGeo.dispose();

  const footPadGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.021 * S, L.dishFootH * 0.5],
    [0.019 * S, L.dishFootH + 0.004 * S],
    [0, L.dishFootH + 0.004 * S]
  ], 12);
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const pad = makeMesh(`coil_dish_foot_pad_${i + 1}`, footPadGeo, matFootPad);
    pad.position.set(Math.cos(a) * L.dishOuterR * 0.56, 0, Math.sin(a) * L.dishOuterR * 0.56);
    animGroup.add(pad);
  }
  footPadGeo.dispose();

  const rimClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.4));
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3 - Math.PI / 2;
    const clip = makeMesh(`coil_rim_notch_${i + 1}`, rimClipGeo, matTrim);
    clip.position.set(Math.cos(a) * (L.dishOuterR - 0.011 * S), L.dishRimY + 0.002 * S, Math.sin(a) * (L.dishOuterR - 0.011 * S));
    clip.rotation.y = -a + Math.PI / 2;
    animGroup.add(clip);
  }
  rimClipGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const badgeMesh = markNamedPart(makeMesh('coil_dish_badge', badgeGeo, matTrim));
  badgeMesh.position.set(0, L.dishBaseY + 0.032 * S, L.dishOuterR - 0.014 * S);
  badgeMesh.rotation.x = -0.34;
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_dish_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3A2E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#6BCB77';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    for (let t = 0; t <= 42; t++) {
      const ang = (t / 42) * Math.PI * 4.5;
      const rad = (t / 42) * w * 0.28;
      const px = w * 0.5 + Math.cos(ang) * rad;
      const py = h * 0.5 + Math.sin(ang) * rad;
      if (t === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('coil_dish_decal', badgeMesh, matBadgeDecal, [0.022 * S, 0.022 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const standBaseGeo = makeLatheProfile([
    [0, L.dishWellY - 0.003 * S],
    [L.standBaseR, L.dishWellY - 0.003 * S],
    [L.standBaseR * 0.88, L.dishWellY + L.standBaseH * 0.55],
    [L.standBaseR * 0.36, L.dishWellY + L.standBaseH],
    [0, L.dishWellY + L.standBaseH]
  ], 18);
  const standBase = markNamedPart(makeMesh('coil_stand_base', standBaseGeo, matStand));
  animGroup.add(standBase);
  standBaseGeo.dispose();

  const standCollarGeo = makeLatheProfile([
    [0, L.dishWellY + L.standBaseH - 0.002 * S],
    [0.015 * S, L.dishWellY + L.standBaseH - 0.002 * S],
    [0.013 * S, L.coilY - L.coilHalfW * 0.9],
    [0.010 * S, L.coilY - L.coilHalfW * 0.6],
    [0, L.coilY - L.coilHalfW * 0.6]
  ], 14);
  const standCollar = makeMesh('coil_stand_collar', standCollarGeo, matStand);
  animGroup.add(standCollar);
  standCollarGeo.dispose();

  const prongH = L.coilY - L.dishWellY + 0.014 * S;
  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, prongH, 0.004 * S, 0.0015 * S, 1, 2.2, 0.55));
  const prongMesh = markNamedPart(makeMesh('coil_stand_prong', prongGeo, matStand));
  prongMesh.position.set(0, L.dishWellY + prongH * 0.5 + 0.004 * S, 0);
  animGroup.add(prongMesh);
  prongGeo.dispose();

  const eyeletGeo = makeLatheProfile([
    [0, L.coilY - L.coilHalfW * 1.15],
    [L.rSpiralStart + L.coilHalfW * 0.85, L.coilY - L.coilHalfW * 1.15],
    [L.rSpiralStart + L.coilHalfW * 0.95, L.coilY],
    [L.rSpiralStart + L.coilHalfW * 0.85, L.coilY + L.coilHalfW * 1.15],
    [0, L.coilY + L.coilHalfW * 1.15]
  ], 16);
  const eyeletMesh = markNamedPart(makeMesh('coil_center_eyelet', eyeletGeo, matCoil));
  animGroup.add(eyeletMesh);
  eyeletGeo.dispose();

  const emberAngleTarget = 0.62;
  const totalSpiralRad = L.coilTurns * Math.PI * 2;
  const ashArcRad = 0.36;
  const thetaStart = emberAngleTarget - totalSpiralRad;
  const spiralSamples = Math.max(48, Math.round(L.coilTurns * 26));
  const coilPts = [];
  for (let i = 0; i <= spiralSamples; i++) {
    const t = i / spiralSamples;
    const ang = thetaStart + t * totalSpiralRad;
    const rad = L.rSpiralStart + t * (L.rSpiralEnd - L.rSpiralStart);
    const ySag = -Math.pow(t, 2.0) * 0.004 * S;
    coilPts.push([Math.sin(ang) * rad, L.coilY + ySag, Math.cos(ang) * rad]);
  }
  const coilGeo = makeTaperedTube(coilPts, L.coilHalfW, spiralSamples, 8, {
    profile: 'rect',
    aspect: 1.15,
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const coilMesh = markNamedPart(makeMesh('mosquito_coil_spiral', coilGeo, matCoil));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  const emberPos = coilPts[coilPts.length - 1];
  const emberTangentAng = emberAngleTarget + Math.PI * 0.5;
  const emberDirX = Math.sin(emberTangentAng);
  const emberDirZ = Math.cos(emberTangentAng);

  const emberGeo = makeSmoothBlob(L.coilHalfW * 1.18, {
    wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.05, scaleY: 1.12, scaleZ: 1.05, seed: 11
  });
  const emberMesh = markNamedPart(makeMesh('coil_ember_tip', emberGeo, matEmber, false));
  emberMesh.position.set(
    emberPos[0] + emberDirX * L.coilHalfW * 0.35,
    emberPos[1],
    emberPos[2] + emberDirZ * L.coilHalfW * 0.35
  );
  animGroup.add(emberMesh);
  emberGeo.dispose();

  const emberHaloGeo = new THREE.SphereGeometry(L.coilHalfW * 0.85, 10, 8);
  const emberHalo = makeMesh('coil_ember_halo', emberHaloGeo, matEmberHalo, false);
  emberHalo.position.set(
    emberPos[0] + emberDirX * L.coilHalfW * 0.72,
    emberPos[1] - 0.001 * S,
    emberPos[2] + emberDirZ * L.coilHalfW * 0.72
  );
  animGroup.add(emberHalo);
  emberHaloGeo.dispose();

  const ashPts = [];
  const ashSamples = 8;
  for (let i = 0; i <= ashSamples; i++) {
    const u = i / ashSamples;
    const ang = emberAngleTarget + u * ashArcRad;
    const rad = L.rSpiralEnd + u * (L.pitch * (ashArcRad / (Math.PI * 2)));
    const yDroop = emberPos[1] - u * 0.005 * S;
    ashPts.push([Math.sin(ang) * rad, yDroop, Math.cos(ang) * rad]);
  }
  const ashRadii = ashPts.map((_, i) => L.coilHalfW * (0.94 - (i / ashSamples) * 0.24));
  const ashGeo = makeTaperedTube(ashPts, ashRadii, ashSamples, 8, {
    profile: 'rect',
    aspect: 1.05,
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const ashTipMesh = markNamedPart(makeMesh('coil_ash_segment', ashGeo, matAsh));
  animGroup.add(ashTipMesh);
  ashGeo.dispose();

  const ashMoundSpecs = [
    [1, emberAngleTarget + 0.12, L.rSpiralEnd * 0.94, 0.022 * S, 1.5, 0.32, 0.95, 19],
    [2, emberAngleTarget + 0.44, L.rSpiralEnd * 0.86, 0.017 * S, 1.2, 0.28, 1.15, 27],
    [3, emberAngleTarget - 0.45, L.rSpiralEnd * 0.74, 0.015 * S, 1.3, 0.25, 0.85, 33]
  ];
  for (const [idx, ang, rad, rBlob, sx, sy, sz, sd] of ashMoundSpecs) {
    const moundGeo = makeSmoothBlob(rBlob, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: sx, scaleY: sy, scaleZ: sz, seed: sd });
    const mound = makeMesh(`coil_dish_ash_${idx}`, moundGeo, matAsh);
    mound.position.set(Math.sin(ang) * rad, L.dishWellY + rBlob * sy * 0.45, Math.cos(ang) * rad);
    mound.rotation.y = ang;
    animGroup.add(mound);
    moundGeo.dispose();
  }

  if (L.hasCarryBail) {
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.024 * S, 0.022 * S, 0.004 * S, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const lugY = L.dishRimY - 0.008 * S;
    const lugX = L.dishOuterR - 0.005 * S;
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const lug = makeMesh(`coil_bail_lug_${sideTag}`, lugGeo, matTrim);
      lug.position.set(sx * lugX, lugY, 0);
      animGroup.add(lug);

      const rivet = makeMesh(`coil_bail_rivet_${sideTag}`, rivetGeo, matStand);
      rivet.position.set(sx * (lugX + 0.007 * S), lugY, 0);
      animGroup.add(rivet);
    }
    lugGeo.dispose();
    rivetGeo.dispose();

    const bailTiltRad = -0.34;
    const bailPts = [];
    const bailArcH = 0.175 * S;
    const bailSegs = 24;
    for (let i = 0; i <= bailSegs; i++) {
      const u = i / bailSegs;
      const phi = Math.PI * (1 - u);
      const bx = Math.cos(phi) * (lugX + 0.006 * S);
      const localH = Math.sin(phi) * bailArcH;
      const by = lugY + Math.cos(bailTiltRad) * localH;
      const bz = Math.sin(bailTiltRad) * localH;
      bailPts.push([bx, by, bz]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.0042 * S, bailSegs, 8, { profile: 'round', capEnds: true });
    const bailMesh = markNamedPart(makeMesh('coil_carry_bail', bailGeo, matStand));
    animGroup.add(bailMesh);
    bailGeo.dispose();

    const gripLen = 0.088 * S;
    const gripGeo = makeLatheProfile([
      [0, -gripLen * 0.5],
      [0.010 * S, -gripLen * 0.5],
      [0.014 * S, -gripLen * 0.25],
      [0.0155 * S, 0],
      [0.014 * S, gripLen * 0.25],
      [0.010 * S, gripLen * 0.5],
      [0, gripLen * 0.5]
    ], 16);
    const gripMesh = markNamedPart(makeMesh('coil_bail_grip', gripGeo, matWood));
    gripMesh.rotation.z = Math.PI / 2;
    gripMesh.position.set(0, lugY + Math.cos(bailTiltRad) * bailArcH, Math.sin(bailTiltRad) * bailArcH);
    animGroup.add(gripMesh);
    gripGeo.dispose();
  }

  if (L.hasSmokePlume) {
    const smokePts = [];
    const smokeRadii = [];
    const smokeSegs = 22;
    const smokeH = 0.22 * S;
    for (let i = 0; i <= smokeSegs; i++) {
      const u = i / smokeSegs;
      const sx = emberMesh.position.x + Math.sin(u * Math.PI * 2.2) * (0.012 + u * 0.022) * S;
      const sy = emberMesh.position.y + u * smokeH;
      const sz = emberMesh.position.z + Math.cos(u * Math.PI * 1.6) * (0.008 + u * 0.016) * S - 0.008 * S * u;
      smokePts.push([sx, sy, sz]);
      smokeRadii.push((0.0028 + Math.sin(u * Math.PI) * 0.0085 + u * 0.004) * S);
    }
    const smokeRibbonGeo = makeTaperedTube(smokePts, smokeRadii, smokeSegs, 8, {
      profile: 'round',
      capEnds: true
    });
    const smokeRibbon = markNamedPart(makeMesh('coil_smoke_ribbon', smokeRibbonGeo, matSmoke, false));
    smokeRibbon.userData.allowFloat = true;
    animGroup.add(smokeRibbon);
    smokeRibbonGeo.dispose();

    const puffSpecs = [
      [1, 0.72, 0.016 * S, 0.006 * S, 0.004 * S, 41],
      [2, 0.96, 0.022 * S, -0.008 * S, -0.005 * S, 53],
      [3, 1.15, 0.018 * S, 0.014 * S, 0.006 * S, 67]
    ];
    for (const [idx, hFrac, rPuff, ox, oz, sd] of puffSpecs) {
      const puffGeo = makeSmoothBlob(rPuff, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.10, seed: sd });
      const puff = makeMesh(`coil_smoke_puff_${idx}`, puffGeo, matSmoke, false);
      puff.userData.allowFloat = true;
      puff.position.set(
        emberMesh.position.x + ox,
        emberMesh.position.y + smokeH * hFrac,
        emberMesh.position.z + oz
      );
      animGroup.add(puff);
      puffGeo.dispose();
    }
  }

  let matchboxGroup = null;
  if (L.hasMatchbox) {
    matchboxGroup = makeGroup('camp_matchbox_group');
    matchboxGroup.position.set(-L.matchboxDist * 0.68, 0, L.matchboxDist * 0.73);
    matchboxGroup.rotation.y = 0.46;
    animGroup.add(matchboxGroup);

    const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.matchboxW, L.matchboxH, L.matchboxD, 0.003 * S, 1, 2.5));
    const sleeveMesh = markNamedPart(makeMesh('camp_matchbox_sleeve', sleeveGeo, matMatchbox));
    sleeveMesh.position.set(0, L.matchboxH * 0.5, 0);
    matchboxGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const trayGeo = makeRoundedBox(L.matchboxW - 0.008 * S, L.matchboxH - 0.006 * S, L.matchboxD * 0.72, 0.002 * S, 1, 2.2);
    const trayMesh = makeMesh('camp_matchbox_tray', trayGeo, matMatchTray);
    trayMesh.position.set(0, L.matchboxH * 0.48, L.matchboxD * 0.34);
    matchboxGroup.add(trayMesh);
    trayGeo.dispose();

    const strikerGeo = makeRoundedBox(0.003 * S, L.matchboxH * 0.68, L.matchboxD * 0.88, 0.001 * S, 1, 2.0);
    const strikerMesh = makeMesh('camp_matchbox_striker', strikerGeo, matFootPad);
    strikerMesh.position.set(L.matchboxW * 0.5 + 0.0005 * S, L.matchboxH * 0.5, 0);
    matchboxGroup.add(strikerMesh);
    strikerGeo.dispose();

    const stickGeo = makeRoundedBox(0.004 * S, 0.004 * S, 0.068 * S, 0.001 * S, 1, 2.0);
    const headGeo = makeSmoothBlob(0.0046 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 0.9, scaleY: 0.9, scaleZ: 1.35, seed: 9 });
    for (const [mIdx, mx, my, mz, mRotY] of [
      [1, -0.012 * S, L.matchboxH + 0.002 * S, 0.022 * S, 0.16],
      [2, 0.010 * S, L.matchboxH + 0.002 * S, 0.030 * S, -0.22]
    ]) {
      const stick = makeMesh(`camp_match_stick_${mIdx}`, stickGeo, matWood);
      stick.position.set(mx, my, mz);
      stick.rotation.y = mRotY;
      matchboxGroup.add(stick);

      const head = makeMesh(`camp_match_head_${mIdx}`, headGeo, matMatchHead);
      head.position.set(mx + Math.sin(mRotY) * 0.035 * S, my, mz + Math.cos(mRotY) * 0.035 * S);
      head.rotation.y = mRotY;
      matchboxGroup.add(head);
    }
    stickGeo.dispose();
    headGeo.dispose();

    const matMatchDecal = makeCanvasDecal('mat_matchbox_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#2E6F40';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.22);
      ctx2d.lineTo(w * 0.26, h * 0.62);
      ctx2d.lineTo(w * 0.74, h * 0.62);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.72, h * 0.30, 18, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#3A414A';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CAMP', w * 0.5, h * 0.84, w - 44);
    }, { width: 256, height: 256, roughness: 0.65, metalness: 0.02 });
    mountSurfaceDecal('camp_matchbox_decal', sleeveMesh, matMatchDecal, [L.matchboxW * 0.84, L.matchboxD * 0.82], {
      face: '+y',
      shape: 'rect',
      surfaceOffset: 0.0025 * S,
      parent: matchboxGroup
    });
  }

  addSocket('vfx_emitter', animGroup, [emberMesh.position.x, emberMesh.position.y + 0.006 * S, emberMesh.position.z], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.dishRimY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(dishMesh, {
    name: 'col_coil_dish',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (matchboxGroup) {
    addAutoCollider(matchboxGroup, {
      name: 'col_camp_matchbox',
      type: 'box',
      parentNode: matchboxGroup,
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