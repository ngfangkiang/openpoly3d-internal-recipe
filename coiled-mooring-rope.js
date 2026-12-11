// Asset: coiled_mooring_rope | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Coiled harbor hawser with whipping collars, spliced eye loop, timber dock plinth, forged cleat & marker beacon.

export const meta = {
  id: 'coiled_mooring_rope',
  name: 'Coiled Mooring Rope',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'harbor_dock_prop', 'tactile_rope_coil', 'customizable_colorway'],
  sceneTags: ['fishing', 'harbor', 'dock', 'rope', 'mooring', 'nautical', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center crown of the coiled mooring rope for resting small harbor gear or buckets',
    tie_off_point: 'Leading spliced eye loop and shackle anchor for attaching mooring lines or buoys'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hemp_manila',
      options: ['hemp_manila', 'navy_poly', 'weathered_tar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilLayers: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    hasDockBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasShackleAndBeacon: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Manila Pier Coil',
      values: { colorway: 'hemp_manila', accentColor: '', coilLayers: 3, hasDockBase: true, hasShackleAndBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tarred Hawser',
      values: { colorway: 'weathered_tar', accentColor: '', coilLayers: 2, hasDockBase: false, hasShackleAndBeacon: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Harbor Stack',
      values: { colorway: 'navy_poly', accentColor: '', coilLayers: 5, hasDockBase: true, hasShackleAndBeacon: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Pier Beacon Coil',
      values: { colorway: 'navy_poly', accentColor: '#FF9E2C', coilLayers: 4, hasDockBase: true, hasShackleAndBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Deckside Shackle Coil',
      values: { colorway: 'hemp_manila', accentColor: '#00E5FF', coilLayers: 3, hasDockBase: false, hasShackleAndBeacon: true, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wooden_dock_bollard',
    'harbor_buoy_float',
    'cozy_tackle_box',
    'weathered_fishing_net'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hemp_manila', 'navy_poly', 'weathered_tar'], 'hemp_manila');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilLayers = clampInt(options.coilLayers, 2, 5, 3);
  const hasDockBase = options.hasDockBase !== undefined ? Boolean(options.hasDockBase) : true;
  const hasShackleAndBeacon = options.hasShackleAndBeacon !== undefined ? Boolean(options.hasShackleAndBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilLayers, hasDockBase, hasShackleAndBeacon, nightMode, scale: scaleVal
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
    hemp_manila:   { rope: '#C9A46A', whipping: '#5A3A22', wood: '#8E623C', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
    navy_poly:     { rope: '#2F6FD6', whipping: '#E8DFC8', wood: '#7C583A', iron: '#343B44', brass: '#D9AA4E', glow: '#00E5FF' },
    weathered_tar: { rope: '#7E6B52', whipping: '#3A2A1E', wood: '#6A4E38', iron: '#2E333B', brass: '#C29244', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hemp_manila;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rRope = 0.036 * S;
  const turnsPerLayer = 2.15;
  const rInner = 0.135 * S;
  const pitchR = rRope * 1.92;
  const rOuter = rInner + turnsPerLayer * pitchR + rRope;
  const tierStepY = rRope * 1.62;
  const bearerH = hasDockBase ? 0.036 * S : 0;
  const plankH = hasDockBase ? 0.042 * S : 0;
  const dockTopY = bearerH + plankH;
  const dockW = 0.96 * S;
  const dockD = 0.88 * S;
  const coilCx = hasDockBase ? -0.06 * S : 0;
  const coilCz = hasDockBase ? -0.05 * S : 0;
  const coilBaseY = hasDockBase ? dockTopY - 0.006 * S : 0;
  const coilTopY = coilBaseY + rRope + (coilLayers - 1) * tierStepY + rRope;
  const cleatX = 0.34 * S;
  const cleatZ = 0.24 * S;
  const beaconX = hasDockBase ? 0.34 * S : rOuter + 0.095 * S;
  const beaconZ = hasDockBase ? -0.24 * S : -0.12 * S;
  const rBeacon = 0.064 * S;

  const L = strictLayout({
    S, rRope, turnsPerLayer, rInner, pitchR, rOuter, tierStepY,
    bearerH, plankH, dockTopY, dockW, dockD,
    coilCx, coilCz, coilBaseY, coilTopY,
    cleatX, cleatZ, beaconX, beaconZ, rBeacon,
    coilLayers, hasDockBase, hasShackleAndBeacon
  });

  const matRope = makeMat('mat_rope_main', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 0.85,
    weathering: roleProfile.weatheringPreset
  });
  const matWhipping = makeMat('mat_rope_whipping', 'secondary_trim', {
    color: pal.whipping,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.55
  });
  const matWood = makeMat('mat_dock_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hemp_manila;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rope_main) matByName.mat_rope_main.color.set(p.rope);
    if (matByName.mat_rope_whipping) matByName.mat_rope_whipping.color.set(p.whipping);
    if (matByName.mat_dock_wood) matByName.mat_dock_wood.color.set(p.wood);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_core, gHex, 0.16);
      setNightEmissive(matByName.mat_beacon_core, gHex, 1.45);
    }
  });

  // 1. Optional weathered timber dock plinth + forged iron horn cleat
  if (L.hasDockBase) {
    const bearerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.bearerH, L.dockD - 0.08 * S, 0.008 * S, 1, 2.4));
    for (const [bIdx, bx] of [[-1, -L.dockW * 0.34], [1, L.dockW * 0.34]]) {
      const bearer = makeMesh(`dock_bearer_${bIdx > 0 ? 'l' : 'r'}`, bearerGeo, matWood);
      bearer.position.set(bx, L.bearerH * 0.5, 0);
      animGroup.add(bearer);
    }
    bearerGeo.dispose();

    const plankCount = 3;
    const plankGap = 0.012 * S;
    const plankDepth = (L.dockD - plankGap * (plankCount - 1)) / plankCount;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dockW, L.plankH, plankDepth, 0.010 * S, 2, 2.35));
    const boltGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    let frontPlankMesh = null;

    for (let pi = 0; pi < plankCount; pi++) {
      const pz = -L.dockD * 0.5 + plankDepth * 0.5 + pi * (plankDepth + plankGap);
      const plank = markNamedPart(makeMesh(`dock_plank_${pi + 1}`, plankGeo, matWood));
      plank.position.set(0, L.bearerH + L.plankH * 0.5, pz);
      plank.rotation.y = (rand() - 0.5) * 0.014;
      animGroup.add(plank);
      if (pi === plankCount - 1) frontPlankMesh = plank;

      for (const sx of [-1, 1]) {
        const bolt = makeMesh(`dock_bolt_${pi + 1}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matIron);
        bolt.position.set(sx * (L.dockW * 0.5 - 0.065 * S), L.dockTopY - 0.002 * S, pz);
        bolt.scale.set(1, 0.52, 1);
        animGroup.add(bolt);
      }
    }
    plankGeo.dispose();
    boltGeo.dispose();

    if (frontPlankMesh) {
      const matStencil = makeCanvasDecal('mat_berth_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(244, 232, 206, 0.82)';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = 'rgba(244, 232, 206, 0.88)';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BERTH 04', w * 0.5, h * 0.52, w - 36);
      }, { width: 256, height: 96, roughness: 0.78, metalness: 0.02 });
      mountSurfaceDecal('dock_berth_stencil', frontPlankMesh, matStencil, [0.24 * S, 0.085 * S], {
        face: '+y',
        offsetUV: [-0.30 * S, 0.02 * S],
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });
    }

    // Forged cast-iron horn cleat on front-right dock corner
    const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.020 * S, 0.068 * S, 0.007 * S, 1, 2.6));
    const cleatBase = markNamedPart(makeMesh('dock_cleat_base', cleatBaseGeo, matIron));
    cleatBase.position.set(L.cleatX, L.dockTopY + 0.008 * S, L.cleatZ);
    cleatBase.rotation.y = -0.35;
    animGroup.add(cleatBase);
    cleatBaseGeo.dispose();

    const cosC = Math.cos(-0.35);
    const sinC = Math.sin(-0.35);
    for (const [sIdx, sOff] of [[1, -0.028 * S], [2, 0.028 * S]]) {
      const pA = [L.cleatX + sOff * cosC, L.dockTopY + 0.012 * S, L.cleatZ - sOff * sinC];
      const pB = [L.cleatX + sOff * 1.15 * cosC, L.dockTopY + 0.072 * S, L.cleatZ - sOff * 1.15 * sinC];
      const leg = makeStrutBetween(`dock_cleat_leg_${sIdx}`, pA, pB, [0.016 * S, 0.014 * S], matIron, {
        embed: 0.008 * S, radialSeg: 8, parent: animGroup
      });
      if (leg) leg.castShadow = true;
    }

    const hornPts = [];
    const hornRadii = [];
    for (let hi = 0; hi <= 10; hi++) {
      const u = (hi / 10) * 2 - 1;
      const hx = u * 0.105 * S;
      const hy = 0.076 * S + Math.abs(u) * 0.016 * S - u * u * 0.006 * S;
      const wx = L.cleatX + hx * cosC;
      const wz = L.cleatZ - hx * sinC;
      hornPts.push([wx, L.dockTopY + hy, wz]);
      hornRadii.push((0.020 - Math.abs(u) * 0.008) * S);
    }
    const cleatHornGeo = makeTaperedTube(hornPts, hornRadii, 20, 8, { profile: 'round', capEnds: true });
    const cleatHorn = markNamedPart(makeMesh('dock_cleat_horns', cleatHornGeo, matIron));
    animGroup.add(cleatHorn);
    cleatHornGeo.dispose();

    const cleatBoltGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const [bi, bxOff] of [[1, -0.042 * S], [2, 0.042 * S]]) {
      const cb = makeMesh(`dock_cleat_bolt_${bi}`, cleatBoltGeo, matBrass);
      cb.position.set(L.cleatX + bxOff * cosC, L.dockTopY + 0.019 * S, L.cleatZ - bxOff * sinC);
      cb.scale.set(1, 0.6, 1);
      animGroup.add(cb);
    }
    cleatBoltGeo.dispose();
  }

  // 2. Primary Mass: Multi-tier helical coiled mooring hawser
  for (let tier = 0; tier < L.coilLayers; tier++) {
    const pts = [];
    const radii = [];
    const segCount = 44;
    const tierY = L.coilBaseY + L.rRope + tier * L.tierStepY;
    const inwardShrink = tier * (0.010 * S);
    const startAng = tier * 1.15;
    const dir = tier % 2 === 0 ? 1 : -1;

    for (let i = 0; i <= segCount; i++) {
      const t = i / segCount;
      const ang = startAng + dir * t * L.turnsPerLayer * Math.PI * 2;
      const rSpan = (L.rInner + t * L.turnsPerLayer * L.pitchR) - inwardShrink;
      const wobbleR = Math.sin(t * Math.PI * 6 + tier * 2.1) * 0.004 * S;
      const wobbleY = Math.cos(t * Math.PI * 4 + tier) * 0.003 * S;
      const rr = Math.max(L.rInner * 0.72, rSpan + wobbleR);
      pts.push([
        L.coilCx + Math.cos(ang) * rr,
        tierY + wobbleY,
        L.coilCz + Math.sin(ang) * rr
      ]);
      radii.push(L.rRope * (0.96 + 0.06 * Math.sin(t * Math.PI * 14)));
    }
    const tierGeo = makeTaperedTube(pts, radii, 52, 10, {
      profile: 'round',
      capEnds: true,
      normalHint: [0, 1, 0]
    });
    const tierMesh = markNamedPart(makeMesh(`rope_coil_tier_${tier + 1}`, tierGeo, matRope));
    animGroup.add(tierMesh);
    tierGeo.dispose();
  }

  // Inner starter coil + center knotted monkey's fist for top-down focal richness
  const starterPts = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const ang = t * Math.PI * 1.75 + 0.5;
    const rr = L.rInner * (0.72 + 0.16 * t);
    starterPts.push([
      L.coilCx + Math.cos(ang) * rr,
      L.coilBaseY + L.rRope * 0.96 + t * 0.018 * S,
      L.coilCz + Math.sin(ang) * rr
    ]);
  }
  const starterGeo = makeTaperedTube(starterPts, L.rRope * 0.86, 26, 8, { profile: 'round', capEnds: true });
  const starterMesh = makeMesh('rope_inner_starter', starterGeo, matRope);
  animGroup.add(starterMesh);
  starterGeo.dispose();

  const fistY = L.coilBaseY + L.rRope * 1.35;
  const fistGeo = new THREE.SphereGeometry(L.rRope * 1.32, 12, 10);
  const fistMesh = markNamedPart(makeMesh('rope_center_monkey_fist', fistGeo, matRope));
  fistMesh.position.set(L.coilCx, fistY, L.coilCz);
  fistMesh.scale.set(1.06, 0.88, 1.04);
  animGroup.add(fistMesh);
  fistGeo.dispose();

  const fistBandGeo = new THREE.TorusGeometry(L.rRope * 1.24, L.rRope * 0.24, 8, 16);
  for (const [fi, rot] of [[1, [Math.PI * 0.5, 0.25, 0]], [2, [0.18, Math.PI * 0.5, 0]]]) {
    const fb = makeMesh(`rope_center_fist_band_${fi}`, fistBandGeo, matWhipping);
    fb.position.set(L.coilCx, fistY, L.coilCz);
    fb.rotation.set(rot[0], rot[1], rot[2]);
    animGroup.add(fb);
  }
  fistBandGeo.dispose();

  // 3. Asymmetric Leading Tail, Spliced Eye Loop & Whipping Collars (+Z front-center)
  const tailStartY = L.coilBaseY + L.rRope + (L.coilLayers - 1) * L.tierStepY;
  const deckRestY = L.coilBaseY + L.rRope * 0.95;
  const tailPts = [
    [L.coilCx + 0.06 * S, tailStartY, L.coilCz + L.rOuter * 0.72],
    [L.coilCx + 0.14 * S, tailStartY * 0.65 + deckRestY * 0.35, L.coilCz + L.rOuter * 0.96],
    [L.coilCx + 0.08 * S, deckRestY + 0.012 * S, L.coilCz + L.rOuter + 0.06 * S],
    [L.coilCx + 0.02 * S, deckRestY, L.coilCz + L.rOuter + 0.125 * S]
  ];
  const tailGeo = makeTaperedTube(tailPts, L.rRope * 0.96, 22, 10, { profile: 'round', capEnds: true });
  const tailMesh = markNamedPart(makeMesh('rope_leading_tail', tailGeo, matRope));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const eyeOriginX = L.coilCx + 0.02 * S;
  const eyeOriginZ = L.coilCz + L.rOuter + 0.125 * S;
  const eyePts = [];
  for (let i = 0; i <= 22; i++) {
    const t = i / 22;
    const ang = t * Math.PI * 2;
    const ex = eyeOriginX + Math.sin(ang) * 0.068 * S;
    const ez = eyeOriginZ + (1 - Math.cos(ang)) * 0.082 * S;
    const ey = deckRestY + Math.sin(t * Math.PI) * 0.006 * S;
    eyePts.push([ex, ey, ez]);
  }
  const eyeGeo = makeTaperedTube(eyePts, L.rRope * 0.84, 28, 10, { profile: 'round', closed: true });
  const eyeMesh = markNamedPart(makeMesh('rope_eye_splice_loop', eyeGeo, matRope));
  animGroup.add(eyeMesh);
  eyeGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.036 * S],
    [L.rRope * 1.18, -0.036 * S],
    [L.rRope * 1.28, -0.022 * S],
    [L.rRope * 1.22, 0],
    [L.rRope * 1.28, 0.022 * S],
    [L.rRope * 1.18, 0.036 * S],
    [0, 0.036 * S]
  ], 14);
  const collarMesh = markNamedPart(makeMesh('rope_eye_whipping_collar', collarGeo, matWhipping));
  collarMesh.position.set(eyeOriginX, deckRestY, eyeOriginZ + 0.008 * S);
  collarMesh.rotation.x = Math.PI * 0.5;
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const whipRingGeo = new THREE.TorusGeometry(L.rRope * 1.26, 0.006 * S, 8, 14);
  for (const [wi, wzOff] of [[1, -0.018 * S], [2, 0.018 * S]]) {
    const wr = makeMesh(`rope_eye_whipping_ring_${wi}`, whipRingGeo, matBrass);
    wr.position.set(eyeOriginX, deckRestY, eyeOriginZ + 0.008 * S + wzOff);
    animGroup.add(wr);
  }
  whipRingGeo.dispose();

  // Rear-left tucked bitter end with tarred whipping cap (back_34 detail)
  const bitterPts = [
    [L.coilCx - L.rOuter * 0.62, tailStartY - 0.01 * S, L.coilCz - L.rOuter * 0.62],
    [L.coilCx - L.rOuter * 0.88, tailStartY * 0.55 + deckRestY * 0.45, L.coilCz - L.rOuter * 0.72],
    [L.coilCx - L.rOuter * 0.98, deckRestY + 0.008 * S, L.coilCz - L.rOuter * 0.48]
  ];
  const bitterGeo = makeTaperedTube(bitterPts, L.rRope * 0.90, 16, 8, { profile: 'round', capEnds: true });
  const bitterMesh = makeMesh('rope_bitter_end_tail', bitterGeo, matRope);
  animGroup.add(bitterMesh);
  bitterGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rRope * 1.08, -0.028 * S],
    [L.rRope * 1.12, 0.018 * S],
    [L.rRope * 0.72, 0.032 * S],
    [0, 0.034 * S]
  ], 12);
  const capMesh = makeMesh('rope_bitter_whipping_cap', capGeo, matWhipping);
  capMesh.position.set(L.coilCx - L.rOuter * 0.98, deckRestY + 0.008 * S, L.coilCz - L.rOuter * 0.48);
  capMesh.rotation.set(Math.PI * 0.5, 0, -0.35);
  animGroup.add(capMesh);
  capGeo.dispose();

  // 4. Three Radial Lashing Straps & Knots binding the stacked coil tiers
  const strapH = (L.coilLayers - 1) * L.tierStepY + L.rRope * 2.15;
  const strapMidY = L.coilBaseY + strapH * 0.5;
  const strapR = (L.rInner + L.rOuter) * 0.5;
  const strapHalfW = (L.rOuter - L.rInner) * 0.5 + 0.012 * S;
  const strapAngles = [0.68, 2.75, 4.82];
  const knotGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);

  for (let si = 0; si < strapAngles.length; si++) {
    const ang = strapAngles[si];
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const sPts = [];
    for (let k = 0; k <= 16; k++) {
      const th = (k / 16) * Math.PI * 2;
      const radLocal = strapR + Math.cos(th) * strapHalfW;
      const yLocal = strapMidY + Math.sin(th) * (strapH * 0.5 + 0.008 * S);
      sPts.push([L.coilCx + ca * radLocal, Math.max(L.coilBaseY + 0.004 * S, yLocal), L.coilCz + sa * radLocal]);
    }
    const strapGeo = makeTaperedTube(sPts, 0.012 * S, 24, 6, { profile: 'strap', aspect: 0.45, closed: true });
    const strapMesh = makeMesh(`rope_lashing_strap_${si + 1}`, strapGeo, matWhipping);
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const knot = makeMesh(`rope_lashing_knot_${si + 1}`, knotGeo, matWhipping);
    knot.position.set(L.coilCx + ca * (L.rOuter + 0.014 * S), strapMidY, L.coilCz + sa * (L.rOuter + 0.014 * S));
    knot.scale.set(1.15, 0.85, 1.15);
    animGroup.add(knot);
  }
  knotGeo.dispose();

  // Brass Harbor Inventory Tag clipped to the left coil rim
  const tagAng = Math.PI * 0.92;
  const tagX = L.coilCx + Math.cos(tagAng) * (L.rOuter + 0.022 * S);
  const tagZ = L.coilCz + Math.sin(tagAng) * (L.rOuter + 0.022 * S);
  const tagRing = makeMesh('rope_tag_ring', new THREE.TorusGeometry(0.016 * S, 0.004 * S, 6, 12), matBrass);
  tagRing.position.set(tagX, strapMidY + 0.015 * S, tagZ);
  tagRing.rotation.y = tagAng;
  animGroup.add(tagRing);

  const tagPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.008 * S, 0.004 * S, 1, 2.5));
  const tagPlate = markNamedPart(makeMesh('rope_brass_id_tag', tagPlateGeo, matBrass));
  tagPlate.position.set(tagX - 0.008 * S, strapMidY - 0.022 * S, tagZ + 0.004 * S);
  tagPlate.rotation.set(0.12, -0.45, 0.08);
  animGroup.add(tagPlate);
  tagPlateGeo.dispose();

  // 5. Optional Forged Bow Shackle + Mini Brass Harbor Marker Beacon
  const shackleAnchorZ = eyeOriginZ + 0.164 * S;
  if (L.hasShackleAndBeacon) {
    // Heart thimble inside spliced eye + iron bow shackle + brass screw pin
    const bowPts = [];
    for (let bi = 0; bi <= 16; bi++) {
      const th = -Math.PI * 0.65 + (bi / 16) * Math.PI * 1.30;
      bowPts.push([
        eyeOriginX + Math.sin(th) * 0.046 * S,
        deckRestY,
        shackleAnchorZ + 0.036 * S + Math.cos(th) * 0.052 * S
      ]);
    }
    const bowGeo = makeTaperedTube(bowPts, 0.013 * S, 20, 8, { profile: 'round', capEnds: true });
    const bowMesh = markNamedPart(makeMesh('shackle_iron_bow', bowGeo, matIron));
    animGroup.add(bowMesh);
    bowGeo.dispose();

    const pinGeo = makeLatheProfile([
      [0, -0.058 * S],
      [0.012 * S, -0.058 * S],
      [0.012 * S, 0.042 * S],
      [0.020 * S, 0.046 * S],
      [0.020 * S, 0.062 * S],
      [0, 0.062 * S]
    ], 12);
    const pinMesh = markNamedPart(makeMesh('shackle_brass_pin', pinGeo, matBrass));
    pinMesh.position.set(eyeOriginX, deckRestY, shackleAnchorZ - 0.006 * S);
    pinMesh.rotation.z = -Math.PI * 0.5;
    animGroup.add(pinMesh);
    pinGeo.dispose();

    // Compact brass & glass harbor marker beacon seated on dock/floor + tethered to coil
    const bY = L.hasDockBase ? L.dockTopY - 0.004 * S : 0;
    const baseCapGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon, 0],
      [L.rBeacon * 0.96, 0.032 * S],
      [L.rBeacon * 0.80, 0.044 * S],
      [0, 0.044 * S]
    ], 16);
    const baseCap = markNamedPart(makeMesh('harbor_beacon_base', baseCapGeo, matBrass));
    baseCap.position.set(L.beaconX, bY, L.beaconZ);
    animGroup.add(baseCap);
    baseCapGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.44, 1)));
    const coreMesh = markNamedPart(makeMesh('harbor_beacon_core', coreGeo, matGlow, false));
    coreMesh.position.set(L.beaconX, bY + 0.095 * S, L.beaconZ);
    coreMesh.scale.set(0.88, 1.32, 0.88);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0.040 * S],
      [L.rBeacon * 0.76, 0.040 * S],
      [L.rBeacon * 0.78, 0.132 * S],
      [L.rBeacon * 0.56, 0.156 * S],
      [0, 0.160 * S]
    ], 16);
    const domeMesh = markNamedPart(makeMesh('harbor_beacon_glass', domeGeo, matGlass, false));
    domeMesh.position.set(L.beaconX, bY, L.beaconZ);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const topCapGeo = makeLatheProfile([
      [0, 0.148 * S],
      [L.rBeacon * 0.86, 0.148 * S],
      [L.rBeacon * 0.68, 0.178 * S],
      [L.rBeacon * 0.28, 0.192 * S],
      [0, 0.194 * S]
    ], 16);
    const topCap = markNamedPart(makeMesh('harbor_beacon_cap', topCapGeo, matBrass));
    topCap.position.set(L.beaconX, bY, L.beaconZ);
    animGroup.add(topCap);
    topCapGeo.dispose();

    for (let ci = 0; ci < 3; ci++) {
      const cAng = ci * (Math.PI * 2 / 3) + 0.4;
      const gx = L.beaconX + Math.cos(cAng) * L.rBeacon * 0.82;
      const gz = L.beaconZ + Math.sin(cAng) * L.rBeacon * 0.82;
      makeStrutBetween(`harbor_beacon_guard_${ci + 1}`, [gx, bY + 0.036 * S, gz], [gx, bY + 0.154 * S, gz], 0.0065 * S, matIron, {
        embed: 0.006 * S, radialSeg: 6, parent: animGroup
      });
    }

    const bailRing = makeMesh('harbor_beacon_bail', new THREE.TorusGeometry(0.022 * S, 0.005 * S, 6, 12), matBrass);
    bailRing.position.set(L.beaconX, bY + 0.208 * S, L.beaconZ);
    bailRing.rotation.y = 0.6;
    animGroup.add(bailRing);

    // Tether lanyard bridging beacon bail cleanly into the outer rope coil
    const tetherPts = [
      [L.beaconX, bY + 0.208 * S, L.beaconZ],
      [(L.beaconX + L.coilCx + L.rOuter * 0.72) * 0.5, bY + 0.135 * S, (L.beaconZ + L.coilCz - L.rOuter * 0.25) * 0.5],
      [L.coilCx + L.rOuter * 0.78, L.coilBaseY + L.rRope * 1.4, L.coilCz - L.rOuter * 0.24]
    ];
    const tetherGeo = makeTaperedTube(tetherPts, 0.008 * S, 16, 6, { profile: 'round', capEnds: true });
    const tetherMesh = makeMesh('harbor_beacon_tether', tetherGeo, matWhipping);
    animGroup.add(tetherMesh);
    tetherGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.coilCx, L.coilTopY, L.coilCz], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tie_off_point', animGroup, [eyeOriginX, deckRestY, shackleAnchorZ + (L.hasShackleAndBeacon ? 0.088 * S : 0)], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_mooring_rope_body',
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