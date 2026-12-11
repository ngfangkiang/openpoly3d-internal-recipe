// Asset: wooden_butter_churn | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_butter_churn',
  name: 'Wooden Butter Churn',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['farm', 'dairy', 'butter', 'churn', 'wooden', 'crafting', 'kitchen', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside churn barrel cavity for cream, butter pats, or crafting VFX',
    top_stack: 'Upper surface of hinged lid for placing ladles, cloths, or small props',
    slot_1: 'Adjacent floor crafting slot beside the churn for butter crocks or milk pails'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'aged_cedar', 'painted_farmhouse']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    churnHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 1.05,
      step: 0.05
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasButterTub: {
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
      label: 'Warm Oak Dairy Churn',
      values: { colorway: 'warm_oak', accentColor: '', churnHeight: 0.78, hoopCount: 3, hasButterTub: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Cedar Churn',
      values: { colorway: 'aged_cedar', accentColor: '', churnHeight: 0.62, hoopCount: 2, hasButterTub: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Creamery Churn',
      values: { colorway: 'painted_farmhouse', accentColor: '', churnHeight: 1.00, hoopCount: 4, hasButterTub: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern-Lit Churning',
      values: { colorway: 'aged_cedar', accentColor: '#FF9E2C', churnHeight: 0.82, hoopCount: 3, hasButterTub: true, openAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Painted Standalone Churn',
      values: { colorway: 'painted_farmhouse', accentColor: '#56A846', churnHeight: 0.90, hoopCount: 4, hasButterTub: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_milk_pail',
    'farmhouse_cheese_press',
    'wooden_butter_mold',
    'stoneware_cream_crock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'aged_cedar', 'painted_farmhouse'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const churnHeight = clamp(options.churnHeight, 0.62, 1.05, 0.78);
  const hoopCount = clampInt(options.hoopCount, 2, 4, 3);
  const hasButterTub = options.hasButterTub !== undefined ? Boolean(options.hasButterTub) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, churnHeight, hoopCount, hasButterTub, openAmount, nightMode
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
    warm_oak:          { wood: '#9C6B3F', darkWood: '#6E4726', hoop: '#3A414A', brass: '#D4A24C', butter: '#F7D76B', leather: '#5A3A22', glow: '#FF9E2C', crock: '#E8DFD1' },
    aged_cedar:        { wood: '#7E4E2E', darkWood: '#51311C', hoop: '#333840', brass: '#C8923E', butter: '#F5CE58', leather: '#472B19', glow: '#FF8A2B', crock: '#D4C3AE' },
    painted_farmhouse: { wood: '#5C8296', darkWood: '#7A502E', hoop: '#3A414A', brass: '#E0B254', butter: '#FCE07C', leather: '#634026', glow: '#FFB142', crock: '#F2ECE1' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = churnHeight / 0.78;
  const barrelH = churnHeight;
  const footH = 0.032 * S;
  const rBot = 0.205 * S;
  const rBelly = 0.222 * S;
  const rTop = 0.152 * S;
  const wallThick = 0.024 * S;
  const lidY = footH + barrelH;
  const lidThick = 0.030 * S;
  const rLid = rTop + 0.012 * S;
  const rRod = 0.020 * S;
  const dasherBaseY = footH + 0.14 * S;
  const dasherLen = barrelH + 0.42 * S;
  const dasherStroke = 0.24 * S;
  const butterY = footH + barrelH * 0.68;
  const rCrock = 0.105 * S;
  const crockH = 0.155 * S;
  const crockX = rBot + rCrock + 0.048 * S;
  const crockZ = 0.065 * S;
  const rLantern = 0.046 * S;

  const L = strictLayout({
    S, barrelH, footH, rBot, rBelly, rTop, wallThick,
    lidY, lidThick, rLid, rRod, dasherBaseY, dasherLen, dasherStroke,
    butterY, rCrock, crockH, crockX, crockZ, rLantern,
    hoopCount, hasButterTub
  });

  const evalBarrelR = (yNorm) => {
    const t = Math.max(0, Math.min(1, yNorm));
    if (t < 0.26) {
      const k = t / 0.26;
      return L.rBot + (L.rBelly - L.rBot) * Math.sin(k * Math.PI * 0.5);
    }
    const k = (t - 0.26) / 0.74;
    return L.rBelly + (L.rTop - L.rBelly) * (k * k * (3 - 2 * k));
  };

  const matWood = makeMat('mat_churn_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_churn_wood_dark', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matHoop = makeMat('mat_churn_iron', 'metal_hardware', {
    color: pal.hoop, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_churn_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matButter = makeMat('mat_churn_butter', 'primary_surface', {
    color: pal.butter, roughness: 0.42, metalness: 0.02
  });
  const matLeather = makeMat('mat_churn_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matCrock = makeMat('mat_churn_crock', 'stone_mineral', {
    color: pal.crock, roughness: 0.46, metalness: 0.03
  });
  const matGlass = makeMat('mat_churn_glass', 'glass_clear', {
    color: '#FFF4DC', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_churn_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.5,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_churn_wood) matByName.mat_churn_wood.color.set(p.wood);
    if (matByName.mat_churn_wood_dark) matByName.mat_churn_wood_dark.color.set(p.darkWood);
    if (matByName.mat_churn_iron) matByName.mat_churn_iron.color.set(p.hoop);
    if (matByName.mat_churn_brass) matByName.mat_churn_brass.color.set(p.brass);
    if (matByName.mat_churn_butter) matByName.mat_churn_butter.color.set(p.butter);
    if (matByName.mat_churn_leather) matByName.mat_churn_leather.color.set(p.leather);
    if (matByName.mat_churn_crock) matByName.mat_churn_crock.color.set(p.crock);
    if (matByName.mat_churn_glow) {
      matByName.mat_churn_glow.color.set(gHex);
      setDayEmissive(matByName.mat_churn_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_churn_glow, gHex, 1.5);
    }
  });

  // 1. Hollow Coopered Barrel Core & Grounded Foot Chime
  const barrelProfile = [
    [0, 0],
    [L.rBot - 0.008 * S, 0],
    [L.rBot + 0.006 * S, L.footH],
    [L.rBelly - 0.004 * S, L.footH + L.barrelH * 0.26],
    [evalBarrelR(0.62) - 0.004 * S, L.footH + L.barrelH * 0.62],
    [L.rTop - 0.002 * S, L.lidY - 0.006 * S],
    [L.rTop - 0.006 * S, L.lidY],
    [L.rTop - L.wallThick, L.lidY],
    [L.rTop - L.wallThick - 0.004 * S, L.lidY - 0.015 * S],
    [L.rBelly - L.wallThick - 0.010 * S, L.footH + L.barrelH * 0.24],
    [0, L.footH + L.barrelH * 0.20]
  ];
  const barrelCoreGeo = makeLatheProfile(barrelProfile, lodSeg(24, 14), null, 28);
  const barrelCore = markNamedPart(makeMesh('churn_barrel_core', barrelCoreGeo, matDarkWood));
  animGroup.add(barrelCore);
  barrelCoreGeo.dispose();

  const footRingGeo = makeLatheProfile([
    [0, 0],
    [L.rBot + 0.014 * S, 0],
    [L.rBot + 0.016 * S, L.footH * 0.72],
    [L.rBot + 0.008 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], lodSeg(24, 14), null, 30);
  const footRing = markNamedPart(makeMesh('churn_base_plinth', footRingGeo, matDarkWood));
  animGroup.add(footRing);
  footRingGeo.dispose();

  // Sculpted Perimeter Staves (12 chunky beveled staves following barrel taper)
  const staveCount = 12;
  const staveMidR = (L.rBelly + L.rTop) * 0.5;
  const staveW = (2 * Math.PI * staveMidR / staveCount) * 0.90;
  const staveTilt = Math.atan2(L.rBelly - L.rTop, L.barrelH * 0.88);
  const staveGeo = makeRoundedBox(staveW, L.barrelH * 0.96, 0.022 * S, 0.005 * S, {
    segments: 1, smoothness: 2.4, taper: L.rTop / L.rBelly, taperAnchor: 'bottom'
  });
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2;
    const stave = makeMesh(`churn_stave_${i + 1}`, staveGeo, i % 3 === 0 ? matDarkWood : matWood);
    const rAtMid = evalBarrelR(0.50);
    stave.position.set(Math.sin(ang) * rAtMid, L.footH + L.barrelH * 0.50, Math.cos(ang) * rAtMid);
    stave.rotation.order = 'YXZ';
    stave.rotation.y = ang;
    stave.rotation.x = -staveTilt + (rand() - 0.5) * 0.02;
    animGroup.add(stave);
  }
  staveGeo.dispose();

  // Churned Butter & Cream Interior Mound (visible inside open cavity)
  const butterGeo = makeSmoothBlob(L.rTop * 0.74, {
    wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.2, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 19
  });
  const butterMound = markNamedPart(makeMesh('churn_butter_mound', butterGeo, matButter));
  butterMound.position.set(0, L.butterY, 0);
  animGroup.add(butterMound);
  butterGeo.dispose();

  // 2. Forged Metal Hoops + Rear Lap-Joints + Rivets (controlled by hoopCount)
  const hoopFracs = L.hoopCount === 2 ? [0.22, 0.78]
    : L.hoopCount === 3 ? [0.16, 0.50, 0.84]
    : [0.14, 0.38, 0.63, 0.86];
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const lapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.044 * S, 0.016 * S, 0.004 * S, 1, 2.8));

  for (let hi = 0; hi < hoopFracs.length; hi++) {
    const f = hoopFracs[hi];
    const yHoop = L.footH + L.barrelH * f;
    const rH = evalBarrelR(f) + 0.011 * S;
    const bandH = 0.034 * S;
    const hoopProfile = [
      [rH - 0.008 * S, -bandH * 0.5],
      [rH + 0.009 * S, -bandH * 0.44],
      [rH + 0.011 * S, 0],
      [rH + 0.009 * S, bandH * 0.44],
      [rH - 0.008 * S, bandH * 0.5],
      [rH - 0.010 * S, 0],
      [rH - 0.008 * S, -bandH * 0.5]
    ];
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoopProfile, lodSeg(28, 16), null, 34));
    const hoopMesh = markNamedPart(makeMesh(`churn_hoop_${hi + 1}`, hoopGeo, hi === hoopFracs.length - 1 ? matBrass : matHoop));
    hoopMesh.position.set(0, yHoop, 0);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    // Rear riveted lap-joint for back_34 polish
    const lap = makeMesh(`churn_hoop_lap_${hi + 1}`, lapGeo, hi === hoopFracs.length - 1 ? matBrass : matHoop);
    lap.position.set(0, yHoop, -(rH + 0.007 * S));
    animGroup.add(lap);

    for (const rx of [-0.013 * S, 0.013 * S]) {
      const rv = makeMesh(`churn_hoop_rivet_${hi + 1}_${rx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rv.position.set(rx, yHoop, -(rH + 0.014 * S));
      animGroup.add(rv);
    }
  }
  lapGeo.dispose();

  // Rear Lower Brass Drain Bung Plug (back_34 detail)
  const bungGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.022 * S, 0.018 * S],
    [0.026 * S, 0.026 * S],
    [0.016 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 12);
  const bungPlug = markNamedPart(makeMesh('churn_drain_bung', bungGeo, matBrass));
  bungPlug.rotation.x = -Math.PI * 0.5;
  bungPlug.position.set(0.055 * S, L.footH + L.barrelH * 0.25, -(evalBarrelR(0.25) - 0.002 * S));
  animGroup.add(bungPlug);
  bungGeo.dispose();

  // Front Sculpted Creamery Plaque + 512px Canvas Decal
  const yPlaque = L.footH + L.barrelH * 0.50;
  const rPlaque = evalBarrelR(0.50) + 0.014 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.092 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('churn_front_plaque', plaqueGeo, matDarkWood));
  plaqueMesh.position.set(0, yPlaque, rPlaque);
  plaqueMesh.rotation.x = -staveTilt * 0.65;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_churn_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2E17';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F7D76B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.16, h * 0.5, 18, 0, Math.PI * 2);
    ctx2d.arc(w * 0.84, h * 0.5, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CREAMERY', w * 0.5, h * 0.42, w - 120);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('EST. 1894', w * 0.5, h * 0.74, w - 140);
  }, { width: 512, height: 256, roughness: 0.38, metalness: 0.18 });

  mountSurfaceDecal('churn_front_crest', plaqueMesh, matCrestDecal, [0.142 * S, 0.074 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Twin Sculpted Side Carrying Lugs & Forged Bail Rings
  const yLug = L.footH + L.barrelH * 0.66;
  const rLug = evalBarrelR(0.66);
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.038 * S, -0.044 * S], [0.038 * S, -0.044 * S], [0.046 * S, 0.022 * S], [0.026 * S, 0.048 * S], [-0.026 * S, 0.048 * S], [-0.046 * S, 0.022 * S]],
    0.044 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const ringGeo = new THREE.TorusGeometry(0.042 * S, 0.009 * S, 8, 16);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`churn_lug_${tag}`, lugGeo, matDarkWood));
    lug.position.set(sx * (rLug + 0.008 * S), yLug, 0);
    animGroup.add(lug);

    const ring = makeMesh(`churn_handle_ring_${tag}`, ringGeo, matHoop);
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.22;
    ring.position.set(sx * (rLug + 0.036 * S), yLug - 0.018 * S, 0);
    animGroup.add(ring);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  // 4. Asymmetric Brass Creamery Night-Lantern on Left (-X) Side Bracket (localized nightEmissive)
  const lanternGroup = markNamedPart(makeGroup('churn_side_lantern'));
  const lanternX = -(rLug + 0.072 * S);
  const lanternTopY = yLug - 0.015 * S;
  animGroup.add(lanternGroup);

  makeStrutBetween('lantern_bracket_arm',
    [-(rLug - 0.012 * S), yLug + 0.022 * S, 0],
    [lanternX, lanternTopY + 0.028 * S, 0],
    0.008 * S, matHoop, { embed: 0.010 * S, parent: lanternGroup }
  );
  makeStrutBetween('lantern_hang_link',
    [lanternX, lanternTopY + 0.028 * S, 0],
    [lanternX, lanternTopY - 0.008 * S, 0],
    0.005 * S, matBrass, { embed: 0.006 * S, parent: lanternGroup }
  );

  const lCapGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.85, 0.022 * S], [L.rLantern * 0.35, 0.042 * S], [0, 0.044 * S]
  ], 12);
  const lCap = makeMesh('lantern_cap', lCapGeo, matBrass);
  lCap.position.set(lanternX, lanternTopY - 0.042 * S, 0);
  lanternGroup.add(lCap);
  lCapGeo.dispose();

  const lBaseGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 1.12, 0.016 * S], [L.rLantern * 0.90, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const lBase = makeMesh('lantern_base', lBaseGeo, matBrass);
  lBase.position.set(lanternX, lanternTopY - 0.138 * S, 0);
  lanternGroup.add(lBase);
  lBaseGeo.dispose();

  const lGlassGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 0.82, 0], [L.rLantern * 0.94, 0.036 * S], [L.rLantern * 0.82, 0.072 * S], [0, 0.072 * S]
  ], 12);
  const lGlass = makeMesh('lantern_glass', lGlassGeo, matGlass, false);
  lGlass.position.set(lanternX, lanternTopY - 0.114 * S, 0);
  lanternGroup.add(lGlass);
  lGlassGeo.dispose();

  const lFlameGeo = makeSmoothBlob(L.rLantern * 0.42, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 5 });
  const lFlame = markNamedPart(makeMesh('lantern_flame_core', lFlameGeo, matGlow, false));
  lFlame.position.set(lanternX, lanternTopY - 0.080 * S, 0);
  lanternGroup.add(lFlame);
  lFlameGeo.dispose();

  // 5. Front-Slotted Hinged Lid (lid_pivot at upper-rear rim Z <= 0, guaranteed zero dasher clip)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidY, -L.rLid], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.22, 0, 0] });

  const slotHW = L.rRod + 0.016 * S;
  const yRim = Math.sqrt(Math.max(0.0001, L.rLid * L.rLid - slotHW * slotHW));
  const angStart = Math.atan2(yRim, slotHW);
  const angA = Math.PI - angStart;
  const angB = Math.PI * 2 + angStart;
  const lidPts = [];
  const arcSteps = 18;
  for (let i = 0; i <= arcSteps; i++) {
    const a = angA + (angB - angA) * (i / arcSteps);
    lidPts.push([Math.cos(a) * L.rLid, Math.sin(a) * L.rLid]);
  }
  lidPts.push([slotHW, -slotHW]);
  lidPts.push([-slotHW, -slotHW]);

  const lidGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lidPts, L.lidThick, 0.006 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const lidMesh = markNamedPart(makeMesh('churn_slotted_lid', lidGeo, matWood));
  lidMesh.rotation.x = Math.PI * 0.5;
  lidMesh.position.set(0, L.lidThick * 0.5, L.rLid);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin Rear Forged Strap Hinges on Lid (back_34 detail)
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.010 * S, 0.072 * S, 0.003 * S, 1, 2.8));
  const hingePinGeo = makeLatheProfile([[0, -0.022 * S], [0.009 * S, -0.022 * S], [0.009 * S, 0.022 * S], [0, 0.022 * S]], 10);
  for (const hx of [-0.052 * S, 0.052 * S]) {
    const leaf = makeMesh(`churn_hinge_leaf_${hx > 0 ? 'l' : 'r'}`, hingeLeafGeo, matHoop);
    leaf.position.set(hx, L.lidThick + 0.002 * S, 0.038 * S);
    lidOffset.add(leaf);

    const pin = makeMesh(`churn_hinge_pin_${hx > 0 ? 'l' : 'r'}`, hingePinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, 0.006 * S, 0);
    lidPivot.add(pin);
  }
  hingeLeafGeo.dispose();
  hingePinGeo.dispose();

  // Front Brass Lid Pull Knobs (twin tabs flanking front U-slot)
  const knobGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.008 * S, 0.014 * S], [0.016 * S, 0.024 * S], [0.013 * S, 0.032 * S], [0, 0.034 * S]
  ], 10);
  for (const kx of [-(slotHW + 0.026 * S), slotHW + 0.026 * S]) {
    const knob = makeMesh(`churn_lid_knob_${kx > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
    knob.position.set(kx, L.lidThick - 0.002 * S, L.rLid + L.rLid * 0.72);
    lidOffset.add(knob);
  }
  knobGeo.dispose();

  // 6. Prismatic Sliding Dasher Assembly (dasher_pivot -> dasher_slide_offset)
  const dasherPivot = markNamedPart(mountPivotAtLocal('dasher_pivot', animGroup, [0, L.dasherBaseY, 0], {
    role: 'plunger_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, L.dasherStroke] },
    defaultOpenRatio: openAmount
  }));
  const dasherOffset = makeOffsetGroup(dasherPivot, 'dasher_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, openAmount * L.dasherStroke, 0]
  });

  // Turned Wooden Dasher Staff
  const staffGeo = makeLatheProfile([
    [0, 0],
    [L.rRod * 1.15, 0],
    [L.rRod * 1.05, 0.06 * S],
    [L.rRod, L.dasherLen * 0.58],
    [L.rRod * 1.24, L.dasherLen * 0.62],
    [L.rRod * 1.02, L.dasherLen * 0.66],
    [L.rRod * 0.96, L.dasherLen * 0.90],
    [L.rRod * 1.48, L.dasherLen * 0.94],
    [L.rRod * 1.38, L.dasherLen * 0.98],
    [0, L.dasherLen]
  ], lodSeg(16, 10), null, 32);
  const staffMesh = markNamedPart(makeMesh('churn_dasher_staff', staffGeo, matWood));
  dasherOffset.add(staffMesh);
  staffGeo.dispose();

  // Crossed Wooden Dasher Paddles at Bottom
  const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTop * 1.28, 0.022 * S, 0.048 * S, 0.005 * S, 1, 2.6));
  const paddleA = makeMesh('churn_dasher_paddle_a', paddleGeo, matDarkWood);
  paddleA.position.set(0, 0.028 * S, 0);
  dasherOffset.add(paddleA);
  const paddleB = makeMesh('churn_dasher_paddle_b', paddleGeo, matDarkWood);
  paddleB.position.set(0, 0.036 * S, 0);
  paddleB.rotation.y = Math.PI * 0.5;
  dasherOffset.add(paddleB);
  paddleGeo.dispose();

  // Splash-Guard Collar & Ergonomic Cross T-Handle with Leather Wrap
  const collarY = L.lidY - L.dasherBaseY + L.lidThick + 0.012 * S;
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rRod * 2.1, 0], [L.rRod * 1.85, 0.024 * S], [L.rRod * 1.25, 0.042 * S], [0, 0.042 * S]
  ], 14);
  const splashCollar = markNamedPart(makeMesh('churn_splash_collar', collarGeo, matBrass));
  splashCollar.position.set(0, collarY, 0);
  dasherOffset.add(splashCollar);
  collarGeo.dispose();

  const handleBarGeo = makeLatheProfile([
    [0, -0.105 * S],
    [0.020 * S, -0.102 * S],
    [0.024 * S, -0.070 * S],
    [0.018 * S, 0],
    [0.024 * S, 0.070 * S],
    [0.020 * S, 0.102 * S],
    [0, 0.105 * S]
  ], 14);
  const handleBar = markNamedPart(makeMesh('churn_dasher_handle', handleBarGeo, matDarkWood));
  handleBar.rotation.z = Math.PI * 0.5;
  handleBar.position.set(0, L.dasherLen - 0.028 * S, 0);
  dasherOffset.add(handleBar);
  handleBarGeo.dispose();

  const gripWrapGeo = makeRoundedBox(0.056 * S, 0.042 * S, 0.042 * S, 0.012 * S, 1, 2.2);
  const gripWrap = makeMesh('churn_dasher_grip_wrap', gripWrapGeo, matLeather);
  gripWrap.position.set(0, L.dasherLen - 0.028 * S, 0);
  dasherOffset.add(gripWrap);
  gripWrapGeo.dispose();

  // 7. Optional Side Butter Crock + Golden Butter Pat + Wooden Paddle (hasButterTub)
  let crockGroup = null;
  if (L.hasButterTub) {
    crockGroup = markNamedPart(makeGroup('churn_butter_crock_cluster'));
    crockGroup.position.set(L.crockX, 0, L.crockZ);
    animGroup.add(crockGroup);

    const crockGeo = makeLatheProfile([
      [0, 0],
      [L.rCrock * 0.88, 0],
      [L.rCrock, L.crockH * 0.35],
      [L.rCrock * 0.96, L.crockH * 0.88],
      [L.rCrock * 1.04, L.crockH * 0.94],
      [L.rCrock * 0.98, L.crockH],
      [L.rCrock * 0.82, L.crockH],
      [L.rCrock * 0.80, L.crockH * 0.22],
      [0, L.crockH * 0.20]
    ], lodSeg(18, 12), null, 28);
    const crockMesh = markNamedPart(makeMesh('butter_crock_body', crockGeo, matCrock));
    crockGroup.add(crockMesh);
    crockGeo.dispose();

    const patGeo = makeSmoothBlob(L.rCrock * 0.66, {
      wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.4, scaleX: 1.0, scaleY: 0.48, scaleZ: 1.0, seed: 31
    });
    const patMesh = markNamedPart(makeMesh('butter_crock_pat', patGeo, matButter));
    patMesh.position.set(0, L.crockH * 0.78, 0);
    crockGroup.add(patMesh);
    patGeo.dispose();

    // Carved Wooden Butter Paddle resting inside crock
    const spatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.010 * S, -0.09 * S], [0.010 * S, -0.09 * S], [0.014 * S, 0.01 * S], [0.036 * S, 0.045 * S], [0.032 * S, 0.105 * S], [-0.032 * S, 0.105 * S], [-0.036 * S, 0.045 * S], [-0.014 * S, 0.01 * S]],
      0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const butterPaddle = markNamedPart(makeMesh('butter_crock_paddle', spatGeo, matWood));
    butterPaddle.position.set(0.028 * S, L.crockH * 0.96, -0.012 * S);
    butterPaddle.rotation.set(0.18, -0.35, -0.42);
    crockGroup.add(butterPaddle);
    spatGeo.dispose();
  }
  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.butterY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.rLid], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.crockX, L.hasButterTub ? L.crockH : 0, L.crockZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(barrelCore, {
    name: 'col_churn_barrel',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(staffMesh, {
    name: 'col_churn_dasher',
    type: 'capsule',
    parentNode: dasherOffset,
    layer: 'mechanism'
  });
  if (crockGroup) {
    addAutoCollider(crockGroup, {
      name: 'col_butter_crock',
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