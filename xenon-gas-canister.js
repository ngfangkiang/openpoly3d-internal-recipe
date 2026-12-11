// Asset: xenon_gas_canister | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Pressurized stylized xenon ion-propellant gas canister with sight-glass plasma core,
// circular pressure gauge, rotary valve handwheel, optional roll-cage, and hinged safety cap.

export const meta = {
  id: 'xenon_gas_canister',
  name: 'Xenon Gas Canister',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'pressurized_resource', 'customizable_colorway'],
  sceneTags: ['scifi', 'xenon', 'gas', 'canister', 'industrial', 'crafting', 'prop', 'lab'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of safety cap for stacking small props or telemetry beacons',
    interior_socket: 'Top regulator valve bay under the safety cap for couplings or status VFX',
    pipe_port: 'Side regulator outlet nozzle for pressurized xenon feed hoses'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_slate',
      options: ['orbital_slate', 'hazard_amber', 'cryo_ceramic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canisterHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    hasProtectiveCage: {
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
      label: 'Orbital Xenon Tank',
      values: { colorway: 'orbital_slate', accentColor: '', canisterHeight: 0.94, hasProtectiveCage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Cell',
      values: { colorway: 'cryo_ceramic', accentColor: '', canisterHeight: 0.72, hasProtectiveCage: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Industrial Cylinder',
      values: { colorway: 'hazard_amber', accentColor: '', canisterHeight: 1.24, hasProtectiveCage: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Ionized Night Reserve',
      values: { colorway: 'orbital_slate', accentColor: '#00E5FF', canisterHeight: 1.02, hasProtectiveCage: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek Lab Cylinder',
      values: { colorway: 'cryo_ceramic', accentColor: '#9B6BFF', canisterHeight: 1.12, hasProtectiveCage: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cryo_coolant_barrel',
    'plasma_fuel_cell',
    'pressure_regulator_manifold',
    'hazardous_storage_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_slate', 'hazard_amber', 'cryo_ceramic'], 'orbital_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canisterHeight = clamp(options.canisterHeight, 0.72, 1.24, 0.94);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, canisterHeight, hasProtectiveCage, openAmount, nightMode, scale: scaleVal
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
    orbital_slate: { body: '#3B4C63', bumper: '#2A2F38', steel: '#A8B6C6', brass: '#D4A24C', xenon: '#5E8BFF', labelBg: '#1F2836' },
    hazard_amber:  { body: '#D9822B', bumper: '#2C2E33', steel: '#8E99A8', brass: '#E0AE48', xenon: '#00E5FF', labelBg: '#2A2218' },
    cryo_ceramic:  { body: '#D9E4EC', bumper: '#3A4452', steel: '#94A6B8', brass: '#C99B49', xenon: '#8B6CFF', labelBg: '#233040' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_slate;
  const xenonHex = resolveHex(accentColor, pal.xenon);

  const S = scaleVal;
  const totalH = canisterHeight * S;
  const rBody = 0.165 * S;
  const rFoot = 0.192 * S;
  const rBumper = rBody + 0.018 * S;
  const rNeck = 0.072 * S;
  const rCollar = 0.128 * S;
  const rGlass = rBody * 0.78;
  const rCore = rBody * 0.44;
  const rValve = 0.078 * S;
  const rGauge = 0.044 * S;
  const rRailOrbit = rBody + 0.036 * S;

  const footH = 0.068 * S;
  const vesselTopY = totalH * 0.76;
  const sightSpan = Math.max(0.16 * S, (vesselTopY - footH) * 0.30);
  const sightBotY = footH + (vesselTopY - footH) * 0.38;
  const sightTopY = sightBotY + sightSpan;
  const shoulderTopY = vesselTopY;
  const collarTopY = shoulderTopY + 0.042 * S;
  const manifoldY = collarTopY + 0.048 * S;
  const valveY = manifoldY + 0.064 * S;
  const lidHingeY = collarTopY - 0.004 * S;
  const lidHingeZ = -rCollar * 0.96;
  const capH = 0.185 * S;
  const capOuterR = rCollar * 1.04;
  const capInnerR = rCollar * 0.88;

  const L = strictLayout({
    S, totalH, rBody, rFoot, rBumper, rNeck, rCollar, rGlass, rCore, rValve, rGauge, rRailOrbit,
    footH, vesselTopY, sightSpan, sightBotY, sightTopY, shoulderTopY, collarTopY,
    manifoldY, valveY, lidHingeY, lidHingeZ, capH, capOuterR, capInnerR,
    hasProtectiveCage
  });

  const matBody = makeMat('mat_canister_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.18,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matBumper = makeMat('mat_canister_bumper', 'secondary_trim', {
    color: pal.bumper,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_canister_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_canister_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_canister_glass', 'glass_clear', {
    color: '#CFEFFF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matCore = makeMat('mat_xenon_core', 'emissive_core', {
    color: xenonHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: xenonHex,
    emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: xenonHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: xenonHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_slate;
    const xHex = rHex(applied.accentColor, p.xenon);
    if (matByName.mat_canister_body) matByName.mat_canister_body.color.set(p.body);
    if (matByName.mat_canister_bumper) matByName.mat_canister_bumper.color.set(p.bumper);
    if (matByName.mat_canister_steel) matByName.mat_canister_steel.color.set(p.steel);
    if (matByName.mat_canister_brass) matByName.mat_canister_brass.color.set(p.brass);
    if (matByName.mat_xenon_core) {
      matByName.mat_xenon_core.color.set(xHex);
      setDayEmissive(matByName.mat_xenon_core, xHex, 0.38);
      setNightEmissive(matByName.mat_xenon_core, xHex, 1.55);
    }
  });

  const segCyl = lodSeg(26, 16);

  // 1. Heavy rubberized base foot ring + anti-slip pads
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.94, 0],
    [L.rFoot, 0.014 * S],
    [L.rFoot, L.footH * 0.62],
    [L.rBumper, L.footH],
    [L.rBody * 0.88, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], segCyl);
  const footMesh = markNamedPart(makeMesh('canister_foot', footGeo, matBumper));
  animGroup.add(footMesh);
  footGeo.dispose();

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.032 * S, 0.007 * S, 1, 2.4));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const pad = makeMesh(`canister_foot_pad_${i + 1}`, padGeo, matSteel);
    pad.position.set(Math.sin(ang) * (L.rFoot - 0.006 * S), L.footH * 0.42, Math.cos(ang) * (L.rFoot - 0.006 * S));
    pad.rotation.y = ang;
    animGroup.add(pad);
  }
  padGeo.dispose();

  // 2. Lower pressure vessel cylinder (watertight lathe)
  const lowerTankGeo = makeLatheProfile([
    [0, L.footH - 0.006 * S],
    [L.rBody * 0.96, L.footH - 0.006 * S],
    [L.rBody, L.footH + 0.018 * S],
    [L.rBody, L.sightBotY - 0.022 * S],
    [L.rBody * 0.95, L.sightBotY - 0.006 * S],
    [L.rCore * 0.92, L.sightBotY + 0.006 * S],
    [0, L.sightBotY + 0.006 * S]
  ], segCyl);
  const lowerTank = markNamedPart(makeMesh('canister_lower_tank', lowerTankGeo, matBody));
  animGroup.add(lowerTank);
  lowerTankGeo.dispose();

  // 3. Sight-glass bay flanges, bolts, mullions, glass sleeve, and Xenon core_pivot
  const flangeH = 0.026 * S;
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rBody + 0.012 * S, 0],
    [L.rBody + 0.016 * S, flangeH * 0.25],
    [L.rBody + 0.016 * S, flangeH * 0.75],
    [L.rBody + 0.012 * S, flangeH],
    [L.rGlass * 0.90, flangeH],
    [0, flangeH]
  ], segCyl);
  const lowerFlange = markNamedPart(makeMesh('canister_lower_flange', flangeGeo, matSteel));
  lowerFlange.position.y = L.sightBotY - flangeH * 0.45;
  animGroup.add(lowerFlange);

  const upperFlange = markNamedPart(makeMesh('canister_upper_flange', flangeGeo, matSteel));
  upperFlange.position.y = L.sightTopY - flangeH * 0.55;
  animGroup.add(upperFlange);
  flangeGeo.dispose();

  const hexBoltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.016 * S, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bx = Math.sin(ang) * (L.rBody + 0.002 * S);
    const bz = Math.cos(ang) * (L.rBody + 0.002 * S);
    const bBot = makeMesh(`canister_flange_bolt_b_${i + 1}`, hexBoltGeo, matBrass);
    bBot.position.set(bx, L.sightBotY + flangeH * 0.58, bz);
    animGroup.add(bBot);

    const bTop = makeMesh(`canister_flange_bolt_t_${i + 1}`, hexBoltGeo, matBrass);
    bTop.position.set(bx, L.sightTopY - flangeH * 0.58, bz);
    animGroup.add(bTop);
  }
  hexBoltGeo.dispose();

  const coreCenterY = (L.sightBotY + L.sightTopY) * 0.5;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y' }
  }));

  const coreHalfH = L.sightSpan * 0.5 + 0.008 * S;
  const coreGeo = makeLatheProfile([
    [0, -coreHalfH],
    [L.rCore * 0.78, -coreHalfH],
    [L.rCore, -coreHalfH * 0.65],
    [L.rCore * 1.08, 0],
    [L.rCore, coreHalfH * 0.65],
    [L.rCore * 0.78, coreHalfH],
    [0, coreHalfH]
  ], lodSeg(18, 12));
  const coreMesh = markNamedPart(makeMesh('xenon_plasma_core', coreGeo, matCore, false));
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.007 * S, 8, lodSeg(18, 12));
  for (const [ri, ry] of [[1, -L.sightSpan * 0.28], [2, 0], [3, L.sightSpan * 0.28]]) {
    const cRing = makeMesh(`xenon_core_ring_${ri}`, coreRingGeo, matBrass);
    cRing.rotation.x = Math.PI / 2;
    cRing.position.y = ry;
    corePivot.add(cRing);
  }
  coreRingGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, L.sightBotY],
    [L.rGlass, L.sightBotY],
    [L.rGlass, L.sightTopY],
    [0, L.sightTopY]
  ], segCyl);
  const sightGlass = markNamedPart(makeMesh('canister_sight_glass', glassGeo, matGlass, false));
  animGroup.add(sightGlass);
  glassGeo.dispose();

  const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.sightSpan + 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.4));
  for (const [mi, deg] of [[1, -60], [2, 60], [3, 180]]) {
    const rad = (deg * Math.PI) / 180;
    const mullion = makeMesh(`canister_mullion_${mi}`, mullionGeo, matSteel);
    mullion.position.set(Math.sin(rad) * (L.rGlass + 0.016 * S), coreCenterY, Math.cos(rad) * (L.rGlass + 0.016 * S));
    mullion.rotation.y = rad;
    animGroup.add(mullion);
  }
  mullionGeo.dispose();

  // 4. Upper pressure vessel dome & rubberized shoulder bumper
  const upperH = L.shoulderTopY - L.sightTopY;
  const upperTankGeo = makeLatheProfile([
    [0, L.sightTopY - 0.006 * S],
    [L.rBody * 0.94, L.sightTopY - 0.006 * S],
    [L.rBody, L.sightTopY + 0.016 * S],
    [L.rBody, L.sightTopY + upperH * 0.48],
    [L.rBody * 0.92, L.sightTopY + upperH * 0.72],
    [L.rCollar * 1.02, L.shoulderTopY - 0.012 * S],
    [L.rCollar, L.shoulderTopY],
    [0, L.shoulderTopY]
  ], segCyl);
  const upperTank = markNamedPart(makeMesh('canister_upper_tank', upperTankGeo, matBody));
  animGroup.add(upperTank);
  upperTankGeo.dispose();

  const bumperGeo = makeLatheProfile([
    [L.rBody - 0.004 * S, 0],
    [L.rBumper, 0.008 * S],
    [L.rBumper, 0.038 * S],
    [L.rBody - 0.004 * S, 0.046 * S],
    [L.rBody - 0.004 * S, 0]
  ], segCyl);
  const shoulderBumper = markNamedPart(makeMesh('canister_shoulder_bumper', bumperGeo, matBumper));
  shoulderBumper.position.y = L.sightTopY + upperH * 0.16;
  animGroup.add(shoulderBumper);
  bumperGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.shoulderTopY - 0.010 * S],
    [L.rCollar, L.shoulderTopY - 0.010 * S],
    [L.rCollar, L.collarTopY],
    [L.rNeck * 1.06, L.collarTopY],
    [L.rNeck * 1.06, L.collarTopY + 0.016 * S],
    [0, L.collarTopY + 0.016 * S]
  ], segCyl);
  const neckCollar = markNamedPart(makeMesh('canister_neck_collar', collarGeo, matSteel));
  animGroup.add(neckCollar);
  collarGeo.dispose();

  // 5. Front industrial stencil decal & rear inspection spec plate
  const matFrontLabel = makeCanvasDecal('mat_canister_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0AE48';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E0AE48';
    ctx2d.fillRect(14, 14, w - 28, 22);
    ctx2d.fillStyle = '#181C22';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRESSURIZED NOBLE GAS', w * 0.5, 30, w - 36);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('Xe-54', w * 0.5, 82, w - 32);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('ION PROPELLANT · 99.999%', w * 0.5, 108, w - 32);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.12 });

  const lowerMidY = (L.footH + L.sightBotY) * 0.5;
  mountSurfaceDecal('canister_front_label', lowerTank, matFrontLabel, [0.185 * S, 0.092 * S], {
    face: '+z',
    offsetUV: [0, (lowerMidY - (L.footH + L.sightBotY) * 0.5)],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearSpec = makeCanvasDecal('mat_canister_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA8B8';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D8E2EC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('DOT-3AA / 220 BAR', 20, 38, w - 40);
    ctx2d.font = '15px monospace';
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillText('MASS: 14.8 KG  VOL: 12L', 20, 68, w - 40);
    ctx2d.fillText('LOT: XE-54-092  TEST: OK', 20, 96, w - 40);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('canister_rear_spec', lowerTank, matRearSpec, [0.165 * S, 0.082 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Top regulator manifold, circular pressure gauge, outlet nozzle & relief valve
  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.072 * S, 0.092 * S, 0.012 * S, 2, 2.4));
  const manifoldMesh = markNamedPart(makeMesh('regulator_manifold', manifoldGeo, matBrass));
  manifoldMesh.position.set(0, L.manifoldY, 0);
  animGroup.add(manifoldMesh);
  manifoldGeo.dispose();

  const gaugeDepth = 0.032 * S;
  const gaugeBodyGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge * 0.86, 0],
    [L.rGauge, 0.006 * S],
    [L.rGauge, gaugeDepth - 0.005 * S],
    [L.rGauge * 0.94, gaugeDepth],
    [0, gaugeDepth]
  ], lodSeg(20, 12));
  const gaugeStem = makeStrutBetween('pressure_gauge_stem', [0, L.manifoldY, 0.035 * S], [0, L.manifoldY + 0.014 * S, 0.068 * S], 0.014 * S, matBrass, { embed: 0.010 * S, parent: animGroup });
  markNamedPart(gaugeStem);

  const gaugeBody = markNamedPart(makeMesh('pressure_gauge_body', gaugeBodyGeo, matSteel));
  gaugeBody.rotation.x = Math.PI * 0.5 - 0.22;
  gaugeBody.position.set(0, L.manifoldY + 0.012 * S, 0.056 * S);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_pressure_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#F7F9FC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2A3340';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, Math.PI * 0.75, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E04848';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, Math.PI * 1.85, Math.PI * 2.25);
    ctx2d.stroke();
    for (let t = 0; t <= 8; t++) {
      const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = '#1E242C';
      ctx2d.lineWidth = t % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (rad - 18), cy + Math.sin(a) * (rad - 18));
      ctx2d.lineTo(cx + Math.cos(a) * (rad - 3), cy + Math.sin(a) * (rad - 3));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#1E242C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + 56, 90);
    ctx2d.strokeStyle = '#D93B3B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(Math.PI * 1.62) * (rad - 22), cy + Math.sin(Math.PI * 1.62) * (rad - 22));
    ctx2d.stroke();
    ctx2d.fillStyle = '#2A3340';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.05 });

  const dialDiam = L.rGauge * 1.72;
  mountSurfaceDecal('pressure_gauge_dial', gaugeBody, matGaugeDial, [dialDiam, dialDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: gaugeBody
  });

  // Asymmetric side fittings: -X quick-disconnect outlet nozzle, +X brass relief valve
  const nozzleGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.022 * S],
    [0.028 * S, 0.026 * S],
    [0.028 * S, 0.044 * S],
    [0.019 * S, 0.048 * S],
    [0.019 * S, 0.072 * S],
    [0.012 * S, 0.076 * S],
    [0, 0.076 * S]
  ], lodSeg(14, 10));
  const outletNozzle = markNamedPart(makeMesh('outlet_nozzle', nozzleGeo, matBrass));
  outletNozzle.rotation.z = Math.PI * 0.5;
  outletNozzle.position.set(-0.042 * S, L.manifoldY, 0);
  animGroup.add(outletNozzle);
  nozzleGeo.dispose();

  const reliefGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.022 * S, 0.018 * S],
    [0.015 * S, 0.036 * S],
    [0, 0.036 * S]
  ], lodSeg(12, 8));
  const reliefValve = markNamedPart(makeMesh('relief_valve', reliefGeo, matSteel));
  reliefValve.rotation.z = -Math.PI * 0.5;
  reliefValve.position.set(0.042 * S, L.manifoldY, 0);
  animGroup.add(reliefValve);
  reliefGeo.dispose();

  // 7. Rotary valve handwheel pivot (zeroed rest pose, preview spin in valve_spin_offset)
  const valveStem = makeStrutBetween('valve_stem', [0, L.manifoldY + 0.026 * S, 0], [0, L.valveY, 0], 0.014 * S, matSteel, { embed: 0.010 * S, parent: animGroup });
  markNamedPart(valveStem);

  const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [0, L.valveY, 0], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const valveOffset = makeOffsetGroup(valvePivot, 'valve_spin_offset', { rot: [0, openAmount * Math.PI * 1.5, 0] });

  const wheelRim = markNamedPart(makeMesh('valve_wheel_rim', new THREE.TorusGeometry(L.rValve, 0.013 * S, 10, lodSeg(22, 14)), matBumper));
  wheelRim.rotation.x = Math.PI / 2;
  valveOffset.add(wheelRim);

  for (let si = 0; si < 4; si++) {
    const a = (si / 4) * Math.PI * 2;
    makeStrutBetween(
      `valve_spoke_${si + 1}`,
      [0, 0, 0],
      [Math.cos(a) * L.rValve, 0, Math.sin(a) * L.rValve],
      0.008 * S,
      matBrass,
      { embed: 0.008 * S, parent: valveOffset }
    );
  }
  const valveNut = makeMesh('valve_center_nut', new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.020 * S, 6), matBrass);
  valveOffset.add(valveNut);

  // 8. Hinged protective safety cap (lid_pivot at upper-rear collar rim Z <= 0, hollow dome cavity)
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.034 * S, 0.006 * S, 1, 2.4));
  const hingeKnuckle = markNamedPart(makeMesh('cap_hinge_knuckle', hingeKnuckleGeo, matSteel));
  hingeKnuckle.position.set(0, L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.006 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const hingePin = makeMesh('cap_hinge_pin', new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.072 * S, 8), matBrass);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const capOffsetZ = -L.lidHingeZ;
  const hollowCapGeo = makeLatheProfile([
    [L.capInnerR, 0],
    [L.capOuterR, 0],
    [L.capOuterR, L.capH * 0.56],
    [L.capOuterR * 0.86, L.capH * 0.86],
    [L.capOuterR * 0.52, L.capH],
    [0, L.capH],
    [0, L.capH - 0.018 * S],
    [L.capInnerR * 0.50, L.capH - 0.018 * S],
    [L.capInnerR * 0.84, L.capH * 0.80],
    [L.capInnerR, L.capH * 0.54],
    [L.capInnerR, 0]
  ], segCyl);
  const safetyCap = markNamedPart(makeMesh('canister_safety_cap', hollowCapGeo, matSteel));
  safetyCap.position.set(0, 0, capOffsetZ);
  lidOffset.add(safetyCap);
  hollowCapGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, L.capOuterR * 0.62, 0.004 * S, 1, 2.4));
  for (let ri = 0; ri < 4; ri++) {
    const ang = (ri / 4) * Math.PI * 2 + Math.PI / 4;
    const rib = makeMesh(`cap_crown_rib_${ri + 1}`, ribGeo, matBumper);
    rib.position.set(
      Math.sin(ang) * L.capOuterR * 0.36,
      L.capH - 0.008 * S,
      capOffsetZ + Math.cos(ang) * L.capOuterR * 0.36
    );
    rib.rotation.y = ang;
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const capBeacon = markNamedPart(makeMesh('cap_status_beacon', new THREE.SphereGeometry(0.018 * S, 12, 8), matCore, false));
  capBeacon.scale.set(1, 0.55, 1);
  capBeacon.position.set(0, L.capH + 0.004 * S, capOffsetZ);
  lidOffset.add(capBeacon);

  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0.028 * S], [0.026 * S, 0.028 * S], [0.020 * S, -0.026 * S], [-0.020 * S, -0.026 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const frontLatch = markNamedPart(makeMesh('cap_front_latch', latchGeo, matBrass));
  frontLatch.position.set(0, 0.016 * S, capOffsetZ + L.capOuterR + 0.004 * S);
  lidOffset.add(frontLatch);
  latchGeo.dispose();

  // 9. Optional protective steel roll-cage & side carry handles (structure knob)
  if (L.hasProtectiveCage) {
    const railBotY = L.footH * 0.65;
    const railTopY = L.sightTopY + upperH * 0.34;
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.032 * S, 0.056 * S, 0.006 * S, 1, 2.4));

    for (const [qi, deg] of [[1, 45], [2, 135], [3, -135], [4, -45]]) {
      const rad = (deg * Math.PI) / 180;
      const sx = Math.sin(rad);
      const cz = Math.cos(rad);
      const railPts = [
        [sx * (L.rBody * 0.96), railBotY, cz * (L.rBody * 0.96)],
        [sx * L.rRailOrbit, railBotY + 0.024 * S, cz * L.rRailOrbit],
        [sx * L.rRailOrbit, railTopY - 0.024 * S, cz * L.rRailOrbit],
        [sx * (L.rBody * 0.96), railTopY, cz * (L.rBody * 0.96)]
      ];
      const railGeo = makeTaperedTube(railPts, 0.013 * S, lodSeg(14, 10), 8, { profile: 'round', capEnds: true });
      const rail = markNamedPart(makeMesh(`cage_guard_rail_${qi}`, railGeo, matSteel));
      animGroup.add(rail);
      railGeo.dispose();

      const lugBot = makeMesh(`cage_lug_bot_${qi}`, lugGeo, matBumper);
      lugBot.position.set(sx * (L.rBody + 0.012 * S), railBotY + 0.006 * S, cz * (L.rBody + 0.012 * S));
      lugBot.rotation.y = rad;
      animGroup.add(lugBot);

      const lugTop = makeMesh(`cage_lug_top_${qi}`, lugGeo, matBumper);
      lugTop.position.set(sx * (L.rBody + 0.012 * S), railTopY - 0.006 * S, cz * (L.rBody + 0.012 * S));
      lugTop.rotation.y = rad;
      animGroup.add(lugTop);
    }
    lugGeo.dispose();

    const handleY = railTopY - 0.016 * S;
    const hSpanZ = L.rRailOrbit * Math.SQRT1_2;
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
      const xIn = sgn * (L.rRailOrbit * Math.SQRT1_2);
      const xOut = sgn * (L.rRailOrbit + 0.044 * S);
      const handlePts = [
        [xIn, handleY, -hSpanZ],
        [xOut, handleY + 0.012 * S, -hSpanZ * 0.68],
        [xOut, handleY + 0.016 * S, hSpanZ * 0.68],
        [xIn, handleY, hSpanZ]
      ];
      const handleGeo = makeTaperedTube(handlePts, 0.012 * S, lodSeg(14, 10), 8, { profile: 'round', capEnds: true });
      const handleMesh = markNamedPart(makeMesh(`carry_handle_${sideTag}`, handleGeo, matSteel));
      animGroup.add(handleMesh);
      handleGeo.dispose();

      const gripGeo = makeRoundedBox(0.032 * S, 0.032 * S, hSpanZ * 1.05, 0.010 * S, 1, 2.4);
      const gripMesh = makeMesh(`carry_handle_grip_${sideTag}`, gripGeo, matBumper);
      gripMesh.position.set(xOut, handleY + 0.014 * S, 0);
      animGroup.add(gripMesh);
      gripGeo.dispose();
    }
  }

  // 10. Hardware sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.valveY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.capH + 0.012 * S, capOffsetZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_port', animGroup, [-0.118 * S, L.manifoldY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_canister_body',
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