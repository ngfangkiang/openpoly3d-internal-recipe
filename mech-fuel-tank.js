// Asset: mech_fuel_tank | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy pressurized mech fuel tank with skid plinth, sight glass, pressure gauge, hinged refueling hatch, and optional roll cage.
// Rig: hinge_mechanism (lid_pivot -X open, core_pivot energy core) | Sockets: interior_socket, top_stack, slot_1, slot_2

export const meta = {
  id: 'mech_fuel_tank',
  name: 'Mech Fuel Tank',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'openable_container', 'destructible_hazard', 'refuel_station', 'customizable_colorway'],
  sceneTags: ['mech', 'fuel_tank', 'industrial', 'sci_fi', 'hazard', 'prop', 'destructible'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed top refueling chamber for fuel cells or status VFX',
    top_stack: 'Top surface of armored hatch lid for stacking small props',
    slot_1: 'Front refueling coupling port for mech hoses or pipe connections',
    slot_2: 'Side auxiliary pressure manifold port for pipe or conduit routing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_amber',
      options: ['hazard_amber', 'military_olive', 'cryo_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 0.96,
      max: 1.72,
      step: 0.08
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
      label: 'Hazard Amber Tank',
      values: { colorway: 'hazard_amber', accentColor: '', tankHeight: 1.32, hasRollCage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Canister',
      values: { colorway: 'military_olive', accentColor: '', tankHeight: 0.96, hasRollCage: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Depot Reservoir',
      values: { colorway: 'hazard_amber', accentColor: '', tankHeight: 1.72, hasRollCage: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cryo Plasma Night Cell',
      values: { colorway: 'cryo_cobalt', accentColor: '#00E5FF', tankHeight: 1.40, hasRollCage: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Reserve Tank',
      values: { colorway: 'military_olive', accentColor: '#FF9E2C', tankHeight: 1.24, hasRollCage: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'mech_ammo_crate',
    'hydraulic_refuel_pump',
    'industrial_hazard_barricade',
    'plasma_coolant_barrel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_amber', 'military_olive', 'cryo_cobalt'], 'hazard_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.96, 1.72, 1.32);
  const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasRollCage, openAmount, nightMode, scale: scaleVal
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
    hazard_amber:   { armor: '#D67B24', frame: '#323842', steel: '#9AA6B4', brass: '#D4A24C', core: '#FF9E2C', stripe: '#F2B83B' },
    military_olive: { armor: '#4E6346', frame: '#2E343B', steel: '#8B95A2', brass: '#C89B48', core: '#FF5E2B', stripe: '#E0A838' },
    cryo_cobalt:    { armor: '#2E62A8', frame: '#293242', steel: '#B4C2D2', brass: '#D4A857', core: '#00E5FF', stripe: '#56C8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_amber;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const footH = 0.045 * S;
  const plinthW = 0.88 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.88 * S;
  const plinthY = footH + plinthH * 0.5;
  const tankBaseY = footH + plinthH;
  const rTank = 0.33 * S;
  const collarH = 0.14 * S;
  const tankBodyH = Math.max(0.56 * S, tankHeight * S - tankBaseY - collarH - 0.06 * S);
  const collarW = rTank * 1.46;
  const collarD = rTank * 1.46;
  const collarY = tankBaseY + tankBodyH - 0.025 * S;
  const lidHingeY = collarY + collarH;
  const lidHingeZ = -collarD * 0.5;
  const lidH = 0.064 * S;
  const lidArchH = 0.062 * S;
  const rCore = rTank * 0.34;
  const rGauge = 0.072 * S;
  const rNozzle = 0.048 * S;
  const rPipe = 0.024 * S;
  const rValve = 0.056 * S;
  const cageHalfX = plinthW * 0.44;
  const cageHalfZ = plinthD * 0.44;
  const cageTopY = tankBaseY + tankBodyH + collarH * 0.62;
  const sightW = 0.16 * S;
  const sightH = tankBodyH * 0.52;
  const sightY = tankBaseY + tankBodyH * 0.50;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthY, tankBaseY, rTank,
    collarH, tankBodyH, collarW, collarD, collarY, lidHingeY, lidHingeZ,
    lidH, lidArchH, rCore, rGauge, rNozzle, rPipe, rValve,
    cageHalfX, cageHalfZ, cageTopY, sightW, sightH, sightY
  });

  const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
    color: pal.armor,
    roughness: 0.44,
    metalness: 0.18,
    hdrMetalness: 0.34,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matFrame = makeMat('mat_tank_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.84,
    metalness: 0.06,
    microTexture: true,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
    color: '#AEE4FA',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const matCore = makeMat('mat_fuel_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
    if (matByName.mat_tank_frame) matByName.mat_tank_frame.color.set(p.frame);
    if (matByName.mat_tank_steel) matByName.mat_tank_steel.color.set(p.steel);
    if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
    if (matByName.mat_fuel_core) {
      matByName.mat_fuel_core.color.set(cHex);
      setDayEmissive(matByName.mat_fuel_core, cHex, 0.28);
      setNightEmissive(matByName.mat_fuel_core, cHex, 1.45);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, 2.55, 0.96));
  const plinthMesh = markNamedPart(makeMesh('tank_skid_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.plinthY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.footH, 0.16 * S, 0.012 * S, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tank_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.10 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.10 * S));
      animGroup.add(foot);

      const bolt = makeMesh(`tank_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.075 * S), L.tankBaseY + 0.008 * S, sz * (L.plinthD * 0.5 - 0.075 * S));
      animGroup.add(bolt);
    }

    const skidRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.042 * S, L.plinthD * 0.84, 0.009 * S, 1, 2.8));
    const skidRail = makeMesh(`tank_skid_rail_${sx > 0 ? 'l' : 'r'}`, skidRailGeo, matSteel);
    skidRail.position.set(sx * (L.plinthW * 0.5 + 0.012 * S), L.plinthY, 0);
    animGroup.add(skidRail);
    skidRailGeo.dispose();
  }
  footGeo.dispose();
  boltGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_tank_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    const stripeW = 28;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - 22, 34);
      ctx2d.lineTo(x - 22, 34);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 34);
      ctx2d.lineTo(x + stripeW, h - 34);
      ctx2d.lineTo(x + stripeW - 22, h);
      ctx2d.lineTo(x - 22, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 38, w - 16, h - 76);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MECH FUEL // H-07', w * 0.5, h * 0.52, w - 48);
  }, { width: 512, height: 160, roughness: 0.42, metalness: 0.14 });

  mountSurfaceDecal('tank_front_hazard_stencil', plinthMesh, matHazardDecal, [L.plinthW * 0.62, L.plinthH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const vesselProfile = [
    [0, 0],
    [L.rTank * 0.88, 0],
    [L.rTank * 0.96, 0.045 * S],
    [L.rTank, 0.10 * S],
    [L.rTank, L.tankBodyH * 0.46],
    [L.rTank * 0.975, L.tankBodyH * 0.49],
    [L.rTank * 0.975, L.tankBodyH * 0.51],
    [L.rTank, L.tankBodyH * 0.54],
    [L.rTank, L.tankBodyH - 0.11 * S],
    [L.rTank * 0.92, L.tankBodyH - 0.045 * S],
    [L.rTank * 0.78, L.tankBodyH],
    [0, L.tankBodyH]
  ];
  const vesselGeo = makeLatheProfile(vesselProfile, lodSeg(24, 16), null, 38);
  const vesselMesh = markNamedPart(makeMesh('tank_main_vessel', vesselGeo, matArmor));
  vesselMesh.position.set(0, L.tankBaseY - 0.015 * S, 0);
  animGroup.add(vesselMesh);
  vesselGeo.dispose();

  const bandProfile = [
    [L.rTank * 0.98, -0.028 * S],
    [L.rTank + 0.022 * S, -0.024 * S],
    [L.rTank + 0.026 * S, 0],
    [L.rTank + 0.022 * S, 0.024 * S],
    [L.rTank * 0.98, 0.028 * S]
  ];
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile(bandProfile, lodSeg(24, 16), null, 32));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.072 * S, 0.064 * S, 0.010 * S, 1, 2.8));
  for (const [bIdx, frac] of [[1, 0.25], [2, 0.75]]) {
    const bandY = L.tankBaseY + L.tankBodyH * frac;
    const band = markNamedPart(makeMesh(`tank_compression_band_${bIdx}`, bandGeo, matSteel));
    band.position.set(0, bandY, 0);
    animGroup.add(band);
    for (const sx of [-1, 1]) {
      const clampBlk = makeMesh(`tank_band_clamp_${bIdx}_${sx > 0 ? 'l' : 'r'}`, clampGeo, matBrass);
      clampBlk.position.set(sx * (L.rTank + 0.018 * S), bandY, 0);
      animGroup.add(clampBlk);
    }
  }
  bandGeo.dispose();
  clampGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.tankBodyH * 0.76, 0.052 * S, 0.009 * S, 1, 2.6));
  const diagAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.25, -Math.PI * 0.75];
  for (const [rIdx, ang] of diagAngles.entries()) {
    const rib = makeMesh(`tank_armor_rib_${rIdx + 1}`, ribGeo, matFrame);
    rib.position.set(Math.sin(ang) * (L.rTank - 0.004 * S), L.tankBaseY + L.tankBodyH * 0.49, Math.cos(ang) * (L.rTank - 0.004 * S));
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const sightFrameGeo = makeRecessedPanel(L.sightW, L.sightH, 0.068 * S, 0.026 * S, 0.042 * S, 0.008 * S, { upAxis: '+z' });
  const sightFrame = markNamedPart(makeMesh('tank_sight_glass_frame', sightFrameGeo, matSteel));
  sightFrame.position.set(0, L.sightY, L.rTank - 0.006 * S);
  animGroup.add(sightFrame);
  sightFrameGeo.dispose();

  const fluidH = L.sightH - 0.068 * S;
  const fluidProfile = [
    [0, 0],
    [0.036 * S, 0],
    [0.036 * S, fluidH],
    [0, fluidH]
  ];
  const fluidGeo = makeLatheProfile(fluidProfile, lodSeg(12, 8), [1.0, 1.0, 0.55]);
  const fluidMesh = markNamedPart(makeMesh('tank_fuel_sight_column', fluidGeo, matCore, false));
  fluidMesh.position.set(0, L.sightY - fluidH * 0.5, L.rTank + 0.006 * S);
  animGroup.add(fluidMesh);
  fluidGeo.dispose();

  const glassPaneGeo = makeRoundedBox(L.sightW - 0.056 * S, L.sightH - 0.056 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const glassPane = markNamedPart(makeMesh('tank_sight_glass_pane', glassPaneGeo, matGlass, false));
  glassPane.position.set(0, L.sightY, L.rTank + 0.028 * S);
  animGroup.add(glassPane);
  glassPaneGeo.dispose();

  const guardBarGeo = makeRoundedBox(L.sightW - 0.018 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  for (const [gIdx, fY] of [[1, -0.24], [2, 0.0], [3, 0.24]]) {
    const bar = makeMesh(`tank_sight_guard_${gIdx}`, guardBarGeo, matBrass);
    bar.position.set(0, L.sightY + L.sightH * fY, L.rTank + 0.038 * S);
    animGroup.add(bar);
  }
  guardBarGeo.dispose();

  const nozzleProfile = [
    [0, 0],
    [L.rNozzle * 1.18, 0],
    [L.rNozzle * 1.18, 0.026 * S],
    [L.rNozzle * 0.85, 0.034 * S],
    [L.rNozzle * 0.85, 0.088 * S],
    [L.rNozzle * 1.08, 0.095 * S],
    [L.rNozzle * 1.08, 0.125 * S],
    [0, 0.125 * S]
  ];
  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile(nozzleProfile, lodSeg(14, 10), null, 35));
  const frontPortX = 0.19 * S;
  const frontPortY = L.tankBaseY + 0.14 * S;
  const frontPortZ = L.rTank * 0.80;
  const frontPort = markNamedPart(makeMesh('tank_refuel_coupling', nozzleGeo, matBrass));
  frontPort.rotation.x = Math.PI * 0.5;
  frontPort.position.set(frontPortX, frontPortY, frontPortZ);
  animGroup.add(frontPort);
  nozzleGeo.dispose();

  const valveRing = markNamedPart(makeMesh('tank_shutoff_valve', new THREE.TorusGeometry(L.rValve, 0.011 * S, 8, 16), matBrass));
  valveRing.rotation.x = Math.PI * 0.5;
  valveRing.position.set(frontPortX, frontPortY + 0.072 * S, frontPortZ + 0.062 * S);
  animGroup.add(valveRing);

  const valveStem = makeStrutBetween('tank_valve_stem', [frontPortX, frontPortY + 0.01 * S, frontPortZ + 0.062 * S], [frontPortX, frontPortY + 0.072 * S, frontPortZ + 0.062 * S], 0.012 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
  const spokeGeo = makeRoundedBox(L.rValve * 1.85, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (let sp = 0; sp < 2; sp++) {
    const spoke = makeMesh(`tank_valve_spoke_${sp + 1}`, spokeGeo, matBrass);
    spoke.position.set(frontPortX, frontPortY + 0.072 * S, frontPortZ + 0.062 * S);
    spoke.rotation.y = sp * Math.PI * 0.5;
    animGroup.add(spoke);
  }
  spokeGeo.dispose();

  const gaugePipePts = [
    [L.rTank * 0.90, L.tankBaseY + L.tankBodyH * 0.34, 0.04 * S],
    [L.rTank + 0.075 * S, L.tankBaseY + L.tankBodyH * 0.38, 0.04 * S],
    [L.rTank + 0.088 * S, L.tankBaseY + L.tankBodyH * 0.62, 0.04 * S]
  ];
  const gaugePipeGeo = makeTaperedTube(gaugePipePts, L.rPipe * 0.78, lodSeg(14, 10), 8, { capEnds: true });
  const gaugePipe = markNamedPart(makeMesh('tank_pressure_pipe', gaugePipeGeo, matSteel));
  animGroup.add(gaugePipe);
  gaugePipeGeo.dispose();

  const gaugeProfile = [
    [0, -0.028 * S],
    [L.rGauge * 0.90, -0.028 * S],
    [L.rGauge, -0.016 * S],
    [L.rGauge, 0.024 * S],
    [L.rGauge * 0.88, 0.032 * S],
    [0, 0.032 * S]
  ];
  const gaugeGeo = bakeConvexEdgeHighlight(makeLatheProfile(gaugeProfile, lodSeg(18, 12), null, 35));
  const gaugeMesh = markNamedPart(makeMesh('tank_pressure_gauge', gaugeGeo, matBrass));
  gaugeMesh.rotation.z = -Math.PI * 0.5;
  gaugeMesh.position.set(L.rTank + 0.092 * S, L.tankBaseY + L.tankBodyH * 0.66, 0.04 * S);
  animGroup.add(gaugeMesh);
  gaugeGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_pressure_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2E333B';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.76, -Math.PI * 0.2, Math.PI * 0.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2E333B';
    ctx2d.lineWidth = 5;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.58, cy - r * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2E333B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PSI', cx, cy + r * 0.48, w * 0.45);
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.10, clipCircle: true });

  const dialDiam = L.rGauge * 1.52;
  mountSurfaceDecal('tank_gauge_dial_face', gaugeMesh, matDialDecal, [dialDiam, dialDiam], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const auxPipePts = [
    [-L.rTank * 0.88, L.tankBaseY + L.tankBodyH * 0.22, 0],
    [-L.rTank - 0.068 * S, L.tankBaseY + L.tankBodyH * 0.24, 0],
    [-L.rTank - 0.068 * S, L.tankBaseY + L.tankBodyH * 0.78, 0],
    [-L.rTank * 0.86, L.tankBaseY + L.tankBodyH * 0.82, 0]
  ];
  const auxPipeGeo = makeTaperedTube(auxPipePts, L.rPipe, lodSeg(16, 10), 8, { capEnds: true });
  const auxPipe = markNamedPart(makeMesh('tank_side_breather_pipe', auxPipeGeo, matSteel));
  animGroup.add(auxPipe);
  auxPipeGeo.dispose();

  const sidePortGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.048 * S], [0.032 * S, 0.064 * S], [0, 0.064 * S]
  ], 12));
  const sidePort = markNamedPart(makeMesh('tank_aux_manifold_port', sidePortGeo, matBrass));
  sidePort.rotation.z = Math.PI * 0.5;
  sidePort.position.set(-L.rTank - 0.062 * S, L.tankBaseY + L.tankBodyH * 0.50, 0);
  animGroup.add(sidePort);
  sidePortGeo.dispose();

  for (const [hIdx, sx] of [[1, -0.11 * S], [2, 0.11 * S]]) {
    const hosePts = [
      [sx, L.tankBaseY + 0.02 * S, -L.rTank * 0.90],
      [sx, L.tankBaseY + L.tankBodyH * 0.18, -L.rTank - 0.062 * S],
      [sx, L.tankBaseY + L.tankBodyH * 0.76, -L.rTank - 0.062 * S],
      [sx, L.tankBaseY + L.tankBodyH * 0.88, -L.rTank * 0.82]
    ];
    const hoseGeo = makeTaperedTube(hosePts, L.rPipe * 0.92, lodSeg(16, 10), 8, { capEnds: true });
    const hose = makeMesh(`tank_rear_return_hose_${hIdx}`, hoseGeo, matFrame);
    animGroup.add(hose);
    hoseGeo.dispose();
  }
  const rearGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.042 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const rearGuard = markNamedPart(makeMesh('tank_rear_manifold_guard', rearGuardGeo, matSteel));
  rearGuard.position.set(0, L.tankBaseY + L.tankBodyH * 0.50, -L.rTank - 0.072 * S);
  animGroup.add(rearGuard);
  rearGuardGeo.dispose();

  const collarGeo = makeRecessedPanel(L.collarW, L.collarH, L.collarD, 0.052 * S, L.collarH * 0.74, 0.014 * S, { upAxis: '+y' });
  const collarMesh = markNamedPart(makeMesh('tank_refuel_collar', collarGeo, matFrame));
  collarMesh.position.set(0, L.collarY + L.collarH * 0.5, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.collarY + L.collarH * 0.52, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.78, 1)));
  const coreMesh = markNamedPart(makeMesh('tank_plasma_fuel_cell', coreGeo, matCore, false));
  coreMesh.scale.set(1.0, 0.78, 1.0);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.rCore * 0.92, 0.014 * S, 8, 16);
  const coreRing = makeMesh('tank_core_retainer_ring', coreRingGeo, matBrass);
  coreRing.rotation.x = Math.PI * 0.5;
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.collarW, L.collarW * 0.96, L.lidH, L.collarD, L.collarD * 0.96, L.lidArchH, {
    hollow: true,
    wallThickness: 0.032 * S
  });
  const lidMesh = markNamedPart(makeMesh('tank_armored_hatch', lidGeo, matArmor));
  lidMesh.position.set(0, L.lidH * 0.5, L.collarD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.052 * S, 0.056 * S, L.lidH + 0.014 * S, L.collarD + 0.020 * S, L.collarD + 0.022 * S, L.lidArchH + 0.012 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [lbIdx, bx] of [[1, -L.collarW * 0.28], [2, L.collarW * 0.28]]) {
    const lBand = makeMesh(`tank_hatch_rib_${lbIdx}`, lidBandGeo, matSteel);
    lBand.position.set(bx, L.lidH * 0.5, L.collarD * 0.5);
    lidOffset.add(lBand);
  }
  lidBandGeo.dispose();

  const hatchHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.064 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  const hatchHasp = makeMesh('tank_hatch_latch', hatchHaspGeo, matBrass);
  hatchHasp.position.set(0, 0.008 * S, L.collarD + 0.014 * S);
  lidOffset.add(hatchHasp);
  hatchHaspGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  const statusLed = makeMesh('tank_hatch_status_led', statusLedGeo, matCore, false);
  statusLed.position.set(0, L.lidH * 0.65, L.collarD + 0.010 * S);
  lidOffset.add(statusLed);
  statusLedGeo.dispose();

  const handlePts = [
    [-0.085 * S, L.lidH + L.lidArchH - 0.010 * S, L.collarD * 0.5],
    [-0.085 * S, L.lidH + L.lidArchH + 0.042 * S, L.collarD * 0.5],
    [0.085 * S, L.lidH + L.lidArchH + 0.042 * S, L.collarD * 0.5],
    [0.085 * S, L.lidH + L.lidArchH - 0.010 * S, L.collarD * 0.5]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.014 * S, 12, 8, { capEnds: true });
  const handleMesh = markNamedPart(makeMesh('tank_hatch_handle', handleGeo, matSteel));
  lidOffset.add(handleMesh);
  handleGeo.dispose();

  if (hasRollCage) {
    const rCage = 0.024 * S;
    const lugGeo = new THREE.TorusGeometry(0.040 * S, 0.011 * S, 8, 14, Math.PI);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      for (const sz of [-1, 1]) {
        const fbTag = sz > 0 ? 'f' : 'b';
        makeStrutBetween(
          `tank_cage_post_${sideTag}_${fbTag}`,
          [sx * L.cageHalfX, L.tankBaseY - 0.02 * S, sz * L.cageHalfZ],
          [sx * L.cageHalfX, L.cageTopY, sz * L.cageHalfZ],
          rCage,
          matSteel,
          { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
        );
      }
      makeStrutBetween(
        `tank_cage_top_rail_${sideTag}`,
        [sx * L.cageHalfX, L.cageTopY, -L.cageHalfZ],
        [sx * L.cageHalfX, L.cageTopY, L.cageHalfZ],
        rCage * 0.92,
        matSteel,
        { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
      );
      makeStrutBetween(
        `tank_cage_mid_brace_${sideTag}`,
        [sx * L.cageHalfX, L.tankBaseY + L.tankBodyH * 0.50, -L.cageHalfZ],
        [sx * L.cageHalfX, L.tankBaseY + L.tankBodyH * 0.50, L.cageHalfZ],
        rCage * 0.72,
        matFrame,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );

      const lug = makeMesh(`tank_lifting_lug_${sideTag}`, lugGeo, matBrass);
      lug.rotation.y = Math.PI * 0.5;
      lug.position.set(sx * L.cageHalfX, L.cageTopY + 0.012 * S, 0);
      animGroup.add(lug);
    }
    lugGeo.dispose();

    const crossBarY = L.tankBaseY + L.tankBodyH * 0.86;
    makeStrutBetween(
      'tank_cage_front_bar',
      [-L.cageHalfX, crossBarY, L.cageHalfZ],
      [L.cageHalfX, crossBarY, L.cageHalfZ],
      rCage * 0.85,
      matSteel,
      { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
    );
    makeStrutBetween(
      'tank_cage_rear_bar',
      [-L.cageHalfX, crossBarY, -L.cageHalfZ],
      [L.cageHalfX, crossBarY, -L.cageHalfZ],
      rCage * 0.85,
      matSteel,
      { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
    );
  }

  addSocket('interior_socket', animGroup, [0, L.collarY + L.collarH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.044 * S, L.collarD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [frontPortX, frontPortY, frontPortZ + 0.125 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.rTank - 0.126 * S, L.tankBaseY + L.tankBodyH * 0.50, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_mech_fuel_tank_body',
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