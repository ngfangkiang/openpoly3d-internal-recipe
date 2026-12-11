// Asset: hammered_pewter_tankard | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Dwarf-crafted hammered pewter tavern tankard with S-scroll leather-wrapped handle,
// optional hinged domed lid with thumbpiece, or overflowing frothy ale crown.

export const meta = {
  id: 'hammered_pewter_tankard',
  name: 'Hammered Pewter Tankard',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_drink', 'openable_lid', 'customizable_colorway'],
  sceneTags: ['tankard', 'pewter', 'mug', 'tavern', 'medieval', 'drink', 'ale', 'dwarf', 'food', 'pickup'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of tankard body for character hand pickup or tavern table placement',
    rim_fx: 'Top center of tankard rim for steam, froth bubbles, or enchanted brew VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_pewter',
      options: ['aged_pewter', 'burnished_brass', 'hearth_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.50,
      max: 0.90,
      step: 0.05
    },
    hasHingedLid: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    lidOpen: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Pewter Tankard',
      values: { colorway: 'aged_pewter', accentColor: '', fillRatio: 0.76, hasHingedLid: true, lidOpen: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Open Ale Mug',
      values: { colorway: 'aged_pewter', accentColor: '', fillRatio: 0.55, hasHingedLid: false, lidOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Guildmaster Stein',
      values: { colorway: 'burnished_brass', accentColor: '', fillRatio: 0.90, hasHingedLid: true, lidOpen: 0.70, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Hearth Brew',
      values: { colorway: 'hearth_copper', accentColor: '#FF9E2C', fillRatio: 0.80, hasHingedLid: true, lidOpen: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Frothing Copper Tankard',
      values: { colorway: 'hearth_copper', accentColor: '#FFB84D', fillRatio: 0.85, hasHingedLid: false, lidOpen: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'oak_tavern_ale_keg',
    'hearth_roasted_shank',
    'brass_tavern_candle_lantern',
    'ironbound_beer_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferPropVfxRoleProfile, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_pewter', 'burnished_brass', 'hearth_copper'], 'aged_pewter');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillRatio = clamp(options.fillRatio, 0.50, 0.90, 0.76);
  const hasHingedLid = options.hasHingedLid !== undefined ? Boolean(options.hasHingedLid) : true;
  const lidOpen = clamp(options.lidOpen, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, fillRatio, hasHingedLid, lidOpen, nightMode, scale: S });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    hostRoleTrack: 'dwarf_veteran'
  });

  const PALETTES = {
    aged_pewter:     { pewter: '#8B949E', trim: '#4A525C', brass: '#C89B4B', leather: '#5A3A22', ale: '#C96F1A', gem: '#FF9E2C' },
    burnished_brass: { pewter: '#B8A682', trim: '#5E4B32', brass: '#E2B44F', leather: '#4B2E1A', ale: '#D47E1E', gem: '#FF3B6B' },
    hearth_copper:   { pewter: '#B5704A', trim: '#463732', brass: '#D9A052', leather: '#4E2F1E', ale: '#BF5E16', gem: '#FFB84D' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_pewter;
  const gemHex = resolveHex(accentColor, pal.gem);

  const L = strictLayout({
    S,
    rBase: 0.128 * S,
    rWaist: 0.112 * S,
    rBelly: 0.120 * S,
    rTop: 0.103 * S,
    rInnerTop: 0.088 * S,
    wallThick: 0.015 * S,
    bodyH: 0.340 * S,
    innerFloorY: 0.024 * S,
    hingeY: 0.344 * S,
    hingeZ: -(0.103 * S + 0.012 * S),
    lidDomeH: 0.056 * S,
    rLid: 0.111 * S
  });

  const matPewter = makeMat('mat_tankard_pewter', 'primary_surface', {
    color: pal.pewter,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_tankard_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.30,
    metalness: 0.55,
    hdrMetalness: 0.86,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_tankard_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matLeather = makeMat('mat_tankard_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'leather'
  });
  const matFoam = makeMat('mat_tankard_foam', 'organic_skin', {
    color: '#FFF6E5',
    roughness: 0.80,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matAle = makeMat('mat_tankard_ale', 'emissive_core', {
    color: pal.ale,
    roughness: 0.12,
    metalness: 0.04,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 0.85 : 0.10,
    dayEmissive: pal.ale,
    dayEmissiveIntensity: 0.10,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  const matGem = makeMat('mat_tankard_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.10,
    metalness: 0.14,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_pewter;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_tankard_pewter) matByName.mat_tankard_pewter.color.set(p.pewter);
    if (matByName.mat_tankard_trim) matByName.mat_tankard_trim.color.set(p.trim);
    if (matByName.mat_tankard_brass) matByName.mat_tankard_brass.color.set(p.brass);
    if (matByName.mat_tankard_leather) matByName.mat_tankard_leather.color.set(p.leather);
    if (matByName.mat_tankard_ale) {
      matByName.mat_tankard_ale.color.set(p.ale);
      setDayEmissive(matByName.mat_tankard_ale, p.ale, 0.10);
      setNightEmissive(matByName.mat_tankard_ale, gHex, 0.85);
    }
    if (matByName.mat_tankard_gem) {
      matByName.mat_tankard_gem.color.set(gHex);
      setDayEmissive(matByName.mat_tankard_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_tankard_gem, gHex, 1.35);
    }
  });

  const outerStops = [
    [0.000 * S, L.rBase],
    [0.028 * S, L.rBase * 1.03],
    [0.050 * S, L.rWaist],
    [L.bodyH * 0.48, L.rBelly],
    [L.bodyH * 0.86, L.rTop * 1.02],
    [L.bodyH * 0.93, L.rTop],
    [L.bodyH, L.rTop * 1.06]
  ];
  const evalOuterR = (y) => {
    if (y <= outerStops[0][0]) return outerStops[0][1];
    for (let i = 1; i < outerStops.length; i++) {
      if (y <= outerStops[i][0]) {
        const t = (y - outerStops[i - 1][0]) / Math.max(1e-5, outerStops[i][0] - outerStops[i - 1][0]);
        return outerStops[i - 1][1] + (outerStops[i][1] - outerStops[i - 1][1]) * t;
      }
    }
    return outerStops[outerStops.length - 1][1];
  };

  // Primary hollow hammered pewter vessel (watertight solid wall)
  const bodyGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase, 0.008 * S],
    [L.rBase * 1.03, 0.028 * S],
    [L.rWaist, 0.050 * S],
    [L.rBelly, L.bodyH * 0.48],
    [L.rTop * 1.02, L.bodyH * 0.86],
    [L.rTop, L.bodyH * 0.93],
    [L.rTop * 1.065, L.bodyH * 0.975],
    [L.rTop * 1.04, L.bodyH],
    [L.rInnerTop, L.bodyH],
    [L.rInnerTop * 0.98, L.bodyH * 0.90],
    [L.rBelly - L.wallThick, L.bodyH * 0.48],
    [L.rWaist - L.wallThick, L.innerFloorY + 0.014 * S],
    [L.rWaist - L.wallThick - 0.010 * S, L.innerFloorY],
    [0, L.innerFloorY]
  ], 20);
  const bodyMesh = markNamedPart(makeMesh('tankard_body', bodyGeo, matPewter));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Secondary structural girth hoops
  const hoopSpecs = [
    ['tankard_foot_hoop', 0.036 * S, 0.024 * S, 0.008 * S, matTrim],
    ['tankard_mid_hoop', L.bodyH * 0.34, 0.020 * S, 0.007 * S, matBrass],
    ['tankard_rim_hoop', L.bodyH * 0.84, 0.024 * S, 0.008 * S, matTrim]
  ];
  for (const [hName, hY, hH, hT, hMat] of hoopSpecs) {
    const r0 = evalOuterR(hY - hH * 0.5);
    const r1 = evalOuterR(hY + hH * 0.5);
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [r0 - 0.003 * S, hY - hH * 0.5],
      [r0 + hT, hY - hH * 0.36],
      [r1 + hT, hY + hH * 0.36],
      [r1 - 0.003 * S, hY + hH * 0.5]
    ], 20));
    animGroup.add(markNamedPart(makeMesh(hName, hoopGeo, hMat)));
    hoopGeo.dispose();
  }

  // Hammered pewter beat facets around belly (avoiding +Z crest and -Z handle mounts)
  const dimpleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.020 * S, 0)));
  const dimpleRows = [
    [L.bodyH * 0.52, [0.46, 0.92, 1.38, 1.84, 2.30, -0.46, -0.92, -1.38, -1.84, -2.30]],
    [L.bodyH * 0.69, [0.28, 0.78, 1.28, 1.78, 2.28, -0.28, -0.78, -1.28, -1.78, -2.28]]
  ];
  let dimpleIdx = 0;
  for (const [rowY, angles] of dimpleRows) {
    const rRow = evalOuterR(rowY);
    for (const ang of angles) {
      dimpleIdx++;
      const dimple = makeMesh(`tankard_hammer_facet_${dimpleIdx}`, dimpleGeo, matPewter);
      const rPos = rRow - 0.009 * S;
      dimple.position.set(Math.sin(ang) * rPos, rowY + (rand() - 0.5) * 0.006 * S, Math.cos(ang) * rPos);
      dimple.rotation.set(0, ang, 0);
      dimple.scale.set(1.05, 0.88, 0.58);
      animGroup.add(dimple);
    }
  }
  dimpleGeo.dispose();

  // Chunky 1.5x brass rivets along lower and upper hoops
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const rivetAngles = [0.42, 1.05, 1.68, 2.32, -0.42, -1.05, -1.68, -2.32];
  for (const [rTag, rY] of [['bot', 0.036 * S], ['top', L.bodyH * 0.84]]) {
    const rRing = evalOuterR(rY) + 0.007 * S;
    for (let i = 0; i < rivetAngles.length; i++) {
      const a = rivetAngles[i];
      const rv = makeMesh(`tankard_rivet_${rTag}_${i + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.sin(a) * rRing, rY, Math.cos(a) * rRing);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // Sculpted S-scroll pewter handle on -Z rear with leather grip wrap & riveted escutcheons
  const rTopMount = evalOuterR(L.bodyH * 0.84);
  const rBotMount = evalOuterR(L.bodyH * 0.22);
  const handlePts = [
    [0, L.bodyH * 0.84, -(rTopMount - 0.010 * S)],
    [0, L.bodyH * 0.88, -(rTopMount + 0.048 * S)],
    [0, L.bodyH * 0.76, -(L.rBelly + 0.090 * S)],
    [0, L.bodyH * 0.52, -(L.rBelly + 0.084 * S)],
    [0, L.bodyH * 0.31, -(L.rBelly + 0.068 * S)],
    [0, L.bodyH * 0.22, -(rBotMount - 0.010 * S)],
    [0, L.bodyH * 0.15, -(rBotMount + 0.022 * S)]
  ];
  const handleRadii = [0.015 * S, 0.017 * S, 0.018 * S, 0.016 * S, 0.015 * S, 0.014 * S, 0.011 * S];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 18, 8, {
    profile: 'strap',
    aspect: 1.35,
    normalHint: [1, 0, 0]
  });
  animGroup.add(markNamedPart(makeMesh('tankard_handle', handleGeo, matPewter)));
  handleGeo.dispose();

  const gripPts = [
    [0, L.bodyH * 0.68, -(L.rBelly + 0.088 * S)],
    [0, L.bodyH * 0.52, -(L.rBelly + 0.084 * S)],
    [0, L.bodyH * 0.38, -(L.rBelly + 0.074 * S)]
  ];
  const gripGeo = makeTaperedTube(gripPts, [0.019 * S, 0.020 * S, 0.019 * S], 10, 8, {
    profile: 'strap',
    aspect: 1.25,
    normalHint: [1, 0, 0]
  });
  animGroup.add(markNamedPart(makeMesh('handle_leather_wrap', gripGeo, matLeather)));
  gripGeo.dispose();

  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0.024 * S], [0.026 * S, 0.024 * S], [0.020 * S, -0.024 * S], [0, -0.032 * S], [-0.020 * S, -0.024 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (const [mName, mY, mR] of [['handle_mount_top', L.bodyH * 0.84, rTopMount], ['handle_mount_bot', L.bodyH * 0.22, rBotMount]]) {
    const esc = makeMesh(mName, escGeo, matTrim);
    esc.position.set(0, mY, -(mR + 0.002 * S));
    animGroup.add(esc);
  }
  escGeo.dispose();

  // Front +Z guild crest boss + circular engraved decal + hearth gem
  const crestY = L.bodyH * 0.56;
  const crestZ = evalOuterR(crestY);
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.044 * S, 0.046 * S], [0.044 * S, 0.046 * S],
      [0.048 * S, 0.004 * S], [0.034 * S, -0.036 * S],
      [0, -0.056 * S], [-0.034 * S, -0.036 * S], [-0.048 * S, 0.004 * S]
    ],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const crestShield = markNamedPart(makeMesh('tankard_crest_shield', crestGeo, matBrass));
  crestShield.position.set(0, crestY, crestZ - 0.002 * S);
  animGroup.add(crestShield);
  crestGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_tankard_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#3B2818';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2B44F';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    // Stylized guild anvil/hammer & barley motif
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 42, cy + 38);
    ctx2d.lineTo(cx + 42, cy - 38);
    ctx2d.moveTo(cx + 42, cy + 38);
    ctx2d.lineTo(cx - 42, cy - 38);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E2B44F';
    ctx2d.fillRect(cx - 32, cy - 52, 64, 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD', cx, cy + 54, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.20 });

  mountSurfaceDecal('tankard_crest_decal', crestShield, matCrestDecal, [0.068 * S, 0.068 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const crestGem = markNamedPart(makeMesh('tankard_crest_gem', gemGeo, matGem, false));
  crestGem.position.set(0, crestY + 0.044 * S, crestZ + 0.011 * S);
  animGroup.add(crestGem);
  gemGeo.dispose();

  // Opaque glossy ale fill & creamy foam inside hollow tankard
  const maxAleY = hasHingedLid ? L.bodyH - 0.036 * S : L.bodyH - 0.012 * S;
  const aleY = L.innerFloorY + (maxAleY - L.innerFloorY) * fillRatio;
  const rAle = (evalOuterR(aleY) - L.wallThick) * 0.98;
  const aleGeo = makeLatheProfile([
    [0, L.innerFloorY + 0.004 * S],
    [rAle * 0.94, L.innerFloorY + 0.004 * S],
    [rAle, aleY],
    [0, aleY]
  ], 16);
  animGroup.add(markNamedPart(makeMesh('tankard_ale_liquid', aleGeo, matAle, false)));
  aleGeo.dispose();

  const foamBaseGeo = makeSmoothBlob(rAle * 0.92, {
    wSeg: 12, hSeg: 8, amp: 0.08, freq: 3.2, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
  });
  const foamBase = markNamedPart(makeMesh('tankard_foam_base', foamBaseGeo, matFoam));
  foamBase.position.set(0, aleY + 0.006 * S, 0);
  animGroup.add(foamBase);
  foamBaseGeo.dispose();

  const puffGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 7, amp: 0.10, freq: 2.8, seed: 19 });
  const puffSpecs = [
    [1, -0.028, 0.010, 0.022, 1.05],
    [2, 0.030, 0.012, 0.018, 0.95],
    [3, 0.006, 0.014, -0.028, 1.00],
    [4, -0.018, 0.011, -0.020, 0.88]
  ];
  for (const [pi, px, py, pz, ps] of puffSpecs) {
    const puff = makeMesh(`tankard_foam_puff_${pi}`, puffGeo, matFoam);
    puff.position.set(px * S, aleY + py * S, pz * S);
    puff.scale.set(ps, ps * 0.72, ps);
    animGroup.add(puff);
  }

  // Structure Branch: Hinged Pewter Lid (lid_pivot) vs Overflowing Froth Crown
  if (hasHingedLid) {
    // Stationary hinge knuckle barrel seated at top of handle
    const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.022 * S], [0.011 * S, -0.022 * S], [0.013 * S, -0.016 * S],
      [0.013 * S, 0.016 * S], [0.011 * S, 0.022 * S], [0, 0.022 * S]
    ], 10));
    const knuckle = markNamedPart(makeMesh('tankard_hinge_knuckle', knuckleGeo, matTrim));
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(0, L.hingeY, L.hingeZ);
    animGroup.add(knuckle);
    knuckleGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-110, 0] },
      defaultOpenRatio: lidOpen
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-lidOpen * 1.48, 0, 0] });

    const lidCenterZ = -L.hingeZ;
    const lidDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.014 * S],
      [L.rLid * 0.78, 0.010 * S],
      [L.rLid * 0.94, -0.002 * S],
      [L.rLid, -0.004 * S],
      [L.rLid * 1.02, 0.008 * S],
      [L.rLid * 0.86, 0.018 * S],
      [L.rLid * 0.68, L.lidDomeH * 0.65],
      [L.rLid * 0.34, L.lidDomeH * 0.94],
      [0, L.lidDomeH]
    ], 20));
    const lidDome = markNamedPart(makeMesh('tankard_lid_dome', lidDomeGeo, matPewter));
    lidDome.position.set(0, 0, lidCenterZ);
    lidOffset.add(lidDome);
    lidDomeGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.010 * S, 0.012 * S],
      [0.018 * S, 0.028 * S], [0.012 * S, 0.044 * S], [0, 0.052 * S]
    ], 12));
    const finial = markNamedPart(makeMesh('tankard_lid_finial', finialGeo, matBrass));
    finial.position.set(0, L.lidDomeH - 0.004 * S, lidCenterZ);
    lidOffset.add(finial);
    finialGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.016 * S, 0], [0.016 * S, 0], [0.014 * S, 0.044 * S], [-0.014 * S, 0.044 * S]],
      0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const hingeStrap = makeMesh('tankard_lid_hinge_strap', strapGeo, matTrim);
    hingeStrap.position.set(0, 0.008 * S, 0.016 * S);
    lidOffset.add(hingeStrap);
    strapGeo.dispose();

    // Curved thumbpiece billet behind hinge for one-handed lid lifting
    const thumbPts = [
      [0, 0.004 * S, 0.006 * S],
      [0, 0.022 * S, -0.016 * S],
      [0, 0.044 * S, -0.036 * S],
      [0, 0.054 * S, -0.050 * S]
    ];
    const thumbGeo = makeTaperedTube(thumbPts, [0.010 * S, 0.012 * S, 0.015 * S, 0.011 * S], 10, 8, {
      profile: 'strap',
      aspect: 1.5,
      normalHint: [1, 0, 0]
    });
    const thumbpiece = markNamedPart(makeMesh('tankard_thumbpiece', thumbGeo, matBrass));
    lidOffset.add(thumbpiece);
    thumbGeo.dispose();
  } else {
    // Open tavern tankard: overflowing creamy foam crown + rim drips
    const crownGeo = makeSmoothBlob(L.rTop * 0.94, {
      wSeg: 14, hSeg: 10, amp: 0.12, freq: 3.4, scaleX: 1.02, scaleY: 0.56, scaleZ: 1.02, seed: 27
    });
    const foamCrown = markNamedPart(makeMesh('tankard_foam_crown', crownGeo, matFoam));
    foamCrown.position.set(0, L.bodyH + 0.014 * S, 0);
    animGroup.add(foamCrown);
    crownGeo.dispose();

    for (const [ci, cx, cy, cz, cs] of [
      [1, 0.038, 0.042, 0.026, 1.35],
      [2, -0.034, 0.036, 0.032, 1.25],
      [3, 0.012, 0.052, -0.016, 1.15]
    ]) {
      const topPuff = makeMesh(`tankard_foam_billow_${ci}`, puffGeo, matFoam);
      topPuff.position.set(cx * S, L.bodyH + cy * S, cz * S);
      topPuff.scale.set(cs, cs * 0.85, cs);
      animGroup.add(topPuff);
    }

    // Sculpted foam drips spilling over front-right lip
    const dripSpecs = [
      [1, 0.62, 0.058 * S, 0.014 * S],
      [2, -0.82, 0.042 * S, 0.011 * S]
    ];
    for (const [di, dAng, dLen, dRad] of dripSpecs) {
      const rLip = L.rTop * 1.045;
      const sx = Math.sin(dAng);
      const cz = Math.cos(dAng);
      const dripPts = [
        [sx * (L.rTop * 0.82), L.bodyH + 0.012 * S, cz * (L.rTop * 0.82)],
        [sx * (rLip + 0.004 * S), L.bodyH + 0.002 * S, cz * (rLip + 0.004 * S)],
        [sx * (rLip + 0.005 * S), L.bodyH - dLen * 0.55, cz * (rLip + 0.005 * S)],
        [sx * (evalOuterR(L.bodyH - dLen) + 0.006 * S), L.bodyH - dLen, cz * (evalOuterR(L.bodyH - dLen) + 0.006 * S)]
      ];
      const dripGeo = makeTaperedTube(dripPts, [dRad * 0.85, dRad, dRad * 0.80, dRad * 1.12], 10, 8);
      animGroup.add(makeMesh(`tankard_foam_drip_${di}`, dripGeo, matFoam));
      dripGeo.dispose();
    }
  }
  puffGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.bodyH * 0.50, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('rim_fx', animGroup, [0, L.bodyH + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_tankard_body',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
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