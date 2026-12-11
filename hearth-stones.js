// Asset: hearth_stones | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'hearth_stones',
  name: 'Hearth Stones',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['camping', 'hearth', 'stones', 'campfire', 'outdoor', 'cozy', 'firepit'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the ember bed for campfire flame VFX or roasting props',
    top_stack: 'Top of the hanging kettle lid or central hearth clearance for small props',
    front_entry: 'Front hearth apron beside the carved keystone for sitting logs or camp gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'granite_camp',
      options: ['granite_camp', 'mossy_forest', 'volcanic_basalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ringRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.74,
      step: 0.04
    },
    stoneCount: {
      type: 'integer',
      group: 'structure',
      default: 9,
      min: 7,
      max: 12,
      step: 1
    },
    hasCookingRig: {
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
      label: 'Granite Camp Hearth',
      values: { colorway: 'granite_camp', accentColor: '', ringRadius: 0.56, stoneCount: 9, hasCookingRig: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Ring',
      values: { colorway: 'mossy_forest', accentColor: '', ringRadius: 0.44, stoneCount: 7, hasCookingRig: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Basalt Feast Hearth',
      values: { colorway: 'volcanic_basalt', accentColor: '', ringRadius: 0.72, stoneCount: 12, hasCookingRig: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Night Hearth',
      values: { colorway: 'volcanic_basalt', accentColor: '#FF9E2C', ringRadius: 0.58, stoneCount: 10, hasCookingRig: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Mossy Fire Ring',
      values: { colorway: 'mossy_forest', accentColor: '#00E5FF', ringRadius: 0.64, stoneCount: 8, hasCookingRig: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_log_bench',
    'cast_iron_kettle',
    'stacked_firewood_rack',
    'brass_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['granite_camp', 'mossy_forest', 'volcanic_basalt'], 'granite_camp');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ringRadius = clamp(options.ringRadius, 0.42, 0.74, 0.56);
  const stoneCount = clampInt(options.stoneCount, 7, 12, 9);
  const hasCookingRig = options.hasCookingRig !== undefined ? Boolean(options.hasCookingRig) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ringRadius, stoneCount, hasCookingRig, nightMode, scale: scaleVal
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
    granite_camp: {
      stoneA: '#7F8792',
      stoneB: '#666E79',
      earth: '#56473C',
      ash: '#3B393A',
      wood: '#8C5E38',
      char: '#362B26',
      leather: '#5A3A22',
      iron: '#3A414A',
      brass: '#D4A24C',
      ember: '#FF7A1F'
    },
    mossy_forest: {
      stoneA: '#6E7A74',
      stoneB: '#536459',
      earth: '#4E4638',
      ash: '#363835',
      wood: '#7E5432',
      char: '#2E2622',
      leather: '#523822',
      iron: '#3E464F',
      brass: '#C99A48',
      ember: '#FF9E2C'
    },
    volcanic_basalt: {
      stoneA: '#4E535C',
      stoneB: '#3B3F47',
      earth: '#3B3432',
      ash: '#292628',
      wood: '#6E472C',
      char: '#241E1D',
      leather: '#4B301E',
      iron: '#30363F',
      brass: '#DFA848',
      ember: '#FF5722'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.granite_camp;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rRing = ringRadius * S;
  const padH = 0.048 * S;
  const rPad = rRing + 0.24 * S;
  const stoneH = 0.19 * S;
  const stoneW = Math.min(0.24 * S, (2 * Math.PI * rRing / stoneCount) * 0.62);
  const stoneD = 0.16 * S;
  const rOuter = rRing + stoneD * 0.55;
  const tripodH = 1.08 * S;
  const rTripodBase = rRing + 0.16 * S;
  const rKettle = 0.155 * S;
  const kettleY = padH + 0.44 * S;
  const kettleTopY = hasCookingRig ? kettleY + 0.22 * S : padH + 0.28 * S;

  const L = strictLayout({
    S, rRing, padH, rPad, stoneH, stoneW, stoneD, rOuter,
    tripodH, rTripodBase, rKettle, kettleY, kettleTopY
  });

  const matStoneA = makeMat('mat_hearth_stone_a', 'stone_mineral', {
    color: pal.stoneA, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matStoneB = makeMat('mat_hearth_stone_b', 'stone_mineral', {
    color: pal.stoneB, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matEarth = makeMat('mat_hearth_earth', 'stone_mineral', {
    color: pal.earth, roughness: 0.92, metalness: 0.0, aoBottom: 0.76
  });
  const matAsh = makeMat('mat_hearth_ash', 'stone_mineral', {
    color: pal.ash, roughness: 0.91, metalness: 0.01
  });
  const matWood = makeMat('mat_hearth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'bark'
  });
  const matChar = makeMat('mat_hearth_char', 'wood_natural', {
    color: pal.char, roughness: 0.84, metalness: 0.02
  });
  const matLeather = makeMat('mat_hearth_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_hearth_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_hearth_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.42,
    metalness: 0.06,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.granite_camp;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_hearth_stone_a) matByName.mat_hearth_stone_a.color.set(p.stoneA);
    if (matByName.mat_hearth_stone_b) matByName.mat_hearth_stone_b.color.set(p.stoneB);
    if (matByName.mat_hearth_earth) matByName.mat_hearth_earth.color.set(p.earth);
    if (matByName.mat_hearth_ash) matByName.mat_hearth_ash.color.set(p.ash);
    if (matByName.mat_hearth_wood) matByName.mat_hearth_wood.color.set(p.wood);
    if (matByName.mat_hearth_char) matByName.mat_hearth_char.color.set(p.char);
    if (matByName.mat_hearth_leather) matByName.mat_hearth_leather.color.set(p.leather);
    if (matByName.mat_hearth_iron) matByName.mat_hearth_iron.color.set(p.iron);
    if (matByName.mat_hearth_brass) matByName.mat_hearth_brass.color.set(p.brass);
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hearth_ember, eHex, 0.42);
      setNightEmissive(matByName.mat_hearth_ember, eHex, 1.65);
    }
  });

  // 1. Packed-earth hearth apron with recessed fire basin
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rPad, 0],
    [L.rPad * 0.96, L.padH * 0.65],
    [L.rRing + 0.08 * S, L.padH],
    [L.rRing * 0.68, L.padH * 0.62],
    [0, L.padH * 0.52]
  ], lodSeg(18, 12));
  const padMesh = markNamedPart(makeMesh('hearth_earth_pad', padGeo, matEarth));
  animGroup.add(padMesh);
  padGeo.dispose();

  // 2. Sculpted ash mound inside basin
  const ashGeo = makeSmoothBlob(L.rRing * 0.56, {
    wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.09, freq: 2.8,
    scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0, seed: 11
  });
  const ashMesh = markNamedPart(makeMesh('hearth_ember_bed', ashGeo, matAsh));
  ashMesh.position.set(0, L.padH * 0.72, 0);
  animGroup.add(ashMesh);
  ashGeo.dispose();

  // 3. Primary Ring of Faceted Hearth Stones + Hero Front Keystone (+Z)
  let keystoneMesh = null;
  for (let i = 0; i < stoneCount; i++) {
    const isKeystone = i === 0;
    const ang = (i / stoneCount) * Math.PI * 2;
    const jitterAng = isKeystone ? 0 : (rand() - 0.5) * 0.08;
    const theta = ang + jitterAng;
    const rPlace = L.rRing + (isKeystone ? 0.015 * S : (rand() - 0.5) * 0.028 * S);
    const sx = Math.sin(theta) * rPlace;
    const sz = Math.cos(theta) * rPlace;

    if (isKeystone) {
      const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.stoneW * 1.42, L.stoneH * 1.12, L.stoneD * 1.18,
        0.028 * S, 2, 2.35, 0.90
      ));
      keystoneMesh = markNamedPart(makeMesh('hearth_keystone', keyGeo, matStoneA));
      keystoneMesh.position.set(sx, L.padH * 0.55 + L.stoneH * 0.50, sz);
      animGroup.add(keystoneMesh);
      keyGeo.dispose();
    } else {
      const hScale = 0.82 + rand() * 0.34;
      const wScale = 0.88 + rand() * 0.24;
      const dScale = 0.85 + rand() * 0.26;
      const rawStone = makeSmoothBlob(L.stoneW * 0.62, {
        wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.16, freq: 2.2,
        scaleX: wScale * 1.18, scaleY: hScale * 0.92, scaleZ: dScale * 0.95, seed: 31 + i * 7
      });
      const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(rawStone));
      const matPick = i % 2 === 0 ? matStoneA : matStoneB;
      const stoneMesh = markNamedPart(makeMesh(`hearth_stone_${i}`, stoneGeo, matPick));
      const tiltX = (rand() - 0.5) * 0.08;
      const tiltZ = (rand() - 0.5) * 0.08;
      stoneMesh.position.set(sx, L.padH * 0.52 + L.stoneH * 0.42 * hScale, sz);
      stoneMesh.rotation.set(tiltX, theta + (rand() - 0.5) * 0.16, tiltZ);
      animGroup.add(stoneMesh);
      stoneGeo.dispose();
    }
  }

  // Carved hearth emblem decal on front keystone (+Z outer face)
  const matKeystoneDecal = makeCanvasDecal('mat_hearth_keystone_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#3A3E46';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.quadraticCurveTo(w * 0.72, h * 0.50, w * 0.5, h * 0.76);
    ctx2d.quadraticCurveTo(w * 0.28, h * 0.50, w * 0.5, h * 0.22);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.46, metalness: 0.18 });
  if (keystoneMesh) {
    mountSurfaceDecal('hearth_keystone_emblem', keystoneMesh, matKeystoneDecal, [0.11 * S, 0.11 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 4. Asymmetric Secondary Stacked Rim Stones & Perimeter Pebbles (Back-3/4 & Top-Down Polish)
  const accentSpecs = [
    { ang: Math.PI * 0.78, rMul: 1.03, yOff: L.stoneH * 0.78, rSize: 0.075 * S },
    { ang: Math.PI * 1.18, rMul: 0.99, yOff: L.stoneH * 0.74, rSize: 0.068 * S },
    { ang: Math.PI * 1.62, rMul: 1.06, yOff: L.stoneH * 0.42, rSize: 0.072 * S }
  ];
  for (const [idx, sp] of accentSpecs.entries()) {
    const rawCap = makeSmoothBlob(sp.rSize, {
      wSeg: 7, hSeg: 5, amp: 0.14, freq: 2.4, scaleX: 1.25, scaleY: 0.65, scaleZ: 0.95, seed: 101 + idx * 13
    });
    const capGeo = bakeConvexEdgeHighlight(makeFaceted(rawCap));
    const capMesh = makeMesh(`hearth_accent_stone_${idx}`, capGeo, idx % 2 === 0 ? matStoneB : matStoneA);
    capMesh.position.set(Math.sin(sp.ang) * L.rRing * sp.rMul, L.padH * 0.55 + sp.yOff, Math.cos(sp.ang) * L.rRing * sp.rMul);
    capMesh.rotation.set(0.05 * (idx - 1), sp.ang, -0.04 * idx);
    animGroup.add(capMesh);
    capGeo.dispose();
  }

  const pebbleAngs = [0.42, 2.15, 3.65, 5.18];
  for (const [pIdx, pAng] of pebbleAngs.entries()) {
    const rawPeb = makeSmoothBlob(0.036 * S, {
      wSeg: 6, hSeg: 4, amp: 0.15, freq: 2.5, scaleX: 1.2, scaleY: 0.62, scaleZ: 0.95, seed: 210 + pIdx * 5
    });
    const pebGeo = bakeConvexEdgeHighlight(makeFaceted(rawPeb));
    const pebMesh = makeMesh(`hearth_pebble_${pIdx}`, pebGeo, pIdx % 2 === 0 ? matStoneA : matStoneB);
    const rPeb = L.rOuter + 0.035 * S;
    pebMesh.position.set(Math.sin(pAng) * rPeb, L.padH * 0.62, Math.cos(pAng) * rPeb);
    pebMesh.rotation.y = pAng;
    animGroup.add(pebMesh);
    pebGeo.dispose();
  }

  // 5. Glowing Ember Core Pivot + Faceted Coals
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.padH + 0.055 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.048 * S, 0)));
  const coalPositions = [
    [0.0, 0.015, 0.0, 1.25],
    [-0.11, 0.0, 0.06, 0.92],
    [0.10, 0.005, 0.07, 0.88],
    [-0.07, 0.008, -0.10, 0.95],
    [0.12, 0.0, -0.06, 0.84],
    [0.01, 0.025, 0.11, 0.78]
  ];
  for (const [ci, [cx, cy, cz, cScale]] of coalPositions.entries()) {
    const coal = makeMesh(`hearth_ember_coal_${ci}`, coalGeo, matEmber, false);
    coal.position.set(cx * S, cy * S, cz * S);
    coal.scale.set(cScale, cScale * 0.68, cScale * 0.92);
    coal.rotation.set(0.4 * ci, 0.9 * ci, 0.3 * ci);
    corePivot.add(coal);
  }
  coalGeo.dispose();

  // 6. Crossed Firewood Logs resting inside the hearth ring
  const logHalfLen = L.rRing * 0.64;
  const rLog = 0.042 * S;
  const logAngles = [0.25, 1.75, 3.32, 4.92];
  for (const [li, lAng] of logAngles.entries()) {
    const dx = Math.cos(lAng) * logHalfLen;
    const dz = Math.sin(lAng) * logHalfLen;
    const tipY = L.padH + 0.17 * S + (li % 2) * 0.032 * S;
    const buttY = L.padH + 0.042 * S;
    const logGeo = makeTaperedTube(
      [[-dx * 0.92, buttY, -dz * 0.92], [0, (buttY + tipY) * 0.56, 0], [dx * 0.62, tipY, dz * 0.62]],
      [rLog, rLog * 0.92, rLog * 0.74],
      6, lodSeg(8, 6), { capEnds: true }
    );
    const logMesh = markNamedPart(makeMesh(`hearth_firewood_log_${li}`, logGeo, li % 2 === 0 ? matWood : matChar));
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  // 7. Asymmetric Side Kindling Bundle (resting cleanly outside stone ring on -X/+Z flank)
  const bundleBaseX = -(L.rOuter + 0.14 * S);
  const bundleBaseZ = -0.08 * S;
  const rSpare = 0.034 * S;
  const spareLen = 0.34 * S;
  const spareOffsets = [
    [-rSpare * 1.05, rSpare, 0],
    [rSpare * 1.05, rSpare, 0],
    [0, rSpare + rSpare * Math.sqrt(3), 0]
  ];
  for (const [si, [ox, oy, oz]] of spareOffsets.entries()) {
    const sGeo = makeTaperedTube(
      [[ox, oy, oz - spareLen * 0.5], [ox, oy, oz + spareLen * 0.5]],
      [rSpare, rSpare * 0.94],
      4, lodSeg(8, 6), { capEnds: true }
    );
    const sMesh = makeMesh(`hearth_spare_log_${si}`, sGeo, matWood);
    sMesh.position.set(bundleBaseX, 0, bundleBaseZ);
    sMesh.rotation.y = 0.28;
    animGroup.add(sMesh);
    sGeo.dispose();
  }
  const strapPts = [
    [-rSpare * 2.15, rSpare * 0.8, 0],
    [0, rSpare * 0.15, 0],
    [rSpare * 2.15, rSpare * 0.8, 0],
    [rSpare * 1.15, rSpare * 2.95, 0],
    [0, rSpare * 3.82, 0],
    [-rSpare * 1.15, rSpare * 2.95, 0]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.008 * S, 12, 6, { closed: true, profile: 'strap', aspect: 2.2 });
  for (const [bi, bz] of [[-0.08 * S], [0.08 * S]].map((v, idx) => [idx, v[0]])) {
    const strap = makeMesh(`hearth_bundle_strap_${bi}`, strapGeo, matLeather);
    strap.position.set(bundleBaseX + Math.sin(0.28) * bz, 0, bundleBaseZ + Math.cos(0.28) * bz);
    strap.rotation.y = 0.28;
    animGroup.add(strap);
  }
  strapGeo.dispose();

  // 8. Optional Forged Iron Cooking Tripod & Cast-Iron Dutch Oven Kettle
  if (hasCookingRig) {
    const apexPt = [0, L.tripodH, 0];
    const legAngles = [Math.PI * 0.22, Math.PI * 0.92, Math.PI * 1.60];
    const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.055 * S, 0.044 * S, 0.008 * S, 1, 2.8));

    for (const [ti, tAng] of legAngles.entries()) {
      const fx = Math.sin(tAng) * L.rTripodBase;
      const fz = Math.cos(tAng) * L.rTripodBase;
      const legMesh = markNamedPart(makeStrutBetween(
        `hearth_tripod_leg_${ti}`,
        [fx, 0.015 * S, fz],
        apexPt,
        [0.018 * S, 0.014 * S],
        matIron,
        { embedA: 0.02 * S, embedB: 0.03 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
      ));
      void legMesh;

      const stake = makeMesh(`hearth_tripod_foot_${ti}`, stakeGeo, matIron);
      stake.position.set(fx, 0.026 * S, fz);
      stake.rotation.y = tAng;
      animGroup.add(stake);
    }
    stakeGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, -0.028 * S],
      [0.046 * S, -0.024 * S],
      [0.052 * S, 0],
      [0.044 * S, 0.032 * S],
      [0, 0.038 * S]
    ], lodSeg(12, 8));
    const apexCollar = markNamedPart(makeMesh('hearth_tripod_collar', collarGeo, matBrass));
    apexCollar.position.set(0, L.tripodH, 0);
    animGroup.add(apexCollar);
    collarGeo.dispose();

    // Hanging iron chain from tripod apex to kettle bail
    const bailTopY = L.kettleY + 0.24 * S;
    const chainSpan = Math.max(0.08 * S, L.tripodH - 0.025 * S - bailTopY);
    const linkCount = Math.max(2, Math.round(chainSpan / (0.055 * S)));
    const linkGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 10);
    for (let li = 0; li < linkCount; li++) {
      const t = (li + 0.5) / linkCount;
      const link = makeMesh(`hearth_chain_link_${li}`, linkGeo, matIron);
      link.position.set(0, L.tripodH - 0.025 * S - t * chainSpan, 0);
      link.rotation.y = li % 2 === 0 ? 0 : Math.PI * 0.5;
      animGroup.add(link);
    }
    linkGeo.dispose();

    // Cast-iron Dutch oven pot
    const potGeo = makeLatheProfile([
      [0, 0],
      [L.rKettle * 0.72, 0.008 * S],
      [L.rKettle, 0.055 * S],
      [L.rKettle * 0.96, 0.135 * S],
      [L.rKettle * 1.05, 0.152 * S],
      [L.rKettle * 0.92, 0.160 * S],
      [0, 0.154 * S]
    ], lodSeg(16, 10));
    const potMesh = markNamedPart(makeMesh('hearth_kettle_pot', potGeo, matIron));
    potMesh.position.set(0, L.kettleY, 0);
    animGroup.add(potMesh);
    potGeo.dispose();

    // Domed kettle lid + brass knob
    const lidGeo = makeLatheProfile([
      [0, 0],
      [L.rKettle * 0.98, 0],
      [L.rKettle * 0.92, 0.024 * S],
      [L.rKettle * 0.48, 0.052 * S],
      [0, 0.060 * S]
    ], lodSeg(16, 10));
    const lidMesh = markNamedPart(makeMesh('hearth_kettle_lid', lidGeo, matIron));
    lidMesh.position.set(0, L.kettleY + 0.152 * S, 0);
    animGroup.add(lidMesh);
    lidGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.012 * S, 0.016 * S],
      [0.026 * S, 0.026 * S],
      [0.022 * S, 0.040 * S],
      [0, 0.044 * S]
    ], lodSeg(10, 8));
    const knobMesh = makeMesh('hearth_kettle_knob', knobGeo, matBrass);
    knobMesh.position.set(0, L.kettleY + 0.205 * S, 0);
    animGroup.add(knobMesh);
    knobGeo.dispose();

    // Curved brass bail handle + side ear lugs
    const bailPts = [
      [-L.rKettle * 1.02, L.kettleY + 0.145 * S, 0],
      [-L.rKettle * 0.85, L.kettleY + 0.215 * S, 0],
      [0, bailTopY, 0],
      [L.rKettle * 0.85, L.kettleY + 0.215 * S, 0],
      [L.rKettle * 1.02, L.kettleY + 0.145 * S, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0075 * S, 12, 6, { capEnds: true });
    const bailMesh = makeMesh('hearth_kettle_bail', bailGeo, matBrass);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    const lugGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const lug = makeMesh(`hearth_kettle_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
      lug.position.set(sx * L.rKettle * 1.02, L.kettleY + 0.145 * S, 0);
      animGroup.add(lug);
    }
    lugGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.padH + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.kettleTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rOuter + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_hearth_stones',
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