// Asset: wooden_rice_barrel | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_rice_barrel',
  name: 'Wooden Rice Barrel',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'resource_storage', 'customizable_colorway'],
  sceneTags: ['barrel', 'rice', 'wood', 'storage', 'crafting', 'kitchen', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside barrel cavity above the rice mound for scoops, charms, or grain pickups',
    top_stack: 'Top center of barrel lid for stacking sacks, lanterns, or small kitchen props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_bamboo',
      options: ['cedar_bamboo', 'dark_hinoki', 'lacquered_granary']
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.02,
      step: 0.04
    },
    hoopCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasRiceScoop: {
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
      step: 0.05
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
      label: 'Cedar Rice Barrel',
      values: { colorway: 'cedar_bamboo', barrelHeight: 0.78, hoopCount: 3, hasRiceScoop: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hinoki Tub',
      values: { colorway: 'dark_hinoki', barrelHeight: 0.58, hoopCount: 2, hasRiceScoop: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Granary Cask',
      values: { colorway: 'lacquered_granary', barrelHeight: 1.02, hoopCount: 4, hasRiceScoop: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Rice Barrel',
      values: { colorway: 'dark_hinoki', barrelHeight: 0.82, hoopCount: 3, hasRiceScoop: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stout Lacquer Keg',
      values: { colorway: 'lacquered_granary', barrelHeight: 0.66, hoopCount: 4, hasRiceScoop: false, openAmount: 0.40, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_rice_scoop',
    'woven_grain_sack',
    'bamboo_steamer_basket',
    'stone_grain_mill'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_bamboo', 'dark_hinoki', 'lacquered_granary'], 'cedar_bamboo');
  const barrelHeight = clamp(options.barrelHeight, 0.58, 1.02, 0.78);
  const hoopCount = clampInt(options.hoopCount, 2, 4, 3);
  const hasRiceScoop = options.hasRiceScoop !== undefined ? Boolean(options.hasRiceScoop) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, barrelHeight, hoopCount, hasRiceScoop, openAmount, nightMode, scale: scaleVal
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
    cedar_bamboo:      { wood: '#A46F41', woodDark: '#754B27', hoop: '#454C56', brass: '#D4A24C', rice: '#F6F1E3', scoop: '#D9B684', seal: '#FF9E2C' },
    dark_hinoki:       { wood: '#6E492B', woodDark: '#4B301B', hoop: '#353B45', brass: '#C89B54', rice: '#F2ECDC', scoop: '#C9A472', seal: '#3FB950' },
    lacquered_granary: { wood: '#873B2B', woodDark: '#592319', hoop: '#2F343D', brass: '#E3B44C', rice: '#FAF5E8', scoop: '#DFC08E', seal: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_bamboo;

  const S = scaleVal;
  const barrelH = barrelHeight * S;
  const rBot = 0.245 * S;
  const rBelly = 0.305 * S;
  const rTop = 0.265 * S;
  const wallThick = 0.032 * S;
  const rInnerTop = rTop - wallThick;
  const rInnerFloor = rBot - wallThick;
  const baseRingH = 0.044 * S;
  const innerFloorY = barrelH * 0.56;
  const riceBaseY = barrelH * 0.74;
  const lidThick = 0.038 * S;
  const rLid = rTop + 0.014 * S;
  const lidHingeY = barrelH;
  const lidHingeZ = -rTop;

  const L = strictLayout({
    S, barrelH, rBot, rBelly, rTop, wallThick, rInnerTop, rInnerFloor,
    baseRingH, innerFloorY, riceBaseY, lidThick, rLid, lidHingeY, lidHingeZ
  });

  const evalBarrelRadius = (y) => {
    const t = Math.max(0, Math.min(1, y / L.barrelH));
    const baseLine = L.rBot + (L.rTop - L.rBot) * t;
    const bulge = Math.sin(t * Math.PI) * (L.rBelly - (L.rBot + L.rTop) * 0.5);
    return baseLine + bulge;
  };

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matHoop = makeMat('mat_barrel_hoop', 'metal_hardware', {
    color: pal.hoop,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRice = makeMat('mat_barrel_rice', 'primary_surface', {
    color: pal.rice,
    roughness: 0.62,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork'
  });
  const matScoop = makeMat('mat_barrel_scoop', 'secondary_trim', {
    color: pal.scoop,
    roughness: 0.68,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matSeal = makeMat('mat_barrel_seal', 'emissive_core', {
    color: pal.seal,
    roughness: 0.14,
    metalness: 0.14,
    emissive: pal.seal,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: pal.seal,
    dayEmissiveIntensity: 0.16,
    nightEmissive: pal.seal,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_bamboo;
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_hoop) matByName.mat_barrel_hoop.color.set(p.hoop);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_rice) matByName.mat_barrel_rice.color.set(p.rice);
    if (matByName.mat_barrel_scoop) matByName.mat_barrel_scoop.color.set(p.scoop);
    if (matByName.mat_barrel_seal) {
      matByName.mat_barrel_seal.color.set(p.seal);
      setDayEmissive(matByName.mat_barrel_seal, p.seal, 0.16);
      setNightEmissive(matByName.mat_barrel_seal, p.seal, 1.35);
    }
  });

  // 1. Primary hollow wooden barrel body (watertight lathe profile)
  const latheSegs = lodSeg(24, 14);
  const bodyPairs = [[0, 0], [L.rBot * 0.96, 0]];
  const profileSteps = 10;
  for (let i = 0; i <= profileSteps; i++) {
    const y = (i / profileSteps) * L.barrelH;
    bodyPairs.push([evalBarrelRadius(y), y]);
  }
  bodyPairs.push([L.rTop - 0.004 * S, L.barrelH + 0.002 * S]);
  bodyPairs.push([L.rInnerTop + 0.004 * S, L.barrelH + 0.002 * S]);
  bodyPairs.push([L.rInnerTop, L.barrelH - 0.006 * S]);
  bodyPairs.push([L.rInnerFloor + 0.012 * S, L.innerFloorY + 0.012 * S]);
  bodyPairs.push([L.rInnerFloor, L.innerFloorY]);
  bodyPairs.push([0, L.innerFloorY]);

  const barrelGeo = makeLatheProfile(bodyPairs, latheSegs, null, 38);
  const barrelBody = markNamedPart(makeMesh('barrel_body', barrelGeo, matWood));
  barrelBody.userData.aoOccluder = false;
  animGroup.add(barrelBody);
  barrelGeo.dispose();

  // Base foot plinth ring & upper rim collar
  const rFootOuter = L.rBot + 0.012 * S;
  const baseRingGeo = makeLatheProfile([
    [0, 0],
    [rFootOuter, 0],
    [rFootOuter + 0.004 * S, L.baseRingH * 0.35],
    [rFootOuter, L.baseRingH * 0.85],
    [L.rBot - 0.006 * S, L.baseRingH],
    [0, L.baseRingH]
  ], latheSegs, null, 32);
  const baseRing = markNamedPart(makeMesh('barrel_base_ring', baseRingGeo, matWoodDark));
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const rimCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rTop - 0.008 * S, L.barrelH - 0.036 * S],
    [L.rTop + 0.010 * S, L.barrelH - 0.032 * S],
    [L.rTop + 0.012 * S, L.barrelH - 0.012 * S],
    [L.rTop + 0.006 * S, L.barrelH - 0.004 * S],
    [L.rTop - 0.008 * S, L.barrelH - 0.004 * S]
  ], latheSegs, null, 32));
  const rimCollar = markNamedPart(makeMesh('barrel_rim_collar', rimCollarGeo, matWoodDark));
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  // 2. Structural hoops (2..4) with lap-joint clasps & 1.5x domed rivets
  const hoopFracs = hoopCount === 2
    ? [0.22, 0.78]
    : hoopCount === 3
      ? [0.18, 0.50, 0.82]
      : [0.16, 0.39, 0.62, 0.84];
  const hoopBandH = 0.040 * S;
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, hoopBandH + 0.008 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (let i = 0; i < hoopFracs.length; i++) {
    const yMid = hoopFracs[i] * L.barrelH;
    const y0 = yMid - hoopBandH * 0.5;
    const y1 = yMid + hoopBandH * 0.5;
    const r0 = evalBarrelRadius(y0);
    const r1 = evalBarrelRadius(y1);
    const rM = evalBarrelRadius(yMid);
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [r0 - 0.006 * S, y0],
      [r0 + 0.008 * S, y0 + 0.004 * S],
      [rM + 0.011 * S, yMid],
      [r1 + 0.008 * S, y1 - 0.004 * S],
      [r1 - 0.006 * S, y1]
    ], latheSegs, null, 30));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${i + 1}`, hoopGeo, matHoop));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    for (const [sIdx, sz] of [[1, 1], [2, -1]]) {
      const clasp = makeMesh(`hoop_clasp_${i + 1}_${sIdx}`, claspGeo, matBrass);
      clasp.position.set(0, yMid, sz * (rM + 0.009 * S));
      animGroup.add(clasp);

      for (const rx of [-0.015 * S, 0.015 * S]) {
        const rivet = makeMesh(`hoop_rivet_${i + 1}_${sIdx}_${rx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        rivet.position.set(rx, yMid, sz * (rM + 0.019 * S));
        animGroup.add(rivet);
      }
    }
  }
  claspGeo.dispose();

  // 3. Twin side carrying handles (+X and -X)
  const handleY = L.barrelH * 0.64;
  const rHandleY = evalBarrelRadius(handleY);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.088 * S, 0.135 * S, 0.008 * S, 1, 2.8));
  const gripGeo = makeTaperedTube([
    [0, 0.022 * S, -0.044 * S],
    [0.042 * S, 0.006 * S, -0.034 * S],
    [0.052 * S, -0.004 * S, 0],
    [0.042 * S, 0.006 * S, 0.034 * S],
    [0, 0.022 * S, 0.044 * S]
  ], 0.013 * S, 12, 8, { profile: 'round' });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bracket = markNamedPart(makeMesh(`barrel_handle_bracket_${tag}`, bracketGeo, matWoodDark));
    bracket.position.set(sx * (rHandleY - 0.002 * S), handleY, 0);
    animGroup.add(bracket);

    const grip = markNamedPart(makeMesh(`barrel_handle_grip_${tag}`, gripGeo, matHoop));
    grip.position.set(sx * (rHandleY + 0.008 * S), handleY - 0.010 * S, 0);
    if (sx < 0) grip.rotation.y = Math.PI;
    animGroup.add(grip);

    for (const rz of [-0.042 * S, 0.042 * S]) {
      const hRivet = makeMesh(`handle_rivet_${tag}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      hRivet.position.set(sx * (rHandleY + 0.017 * S), handleY + 0.020 * S, rz);
      animGroup.add(hRivet);
    }
  }
  bracketGeo.dispose();
  gripGeo.dispose();

  // 4. Front granary latch plate, glowing seal gem & circular crest decal
  const latchY = L.barrelH - 0.055 * S;
  const rLatch = evalBarrelRadius(latchY);
  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.056 * S, 0.042 * S], [0.056 * S, 0.042 * S], [0.044 * S, -0.048 * S], [0, -0.070 * S], [-0.044 * S, -0.048 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('barrel_latch_plate', latchPlateGeo, matBrass));
  latchPlate.position.set(0, latchY, rLatch + 0.006 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const sealGem = markNamedPart(makeMesh('barrel_seal_gem', sealGeo, matSeal, false));
  sealGem.position.set(0, latchY - 0.004 * S, rLatch + 0.022 * S);
  animGroup.add(sealGem);
  sealGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_barrel_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#3B2313';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E3B44C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F6F1E3';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 24, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F6F1E3';
    ctx2d.font = 'bold 54px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RICE', cx, cy + 2, w * 0.62);
  }, { width: 256, height: 256, roughness: 0.46, metalness: 0.12, clipCircle: true });

  mountSurfaceDecal('barrel_front_crest', barrelBody, matCrestDecal, [0.165 * S, 0.165 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. Rear forged hinge lower straps & knuckle pins (back-3/4 detail)
  const hingeStrapLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.105 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  const knuckleGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.044 * S, 10);
  knuckleGeo.rotateZ(Math.PI / 2);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * 0.095 * S;
    const strapLower = makeMesh(`hinge_lower_${tag}`, hingeStrapLowerGeo, matHoop);
    strapLower.position.set(hx, L.barrelH - 0.056 * S, -L.rTop - 0.006 * S);
    animGroup.add(strapLower);

    const knuckle = makeMesh(`hinge_knuckle_${tag}`, knuckleGeo, matBrass);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(knuckle);
  }
  hingeStrapLowerGeo.dispose();
  knuckleGeo.dispose();

  // 6. Interior heaped rice mound + optional wooden masu scoop
  const rRiceMound = L.rInnerTop - 0.006 * S;
  const riceMoundGeo = makeSmoothBlob(rRiceMound, {
    wSeg: lodSeg(16, 10),
    hSeg: lodSeg(10, 8),
    amp: 0.055,
    freq: 3.4,
    scaleX: 1.0,
    scaleY: 0.36,
    scaleZ: 1.0,
    seed: 19
  });
  const riceMound = markNamedPart(makeMesh('barrel_rice_mound', riceMoundGeo, matRice));
  riceMound.position.set(0, L.riceBaseY, 0);
  animGroup.add(riceMound);
  riceMoundGeo.dispose();

  const grainClumpGeo = makeSmoothBlob(0.042 * S, {
    wSeg: 8, hSeg: 6, amp: 0.12, freq: 4.0, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.15, seed: 31
  });
  for (const [ci, cx, cy, cz] of [
    [1, -0.085, 0.048, 0.062],
    [2, 0.092, 0.044, -0.048],
    [3, -0.025, 0.062, -0.075],
    [4, 0.045, 0.056, 0.078]
  ]) {
    const clump = makeMesh(`rice_clump_${ci}`, grainClumpGeo, matRice);
    clump.position.set(cx * S, L.riceBaseY + cy * S, cz * S);
    clump.rotation.set(0.15 * ci, 0.8 * ci, -0.1 * ci);
    animGroup.add(clump);
  }
  grainClumpGeo.dispose();

  if (hasRiceScoop) {
    const scoopGroup = new THREE.Group();
    scoopGroup.name = 'rice_scoop_group';
    scoopGroup.position.set(0.025 * S, L.riceBaseY + 0.075 * S, 0.015 * S);
    scoopGroup.rotation.set(-0.22, 0.58, 0.18);

    const scoopW = 0.092 * S;
    const scoopH = 0.058 * S;
    const scoopBoxGeo = makeRecessedPanel(scoopW, scoopH, scoopW, 0.012 * S, scoopH * 0.72, 0.005 * S, { upAxis: '+y' });
    const scoopBox = markNamedPart(makeMesh('rice_scoop_box', scoopBoxGeo, matScoop));
    scoopGroup.add(scoopBox);
    scoopBoxGeo.dispose();

    const scoopHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.105 * S, 0.004 * S, 1, 2.6));
    const scoopHandle = makeMesh('rice_scoop_handle', scoopHandleGeo, matScoop);
    scoopHandle.position.set(0, scoopH * 0.24, -scoopW * 0.5 - 0.042 * S);
    scoopGroup.add(scoopHandle);
    scoopHandleGeo.dispose();

    const scoopRiceGeo = makeSmoothBlob(scoopW * 0.34, {
      wSeg: 8, hSeg: 6, amp: 0.09, freq: 3.5, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0, seed: 42
    });
    const scoopRice = makeMesh('rice_scoop_fill', scoopRiceGeo, matRice);
    scoopRice.position.set(0, scoopH * 0.22, 0);
    scoopGroup.add(scoopRice);
    scoopRiceGeo.dispose();

    animGroup.add(scoopGroup);
  }

  // 7. Hinged wooden lid (Zeroed Rest Pose on lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidCenterZ = L.rTop;
  const lidDiscGeo = makeLatheProfile([
    [0, 0.002 * S],
    [L.rLid - 0.006 * S, 0.002 * S],
    [L.rLid, 0.010 * S],
    [L.rLid, L.lidThick - 0.008 * S],
    [L.rLid - 0.010 * S, L.lidThick],
    [0, L.lidThick + 0.008 * S]
  ], latheSegs, null, 32);
  const lidDisc = markNamedPart(makeMesh('barrel_lid_disc', lidDiscGeo, matWood));
  lidDisc.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDisc);
  lidDiscGeo.dispose();

  const battenLen = L.rLid * 1.56;
  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, battenLen, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * 0.115 * S;
    const batten = markNamedPart(makeMesh(`lid_batten_${tag}`, battenGeo, matWoodDark));
    batten.position.set(bx, L.lidThick + 0.008 * S, lidCenterZ);
    lidOffset.add(batten);

    for (const sz of [-1, 1]) {
      const bRivet = makeMesh(`lid_batten_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bRivet.position.set(bx, L.lidThick + 0.020 * S, lidCenterZ + sz * (battenLen * 0.36));
      lidOffset.add(bRivet);
    }
  }
  battenGeo.dispose();

  const lidHandleGeo = makeTaperedTube([
    [-0.088 * S, L.lidThick - 0.004 * S, lidCenterZ],
    [-0.072 * S, L.lidThick + 0.046 * S, lidCenterZ],
    [0, L.lidThick + 0.062 * S, lidCenterZ],
    [0.072 * S, L.lidThick + 0.046 * S, lidCenterZ],
    [0.088 * S, L.lidThick - 0.004 * S, lidCenterZ]
  ], 0.015 * S, 14, 8, { profile: 'round' });
  const lidHandle = markNamedPart(makeMesh('lid_top_handle', lidHandleGeo, matWoodDark));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const handleCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.018 * S, 0.036 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const collar = makeMesh(`lid_handle_collar_${sx > 0 ? 'l' : 'r'}`, handleCollarGeo, matBrass);
    collar.position.set(sx * 0.086 * S, L.lidThick + 0.008 * S, lidCenterZ);
    lidOffset.add(collar);
  }
  handleCollarGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.076 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const lidHasp = markNamedPart(makeMesh('lid_front_hasp', lidHaspGeo, matBrass));
  lidHasp.position.set(0, -0.012 * S, lidCenterZ + L.rLid + 0.004 * S);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  const hingeUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.082 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const upperStrap = makeMesh(`hinge_upper_${sx > 0 ? 'l' : 'r'}`, hingeUpperGeo, matHoop);
    upperStrap.position.set(sx * 0.095 * S, L.lidThick + 0.006 * S, 0.044 * S);
    lidOffset.add(upperStrap);
  }
  hingeUpperGeo.dispose();
  rivetGeo.dispose();

  // 8. Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.riceBaseY + 0.075 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.068 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_rice_barrel',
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