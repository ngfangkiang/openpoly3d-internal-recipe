// Asset: steel_ingot_casting_mold | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Industrial two-part hinged cast-iron ingot mold with hollow drag cavity, pouring funnel, and glowing molten ingot.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'steel_ingot_casting_mold',
  name: 'Steel Ingot Casting Mold',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['foundry', 'smelting', 'ingot', 'mold', 'steel', 'crafting', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower drag mold cavity for cast ingots, molten VFX, or relic pickups',
    top_stack: 'Top of pouring funnel rim on hinged cope lid for crucible nozzles or props',
    slot_1: 'Left crane trunnion ring for hoist hooks or industrial status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'foundry_iron',
      options: ['foundry_iron', 'slag_bronze', 'crucible_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    moldWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.74,
      max: 1.22,
      step: 0.06
    },
    hasMoltenIngot: {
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
      label: 'Foundry Iron Mold',
      values: { colorway: 'foundry_iron', accentColor: '', moldWidth: 0.94, hasMoltenIngot: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Mold',
      values: { colorway: 'crucible_steel', accentColor: '', moldWidth: 0.74, hasMoltenIngot: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Slag Bronze Mold',
      values: { colorway: 'slag_bronze', accentColor: '', moldWidth: 1.22, hasMoltenIngot: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Hot Pour Night Shift',
      values: { colorway: 'foundry_iron', accentColor: '#FF6B1A', moldWidth: 0.98, hasMoltenIngot: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Cooled Mold',
      values: { colorway: 'crucible_steel', accentColor: '#00E5FF', moldWidth: 1.12, hasMoltenIngot: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'smelting_crucible_ladle',
    'stacked_steel_ingots',
    'blacksmith_quench_trough',
    'foundry_blast_furnace'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['foundry_iron', 'slag_bronze', 'crucible_steel'], 'foundry_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const moldWidth = clamp(options.moldWidth, 0.74, 1.22, 0.94);
  const hasMoltenIngot = options.hasMoltenIngot !== undefined ? Boolean(options.hasMoltenIngot) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, moldWidth, hasMoltenIngot, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    foundry_iron:   { iron: '#3B424D', brick: '#6E5B4B', brass: '#D4A24C', steel: '#B6C2CE', hazard: '#E59A24', ingot: '#7D8794', molten: '#FF6B1A' },
    slag_bronze:    { iron: '#4F4238', brick: '#635347', brass: '#E2B154', steel: '#A8B2BC', hazard: '#D95B26', ingot: '#8D847A', molten: '#FF8C24' },
    crucible_steel: { iron: '#495360', brick: '#5A5F66', brass: '#C79B4B', steel: '#C4D0DC', hazard: '#3B8C5A', ingot: '#8A96A4', molten: '#FF5522' }
  };
  const pal = PALETTES[colorway] || PALETTES.foundry_iron;
  const moltenHex = resolveHex(accentColor, pal.molten);

  const S = scaleVal;
  const baseW = moldWidth * S;
  const baseH = 0.34 * S;
  const baseD = 0.56 * S;
  const skidH = 0.062 * S;
  const wallT = 0.068 * S;
  const lidH = 0.135 * S;
  const archH = 0.088 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rTrunnion = 0.044 * S;
  const rGauge = 0.056 * S;
  const rRivet = 0.011 * S;
  const rVent = 0.028 * S;
  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallT, lidH, archH,
    lidHingeY, lidHingeZ, rTrunnion, rGauge, rRivet, rVent
  });

  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const matIron = makeMat('mat_mold_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.48, metalness: 0.54, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrick = makeMat('mat_refractory_brick', 'stone_mineral', {
    color: pal.brick, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_bright_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matHazard = makeMat('mat_hazard_paint', 'cloth_accent', {
    color: pal.hazard, roughness: 0.44, metalness: 0.06
  });
  const matIngot = makeMat('mat_ingot_steel', 'metal_hardware', {
    color: pal.ingot, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matMolten = makeMat('mat_molten_core', 'emissive_core', {
    color: moltenHex, roughness: 0.14, metalness: 0.12,
    emissive: moltenHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: moltenHex, dayEmissiveIntensity: 0.38,
    nightEmissive: moltenHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.foundry_iron;
    const mHex = rHex(applied.accentColor, p.molten);
    if (matByName.mat_mold_iron) matByName.mat_mold_iron.color.set(p.iron);
    if (matByName.mat_refractory_brick) matByName.mat_refractory_brick.color.set(p.brick);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_bright_steel) matByName.mat_bright_steel.color.set(p.steel);
    if (matByName.mat_hazard_paint) matByName.mat_hazard_paint.color.set(p.hazard);
    if (matByName.mat_ingot_steel) matByName.mat_ingot_steel.color.set(p.ingot);
    if (matByName.mat_molten_core) {
      matByName.mat_molten_core.color.set(mHex);
      setDayEmissive(matByName.mat_molten_core, mHex, 0.38);
      setNightEmissive(matByName.mat_molten_core, mHex, 1.65);
    }
  });

  // 1. Heavy Refractory Hearth Slab & Steel Skids (y = 0 -> L.skidH)
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.skidH, L.baseD + 0.06 * S, 0.012 * S, 2, sm));
  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`mold_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matIron));
    skid.position.set(sx * (L.baseW * 0.5 - 0.065 * S), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const hearthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.24 * S, L.skidH * 0.78, L.baseD - 0.04 * S, 0.010 * S, 2, sm));
  const hearthMesh = markNamedPart(makeMesh('mold_hearth_slab', hearthGeo, matBrick));
  hearthMesh.position.set(0, L.skidH * 0.39, 0);
  animGroup.add(hearthMesh);
  hearthGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.056 * S, 0.006 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cleat = makeMesh(`mold_anchor_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cleatGeo, matSteel);
      cleat.position.set(sx * (L.baseW * 0.5 + 0.016 * S), 0.011 * S, sz * (L.baseD * 0.5 - 0.025 * S));
      animGroup.add(cleat);
    }
  }
  cleatGeo.dispose();

  // 2. Hollow Lower Drag Mold Cavity (Native Upward-Opening Recess)
  const dragGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.74, 0.016 * S, { upAxis: '+y' });
  const dragMesh = markNamedPart(makeMesh('mold_drag_base', dragGeo, matIron));
  dragMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(dragMesh);
  dragGeo.dispose();

  // Machined Bright-Steel Parting Flange Collar (stepped proud to avoid coplanar overlap)
  const flangeH = 0.024 * S;
  const flangeFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.024 * S, flangeH, 0.028 * S, 0.006 * S, 1, 3.0));
  for (const sz of [-1, 1]) {
    const fBar = makeMesh(`mold_flange_${sz > 0 ? 'f' : 'b'}`, flangeFrontGeo, matSteel);
    fBar.position.set(0, L.lidHingeY - flangeH * 0.55, sz * (L.baseD * 0.5 + 0.006 * S));
    animGroup.add(fBar);
  }
  flangeFrontGeo.dispose();

  const flangeSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, flangeH, L.baseD - 0.018 * S, 0.006 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const sBar = makeMesh(`mold_flange_${sx > 0 ? 'l' : 'r'}`, flangeSideGeo, matSteel);
    sBar.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.lidHingeY - flangeH * 0.55, 0);
    animGroup.add(sBar);
  }
  flangeSideGeo.dispose();

  // Exterior Buttress Cooling Ribs (Front & Back 3/4 Polish)
  const ribH = L.baseH * 0.78;
  const ribPts = [
    [0, -ribH * 0.5],
    [0.036 * S, -ribH * 0.5],
    [0.024 * S, ribH * 0.5],
    [0, ribH * 0.5]
  ];
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.032 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const ribXs = [-L.baseW * 0.34, 0, L.baseW * 0.34];
  for (const [idx, rx] of ribXs.entries()) {
    if (idx !== 1) {
      const fRib = makeMesh(`mold_rib_f_${idx + 1}`, ribGeo, matIron);
      fRib.position.set(rx, L.skidH + L.baseH * 0.45, L.baseD * 0.5 - 0.008 * S);
      animGroup.add(fRib);
    }
    const bRib = makeMesh(`mold_rib_b_${idx + 1}`, ribGeo, matIron);
    bRib.rotation.y = Math.PI;
    bRib.position.set(rx, L.skidH + L.baseH * 0.45, -L.baseD * 0.5 + 0.008 * S);
    animGroup.add(bRib);
  }
  ribGeo.dispose();

  // Side Crane Lifting Trunnions & Hoist Rings
  const trunnionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rTrunnion * 1.18, 0],
    [L.rTrunnion * 1.18, 0.024 * S],
    [L.rTrunnion * 0.72, 0.032 * S],
    [L.rTrunnion * 0.72, 0.072 * S],
    [L.rTrunnion * 0.96, 0.080 * S],
    [L.rTrunnion * 0.96, 0.098 * S],
    [0, 0.098 * S]
  ], 14));
  const ringGeo = new THREE.TorusGeometry(0.056 * S, 0.013 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const trunnion = markNamedPart(makeMesh(`mold_trunnion_${sx > 0 ? 'l' : 'r'}`, trunnionGeo, matSteel));
    trunnion.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    trunnion.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.skidH + L.baseH * 0.56, 0);
    animGroup.add(trunnion);

    const hoistRing = makeMesh(`mold_hoist_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matBrass);
    hoistRing.rotation.y = Math.PI * 0.5;
    hoistRing.position.set(sx * (L.baseW * 0.5 + 0.054 * S), L.skidH + L.baseH * 0.56 - 0.042 * S, 0);
    animGroup.add(hoistRing);
  }
  trunnionGeo.dispose();
  ringGeo.dispose();

  // Asymmetric Side Pyrometer Temperature Gauge + Thermocouple Conduit (Left Side, +X)
  const gaugeBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rGauge * 0.96, 0],
    [L.rGauge * 1.04, 0.014 * S],
    [L.rGauge * 1.04, 0.046 * S],
    [L.rGauge * 0.94, 0.052 * S],
    [0, 0.052 * S]
  ], 16));
  const gaugeBody = markNamedPart(makeMesh('mold_pyrometer_housing', gaugeBodyGeo, matBrass));
  gaugeBody.rotation.z = -Math.PI * 0.5;
  gaugeBody.position.set(L.baseW * 0.5 + 0.018 * S, L.skidH + L.baseH * 0.44, L.baseD * 0.25);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_pyrometer_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F3EFE6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E04826';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, -Math.PI * 0.15, Math.PI * 0.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.24);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('1550C', cx, cy + rad * 0.52, rad * 1.2);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.08 });
  mountSurfaceDecal('mold_pyrometer_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.66, L.rGauge * 1.66], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const conduitGeo = makeTaperedTube([
    [L.baseW * 0.5 - 0.015 * S, L.skidH + L.baseH * 0.28, L.baseD * 0.12],
    [L.baseW * 0.5 + 0.036 * S, L.skidH + L.baseH * 0.28, L.baseD * 0.16],
    [L.baseW * 0.5 + 0.038 * S, L.skidH + L.baseH * 0.39, L.baseD * 0.25]
  ], 0.011 * S, 10, 8);
  const conduitMesh = makeMesh('mold_thermocouple_conduit', conduitGeo, matSteel);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // Front Foundry Nameplate, Cam-Lock Latches & Thermal Status Indicator
  const plaqueW = Math.min(0.28 * S, L.baseW * 0.36);
  const plaqueH = 0.12 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.006 * S, 1, 3.0));
  const plaqueMesh = markNamedPart(makeMesh('mold_front_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, L.skidH + L.baseH * 0.44, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matFoundryDecal = makeCanvasDecal('mat_foundry_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E59A24';
    ctx2d.fillRect(0, 0, w, 26);
    ctx2d.fillRect(0, h - 26, w, 26);
    ctx2d.fillStyle = '#1C2026';
    for (let x = -30; x < w + 30; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 22, 0); ctx2d.lineTo(x + 8, 26); ctx2d.lineTo(x - 14, 26);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 26); ctx2d.lineTo(x + 22, h - 26); ctx2d.lineTo(x + 8, h); ctx2d.lineTo(x - 14, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#F3EFE6';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('INGOT-04', w * 0.5, h * 0.53, w - 44);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('HOT CASTING', w * 0.5, h * 0.77, w - 44);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('mold_front_stencil', plaqueMesh, matFoundryDecal, [plaqueW * 0.88, plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const thermalBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 3.0));
  const thermalBezel = makeMesh('mold_thermal_bezel', thermalBezelGeo, matBrass);
  thermalBezel.position.set(0, L.skidH + L.baseH * 0.76, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(thermalBezel);
  thermalBezelGeo.dispose();

  const thermalLensGeo = makeRoundedBox(0.064 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const thermalLens = makeMesh('mold_thermal_lens', thermalLensGeo, matMolten, false);
  thermalLens.position.set(0, L.skidH + L.baseH * 0.76, L.baseD * 0.5 + 0.020 * S);
  animGroup.add(thermalLens);
  thermalLensGeo.dispose();

  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.095 * S, 0.028 * S, 0.007 * S, 1, 3.0));
  const latchHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.072 * S, 0.022 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const lx = sx * (L.baseW * 0.22);
    const lBase = markNamedPart(makeMesh(`mold_latch_base_${sx > 0 ? 'l' : 'r'}`, latchBaseGeo, matBrass));
    lBase.position.set(lx, L.lidHingeY - 0.056 * S, L.baseD * 0.5 + 0.012 * S);
    animGroup.add(lBase);

    const lLever = makeMesh(`mold_latch_lever_${sx > 0 ? 'l' : 'r'}`, latchHandleGeo, matHazard);
    lLever.rotation.x = 0.22;
    lLever.position.set(lx, L.lidHingeY - 0.078 * S, L.baseD * 0.5 + 0.032 * S);
    animGroup.add(lLever);

    for (const ry of [0.22, 0.78]) {
      const rv = makeMesh(`mold_corner_rivet_${sx > 0 ? 'l' : 'r'}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.baseW * 0.5 - 0.026 * S), L.skidH + L.baseH * ry, L.baseD * 0.5 + 0.006 * S);
      animGroup.add(rv);
    }
  }
  latchBaseGeo.dispose();
  latchHandleGeo.dispose();
  rivetGeo.dispose();

  // Rear Heavy Barrel Hinges (Back 3/4 Polish)
  const knuckleGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.082 * S, 12);
  const pinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.112 * S, 10);
  for (const [hIdx, hx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const knuckle = makeMesh(`mold_hinge_knuckle_${hIdx + 1}`, knuckleGeo, matSteel);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`mold_hinge_pin_${hIdx + 1}`, pinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(pin);
  }
  knuckleGeo.dispose();
  pinGeo.dispose();

  // 3. Interior Refractory Sand Bed & Glowing Cast Steel Ingot (Structure Toggle)
  const innerW = L.baseW - L.wallT * 2.15;
  const innerD = L.baseD - L.wallT * 2.15;
  const cavityFloorY = L.skidH + L.baseH * 0.28;

  const sandBedGeo = makeRoundedBox(innerW, 0.042 * S, innerD, 0.008 * S, 1, 2.8);
  const sandBed = makeMesh('mold_sand_liner', sandBedGeo, matBrick);
  sandBed.position.set(0, cavityFloorY + 0.021 * S, 0);
  animGroup.add(sandBed);
  sandBedGeo.dispose();

  if (hasMoltenIngot) {
    const ingotW = innerW * 0.84;
    const ingotH = L.baseH * 0.62;
    const ingotD = innerD * 0.78;
    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(ingotW, ingotH, ingotD, 0.022 * S, 2, 2.4, 0.82));
    const ingotMesh = markNamedPart(makeMesh('cast_steel_ingot', ingotGeo, matIngot));
    ingotMesh.position.set(0, cavityFloorY + 0.036 * S + ingotH * 0.5, 0);
    animGroup.add(ingotMesh);
    ingotGeo.dispose();

    const glowStripGeo = makeRoundedBox(ingotW * 0.68, 0.026 * S, ingotD * 0.44, 0.008 * S, 1, 2.4);
    const glowStrip = markNamedPart(makeMesh('ingot_molten_core', glowStripGeo, matMolten, false));
    glowStrip.position.set(0, cavityFloorY + 0.036 * S + ingotH - 0.004 * S, 0);
    animGroup.add(glowStrip);
    glowStripGeo.dispose();

    const slagGeo = makeSmoothBlob(0.034 * S, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.45, scaleY: 0.45, scaleZ: 1.1, seed: 11
    });
    for (const [sIdx, sx, sz] of [[1, -ingotW * 0.26, ingotD * 0.16], [2, ingotW * 0.24, -ingotD * 0.14]]) {
      const slag = makeMesh(`ingot_molten_bead_${sIdx}`, slagGeo, matMolten, false);
      slag.position.set(sx, cavityFloorY + 0.036 * S + ingotH + 0.002 * S, sz);
      animGroup.add(slag);
    }
    slagGeo.dispose();
  }

  // 4. Hinged Upper Cope Lid (Zeroed Rest Pose + Hollow Vaulted Cavity + Pouring Funnel)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const copeGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.038 * S
  });
  const copeMesh = markNamedPart(makeMesh('mold_cope_lid', copeGeo, matIron));
  copeMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(copeMesh);
  copeGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068 * S, 0.072 * S, L.lidH + 0.016 * S, L.baseD + 0.022 * S, L.baseD + 0.024 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const band = makeMesh(`mold_cope_strap_${bIdx}`, bandGeo, matSteel);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // Central Pouring Sprue Funnel & Twin Steam Riser Vents (Top-Down Polish)
  const copeTopY = L.lidH + L.archH;
  const funnelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.062 * S, 0],
    [0.056 * S, 0.032 * S],
    [0.098 * S, 0.092 * S],
    [0.098 * S, 0.106 * S],
    [0.078 * S, 0.106 * S],
    [0.044 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 16));
  const funnelMesh = markNamedPart(makeMesh('mold_pour_funnel', funnelGeo, matIron));
  funnelMesh.position.set(0, copeTopY - 0.016 * S, L.baseD * 0.5);
  lidOffset.add(funnelMesh);
  funnelGeo.dispose();

  if (hasMoltenIngot) {
    const poolGeo = new THREE.CylinderGeometry(0.056 * S, 0.038 * S, 0.018 * S, 14);
    const poolMesh = makeMesh('mold_sprue_pool', poolGeo, matMolten, false);
    poolMesh.position.set(0, copeTopY + 0.042 * S, L.baseD * 0.5);
    lidOffset.add(poolMesh);
    poolGeo.dispose();
  }

  const ventGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rVent * 1.18, 0],
    [L.rVent * 1.18, 0.018 * S],
    [L.rVent * 0.82, 0.022 * S],
    [L.rVent * 0.82, 0.068 * S],
    [L.rVent * 1.04, 0.074 * S],
    [L.rVent * 1.04, 0.086 * S],
    [0, 0.086 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    const vent = makeMesh(`mold_riser_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matBrass);
    vent.position.set(sx * (L.baseW * 0.19), copeTopY - 0.014 * S, L.baseD * 0.5);
    lidOffset.add(vent);
  }
  ventGeo.dispose();

  // Front Cope Locking Hasps & Forged Steel Lift Handle
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.078 * S, 0.022 * S, 0.007 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const hasp = makeMesh(`mold_cope_hasp_${sx > 0 ? 'l' : 'r'}`, haspGeo, matSteel);
    hasp.position.set(sx * (L.baseW * 0.22), 0.010 * S, L.baseD + 0.014 * S);
    lidOffset.add(hasp);
  }
  haspGeo.dispose();

  const handleBarGeo = makeTaperedTube([
    [-0.11 * S, L.lidH * 0.58, L.baseD - 0.008 * S],
    [-0.10 * S, L.lidH * 0.62, L.baseD + 0.056 * S],
    [0.10 * S, L.lidH * 0.62, L.baseD + 0.056 * S],
    [0.11 * S, L.lidH * 0.58, L.baseD - 0.008 * S]
  ], 0.013 * S, 14, 8);
  const handleBar = markNamedPart(makeMesh('mold_cope_handle', handleBarGeo, matHazard));
  lidOffset.add(handleBar);
  handleBarGeo.dispose();

  // 5. Standard Hardware Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.skidH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, copeTopY + 0.090 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.054 * S, L.skidH + L.baseH * 0.56 - 0.042 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_mold_base',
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