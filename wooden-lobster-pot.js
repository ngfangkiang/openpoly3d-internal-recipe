// Asset: wooden_lobster_pot | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy artisan half-round slatted wooden lobster pot with hinged access lid, twine entry funnels, ballast, optional catch, and buoy rigging.

export const meta = {
  id: 'wooden_lobster_pot',
  name: 'Wooden Lobster Pot',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'fishing_trap', 'customizable_colorway'],
  sceneTags: ['fishing', 'coastal', 'harbor', 'lobster_pot', 'wooden', 'trap', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside trap parlor floor for catch, bait, or pickup items',
    slot_1: 'Secondary interior bait hook slot beneath the center wooden bow',
    top_stack: 'Top crown of the hinged slatted lid for stacking small harbor props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_cedar',
      options: ['weathered_cedar', 'tarred_pine', 'coastal_teal']
    },
    potLength: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.20,
      step: 0.06
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasBuoyAndRope: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCatchInside: {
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
      label: 'Weathered Cedar Creel',
      values: { colorway: 'weathered_cedar', potLength: 0.96, scale: 1.0, hasBuoyAndRope: true, hasCatchInside: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Trap',
      values: { colorway: 'tarred_pine', potLength: 0.78, scale: 0.8, hasBuoyAndRope: false, hasCatchInside: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Coastal Catch',
      values: { colorway: 'coastal_teal', potLength: 1.20, scale: 1.25, hasBuoyAndRope: true, hasCatchInside: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Harbor Beacon Pot',
      values: { colorway: 'tarred_pine', potLength: 1.02, scale: 1.0, hasBuoyAndRope: true, hasCatchInside: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Long Bait-Ready Creel',
      values: { colorway: 'coastal_teal', potLength: 1.14, scale: 1.0, hasBuoyAndRope: true, hasCatchInside: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'harbor_wooden_dock_bollard',
    'fisherman_tackle_box',
    'coiled_anchor_rope_bucket',
    'brass_harbor_storm_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_cedar', 'tarred_pine', 'coastal_teal'], 'weathered_cedar');
  const potLength = clamp(options.potLength, 0.78, 1.20, 0.96);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const hasBuoyAndRope = options.hasBuoyAndRope !== undefined ? Boolean(options.hasBuoyAndRope) : true;
  const hasCatchInside = options.hasCatchInside !== undefined ? Boolean(options.hasCatchInside) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, potLength, scale: scaleVal, hasBuoyAndRope, hasCatchInside, openAmount, nightMode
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
    weathered_cedar: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      twine: '#C9B38C',
      stone: '#7A828E',
      metal: '#D4A24C',
      buoyMain: '#C93B4B',
      buoyStripe: '#FFF6E5',
      lobster: '#D9432E',
      glow: '#FF9E2C'
    },
    tarred_pine: {
      wood: '#6A533E',
      darkWood: '#463527',
      twine: '#B49E78',
      stone: '#626A74',
      metal: '#B89352',
      buoyMain: '#E2A634',
      buoyStripe: '#2E333B',
      lobster: '#C83A28',
      glow: '#00E5FF'
    },
    coastal_teal: {
      wood: '#7E8E84',
      darkWood: '#4E5E58',
      twine: '#D8C7A4',
      stone: '#848C94',
      metal: '#D4A24C',
      buoyMain: '#2F6FD6',
      buoyStripe: '#FFF6E5',
      lobster: '#E25432',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_cedar;

  const S = scaleVal;
  const bodyW = potLength * S;
  const halfW = bodyW * 0.5;
  const bodyD = 0.56 * S;
  const halfD = bodyD * 0.5;
  const skidH = 0.036 * S;
  const floorThick = 0.022 * S;
  const floorTopY = skidH + floorThick;
  const wallStraightH = 0.11 * S;
  const archBaseY = floorTopY + wallStraightH;
  const rArch = halfD - 0.014 * S;
  const crownY = archBaseY + rArch;
  const bowThick = 0.024 * S;
  const slatThick = 0.018 * S;
  const slatW = 0.044 * S;
  const hingeAngleRad = 0.52;
  const lidHingeY = archBaseY + Math.sin(hingeAngleRad) * (rArch + bowThick * 0.45);
  const lidHingeZ = -Math.cos(hingeAngleRad) * (rArch + bowThick * 0.45);
  const rCoil = 0.145 * S;
  const coilX = halfW + rCoil + 0.045 * S;
  const coilZ = 0.05 * S;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, bodyW, halfW, bodyD, halfD, skidH, floorThick, floorTopY,
    wallStraightH, archBaseY, rArch, crownY, bowThick, slatThick, slatW,
    hingeAngleRad, lidHingeY, lidHingeZ, rCoil, coilX, coilZ, smoothK,
    hasBuoyAndRope, hasCatchInside
  });

  const matWood = makeMat('mat_pot_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_pot_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matTwine = makeMat('mat_pot_twine', 'cloth_accent', {
    color: pal.twine, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matStone = makeMat('mat_pot_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
  });
  const matMetal = makeMat('mat_pot_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matBuoy = makeMat('mat_pot_buoy', 'primary_surface', {
    color: pal.buoyMain, roughness: 0.44, metalness: 0.04, weathering: 'subtle'
  });
  const matBuoyStripe = makeMat('mat_pot_buoy_stripe', 'secondary_trim', {
    color: pal.buoyStripe, roughness: 0.48, metalness: 0.03
  });
  const matCatch = makeMat('mat_pot_catch', 'organic_skin', {
    color: pal.lobster, roughness: 0.34, metalness: 0.06
  });
  const matEye = makeMat('mat_pot_eye', 'glass_clear', {
    color: '#1A1E24', roughness: 0.10, metalness: 0.14
  });
  const matGlow = makeMat('mat_pot_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.12,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.40
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_cedar;
    if (matByName.mat_pot_wood) matByName.mat_pot_wood.color.set(p.wood);
    if (matByName.mat_pot_dark_wood) matByName.mat_pot_dark_wood.color.set(p.darkWood);
    if (matByName.mat_pot_twine) matByName.mat_pot_twine.color.set(p.twine);
    if (matByName.mat_pot_stone) matByName.mat_pot_stone.color.set(p.stone);
    if (matByName.mat_pot_metal) matByName.mat_pot_metal.color.set(p.metal);
    if (matByName.mat_pot_buoy) matByName.mat_pot_buoy.color.set(p.buoyMain);
    if (matByName.mat_pot_buoy_stripe) matByName.mat_pot_buoy_stripe.color.set(p.buoyStripe);
    if (matByName.mat_pot_catch) matByName.mat_pot_catch.color.set(p.lobster);
    if (matByName.mat_pot_glow) {
      matByName.mat_pot_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_pot_glow, p.glow, 0.22);
      setNightEmissive(matByName.mat_pot_glow, p.glow, 1.40);
    }
  });

  const potBodyGroup = makeGroup('lobster_pot_frame');
  animGroup.add(potBodyGroup);

  // 1. Bottom timber runner skids & slatted floor
  const skidGeo = makeRoundedBox(L.bodyW + 0.03 * S, L.skidH, 0.056 * S, 0.009 * S, 1, L.smoothK);
  for (const [idx, sz] of [[-1, -L.halfD + 0.055 * S], [1, L.halfD - 0.055 * S]]) {
    const skid = markNamedPart(makeMesh(`pot_skid_${idx < 0 ? 'b' : 'f'}`, skidGeo, matDarkWood));
    skid.position.set(0, L.skidH * 0.5, sz);
    potBodyGroup.add(skid);
  }
  skidGeo.dispose();

  const floorPlankCount = 5;
  const floorPlankW = (L.bodyD - 0.08 * S) / floorPlankCount;
  const floorPlankGeo = makeRoundedBox(L.bodyW, L.floorThick, floorPlankW * 0.78, 0.005 * S, 1, L.smoothK);
  for (let i = 0; i < floorPlankCount; i++) {
    const frac = floorPlankCount > 1 ? (i / (floorPlankCount - 1) - 0.5) : 0;
    const pz = frac * (L.bodyD - 0.11 * S);
    const plank = makeMesh(`pot_floor_plank_${i + 1}`, floorPlankGeo, matWood);
    plank.position.set(0, L.skidH + L.floorThick * 0.5, pz);
    plank.rotation.y = (rand() - 0.5) * 0.015;
    potBodyGroup.add(plank);
  }
  floorPlankGeo.dispose();

  // 2. Three curved half-round wooden bows
  const bowPts = [];
  const bowSegs = 14;
  bowPts.push([0, L.floorTopY - 0.008 * S, -L.rArch]);
  bowPts.push([0, L.archBaseY, -L.rArch]);
  for (let i = 1; i < bowSegs; i++) {
    const theta = (i / bowSegs) * Math.PI;
    bowPts.push([0, L.archBaseY + Math.sin(theta) * L.rArch, -Math.cos(theta) * L.rArch]);
  }
  bowPts.push([0, L.archBaseY, L.rArch]);
  bowPts.push([0, L.floorTopY - 0.008 * S, L.rArch]);

  const bowGeo = makeTaperedTube(bowPts, L.bowThick * 0.58, lodSeg(18, 12), lodSeg(8, 6), {
    profile: 'rect',
    aspect: 1.35,
    normalHint: [1, 0, 0]
  });
  const bowXs = [-L.halfW + 0.042 * S, 0, L.halfW - 0.042 * S];
  for (let bi = 0; bi < bowXs.length; bi++) {
    const bow = markNamedPart(makeMesh(`pot_bow_${bi + 1}`, bowGeo, matDarkWood));
    bow.position.set(bowXs[bi], 0, 0);
    potBodyGroup.add(bow);
  }
  bowGeo.dispose();

  // 3. Fixed horizontal wooden slats (front lower wall + back wall + lower back arch; top-front open for lid)
  const slatGeo = makeRoundedBox(L.bodyW + 0.016 * S, L.slatW, L.slatThick, 0.005 * S, 1, L.smoothK);
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 6, 5);
  let frontHeroSlat = null;

  const fixedSlatSpecs = [
    { name: 'pot_slat_front_1', y: L.floorTopY + 0.042 * S, z: L.rArch + L.bowThick * 0.55, rx: 0 },
    { name: 'pot_slat_front_2', y: L.floorTopY + 0.102 * S, z: L.rArch + L.bowThick * 0.55, rx: 0 },
    { name: 'pot_slat_front_3', y: L.archBaseY + Math.sin(0.28) * (L.rArch + L.bowThick * 0.55), z: Math.cos(0.28) * (L.rArch + L.bowThick * 0.55), rx: -0.28 },
    { name: 'pot_slat_back_1', y: L.floorTopY + 0.042 * S, z: -(L.rArch + L.bowThick * 0.55), rx: 0 },
    { name: 'pot_slat_back_2', y: L.floorTopY + 0.102 * S, z: -(L.rArch + L.bowThick * 0.55), rx: 0 },
    { name: 'pot_slat_back_3', y: L.archBaseY + Math.sin(0.28) * (L.rArch + L.bowThick * 0.55), z: -Math.cos(0.28) * (L.rArch + L.bowThick * 0.55), rx: 0.28 }
  ];

  for (const sp of fixedSlatSpecs) {
    const slat = makeMesh(sp.name, slatGeo, matWood);
    slat.position.set(0, sp.y, sp.z);
    slat.rotation.set(sp.rx, 0, (rand() - 0.5) * 0.014);
    potBodyGroup.add(slat);
    if (sp.name === 'pot_slat_front_2') frontHeroSlat = slat;

    const nz = sp.z > 0 ? 1 : -1;
    for (let bi = 0; bi < bowXs.length; bi++) {
      const nail = makeMesh(`${sp.name}_nail_${bi + 1}`, rivetGeo, matMetal, false);
      nail.position.set(bowXs[bi], sp.y, sp.z + nz * (L.slatThick * 0.48));
      potBodyGroup.add(nail);
    }
  }
  slatGeo.dispose();

  // Harbor permit tag decal on front lower broadside slat
  if (frontHeroSlat) {
    const matTagDecal = makeCanvasDecal('mat_pot_permit_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2818';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PORT #42 · CREEL', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 64, roughness: 0.55, metalness: 0.12 });

    mountSurfaceDecal('pot_permit_tag', frontHeroSlat, matTagDecal, [0.18 * S, 0.036 * S], {
      face: '+z',
      offsetUV: [-L.halfW * 0.45, 0],
      surfaceOffset: 0.0045 * S,
      parent: potBodyGroup
    });
  }

  // 4. End-frame twine entry funnels & parlor divider
  const rFunnelOuter = L.rArch * 0.56;
  const rFunnelInner = 0.068 * S;
  const funnelDepth = 0.18 * S;
  const funnelGeo = makeLatheProfile([
    [rFunnelOuter, 0],
    [rFunnelOuter * 0.78, funnelDepth * 0.35],
    [rFunnelInner * 1.18, funnelDepth * 0.75],
    [rFunnelInner, funnelDepth],
    [rFunnelInner * 0.88, funnelDepth],
    [rFunnelOuter * 0.88, 0]
  ], lodSeg(14, 10));
  const ringGeo = new THREE.TorusGeometry(rFunnelInner, 0.0085 * S, 6, lodSeg(12, 8));
  const endBarGeo = makeRoundedBox(0.024 * S, 0.024 * S, L.bodyD - 0.06 * S, 0.005 * S, 1, L.smoothK);

  for (const sx of [-1, 1]) {
    const endX = sx * (L.halfW - 0.042 * S);
    const bar = makeMesh(`pot_end_bar_${sx < 0 ? 'l' : 'r'}`, endBarGeo, matDarkWood);
    bar.position.set(endX, L.archBaseY - 0.01 * S, 0);
    potBodyGroup.add(bar);

    const funnel = markNamedPart(makeMesh(`pot_entry_funnel_${sx < 0 ? 'l' : 'r'}`, funnelGeo, matTwine));
    funnel.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    funnel.position.set(endX, L.archBaseY + 0.04 * S, 0);
    potBodyGroup.add(funnel);

    const entryRing = makeMesh(`pot_funnel_ring_${sx < 0 ? 'l' : 'r'}`, ringGeo, matMetal);
    entryRing.rotation.y = Math.PI * 0.5;
    entryRing.position.set(endX - sx * funnelDepth, L.archBaseY + 0.04 * S, 0);
    potBodyGroup.add(entryRing);

    for (const [gi, gy, gz] of [[1, 0.08, 0.14], [2, 0.08, -0.14], [3, -0.06, 0.14], [4, -0.06, -0.14]]) {
      makeStrutBetween(
        `pot_guyline_${sx < 0 ? 'l' : 'r'}_${gi}`,
        [endX - sx * funnelDepth, L.archBaseY + 0.04 * S + (gy > 0 ? rFunnelInner * 0.7 : -rFunnelInner * 0.7), gz > 0 ? rFunnelInner * 0.6 : -rFunnelInner * 0.6],
        [endX, L.archBaseY + gy * S, gz * S],
        0.0045 * S,
        matTwine,
        { embed: 0.006 * S, radialSeg: 5, shadow: false, parent: potBodyGroup }
      );
    }
  }
  funnelGeo.dispose();
  ringGeo.dispose();
  endBarGeo.dispose();

  // 5. Interior ballast bricks & hanging bait pouch
  const brickGeo = makeRoundedBox(0.15 * S, 0.048 * S, 0.082 * S, 0.007 * S, 1, 2.5);
  for (const [bi, bx, bz] of [[1, -0.22 * S, -0.13 * S], [2, 0.21 * S, -0.13 * S]]) {
    const brick = markNamedPart(makeMesh(`pot_ballast_brick_${bi}`, brickGeo, matStone));
    brick.position.set(bx, L.floorTopY + 0.022 * S, bz);
    brick.rotation.y = (bi === 1 ? 0.08 : -0.06);
    potBodyGroup.add(brick);
  }
  brickGeo.dispose();

  const baitBagGeo = makeSmoothBlob(0.058 * S, {
    wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.8, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.85, seed: 19
  });
  const baitBagY = L.crownY - 0.145 * S;
  const baitBag = markNamedPart(makeMesh('pot_bait_bag', baitBagGeo, matTwine));
  baitBag.position.set(-0.04 * S, baitBagY, -0.04 * S);
  potBodyGroup.add(baitBag);
  baitBagGeo.dispose();

  makeStrutBetween(
    'pot_bait_line',
    [-0.04 * S, baitBagY + 0.055 * S, -0.04 * S],
    [-0.04 * S, L.crownY - 0.012 * S, -0.04 * S],
    0.005 * S,
    matTwine,
    { embed: 0.01 * S, radialSeg: 5, shadow: false, parent: potBodyGroup }
  );

  // 6. Optional stylized lobster catch inside the parlor
  if (L.hasCatchInside) {
    const catchGroup = makeGroup('pot_lobster_catch');
    catchGroup.position.set(0.04 * S, L.floorTopY + 0.042 * S, 0.055 * S);
    catchGroup.rotation.y = -0.32;
    potBodyGroup.add(catchGroup);

    const carapaceGeo = makeSmoothBlob(0.068 * S, {
      wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 1.45, scaleY: 0.62, scaleZ: 0.82, seed: 31
    });
    const carapace = markNamedPart(makeMesh('lobster_carapace', carapaceGeo, matCatch));
    catchGroup.add(carapace);
    carapaceGeo.dispose();

    const tailSegGeo = makeRoundedBox(0.046 * S, 0.036 * S, 0.064 * S, 0.012 * S, 1, 2.2);
    for (let ti = 0; ti < 3; ti++) {
      const seg = makeMesh(`lobster_tail_${ti + 1}`, tailSegGeo, matCatch);
      const shrink = 1 - ti * 0.14;
      seg.scale.set(shrink, shrink, shrink);
      seg.position.set(-0.085 * S - ti * 0.034 * S, -0.006 * S * ti, 0);
      seg.rotation.z = 0.18 * (ti + 1);
      catchGroup.add(seg);
    }
    tailSegGeo.dispose();

    const tailFanGeo = makeRoundedBox(0.052 * S, 0.012 * S, 0.088 * S, 0.005 * S, 1, 2.1);
    const tailFan = makeMesh('lobster_tail_fan', tailFanGeo, matCatch);
    tailFan.position.set(-0.195 * S, -0.022 * S, 0);
    tailFan.rotation.z = 0.35;
    catchGroup.add(tailFan);
    tailFanGeo.dispose();

    const clawGeo = makeSmoothBlob(0.038 * S, {
      wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.5, scaleX: 1.55, scaleY: 0.58, scaleZ: 0.86, seed: 42
    });
    const eyeGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sz of [-1, 1]) {
      const claw = makeMesh(`lobster_claw_${sz < 0 ? 'l' : 'r'}`, clawGeo, matCatch);
      claw.position.set(0.115 * S, -0.006 * S, sz * 0.056 * S);
      claw.rotation.y = -sz * 0.35;
      catchGroup.add(claw);

      makeStrutBetween(
        `lobster_arm_${sz < 0 ? 'l' : 'r'}`,
        [0.055 * S, -0.006 * S, sz * 0.035 * S],
        [0.095 * S, -0.006 * S, sz * 0.052 * S],
        0.012 * S,
        matCatch,
        { embed: 0.008 * S, radialSeg: 6, parent: catchGroup }
      );

      const eye = makeMesh(`lobster_eye_${sz < 0 ? 'l' : 'r'}`, eyeGeo, matEye, false);
      eye.position.set(0.088 * S, 0.022 * S, sz * 0.024 * S);
      catchGroup.add(eye);

      const antPts = [
        [0.082 * S, 0.014 * S, sz * 0.018 * S],
        [0.145 * S, 0.035 * S, sz * 0.052 * S],
        [0.195 * S, 0.022 * S, sz * 0.095 * S]
      ];
      const antGeo = makeTaperedTube(antPts, [0.0055 * S, 0.0035 * S, 0.002 * S], 8, 5);
      const ant = makeMesh(`lobster_antenna_${sz < 0 ? 'l' : 'r'}`, antGeo, matCatch, false);
      catchGroup.add(ant);
      antGeo.dispose();
    }
    clawGeo.dispose();
    eyeGeo.dispose();
  }

  // 7. Articulated hinged slatted top access lid (Zeroed Rest Pose + lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidW = L.bodyW - 0.13 * S;
  const rLidArc = L.rArch + L.bowThick * 0.55;
  const lidArchAngles = [0.68, 1.12, 1.57, 2.02, 2.46];
  const lidSlatGeo = makeRoundedBox(lidW, L.slatW * 0.92, L.slatThick, 0.005 * S, 1, L.smoothK);

  for (let i = 0; i < lidArchAngles.length; i++) {
    const ang = lidArchAngles[i];
    const wy = L.archBaseY + Math.sin(ang) * rLidArc;
    const wz = -Math.cos(ang) * rLidArc;
    const lSlat = markNamedPart(makeMesh(`lid_slat_${i + 1}`, lidSlatGeo, matWood));
    lSlat.position.set(0, wy - L.lidHingeY, wz - L.lidHingeZ);
    lSlat.rotation.x = ang - Math.PI * 0.5;
    lidOffset.add(lSlat);
  }
  lidSlatGeo.dispose();

  // Twin curved lid batten ribs tying the lid slats together
  const battenPts = [];
  for (let i = 0; i <= 8; i++) {
    const ang = L.hingeAngleRad + (i / 8) * (2.62 - L.hingeAngleRad);
    const wy = L.archBaseY + Math.sin(ang) * (rLidArc + 0.008 * S);
    const wz = -Math.cos(ang) * (rLidArc + 0.008 * S);
    battenPts.push([0, wy - L.lidHingeY, wz - L.lidHingeZ]);
  }
  const battenGeo = makeTaperedTube(battenPts, 0.013 * S, lodSeg(12, 8), 6, {
    profile: 'rect',
    aspect: 1.4,
    normalHint: [1, 0, 0]
  });
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.064 * S, 0.004 * S, 1, 2.6));
  const knuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.044 * S, 8);
  knuckleGeo.rotateZ(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const bx = sx * (lidW * 0.36);
    const batten = makeMesh(`lid_batten_${sx < 0 ? 'l' : 'r'}`, battenGeo, matDarkWood);
    batten.position.set(bx, 0, 0);
    lidOffset.add(batten);

    const strap = makeMesh(`lid_hinge_strap_${sx < 0 ? 'l' : 'r'}`, hingeStrapGeo, matMetal);
    strap.position.set(bx, 0.012 * S, 0.022 * S);
    strap.rotation.x = -0.35;
    lidOffset.add(strap);

    const knuckle = makeMesh(`lid_hinge_knuckle_${sx < 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.position.set(bx, 0, 0);
    lidOffset.add(knuckle);
  }
  battenGeo.dispose();
  hingeStrapGeo.dispose();
  knuckleGeo.dispose();

  // Front brass latch clasp + glowing sea-glass marker bead (interactive affordance)
  const latchAng = 2.62;
  const latchY = L.archBaseY + Math.sin(latchAng) * (rLidArc + 0.014 * S) - L.lidHingeY;
  const latchZ = -Math.cos(latchAng) * (rLidArc + 0.014 * S) - L.lidHingeZ;
  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.072 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const latchPlate = markNamedPart(makeMesh('lid_latch_clasp', latchPlateGeo, matMetal));
  latchPlate.position.set(0, latchY, latchZ);
  latchPlate.rotation.x = 0.52;
  lidOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const latchBeadGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);
  const latchBead = markNamedPart(makeMesh('lid_latch_beacon', latchBeadGeo, matGlow, false));
  latchBead.position.set(0, latchY + 0.004 * S, latchZ + 0.014 * S);
  lidOffset.add(latchBead);
  latchBeadGeo.dispose();

  rivetGeo.dispose();

  // 8. Optional exterior hemp rope bridle, coiled hauling line, and painted spindle buoy
  let buoyCluster = null;
  if (L.hasBuoyAndRope) {
    buoyCluster = makeGroup('buoy_and_rope_rig');
    animGroup.add(buoyCluster);

    const coilTurns = 3;
    const coilPts = [];
    const coilSamples = 36;
    const rRope = 0.016 * S;
    for (let i = 0; i <= coilSamples; i++) {
      const t = i / coilSamples;
      const ang = t * Math.PI * 2 * coilTurns;
      const rad = L.rCoil * (0.64 + 0.32 * Math.sin(t * Math.PI));
      const y = rRope + Math.floor(t * coilTurns) * rRope * 1.45 + (t * coilTurns - Math.floor(t * coilTurns)) * rRope * 0.4;
      coilPts.push([L.coilX + Math.cos(ang) * rad, y, L.coilZ + Math.sin(ang) * rad]);
    }
    const coilGeo = makeTaperedTube(coilPts, rRope, lodSeg(36, 24), lodSeg(7, 5));
    const coilMesh = markNamedPart(makeMesh('rope_haul_coil', coilGeo, matTwine));
    buoyCluster.add(coilMesh);
    coilGeo.dispose();

    // Bridle lines from right-hand bow to coil
    const bridlePtsA = [
      [L.halfW - 0.042 * S, L.archBaseY + 0.02 * S, L.rArch * 0.85],
      [L.halfW + 0.03 * S, L.archBaseY * 0.62, L.rArch * 0.42],
      [L.coilX - L.rCoil * 0.55, rRope * 2.2, L.coilZ + 0.04 * S]
    ];
    const bridlePtsB = [
      [L.halfW - 0.042 * S, L.archBaseY + 0.02 * S, -L.rArch * 0.85],
      [L.halfW + 0.03 * S, L.archBaseY * 0.62, -L.rArch * 0.35],
      [L.coilX - L.rCoil * 0.55, rRope * 2.2, L.coilZ - 0.02 * S]
    ];
    const bridleGeoA = makeTaperedTube(bridlePtsA, 0.011 * S, 10, 6);
    const bridleGeoB = makeTaperedTube(bridlePtsB, 0.011 * S, 10, 6);
    buoyCluster.add(makeMesh('rope_bridle_front', bridleGeoA, matTwine));
    buoyCluster.add(makeMesh('rope_bridle_rear', bridleGeoB, matTwine));
    bridleGeoA.dispose();
    bridleGeoB.dispose();

    const thimbleRing = makeMesh('rope_bridle_thimble', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12), matMetal);
    thimbleRing.position.set(L.coilX - L.rCoil * 0.55, rRope * 2.4, L.coilZ + 0.01 * S);
    thimbleRing.rotation.x = Math.PI * 0.45;
    buoyCluster.add(thimbleRing);

    // Classic painted wooden spindle lobster buoy resting on top of coil (strictly above y = 0)
    const buoyGroup = makeGroup('lobster_buoy_assembly');
    const buoyTilt = 0.24;
    buoyGroup.position.set(L.coilX + 0.01 * S, rRope * 4.4, L.coilZ - 0.01 * S);
    buoyGroup.rotation.set(0.14, 0.42, -buoyTilt);
    buoyCluster.add(buoyGroup);

    const buoyMainGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0.006 * S],
      [0.018 * S, 0.065 * S],
      [0.056 * S, 0.115 * S],
      [0.064 * S, 0.165 * S],
      [0.052 * S, 0.215 * S],
      [0.022 * S, 0.255 * S],
      [0, 0.268 * S]
    ], lodSeg(14, 10));
    const buoyMain = markNamedPart(makeMesh('lobster_buoy_body', buoyMainGeo, matBuoy));
    buoyGroup.add(buoyMain);
    buoyMainGeo.dispose();

    const stripeGeo = makeLatheProfile([
      [0.062 * S, 0.142 * S],
      [0.067 * S, 0.148 * S],
      [0.067 * S, 0.184 * S],
      [0.058 * S, 0.192 * S]
    ], lodSeg(14, 10));
    const buoyStripe = makeMesh('lobster_buoy_stripe', stripeGeo, matBuoyStripe);
    buoyGroup.add(buoyStripe);
    stripeGeo.dispose();

    const beaconBandGeo = new THREE.TorusGeometry(0.044 * S, 0.0085 * S, 8, lodSeg(14, 10));
    beaconBandGeo.rotateX(Math.PI * 0.5);
    const beaconBand = markNamedPart(makeMesh('lobster_buoy_beacon', beaconBandGeo, matGlow, false));
    beaconBand.position.set(0, 0.218 * S, 0);
    buoyGroup.add(beaconBand);
    beaconBandGeo.dispose();

    const eyeBolt = makeMesh('lobster_buoy_eyebolt', new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 10), matMetal);
    eyeBolt.position.set(0, 0.275 * S, 0);
    buoyGroup.add(eyeBolt);
  }

  // 9. Standard sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0.04 * S, L.floorTopY + 0.02 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-0.04 * S, L.crownY - 0.05 * S, -0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.crownY + 0.022 * S - L.lidHingeY, -L.lidHingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(potBodyGroup, {
    name: 'col_lobster_pot_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (buoyCluster) {
    addAutoCollider(buoyCluster, {
      name: 'col_buoy_rigging',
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