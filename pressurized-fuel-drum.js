// Asset: pressurized_fuel_drum | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'pressurized_fuel_drum',
  name: 'Pressurized Fuel Drum',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'hazard_explosive', 'customizable_colorway'],
  sceneTags: ['industrial', 'fuel', 'drum', 'barrel', 'hazard', 'pressurized', 'debris', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed top manifold bay for pressure canisters or status VFX',
    top_stack: 'Top center of hinged safety hatch for stacking small tools or crates',
    side_coupling: 'Right-side flanged fuel hose coupling port (+X outward)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_red',
      options: ['hazard_red', 'industrial_yellow', 'plasma_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.30,
      step: 0.05
    },
    hasRollCage: {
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
      label: 'Hazard Red Fuel Drum',
      values: { colorway: 'hazard_red', accentColor: '', drumHeight: 1.05, hasRollCage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Uncaged Drum',
      values: { colorway: 'industrial_yellow', accentColor: '', drumHeight: 0.85, hasRollCage: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Pressurized Tank',
      values: { colorway: 'plasma_cobalt', accentColor: '', drumHeight: 1.30, hasRollCage: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Overcharged Plasma Drum',
      values: { colorway: 'plasma_cobalt', accentColor: '#00E5FF', drumHeight: 1.10, hasRollCage: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Stripped Chemical Drum',
      values: { colorway: 'industrial_yellow', accentColor: '#FF9E2C', drumHeight: 1.20, hasRollCage: false, openAmount: 0.35, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'hazard_caution_barricade',
    'industrial_propane_cage',
    'cracked_shipping_crate',
    'heavy_pressure_manifold'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_red', 'industrial_yellow', 'plasma_cobalt'], 'hazard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.85, 1.30, 1.05);
  const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumHeight, hasRollCage, openAmount, nightMode, scale: scaleVal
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
    hazard_red: {
      primary: '#C93B4B',
      band: '#3A414A',
      rubber: '#2B3038',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      glow: '#FF9E2C',
      stencilBg: '#E6B84C',
      stencilFg: '#242830'
    },
    industrial_yellow: {
      primary: '#D99B26',
      band: '#343B44',
      rubber: '#262B33',
      steel: '#B4C0CC',
      brass: '#C98A3A',
      glow: '#FF3B6B',
      stencilBg: '#262B33',
      stencilFg: '#F2C14E'
    },
    plasma_cobalt: {
      primary: '#2F6FD6',
      band: '#323A46',
      rubber: '#252B34',
      steel: '#C4D0DC',
      brass: '#D4A24C',
      glow: '#00E5FF',
      stencilBg: '#EEF5FB',
      stencilFg: '#1D2939'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = drumHeight * S;
  const rDrum = 0.305 * S;
  const baseFootH = 0.048 * S;
  const bodyBotY = baseFootH - 0.010 * S;
  const bodyTopY = totalH - 0.135 * S;
  const bodyH = bodyTopY - bodyBotY;
  const bayFloorY = bodyTopY - 0.052 * S;
  const rimTopY = bodyTopY + 0.022 * S;
  const rBay = rDrum * 0.72;
  const rLid = rDrum * 0.78;
  const lidHingeY = rimTopY + 0.008 * S;
  const lidHingeZ = -rDrum * 0.79;
  const lidDomeH = 0.088 * S;
  const rCage = rDrum + 0.046 * S;
  const cageBotY = baseFootH + 0.045 * S;
  const cageTopY = bodyTopY - 0.055 * S;
  const segRadial = lodSeg(24, 16);

  const L = strictLayout({
    S, totalH, rDrum, baseFootH, bodyBotY, bodyTopY, bodyH,
    bayFloorY, rimTopY, rBay, rLid, lidHingeY, lidHingeZ, lidDomeH,
    rCage, cageBotY, cageTopY, segRadial
  });

  const matDrum = makeMat('mat_drum_body', 'primary_surface', {
    color: pal.primary,
    roughness: 0.44,
    metalness: 0.16,
    hdrMetalness: 0.32,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubber = makeMat('mat_drum_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matIron = makeMat('mat_drum_iron', 'metal_hardware', {
    color: pal.band,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal'
  });
  const matSteel = makeMat('mat_drum_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_drum_glass', 'glass_clear', {
    color: '#A8E2F8',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.40,
    depthWrite: false
  });
  const matGlow = makeMat('mat_drum_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drum_body) matByName.mat_drum_body.color.set(p.primary);
    if (matByName.mat_drum_rubber) matByName.mat_drum_rubber.color.set(p.rubber);
    if (matByName.mat_drum_iron) matByName.mat_drum_iron.color.set(p.band);
    if (matByName.mat_drum_steel) matByName.mat_drum_steel.color.set(p.steel);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_glow) {
      matByName.mat_drum_glow.color.set(gHex);
      setDayEmissive(matByName.mat_drum_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_drum_glow, gHex, 1.45);
    }
  });

  // 1. Primary: Heavy rubberized shock-absorbing base plinth (watertight lathe)
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDrum * 1.04, 0],
    [L.rDrum * 1.06, L.baseFootH * 0.28],
    [L.rDrum * 1.03, L.baseFootH * 0.85],
    [L.rDrum * 0.96, L.baseFootH],
    [0, L.baseFootH]
  ], L.segRadial));
  const plinthMesh = markNamedPart(makeMesh('drum_base_plinth', plinthGeo, matRubber));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Primary: Pressurized fuel tank body with subtle belly bulge & recessed top manifold cavity
  const tankProfile = [
    [0, L.bodyBotY],
    [L.rDrum * 0.93, L.bodyBotY],
    [L.rDrum * 0.98, L.bodyBotY + L.bodyH * 0.04],
    [L.rDrum * 0.985, L.bodyBotY + L.bodyH * 0.16],
    [L.rDrum * 1.025, L.bodyBotY + L.bodyH * 0.50],
    [L.rDrum * 0.985, L.bodyBotY + L.bodyH * 0.84],
    [L.rDrum * 0.98, L.bodyTopY - 0.018 * S],
    [L.rDrum * 0.96, L.rimTopY - 0.008 * S],
    [L.rDrum * 0.92, L.rimTopY],
    [L.rBay + 0.018 * S, L.rimTopY],
    [L.rBay, L.rimTopY - 0.012 * S],
    [L.rBay, L.bayFloorY + 0.010 * S],
    [L.rBay - 0.012 * S, L.bayFloorY],
    [0, L.bayFloorY]
  ];
  const tankGeo = makeLatheProfile(tankProfile, L.segRadial);
  const tankMesh = markNamedPart(makeMesh('drum_tank_body', tankGeo, matDrum));
  animGroup.add(tankMesh);
  tankGeo.dispose();

  // 3. Secondary: Three heavy beveled steel rolling hoops
  const hoopH = 0.040 * S;
  const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDrum * 0.94, -hoopH * 0.5],
    [L.rDrum * 1.045, -hoopH * 0.42],
    [L.rDrum * 1.062, -hoopH * 0.18],
    [L.rDrum * 1.062, hoopH * 0.18],
    [L.rDrum * 1.045, hoopH * 0.42],
    [L.rDrum * 0.94, hoopH * 0.5]
  ], L.segRadial));
  for (const [idx, frac] of [0.22, 0.50, 0.78].entries()) {
    const hoop = makeMesh(`drum_hoop_${idx + 1}`, hoopGeo, matIron);
    hoop.position.set(0, L.bodyBotY + L.bodyH * frac, 0);
    animGroup.add(hoop);
  }
  hoopGeo.dispose();

  // Top protective chime collar ring
  const rimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBay + 0.012 * S, -0.014 * S],
    [L.rDrum * 0.97, -0.014 * S],
    [L.rDrum * 0.99, 0],
    [L.rDrum * 0.96, 0.016 * S],
    [L.rBay + 0.016 * S, 0.016 * S]
  ], L.segRadial));
  const rimRing = makeMesh('drum_top_chime_collar', rimRingGeo, matIron);
  rimRing.position.set(0, L.rimTopY - 0.006 * S, 0);
  animGroup.add(rimRing);
  rimRingGeo.dispose();

  // 4. Secondary: Front recessed sight-glass fuel level column (+Z, lower-mid belly)
  const sightH = L.bodyH * 0.44;
  const sightY = L.bodyBotY + L.bodyH * 0.38;
  const sightW = 0.115 * S;
  const sightD = 0.068 * S;
  const sightFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    sightW, sightH, sightD, 0.018 * S, 0.036 * S, 0.008 * S, { upAxis: '+z' }
  ));
  const sightFrame = markNamedPart(makeMesh('drum_sight_housing', sightFrameGeo, matIron));
  sightFrame.position.set(0, sightY, L.rDrum * 0.975);
  animGroup.add(sightFrame);
  sightFrameGeo.dispose();

  const rLiquid = 0.021 * S;
  const liquidH = sightH * 0.74;
  const liquidGeo = makeLatheProfile([
    [0, -liquidH * 0.5],
    [rLiquid, -liquidH * 0.5],
    [rLiquid, liquidH * 0.5],
    [0, liquidH * 0.5]
  ], 12);
  const liquidMesh = markNamedPart(makeMesh('drum_sight_liquid', liquidGeo, matGlow, false));
  liquidMesh.position.set(0, sightY - sightH * 0.04, L.rDrum * 0.975 + 0.010 * S);
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  const rGlassTube = 0.030 * S;
  const glassH = sightH * 0.84;
  const glassGeo = makeLatheProfile([
    [0, -glassH * 0.5],
    [rGlassTube, -glassH * 0.5],
    [rGlassTube, glassH * 0.5],
    [0, glassH * 0.5]
  ], 14);
  const glassMesh = makeMesh('drum_sight_glass', glassGeo, matGlass, false);
  glassMesh.position.set(0, sightY, L.rDrum * 0.975 + 0.012 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const guardBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(sightW * 0.84, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  for (const [gi, gyFrac] of [-0.28, 0, 0.28].entries()) {
    const gBar = makeMesh(`drum_sight_guard_${gi + 1}`, guardBarGeo, matBrass);
    gBar.position.set(0, sightY + sightH * gyFrac, L.rDrum * 0.975 + sightD * 0.5 + 0.008 * S);
    animGroup.add(gBar);
  }
  guardBarGeo.dispose();

  // 5. Secondary: Upper-front hazard stencil placard + decal (+Z, cleanly above sight glass)
  const placardW = 0.24 * S;
  const placardH = 0.115 * S;
  const placardD = 0.024 * S;
  const placardY = L.bodyBotY + L.bodyH * 0.86;
  const placardGeo = bakeConvexEdgeHighlight(makeRoundedBox(placardW, placardH, placardD, 0.006 * S, 1, 2.6));
  const placardMesh = markNamedPart(makeMesh('drum_hazard_placard', placardGeo, matIron));
  placardMesh.position.set(0, placardY, L.rDrum * 0.975);
  animGroup.add(placardMesh);
  placardGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_drum_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stencilFg;
    const stripeW = 18;
    for (let sx = -h; sx < w + h; sx += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + stripeW, 0);
      ctx2d.lineTo(sx + stripeW - 18, 20);
      ctx2d.lineTo(sx - 18, 20);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 20);
      ctx2d.lineTo(sx + stripeW, h - 20);
      ctx2d.lineTo(sx + stripeW - 18, h);
      ctx2d.lineTo(sx - 18, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = pal.stencilFg;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = pal.stencilFg;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRESSURIZED', w * 0.5, h * 0.44, w - 32);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('FLAMMABLE FUEL', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('drum_hazard_stencil', placardMesh, matHazardDecal, [placardW * 0.90, placardH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Secondary: Asymmetric Side Hardware — Flanged Coupling (+X) & Analog Pressure Gauge (-X)
  const portY = L.bodyBotY + L.bodyH * 0.64;
  const couplingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.068 * S, 0.024 * S],
    [0.048 * S, 0.030 * S],
    [0.048 * S, 0.072 * S],
    [0.056 * S, 0.078 * S],
    [0.056 * S, 0.098 * S],
    [0.036 * S, 0.104 * S],
    [0, 0.104 * S]
  ], 14));
  const couplingMesh = markNamedPart(makeMesh('drum_side_coupling', couplingGeo, matSteel));
  couplingMesh.rotation.z = -Math.PI * 0.5;
  couplingMesh.position.set(L.rDrum * 0.92, portY, 0);
  animGroup.add(couplingMesh);
  couplingGeo.dispose();

  const capKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.042 * S, 0.042 * S, 0.006 * S, 1, 2.5));
  const capKnob = makeMesh('drum_coupling_cap', capKnobGeo, matBrass);
  capKnob.position.set(L.rDrum * 0.92 + 0.108 * S, portY, 0);
  animGroup.add(capKnob);
  capKnobGeo.dispose();

  // Left-side (-X) angled elbow pipe + circular analog pressure gauge facing front (+Z)
  const gaugeY = L.bodyBotY + L.bodyH * 0.70;
  const gaugeX = -(L.rDrum + 0.078 * S);
  const gaugePipeGeo = makeTaperedTube([
    [-L.rDrum * 0.88, gaugeY - 0.08 * S, 0],
    [-L.rDrum - 0.045 * S, gaugeY - 0.06 * S, 0],
    [gaugeX, gaugeY - 0.015 * S, 0],
    [gaugeX, gaugeY, 0.010 * S]
  ], 0.016 * S, 12, 10);
  const gaugePipe = makeMesh('drum_gauge_pipe', gaugePipeGeo, matSteel);
  animGroup.add(gaugePipe);
  gaugePipeGeo.dispose();

  const rGauge = 0.058 * S;
  const gaugeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.026 * S],
    [rGauge * 0.92, -0.026 * S],
    [rGauge, -0.016 * S],
    [rGauge, 0.020 * S],
    [rGauge * 0.90, 0.026 * S],
    [0, 0.026 * S]
  ], 18));
  const gaugeBezel = markNamedPart(makeMesh('drum_pressure_gauge', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(gaugeX, gaugeY, 0.018 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_drum_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 18;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, -0.35 * Math.PI, 0.15 * Math.PI);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 5;
    for (let i = 0; i <= 8; i++) {
      const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r * 0.66, cy + Math.sin(ang) * r * 0.66);
      ctx2d.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PSI', cx, cy + r * 0.42, w * 0.5);

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(-0.22 * Math.PI) * r * 0.68, cy + Math.sin(-0.22 * Math.PI) * r * 0.68);
    ctx2d.stroke();

    ctx2d.fillStyle = '#2B3038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.22,
    metalness: 0.05,
    dayEmissive: '#FFF6E5',
    dayEmissiveIntensity: 0.04,
    nightEmissive: '#FFF6E5',
    nightEmissiveIntensity: 0.55
  });

  const gaugeFaceDia = rGauge * 1.66;
  mountSurfaceDecal('drum_gauge_dial', gaugeBezel, matGaugeDial, [gaugeFaceDia, gaugeFaceDia], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Secondary: Back-3/4 Polish — Rear pressure regulator manifold, bypass pipes & drain tap (-Z)
  const rearBlockY = L.bodyBotY + L.bodyH * 0.48;
  const rearBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.19 * S, 0.072 * S, 0.012 * S, 1, 2.6));
  const rearBlock = markNamedPart(makeMesh('drum_rear_regulator', rearBlockGeo, matIron));
  rearBlock.position.set(0, rearBlockY, -L.rDrum * 0.96);
  animGroup.add(rearBlock);
  rearBlockGeo.dispose();

  for (const [pi, sx] of [-1, 1].entries()) {
    const pipeGeo = makeTaperedTube([
      [sx * 0.042 * S, rearBlockY + 0.06 * S, -L.rDrum * 0.98],
      [sx * 0.062 * S, rearBlockY + 0.18 * S, -L.rDrum * 1.05],
      [sx * 0.048 * S, L.bodyBotY + L.bodyH * 0.84, -L.rDrum * 0.90]
    ], 0.013 * S, 10, 8);
    const pipe = makeMesh(`drum_rear_pipe_${pi + 1}`, pipeGeo, matSteel);
    animGroup.add(pipe);
    pipeGeo.dispose();
  }

  const drainTapGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.055 * S],
    [0.016 * S, 0.065 * S],
    [0, 0.065 * S]
  ], 10);
  const drainTap = makeMesh('drum_rear_drain_tap', drainTapGeo, matBrass);
  drainTap.rotation.x = -Math.PI * 0.5;
  drainTap.position.set(0, L.bodyBotY + L.bodyH * 0.14, -L.rDrum * 0.94);
  animGroup.add(drainTap);
  drainTapGeo.dispose();

  const rearLedGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
  const rearLed = makeMesh('drum_rear_status_led', rearLedGeo, matGlow, false);
  rearLed.position.set(0.036 * S, rearBlockY + 0.048 * S, -L.rDrum * 0.96 - 0.036 * S);
  animGroup.add(rearLed);
  rearLedGeo.dispose();

  // 8. Structure Knob: External Protective Roll-Cage & Carry Handles
  if (hasRollCage) {
    const rTube = 0.018 * S;
    const ringGeo = new THREE.TorusGeometry(L.rCage, rTube, 10, L.segRadial);
    for (const [ri, ry] of [L.cageBotY, L.cageTopY].entries()) {
      const ring = markNamedPart(makeMesh(`drum_cage_ring_${ri + 1}`, ringGeo, matIron));
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(0, ry, 0);
      animGroup.add(ring);
    }
    ringGeo.dispose();

    const cageAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (const [ci, ang] of cageAngles.entries()) {
      const cx = Math.cos(ang) * L.rCage;
      const cz = Math.sin(ang) * L.rCage;
      const ix = Math.cos(ang) * L.rDrum * 0.94;
      const iz = Math.sin(ang) * L.rDrum * 0.94;

      makeStrutBetween(
        `drum_cage_post_${ci + 1}`,
        [cx, L.cageBotY, cz],
        [cx, L.cageTopY, cz],
        rTube * 0.95,
        matIron,
        { embed: 0.010 * S, radialSeg: 10, parent: animGroup }
      );
      makeStrutBetween(
        `drum_cage_brace_bot_${ci + 1}`,
        [ix, L.cageBotY, iz],
        [cx, L.cageBotY, cz],
        rTube * 0.75,
        matSteel,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `drum_cage_brace_top_${ci + 1}`,
        [ix, L.cageTopY, iz],
        [cx, L.cageTopY, cz],
        rTube * 0.75,
        matSteel,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }

    for (const [hi, sx] of [-1, 1].entries()) {
      const handleGeo = makeTaperedTube([
        [sx * L.rCage * 0.96, L.cageTopY - 0.01 * S, -0.075 * S],
        [sx * (L.rCage + 0.036 * S), L.cageTopY + 0.025 * S, -0.055 * S],
        [sx * (L.rCage + 0.036 * S), L.cageTopY + 0.025 * S, 0.055 * S],
        [sx * L.rCage * 0.96, L.cageTopY - 0.01 * S, 0.075 * S]
      ], 0.013 * S, 12, 8);
      const handle = makeMesh(`drum_lift_handle_${hi + 1}`, handleGeo, matRubber);
      animGroup.add(handle);
      handleGeo.dispose();
    }
  }

  // 9. Recessed Top Manifold Interior: Energy Core (core_pivot) + Rotary Relief Valve (valve_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bayFloorY + 0.026 * S, 0.025 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const coreCollarGeo = makeLatheProfile([
    [0, -0.028 * S],
    [0.078 * S, -0.028 * S],
    [0.078 * S, 0.004 * S],
    [0.062 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 14);
  const coreCollar = makeMesh('drum_core_collar', coreCollarGeo, matSteel);
  corePivot.add(coreCollar);
  coreCollarGeo.dispose();

  const coreDomeGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.054 * S, 0.018 * S],
    [0.038 * S, 0.036 * S],
    [0, 0.044 * S]
  ], 14);
  const coreDome = markNamedPart(makeMesh('drum_core_cell', coreDomeGeo, matGlow, false));
  corePivot.add(coreDome);
  coreDomeGeo.dispose();

  const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [-0.095 * S, L.bayFloorY + 0.048 * S, -0.055 * S], {
    role: 'valve_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const stemGeo = makeLatheProfile([
    [0, -0.050 * S],
    [0.014 * S, -0.050 * S],
    [0.014 * S, 0.006 * S],
    [0, 0.006 * S]
  ], 10);
  const stemMesh = makeMesh('drum_valve_stem', stemGeo, matSteel);
  valvePivot.add(stemMesh);
  stemGeo.dispose();

  const rWheel = 0.052 * S;
  const wheelRimGeo = new THREE.TorusGeometry(rWheel, 0.010 * S, 8, 16);
  const wheelRim = markNamedPart(makeMesh('drum_valve_wheel', wheelRimGeo, matBrass));
  wheelRim.rotation.x = Math.PI * 0.5;
  valvePivot.add(wheelRim);
  wheelRimGeo.dispose();

  const spokeGeo = makeRoundedBox(rWheel * 1.9, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  for (const [si, rotY] of [0, Math.PI * 0.5].entries()) {
    const spoke = makeMesh(`drum_valve_spoke_${si + 1}`, spokeGeo, matBrass);
    spoke.rotation.y = rotY;
    valvePivot.add(spoke);
  }
  spokeGeo.dispose();

  // 10. Hinged Top Safety Hatch (lid_pivot at upper-rear rim Z <= 0, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [L.rLid * 0.96, -0.008 * S],
    [L.rLid * 1.02, 0.008 * S],
    [L.rLid * 1.00, 0.032 * S],
    [L.rLid * 0.84, L.lidDomeH * 0.78],
    [L.rLid * 0.52, L.lidDomeH],
    [0, L.lidDomeH]
  ], L.segRadial));
  const lidMesh = markNamedPart(makeMesh('drum_safety_lid', lidGeo, matDrum));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Cross-ribs on top of lid for crisp top-down silhouette
  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rLid * 1.56, 0.022 * S, 0.034 * S, 0.006 * S, 1, 2.4));
  for (const [ri, rotY] of [0, Math.PI * 0.5].entries()) {
    const rib = makeMesh(`drum_lid_rib_${ri + 1}`, lidRibGeo, matIron);
    rib.position.set(0, L.lidDomeH * 0.86, lidCenterZ);
    rib.rotation.y = rotY;
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  // Top center warning beacon dome (localized night accent)
  const beaconBaseGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.040 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 12);
  const beaconBase = makeMesh('drum_lid_beacon_base', beaconBaseGeo, matSteel);
  beaconBase.position.set(0, L.lidDomeH - 0.004 * S, lidCenterZ);
  lidOffset.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconLensGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.030 * S, 0.014 * S],
    [0.018 * S, 0.026 * S],
    [0, 0.030 * S]
  ], 12);
  const beaconLens = makeMesh('drum_lid_beacon_lens', beaconLensGeo, matGlow, false);
  beaconLens.position.set(0, L.lidDomeH + 0.012 * S, lidCenterZ);
  lidOffset.add(beaconLens);
  beaconLensGeo.dispose();

  // Rear hinge knuckles & front brass toggle latch clasp
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.036 * S, 0.048 * S, 0.007 * S, 1, 2.4));
  for (const [ki, sx] of [-1, 1].entries()) {
    const knuckle = makeMesh(`drum_hinge_knuckle_${ki + 1}`, hingeGeo, matSteel);
    knuckle.position.set(sx * 0.068 * S, 0.004 * S, 0.012 * S);
    lidOffset.add(knuckle);
  }
  hingeGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.030 * S], [0.032 * S, 0.030 * S], [0.026 * S, -0.044 * S], [-0.026 * S, -0.044 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latch = markNamedPart(makeMesh('drum_lid_latch', latchGeo, matBrass));
  latch.position.set(0, 0.004 * S, lidCenterZ + L.rLid + 0.008 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // Tertiary: Chunky 1.5x domed brass rivets around top chime collar
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI * 0.125;
    const rivet = makeMesh(`drum_chime_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang) * L.rDrum * 0.96, L.rimTopY + 0.006 * S, Math.sin(ang) * L.rDrum * 0.96);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.bayFloorY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.042 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('side_coupling', animGroup, [L.rDrum * 0.92 + 0.12 * S, portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_fuel_drum_body',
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