// Asset: snow_camp_fire | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy winter hearth with stone ring, snowdrifts, crossed logs, stylized flame, optional cooking tripod & firewood cluster.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'snow_camp_fire',
  name: 'Snow Camp Fire',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'warmth_source', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['camping', 'winter', 'snow', 'campfire', 'hearth', 'outdoor', 'cozy', 'survival'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    fire_vfx: 'Center of hearth above glowing embers for dynamic flame or smoke VFX',
    top_stack: 'Apex above cooking tripod or flame crown for hanging lanterns or status markers',
    slot_1: 'Side camp seat or hearth ledge for placing mugs, rations, or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_hearth',
      options: ['alpine_hearth', 'arctic_blue', 'nordic_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ringRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.82,
      step: 0.02
    },
    hasCookingTripod: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFirewoodStack: {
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
      label: 'Alpine Hearth Campfire',
      values: { colorway: 'alpine_hearth', accentColor: '', ringRadius: 0.62, hasCookingTripod: true, hasFirewoodStack: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Snow Fire Pit',
      values: { colorway: 'arctic_blue', accentColor: '', ringRadius: 0.48, hasCookingTripod: false, hasFirewoodStack: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Nordic Base Camp',
      values: { colorway: 'nordic_pine', accentColor: '', ringRadius: 0.82, hasCookingTripod: true, hasFirewoodStack: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Ember Glow',
      values: { colorway: 'arctic_blue', accentColor: '#FF9E2C', ringRadius: 0.64, hasCookingTripod: true, hasFirewoodStack: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Hearth & Woodpile',
      values: { colorway: 'nordic_pine', accentColor: '#FF6B2B', ringRadius: 0.70, hasCookingTripod: false, hasFirewoodStack: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'snow_covered_camping_tent',
    'wooden_firewood_chopping_block',
    'brass_winter_camp_lantern',
    'insulated_camping_backpack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_hearth', 'arctic_blue', 'nordic_pine'], 'alpine_hearth');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ringRadius = clamp(options.ringRadius, 0.48, 0.82, 0.62);
  const hasCookingTripod = options.hasCookingTripod !== undefined ? Boolean(options.hasCookingTripod) : true;
  const hasFirewoodStack = options.hasFirewoodStack !== undefined ? Boolean(options.hasFirewoodStack) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ringRadius, hasCookingTripod, hasFirewoodStack, nightMode, scale: scaleVal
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
    alpine_hearth: {
      snow: '#EEF5FB', stone: '#78818E', ash: '#363A42',
      bark: '#7B4F2C', cutWood: '#C89E68', charred: '#2E2520',
      iron: '#3A414A', brass: '#D4A24C', mug: '#C93B4B', leather: '#5A3A22',
      flameOuter: '#FF7A22', flameCore: '#FFD45C', ember: '#FF4B1F'
    },
    arctic_blue: {
      snow: '#E6F2FA', stone: '#68788A', ash: '#2E3440',
      bark: '#6A4A33', cutWood: '#BFA07A', charred: '#262228',
      iron: '#343D4A', brass: '#C79B52', mug: '#2F6FD6', leather: '#4C3626',
      flameOuter: '#FF8A2B', flameCore: '#FFE07A', ember: '#FF5722'
    },
    nordic_pine: {
      snow: '#F2F6F9', stone: '#747B78', ash: '#353837',
      bark: '#6E4526', cutWood: '#CFA66E', charred: '#2B231E',
      iron: '#3C403E', brass: '#D9A74A', mug: '#3B8C5A', leather: '#5E3B22',
      flameOuter: '#FF6F1F', flameCore: '#FFCF54', ember: '#E8431A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_hearth;
  const flameOuterHex = resolveHex(accentColor, pal.flameOuter);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rRing = ringRadius * S;
  const snowOuterR = rRing + (hasFirewoodStack ? 0.56 : 0.34) * S;
  const snowBaseH = 0.085 * S;
  const rStone = 0.115 * S;
  const flameBaseY = 0.095 * S;
  const tripodApexY = 1.18 * S;
  const rTripodFoot = rRing + 0.15 * S;
  const kettleCenterY = 0.54 * S;
  const rKettle = 0.145 * S;
  const rStump = 0.155 * S;
  const stumpH = 0.31 * S;
  const stumpX = -(rRing + rStump + 0.14 * S);
  const stumpZ = 0.24 * S;
  const stackX = rRing + 0.28 * S;
  const stackZ = -0.22 * S;
  const rStackLog = 0.044 * S;
  const stackLogLen = 0.38 * S;

  const L = strictLayout({
    S, rRing, snowOuterR, snowBaseH, rStone, flameBaseY,
    tripodApexY, rTripodFoot, kettleCenterY, rKettle,
    rStump, stumpH, stumpX, stumpZ, stackX, stackZ, rStackLog, stackLogLen,
    hasCookingTripod, hasFirewoodStack
  });

  const matSnow = makeMat('mat_campfire_snow', 'primary_surface', {
    color: pal.snow, roughness: 0.86, metalness: 0.0, aoMode: 'cool', weathering: 'none'
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matAsh = makeMat('mat_ash_bed', 'stone_mineral', {
    color: pal.ash, roughness: 0.92, metalness: 0.0, microKind: 'stone'
  });
  const matBark = makeMat('mat_log_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.76, metalness: 0.02, microKind: 'bark'
  });
  const matCutWood = makeMat('mat_log_cut', 'wood_natural', {
    color: pal.cutWood, roughness: 0.68, metalness: 0.02, microKind: 'wood'
  });
  const matCharred = makeMat('mat_log_charred', 'wood_natural', {
    color: pal.charred, roughness: 0.84, metalness: 0.02, microKind: 'bark'
  });
  const matIron = makeMat('mat_cast_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_camp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matMug = makeMat('mat_enamel_mug', 'secondary_trim', {
    color: pal.mug, roughness: 0.36, metalness: 0.08
  });
  const matLeather = makeMat('mat_wood_strap', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.02, microKind: 'leather'
  });
  const matFlameOuter = makeMat('mat_flame_outer', 'emissive_core', {
    color: flameOuterHex, roughness: 0.16, metalness: 0.0,
    emissive: flameOuterHex, emissiveIntensity: nightMode ? 1.45 : 0.65,
    dayEmissive: flameOuterHex, dayEmissiveIntensity: 0.65,
    nightEmissive: flameOuterHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: pal.flameCore, roughness: 0.12, metalness: 0.0,
    emissive: pal.flameCore, emissiveIntensity: nightMode ? 1.65 : 0.85,
    dayEmissive: pal.flameCore, dayEmissiveIntensity: 0.85,
    nightEmissive: pal.flameCore, nightEmissiveIntensity: 1.65
  });
  const matEmber = makeMat('mat_ember_glow', 'emissive_core', {
    color: emberHex, roughness: 0.28, metalness: 0.0,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.35 : 0.45,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_hearth;
    const fHex = rHex(applied.accentColor, p.flameOuter);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_campfire_snow) matByName.mat_campfire_snow.color.set(p.snow);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_ash_bed) matByName.mat_ash_bed.color.set(p.ash);
    if (matByName.mat_log_bark) matByName.mat_log_bark.color.set(p.bark);
    if (matByName.mat_log_cut) matByName.mat_log_cut.color.set(p.cutWood);
    if (matByName.mat_log_charred) matByName.mat_log_charred.color.set(p.charred);
    if (matByName.mat_cast_iron) matByName.mat_cast_iron.color.set(p.iron);
    if (matByName.mat_camp_brass) matByName.mat_camp_brass.color.set(p.brass);
    if (matByName.mat_enamel_mug) matByName.mat_enamel_mug.color.set(p.mug);
    if (matByName.mat_wood_strap) matByName.mat_wood_strap.color.set(p.leather);
    if (matByName.mat_flame_outer) {
      matByName.mat_flame_outer.color.set(fHex);
      setDayEmissive(matByName.mat_flame_outer, fHex, 0.65);
      setNightEmissive(matByName.mat_flame_outer, fHex, 1.45);
    }
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(p.flameCore);
      setDayEmissive(matByName.mat_flame_core, p.flameCore, 0.85);
      setNightEmissive(matByName.mat_flame_core, p.flameCore, 1.65);
    }
    if (matByName.mat_ember_glow) {
      matByName.mat_ember_glow.color.set(eHex);
      setDayEmissive(matByName.mat_ember_glow, eHex, 0.45);
      setNightEmissive(matByName.mat_ember_glow, eHex, 1.35);
    }
  });

  // 1. Primary Massing: Sculpted Snow Base & Outer Snowdrifts
  const snowProfile = [
    [0, 0],
    [L.snowOuterR * 0.98, 0],
    [L.snowOuterR, 0.022 * S],
    [L.snowOuterR * 0.90, L.snowBaseH * 0.82],
    [L.rRing + 0.14 * S, L.snowBaseH],
    [L.rRing * 0.86, L.snowBaseH * 0.62],
    [L.rRing * 0.62, 0.024 * S],
    [0, 0.018 * S]
  ];
  const snowBaseGeo = makeLatheProfile(snowProfile, 24);
  const snowBaseMesh = markNamedPart(makeMesh('snow_base_mound', snowBaseGeo, matSnow));
  animGroup.add(snowBaseMesh);
  snowBaseGeo.dispose();

  const driftSpecs = [
    [-L.rRing * 0.92, -L.rRing * 0.68, 0.24 * S, 0.095 * S, 1.35, 0.55, 0.95, 11],
    [L.rRing * 0.86, L.rRing * 0.72, 0.22 * S, 0.085 * S, 1.25, 0.50, 1.05, 17],
    [0.08 * S, -L.rRing * 1.15, 0.26 * S, 0.105 * S, 1.45, 0.52, 0.88, 23],
    [-L.rRing * 0.35, L.rRing * 1.06, 0.20 * S, 0.075 * S, 1.30, 0.46, 0.85, 29]
  ];
  for (let i = 0; i < driftSpecs.length; i++) {
    const [dx, dz, rad, cy, sx, sy, sz, sd] = driftSpecs[i];
    const dGeo = makeSmoothBlob(rad, { wSeg: 10, hSeg: 7, amp: 0.10, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: sd });
    const dMesh = makeMesh(`snow_drift_${i + 1}`, dGeo, matSnow);
    dMesh.position.set(dx, Math.max(rad * sy * 0.92, cy), dz);
    dMesh.rotation.y = i * 1.1 + 0.3;
    animGroup.add(dMesh);
    dGeo.dispose();
  }

  // 2. Ash Bed & Glowing Ember Coals
  const ashProfile = [
    [0, 0.014 * S],
    [L.rRing * 0.78, 0.016 * S],
    [L.rRing * 0.68, 0.045 * S],
    [L.rRing * 0.34, 0.078 * S],
    [0, 0.092 * S]
  ];
  const ashGeo = makeLatheProfile(ashProfile, 18);
  const ashMesh = markNamedPart(makeMesh('ember_ash_bed', ashGeo, matAsh));
  animGroup.add(ashMesh);
  ashGeo.dispose();

  const emberCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rRing * 0.34, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.1, scaleX: 1.05, scaleY: 0.38, scaleZ: 0.98, seed: 41
  })));
  const emberCore = markNamedPart(makeMesh('ember_glow_core', emberCoreGeo, matEmber, false));
  emberCore.position.set(0, 0.072 * S, 0);
  animGroup.add(emberCore);
  emberCoreGeo.dispose();

  for (let c = 0; c < 6; c++) {
    const ang = (c / 6) * Math.PI * 2 + 0.35;
    const dist = L.rRing * (0.28 + (c % 2) * 0.16);
    const coalGeo = makeFaceted(makeSmoothBlob(0.036 * S, {
      wSeg: 6, hSeg: 5, amp: 0.18, freq: 3.4, scaleX: 1.25, scaleY: 0.68, scaleZ: 0.95, seed: 50 + c
    }));
    const coal = makeMesh(`ember_coal_${c + 1}`, coalGeo, c % 2 === 0 ? matEmber : matCharred, c % 2 !== 0);
    coal.position.set(Math.cos(ang) * dist, 0.076 * S, Math.sin(ang) * dist);
    coal.rotation.set(rand() * 0.4, ang, rand() * 0.4);
    animGroup.add(coal);
    coalGeo.dispose();
  }

  // 3. Hearth Stone Ring + Frosted Snow Caps
  const stoneCount = 10;
  for (let i = 0; i < stoneCount; i++) {
    const ang = (i / stoneCount) * Math.PI * 2 + (rand() - 0.5) * 0.12;
    const rPos = L.rRing + (rand() - 0.5) * 0.03 * S;
    const sScaleX = 1.05 + (i % 3) * 0.14;
    const sScaleY = 0.72 + ((i + 1) % 3) * 0.10;
    const sScaleZ = 0.88 + (i % 2) * 0.16;
    const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rStone, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: sScaleX, scaleY: sScaleY, scaleZ: sScaleZ, seed: 100 + i * 7
    })));
    const stone = makeMesh(`hearth_stone_${i + 1}`, sGeo, matStone);
    const sy = Math.max(L.rStone * sScaleY * 0.85, L.snowBaseH * 0.85 + L.rStone * sScaleY * 0.35);
    stone.position.set(Math.cos(ang) * rPos, sy, Math.sin(ang) * rPos);
    stone.rotation.set((rand() - 0.5) * 0.16, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.16);
    animGroup.add(stone);
    sGeo.dispose();

    // Add snow caps on alternating/rear stones
    if (i % 2 === 0 || Math.sin(ang) < -0.2) {
      const capGeo = makeSmoothBlob(L.rStone * 0.68, {
        wSeg: 8, hSeg: 5, amp: 0.09, freq: 2.4, scaleX: sScaleX * 0.92, scaleY: 0.34, scaleZ: sScaleZ * 0.82, seed: 200 + i
      });
      const cap = makeMesh(`stone_snow_cap_${i + 1}`, capGeo, matSnow);
      cap.position.set(
        Math.cos(ang) * (rPos + 0.018 * S),
        sy + L.rStone * sScaleY * 0.74,
        Math.sin(ang) * (rPos + 0.018 * S)
      );
      cap.rotation.set(0.08 * Math.sin(ang), -ang + Math.PI * 0.5, -0.08 * Math.cos(ang));
      animGroup.add(cap);
      capGeo.dispose();
    }
  }

  // 4. Crossed Campfire Logs (Teepee / Star Arrangement)
  const logCount = 6;
  const rFireLog = 0.048 * S;
  const endPlugGeo = makeLatheProfile([
    [0, -0.008 * S], [rFireLog * 0.86, -0.008 * S], [rFireLog * 0.82, 0.008 * S], [0, 0.008 * S]
  ], 10);
  for (let i = 0; i < logCount; i++) {
    const ang = (i / logCount) * Math.PI * 2 + 0.22;
    const outerR = L.rRing * 0.66;
    const innerR = 0.055 * S;
    const topY = (0.24 + (i % 2) * 0.05) * S;
    const p0 = [Math.cos(ang) * outerR, 0.065 * S, Math.sin(ang) * outerR];
    const p1 = [Math.cos(ang + 0.12) * (outerR * 0.52), 0.15 * S, Math.sin(ang + 0.12) * (outerR * 0.52)];
    const p2 = [Math.cos(ang + 0.32) * innerR, topY, Math.sin(ang + 0.32) * innerR];
    const logGeo = makeTaperedTube([p0, p1, p2], [rFireLog, rFireLog * 0.92, rFireLog * 0.72], 8, 8, { capEnds: true });
    const logMesh = makeMesh(`fire_log_${i + 1}`, logGeo, i % 3 === 0 ? matCharred : matBark);
    animGroup.add(logMesh);
    logGeo.dispose();

    const endPlug = makeMesh(`fire_log_end_${i + 1}`, endPlugGeo, matCutWood);
    endPlug.position.set(p0[0], p0[1], p0[2]);
    const dir = new THREE.Vector3(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize();
    endPlug.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    animGroup.add(endPlug);
  }
  endPlugGeo.dispose();

  // 5. Stylized Multi-Layered Campfire Flame on `flame_core_pivot`
  const flamePivot = markNamedPart(mountPivotAtLocal('flame_core_pivot', animGroup, [0, L.flameBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 1.5 }
  }));

  const outerFlameGeo = makeTaperedTube(
    [[0, 0, 0], [0.025 * S, 0.14 * S, 0.015 * S], [-0.020 * S, 0.29 * S, -0.012 * S], [0.008 * S, 0.42 * S, 0]],
    [0.105 * S, 0.098 * S, 0.048 * S, 0.006 * S],
    10, 10, { capEnds: true }
  );
  const outerFlame = markNamedPart(makeMesh('flame_outer', outerFlameGeo, matFlameOuter, false));
  flamePivot.add(outerFlame);
  outerFlameGeo.dispose();

  const innerFlameGeo = makeTaperedTube(
    [[0, 0.015 * S, 0], [-0.012 * S, 0.12 * S, 0.010 * S], [0.010 * S, 0.24 * S, -0.008 * S], [0, 0.32 * S, 0]],
    [0.066 * S, 0.062 * S, 0.032 * S, 0.005 * S],
    10, 8, { capEnds: true }
  );
  const innerFlame = markNamedPart(makeMesh('flame_inner', innerFlameGeo, matFlameCore, false));
  flamePivot.add(innerFlame);
  innerFlameGeo.dispose();

  const tongueSpecs = [
    [0.075 * S, 0.025 * S, 0.26 * S, 0.046 * S],
    [-0.068 * S, 0.052 * S, 0.23 * S, 0.042 * S],
    [-0.018 * S, -0.074 * S, 0.25 * S, 0.044 * S]
  ];
  for (let t = 0; t < tongueSpecs.length; t++) {
    const [tx, tz, th, tr] = tongueSpecs[t];
    const tGeo = makeTaperedTube(
      [[tx * 0.45, 0.01 * S, tz * 0.45], [tx, th * 0.48, tz], [tx * 0.55, th, tz * 0.55]],
      [tr, tr * 0.72, 0.005 * S],
      8, 8, { capEnds: true }
    );
    const tMesh = makeMesh(`flame_tongue_${t + 1}`, tGeo, t === 0 ? matFlameCore : matFlameOuter, false);
    flamePivot.add(tMesh);
    tGeo.dispose();
  }

  // 6. Optional Cooking Tripod & Cast-Iron Camp Kettle
  if (L.hasCookingTripod) {
    const apexPt = [0, L.tripodApexY, 0];
    for (let k = 0; k < 3; k++) {
      const ang = (k / 3) * Math.PI * 2 + Math.PI * 0.16;
      const footPt = [Math.cos(ang) * L.rTripodFoot, 0.015 * S, Math.sin(ang) * L.rTripodFoot];
      const leg = makeStrutBetween(`tripod_leg_${k + 1}`, footPt, apexPt, [0.020 * S, 0.016 * S], matIron, {
        embedA: 0.01 * S, embedB: 0.03 * S, radialSeg: 8, parent: animGroup
      });
      if (k === 0) markNamedPart(leg);
    }

    const apexCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.032 * S], [0.052 * S, -0.028 * S], [0.058 * S, 0], [0.052 * S, 0.028 * S], [0, 0.032 * S]
    ], 14));
    const apexCollar = markNamedPart(makeMesh('tripod_apex_collar', apexCollarGeo, matBrass));
    apexCollar.position.set(0, L.tripodApexY, 0);
    animGroup.add(apexCollar);
    apexCollarGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0.012 * S], [0.032 * S, 0.042 * S], [0.018 * S, 0.068 * S], [0, 0.078 * S]
    ], 12);
    const finial = makeMesh('tripod_apex_finial', finialGeo, matBrass);
    finial.position.set(0, L.tripodApexY + 0.025 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    // Hanging chain from apex down to kettle bail
    const chainLinkGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 12);
    const chainTopY = L.tripodApexY - 0.045 * S;
    const chainBotY = L.kettleCenterY + L.rKettle * 1.48;
    const linkCount = 6;
    for (let lIdx = 0; lIdx < linkCount; lIdx++) {
      const frac = lIdx / (linkCount - 1);
      const link = makeMesh(`kettle_chain_${lIdx + 1}`, chainLinkGeo, matIron);
      link.position.set(0, chainTopY - frac * (chainTopY - chainBotY), 0);
      link.rotation.y = (lIdx % 2) * (Math.PI * 0.5);
      animGroup.add(link);
    }
    chainLinkGeo.dispose();

    // Cast-iron kettle body, lid, knob, spout, and bail handle
    const kettleGeo = makeLatheProfile([
      [0, -L.rKettle * 0.72],
      [L.rKettle * 0.62, -L.rKettle * 0.72],
      [L.rKettle * 0.96, -L.rKettle * 0.34],
      [L.rKettle * 1.02, 0.02 * S],
      [L.rKettle * 0.88, L.rKettle * 0.52],
      [L.rKettle * 0.74, L.rKettle * 0.64],
      [L.rKettle * 0.82, L.rKettle * 0.72],
      [0, L.rKettle * 0.72]
    ], 18);
    const kettleMesh = markNamedPart(makeMesh('camp_kettle_body', kettleGeo, matIron));
    kettleMesh.position.set(0, L.kettleCenterY, 0);
    animGroup.add(kettleMesh);
    kettleGeo.dispose();

    const lidGeo = makeLatheProfile([
      [0, 0], [L.rKettle * 0.74, 0], [L.rKettle * 0.68, 0.024 * S], [L.rKettle * 0.24, 0.048 * S], [0, 0.052 * S]
    ], 16);
    const lidMesh = makeMesh('camp_kettle_lid', lidGeo, matIron);
    lidMesh.position.set(0, L.kettleCenterY + L.rKettle * 0.70, 0);
    animGroup.add(lidMesh);
    lidGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0.005 * S], [0.024 * S, 0.024 * S], [0.018 * S, 0.038 * S], [0, 0.042 * S]
    ], 10);
    const knob = makeMesh('kettle_lid_knob', knobGeo, matBrass);
    knob.position.set(0, L.kettleCenterY + L.rKettle * 0.70 + 0.044 * S, 0);
    animGroup.add(knob);
    knobGeo.dispose();

    const bailGeo = makeTaperedTube([
      [-L.rKettle * 0.84, L.kettleCenterY + L.rKettle * 0.42, 0],
      [-L.rKettle * 0.78, L.kettleCenterY + L.rKettle * 1.18, 0],
      [0, L.kettleCenterY + L.rKettle * 1.48, 0],
      [L.rKettle * 0.78, L.kettleCenterY + L.rKettle * 1.18, 0],
      [L.rKettle * 0.84, L.kettleCenterY + L.rKettle * 0.42, 0]
    ], 0.011 * S, 12, 8, { capEnds: true });
    const bail = makeMesh('kettle_bail', bailGeo, matBrass);
    animGroup.add(bail);
    bailGeo.dispose();

    const spoutGeo = makeTaperedTube([
      [0, L.kettleCenterY + 0.01 * S, L.rKettle * 0.76],
      [0, L.kettleCenterY + 0.055 * S, L.rKettle * 1.16],
      [0, L.kettleCenterY + 0.11 * S, L.rKettle * 1.32]
    ], [0.032 * S, 0.024 * S, 0.018 * S], 8, 8, { capEnds: true });
    const spout = makeMesh('kettle_spout', spoutGeo, matIron);
    animGroup.add(spout);
    spoutGeo.dispose();
  }

  // 7. Optional Asymmetric Cluster: Sitting Stump + Enamel Mug, Reserve Firewood Stack & Camp Sign
  if (L.hasFirewoodStack) {
    // Cozy Sitting Stump on -X, +Z side
    const stumpGeo = makeLatheProfile([
      [0, 0],
      [L.rStump * 1.16, 0],
      [L.rStump * 1.04, L.stumpH * 0.35],
      [L.rStump * 0.96, L.stumpH * 0.88],
      [L.rStump * 0.92, L.stumpH],
      [0, L.stumpH]
    ], 14);
    const stumpMesh = markNamedPart(makeMesh('camp_stump', stumpGeo, matBark));
    stumpMesh.position.set(L.stumpX, 0.01 * S, L.stumpZ);
    animGroup.add(stumpMesh);
    stumpGeo.dispose();

    const stumpTopGeo = makeLatheProfile([
      [0, 0], [L.rStump * 0.84, 0], [L.rStump * 0.82, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const stumpTop = makeMesh('camp_stump_top', stumpTopGeo, matCutWood);
    stumpTop.position.set(L.stumpX, L.stumpH + 0.008 * S, L.stumpZ);
    animGroup.add(stumpTop);
    stumpTopGeo.dispose();

    // Enamel Camp Mug resting on the stump
    const mugX = L.stumpX + 0.03 * S;
    const mugZ = L.stumpZ + 0.02 * S;
    const mugBaseY = L.stumpH + 0.018 * S;
    const mugGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.046 * S, 0.088 * S], [0.048 * S, 0.094 * S], [0.039 * S, 0.094 * S], [0.038 * S, 0.072 * S], [0, 0.072 * S]
    ], 14);
    const mugMesh = markNamedPart(makeMesh('camp_mug_body', mugGeo, matMug));
    mugMesh.position.set(mugX, mugBaseY, mugZ);
    animGroup.add(mugMesh);
    mugGeo.dispose();

    const mugHandleGeo = makeTaperedTube([
      [0.042 * S, 0.074 * S, 0],
      [0.074 * S, 0.068 * S, 0],
      [0.074 * S, 0.028 * S, 0],
      [0.042 * S, 0.022 * S, 0]
    ], 0.008 * S, 8, 6, { capEnds: true });
    const mugHandle = makeMesh('camp_mug_handle', mugHandleGeo, matIron);
    mugHandle.position.set(mugX, mugBaseY, mugZ);
    mugHandle.rotation.y = -0.45;
    animGroup.add(mugHandle);
    mugHandleGeo.dispose();

    // Analytical Pyramid Reserve Firewood Stack on +X, -Z side
    const stackGroup = new THREE.Group();
    stackGroup.name = 'firewood_stack_cluster';
    stackGroup.position.set(L.stackX, 0.022 * S, L.stackZ);
    stackGroup.rotation.y = -0.52;
    animGroup.add(stackGroup);

    const rL = L.rStackLog;
    const stackLogGeo = makeLatheProfile([
      [0, -L.stackLogLen * 0.5],
      [rL * 0.96, -L.stackLogLen * 0.5],
      [rL, -L.stackLogLen * 0.2],
      [rL * 0.98, L.stackLogLen * 0.25],
      [rL * 0.94, L.stackLogLen * 0.5],
      [0, L.stackLogLen * 0.5]
    ], 10);
    stackLogGeo.rotateX(Math.PI * 0.5);

    const rowY1 = rL;
    const rowY2 = rL + rL * Math.sqrt(3);
    const rowY3 = rL + 2 * rL * Math.sqrt(3);
    const stackCoords = [
      [-2.05 * rL, rowY1], [0, rowY1], [2.05 * rL, rowY1],
      [-1.02 * rL, rowY2], [1.02 * rL, rowY2],
      [0, rowY3]
    ];
    for (let sIdx = 0; sIdx < stackCoords.length; sIdx++) {
      const [lx, ly] = stackCoords[sIdx];
      const sLog = makeMesh(`reserve_log_${sIdx + 1}`, stackLogGeo, matBark);
      sLog.position.set(lx, ly, (sIdx % 2 - 0.5) * 0.016 * S);
      stackGroup.add(sLog);
    }
    stackLogGeo.dispose();

    // Leather binding strap wrapping around the pyramid firewood stack
    const strapGeo = makeTaperedTube([
      [-2.95 * rL, rowY1 - 0.2 * rL, 0],
      [-1.95 * rL, rowY2 + 0.5 * rL, 0],
      [0, rowY3 + 1.08 * rL, 0],
      [1.95 * rL, rowY2 + 0.5 * rL, 0],
      [2.95 * rL, rowY1 - 0.2 * rL, 0],
      [0, 0.12 * rL, 0]
    ], 0.012 * S, 16, 6, { closed: true, profile: 'strap', aspect: 1.8 });
    const strapMesh = makeMesh('firewood_strap', strapGeo, matLeather);
    stackGroup.add(strapMesh);
    strapGeo.dispose();

    const stackSnowGeo = makeSmoothBlob(0.11 * S, {
      wSeg: 8, hSeg: 5, amp: 0.10, freq: 2.5, scaleX: 1.15, scaleY: 0.34, scaleZ: 1.45, seed: 303
    });
    const stackSnow = makeMesh('firewood_snow_cap', stackSnowGeo, matSnow);
    stackSnow.position.set(0, rowY3 + rL * 0.92, -0.02 * S);
    stackGroup.add(stackSnow);
    stackSnowGeo.dispose();

    // Cozy Wooden Trail Camp Sign with 256px Canvas Decal
    const signX = L.stackX + 0.06 * S;
    const signZ = L.stackZ + 0.34 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.44 * S, 0.042 * S, 0.008 * S, 1, 2.5));
    const postMesh = makeMesh('camp_sign_post', postGeo, matBark);
    postMesh.position.set(signX, 0.23 * S, signZ);
    animGroup.add(postMesh);
    postGeo.dispose();

    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, 0.032 * S, 0.008 * S, 1, 2.5));
    const boardMesh = markNamedPart(makeMesh('camp_sign_board', boardGeo, matCutWood));
    boardMesh.position.set(signX, 0.36 * S, signZ + 0.024 * S);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_camp_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#5A3A22';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAMP 04', w * 0.5, h * 0.52, w - 44);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.04 });
    mountSurfaceDecal('camp_sign_text', boardMesh, matSignDecal, [0.24 * S, 0.11 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 8. Standard Sockets & Physics Collider
  addSocket('fire_vfx', animGroup, [0, L.flameBaseY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasCookingTripod ? L.tripodApexY + 0.05 * S : L.flameBaseY + 0.44 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, L.hasFirewoodStack ? [L.stumpX - 0.04 * S, L.stumpH + 0.02 * S, L.stumpZ - 0.03 * S] : [0, L.snowBaseH + 0.06 * S, L.rRing + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_campfire_hearth',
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