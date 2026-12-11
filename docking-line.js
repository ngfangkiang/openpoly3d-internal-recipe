// Asset: docking_line | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Coiled nautical mooring rope with eye-splice thimble, cast-iron pier cleat, timber dock plinth, optional bumper fender & pier beacon.

export const meta = {
  id: 'docking_line',
  name: 'Docking Line',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'mooring_anchor', 'harbor_prop', 'customizable_colorway'],
  sceneTags: ['dock', 'harbor', 'mooring', 'rope', 'nautical', 'fishing', 'pier', 'cleat'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    rope_attach: 'Front eye-splice brass thimble loop for mooring a boat or rigging line',
    top_stack: 'Top center of the coiled docking line for small harbor props or pickups',
    cleat_anchor: 'Center horn of the cast-iron pier cleat for tying auxiliary lines or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hemp_harbor',
      options: ['hemp_harbor', 'navy_marina', 'weathered_pirate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilTurns: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    hasDockFender: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPierLantern: {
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
      label: 'Cozy Harbor Docking Line',
      values: { colorway: 'hemp_harbor', accentColor: '', coilTurns: 3, hasDockFender: true, hasPierLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pier Coil',
      values: { colorway: 'navy_marina', accentColor: '', coilTurns: 2, hasDockFender: false, hasPierLantern: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Deep-Sea Mooring',
      values: { colorway: 'hemp_harbor', accentColor: '#FF9E2C', coilTurns: 5, hasDockFender: true, hasPierLantern: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Marina Beacon Berth',
      values: { colorway: 'navy_marina', accentColor: '#00E5FF', coilTurns: 4, hasDockFender: false, hasPierLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Weathered Cove Cleat & Fender',
      values: { colorway: 'weathered_pirate', accentColor: '#FF3B6B', coilTurns: 3, hasDockFender: true, hasPierLantern: false, nightMode: false, scale: 0.90 }
    }
  },
  relatedAssets: [
    'wooden_pier_bollard',
    'harbor_life_buoy',
    'cozy_tackle_box',
    'brass_dock_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hemp_harbor', 'navy_marina', 'weathered_pirate'], 'hemp_harbor');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilTurns = clampInt(options.coilTurns, 2, 5, 3);
  const hasDockFender = options.hasDockFender !== undefined ? Boolean(options.hasDockFender) : true;
  const hasPierLantern = options.hasPierLantern !== undefined ? Boolean(options.hasPierLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilTurns, hasDockFender, hasPierLantern, nightMode, scale: scaleVal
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
    hemp_harbor:      { wood: '#9C6B3F', beam: '#6E4726', rope: '#D8BE8F', whip: '#C93B4B', iron: '#3A414A', brass: '#D4A24C', fender: '#EEF5FB', stripe: '#2F6FD6', glow: '#FF9E2C' },
    navy_marina:      { wood: '#867360', beam: '#54483D', rope: '#E2E7EE', whip: '#2F6FD6', iron: '#36404D', brass: '#E0B55A', fender: '#2F6FD6', stripe: '#EEF5FB', glow: '#00E5FF' },
    weathered_pirate: { wood: '#6E4D32', beam: '#4B3321', rope: '#BFA06E', whip: '#8E2D36', iron: '#34383F', brass: '#C6903E', fender: '#C93B4B', stripe: '#E2C285', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hemp_harbor;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const deckW = 0.96 * S;
  const deckD = 0.74 * S;
  const sleeperH = 0.048 * S;
  const plankH = 0.044 * S;
  const deckTopY = sleeperH + plankH;
  const rRope = 0.024 * S;
  const coilCenterX = 0.14 * S;
  const coilCenterZ = 0.06 * S;
  const rCoilInner = 0.078 * S;
  const cleatX = -0.22 * S;
  const cleatZ = -0.14 * S;
  const cleatPlateH = 0.022 * S;
  const cleatHornY = deckTopY + cleatPlateH + 0.088 * S;
  const fenderX = -0.34 * S;
  const fenderZ = 0.18 * S;
  const rFender = 0.082 * S;
  const fenderLen = 0.28 * S;
  const lanternX = 0.34 * S;
  const lanternZ = -0.23 * S;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, deckW, deckD, sleeperH, plankH, deckTopY, rRope,
    coilCenterX, coilCenterZ, rCoilInner,
    cleatX, cleatZ, cleatPlateH, cleatHornY,
    fenderX, fenderZ, rFender, fenderLen,
    lanternX, lanternZ, smoothK,
    coilTurns, hasDockFender, hasPierLantern
  });

  const matWood = makeMat('mat_dock_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matBeam = makeMat('mat_dock_beam', 'wood_natural', {
    color: pal.beam, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matRope = makeMat('mat_dock_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'woven_basket', normalScale: 0.9
  });
  const matWhip = makeMat('mat_rope_whip', 'secondary_trim', {
    color: pal.whip, roughness: 0.66, metalness: 0.04, microTexture: true, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_cleat_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFender = makeMat('mat_dock_fender', 'primary_surface', {
    color: pal.fender, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matFenderStripe = makeMat('mat_fender_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.42, metalness: 0.05
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hemp_harbor;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dock_wood) matByName.mat_dock_wood.color.set(p.wood);
    if (matByName.mat_dock_beam) matByName.mat_dock_beam.color.set(p.beam);
    if (matByName.mat_dock_rope) matByName.mat_dock_rope.color.set(p.rope);
    if (matByName.mat_rope_whip) matByName.mat_rope_whip.color.set(p.whip);
    if (matByName.mat_cleat_iron) matByName.mat_cleat_iron.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_dock_fender) matByName.mat_dock_fender.color.set(p.fender);
    if (matByName.mat_fender_stripe) matByName.mat_fender_stripe.color.set(p.stripe);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_core, gHex, 0.18);
      setNightEmissive(matByName.mat_beacon_core, gHex, 1.45);
    }
  });

  // 1. Timber Pier Plinth (Sleeper Beams + 3 Beveled Planks + Carriage Bolts)
  const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.sleeperH, L.deckD - 0.06 * S, 0.012 * S, 2, L.smoothK));
  for (const [sIdx, sx] of [-L.deckW * 0.34, L.deckW * 0.34].entries()) {
    const sleeper = markNamedPart(makeMesh(`dock_sleeper_${sIdx === 0 ? 'r' : 'l'}`, sleeperGeo, matBeam));
    sleeper.position.set(sx, L.sleeperH * 0.5, 0);
    animGroup.add(sleeper);
  }
  sleeperGeo.dispose();

  const plankGap = 0.012 * S;
  const plankD = (L.deckD - plankGap * 2) / 3;
  const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.016 * S, 8);
  let frontPlankMesh = null;

  for (let i = 0; i < 3; i++) {
    const pz = -L.deckD * 0.5 + plankD * 0.5 + i * (plankD + plankGap);
    const pw = L.deckW - (i === 1 ? 0.014 * S : 0);
    const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(pw, L.plankH, plankD, 0.010 * S, 2, L.smoothK));
    const plank = markNamedPart(makeMesh(`dock_plank_${i + 1}`, pGeo, matWood));
    plank.position.set((rand() - 0.5) * 0.008 * S, L.sleeperH + L.plankH * 0.5 - 0.004 * S, pz);
    plank.rotation.y = (rand() - 0.5) * 0.022;
    animGroup.add(plank);
    if (i === 2) frontPlankMesh = plank;
    pGeo.dispose();

    for (const bx of [-L.deckW * 0.34, L.deckW * 0.34]) {
      const bolt = makeMesh(`dock_bolt_${i + 1}_${bx > 0 ? 'l' : 'r'}`, boltGeo, matIron);
      bolt.position.set(bx, L.deckTopY + 0.002 * S, pz);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // Front Harbor Berth Stencil Plate + Decal
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.040 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const berthPlate = markNamedPart(makeMesh('berth_number_plate', plateGeo, matIron));
  berthPlate.position.set(-0.08 * S, L.sleeperH + L.plankH * 0.5, L.deckD * 0.5 + 0.004 * S);
  animGroup.add(berthPlate);
  plateGeo.dispose();

  const matBerthDecal = makeCanvasDecal('mat_berth_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B323B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    drawCivilizationMotif(ctx2d, 56, h, 'maritime_anchor', {
      bgColor: '#2B323B', primaryColor: '#D4A24C', accentColor: '#FFF6E5', transparentBg: true
    });
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BERTH 04', w * 0.62, h * 0.53, w * 0.64);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('berth_stencil_decal', berthPlate, matBerthDecal, [0.22 * S, 0.034 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Cast-Iron / Brass Mooring Cleat Assembly
  const cleatPlatePts = [
    [-0.125 * S, -0.052 * S], [0.125 * S, -0.052 * S],
    [0.145 * S, 0], [0.125 * S, 0.052 * S],
    [-0.125 * S, 0.052 * S], [-0.145 * S, 0]
  ];
  const cleatPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cleatPlatePts, L.cleatPlateH, 0.006 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const cleatPlate = markNamedPart(makeMesh('cleat_base_plate', cleatPlateGeo, matIron));
  cleatPlate.position.set(L.cleatX, L.deckTopY + L.cleatPlateH * 0.5 - 0.006 * S, L.cleatZ);
  animGroup.add(cleatPlate);
  cleatPlateGeo.dispose();

  const legSeg = lodSeg(10, 8);
  for (const [lIdx, sx] of [-1, 1].entries()) {
    const legPts = [
      [L.cleatX + sx * 0.058 * S, L.deckTopY + L.cleatPlateH - 0.010 * S, L.cleatZ],
      [L.cleatX + sx * 0.052 * S, L.deckTopY + L.cleatPlateH + 0.046 * S, L.cleatZ],
      [L.cleatX + sx * 0.044 * S, L.cleatHornY, L.cleatZ]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeTaperedTube(legPts, [0.028 * S, 0.022 * S, 0.025 * S], 10, legSeg));
    const leg = markNamedPart(makeMesh(`cleat_leg_${lIdx === 0 ? 'r' : 'l'}`, legGeo, matIron));
    animGroup.add(leg);
    legGeo.dispose();
  }

  const hornPts = [
    [L.cleatX - 0.178 * S, L.cleatHornY + 0.022 * S, L.cleatZ],
    [L.cleatX - 0.110 * S, L.cleatHornY + 0.005 * S, L.cleatZ],
    [L.cleatX, L.cleatHornY - 0.002 * S, L.cleatZ],
    [L.cleatX + 0.110 * S, L.cleatHornY + 0.005 * S, L.cleatZ],
    [L.cleatX + 0.178 * S, L.cleatHornY + 0.022 * S, L.cleatZ]
  ];
  const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.015 * S, 0.026 * S, 0.030 * S, 0.026 * S, 0.015 * S], lodSeg(18, 12), lodSeg(12, 8)));
  const cleatHorn = markNamedPart(makeMesh('cleat_horn_bar', hornGeo, matIron));
  animGroup.add(cleatHorn);
  hornGeo.dispose();

  const cBoltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cb = makeMesh(`cleat_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cBoltGeo, matBrass);
      cb.position.set(L.cleatX + sx * 0.105 * S, L.deckTopY + L.cleatPlateH - 0.002 * S, L.cleatZ + sz * 0.026 * S);
      animGroup.add(cb);
    }
  }
  cBoltGeo.dispose();

  // Rear Cleat Brass D-Ring Shackle (Back-3/4 Detail)
  const rearRingGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 14);
  const rearRing = markNamedPart(makeMesh('cleat_rear_shackle', rearRingGeo, matBrass));
  rearRing.position.set(L.cleatX, L.deckTopY + L.cleatPlateH + 0.016 * S, L.cleatZ - 0.056 * S);
  rearRing.rotation.x = 0.42;
  animGroup.add(rearRing);
  rearRingGeo.dispose();

  // 3. Hero Coiled Docking Line + Figure-8 Cleat Hitch + Eye-Splice Loop
  const ropeRadialSeg = lodSeg(10, 8);
  const spiralPts = [];
  const totalSamples = L.coilTurns * 22;
  const rStep = L.rRope * 1.92;
  const maxFlatTurns = Math.min(L.coilTurns, 3);

  for (let i = 0; i <= totalSamples; i++) {
    const t = i / totalSamples;
    const turnPos = t * L.coilTurns;
    const angle = turnPos * Math.PI * 2 - 0.35;
    let rad = L.rCoilInner + Math.min(turnPos, maxFlatTurns) * rStep;
    let y = L.deckTopY + L.rRope * 0.88;
    if (turnPos > maxFlatTurns) {
      const upperT = turnPos - maxFlatTurns;
      rad = L.rCoilInner + (maxFlatTurns - 0.55 - upperT * 0.85) * rStep;
      y = L.deckTopY + L.rRope * (0.88 + 1.62 * Math.min(1, upperT * 1.25));
    }
    const wave = Math.sin(angle * 3.0) * 0.003 * S;
    spiralPts.push([
      L.coilCenterX + Math.cos(angle) * rad,
      y + wave,
      L.coilCenterZ + Math.sin(angle) * rad
    ]);
  }
  const coilGeo = makeTaperedTube(spiralPts, L.rRope, lodSeg(L.coilTurns * 16, 28), ropeRadialSeg);
  const coilMesh = markNamedPart(makeMesh('dock_rope_coil', coilGeo, matRope));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  // Rope Bridge from Coil to Cleat + Figure-8 Hitch Wraps
  const bridgePts = [
    spiralPts[0],
    [L.coilCenterX - 0.06 * S, L.deckTopY + L.rRope * 1.15, L.coilCenterZ - 0.08 * S],
    [L.cleatX + 0.08 * S, L.deckTopY + L.cleatPlateH + 0.032 * S, L.cleatZ + 0.055 * S],
    [L.cleatX - 0.095 * S, L.cleatHornY - 0.022 * S, L.cleatZ + 0.028 * S],
    [L.cleatX - 0.112 * S, L.cleatHornY + 0.016 * S, L.cleatZ - 0.028 * S],
    [L.cleatX + 0.008 * S, L.cleatHornY + 0.034 * S, L.cleatZ],
    [L.cleatX + 0.112 * S, L.cleatHornY - 0.016 * S, L.cleatZ + 0.028 * S],
    [L.cleatX + 0.096 * S, L.cleatHornY + 0.020 * S, L.cleatZ - 0.028 * S],
    [L.cleatX - 0.018 * S, L.cleatHornY + 0.036 * S, L.cleatZ - 0.008 * S],
    [L.cleatX - 0.078 * S, L.deckTopY + L.cleatPlateH + 0.034 * S, L.cleatZ - 0.038 * S]
  ];
  const hitchGeo = makeTaperedTube(bridgePts, L.rRope * 0.94, lodSeg(40, 28), ropeRadialSeg);
  const hitchMesh = markNamedPart(makeMesh('rope_cleat_hitch', hitchGeo, matRope));
  animGroup.add(hitchMesh);
  hitchGeo.dispose();

  // Whipped Tail End-Cap near Rear of Cleat
  const tailEnd = bridgePts[bridgePts.length - 1];
  const tailWhipGeo = new THREE.CylinderGeometry(L.rRope * 1.06, L.rRope * 1.02, 0.036 * S, 10);
  const tailWhip = makeMesh('rope_tail_whipping', tailWhipGeo, matWhip);
  tailWhip.position.set(tailEnd[0], tailEnd[1], tailEnd[2]);
  tailWhip.rotation.set(0.45, 0.2, 1.05);
  animGroup.add(tailWhip);
  tailWhipGeo.dispose();

  // Lead Line Draping Forward to Front Eye-Splice Loop + Brass Thimble
  const coilEnd = spiralPts[spiralPts.length - 1];
  const spliceBaseX = 0.22 * S;
  const spliceBaseZ = L.deckD * 0.5 + 0.035 * S;
  const leadPts = [
    coilEnd,
    [L.coilCenterX + 0.12 * S, L.deckTopY + L.rRope * 1.02, L.deckD * 0.34],
    [spliceBaseX, L.deckTopY + L.rRope * 0.72, L.deckD * 0.48],
    [spliceBaseX, L.sleeperH + L.rRope * 0.85, spliceBaseZ]
  ];
  const leadGeo = makeTaperedTube(leadPts, L.rRope * 0.98, 16, ropeRadialSeg);
  const leadMesh = markNamedPart(makeMesh('rope_lead_line', leadGeo, matRope));
  animGroup.add(leadMesh);
  leadGeo.dispose();

  const eyeLoopPts = [];
  const loopSegs = 20;
  for (let i = 0; i <= loopSegs; i++) {
    const a = (i / loopSegs) * Math.PI * 2;
    const lx = spliceBaseX + Math.sin(a) * 0.058 * S;
    const lz = spliceBaseZ + 0.072 * S - Math.cos(a) * 0.076 * S;
    const ly = L.rRope * 0.96 + (1 + Math.cos(a)) * 0.012 * S;
    eyeLoopPts.push([lx, ly, lz]);
  }
  const eyeLoopGeo = makeTaperedTube(eyeLoopPts, L.rRope * 0.92, 24, ropeRadialSeg, { closed: true });
  const eyeLoopMesh = markNamedPart(makeMesh('rope_eye_splice', eyeLoopGeo, matRope));
  animGroup.add(eyeLoopMesh);
  eyeLoopGeo.dispose();

  const collarGeo = new THREE.CylinderGeometry(L.rRope * 1.24, L.rRope * 1.24, 0.044 * S, 12);
  const spliceCollar = markNamedPart(makeMesh('rope_splice_whipping', collarGeo, matWhip));
  spliceCollar.position.set(spliceBaseX, L.sleeperH + L.rRope * 0.65, spliceBaseZ);
  spliceCollar.rotation.x = Math.PI * 0.5;
  animGroup.add(spliceCollar);
  collarGeo.dispose();

  const thimbleGeo = new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 16);
  const thimbleMesh = markNamedPart(makeMesh('rope_brass_thimble', thimbleGeo, matBrass));
  thimbleMesh.position.set(spliceBaseX, L.rRope * 0.96, spliceBaseZ + 0.095 * S);
  thimbleMesh.rotation.x = Math.PI * 0.5;
  animGroup.add(thimbleMesh);
  thimbleGeo.dispose();

  // 4. Optional Structure: Ribbed Marine Dock Fender + Lanyard
  if (L.hasDockFender) {
    const fHalf = L.fenderLen * 0.5;
    const fenderPairs = [
      [0, -fHalf - 0.022 * S],
      [0.024 * S, -fHalf - 0.022 * S],
      [0.030 * S, -fHalf],
      [L.rFender * 0.88, -fHalf + 0.028 * S],
      [L.rFender, -fHalf + 0.065 * S],
      [L.rFender * 0.93, -0.04 * S],
      [L.rFender, 0],
      [L.rFender * 0.93, 0.04 * S],
      [L.rFender, fHalf - 0.065 * S],
      [L.rFender * 0.88, fHalf - 0.028 * S],
      [0.030 * S, fHalf],
      [0.024 * S, fHalf + 0.022 * S],
      [0, fHalf + 0.022 * S]
    ];
    const fenderGeo = makeLatheProfile(fenderPairs, lodSeg(16, 12));
    const fenderMesh = markNamedPart(makeMesh('dock_bumper_fender', fenderGeo, matFender));
    fenderMesh.position.set(L.fenderX, L.deckTopY + L.rFender - 0.006 * S, L.fenderZ);
    fenderMesh.rotation.set(Math.PI * 0.5, 0, -0.24);
    animGroup.add(fenderMesh);
    fenderGeo.dispose();

    const stripeGeo = new THREE.TorusGeometry(L.rFender * 0.985, 0.011 * S, 8, lodSeg(16, 12));
    for (const [stIdx, stZ] of [-0.055 * S, 0.055 * S].entries()) {
      const stripe = makeMesh(`fender_stripe_${stIdx + 1}`, stripeGeo, matFenderStripe);
      stripe.position.set(
        L.fenderX - Math.sin(-0.24) * stZ,
        L.deckTopY + L.rFender - 0.006 * S,
        L.fenderZ + Math.cos(-0.24) * stZ
      );
      stripe.rotation.y = -0.24;
      animGroup.add(stripe);
    }
    stripeGeo.dispose();

    const eyeLugGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
    const fenderLug = makeMesh('fender_eye_lug', eyeLugGeo, matBrass);
    const lugX = L.fenderX + Math.sin(-0.24) * (fHalf + 0.024 * S);
    const lugZ = L.fenderZ - Math.cos(-0.24) * (fHalf + 0.024 * S);
    fenderLug.position.set(lugX, L.deckTopY + L.rFender - 0.006 * S, lugZ);
    animGroup.add(fenderLug);
    eyeLugGeo.dispose();

    const lanyardPts = [
      [lugX, L.deckTopY + L.rFender - 0.006 * S, lugZ],
      [L.fenderX + 0.04 * S, L.deckTopY + 0.045 * S, L.cleatZ + 0.09 * S],
      [L.cleatX - 0.052 * S, L.deckTopY + L.cleatPlateH + 0.036 * S, L.cleatZ + 0.018 * S]
    ];
    const lanyardGeo = makeTaperedTube(lanyardPts, 0.009 * S, 12, 8);
    const lanyard = markNamedPart(makeMesh('fender_lanyard_rope', lanyardGeo, matWhip));
    animGroup.add(lanyard);
    lanyardGeo.dispose();
  }

  // 5. Optional Structure: Compact Brass Pier Beacon Lantern (Localized Night Emissive)
  if (L.hasPierLantern) {
    const rLantern = 0.056 * S;
    const basePairs = [
      [0, 0],
      [rLantern * 1.24, 0],
      [rLantern * 1.18, 0.024 * S],
      [rLantern * 0.82, 0.052 * S],
      [rLantern * 0.88, 0.095 * S],
      [0, 0.095 * S]
    ];
    const lBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile(basePairs, lodSeg(14, 10)));
    const lBase = markNamedPart(makeMesh('pier_beacon_base', lBaseGeo, matBrass));
    lBase.position.set(L.lanternX, L.deckTopY - 0.006 * S, L.lanternZ);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const coreY = L.deckTopY + 0.145 * S;
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    const beaconCore = markNamedPart(makeMesh('pier_beacon_core', coreGeo, matGlow, false));
    beaconCore.position.set(L.lanternX, coreY, L.lanternZ);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const glassPairs = [
      [0, 0],
      [rLantern * 0.78, 0],
      [rLantern * 0.80, 0.108 * S],
      [0, 0.108 * S]
    ];
    const glassGeo = makeLatheProfile(glassPairs, lodSeg(14, 10));
    const beaconGlass = markNamedPart(makeMesh('pier_beacon_glass', glassGeo, matGlass, false));
    beaconGlass.position.set(L.lanternX, L.deckTopY + 0.088 * S, L.lanternZ);
    animGroup.add(beaconGlass);
    glassGeo.dispose();

    const capPairs = [
      [0, 0],
      [rLantern * 1.16, 0],
      [rLantern * 1.05, 0.024 * S],
      [rLantern * 0.56, 0.056 * S],
      [0.018 * S, 0.072 * S],
      [0, 0.078 * S]
    ];
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(capPairs, lodSeg(14, 10)));
    const beaconCap = markNamedPart(makeMesh('pier_beacon_cap', capGeo, matBrass));
    beaconCap.position.set(L.lanternX, L.deckTopY + 0.194 * S, L.lanternZ);
    animGroup.add(beaconCap);
    capGeo.dispose();

    for (let k = 0; k < 4; k++) {
      const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
      const gx = L.lanternX + Math.cos(ang) * rLantern * 0.88;
      const gz = L.lanternZ + Math.sin(ang) * rLantern * 0.88;
      const guard = makeStrutBetween(
        `pier_beacon_guard_${k + 1}`,
        [gx, L.deckTopY + 0.085 * S, gz],
        [gx, L.deckTopY + 0.198 * S, gz],
        0.005 * S,
        matIron,
        { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );
      guard.castShadow = false;
    }
  }

  // 6. Strongly-Bound Sockets & Analytical Collider
  const coilTopY = L.deckTopY + L.rRope * (L.coilTurns > 3 ? 3.5 : 1.9);
  addSocket('rope_attach', animGroup, [spliceBaseX, L.rRope * 0.96, spliceBaseZ + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'reins_anchor']
  });
  addSocket('top_stack', animGroup, [L.coilCenterX, coilTopY, L.coilCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cleat_anchor', animGroup, [L.cleatX, L.cleatHornY + 0.036 * S, L.cleatZ], [0, 0, 0], {
    accepts: ['reins_anchor', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_docking_line_body',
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