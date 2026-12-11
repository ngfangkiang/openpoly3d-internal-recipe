// Asset: giant_rubber_garden_hose | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted giant coiled rubber garden hose with brass spray gun, articulated trigger, shutoff valve, PSI gauge & cinch straps.

export const meta = {
  id: 'giant_rubber_garden_hose',
  name: 'Giant Rubber Garden Hose',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'water_emitter', 'customizable_colorway'],
  sceneTags: ['garden', 'hose', 'outdoor', 'giant', 'rubber', 'backyard', 'water', 'camping'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the coiled hose stack for small outdoor props',
    interior_socket: 'Center floor well inside the giant rubber coil',
    slot_1: 'Front tip of the brass spray nozzle for water stream VFX or pipe fittings',
    slot_2: 'Rear female brass intake coupler for connecting water spigots or supply pipes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_garden_green',
      options: ['classic_garden_green', 'heavy_duty_yellow', 'terracotta_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    hasCinchStraps: {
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
      label: 'Classic Garden Coil',
      values: { colorway: 'classic_garden_green', accentColor: '', coilTiers: 3, hasCinchStraps: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Utility Coil',
      values: { colorway: 'heavy_duty_yellow', accentColor: '', coilTiers: 2, hasCinchStraps: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Colossal 5-Tier Hose',
      values: { colorway: 'classic_garden_green', accentColor: '', coilTiers: 5, hasCinchStraps: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Pressurized Night Flow',
      values: { colorway: 'terracotta_pro', accentColor: '#00E5FF', coilTiers: 4, hasCinchStraps: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Unstrapped Industrial Coil',
      values: { colorway: 'heavy_duty_yellow', accentColor: '#FF9E2C', coilTiers: 4, hasCinchStraps: false, openAmount: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'brass_garden_spigot_post',
    'giant_watering_can',
    'wooden_garden_hose_reel',
    'terracotta_flower_pot_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_garden_green', 'heavy_duty_yellow', 'terracotta_pro'], 'classic_garden_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilTiers = clampInt(options.coilTiers, 2, 5, 3);
  const hasCinchStraps = options.hasCinchStraps !== undefined ? Boolean(options.hasCinchStraps) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilTiers, hasCinchStraps, openAmount, nightMode, scale: scaleVal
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
    classic_garden_green: {
      rubber: '#348C56',
      stripe: '#8FE06C',
      grip: '#2B323B',
      strap: '#5A3A22',
      brass: '#D4A24C',
      steel: '#A8B6C4',
      valve: '#C93B4B',
      glow: '#00E5FF'
    },
    heavy_duty_yellow: {
      rubber: '#E0A82E',
      stripe: '#2E333B',
      grip: '#262B33',
      strap: '#3D4450',
      brass: '#D9A648',
      steel: '#B8C4D0',
      valve: '#2F6FD6',
      glow: '#FF9E2C'
    },
    terracotta_pro: {
      rubber: '#B8543B',
      stripe: '#E8C088',
      grip: '#332C28',
      strap: '#4D3222',
      brass: '#DDA94F',
      steel: '#9AA6B4',
      valve: '#3B8C5A',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_garden_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rHose = 0.088 * S;
  const rCoil = 0.66 * S;
  const tierPitch = rHose * 1.82;
  const yBase = rHose * 0.98;
  const coilTopY = yBase + (coilTiers - 1) * tierPitch;
  const nozzleX = 0;
  const nozzleGripBotY = coilTopY + rHose * 1.35;
  const nozzleGripH = 0.24 * S;
  const nozzleBarrelY = nozzleGripBotY + nozzleGripH + 0.045 * S;
  const nozzleZ = rCoil * 0.72;
  const nozzleTipLocalZ = 0.095 * S;
  const intakeX = -rCoil * 0.56;
  const intakeY = yBase + 0.015 * S;
  const intakeZ = -rCoil * 1.06;
  const rGauge = 0.078 * S;

  const L = strictLayout({
    S,
    coilTiers,
    hasCinchStraps,
    rHose,
    rCoil,
    tierPitch,
    yBase,
    coilTopY,
    nozzleX,
    nozzleGripBotY,
    nozzleGripH,
    nozzleBarrelY,
    nozzleZ,
    nozzleTipLocalZ,
    intakeX,
    intakeY,
    intakeZ,
    rGauge
  });

  const matRubber = makeMat('mat_hose_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.60,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStripe = makeMat('mat_hose_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.50,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGrip = makeMat('mat_hose_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.78,
    metalness: 0.03,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matStrap = makeMat('mat_strap_leather', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matValve = makeMat('mat_valve_handle', 'cloth_accent', {
    color: pal.valve,
    roughness: 0.44,
    metalness: 0.06
  });
  const matGlow = makeMat('mat_pressure_glow', 'emissive_core', {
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
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });

  const matGaugeDial = makeCanvasDecal('mat_psi_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#F7F3E6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();

    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
      const rIn = i % 2 === 0 ? rad * 0.68 : rad * 0.78;
      const rOut = rad * 0.90;
      ctx2d.strokeStyle = i >= 8 ? '#C93B4B' : '#2E333B';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
      ctx2d.lineTo(cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PSI', cx, cy + rad * 0.42, rad * 0.9);

    const needleAng = Math.PI * 0.78 + (0.25 + openAmount * 0.65) * Math.PI * 1.44;
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(needleAng) * rad * 0.72, cy + Math.sin(needleAng) * rad * 0.72);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.13, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.08,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_nozzle_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HYDRO-MAX', w * 0.5, h * 0.42, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('HEAVY DUTY', w * 0.5, h * 0.74, w - 36);
  }, {
    width: 256,
    height: 128,
    roughness: 0.36,
    metalness: 0.20
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_garden_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hose_rubber) matByName.mat_hose_rubber.color.set(p.rubber);
    if (matByName.mat_hose_stripe) matByName.mat_hose_stripe.color.set(p.stripe);
    if (matByName.mat_hose_grip) matByName.mat_hose_grip.color.set(p.grip);
    if (matByName.mat_strap_leather) matByName.mat_strap_leather.color.set(p.strap);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_valve_handle) matByName.mat_valve_handle.color.set(p.valve);
    if (matByName.mat_pressure_glow) {
      matByName.mat_pressure_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pressure_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_pressure_glow, gHex, 1.35);
    }
    if (matByName.mat_psi_gauge_dial) {
      setDayEmissive(matByName.mat_psi_gauge_dial, '#000000', 0.0);
      setNightEmissive(matByName.mat_psi_gauge_dial, gHex, 0.55);
    }
  });

  // ---- 1. Primary Mass: Giant Helical Coiled Rubber Hose + Outer Brand Stripe ----
  const coilGroup = makeGroup('hose_coil_group');
  animGroup.add(coilGroup);

  const hosePts = [];
  const stripePts = [];

  // Rear intake lead-in from female coupler into bottom coil
  hosePts.push([L.intakeX, L.intakeY, L.intakeZ + 0.04 * S]);
  hosePts.push([L.intakeX * 0.92, L.yBase, -L.rCoil * 0.92]);

  const thetaStart = -Math.PI * 0.66;
  const totalSweep = L.coilTiers * Math.PI * 2 + Math.PI * 0.96;
  const helixSamples = L.coilTiers * 16 + 8;

  for (let i = 0; i <= helixSamples; i++) {
    const u = i / helixSamples;
    const theta = thetaStart + u * totalSweep;
    const tierF = u * (L.coilTiers - 1);
    const wobble = Math.sin(theta * 2.0 + tierF * 1.4) * 0.018 * S;
    const rad = L.rCoil + wobble;
    const y = L.yBase + tierF * L.tierPitch;
    const px = Math.cos(theta) * rad;
    const pz = Math.sin(theta) * rad;
    hosePts.push([px, y, pz]);

    const rStripe = rad + L.rHose * 0.86;
    stripePts.push([Math.cos(theta) * rStripe, y, Math.sin(theta) * rStripe]);
  }

  // Front-top lead-out curving smoothly upward into the brass spray gun grip base
  hosePts.push([L.rCoil * 0.22, L.coilTopY + L.rHose * 0.58, L.rCoil * 0.94]);
  hosePts.push([L.rCoil * 0.06, L.coilTopY + L.rHose * 1.04, L.nozzleZ + 0.08 * S]);
  hosePts.push([L.nozzleX, L.nozzleGripBotY - 0.045 * S, L.nozzleZ + 0.02 * S]);
  hosePts.push([L.nozzleX, L.nozzleGripBotY + 0.02 * S, L.nozzleZ]);

  const hoseGeo = makeTaperedTube(
    hosePts,
    L.rHose,
    lodSeg(L.coilTiers * 24 + 24, 56),
    lodSeg(14, 10),
    { profile: 'round', capEnds: true }
  );
  const hoseMesh = markNamedPart(makeMesh('giant_rubber_hose_coil', hoseGeo, matRubber));
  coilGroup.add(hoseMesh);
  hoseGeo.dispose();

  const stripeGeo = makeTaperedTube(
    stripePts,
    0.018 * S,
    lodSeg(L.coilTiers * 18 + 10, 40),
    lodSeg(7, 6),
    { profile: 'round', capEnds: true }
  );
  const stripeMesh = makeMesh('hose_outer_stripe', stripeGeo, matStripe);
  coilGroup.add(stripeMesh);
  stripeGeo.dispose();

  // ---- 2. Secondary Mass: Front Hero Brass Spray Nozzle Gun + Articulated Trigger ----
  const nozzleGroup = makeGroup('spray_nozzle_group');
  animGroup.add(nozzleGroup);

  const hexPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  // Brass crimp ferrule connecting hose end to spray gun grip
  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [L.rHose * 1.12, 0],
    [L.rHose * 1.14, 0.025 * S],
    [L.rHose * 1.06, 0.038 * S],
    [L.rHose * 1.12, 0.055 * S],
    [L.rHose * 1.04, 0.090 * S],
    [L.rHose * 0.88, 0.112 * S],
    [0, 0.112 * S]
  ], lodSeg(16, 12));
  const nozzleFerrule = markNamedPart(makeMesh('nozzle_crimp_ferrule', ferruleGeo, matBrass));
  nozzleFerrule.position.set(L.nozzleX, L.nozzleGripBotY - 0.068 * S, L.nozzleZ);
  nozzleGroup.add(nozzleFerrule);
  ferruleGeo.dispose();

  // Hexagonal swivel coupling nut
  const hexNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    hexPts(L.rHose * 1.06),
    0.056 * S,
    0.008 * S,
    { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const nozzleHexNut = makeMesh('nozzle_swivel_hex_nut', hexNutGeo, matBrass);
  nozzleHexNut.position.set(L.nozzleX, L.nozzleGripBotY + 0.044 * S, L.nozzleZ);
  nozzleGroup.add(nozzleHexNut);
  hexNutGeo.dispose();

  // Sculpted pistol grip core + knurled rubber sleeve
  const gripCoreGeo = makeRoundedBox(0.105 * S, L.nozzleGripH, 0.125 * S, 0.026 * S, 2, 2.3, 0.94);
  const gripCore = markNamedPart(makeMesh('nozzle_pistol_grip', gripCoreGeo, matSteel));
  gripCore.position.set(L.nozzleX, L.nozzleGripBotY + L.nozzleGripH * 0.5 + 0.02 * S, L.nozzleZ);
  nozzleGroup.add(gripCore);
  gripCoreGeo.dispose();

  const gripSleeveGeo = makeRoundedBox(0.118 * S, L.nozzleGripH * 0.72, 0.136 * S, 0.028 * S, 2, 2.3);
  const gripSleeve = makeMesh('nozzle_grip_rubber_sleeve', gripSleeveGeo, matGrip);
  gripSleeve.position.set(L.nozzleX, L.nozzleGripBotY + L.nozzleGripH * 0.48 + 0.02 * S, L.nozzleZ);
  nozzleGroup.add(gripSleeve);
  gripSleeveGeo.dispose();

  // Main horizontal spray gun barrel housing
  const barrelLen = 0.34 * S;
  const barrelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.135 * S, barrelLen, 0.032 * S, 2, 2.35));
  const barrelMesh = markNamedPart(makeMesh('nozzle_barrel_housing', barrelGeo, matBrass));
  barrelMesh.position.set(L.nozzleX, L.nozzleBarrelY, L.nozzleZ + 0.05 * S);
  nozzleGroup.add(barrelMesh);
  barrelGeo.dispose();

  // Brand spec badge decals on left & right sides of barrel
  mountSurfaceDecal('nozzle_badge_l', barrelMesh, matBadgeDecal, [0.18 * S, 0.072 * S], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: nozzleGroup
  });
  mountSurfaceDecal('nozzle_badge_r', barrelMesh, matBadgeDecal, [0.18 * S, 0.072 * S], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    parent: nozzleGroup
  });

  // Rear flow-control adjustment cap on barrel (-Z)
  const rearCapGeo = makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.056 * S, 0.022 * S],
    [0.044 * S, 0.036 * S],
    [0.048 * S, 0.064 * S],
    [0.034 * S, 0.076 * S],
    [0, 0.076 * S]
  ], lodSeg(14, 10));
  const rearCap = makeMesh('nozzle_flow_adjust_knob', rearCapGeo, matSteel);
  rearCap.rotation.x = -Math.PI * 0.5;
  rearCap.position.set(L.nozzleX, L.nozzleBarrelY, L.nozzleZ - barrelLen * 0.5 + 0.055 * S);
  nozzleGroup.add(rearCap);
  rearCapGeo.dispose();

  // Top pressure-indicator collar ring (localized emissive accent)
  const glowRingGeo = new THREE.TorusGeometry(0.058 * S, 0.011 * S, 8, lodSeg(18, 12));
  const nozzleGlowRing = markNamedPart(makeMesh('nozzle_pressure_glow_ring', glowRingGeo, matGlow, false));
  nozzleGlowRing.position.set(L.nozzleX, L.nozzleBarrelY, L.nozzleZ + barrelLen * 0.5 + 0.048 * S);
  nozzleGroup.add(nozzleGlowRing);
  glowRingGeo.dispose();

  // Articulated Rotating Spray Turret Dial (nozzle_dial_pivot, zeroed rest pose)
  const nozzleDialPivot = markNamedPart(mountPivotAtLocal(
    'nozzle_dial_pivot',
    nozzleGroup,
    [L.nozzleX, L.nozzleBarrelY, L.nozzleZ + barrelLen * 0.5 + 0.052 * S],
    {
      role: 'nozzle_selector',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-180, 180] }
    }
  ));
  const nozzleDialOffset = makeOffsetGroup(nozzleDialPivot, 'nozzle_dial_offset', { rot: [0, 0, openAmount * 0.85] });

  const turretGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.088 * S, 0.025 * S],
    [0.098 * S, 0.062 * S],
    [0.092 * S, 0.095 * S],
    [0.072 * S, 0.095 * S],
    [0.068 * S, 0.072 * S],
    [0, 0.072 * S]
  ], lodSeg(18, 12));
  const turretMesh = markNamedPart(makeMesh('nozzle_spray_turret', turretGeo, matBrass));
  turretMesh.rotation.x = Math.PI * 0.5;
  nozzleDialOffset.add(turretMesh);
  turretGeo.dispose();

  // Rubberized bumper grip ring around spray turret
  const turretRubberGeo = new THREE.TorusGeometry(0.094 * S, 0.016 * S, 8, lodSeg(18, 12));
  const turretRubber = makeMesh('nozzle_turret_rubber_ring', turretRubberGeo, matGrip);
  turretRubber.position.set(0, 0, 0.062 * S);
  nozzleDialOffset.add(turretRubber);
  turretRubberGeo.dispose();

  // Recessed multi-jet brass diffuser plate + 6 micro jet bosses
  const jetPlateGeo = makeLatheProfile([
    [0, 0],
    [0.066 * S, 0],
    [0.066 * S, 0.018 * S],
    [0.022 * S, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(14, 10));
  const jetPlate = makeMesh('nozzle_jet_diffuser_plate', jetPlateGeo, matSteel);
  jetPlate.rotation.x = Math.PI * 0.5;
  jetPlate.position.set(0, 0, 0.068 * S);
  nozzleDialOffset.add(jetPlate);
  jetPlateGeo.dispose();

  const jetBossGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.016 * S, 8);
  for (let ji = 0; ji < 6; ji++) {
    const a = (ji / 6) * Math.PI * 2;
    const jetBoss = makeMesh(`nozzle_jet_port_${ji + 1}`, jetBossGeo, matGlow, false);
    jetBoss.rotation.x = Math.PI * 0.5;
    jetBoss.position.set(Math.cos(a) * 0.042 * S, Math.sin(a) * 0.042 * S, 0.082 * S);
    nozzleDialOffset.add(jetBoss);
  }
  jetBossGeo.dispose();

  // Articulated Squeeze Trigger Lever (lever_pivot, mandatory hinge_mechanism joint, zeroed rest pose)
  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    nozzleGroup,
    [L.nozzleX, L.nozzleBarrelY - 0.052 * S, L.nozzleZ + 0.115 * S],
    {
      role: 'trigger_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 28] },
      defaultOpenRatio: openAmount
    }
  ));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 0.42, 0, 0] });

  const triggerArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.018 * S, 0.016 * S],
    [0.018 * S, 0.016 * S],
    [0.022 * S, -0.095 * S],
    [0.014 * S, -0.185 * S],
    [-0.018 * S, -0.195 * S],
    [-0.022 * S, -0.095 * S]
  ], 0.042 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const triggerArm = markNamedPart(makeMesh('nozzle_trigger_lever', triggerArmGeo, matSteel));
  leverOffset.add(triggerArm);
  triggerArmGeo.dispose();

  const triggerPadGeo = makeRoundedBox(0.052 * S, 0.115 * S, 0.026 * S, 0.009 * S, 2, 2.3);
  const triggerPad = makeMesh('nozzle_trigger_grip_pad', triggerPadGeo, matValve);
  triggerPad.position.set(0, -0.115 * S, 0.014 * S);
  leverOffset.add(triggerPad);
  triggerPadGeo.dispose();

  // Brass hinge pin + lower trigger lock clip on grip base
  const pinGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.092 * S, 8);
  const triggerPin = makeMesh('nozzle_trigger_hinge_pin', pinGeo, matBrass);
  triggerPin.rotation.z = Math.PI * 0.5;
  triggerPin.position.set(L.nozzleX, L.nozzleBarrelY - 0.052 * S, L.nozzleZ + 0.115 * S);
  nozzleGroup.add(triggerPin);
  pinGeo.dispose();

  // ---- 3. Rear Intake Brass Coupling, Inline Shutoff Valve & PSI Gauge (Back-3/4 Polish) ----
  const intakeGroup = makeGroup('rear_intake_manifold');
  intakeGroup.position.set(L.intakeX, L.intakeY, L.intakeZ);
  animGroup.add(intakeGroup);

  const rearFerruleGeo = makeLatheProfile([
    [0, 0],
    [L.rHose * 1.12, 0],
    [L.rHose * 1.14, 0.028 * S],
    [L.rHose * 1.06, 0.045 * S],
    [L.rHose * 1.10, 0.075 * S],
    [L.rHose * 0.96, 0.100 * S],
    [0, 0.100 * S]
  ], lodSeg(16, 12));
  const rearFerrule = markNamedPart(makeMesh('intake_crimp_ferrule', rearFerruleGeo, matBrass));
  rearFerrule.rotation.x = Math.PI * 0.5;
  rearFerrule.position.set(0, 0, -0.02 * S);
  intakeGroup.add(rearFerrule);
  rearFerruleGeo.dispose();

  const valveBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.18 * S, 0.19 * S, 0.028 * S, 2, 2.35));
  const valveBody = markNamedPart(makeMesh('intake_valve_body', valveBodyGeo, matBrass));
  valveBody.position.set(0, 0, -0.095 * S);
  intakeGroup.add(valveBody);
  valveBodyGeo.dispose();

  // Female hex threaded coupler facing -Z
  const intakeHexGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    hexPts(L.rHose * 1.18),
    0.078 * S,
    0.009 * S,
    { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const intakeHex = markNamedPart(makeMesh('intake_female_hex_coupler', intakeHexGeo, matBrass));
  intakeHex.position.set(0, 0, -0.215 * S);
  intakeGroup.add(intakeHex);
  intakeHexGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rHose * 0.72, 0.018 * S, 8, lodSeg(16, 12));
  const intakeGasket = makeMesh('intake_rubber_gasket', gasketGeo, matGrip);
  intakeGasket.position.set(0, 0, -0.252 * S);
  intakeGroup.add(intakeGasket);
  gasketGeo.dispose();

  // Articulated Inline Shutoff Valve Handle (valve_pivot, zeroed rest pose)
  const valvePivot = markNamedPart(mountPivotAtLocal(
    'valve_pivot',
    intakeGroup,
    [0, 0.115 * S, -0.095 * S],
    {
      role: 'shutoff_valve',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [0, 90] },
      defaultOpenRatio: openAmount
    }
  ));
  const valveOffset = makeOffsetGroup(valvePivot, 'valve_open_offset', { rot: [0, openAmount * (Math.PI * 0.5), 0] });

  const valveStemGeo = new THREE.CylinderGeometry(0.026 * S, 0.032 * S, 0.056 * S, 10);
  const valveStem = makeMesh('valve_stem', valveStemGeo, matSteel);
  valveStem.position.set(0, 0.012 * S, 0);
  valveOffset.add(valveStem);
  valveStemGeo.dispose();

  const valveWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.125 * S, -0.026 * S],
    [0.125 * S, -0.026 * S],
    [0.140 * S, 0.0],
    [0.125 * S, 0.026 * S],
    [-0.125 * S, 0.026 * S],
    [-0.140 * S, 0.0]
  ], 0.038 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  const valveHandle = markNamedPart(makeMesh('valve_butterfly_handle', valveWingGeo, matValve));
  valveHandle.position.set(0, 0.048 * S, 0);
  valveOffset.add(valveHandle);
  valveWingGeo.dispose();

  // Side-mounted Brass PSI Pressure Gauge on intake manifold
  const gaugeCenter = [-0.155 * S, 0.125 * S, -0.095 * S];
  makeStrutBetween('gauge_brass_stem', [-0.065 * S, 0.035 * S, -0.095 * S], gaugeCenter, [0.022 * S, 0.018 * S], matBrass, {
    embed: 0.018 * S,
    radialSeg: 10,
    parent: intakeGroup
  });

  const gaugeBodyGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge, 0],
    [L.rGauge * 1.04, 0.016 * S],
    [L.rGauge * 1.04, 0.046 * S],
    [L.rGauge * 0.96, 0.056 * S],
    [0, 0.056 * S]
  ], lodSeg(18, 12));
  const gaugeBody = markNamedPart(makeMesh('intake_psi_gauge_case', gaugeBodyGeo, matBrass));
  gaugeBody.rotation.x = -Math.PI * 0.5;
  gaugeBody.position.set(gaugeCenter[0], gaugeCenter[1], gaugeCenter[2] + 0.026 * S);
  intakeGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  mountSurfaceDecal('intake_psi_gauge_dial_face', gaugeBody, matGaugeDial, [L.rGauge * 1.66, L.rGauge * 1.66], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: intakeGroup
  });

  const gaugeGlassGeo = new THREE.CylinderGeometry(L.rGauge * 0.88, L.rGauge * 0.88, 0.008 * S, lodSeg(16, 12));
  const gaugeGlass = makeMesh('intake_psi_gauge_glass', gaugeGlassGeo, matGlass, false);
  gaugeGlass.rotation.x = Math.PI * 0.5;
  gaugeGlass.position.set(gaugeCenter[0], gaugeCenter[1], gaugeCenter[2] - 0.036 * S);
  intakeGroup.add(gaugeGlass);
  gaugeGlassGeo.dispose();

  // ---- 4. Tertiary Structure Knob: 3 Heavy-Duty Coil Cinch Straps + Brass Buckles ----
  if (L.hasCinchStraps) {
    const strapAngles = [0.12, Math.PI - 0.12, -Math.PI * 0.24];
    const yBotStrap = Math.max(0.012 * S, L.yBase - L.rHose * 0.84);
    const yTopStrap = L.coilTopY + L.rHose * 0.94;
    const yMidStrap = (yBotStrap + yTopStrap) * 0.5;
    const rInnerStrap = L.rCoil - L.rHose * 1.06;
    const rOuterStrap = L.rCoil + L.rHose * 1.06;

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.105 * S, 0.095 * S, 0.008 * S, 1, 2.8));
    const bucklePinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.072 * S, 8);
    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

    for (let si = 0; si < strapAngles.length; si++) {
      const ang = strapAngles[si];
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);

      const strapPts = [
        [ca * rInnerStrap, yBotStrap + 0.02 * S, sa * rInnerStrap],
        [ca * L.rCoil, yBotStrap, sa * L.rCoil],
        [ca * rOuterStrap, yBotStrap + 0.02 * S, sa * rOuterStrap],
        [ca * (rOuterStrap + 0.014 * S), yMidStrap, sa * (rOuterStrap + 0.014 * S)],
        [ca * rOuterStrap, yTopStrap - 0.02 * S, sa * rOuterStrap],
        [ca * L.rCoil, yTopStrap, sa * L.rCoil],
        [ca * rInnerStrap, yTopStrap - 0.02 * S, sa * rInnerStrap],
        [ca * (rInnerStrap - 0.012 * S), yMidStrap, sa * (rInnerStrap - 0.012 * S)]
      ];

      const strapGeo = makeTaperedTube(strapPts, 0.018 * S, lodSeg(24, 18), 8, {
        closed: true,
        profile: 'strap',
        aspect: 2.5,
        normalHint: [-sa, 0, ca]
      });
      const strapMesh = markNamedPart(makeMesh(`coil_cinch_strap_${si + 1}`, strapGeo, matStrap));
      animGroup.add(strapMesh);
      strapGeo.dispose();

      const buckleHost = makeGroup(`coil_strap_buckle_group_${si + 1}`);
      buckleHost.position.set(ca * (rOuterStrap + 0.018 * S), yMidStrap, sa * (rOuterStrap + 0.018 * S));
      buckleHost.rotation.y = -ang;
      animGroup.add(buckleHost);

      const buckleMesh = makeMesh(`coil_strap_buckle_${si + 1}`, buckleGeo, matBrass);
      buckleHost.add(buckleMesh);

      const pinMesh = makeMesh(`coil_strap_pin_${si + 1}`, bucklePinGeo, matSteel);
      pinMesh.position.set(0.016 * S, 0, 0);
      buckleHost.add(pinMesh);

      for (const [ri, ry] of [[1, 0.072 * S], [2, -0.072 * S]]) {
        const rivet = makeMesh(`coil_strap_rivet_${si + 1}_${ri}`, rivetGeo, matBrass);
        rivet.position.set(0.008 * S, ry, 0);
        buckleHost.add(rivet);
      }
    }

    buckleGeo.dispose();
    bucklePinGeo.dispose();
    rivetGeo.dispose();
  }

  // ---- 5. Standard Hardware Interface Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.coilTopY + L.rHose * 0.92, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', nozzleDialOffset, [0, 0, L.nozzleTipLocalZ], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'pipe_port']
  });
  addSocket('slot_2', intakeGroup, [0, 0, -0.258 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });

  addAutoCollider(coilGroup, {
    name: 'col_hose_coil_stack',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(nozzleGroup, {
    name: 'col_spray_nozzle',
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