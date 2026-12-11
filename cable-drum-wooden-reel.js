// Asset: cable_drum_wooden_reel | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized heavy wooden cable drum reel with ribbed wound cable coils, steel rim bands,
// bolted hubs, stencil decals, payout lead connector, and toggleable steel A-frame pay-off cradle or timber wheel chocks.

export const meta = {
  id: 'cable_drum_wooden_reel',
  name: 'Cable Drum Wooden Reel',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'rotatable_reel', 'cable_source', 'customizable_colorway'],
  sceneTags: ['cable', 'drum', 'wooden', 'reel', 'industrial', 'construction', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crest of the cable drum flange for stacking tools, crates, or work lamps',
    port_a: 'Front cable payout connector anchor for linking power lines or industrial hoses',
    interior_socket: 'Center axle hub bore for mounting lifting shafts or winch hooks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_copper',
      options: ['pine_copper', 'weathered_oak', 'hazard_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.76,
      max: 1.48,
      step: 0.06
    },
    cableFillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.25,
      max: 0.95,
      step: 0.05
    },
    hasPayoffStand: {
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
      label: 'Pine Reel on Steel Cradle',
      values: { colorway: 'pine_copper', accentColor: '', drumDiameter: 1.12, cableFillRatio: 0.78, hasPayoffStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Low-Spool Chocked Reel',
      values: { colorway: 'weathered_oak', accentColor: '', drumDiameter: 0.76, cableFillRatio: 0.30, hasPayoffStand: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Industrial High-Capacity Drum',
      values: { colorway: 'hazard_industrial', accentColor: '', drumDiameter: 1.48, cableFillRatio: 0.95, hasPayoffStand: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night-Shift Powered Reel',
      values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', drumDiameter: 1.18, cableFillRatio: 0.80, hasPayoffStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Floor-Chocked Weathered Oak Drum',
      values: { colorway: 'weathered_oak', accentColor: '#00E5FF', drumDiameter: 1.24, cableFillRatio: 0.50, hasPayoffStand: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'construction_wooden_pallet',
    'industrial_tool_chest',
    'portable_work_floodlight',
    'steel_pipe_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_copper', 'weathered_oak', 'hazard_industrial'], 'pine_copper');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumDiameter = clamp(options.drumDiameter, 0.76, 1.48, 1.12);
  const cableFillRatio = clamp(options.cableFillRatio, 0.25, 0.95, 0.78);
  const hasPayoffStand = options.hasPayoffStand !== undefined ? Boolean(options.hasPayoffStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumDiameter, cableFillRatio, hasPayoffStand, nightMode, scale: scaleVal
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
    pine_copper: {
      wood: '#B4804A',
      woodDark: '#7C522B',
      cable: '#2E343E',
      frame: '#49535F',
      metal: '#B8C4D0',
      copper: '#D87A3C',
      beacon: '#FF9E2C'
    },
    weathered_oak: {
      wood: '#8D6744',
      woodDark: '#5D4128',
      cable: '#B84632',
      frame: '#3B424B',
      metal: '#C7A156',
      copper: '#E09248',
      beacon: '#00E5FF'
    },
    hazard_industrial: {
      wood: '#C2964A',
      woodDark: '#6B4E2B',
      cable: '#252A32',
      frame: '#D99E26',
      metal: '#B5C1CD',
      copper: '#D4763B',
      beacon: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_copper;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rFlange = (drumDiameter * 0.5) * S;
  const rimThick = 0.010 * S;
  const rRimOuter = rFlange + rimThick;
  const drumWidth = drumDiameter * 0.64 * S;
  const flangeThick = clamp(drumDiameter * 0.068, 0.052, 0.095, 0.072) * S;
  const innerSpan = drumWidth - flangeThick * 2;
  const rCore = rFlange * 0.44;
  const rCableOuter = rCore + (rFlange * 0.89 - rCore) * cableFillRatio;
  const rHubPlate = rFlange * 0.25;
  const rAxle = rFlange * 0.074;
  const rBolt = 0.015 * S;
  const rCableLead = clamp(innerSpan * 0.044, 0.018 * S, 0.032 * S, 0.024 * S);
  const standLift = hasPayoffStand ? 0.088 * S : 0;
  const drumCenterY = rRimOuter + standLift;
  const flangeCenterX = innerSpan * 0.5 + flangeThick * 0.5;
  const flangeOuterX = drumWidth * 0.5;
  const standHalfX = flangeOuterX + 0.086 * S;
  const standSkidH = 0.048 * S;
  const standSkidW = 0.068 * S;
  const standHalfZ = rRimOuter * 0.88;
  const smoothness = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, rFlange, rimThick, rRimOuter, drumWidth, flangeThick, innerSpan,
    rCore, rCableOuter, rHubPlate, rAxle, rBolt, rCableLead,
    standLift, drumCenterY, flangeCenterX, flangeOuterX,
    standHalfX, standSkidH, standSkidW, standHalfZ, smoothness
  });

  const matWood = makeMat('mat_drum_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', aoAxis: 'radial_y'
  });
  const matWoodDark = makeMat('mat_drum_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_y'
  });
  const matChockWood = makeMat('mat_chock_wood', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood'
  });
  const matCable = makeMat('mat_cable_jacket', 'secondary_trim', {
    color: pal.cable, roughness: 0.54, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matFrame = makeMat('mat_steel_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matHardware = makeMat('mat_metal_hardware', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matCopper = makeMat('mat_copper_core', 'metal_hardware', {
    color: pal.copper, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBeacon = makeMat('mat_beacon_led', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_copper;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_drum_wood) matByName.mat_drum_wood.color.set(p.wood);
    if (matByName.mat_drum_wood_dark) matByName.mat_drum_wood_dark.color.set(p.woodDark);
    if (matByName.mat_chock_wood) matByName.mat_chock_wood.color.set(p.woodDark);
    if (matByName.mat_cable_jacket) matByName.mat_cable_jacket.color.set(p.cable);
    if (matByName.mat_steel_frame) matByName.mat_steel_frame.color.set(p.frame);
    if (matByName.mat_metal_hardware) matByName.mat_metal_hardware.color.set(p.metal);
    if (matByName.mat_copper_core) matByName.mat_copper_core.color.set(p.copper);
    if (matByName.mat_beacon_led) {
      matByName.mat_beacon_led.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_led, bHex, 0.18);
      setNightEmissive(matByName.mat_beacon_led, bHex, 1.35);
    }
  });

  const reelPivot = markNamedPart(mountPivotAtLocal('reel_pivot', animGroup, [0, L.drumCenterY, 0], {
    role: 'reel_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const halfF = L.flangeThick * 0.5;
  const bevF = L.flangeThick * 0.18;
  const flangeProfile = [
    [0, -halfF],
    [L.rFlange - bevF, -halfF],
    [L.rFlange, -halfF + bevF],
    [L.rFlange, halfF - bevF],
    [L.rFlange - bevF, halfF],
    [0, halfF]
  ];
  const flangeGeo = makeLatheProfile(flangeProfile, 28, null, 38);

  const rimHalfW = halfF * 0.86;
  const rimProfile = [
    [L.rFlange - 0.006 * S, -rimHalfW],
    [L.rRimOuter, -rimHalfW + 0.004 * S],
    [L.rRimOuter, rimHalfW - 0.004 * S],
    [L.rFlange - 0.006 * S, rimHalfW],
    [L.rFlange - 0.006 * S, -rimHalfW]
  ];
  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile(rimProfile, 28, null, 35));

  const hubThick = 0.022 * S;
  const hubProfile = [
    [0, -hubThick * 0.5],
    [L.rHubPlate, -hubThick * 0.5],
    [L.rHubPlate, hubThick * 0.25],
    [L.rHubPlate * 0.90, hubThick * 0.5],
    [L.rAxle * 1.48, hubThick * 0.5],
    [L.rAxle * 1.32, hubThick * 0.85],
    [0, hubThick * 0.85]
  ];
  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile(hubProfile, 20, null, 35));

  const battenThick = 0.018 * S;
  const battenW = L.rFlange * 0.22;
  const battenLen = L.rFlange * 1.62;
  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(battenThick, battenLen, battenW, 0.005 * S, 1, L.smoothness));
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  const tieNutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 3.0));
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.rFlange * 0.26, L.rFlange * 0.44, 0.003 * S, 1, 3.2));

  const matFlangeStencil = makeCanvasDecal('mat_flange_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5A93C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5E7C6';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HV-440V', w * 0.5, h * 0.36, w - 34);
    ctx2d.fillStyle = '#E5A93C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('REEL #08 · 250M', w * 0.5, h * 0.70, w - 34);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.12 });

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';

    const flange = markNamedPart(makeMesh(`reel_flange_${tag}`, flangeGeo, matWood));
    flange.rotation.z = -Math.PI * 0.5;
    flange.position.set(sx * L.flangeCenterX, 0, 0);
    reelPivot.add(flange);

    const rim = makeMesh(`reel_rim_band_${tag}`, rimGeo, matFrame);
    rim.rotation.z = -Math.PI * 0.5;
    rim.position.set(sx * L.flangeCenterX, 0, 0);
    reelPivot.add(rim);

    const hub = markNamedPart(makeMesh(`reel_hub_${tag}`, hubGeo, matHardware));
    hub.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    hub.position.set(sx * (L.flangeOuterX + hubThick * 0.25), 0, 0);
    reelPivot.add(hub);

    for (const [bIdx, sz] of [-1, 1].entries()) {
      const batten = makeMesh(`reel_batten_${tag}_${bIdx + 1}`, battenGeo, matWoodDark);
      batten.position.set(sx * (L.flangeOuterX + battenThick * 0.42), 0, sz * L.rFlange * 0.42);
      reelPivot.add(batten);
    }

    for (let bi = 0; bi < 6; bi++) {
      const ang = (bi / 6) * Math.PI * 2 + Math.PI / 6;
      const bolt = makeMesh(`reel_hub_bolt_${tag}_${bi + 1}`, boltGeo, matFrame);
      bolt.position.set(
        sx * (L.flangeOuterX + hubThick * 0.78),
        Math.sin(ang) * L.rHubPlate * 0.72,
        Math.cos(ang) * L.rHubPlate * 0.72
      );
      reelPivot.add(bolt);
    }

    for (let ti = 0; ti < 4; ti++) {
      const ang = (ti / 4) * Math.PI * 2 + Math.PI / 4;
      const nut = makeMesh(`reel_tie_nut_${tag}_${ti + 1}`, tieNutGeo, matHardware);
      nut.position.set(
        sx * (L.flangeOuterX + 0.012 * S),
        Math.sin(ang) * L.rFlange * 0.68,
        Math.cos(ang) * L.rFlange * 0.68
      );
      reelPivot.add(nut);
    }

    const plaque = makeMesh(`reel_stencil_plaque_${tag}`, plaqueGeo, matWoodDark);
    plaque.position.set(sx * (L.flangeOuterX + 0.008 * S), L.rFlange * 0.58, 0);
    reelPivot.add(plaque);

    mountSurfaceDecal(`reel_stencil_decal_${tag}`, plaque, matFlangeStencil, [L.rFlange * 0.40, L.rFlange * 0.22], {
      face: sx > 0 ? '+x' : '-x',
      surfaceOffset: 0.004 * S,
      parent: reelPivot
    });

    if (!hasPayoffStand) {
      const boreCapGeo = makeLatheProfile([
        [0, 0],
        [L.rAxle * 1.02, 0],
        [L.rAxle * 1.02, 0.016 * S],
        [0, 0.016 * S]
      ], 16, null, 35);
      const boreCap = makeMesh(`reel_bore_cap_${tag}`, boreCapGeo, matCable);
      boreCap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      boreCap.position.set(sx * (L.flangeOuterX + hubThick * 0.80), 0, 0);
      reelPivot.add(boreCap);
      boreCapGeo.dispose();
    }
    void sideIdx;
  }
  flangeGeo.dispose();
  rimGeo.dispose();
  hubGeo.dispose();
  battenGeo.dispose();
  boltGeo.dispose();
  tieNutGeo.dispose();
  plaqueGeo.dispose();

  const halfSpanEmbed = L.innerSpan * 0.5 + 0.012 * S;
  const coreGeo = makeLatheProfile([
    [0, -halfSpanEmbed],
    [L.rCore, -halfSpanEmbed],
    [L.rCore, halfSpanEmbed],
    [0, halfSpanEmbed]
  ], 24, null, 40);
  const coreMesh = markNamedPart(makeMesh('reel_barrel_core', coreGeo, matWoodDark));
  coreMesh.rotation.z = -Math.PI * 0.5;
  reelPivot.add(coreMesh);
  coreGeo.dispose();

  const turns = Math.max(8, Math.round(L.innerSpan / (L.rCableLead * 1.95)));
  const cableSpan = L.innerSpan * 0.96;
  const cableProfile = [[0, -cableSpan * 0.5], [L.rCore * 0.96, -cableSpan * 0.5]];
  const stepY = cableSpan / turns;
  for (let i = 0; i < turns; i++) {
    const y0 = -cableSpan * 0.5 + i * stepY;
    const yMid = y0 + stepY * 0.5;
    const y1 = y0 + stepY;
    const grooveR = Math.max(L.rCore + 0.008 * S, L.rCableOuter - L.rCableLead * 0.36);
    cableProfile.push([grooveR, y0 + stepY * 0.08]);
    cableProfile.push([L.rCableOuter, yMid]);
    cableProfile.push([grooveR, y1 - stepY * 0.08]);
  }
  cableProfile.push([L.rCore * 0.96, cableSpan * 0.5], [0, cableSpan * 0.5]);

  const cableGeo = makeLatheProfile(cableProfile, 28, null, 28);
  const cableMesh = markNamedPart(makeMesh('reel_cable_coils', cableGeo, matCable));
  cableMesh.rotation.z = -Math.PI * 0.5;
  reelPivot.add(cableMesh);
  cableGeo.dispose();

  const leadStartX = L.innerSpan * 0.30;
  const leadEndX = L.innerSpan * 0.42;
  const leadEndY = Math.max(-L.drumCenterY + 0.14 * S, -L.rFlange * 0.42);
  const leadEndZ = L.rFlange * 0.86;
  const leadPts = [
    [leadStartX, L.rCableOuter * 0.42, L.rCableOuter * 0.88],
    [leadStartX + 0.03 * S, L.rCableOuter * 0.10, L.rFlange * 0.96],
    [leadEndX, leadEndY + 0.14 * S, L.rFlange * 0.98],
    [leadEndX, leadEndY, leadEndZ]
  ];
  const leadGeo = makeTaperedTube(leadPts, L.rCableLead, 16, 10, { capEnds: true });
  const leadMesh = markNamedPart(makeMesh('cable_lead_tail', leadGeo, matCable));
  reelPivot.add(leadMesh);
  leadGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.052 * S, 0.008 * S, 1, 3.0));
  const leadClamp = makeMesh('cable_lead_clamp', clampGeo, matHardware);
  leadClamp.position.set(leadStartX + 0.025 * S, L.rCableOuter * 0.12, L.rFlange * 0.93);
  reelPivot.add(leadClamp);
  clampGeo.dispose();

  const plugBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCableLead * 2.5, L.rCableLead * 3.2, L.rCableLead * 2.5, 0.008 * S, 1, 2.8));
  const plugBody = markNamedPart(makeMesh('cable_plug_body', plugBodyGeo, matFrame));
  plugBody.position.set(leadEndX, leadEndY - L.rCableLead * 1.1, leadEndZ);
  reelPivot.add(plugBody);
  plugBodyGeo.dispose();

  const plugCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCableLead * 2.8, L.rCableLead * 0.9, L.rCableLead * 2.8, 0.005 * S, 1, 3.0));
  const plugCollar = makeMesh('cable_plug_collar', plugCollarGeo, matHardware);
  plugCollar.position.set(leadEndX, leadEndY - L.rCableLead * 2.55, leadEndZ);
  reelPivot.add(plugCollar);
  plugCollarGeo.dispose();

  const copperTipGeo = makeLatheProfile([
    [0, 0],
    [L.rCableLead * 0.72, 0],
    [L.rCableLead * 0.62, L.rCableLead * 1.4],
    [0, L.rCableLead * 1.4]
  ], 12, null, 35);
  const copperTip = makeMesh('cable_copper_tip', copperTipGeo, matCopper);
  copperTip.rotation.x = Math.PI;
  copperTip.position.set(leadEndX, leadEndY - L.rCableLead * 2.9, leadEndZ);
  reelPivot.add(copperTip);
  copperTipGeo.dispose();

  const beaconGeo = makeRoundedBox(L.rCableLead * 1.4, L.rCableLead * 0.75, 0.014 * S, 0.004 * S, 1, 2.6);
  const beaconLed = markNamedPart(makeMesh('cable_status_beacon', beaconGeo, matBeacon, false));
  beaconLed.position.set(leadEndX, leadEndY - L.rCableLead * 0.85, leadEndZ + L.rCableLead * 1.28);
  reelPivot.add(beaconLed);
  beaconGeo.dispose();

  if (hasPayoffStand) {
    const skidLen = L.standHalfZ * 2 + 0.08 * S;
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standSkidW, L.standSkidH, skidLen, 0.009 * S, 1, L.smoothness));
    const footPadGeo = makeRoundedBox(L.standSkidW * 1.18, 0.016 * S, 0.088 * S, 0.005 * S, 1, 2.8);
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standSkidW * 1.15, 0.115 * S, 0.115 * S, 0.012 * S, 1, L.smoothness));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.095 * S, 0.036 * S, 0.007 * S, 1, 3.0));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const skid = markNamedPart(makeMesh(`stand_skid_${tag}`, skidGeo, matFrame));
      skid.position.set(sx * L.standHalfX, 0.012 * S + L.standSkidH * 0.5, 0);
      animGroup.add(skid);

      for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const pad = makeMesh(`stand_foot_${tag}_${zTag}`, footPadGeo, matCable);
        pad.position.set(sx * L.standHalfX, 0.008 * S, sz * (L.standHalfZ - 0.02 * S));
        animGroup.add(pad);

        makeStrutBetween(
          `stand_leg_${tag}_${zTag}`,
          [sx * L.standHalfX, L.standSkidH, sz * (L.standHalfZ - 0.06 * S)],
          [sx * L.standHalfX, L.drumCenterY - 0.02 * S, sz * 0.025 * S],
          [0.026 * S, 0.022 * S],
          matFrame,
          { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
        );
      }

      const saddle = markNamedPart(makeMesh(`stand_saddle_${tag}`, saddleGeo, matFrame));
      saddle.position.set(sx * L.standHalfX, L.drumCenterY, 0);
      animGroup.add(saddle);

      const axleCap = makeMesh(`stand_axle_pin_${tag}`, capGeo, matHardware);
      axleCap.position.set(sx * (L.standHalfX + 0.065 * S), L.drumCenterY, 0);
      animGroup.add(axleCap);
    }
    skidGeo.dispose();
    footPadGeo.dispose();
    saddleGeo.dispose();
    capGeo.dispose();

    const crossSpan = L.standHalfX * 2 - L.standSkidW * 0.4;
    const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossSpan, L.standSkidH * 0.82, 0.062 * S, 0.008 * S, 1, L.smoothness));
    let frontBarMesh = null;
    for (const sz of [-1, 1]) {
      const bar = markNamedPart(makeMesh(`stand_crossbar_${sz > 0 ? 'f' : 'b'}`, crossbarGeo, matFrame));
      bar.position.set(0, 0.012 * S + L.standSkidH * 0.48, sz * (L.standHalfZ - 0.04 * S));
      animGroup.add(bar);
      if (sz > 0) frontBarMesh = bar;
    }
    crossbarGeo.dispose();

    makeStrutBetween(
      'stand_axle_shaft',
      [-L.standHalfX - 0.072 * S, L.drumCenterY, 0],
      [L.standHalfX + 0.072 * S, L.drumCenterY, 0],
      L.rAxle * 0.88,
      matHardware,
      { embed: 0.005 * S, radialSeg: 14, parent: animGroup }
    );

    const crankArm = makeStrutBetween(
      'stand_brake_lever',
      [-L.standHalfX - 0.03 * S, L.drumCenterY + 0.03 * S, -0.02 * S],
      [-L.standHalfX - 0.07 * S, L.drumCenterY + 0.24 * S, -0.14 * S],
      0.015 * S,
      matHardware,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    void crankArm;

    const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.075 * S, 0.036 * S, 0.010 * S, 1, 2.4));
    const leverGrip = makeMesh('stand_brake_grip', leverGripGeo, matCopper);
    leverGrip.position.set(-L.standHalfX - 0.07 * S, L.drumCenterY + 0.24 * S, -0.14 * S);
    animGroup.add(leverGrip);
    leverGripGeo.dispose();

    const matHazardStrip = makeCanvasDecal('mat_stand_hazard_strip', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E3A92B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1E2229';
      for (let x = -h; x < w + h; x += 42) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, h);
        ctx2d.lineTo(x + 20, h);
        ctx2d.lineTo(x + 20 + h, 0);
        ctx2d.lineTo(x + h, 0);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#1E2229';
      ctx2d.fillRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
      ctx2d.fillStyle = '#F5E7C6';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAUTION · HEAVY REEL', w * 0.5, h * 0.52, w * 0.46);
    }, { width: 256, height: 64, roughness: 0.42, metalness: 0.14 });

    if (frontBarMesh) {
      mountSurfaceDecal('stand_front_hazard_decal', frontBarMesh, matHazardStrip, [crossSpan * 0.72, L.standSkidH * 0.66], {
        face: '+z',
        surfaceOffset: 0.004 * S,
        parent: animGroup
      });
    }
  } else {
    const chockW = L.drumWidth * 0.94;
    const chockH = L.rRimOuter * 0.24;
    const chockD = L.rRimOuter * 0.34;
    const chockZ = Math.sqrt(Math.max(0.01, L.rRimOuter * L.rRimOuter - (L.rRimOuter - chockH * 0.62) ** 2)) + 0.010 * S;
    const wedgePts = [
      [0, 0],
      [chockD, 0],
      [chockD * 0.18, chockH],
      [0, chockH * 0.35]
    ];
    const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, chockW, 0.008 * S, {
      axis: 'x',
      cornerRadius: 0.010 * S,
      bevelSegments: 1
    }));
    const ropeGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'front' : 'rear';
      const chock = markNamedPart(makeMesh(`wheel_chock_${zTag}`, chockGeo, matChockWood));
      chock.position.set(0, 0, sz * chockZ);
      if (sz < 0) chock.rotation.y = Math.PI;
      animGroup.add(chock);

      const rope = makeMesh(`chock_pull_loop_${zTag}`, ropeGeo, matCopper);
      rope.rotation.y = Math.PI * 0.5;
      rope.position.set(chockW * 0.5 + 0.014 * S, chockH * 0.42, sz * (chockZ + chockD * 0.42));
      animGroup.add(rope);
    }
    chockGeo.dispose();
    ropeGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.drumCenterY + L.rRimOuter, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('port_a', reelPivot, [leadEndX, leadEndY - L.rCableLead * 3.1, leadEndZ], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('interior_socket', reelPivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['tool', 'pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_cable_drum_body',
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