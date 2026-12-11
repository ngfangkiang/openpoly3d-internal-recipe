// Asset: explosive_barrel | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Industrial 55-gallon hazard steel drum with rolling hoops, recessed chime dish, and optional detonator manifold.

export const meta = {
  id: 'explosive_barrel',
  name: 'Industrial Explosive Barrel',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'destructible_hazard', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['industrial', 'barrel', 'explosive', 'hazard', 'drum', 'destructible', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top rim center for stacking crates, lanterns, or small props',
    vfx_emitter: 'Upper center anchor for fire, smoke, or detonation VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_red',
      options: ['hazard_red', 'toxic_bio', 'military_od']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    ribCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 2,
      max: 4,
      step: 1
    },
    hasDetonatorRig: {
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
      label: 'Hazard Red Drum',
      values: { colorway: 'hazard_red', accentColor: '', barrelHeight: 0.98, ribCount: 2, hasDetonatorRig: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Reserve Drum',
      values: { colorway: 'military_od', accentColor: '', barrelHeight: 0.80, ribCount: 2, hasDetonatorRig: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Pressurized Drum',
      values: { colorway: 'hazard_red', accentColor: '', barrelHeight: 1.25, ribCount: 4, hasDetonatorRig: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Armed Bio-Hazard Drum',
      values: { colorway: 'toxic_bio', accentColor: '#00E5FF', barrelHeight: 1.05, ribCount: 3, hasDetonatorRig: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sealed Ordnance Drum',
      values: { colorway: 'military_od', accentColor: '#FF9E2C', barrelHeight: 0.90, ribCount: 3, hasDetonatorRig: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_supply_crate',
    'hazard_caution_barricade',
    'industrial_gas_cylinder',
    'plunger_detonator_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_red', 'toxic_bio', 'military_od'], 'hazard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.80, 1.25, 0.98);
  const ribCount = clampInt(options.ribCount, 2, 4, 2);
  const hasDetonatorRig = options.hasDetonatorRig !== undefined ? Boolean(options.hasDetonatorRig) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, ribCount, hasDetonatorRig, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    hazard_red:  { body: '#C63637', stripe: '#F2C14E', iron: '#383F49', brass: '#D4A24C', rubber: '#2B3038', glow: '#FF6B2C', labelBg: '#F2C14E', labelFg: '#1D2128', code: 'UN-1203' },
    toxic_bio:   { body: '#2E6F4E', stripe: '#D9E83F', iron: '#343C46', brass: '#B8C4D0', rubber: '#262B32', glow: '#00E5FF', labelBg: '#D9E83F', labelFg: '#18221D', code: 'BIO-409' },
    military_od: { body: '#556347', stripe: '#E39D3B', iron: '#3A403A', brass: '#C79B4B', rubber: '#2C302B', glow: '#FF9E2C', labelBg: '#E39D3B', labelFg: '#1F231C', code: 'ORD-774' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = barrelHeight * S;
  const rBody = 0.295 * S;
  const rBelly = rBody * 1.045;
  const rRim = rBody * 1.038;
  const rHoop = rBelly + 0.018 * S;
  const chimeH = 0.042 * S;
  const topRimY = H;
  const topDishY = H - 0.038 * S;
  const rInnerDish = rBody * 0.87;
  const rBungL = 0.044 * S;
  const rBungS = 0.028 * S;
  const rGauge = 0.056 * S;
  const rWheel = 0.072 * S;
  const rBeacon = 0.038 * S;
  const L = strictLayout({
    S, H, rBody, rBelly, rRim, rHoop, chimeH, topRimY, topDishY,
    rInnerDish, rBungL, rBungS, rGauge, rWheel, rBeacon, ribCount, hasDetonatorRig
  });

  const matBody = makeMat('mat_barrel_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.16,
    hdrMetalness: 0.32,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStripe = makeMat('mat_barrel_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.50,
    metalness: 0.08,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_barrel_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matBeacon = makeMat('mat_beacon_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrel_body) matByName.mat_barrel_body.color.set(p.body);
    if (matByName.mat_barrel_stripe) matByName.mat_barrel_stripe.color.set(p.stripe);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_rubber) matByName.mat_barrel_rubber.color.set(p.rubber);
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_beacon_glow, gHex, 1.65);
    }
  });

  const drumSeg = lodSeg(28, 16);
  const drumProfile = [
    [0, 0],
    [L.rBody * 0.90, 0],
    [L.rBody * 0.95, 0.012 * S],
    [L.rBody * 0.985, L.chimeH],
    [L.rBody, L.H * 0.14],
    [L.rBelly * 0.992, L.H * 0.32],
    [L.rBelly, L.H * 0.50],
    [L.rBelly * 0.992, L.H * 0.68],
    [L.rBody, L.H * 0.86],
    [L.rBody * 0.985, L.H - L.chimeH],
    [L.rRim, L.H - 0.012 * S],
    [L.rRim * 0.97, L.topRimY],
    [L.rInnerDish + 0.018 * S, L.topRimY],
    [L.rInnerDish, L.topDishY + 0.006 * S],
    [L.rInnerDish * 0.94, L.topDishY],
    [0, L.topDishY]
  ];
  const drumGeo = makeLatheProfile(drumProfile, drumSeg, null, 38);
  const drumMesh = markNamedPart(makeMesh('barrel_drum_body', drumGeo, matBody));
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const chimeProfile = [
    [0, 0.002 * S],
    [L.rBody * 0.94, 0.002 * S],
    [L.rRim + 0.007 * S, 0.010 * S],
    [L.rRim + 0.009 * S, L.chimeH * 0.78],
    [L.rBody * 0.995, L.chimeH * 1.02],
    [0, L.chimeH * 1.02]
  ];
  const bottomChimeGeo = makeLatheProfile(chimeProfile, drumSeg, null, 32);
  const bottomChime = markNamedPart(makeMesh('barrel_bottom_chime', bottomChimeGeo, matIron));
  animGroup.add(bottomChime);
  bottomChimeGeo.dispose();

  const topLockGeo = new THREE.TorusGeometry(L.rRim + 0.006 * S, 0.016 * S, 10, drumSeg);
  topLockGeo.rotateX(Math.PI / 2);
  const topLockRing = markNamedPart(makeMesh('barrel_top_rim_ring', topLockGeo, matIron));
  topLockRing.position.set(0, L.topRimY - 0.014 * S, 0);
  animGroup.add(topLockRing);
  topLockGeo.dispose();

  const clampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.088 * S, 0.009 * S, 1, 2.6));
  const clampBody = markNamedPart(makeMesh('barrel_rim_clamp', clampBodyGeo, matIron));
  clampBody.position.set(-(L.rRim + 0.018 * S), L.topRimY - 0.014 * S, 0);
  animGroup.add(clampBody);
  clampBodyGeo.dispose();

  const clampBoltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.116 * S, 6);
  clampBoltGeo.rotateX(Math.PI / 2);
  const clampBolt = makeMesh('barrel_rim_clamp_bolt', clampBoltGeo, matBrass);
  clampBolt.position.set(-(L.rRim + 0.032 * S), L.topRimY - 0.014 * S, 0);
  animGroup.add(clampBolt);
  clampBoltGeo.dispose();

  const stripeH = 0.056 * S;
  const stripeGeo = makeLatheProfile([
    [0, -stripeH * 0.5],
    [L.rBelly + 0.004 * S, -stripeH * 0.5],
    [L.rBelly + 0.007 * S, -stripeH * 0.34],
    [L.rBelly + 0.007 * S, stripeH * 0.34],
    [L.rBelly + 0.004 * S, stripeH * 0.5],
    [0, stripeH * 0.5]
  ], drumSeg, null, 28);
  for (const [sIdx, yFrac] of [[1, 0.21], [2, 0.79]]) {
    const stripe = markNamedPart(makeMesh(`barrel_warning_stripe_${sIdx}`, stripeGeo, matStripe));
    stripe.position.set(0, L.H * yFrac, 0);
    animGroup.add(stripe);
  }
  stripeGeo.dispose();

  const hoopH = 0.036 * S;
  const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -hoopH * 0.5],
    [L.rBelly - 0.006 * S, -hoopH * 0.5],
    [L.rHoop, -hoopH * 0.28],
    [L.rHoop + 0.003 * S, 0],
    [L.rHoop, hoopH * 0.28],
    [L.rBelly - 0.006 * S, hoopH * 0.5],
    [0, hoopH * 0.5]
  ], drumSeg, null, 30));

  const ribYFracs = L.ribCount === 2
    ? [0.33, 0.67]
    : L.ribCount === 3
      ? [0.30, 0.50, 0.70]
      : [0.27, 0.42, 0.58, 0.73];
  for (let i = 0; i < ribYFracs.length; i++) {
    const hoop = markNamedPart(makeMesh(`barrel_rolling_hoop_${i + 1}`, hoopGeo, matIron));
    hoop.position.set(0, L.H * ribYFracs[i], 0);
    animGroup.add(hoop);
  }
  hoopGeo.dispose();

  const seamPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.H * 0.76, 0.018 * S, 0.005 * S, 1, 2.6));
  const seamPlate = markNamedPart(makeMesh('barrel_rear_seam_plate', seamPlateGeo, matIron));
  seamPlate.position.set(0, L.H * 0.50, -(L.rBelly + 0.003 * S));
  animGroup.add(seamPlate);
  seamPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (let rIdx = 0; rIdx < 6; rIdx++) {
    const ry = L.H * (0.16 + rIdx * 0.136);
    const rv = makeMesh(`barrel_seam_rivet_${rIdx + 1}`, rivetGeo, matBrass);
    rv.position.set(0, ry, -(L.rBelly + 0.012 * S));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xBase = sx * (L.rInnerDish * 0.86);
    const handlePts = [
      [xBase, L.topDishY - 0.010 * S, -0.068 * S],
      [xBase + sx * 0.012 * S, L.topRimY + 0.036 * S, -0.056 * S],
      [xBase + sx * 0.016 * S, L.topRimY + 0.048 * S, 0],
      [xBase + sx * 0.012 * S, L.topRimY + 0.036 * S, 0.056 * S],
      [xBase, L.topDishY - 0.010 * S, 0.068 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.012 * S, 14, 8);
    const handle = markNamedPart(makeMesh(`barrel_grab_handle_${tag}`, handleGeo, matIron));
    animGroup.add(handle);
    handleGeo.dispose();

    const gripGeo = makeTaperedTube([
      [xBase + sx * 0.015 * S, L.topRimY + 0.046 * S, -0.036 * S],
      [xBase + sx * 0.016 * S, L.topRimY + 0.048 * S, 0],
      [xBase + sx * 0.015 * S, L.topRimY + 0.046 * S, 0.036 * S]
    ], 0.016 * S, 8, 8);
    const grip = makeMesh(`barrel_handle_grip_${tag}`, gripGeo, matRubber);
    animGroup.add(grip);
    gripGeo.dispose();
  }

  const bungLGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rBungL, -0.012 * S],
    [L.rBungL, 0.014 * S],
    [L.rBungL * 0.84, 0.020 * S],
    [L.rBungL * 0.72, 0.020 * S],
    [L.rBungL * 0.72, 0.008 * S],
    [0, 0.008 * S]
  ], 16, null, 28);
  const bungL = markNamedPart(makeMesh('barrel_bung_large', bungLGeo, matBrass));
  bungL.position.set(0.088 * S, L.topDishY, -0.072 * S);
  animGroup.add(bungL);
  bungLGeo.dispose();

  const bungBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBungL * 1.15, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.5));
  const bungBar = makeMesh('barrel_bung_large_bar', bungBarGeo, matBrass);
  bungBar.position.set(0.088 * S, L.topDishY + 0.013 * S, -0.072 * S);
  bungBar.rotation.y = 0.45;
  animGroup.add(bungBar);
  bungBarGeo.dispose();

  const hexPts = [];
  for (let hi = 0; hi < 6; hi++) {
    const a = (hi / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * L.rBungS, Math.sin(a) * L.rBungS]);
  }
  const bungSGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.026 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const bungS = markNamedPart(makeMesh('barrel_bung_small', bungSGeo, matBrass));
  bungS.position.set(-0.095 * S, L.topDishY + 0.008 * S, 0.068 * S);
  animGroup.add(bungS);
  bungSGeo.dispose();

  if (L.hasDetonatorRig) {
    const manW = 0.145 * S;
    const manH = 0.072 * S;
    const manD = 0.118 * S;
    const manX = 0.022 * S;
    const manZ = 0.048 * S;
    const manY = L.topDishY + manH * 0.5 - 0.008 * S;
    const manGeo = bakeConvexEdgeHighlight(makeRoundedBox(manW, manH, manD, 0.012 * S, 2, 2.55));
    const manifold = markNamedPart(makeMesh('detonator_manifold', manGeo, matIron));
    manifold.position.set(manX, manY, manZ);
    animGroup.add(manifold);
    manGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.016 * S, 6);
    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`manifold_bolt_${bx > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
        bolt.position.set(manX + bx * (manW * 0.38), L.topDishY + manH - 0.004 * S, manZ + bz * (manD * 0.36));
        animGroup.add(bolt);
      }
    }
    boltGeo.dispose();

    const gaugeX = manX + 0.018 * S;
    const gaugeY = L.topDishY + manH + 0.042 * S;
    const gaugeZ = manZ + 0.018 * S;
    const gaugeStem = makeStrutBetween('pressure_gauge_stem', [gaugeX, L.topDishY + manH - 0.012 * S, gaugeZ], [gaugeX, gaugeY, gaugeZ], 0.012 * S, matBrass, { parent: animGroup });
    markNamedPart(gaugeStem);

    const gaugeCaseGeo = makeLatheProfile([
      [0, -0.022 * S],
      [L.rGauge, -0.022 * S],
      [L.rGauge * 1.04, 0.014 * S],
      [L.rGauge * 0.90, 0.020 * S],
      [L.rGauge * 0.86, 0.016 * S],
      [0, 0.016 * S]
    ], 20, null, 28);
    gaugeCaseGeo.rotateX(Math.PI / 2);
    const gaugeCase = markNamedPart(makeMesh('pressure_gauge_body', gaugeCaseGeo, matBrass));
    gaugeCase.position.set(gaugeX, gaugeY, gaugeZ);
    gaugeCase.rotation.x = -0.32;
    animGroup.add(gaugeCase);
    gaugeCaseGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_pressure_dial_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.44;
      ctx2d.fillStyle = '#F6F4EC';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.strokeStyle = '#242933';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.82, Math.PI * 0.78, Math.PI * 1.82);
      ctx2d.stroke();

      ctx2d.strokeStyle = '#D93838';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.82, Math.PI * 1.82, Math.PI * 2.22);
      ctx2d.stroke();

      ctx2d.strokeStyle = '#D93838';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + rad * 0.62, cy - rad * 0.28);
      ctx2d.stroke();

      ctx2d.fillStyle = '#242933';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.fillStyle = '#242933';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PSI', cx, cy + rad * 0.52, w * 0.55);
    }, { size: 256, clipCircle: true, roughness: 0.25, metalness: 0.05 });

    mountSurfaceDecal('pressure_gauge_dial', gaugeCase, matDialDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: gaugeCase
    });

    const lensGeo = new THREE.SphereGeometry(L.rGauge * 0.86, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.36);
    lensGeo.rotateX(Math.PI / 2);
    const gaugeLens = makeMesh('pressure_gauge_lens', lensGeo, matGlass, false);
    gaugeLens.position.set(0, 0, 0.012 * S);
    gaugeCase.add(gaugeLens);
    lensGeo.dispose();

    const valveX = -0.105 * S;
    const valveZ = -0.025 * S;
    const valveTopY = L.topRimY + 0.058 * S;
    const valveStem = makeStrutBetween('valve_stem', [valveX, L.topDishY - 0.012 * S, valveZ], [valveX, valveTopY, valveZ], 0.014 * S, matIron, { parent: animGroup });
    markNamedPart(valveStem);

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.012 * S, 10, 20);
    wheelRimGeo.rotateX(Math.PI / 2);
    const wheelRim = markNamedPart(makeMesh('valve_wheel_rim', wheelRimGeo, matBrass));
    wheelRim.position.set(valveX, valveTopY, valveZ);
    animGroup.add(wheelRim);
    wheelRimGeo.dispose();

    for (let sp = 0; sp < 3; sp++) {
      const ang = (sp / 3) * Math.PI * 2;
      makeStrutBetween(`valve_spoke_${sp + 1}`, [valveX, valveTopY, valveZ], [
        valveX + Math.cos(ang) * L.rWheel,
        valveTopY,
        valveZ + Math.sin(ang) * L.rWheel
      ], 0.008 * S, matBrass, { embed: 0.006 * S, parent: animGroup });
    }

    const hosePts = [
      [0.088 * S, L.topDishY + 0.006 * S, -0.072 * S],
      [0.095 * S, L.topRimY + 0.028 * S, -0.048 * S],
      [0.078 * S, L.topRimY + 0.032 * S, 0.005 * S],
      [manX + manW * 0.32, L.topDishY + manH * 0.65, manZ - manD * 0.25]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.013 * S, 14, 8);
    const hoseMesh = markNamedPart(makeMesh('manifold_fuel_hose', hoseGeo, matRubber));
    animGroup.add(hoseMesh);
    hoseGeo.dispose();

    const beaconX = manX - 0.036 * S;
    const beaconZ = manZ - 0.014 * S;
    const beaconBaseY = L.topDishY + manH - 0.008 * S;
    const beaconCollarGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.18, 0],
      [L.rBeacon * 1.12, 0.022 * S],
      [0, 0.022 * S]
    ], 14, null, 28);
    const beaconCollar = markNamedPart(makeMesh('beacon_housing', beaconCollarGeo, matIron));
    beaconCollar.position.set(beaconX, beaconBaseY, beaconZ);
    animGroup.add(beaconCollar);
    beaconCollarGeo.dispose();

    const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon * 0.92, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62);
    const beaconCore = markNamedPart(makeMesh('beacon_core', beaconDomeGeo, matBeacon, false));
    beaconCore.position.set(beaconX, beaconBaseY + 0.018 * S, beaconZ);
    animGroup.add(beaconCore);
    beaconDomeGeo.dispose();
  }

  const matHazardDecal = makeCanvasDecal('mat_barrel_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = pal.labelFg;
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillRect(0, h - 42, w, 42);

    ctx2d.strokeStyle = pal.labelFg;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = pal.labelBg;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DANGER', w * 0.5, 33, w - 32);

    const cx = w * 0.5;
    const cy = h * 0.50;
    const dSize = 54;
    ctx2d.fillStyle = '#D93838';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - dSize);
    ctx2d.lineTo(cx + dSize, cy);
    ctx2d.lineTo(cx, cy + dSize);
    ctx2d.lineTo(cx - dSize, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = pal.labelFg;
    ctx2d.lineWidth = 6;
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 30);
    ctx2d.quadraticCurveTo(cx + 22, cy - 4, cx + 12, cy + 20);
    ctx2d.quadraticCurveTo(cx, cy + 28, cx - 12, cy + 20);
    ctx2d.quadraticCurveTo(cx - 22, cy - 4, cx, cy - 30);
    ctx2d.fill();

    ctx2d.fillStyle = pal.labelBg;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('EXPLOSIVE', w * 0.5, h - 14, w - 32);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('barrel_front_hazard_decal', drumMesh, matHazardDecal, [0.26 * S, 0.26 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_barrel_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelFg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelBg;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(pal.code, w * 0.5, 56, w - 32);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('VOLATILE 208L', w * 0.5, 98, w - 32);
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.06 });

  mountSurfaceDecal('barrel_rear_stencil_decal', drumMesh, matRearDecal, [0.22 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  addSocket('top_stack', animGroup, [0, L.topRimY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_emitter', animGroup, [0, L.topRimY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_explosive_barrel',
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