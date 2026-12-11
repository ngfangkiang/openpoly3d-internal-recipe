// Asset: steel_i_beam_pile | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stacked structural steel I-beam pile on timber dunnage sleepers with tension straps, rigging shackles & warning beacon.

export const meta = {
  id: 'steel_i_beam_pile',
  name: 'Steel I-Beam Pile',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'resource_pile', 'crane_liftable', 'customizable_colorway'],
  sceneTags: ['construction', 'steel', 'ibeam', 'industrial', 'metal', 'resource', 'pile', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of upper I-beam tier for stacking crates, toolboxes, or extra materials',
    front_entry: 'Front approach anchor facing +Z for forklift or worker access',
    crane_hook_l: 'Left rigging shackle eye for overhead crane hoist hook attachment',
    crane_hook_r: 'Right rigging shackle eye for overhead crane hoist hook attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'primer_red',
      options: ['primer_red', 'galvanized_steel', 'hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamLength: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.6,
      max: 2.8,
      step: 0.2
    },
    stackTiers: {
      type: 'select',
      group: 'structure',
      default: 'two_tier',
      options: ['single_row', 'two_tier', 'pyramid_three']
    },
    hasRiggingAndBeacon: {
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
      label: 'Primer Red Two-Tier Stack',
      values: { colorway: 'primer_red', accentColor: '', beamLength: 2.2, stackTiers: 'two_tier', hasRiggingAndBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Galvanized Single Row',
      values: { colorway: 'galvanized_steel', accentColor: '', beamLength: 1.6, stackTiers: 'single_row', hasRiggingAndBeacon: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Hazard Pyramid Stack',
      values: { colorway: 'hazard_yellow', accentColor: '', beamLength: 2.8, stackTiers: 'pyramid_three', hasRiggingAndBeacon: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Site Warning Stack',
      values: { colorway: 'primer_red', accentColor: '#FF9E2C', beamLength: 2.4, stackTiers: 'two_tier', hasRiggingAndBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unrigged Galvanized Pyramid',
      values: { colorway: 'galvanized_steel', accentColor: '#00E5FF', beamLength: 2.0, stackTiers: 'pyramid_three', hasRiggingAndBeacon: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'construction_wooden_pallet',
    'steel_rebar_bundle',
    'industrial_tool_chest',
    'hazard_safety_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['primer_red', 'galvanized_steel', 'hazard_yellow'], 'primer_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamLength = clamp(options.beamLength, 1.6, 2.8, 2.2);
  const stackTiers = pick(options.stackTiers, ['single_row', 'two_tier', 'pyramid_three'], 'two_tier');
  const hasRiggingAndBeacon = options.hasRiggingAndBeacon !== undefined ? Boolean(options.hasRiggingAndBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamLength, stackTiers, hasRiggingAndBeacon, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    roleHint: 'industrial_heavy_hazard',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    primer_red:       { beam: '#A84232', cutSteel: '#B8C4D0', strap: '#38404A', wood: '#9C6B3F', sling: '#E69A28', beacon: '#FF9E2C' },
    galvanized_steel: { beam: '#8D9CAA', cutSteel: '#C8D3DF', strap: '#343B44', wood: '#8B6640', sling: '#2F6FD6', beacon: '#00E5FF' },
    hazard_yellow:    { beam: '#D49A2A', cutSteel: '#B4C0CC', strap: '#2E343C', wood: '#6E4C2E', sling: '#C93B4B', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.primer_red;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const tierCount = stackTiers === 'single_row' ? 1 : (stackTiers === 'two_tier' ? 2 : 3);
  const beamLen = beamLength * S;
  const beamH = 0.21 * S;
  const flangeW = 0.175 * S;
  const flangeT = 0.032 * S;
  const webT = 0.038 * S;
  const beamGapZ = 0.022 * S;
  const beamStepZ = flangeW + beamGapZ;
  const tier1SpanZ = 3 * flangeW + 2 * beamGapZ;
  const tier2SpanZ = 2 * flangeW + beamGapZ;

  const dunnageH = 0.095 * S;
  const dunnageW = 0.135 * S;
  const dunnageD = tier1SpanZ + 0.18 * S;
  const dunnageX = beamLen * 0.34;
  const strapX = beamLen * 0.22;

  const battenH = 0.046 * S;
  const battenW = 0.092 * S;

  const tier1Y = dunnageH + beamH * 0.5 - 0.004 * S;
  const batten1Y = tier1Y + beamH * 0.5 + battenH * 0.5 - 0.004 * S;
  const tier2Y = batten1Y + battenH * 0.5 + beamH * 0.5 - 0.004 * S;
  const batten2Y = tier2Y + beamH * 0.5 + battenH * 0.5 - 0.004 * S;
  const tier3Y = batten2Y + battenH * 0.5 + beamH * 0.5 - 0.004 * S;

  const topBeamCenterY = tierCount === 1 ? tier1Y : (tierCount === 2 ? tier2Y : tier3Y);
  const topBeamTopY = topBeamCenterY + beamH * 0.5;
  const topSpanZ = tierCount === 1 ? tier1SpanZ : (tierCount === 2 ? tier2SpanZ : flangeW);

  const L = strictLayout({
    S, tierCount, beamLen, beamH, flangeW, flangeT, webT, beamGapZ, beamStepZ,
    tier1SpanZ, tier2SpanZ, dunnageH, dunnageW, dunnageD, dunnageX, strapX,
    battenH, battenW, tier1Y, batten1Y, tier2Y, batten2Y, tier3Y,
    topBeamCenterY, topBeamTopY, topSpanZ
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const matBeam = makeMat('mat_beam_steel', 'primary_surface', {
    color: pal.beam, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.78,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteelTrim = makeMat('mat_steel_trim', 'metal_hardware', {
    color: pal.cutSteel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: 'subtle'
  });
  const matStrap = makeMat('mat_strap_iron', 'secondary_trim', {
    color: pal.strap, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84,
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_dunnage_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.84, metalness: 0.02,
    microKind: 'wood', weathering: 'subtle'
  });
  const matSling = makeMat('mat_sling_accent', 'cloth_accent', {
    color: pal.sling, roughness: 0.72, metalness: 0.04,
    microKind: 'cloth'
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: beaconHex, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.48, depthWrite: false
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.primer_red;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_beam_steel) matByName.mat_beam_steel.color.set(p.beam);
    if (matByName.mat_steel_trim) matByName.mat_steel_trim.color.set(p.cutSteel);
    if (matByName.mat_strap_iron) matByName.mat_strap_iron.color.set(p.strap);
    if (matByName.mat_dunnage_wood) matByName.mat_dunnage_wood.color.set(p.wood);
    if (matByName.mat_sling_accent) matByName.mat_sling_accent.color.set(p.sling);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(bHex);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.16);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.65);
    }
  });

  // 1. Timber Dunnage Sleepers & Locking Chocks
  const sleeperGeo = makeRoundedBox(L.dunnageW, L.dunnageH, L.dunnageD, 0.014 * S, 2, smoothVal);
  const chockW = 0.072 * S;
  const chockH = 0.058 * S;
  const chockGeo = makeBeveledExtrude(
    [[-chockW * 0.5, 0], [chockW * 0.5, 0], [-chockW * 0.5, chockH]],
    L.dunnageW * 0.78, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  );
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.014 * S, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx < 0 ? 'l' : 'r';
    const sleeper = markNamedPart(makeMesh(`dunnage_sleeper_${sideTag}`, sleeperGeo, matWood));
    sleeper.position.set(sx * L.dunnageX, L.dunnageH * 0.5, 0);
    animGroup.add(sleeper);

    for (const sz of [-1, 1]) {
      const endTag = sz > 0 ? 'f' : 'b';
      const chock = makeMesh(`dunnage_chock_${sideTag}_${endTag}`, chockGeo, matWood);
      chock.position.set(sx * L.dunnageX, L.dunnageH - 0.006 * S, sz * (L.tier1SpanZ * 0.5 + chockW * 0.52));
      if (sz < 0) chock.rotation.y = Math.PI;
      animGroup.add(chock);

      const nail = makeMesh(`dunnage_bolt_${sideTag}_${endTag}`, boltGeo, matStrap);
      nail.position.set(sx * L.dunnageX, L.dunnageH + 0.012 * S, sz * (L.tier1SpanZ * 0.5 + chockW * 0.76));
      animGroup.add(nail);
    }
  }
  sleeperGeo.dispose();
  chockGeo.dispose();

  // 2. Structural Steel I-Beams (Tier 1, Optional Tier 2 & Tier 3)
  const hw = L.flangeW * 0.5;
  const hh = L.beamH * 0.5;
  const ft = L.flangeT;
  const wt = L.webT * 0.5;
  const iBeamProfile = [
    [-hw, -hh], [hw, -hh], [hw, -hh + ft], [wt, -hh + ft],
    [wt, hh - ft], [hw, hh - ft], [hw, hh], [-hw, hh],
    [-hw, hh - ft], [-wt, hh - ft], [-wt, -hh + ft], [-hw, -hh + ft]
  ];
  const iBeamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(iBeamProfile, L.beamLen, 0.006 * S, {
    axis: 'x', cornerRadius: 0.004 * S, cornerSegments: 2, bevelSegments: 2
  }));

  const webH = L.beamH - 2 * L.flangeT - 0.008 * S;
  const stiffenerD = (L.flangeW - L.webT) * 0.42;
  const stiffenerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, webH, stiffenerD, 0.004 * S, 1, 2.8));

  let frontBottomBeam = null;
  let backBottomBeam = null;

  const tier1Zs = [-L.beamStepZ, 0, L.beamStepZ];
  for (const [idx, bz] of tier1Zs.entries()) {
    const xJitter = (rand() - 0.5) * 0.045 * S;
    const beam = markNamedPart(makeMesh(`ibeam_t1_${idx + 1}`, iBeamGeo, matBeam));
    beam.position.set(xJitter, L.tier1Y, bz);
    animGroup.add(beam);
    if (idx === 2) frontBottomBeam = beam;
    if (idx === 0) backBottomBeam = beam;

    if (idx === 0 || idx === 2) {
      const faceSign = idx === 2 ? 1 : -1;
      for (const [si, sx] of [-0.38, 0, 0.38].entries()) {
        const gusset = makeMesh(`ibeam_t1_gusset_${idx + 1}_${si + 1}`, stiffenerGeo, matSteelTrim);
        gusset.position.set(xJitter + sx * L.beamLen, L.tier1Y, bz + faceSign * (wt + stiffenerD * 0.45));
        animGroup.add(gusset);
      }
    }
  }

  if (L.tierCount >= 2) {
    const batten1Geo = makeRoundedBox(L.battenW, L.battenH, L.tier2SpanZ + 0.12 * S, 0.009 * S, 1, smoothVal);
    for (const sx of [-1, 1]) {
      const batten = markNamedPart(makeMesh(`spacer_batten_t1_${sx < 0 ? 'l' : 'r'}`, batten1Geo, matWood));
      batten.position.set(sx * L.dunnageX, L.batten1Y, 0);
      animGroup.add(batten);
    }
    batten1Geo.dispose();

    const tier2Zs = [-L.beamStepZ * 0.5, L.beamStepZ * 0.5];
    for (const [idx, bz] of tier2Zs.entries()) {
      const xJitter = (rand() - 0.5) * 0.045 * S;
      const beam = markNamedPart(makeMesh(`ibeam_t2_${idx + 1}`, iBeamGeo, matBeam));
      beam.position.set(xJitter, L.tier2Y, bz);
      animGroup.add(beam);

      const faceSign = idx === 1 ? 1 : -1;
      for (const [si, sx] of [-0.30, 0.30].entries()) {
        const gusset = makeMesh(`ibeam_t2_gusset_${idx + 1}_${si + 1}`, stiffenerGeo, matSteelTrim);
        gusset.position.set(xJitter + sx * L.beamLen, L.tier2Y, bz + faceSign * (wt + stiffenerD * 0.45));
        animGroup.add(gusset);
      }
    }
  }

  if (L.tierCount >= 3) {
    const batten2Geo = makeRoundedBox(L.battenW, L.battenH, L.flangeW + 0.14 * S, 0.009 * S, 1, smoothVal);
    for (const sx of [-1, 1]) {
      const batten = markNamedPart(makeMesh(`spacer_batten_t2_${sx < 0 ? 'l' : 'r'}`, batten2Geo, matWood));
      batten.position.set(sx * L.dunnageX, L.batten2Y, 0);
      animGroup.add(batten);
    }
    batten2Geo.dispose();

    const topBeam = markNamedPart(makeMesh('ibeam_t3_1', iBeamGeo, matBeam));
    topBeam.position.set((rand() - 0.5) * 0.03 * S, L.tier3Y, 0);
    animGroup.add(topBeam);

    for (const faceSign of [-1, 1]) {
      for (const [si, sx] of [-0.28, 0.28].entries()) {
        const gusset = makeMesh(`ibeam_t3_gusset_${faceSign > 0 ? 'f' : 'b'}_${si + 1}`, stiffenerGeo, matSteelTrim);
        gusset.position.set(topBeam.position.x + sx * L.beamLen, L.tier3Y, faceSign * (wt + stiffenerD * 0.45));
        animGroup.add(gusset);
      }
    }
  }
  iBeamGeo.dispose();
  stiffenerGeo.dispose();

  // 3. Heavy Steel Perimeter Tension Straps & Crimp Buckles
  const strapBotY = L.dunnageH - 0.004 * S;
  const strapTopY = L.topBeamTopY + 0.011 * S;
  const strapOuterZ = L.tier1SpanZ * 0.5 + 0.014 * S;
  const strapTopZ = L.topSpanZ * 0.5 + 0.014 * S;
  const strapMidY = L.tier1Y + L.beamH * 0.5 + 0.010 * S;

  const strapPts = L.tierCount === 1
    ? [
      [0, strapBotY, -strapOuterZ],
      [0, strapBotY, strapOuterZ],
      [0, strapTopY, strapOuterZ],
      [0, strapTopY, -strapOuterZ]
    ]
    : [
      [0, strapBotY, -strapOuterZ],
      [0, strapBotY, strapOuterZ],
      [0, strapMidY, strapOuterZ],
      [0, strapTopY, strapTopZ],
      [0, strapTopY, -strapTopZ],
      [0, strapMidY, -strapOuterZ]
    ];

  const rStrap = 0.018 * S;
  const strapGeo = makeTaperedTube(strapPts, rStrap, 28, 8, {
    closed: true, profile: 'strap', aspect: 0.28, normalHint: [1, 0, 0]
  });
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.022 * S, 0.072 * S, 0.005 * S, 1, 2.8));
  const frontClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.064 * S, 0.022 * S, 0.005 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const sideTag = sx < 0 ? 'l' : 'r';
    const strapMesh = markNamedPart(makeMesh(`tension_strap_${sideTag}`, strapGeo, matStrap));
    strapMesh.position.set(sx * L.strapX, 0, 0);
    animGroup.add(strapMesh);

    const topBuckle = makeMesh(`strap_buckle_top_${sideTag}`, buckleGeo, matSteelTrim);
    topBuckle.position.set(sx * L.strapX, strapTopY + 0.005 * S, 0);
    animGroup.add(topBuckle);

    const frontClip = makeMesh(`strap_clip_front_${sideTag}`, frontClipGeo, matSteelTrim);
    frontClip.position.set(sx * L.strapX, L.tier1Y, strapOuterZ + 0.005 * S);
    animGroup.add(frontClip);
  }
  strapGeo.dispose();
  buckleGeo.dispose();
  frontClipGeo.dispose();

  // 4. Spec Stencil Plate & Decals (Front +Z and Back -Z)
  const plateW = 0.34 * S;
  const plateH = 0.12 * S;
  const plateD = 0.016 * S;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.004 * S, 1, 2.8));

  const frontPlate = markNamedPart(makeMesh('spec_plate_front', plateGeo, matStrap));
  frontPlate.position.set(-L.beamLen * 0.06, L.tier1Y, L.tier1SpanZ * 0.5 - 0.004 * S);
  animGroup.add(frontPlate);

  const backPlate = markNamedPart(makeMesh('spec_plate_back', plateGeo, matStrap));
  backPlate.position.set(L.beamLen * 0.08, L.tier1Y, -L.tier1SpanZ * 0.5 + 0.004 * S);
  animGroup.add(backPlate);
  plateGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_ibeam_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A822';
    ctx2d.fillRect(0, 0, w, 18);
    ctx2d.fillRect(0, h - 18, w, 18);
    ctx2d.fillStyle = '#1E2228';
    for (let x = -24; x < w + 24; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 14, 0); ctx2d.lineTo(x + 4, 18); ctx2d.lineTo(x - 10, 18);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 18); ctx2d.lineTo(x + 14, h - 18); ctx2d.lineTo(x + 4, h); ctx2d.lineTo(x - 10, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STEEL I-BEAM', w * 0.5, h * 0.42, w - 24);
    ctx2d.fillStyle = '#E6A822';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('GRADE A992 · 1.8T', w * 0.5, h * 0.68, w - 24);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.15 });

  mountSurfaceDecal('stencil_decal_front', frontPlate, matStencilDecal, [plateW * 0.92, plateH * 0.88], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });
  mountSurfaceDecal('stencil_decal_back', backPlate, matStencilDecal, [plateW * 0.92, plateH * 0.88], {
    face: '-z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 5. Optional Crane Rigging Shackles, Asymmetric Warning Beacon & Marker Can
  if (hasRiggingAndBeacon) {
    const shackleArcPts = [
      [0, 0, -0.028 * S],
      [0, 0.048 * S, -0.036 * S],
      [0, 0.088 * S, -0.020 * S],
      [0, 0.102 * S, 0],
      [0, 0.088 * S, 0.020 * S],
      [0, 0.048 * S, 0.036 * S],
      [0, 0, 0.028 * S]
    ];
    const rShackle = 0.012 * S;
    const shackleGeo = bakeConvexEdgeHighlight(makeTaperedTube(shackleArcPts, rShackle, 16, 8, {
      profile: 'round', capEnds: true
    }));
    const pinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.095 * S, 8);
    pinGeo.rotateX(Math.PI * 0.5);
    const slingCollarGeo = makeRoundedBox(0.044 * S, 0.026 * S, 0.068 * S, 0.008 * S, 1, 2.4);

    for (const sx of [-1, 1]) {
      const sideTag = sx < 0 ? 'l' : 'r';
      const baseY = strapTopY + 0.012 * S;

      const slingCollar = makeMesh(`rigging_sling_collar_${sideTag}`, slingCollarGeo, matSling);
      slingCollar.position.set(sx * L.strapX, baseY + 0.004 * S, 0);
      animGroup.add(slingCollar);

      const shackle = markNamedPart(makeMesh(`rigging_shackle_${sideTag}`, shackleGeo, matSteelTrim));
      shackle.position.set(sx * L.strapX, baseY + 0.010 * S, 0);
      animGroup.add(shackle);

      const pin = makeMesh(`rigging_pin_${sideTag}`, pinGeo, matStrap);
      pin.position.set(sx * L.strapX, baseY + 0.012 * S, 0);
      animGroup.add(pin);
    }
    shackleGeo.dispose();
    pinGeo.dispose();
    slingCollarGeo.dispose();

    // Asymmetric Magnetic Clip-On Warning Beacon on Top-Right Beam End
    const beaconX = L.beamLen * 0.40;
    const beaconZ = L.tierCount === 2 ? L.beamStepZ * 0.5 : (L.tierCount === 1 ? L.beamStepZ : 0);
    const beaconBaseY = L.topBeamTopY;

    const beaconBaseH = 0.036 * S;
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.108 * S, beaconBaseH, 0.108 * S, 0.012 * S, 1, 2.6));
    const beaconBase = markNamedPart(makeMesh('warning_beacon_base', beaconBaseGeo, matStrap));
    beaconBase.position.set(beaconX, beaconBaseY + beaconBaseH * 0.5 - 0.004 * S, beaconZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const rBeacon = 0.038 * S;
    const domeH = 0.088 * S;
    const domeProfile = [
      [0, 0],
      [rBeacon * 1.05, 0],
      [rBeacon * 1.02, domeH * 0.35],
      [rBeacon * 0.88, domeH * 0.72],
      [rBeacon * 0.52, domeH * 0.94],
      [0, domeH]
    ];
    const domeGeo = makeLatheProfile(domeProfile, 16);
    const domeMesh = markNamedPart(makeMesh('warning_beacon_dome', domeGeo, matBeaconGlass, false));
    domeMesh.position.set(beaconX, beaconBaseY + beaconBaseH - 0.006 * S, beaconZ);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const coreGeo = new THREE.CylinderGeometry(rBeacon * 0.42, rBeacon * 0.48, domeH * 0.62, 10);
    const coreMesh = markNamedPart(makeMesh('warning_beacon_core', coreGeo, matBeaconCore, false));
    coreMesh.position.set(beaconX, beaconBaseY + beaconBaseH + domeH * 0.34 - 0.006 * S, beaconZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const capGeo = new THREE.CylinderGeometry(rBeacon * 0.58, rBeacon * 0.64, 0.014 * S, 12);
    const capMesh = makeMesh('warning_beacon_cap', capGeo, matStrap);
    capMesh.position.set(beaconX, beaconBaseY + beaconBaseH + domeH - 0.008 * S, beaconZ);
    animGroup.add(capMesh);
    capGeo.dispose();

    for (const [ci, ang] of [0.4, 2.5, 4.6].entries()) {
      const rx = Math.cos(ang) * (rBeacon + 0.008 * S);
      const rz = Math.sin(ang) * (rBeacon + 0.008 * S);
      makeStrutBetween(
        `beacon_guard_${ci + 1}`,
        [beaconX + rx, beaconBaseY + beaconBaseH - 0.006 * S, beaconZ + rz],
        [beaconX + rx * 0.65, beaconBaseY + beaconBaseH + domeH - 0.010 * S, beaconZ + rz * 0.65],
        0.0045 * S, matSteelTrim, { embed: 0.005 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Asymmetric Site Marking Spray Can resting on Left-Front Sleeper Tail
    const canX = -L.dunnageX - 0.012 * S;
    const canZ = L.tier1SpanZ * 0.5 + 0.055 * S;
    const canH = 0.115 * S;
    const rCan = 0.024 * S;
    const canProfile = [
      [0, 0], [rCan, 0], [rCan, canH * 0.72], [rCan * 0.72, canH * 0.84],
      [rCan * 0.72, canH], [0, canH]
    ];
    const canGeo = makeLatheProfile(canProfile, 12);
    const canMesh = markNamedPart(makeMesh('site_marker_can', canGeo, matSling));
    canMesh.position.set(canX, L.dunnageH - 0.004 * S, canZ);
    animGroup.add(canMesh);
    canGeo.dispose();
  }
  boltGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.topBeamTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.dunnageD * 0.5 + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('crane_hook_l', animGroup, [-L.strapX, strapTopY + 0.105 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'vfx_status']
  });
  addSocket('crane_hook_r', animGroup, [L.strapX, strapTopY + 0.105 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_ibeam_pile',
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