// Asset: braided_docking_line | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'braided_docking_line',
  name: 'Braided Docking Line',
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
  affordances: ['placeable_floor', 'maritime_mooring', 'dock_prop', 'customizable_colorway'],
  sceneTags: ['maritime', 'dock', 'harbor', 'rope', 'mooring', 'fishing', 'nautical', 'pier'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the coiled docking line for stacking lanterns or small harbor gear',
    slot_1: 'Forged eye-splice shackle loop at the front lead for attaching buoys or tools',
    slot_2: 'Pier deck mooring corner for lantern markers or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_navy',
      options: ['harbor_navy', 'hemp_classic', 'beacon_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.46,
      max: 0.74,
      step: 0.02
    },
    coilTurns: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasMooringCleat: {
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
      label: 'Harbor Navy & Cleat',
      values: { colorway: 'harbor_navy', accentColor: '', coilDiameter: 0.58, coilTurns: 4, hasMooringCleat: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hemp Coil',
      values: { colorway: 'hemp_classic', accentColor: '', coilDiameter: 0.46, coilTurns: 3, hasMooringCleat: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Pier Hawser',
      values: { colorway: 'harbor_navy', accentColor: '', coilDiameter: 0.72, coilTurns: 5, hasMooringCleat: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Mooring',
      values: { colorway: 'beacon_orange', accentColor: '#00E5FF', coilDiameter: 0.60, coilTurns: 4, hasMooringCleat: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Hemp Deck Coil',
      values: { colorway: 'hemp_classic', accentColor: '#FF9E2C', coilDiameter: 0.66, coilTurns: 5, hasMooringCleat: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_pier_bollard',
    'brass_harbor_lantern',
    'cork_fishing_buoy_cluster',
    'weathered_tackle_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_navy', 'hemp_classic', 'beacon_orange'], 'harbor_navy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilDiameter = clamp(options.coilDiameter, 0.46, 0.74, 0.58);
  const coilTurns = clampInt(options.coilTurns, 3, 5, 4);
  const hasMooringCleat = options.hasMooringCleat !== undefined ? Boolean(options.hasMooringCleat) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilDiameter, coilTurns, hasMooringCleat, nightMode, scale: scaleVal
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
    harbor_navy:   { rope: '#2D4F7C', tracer: '#F2E8D5', whip: '#7B4626', wood: '#8E6846', woodDark: '#6B4C32', cleat: '#3B434E', brass: '#D4A24C', floatBody: '#E55B3C', glow: '#FF9E2C' },
    hemp_classic:  { rope: '#C8A977', tracer: '#8C4A2F', whip: '#4F3523', wood: '#876444', woodDark: '#63472F', cleat: '#424954', brass: '#CFA049', floatBody: '#2F6FD6', glow: '#FF9E2C' },
    beacon_orange: { rope: '#DE6B32', tracer: '#FFF4E0', whip: '#2E3B4E', wood: '#7E5E42', woodDark: '#5C432E', cleat: '#353C46', brass: '#DBA850', floatBody: '#F2E8D5', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_navy;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rCoil = coilDiameter * 0.5 * S;
  const rRope = 0.032 * S;
  const rTracer = 0.0135 * S;
  const plankH = 0.046 * S;
  const battenH = 0.022 * S;
  const deckTopY = battenH + plankH;
  const deckW = (rCoil * 2.0 + (hasMooringCleat ? 0.34 * S : 0.24 * S));
  const deckD = rCoil * 2.0 + 0.32 * S;
  const coilCenterX = hasMooringCleat ? -0.075 * S : 0.0;
  const coilCenterZ = 0.015 * S;
  const cleatX = coilCenterX + rCoil + 0.115 * S;
  const cleatZ = -rCoil * 0.42;
  const coilStackH = rRope * (1.82 + (coilTurns - 1) * 1.44);
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rCoil, rRope, rTracer, plankH, battenH, deckTopY,
    deckW, deckD, coilCenterX, coilCenterZ, cleatX, cleatZ,
    coilStackH, coilTurns, smoothK
  });

  const matWood = makeMat('mat_pier_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_pier_batten', 'wood_natural', {
    color: pal.woodDark, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRope = makeMat('mat_braid_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket', normalScale: 0.85
  });
  const matTracer = makeMat('mat_braid_tracer', 'cloth_accent', {
    color: pal.tracer, roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'cloth_fold', normalScale: 0.6
  });
  const matWhip = makeMat('mat_whip_leather', 'secondary_trim', {
    color: pal.whip, roughness: 0.66, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matCleat = makeMat('mat_mooring_iron', 'metal_hardware', {
    color: pal.cleat, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_marine_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFloat = makeMat('mat_line_float', 'primary_surface', {
    color: pal.floatBody, roughness: 0.44, metalness: 0.05
  });
  const matGlow = makeMat('mat_beacon_band', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_navy;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_braid_rope) matByName.mat_braid_rope.color.set(p.rope);
    if (matByName.mat_braid_tracer) matByName.mat_braid_tracer.color.set(p.tracer);
    if (matByName.mat_whip_leather) matByName.mat_whip_leather.color.set(p.whip);
    if (matByName.mat_pier_wood) matByName.mat_pier_wood.color.set(p.wood);
    if (matByName.mat_pier_batten) matByName.mat_pier_batten.color.set(p.woodDark);
    if (matByName.mat_mooring_iron) matByName.mat_mooring_iron.color.set(p.cleat);
    if (matByName.mat_marine_brass) matByName.mat_marine_brass.color.set(p.brass);
    if (matByName.mat_line_float) matByName.mat_line_float.color.set(p.floatBody);
    if (matByName.mat_beacon_band) {
      matByName.mat_beacon_band.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_band, gHex, 0.16);
      setNightEmissive(matByName.mat_beacon_band, gHex, 1.35);
    }
  });

  // 1. Weathered Pier Timber Deck Pad (cross-battens + 4 beveled planks + galvanized carriage bolts)
  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.battenH + 0.008 * S, L.deckD - 0.08 * S, 0.007 * S, 2, L.smoothK));
  for (const [bi, bx] of [-L.deckW * 0.34, L.deckW * 0.34].entries()) {
    const batten = markNamedPart(makeMesh(`pier_batten_${bi + 1}`, battenGeo, matWoodDark));
    batten.position.set(bx, L.battenH * 0.5, 0);
    animGroup.add(batten);
  }
  battenGeo.dispose();

  const plankCount = 4;
  const plankGap = 0.012 * S;
  const plankD = (L.deckD - plankGap * (plankCount - 1)) / plankCount;
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.005 * S], [0.012 * S, 0.011 * S], [0.005 * S, 0.014 * S], [0, 0.015 * S]
  ], lodSeg(10, 8)));

  let frontPlankMesh = null;
  for (let pi = 0; pi < plankCount; pi++) {
    const pLen = L.deckW - (pi % 2 === 0 ? 0.0 : 0.022 * S);
    const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(pLen, L.plankH, plankD, 0.009 * S, 2, L.smoothK));
    const pMesh = markNamedPart(makeMesh(`pier_plank_${pi + 1}`, pGeo, pi === 1 ? matWoodDark : matWood));
    const pz = -L.deckD * 0.5 + plankD * 0.5 + pi * (plankD + plankGap);
    pMesh.position.set((rand() - 0.5) * 0.010 * S, L.battenH + L.plankH * 0.5, pz);
    pMesh.rotation.y = (rand() - 0.5) * 0.016;
    animGroup.add(pMesh);
    pGeo.dispose();
    if (pi === plankCount - 1) frontPlankMesh = pMesh;

    for (const [si, sx] of [-L.deckW * 0.34, L.deckW * 0.34].entries()) {
      const bolt = makeMesh(`pier_bolt_${pi + 1}_${si + 1}`, boltGeo, matCleat);
      bolt.position.set(sx, L.deckTopY - 0.002 * S, pz);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // Stenciled Pier Berth Number Decal on Front Plank
  if (frontPlankMesh) {
    const matBerthDecal = makeCanvasDecal('mat_pier_berth_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F2E8D5';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F2E8D5';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BERTH 04', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 96, roughness: 0.84, metalness: 0.0 });
    mountSurfaceDecal('pier_berth_stencil', frontPlankMesh, matBerthDecal, [0.22 * S, 0.075 * S], {
      face: '+y',
      offsetUV: [-L.deckW * 0.24, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // Rear Brass Tie-Ring Anchor on -Z Plank Edge (back-3/4 visual interest)
  const ringPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.016 * S, 0.068 * S, 0.005 * S, 2, 2.4));
  const ringPlate = markNamedPart(makeMesh('pier_rear_ring_plate', ringPlateGeo, matCleat));
  ringPlate.position.set(L.coilCenterX - L.rCoil * 0.55, L.deckTopY + 0.005 * S, -L.deckD * 0.5 + plankD * 0.5);
  animGroup.add(ringPlate);
  ringPlateGeo.dispose();

  const ringLoopGeo = new THREE.TorusGeometry(0.028 * S, 0.0075 * S, lodSeg(8, 6), lodSeg(14, 10));
  const ringLoop = makeMesh('pier_rear_brass_ring', ringLoopGeo, matBrass);
  ringLoop.rotation.x = Math.PI * 0.32;
  ringLoop.position.set(L.coilCenterX - L.rCoil * 0.55, L.deckTopY + 0.022 * S, -L.deckD * 0.5 + plankD * 0.5 - 0.014 * S);
  animGroup.add(ringLoop);
  ringLoopGeo.dispose();

  // 2. Stacked Braided Rope Coil (continuous spiral turns + interlocking helical braid tracer strands)
  const coilPts = [];
  const coilRadii = [];
  const tracerPtsA = [];
  const tracerPtsB = [];
  const stepsPerTurn = lodSeg(26, 18);
  const totalSteps = L.coilTurns * stepsPerTurn;

  for (let i = 0; i <= totalSteps; i++) {
    const t = i / totalSteps;
    const turnIdx = t * L.coilTurns;
    const ang = turnIdx * Math.PI * 2.0 + 0.35;
    // Slight conical inward stack + organic radial settle
    const rCurr = L.rCoil * (1.0 - t * 0.14) + Math.sin(ang * 3.0) * 0.006 * S;
    const yCurr = L.deckTopY + L.rRope * 0.86 + turnIdx * (L.rRope * 1.44) + Math.cos(ang * 2.0) * 0.003 * S;
    const cx = L.coilCenterX + Math.cos(ang) * rCurr;
    const cz = L.coilCenterZ + Math.sin(ang) * rCurr;
    coilPts.push([cx, yCurr, cz]);
    // Subtle braided diamond-knot modulation along rope radius
    coilRadii.push(L.rRope * (0.96 + 0.08 * Math.sin(turnIdx * Math.PI * 16.0)));

    // Dual helical tracer flecks wrapping around the coil circumference
    const wrapAngA = turnIdx * Math.PI * 14.0;
    const wrapAngB = wrapAngA + Math.PI;
    const radialX = Math.cos(ang);
    const radialZ = Math.sin(ang);
    const offR = L.rRope * 0.72;
    tracerPtsA.push([
      cx + radialX * Math.cos(wrapAngA) * offR,
      yCurr + Math.sin(wrapAngA) * offR,
      cz + radialZ * Math.cos(wrapAngA) * offR
    ]);
    tracerPtsB.push([
      cx + radialX * Math.cos(wrapAngB) * offR,
      yCurr + Math.sin(wrapAngB) * offR,
      cz + radialZ * Math.cos(wrapAngB) * offR
    ]);
  }

  const mainCoilGeo = makeTaperedTube(coilPts, coilRadii, lodSeg(L.coilTurns * 28, L.coilTurns * 18), lodSeg(10, 8), {
    profile: 'round', capEnds: true
  });
  const mainCoilMesh = markNamedPart(makeMesh('braided_rope_coil', mainCoilGeo, matRope));
  animGroup.add(mainCoilMesh);
  mainCoilGeo.dispose();

  const tracerGeoA = makeTaperedTube(tracerPtsA, L.rTracer, lodSeg(L.coilTurns * 32, L.coilTurns * 20), lodSeg(6, 5), {
    profile: 'round', capEnds: true
  });
  const tracerMeshA = makeMesh('braid_tracer_strand_a', tracerGeoA, matTracer);
  animGroup.add(tracerMeshA);
  tracerGeoA.dispose();

  const tracerGeoB = makeTaperedTube(tracerPtsB, L.rTracer * 0.88, lodSeg(L.coilTurns * 32, L.coilTurns * 20), lodSeg(6, 5), {
    profile: 'round', capEnds: true
  });
  const tracerMeshB = makeMesh('braid_tracer_strand_b', tracerGeoB, matTracer);
  animGroup.add(tracerMeshB);
  tracerGeoB.dispose();

  // Leather Keeper Strap & Brass Buckle Cinching the Back-Left Stack
  const strapAng = Math.PI * 1.18;
  const strapCos = Math.cos(strapAng);
  const strapSin = Math.sin(strapAng);
  const strapInnerR = L.rCoil * 0.72;
  const strapOuterR = L.rCoil * 1.07;
  const strapBotY = L.deckTopY + 0.008 * S;
  const strapTopY = L.deckTopY + L.coilStackH + 0.010 * S;
  const strapPts = [
    [L.coilCenterX + strapCos * strapInnerR, strapBotY, L.coilCenterZ + strapSin * strapInnerR],
    [L.coilCenterX + strapCos * strapOuterR, strapBotY + 0.01 * S, L.coilCenterZ + strapSin * strapOuterR],
    [L.coilCenterX + strapCos * (strapOuterR + 0.012 * S), (strapBotY + strapTopY) * 0.5, L.coilCenterZ + strapSin * (strapOuterR + 0.012 * S)],
    [L.coilCenterX + strapCos * strapOuterR, strapTopY, L.coilCenterZ + strapSin * strapOuterR],
    [L.coilCenterX + strapCos * strapInnerR, strapTopY - 0.008 * S, L.coilCenterZ + strapSin * strapInnerR],
    [L.coilCenterX + strapCos * (strapInnerR - 0.012 * S), (strapBotY + strapTopY) * 0.5, L.coilCenterZ + strapSin * (strapInnerR - 0.012 * S)]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.018 * S, lodSeg(20, 14), 6, {
    profile: 'strap', aspect: 0.42, closed: true
  });
  const strapMesh = markNamedPart(makeMesh('coil_keeper_strap', strapGeo, matWhip));
  animGroup.add(strapMesh);
  strapGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, -0.020 * S], [0.024 * S, -0.020 * S], [0.024 * S, 0.020 * S], [-0.024 * S, 0.020 * S]],
    0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.005 * S, holes: [[[-0.014 * S, -0.010 * S], [0.014 * S, -0.010 * S], [0.014 * S, 0.010 * S], [-0.014 * S, 0.010 * S]]] }
  ));
  const buckleMesh = makeMesh('coil_keeper_buckle', buckleGeo, matBrass);
  buckleMesh.position.set(
    L.coilCenterX + strapCos * (strapInnerR + strapOuterR) * 0.5,
    strapTopY + 0.007 * S,
    L.coilCenterZ + strapSin * (strapInnerR + strapOuterR) * 0.5
  );
  buckleMesh.rotation.y = -strapAng;
  animGroup.add(buckleMesh);
  buckleGeo.dispose();

  // 3. Front Spliced Eye Loop, Whipped Throat Collar, Brass Thimble & Forged Shackle (+Z hero focal)
  const leadStart = coilPts[0];
  const throatX = L.coilCenterX + L.rCoil * 0.52;
  const throatZ = L.coilCenterZ + L.rCoil * 0.94;
  const eyeTipX = throatX + 0.105 * S;
  const eyeTipZ = throatZ + 0.145 * S;
  const eyeY = L.deckTopY + L.rRope * 0.85;

  const spliceLeadPts = [
    [leadStart[0], leadStart[1], leadStart[2]],
    [leadStart[0] + 0.02 * S, eyeY + 0.012 * S, throatZ - 0.06 * S],
    [throatX, eyeY, throatZ],
    [throatX + 0.088 * S, eyeY, throatZ + 0.042 * S],
    [eyeTipX, eyeY, eyeTipZ],
    [throatX + 0.015 * S, eyeY, throatZ + 0.125 * S],
    [throatX - 0.006 * S, eyeY, throatZ + 0.004 * S]
  ];
  const spliceGeo = makeTaperedTube(spliceLeadPts, L.rRope * 0.94, lodSeg(26, 18), lodSeg(9, 7), {
    profile: 'round', capEnds: true
  });
  const spliceMesh = markNamedPart(makeMesh('eye_splice_loop', spliceGeo, matRope));
  animGroup.add(spliceMesh);
  spliceGeo.dispose();

  // Ribbed Whipping Collar at Splice Throat
  const whipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.044 * S], [L.rRope * 1.18, -0.044 * S], [L.rRope * 1.28, -0.030 * S],
    [L.rRope * 1.22, -0.015 * S], [L.rRope * 1.28, 0.0], [L.rRope * 1.22, 0.015 * S],
    [L.rRope * 1.28, 0.030 * S], [L.rRope * 1.18, 0.044 * S], [0, 0.044 * S]
  ], lodSeg(14, 10)));
  const whipCollar = markNamedPart(makeMesh('splice_whip_collar', whipGeo, matWhip));
  whipCollar.position.set(throatX, eyeY, throatZ);
  whipCollar.rotation.set(Math.PI * 0.5, 0, -0.58);
  animGroup.add(whipCollar);

  // Inner Brass Nautical Thimble + Shackle Bow + Clevis Pin
  const thimblePts = [
    [throatX + 0.032 * S, eyeY, throatZ + 0.038 * S],
    [throatX + 0.072 * S, eyeY, throatZ + 0.062 * S],
    [eyeTipX - 0.022 * S, eyeY, eyeTipZ - 0.028 * S],
    [throatX + 0.038 * S, eyeY, throatZ + 0.102 * S],
    [throatX + 0.024 * S, eyeY, throatZ + 0.048 * S]
  ];
  const thimbleGeo = makeTaperedTube(thimblePts, 0.013 * S, lodSeg(18, 12), lodSeg(8, 6), {
    profile: 'd_trim', capEnds: true
  });
  const thimbleMesh = markNamedPart(makeMesh('brass_eye_thimble', thimbleGeo, matBrass));
  animGroup.add(thimbleMesh);
  thimbleGeo.dispose();

  const shackleBowPts = [
    [eyeTipX - 0.016 * S, eyeY + 0.016 * S, eyeTipZ - 0.008 * S],
    [eyeTipX + 0.032 * S, eyeY + 0.024 * S, eyeTipZ + 0.026 * S],
    [eyeTipX + 0.056 * S, eyeY + 0.004 * S, eyeTipZ + 0.052 * S],
    [eyeTipX + 0.030 * S, eyeY - 0.012 * S, eyeTipZ + 0.034 * S],
    [eyeTipX - 0.018 * S, eyeY - 0.008 * S, eyeTipZ + 0.004 * S]
  ];
  const shackleGeo = makeTaperedTube(shackleBowPts, 0.0105 * S, lodSeg(16, 12), lodSeg(8, 6), {
    profile: 'round', capEnds: true
  });
  const shackleMesh = markNamedPart(makeMesh('forged_brass_shackle', shackleGeo, matBrass));
  animGroup.add(shackleMesh);
  shackleGeo.dispose();

  const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S], [0.008 * S, -0.028 * S], [0.008 * S, 0.022 * S],
    [0.015 * S, 0.024 * S], [0.015 * S, 0.032 * S], [0, 0.032 * S]
  ], lodSeg(10, 8)));
  const shacklePin = makeMesh('shackle_clevis_pin', pinGeo, matCleat);
  shacklePin.position.set(eyeTipX - 0.015 * S, eyeY + 0.004 * S, eyeTipZ - 0.002 * S);
  animGroup.add(shacklePin);
  pinGeo.dispose();

  // 4. Bitter End with Whipping + Buoyant Harbor Night-Marker Float (-X asymmetric accent)
  const topEnd = coilPts[coilPts.length - 1];
  const bitterX = L.coilCenterX - L.rCoil * 0.96;
  const bitterZ = L.coilCenterZ + L.rCoil * 0.48;
  const bitterPts = [
    [topEnd[0], topEnd[1], topEnd[2]],
    [L.coilCenterX - L.rCoil * 0.58, topEnd[1] * 0.72 + L.deckTopY * 0.28, L.coilCenterZ + L.rCoil * 0.32],
    [bitterX + 0.08 * S, eyeY + 0.018 * S, bitterZ - 0.04 * S],
    [bitterX - 0.035 * S, eyeY + 0.008 * S, bitterZ + 0.048 * S]
  ];
  const bitterGeo = makeTaperedTube(bitterPts, [L.rRope * 0.96, L.rRope * 0.92, L.rRope * 0.88, L.rRope * 0.78], lodSeg(18, 12), lodSeg(8, 6), {
    profile: 'round', capEnds: true
  });
  const bitterMesh = markNamedPart(makeMesh('bitter_end_tail', bitterGeo, matRope));
  animGroup.add(bitterMesh);
  bitterGeo.dispose();

  const bitterWhip = makeMesh('bitter_end_whip', whipGeo, matWhip);
  bitterWhip.position.set(bitterX - 0.028 * S, eyeY + 0.008 * S, bitterZ + 0.042 * S);
  bitterWhip.rotation.set(Math.PI * 0.5, 0, 0.72);
  bitterWhip.scale.set(0.82, 0.76, 0.82);
  animGroup.add(bitterWhip);
  whipGeo.dispose();

  // Buoyant Harbor Line Float with Localized Glow Band (Day/Night Affordance)
  const floatPosX = bitterX + 0.055 * S;
  const floatPosY = eyeY + 0.016 * S;
  const floatPosZ = bitterZ - 0.016 * S;
  const floatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.058 * S], [0.028 * S, -0.056 * S], [0.046 * S, -0.036 * S],
    [0.050 * S, 0.0], [0.046 * S, 0.036 * S], [0.028 * S, 0.056 * S], [0, 0.058 * S]
  ], lodSeg(14, 10)));
  const floatMesh = markNamedPart(makeMesh('harbor_marker_float', floatGeo, matFloat));
  floatMesh.position.set(floatPosX, floatPosY, floatPosZ);
  floatMesh.rotation.set(Math.PI * 0.5, 0, 0.72);
  animGroup.add(floatMesh);
  floatGeo.dispose();

  const glowBandGeo = makeLatheProfile([
    [0, -0.016 * S], [0.0525 * S, -0.016 * S], [0.0545 * S, 0.0], [0.0525 * S, 0.016 * S], [0, 0.016 * S]
  ], lodSeg(14, 10));
  const glowBandMesh = markNamedPart(makeMesh('float_beacon_band', glowBandGeo, matGlow, false));
  glowBandMesh.position.set(floatPosX, floatPosY, floatPosZ);
  glowBandMesh.rotation.set(Math.PI * 0.5, 0, 0.72);
  animGroup.add(glowBandMesh);
  glowBandGeo.dispose();

  // 5. Optional Cast-Iron Horn Mooring Cleat + Figure-Eight Locking Turn (hasMooringCleat)
  if (hasMooringCleat) {
    const cleatBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.044 * S, -0.072 * S], [0.044 * S, -0.072 * S], [0.056 * S, 0], [0.044 * S, 0.072 * S], [-0.044 * S, 0.072 * S], [-0.056 * S, 0]],
      0.022 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 }
    ));
    const cleatBase = markNamedPart(makeMesh('mooring_cleat_base', cleatBaseGeo, matCleat));
    cleatBase.position.set(L.cleatX, L.deckTopY + 0.008 * S, L.cleatZ);
    animGroup.add(cleatBase);
    cleatBaseGeo.dispose();

    const cleatTopY = L.deckTopY + 0.118 * S;
    for (const [ci, czOff] of [-0.034 * S, 0.034 * S].entries()) {
      const stanchion = makeStrutBetween(
        `cleat_stanchion_${ci + 1}`,
        [L.cleatX, L.deckTopY + 0.012 * S, L.cleatZ + czOff],
        [L.cleatX, cleatTopY - 0.008 * S, L.cleatZ + czOff * 0.85],
        [0.019 * S, 0.016 * S],
        matCleat,
        { embed: 0.012 * S, radialSeg: lodSeg(10, 8), parent: animGroup }
      );
      markNamedPart(stanchion);
    }

    const hornPts = [
      [L.cleatX, cleatTopY + 0.012 * S, L.cleatZ - 0.145 * S],
      [L.cleatX, cleatTopY + 0.002 * S, L.cleatZ - 0.068 * S],
      [L.cleatX, cleatTopY, L.cleatZ],
      [L.cleatX, cleatTopY + 0.002 * S, L.cleatZ + 0.068 * S],
      [L.cleatX, cleatTopY + 0.012 * S, L.cleatZ + 0.145 * S]
    ];
    const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      hornPts,
      [0.012 * S, 0.024 * S, 0.026 * S, 0.024 * S, 0.012 * S],
      lodSeg(18, 12), lodSeg(10, 8),
      { profile: 'd_trim', capEnds: true }
    ));
    const cleatHorns = markNamedPart(makeMesh('mooring_cleat_horns', hornGeo, matCleat));
    animGroup.add(cleatHorns);
    hornGeo.dispose();

    const cleatBoltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S], [0.006 * S, 0.012 * S], [0, 0.012 * S]
    ], 6));
    for (const [bi, bxOff, bzOff] of [[1, -0.024, -0.044], [2, 0.024, -0.044], [3, -0.024, 0.044], [4, 0.024, 0.044]]) {
      const cBolt = makeMesh(`cleat_bolt_${bi}`, cleatBoltGeo, matBrass);
      cBolt.position.set(L.cleatX + bxOff * S, L.deckTopY + 0.018 * S, L.cleatZ + bzOff * S);
      animGroup.add(cBolt);
    }
    cleatBoltGeo.dispose();

    // Locking Hitch Lead from Coil Outer Wall around Cleat Stanchions
    const hitchPts = [
      [L.coilCenterX + L.rCoil * 0.92, L.deckTopY + L.rRope * 2.1, L.coilCenterZ - L.rCoil * 0.30],
      [L.cleatX - 0.046 * S, L.deckTopY + 0.056 * S, L.cleatZ + 0.048 * S],
      [L.cleatX + 0.038 * S, L.deckTopY + 0.064 * S, L.cleatZ + 0.052 * S],
      [L.cleatX + 0.042 * S, L.deckTopY + 0.074 * S, L.cleatZ - 0.048 * S],
      [L.cleatX - 0.036 * S, L.deckTopY + 0.082 * S, L.cleatZ - 0.054 * S],
      [L.cleatX - 0.042 * S, L.deckTopY + 0.064 * S, L.cleatZ + 0.012 * S]
    ];
    const hitchGeo = makeTaperedTube(hitchPts, L.rRope * 0.80, lodSeg(22, 16), lodSeg(8, 6), {
      profile: 'round', capEnds: true
    });
    const hitchMesh = markNamedPart(makeMesh('cleat_locking_hitch', hitchGeo, matRope));
    animGroup.add(hitchMesh);
    hitchGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [L.coilCenterX, L.deckTopY + L.coilStackH, L.coilCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [eyeTipX + 0.035 * S, eyeY + 0.012 * S, eyeTipZ + 0.035 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('slot_2', animGroup, [L.cleatX, L.deckTopY + (hasMooringCleat ? 0.145 * S : 0.01 * S), L.cleatZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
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