// Asset: giant_beverage_can | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'giant_beverage_can',
  name: 'Giant Beverage Can',
  pack: 'casual_minigame_pack',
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
  affordances: ['placeable_floor', 'openable_tab', 'minigame_obstacle', 'customizable_colorway'],
  sceneTags: ['beverage', 'soda', 'can', 'giant', 'minigame', 'prop', 'stylized'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top pull-tab deck anchor for stacking small props, pickups, or minigame toppers',
    interior_socket: 'Inside the drink spout opening for fizz VFX, straws, or bonus pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_cola',
      options: ['crimson_cola', 'citrus_spark', 'cyber_berry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 1.8,
      max: 3.0,
      step: 0.1
    },
    hasCondensationAndStraw: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Cola Giant',
      values: { colorway: 'crimson_cola', accentColor: '', canHeight: 2.4, hasCondensationAndStraw: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Mini Citrus',
      values: { colorway: 'citrus_spark', accentColor: '', canHeight: 1.8, hasCondensationAndStraw: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Mega Fizz Monument',
      values: { colorway: 'crimson_cola', accentColor: '#FF9E2C', canHeight: 3.0, hasCondensationAndStraw: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Cyber Berry',
      values: { colorway: 'cyber_berry', accentColor: '#00E5FF', canHeight: 2.5, hasCondensationAndStraw: true, openAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stout Citrus Obstacle',
      values: { colorway: 'citrus_spark', accentColor: '#FF3B6B', canHeight: 2.1, hasCondensationAndStraw: false, openAmount: 0.5, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'giant_fastfood_cup',
    'giant_ice_cube_block',
    'oversized_bottle_cap_pad',
    'jumbo_striped_straw_bridge'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeRoundedBox, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_cola', 'citrus_spark', 'cyber_berry'], 'crimson_cola');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canHeight = clamp(options.canHeight, 1.8, 3.0, 2.4);
  const hasCondensationAndStraw = options.hasCondensationAndStraw !== undefined ? Boolean(options.hasCondensationAndStraw) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, canHeight, hasCondensationAndStraw, openAmount, nightMode, scale: scaleVal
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
    crimson_cola: {
      body: '#C93B4B', trim: '#FFF6E5', aluminum: '#C2CDD8',
      spout: '#242933', straw: '#FFF6E5', strawStripe: '#C93B4B',
      foam: '#FFF3DC', accent: '#FF9E2C', title: 'FIZZ POP', sub: 'CLASSIC COLA'
    },
    citrus_spark: {
      body: '#3B8C5A', trim: '#F4D35E', aluminum: '#C4CFD9',
      spout: '#222A27', straw: '#FFF6E5', strawStripe: '#3B8C5A',
      foam: '#F6FBE8', accent: '#FF9E2C', title: 'ZEST MAX', sub: 'CITRUS SPARK'
    },
    cyber_berry: {
      body: '#2F5FD6', trim: '#E0F2FE', aluminum: '#B8C4D0',
      spout: '#1B2030', straw: '#EEF5FB', strawStripe: '#FF3B6B',
      foam: '#E6FAFF', accent: '#00E5FF', title: 'NEON BERRY', sub: 'HYPER FIZZ'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_cola;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalH = canHeight * S;
  const rBody = Math.min(0.64 * S, totalH * 0.265);
  const rFoot = rBody * 0.80;
  const rNeck = rBody * 0.85;
  const rDeck = rNeck * 0.90;
  const bottomTaperH = totalH * 0.085;
  const shoulderStartY = totalH * 0.84;
  const topRimY = totalH * 0.945;
  const deckY = totalH - 0.068 * S;
  const spoutZ = -rDeck * 0.36;
  const spoutLen = rDeck * 0.44;
  const spoutW = rDeck * 0.36;
  const tabLen = rDeck * 0.64;
  const tabW = rDeck * 0.34;
  const rRivet = 0.044 * S;
  const rStraw = 0.056 * S;

  const L = strictLayout({
    S, totalH, rBody, rFoot, rNeck, rDeck,
    bottomTaperH, shoulderStartY, topRimY, deckY,
    spoutZ, spoutLen, spoutW, tabLen, tabW, rRivet, rStraw
  });

  const matBody = makeMat('mat_can_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.14,
    hdrMetalness: 0.30,
    clearcoat: 0.32,
    clearcoatRoughness: 0.24,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_can_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.36,
    metalness: 0.22,
    hdrMetalness: 0.42
  });
  const matAluminum = makeMat('mat_can_aluminum', 'metal_hardware', {
    color: pal.aluminum,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSpout = makeMat('mat_can_spout_dark', 'stone_mineral', {
    color: pal.spout,
    roughness: 0.88,
    metalness: 0.02
  });
  const matStraw = makeMat('mat_can_straw', 'cloth_accent', {
    color: pal.straw,
    roughness: 0.64,
    metalness: 0.02
  });
  const matStrawStripe = makeMat('mat_can_straw_stripe', 'cloth_accent', {
    color: pal.strawStripe,
    roughness: 0.56,
    metalness: 0.04
  });
  const matFoam = makeMat('mat_can_foam', 'organic_skin', {
    color: pal.foam,
    roughness: 0.48,
    metalness: 0.02
  });
  const matDroplet = makeMat('mat_can_droplet', 'glass_clear', {
    color: '#DDF6FF',
    roughness: 0.09,
    metalness: 0.10,
    transparent: true,
    opacity: 0.76,
    depthWrite: false
  });
  const matAccentGlow = makeMat('mat_can_accent_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_cola;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_can_body) matByName.mat_can_body.color.set(p.body);
    if (matByName.mat_can_trim) matByName.mat_can_trim.color.set(p.trim);
    if (matByName.mat_can_aluminum) matByName.mat_can_aluminum.color.set(p.aluminum);
    if (matByName.mat_can_spout_dark) matByName.mat_can_spout_dark.color.set(p.spout);
    if (matByName.mat_can_straw) matByName.mat_can_straw.color.set(p.straw);
    if (matByName.mat_can_straw_stripe) matByName.mat_can_straw_stripe.color.set(p.strawStripe);
    if (matByName.mat_can_foam) matByName.mat_can_foam.color.set(p.foam);
    if (matByName.mat_can_accent_glow) {
      matByName.mat_can_accent_glow.color.set(gHex);
      setDayEmissive(matByName.mat_can_accent_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_can_accent_glow, gHex, 1.35);
    }
  });

  const radSeg = lodSeg(32, 18);

  const bottomGeo = makeLatheProfile([
    [0, 0.036 * S],
    [L.rFoot * 0.68, 0.030 * S],
    [L.rFoot * 0.88, 0.004 * S],
    [L.rFoot, 0],
    [L.rFoot * 1.03, 0.022 * S],
    [L.rBody * 0.94, L.bottomTaperH * 0.72],
    [L.rBody * 0.985, L.bottomTaperH + 0.015 * S],
    [0, L.bottomTaperH + 0.015 * S]
  ], radSeg, null, 38);
  const bottomMesh = markNamedPart(makeMesh('can_bottom_chime', bottomGeo, matAluminum));
  animGroup.add(bottomMesh);
  bottomGeo.dispose();

  const bodyMidY = L.bottomTaperH + (L.shoulderStartY - L.bottomTaperH) * 0.5;
  const bodyGeo = makeLatheProfile([
    [0, L.bottomTaperH],
    [L.rBody * 0.975, L.bottomTaperH],
    [L.rBody, L.bottomTaperH + 0.065 * S],
    [L.rBody * 1.012, bodyMidY],
    [L.rBody, L.shoulderStartY],
    [L.rBody * 0.96, L.shoulderStartY + (L.topRimY - L.shoulderStartY) * 0.45],
    [L.rNeck * 1.015, L.topRimY],
    [0, L.topRimY]
  ], radSeg, null, 42);
  const bodyMesh = markNamedPart(makeMesh('can_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const topRimGeo = makeLatheProfile([
    [0, L.topRimY - 0.025 * S],
    [L.rNeck * 0.985, L.topRimY - 0.025 * S],
    [L.rNeck * 1.045, L.topRimY + 0.024 * S],
    [L.rNeck * 1.045, L.totalH - 0.018 * S],
    [L.rNeck * 1.005, L.totalH],
    [L.rNeck * 0.955, L.totalH],
    [L.rDeck, L.deckY + 0.006 * S],
    [L.rDeck * 0.94, L.deckY],
    [0, L.deckY]
  ], radSeg, null, 35);
  const topRimMesh = markNamedPart(makeMesh('can_top_rim', topRimGeo, matAluminum));
  animGroup.add(topRimMesh);
  topRimGeo.dispose();

  const lidRingOuterGeo = new THREE.TorusGeometry(L.rDeck * 0.86, 0.014 * S, 8, radSeg);
  const lidRingOuter = makeMesh('can_lid_ring_outer', lidRingOuterGeo, matAluminum);
  lidRingOuter.rotation.x = Math.PI / 2;
  lidRingOuter.position.set(0, L.deckY + 0.008 * S, 0);
  animGroup.add(lidRingOuter);
  lidRingOuterGeo.dispose();

  const lidRingInnerGeo = new THREE.TorusGeometry(L.rDeck * 0.68, 0.009 * S, 8, radSeg);
  const lidRingInner = makeMesh('can_lid_ring_inner', lidRingInnerGeo, matAluminum);
  lidRingInner.rotation.x = Math.PI / 2;
  lidRingInner.position.set(0, L.deckY + 0.007 * S, 0);
  animGroup.add(lidRingInner);
  lidRingInnerGeo.dispose();

  const shoulderGlowGeo = new THREE.TorusGeometry(L.rNeck * 1.028, 0.018 * S, 10, radSeg);
  const shoulderGlow = markNamedPart(makeMesh('can_shoulder_glow_ring', shoulderGlowGeo, matAccentGlow, false));
  shoulderGlow.rotation.x = Math.PI / 2;
  shoulderGlow.position.set(0, L.topRimY - 0.012 * S, 0);
  animGroup.add(shoulderGlow);
  shoulderGlowGeo.dispose();

  const baseTrimGeo = new THREE.TorusGeometry(L.rBody * 0.992, 0.016 * S, 8, radSeg);
  const baseTrim = makeMesh('can_base_trim_ring', baseTrimGeo, matTrim);
  baseTrim.rotation.x = Math.PI / 2;
  baseTrim.position.set(0, L.bottomTaperH + 0.055 * S, 0);
  animGroup.add(baseTrim);
  baseTrimGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ribPts = [];
    for (let i = 0; i <= 6; i++) {
      const t = i / 6;
      const y = L.bottomTaperH + 0.16 * S + t * (L.shoulderStartY - L.bottomTaperH - 0.28 * S);
      const ang = sx * (Math.PI * 0.46 + Math.sin(t * Math.PI) * 0.14);
      const rSurf = L.rBody * (1.0 + 0.012 * Math.sin(t * Math.PI)) + 0.004 * S;
      ribPts.push([Math.sin(ang) * rSurf, y, Math.cos(ang) * rSurf]);
    }
    const ribGeo = makeTaperedTube(ribPts, [0.012 * S, 0.022 * S, 0.012 * S], 14, 8, { profile: 'd_trim' });
    const ribMesh = makeMesh(`can_side_rib_${tag}`, ribGeo, matTrim);
    animGroup.add(ribMesh);
    ribGeo.dispose();

    const accentPinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.26 * S, 0.052 * S, 0.010 * S, 1, 2.5));
    const accentPin = makeMesh(`can_side_accent_${tag}`, accentPinGeo, matAccentGlow, false);
    accentPin.position.set(sx * (L.rBody * 1.006), bodyMidY + 0.04 * S, 0.06 * S);
    accentPin.rotation.x = 0.22;
    animGroup.add(accentPin);
    accentPinGeo.dispose();
  }

  const spoutPts = [
    [-L.spoutW * 0.42, -L.spoutLen * 0.48],
    [L.spoutW * 0.42, -L.spoutLen * 0.48],
    [L.spoutW * 0.50, 0.0],
    [L.spoutW * 0.34, L.spoutLen * 0.48],
    [-L.spoutW * 0.34, L.spoutLen * 0.48],
    [-L.spoutW * 0.50, 0.0]
  ];
  const spoutWellGeo = makeBeveledExtrude(spoutPts, 0.024 * S, 0.005 * S, {
    axis: 'y', cornerRadius: 0.036 * S, bevelSegments: 1
  });
  const spoutWell = markNamedPart(makeMesh('can_spout_well', spoutWellGeo, matSpout));
  spoutWell.position.set(0, L.deckY + 0.002 * S, L.spoutZ);
  animGroup.add(spoutWell);
  spoutWellGeo.dispose();

  const spoutRimOuter = spoutPts.map(([px, pz]) => [px * 1.18, pz * 1.16]);
  const spoutRimInner = spoutPts.map(([px, pz]) => [px * 0.94, pz * 0.94]).reverse();
  const spoutRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutRimOuter, 0.022 * S, 0.006 * S, {
    axis: 'y', cornerRadius: 0.042 * S, bevelSegments: 1, holes: [spoutRimInner]
  }));
  const spoutRim = makeMesh('can_spout_rim', spoutRimGeo, matAluminum);
  spoutRim.position.set(0, L.deckY + 0.008 * S, L.spoutZ);
  animGroup.add(spoutRim);
  spoutRimGeo.dispose();

  const flapPivot = markNamedPart(mountPivotAtLocal('flap_pivot', animGroup, [0, L.deckY + 0.014 * S, L.spoutZ + L.spoutLen * 0.40], {
    role: 'spout_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const flapOffset = makeOffsetGroup(flapPivot, 'flap_open_offset', { rot: [-openAmount * 0.85, 0, 0] });
  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spoutW * 0.78, 0.012 * S, L.spoutLen * 0.78, 0.005 * S, 1, 2.4));
  const flapMesh = makeMesh('can_spout_flap', flapGeo, matAluminum);
  flapMesh.position.set(0, -0.002 * S, -L.spoutLen * 0.39);
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deckY + 0.024 * S, -0.02 * S], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const tabOuter = [
    [-L.tabW * 0.44, -L.tabLen * 0.22],
    [L.tabW * 0.44, -L.tabLen * 0.22],
    [L.tabW * 0.54, L.tabLen * 0.32],
    [L.tabW * 0.48, L.tabLen * 0.82],
    [-L.tabW * 0.48, L.tabLen * 0.82],
    [-L.tabW * 0.54, L.tabLen * 0.32]
  ];
  const tabHole = [
    [-L.tabW * 0.28, L.tabLen * 0.28],
    [-L.tabW * 0.26, L.tabLen * 0.64],
    [L.tabW * 0.26, L.tabLen * 0.64],
    [L.tabW * 0.28, L.tabLen * 0.28]
  ];
  const pullTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tabOuter, 0.024 * S, 0.007 * S, {
    axis: 'y', cornerRadius: 0.032 * S, bevelSegments: 2, holes: [tabHole]
  }));
  const pullTabMesh = markNamedPart(makeMesh('can_pull_tab', pullTabGeo, matAluminum));
  pullTabMesh.position.set(0, 0.012 * S, 0);
  lidOffset.add(pullTabMesh);
  pullTabGeo.dispose();

  const tabRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, L.tabLen * 0.62, 0.006 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`can_tab_rib_${sx > 0 ? 'l' : 'r'}`, tabRibGeo, matAluminum);
    rib.position.set(sx * L.tabW * 0.38, 0.026 * S, L.tabLen * 0.32);
    lidOffset.add(rib);
  }
  tabRibGeo.dispose();

  const rivetGeo = makeLatheProfile([
    [0, 0],
    [L.rRivet * 1.15, 0],
    [L.rRivet * 1.05, 0.022 * S],
    [L.rRivet * 0.72, 0.036 * S],
    [0, 0.038 * S]
  ], 14, null, 35);
  const rivetMesh = markNamedPart(makeMesh('can_tab_rivet', rivetGeo, matAluminum));
  rivetMesh.position.set(0, L.deckY + 0.006 * S, -0.02 * S);
  animGroup.add(rivetMesh);
  rivetGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_can_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.trim;
    ctx2d.beginPath();
    ctx2d.moveTo(24, h * 0.24);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.10, w - 24, h * 0.22);
    ctx2d.lineTo(w - 24, h * 0.34);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.22, 24, h * 0.36);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.moveTo(32, h * 0.68);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.58, w - 32, h * 0.70);
    ctx2d.lineTo(w - 32, h * 0.78);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.66, 32, h * 0.76);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 78px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.46, w - 56);

    ctx2d.fillStyle = pal.trim;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText(pal.sub, w * 0.5, h * 0.57, w - 72);

    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.86, 26, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('100%', w * 0.5, h * 0.86, 44);
  }, {
    width: 512, height: 512, roughness: 0.34, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  mountSurfaceDecal('can_front_label_decal', bodyMesh, matFrontDecal, [L.rBody * 1.48, (L.shoulderStartY - L.bottomTaperH) * 0.76], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    conformSegX: 16,
    conformSegY: 8,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_can_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F9FC';
    ctx2d.fillRect(16, 16, w - 32, h - 32);
    ctx2d.strokeStyle = '#1E2430';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    ctx2d.fillStyle = '#1E2430';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FIZZ FACTS', 34, 62, w - 68);
    ctx2d.fillRect(34, 78, w - 68, 8);

    for (let i = 0; i < 5; i++) {
      const y = 108 + i * 26;
      ctx2d.fillRect(34, y, w - 110, 8);
      ctx2d.fillRect(w - 64, y, 30, 8);
    }

    const barStartY = h - 110;
    for (let b = 0; b < 18; b++) {
      const bw = (b % 3 === 0) ? 7 : 4;
      ctx2d.fillRect(38 + b * 10, barStartY, bw, 66);
    }
  }, { width: 256, height: 384, roughness: 0.48, metalness: 0.05 });
  mountSurfaceDecal('can_back_nutrition_decal', bodyMesh, matBackDecal, [L.rBody * 0.72, (L.shoulderStartY - L.bottomTaperH) * 0.56], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    conformSegX: 10,
    conformSegY: 6,
    parent: animGroup
  });

  if (hasCondensationAndStraw) {
    const strawPts = [
      [0.02 * S, L.deckY - 0.14 * S, L.spoutZ],
      [0.05 * S, L.totalH + 0.18 * S, L.spoutZ - 0.02 * S],
      [0.09 * S, L.totalH + 0.44 * S, L.spoutZ - 0.05 * S],
      [0.24 * S, L.totalH + 0.56 * S, L.spoutZ - 0.14 * S],
      [0.42 * S, L.totalH + 0.60 * S, L.spoutZ - 0.24 * S]
    ];
    const strawGeo = makeTaperedTube(strawPts, [L.rStraw * 0.96, L.rStraw, L.rStraw, L.rStraw * 1.02, L.rStraw * 1.02], 22, 12);
    const strawMesh = markNamedPart(makeMesh('can_jumbo_straw', strawGeo, matStraw));
    animGroup.add(strawMesh);
    strawGeo.dispose();

    const bendRingGeo = new THREE.TorusGeometry(L.rStraw * 1.14, 0.012 * S, 8, 14);
    for (let bi = 0; bi < 3; bi++) {
      const bendRing = makeMesh(`can_straw_bend_${bi + 1}`, bendRingGeo, matStrawStripe);
      bendRing.position.set((0.08 + bi * 0.032) * S, L.totalH + (0.40 + bi * 0.048) * S, L.spoutZ - (0.04 + bi * 0.022) * S);
      bendRing.rotation.set(Math.PI * 0.44 - bi * 0.14, 0.15, -0.25 - bi * 0.24);
      animGroup.add(bendRing);
    }
    bendRingGeo.dispose();

    const stripeBandGeo = new THREE.TorusGeometry(L.rStraw * 1.04, 0.010 * S, 6, 12);
    for (let si = 0; si < 3; si++) {
      const band = makeMesh(`can_straw_stripe_${si + 1}`, stripeBandGeo, matStrawStripe);
      band.position.set((0.035 + si * 0.014) * S, L.totalH + (0.06 + si * 0.11) * S, L.spoutZ - (0.008 + si * 0.010) * S);
      band.rotation.set(Math.PI * 0.52, 0, -0.12);
      animGroup.add(band);
    }
    stripeBandGeo.dispose();

    const foamOffsets = [
      [-0.07, 0.025, 0.02, 0.068],
      [0.08, 0.032, -0.02, 0.074],
      [0.01, 0.042, 0.06, 0.058],
      [-0.04, 0.028, -0.07, 0.062]
    ];
    for (const [fi, [fx, fy, fz, fr]] of foamOffsets.entries()) {
      const foamGeo = makeSmoothBlob(fr * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, seed: 21 + fi });
      const foam = makeMesh(`can_fizz_foam_${fi + 1}`, foamGeo, matFoam);
      foam.position.set(fx * S, L.deckY + fy * S, L.spoutZ + fz * S);
      animGroup.add(foam);
      foamGeo.dispose();
    }

    for (let di = 0; di < 8; di++) {
      const ang = (di / 8) * Math.PI * 2 + (rand() - 0.5) * 0.28;
      const yFrac = 0.22 + rand() * 0.58;
      const dy = L.bottomTaperH + yFrac * (L.shoulderStartY - L.bottomTaperH);
      const rSurf = L.rBody * (1.0 + 0.012 * Math.sin(yFrac * Math.PI)) - 0.004 * S;
      const rDrop = (0.026 + rand() * 0.020) * S;
      const dropGeo = makeSmoothBlob(rDrop, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 0.85, scaleY: 1.28, scaleZ: 0.72, seed: 40 + di });
      const drop = makeMesh(`can_droplet_${di + 1}`, dropGeo, matDroplet, false);
      drop.position.set(Math.sin(ang) * rSurf, dy, Math.cos(ang) * rSurf);
      drop.rotation.y = ang;
      animGroup.add(drop);
      dropGeo.dispose();
    }
  }

  addSocket('top_stack', lidOffset, [0, 0.036 * S, L.tabLen * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.deckY + 0.005 * S, L.spoutZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status', 'prop_small']
  });

  addAutoCollider([bottomMesh, bodyMesh, topRimMesh], {
    name: 'col_can_body',
    type: 'capsule',
    axis: 'y',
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