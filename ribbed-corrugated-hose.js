// Asset: ribbed_corrugated_hose | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Coiled industrial ribbed corrugated hose with brass quick-connect couplings, cinch straps & optional ball-valve gauge assembly.

export const meta = {
  id: 'ribbed_corrugated_hose',
  name: 'Ribbed Corrugated Hose',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'pipe_connector', 'industrial_prop', 'customizable_colorway'],
  sceneTags: ['hose', 'corrugated', 'ribbed', 'industrial', 'workshop', 'pipe', 'utility', 'crafting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    inlet_port: 'Rear-left quick-connect hose inlet port for pipe or pump attachment',
    outlet_port: 'Front-right outlet nozzle or coupling port for fluid/air flow or VFX',
    top_stack: 'Top center of coiled hose stack for small tools or workshop accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'industrial_charcoal', 'marine_cobalt', 'workshop_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoseDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.085,
      min: 0.06,
      max: 0.12,
      step: 0.005
    },
    coilTurns: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasValveNozzle: {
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
      label: 'Hazard Yellow Utility Coil',
      values: { colorway: 'hazard_yellow', accentColor: '', hoseDiameter: 0.085, coilTurns: 3, hasValveNozzle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Charcoal Hose',
      values: { colorway: 'industrial_charcoal', accentColor: '', hoseDiameter: 0.065, coilTurns: 2, hasValveNozzle: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Crimson Fire-Grade Coil',
      values: { colorway: 'workshop_crimson', accentColor: '', hoseDiameter: 0.115, coilTurns: 4, hasValveNozzle: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night-Shift Telemetry Hose',
      values: { colorway: 'marine_cobalt', accentColor: '#00E5FF', hoseDiameter: 0.09, coilTurns: 3, hasValveNozzle: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide-Bore Low-Profile Coil',
      values: { colorway: 'industrial_charcoal', accentColor: '#FF9E2C', hoseDiameter: 0.105, coilTurns: 2, hasValveNozzle: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'industrial_pressure_compressor',
    'brass_shutoff_manifold',
    'wall_mounted_hose_reel',
    'workshop_utility_toolbox'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'industrial_charcoal', 'marine_cobalt', 'workshop_crimson'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoseDiameter = clamp(options.hoseDiameter, 0.06, 0.12, 0.085);
  const coilTurns = clampInt(options.coilTurns, 2, 4, 3);
  const hasValveNozzle = options.hasValveNozzle !== undefined ? Boolean(options.hasValveNozzle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoseDiameter, coilTurns, hasValveNozzle, nightMode, scale: scaleVal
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
    hazard_yellow:       { hose: '#E0A82E', rubber: '#323842', brass: '#D4A24C', steel: '#B4C0CC', grip: '#C93B4B', led: '#00E5FF' },
    industrial_charcoal: { hose: '#464E59', rubber: '#272C33', brass: '#C99742', steel: '#A8B4C0', grip: '#E0862B', led: '#FF9E2C' },
    marine_cobalt:       { hose: '#2E6BC6', rubber: '#28313E', brass: '#D6A852', steel: '#BCC8D4', grip: '#E0A82E', led: '#00E5FF' },
    workshop_crimson:    { hose: '#B83942', rubber: '#2E323A', brass: '#D8A84E', steel: '#B2BEC9', grip: '#E0A82E', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rHose = hoseDiameter * 0.5 * S;
  const rCoil = (0.26 + hoseDiameter * 0.75) * S;
  const turnPitchY = rHose * 1.80;
  const stackH = rHose * 2.0 + (coilTurns - 1) * turnPitchY;
  const padH = 0.022 * S;
  const rBoot = rHose * 1.18;
  const rNut = rHose * 1.38;
  const rCollar = rHose * 1.24;
  const rGauge = Math.max(0.044 * S, rHose * 1.15);
  const rRivet = 0.0095 * S;
  const outletY = padH + rHose * 1.48;
  const inletY = padH + rHose * 1.05;

  const L = strictLayout({
    S, rHose, rCoil, turnPitchY, stackH, padH,
    rBoot, rNut, rCollar, rGauge, rRivet, outletY, inletY,
    coilTurns, hasValveNozzle
  });

  const matHose = makeMat('mat_hose_rubber', 'primary_surface', {
    color: pal.hose,
    roughness: 0.76,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubber = makeMat('mat_strap_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBrass = makeMat('mat_brass_fitting', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_collar', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matGrip = makeMat('mat_valve_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.44,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#D8F0FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matGaugeDial = makeCanvasDecal('mat_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, -Math.PI * 0.18, Math.PI * 0.22);
    ctx2d.stroke();

    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      const r0 = r * (i % 2 === 0 ? 0.62 : 0.70);
      const r1 = r * 0.86;
      ctx2d.strokeStyle = '#242933';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#242933';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PSI', cx, cy + r * 0.36, r * 0.9);

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - r * 0.12, cy + r * 0.10);
    ctx2d.lineTo(cx + r * 0.56, cy - r * 0.34);
    ctx2d.stroke();

    ctx2d.fillStyle = '#242933';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.36,
    metalness: 0.05,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFF2CC',
    nightEmissiveIntensity: 0.65
  });

  const matSpecDecal = makeCanvasDecal('mat_hose_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E0A82E';
    ctx2d.fillRect(0, 0, w, 18);
    ctx2d.fillRect(0, h - 18, w, 18);
    ctx2d.strokeStyle = '#B4C0CC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 22, w - 16, h - 44);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLEX-RIB 150 PSI', w * 0.5, h * 0.44, w - 34);
    ctx2d.fillStyle = '#E0A82E';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HEAVY DUTY CORRUGATED', w * 0.5, h * 0.68, w - 34);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_hose_rubber) matByName.mat_hose_rubber.color.set(p.hose);
    if (matByName.mat_strap_rubber) matByName.mat_strap_rubber.color.set(p.rubber);
    if (matByName.mat_brass_fitting) matByName.mat_brass_fitting.color.set(p.brass);
    if (matByName.mat_steel_collar) matByName.mat_steel_collar.color.set(p.steel);
    if (matByName.mat_valve_grip) matByName.mat_valve_grip.color.set(p.grip);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.22);
      setNightEmissive(matByName.mat_status_led, lHex, 1.35);
    }
    if (matByName.mat_gauge_dial) {
      setDayEmissive(matByName.mat_gauge_dial, '#000000', 0.0);
      setNightEmissive(matByName.mat_gauge_dial, '#FFF2CC', 0.65);
    }
  });

  // 1. Build Helical Corrugated Hose Spline Path (Inlet Stub -> Coil Turns -> Outlet Stub)
  const thetaStart = -Math.PI * 0.30;
  const totalSweep = (L.coilTurns - 0.32) * Math.PI * 2;
  const thetaEnd = thetaStart + totalSweep;

  const startX = L.rCoil * Math.cos(thetaStart);
  const startZ = L.rCoil * Math.sin(thetaStart);
  const startTanX = -Math.sin(thetaStart);
  const startTanZ = Math.cos(thetaStart);

  const endX = L.rCoil * Math.cos(thetaEnd);
  const endZ = L.rCoil * Math.sin(thetaEnd);
  const endTanX = -Math.sin(thetaEnd);
  const endTanZ = Math.cos(thetaEnd);

  const coilPts = [];
  const stubLenIn = 0.16 * S;
  const stubLenOut = 0.21 * S;
  const startY = L.padH + L.rHose;
  const topTurnY = L.padH + L.rHose + (L.coilTurns - 1) * L.turnPitchY;

  coilPts.push([
    startX - startTanX * stubLenIn + Math.cos(thetaStart) * (0.045 * S),
    L.inletY,
    startZ - startTanZ * stubLenIn + Math.sin(thetaStart) * (0.045 * S)
  ]);
  coilPts.push([
    startX - startTanX * (stubLenIn * 0.45) + Math.cos(thetaStart) * (0.018 * S),
    startY,
    startZ - startTanZ * (stubLenIn * 0.45) + Math.sin(thetaStart) * (0.018 * S)
  ]);

  const coilSamples = L.coilTurns * 20;
  for (let i = 0; i <= coilSamples; i++) {
    const u = i / coilSamples;
    const th = thetaStart + u * totalSweep;
    const rWave = L.rCoil + Math.sin(u * L.coilTurns * Math.PI) * (L.rHose * 0.12);
    const yCur = startY + u * (topTurnY - startY);
    coilPts.push([rWave * Math.cos(th), yCur, rWave * Math.sin(th)]);
  }

  coilPts.push([
    endX + endTanX * (stubLenOut * 0.46) + Math.cos(thetaEnd) * (0.04 * S),
    (topTurnY + L.outletY) * 0.52,
    endZ + endTanZ * (stubLenOut * 0.46) + Math.sin(thetaEnd) * (0.04 * S)
  ]);
  coilPts.push([
    endX + endTanX * stubLenOut + Math.cos(thetaEnd) * (0.095 * S),
    L.outletY,
    endZ + endTanZ * stubLenOut + Math.sin(thetaEnd) * (0.095 * S)
  ]);

  // Alternating rib crest/valley stations for true geometric corrugation
  const totalRibs = L.coilTurns * 22 + 10;
  const stations = [];
  const totalStations = totalRibs * 2 + 1;
  for (let i = 0; i < totalStations; i++) {
    const t = i / (totalStations - 1);
    const isEndCuff = i <= 2 || i >= totalStations - 3;
    const ribMul = isEndCuff ? 0.92 : (i % 2 === 0 ? 1.08 : 0.76);
    stations.push({
      t,
      profile: 'circle',
      scale: L.rHose * ribMul
    });
  }

  const hoseGeo = makeLoftSurface(coilPts, stations, {
    tubularSeg: totalRibs * 3,
    radialSeg: 10,
    normalHint: [0, 1, 0],
    smoothStep: true,
    smoothCapNormals: true
  });
  const hoseMesh = markNamedPart(makeMesh('hose_corrugated_body', hoseGeo, matHose));
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  // Compute exact end positions and outward horizontal yaw angles
  const pIn0 = coilPts[0];
  const pIn1 = coilPts[1];
  const inDx = pIn0[0] - pIn1[0];
  const inDz = pIn0[2] - pIn1[2];
  const inletYaw = Math.atan2(inDx, inDz);

  const pOutLast = coilPts[coilPts.length - 1];
  const pOutPrev = coilPts[coilPts.length - 2];
  const outDx = pOutLast[0] - pOutPrev[0];
  const outDz = pOutLast[2] - pOutPrev[2];
  const outletYaw = Math.atan2(outDx, outDz);

  // 2. Shared Coupling Geometries (watertight lathe profiles along +Y, rotated +90° X to align +Z)
  const bootGeo = makeLatheProfile([
    [0, 0],
    [L.rBoot * 0.88, 0],
    [L.rBoot * 0.94, 0.014 * S],
    [L.rBoot * 0.86, 0.022 * S],
    [L.rBoot * 1.00, 0.036 * S],
    [L.rBoot * 0.90, 0.044 * S],
    [L.rBoot * 1.06, 0.062 * S],
    [0, 0.062 * S]
  ], 14);
  bootGeo.rotateX(Math.PI * 0.5);

  const hexNutGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rNut * 0.92, 0],
    [L.rNut, 0.006 * S],
    [L.rNut, 0.036 * S],
    [L.rNut * 0.92, 0.042 * S],
    [0, 0.042 * S]
  ], 6)));
  hexNutGeo.rotateX(Math.PI * 0.5);

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar * 0.96, 0],
    [L.rCollar * 1.04, 0.010 * S],
    [L.rCollar * 1.04, 0.042 * S],
    [L.rCollar * 0.88, 0.050 * S],
    [L.rCollar * 0.88, 0.064 * S],
    [0, 0.064 * S]
  ], 14);
  collarGeo.rotateX(Math.PI * 0.5);

  // 3. Inlet Quick-Connect Coupling Assembly (Rear-Left)
  const inletGroup = makeGroup('inlet_coupling_group');
  inletGroup.position.set(pIn0[0], pIn0[1], pIn0[2]);
  inletGroup.rotation.y = inletYaw;
  animGroup.add(inletGroup);

  const inBoot = markNamedPart(makeMesh('hose_inlet_boot', bootGeo, matRubber));
  inBoot.position.set(0, 0, -0.018 * S);
  inletGroup.add(inBoot);

  const inNut = markNamedPart(makeMesh('hose_inlet_nut', hexNutGeo, matBrass));
  inNut.position.set(0, 0, 0.038 * S);
  inletGroup.add(inNut);

  const inCollar = markNamedPart(makeMesh('hose_inlet_collar', collarGeo, matSteel));
  inCollar.position.set(0, 0, 0.076 * S);
  inletGroup.add(inCollar);

  const inBoreGeo = makeLatheProfile([
    [0, 0],
    [L.rHose * 0.62, 0],
    [L.rHose * 0.62, 0.012 * S],
    [0, 0.012 * S]
  ], 12);
  inBoreGeo.rotateX(Math.PI * 0.5);
  const inBore = makeMesh('hose_inlet_bore', inBoreGeo, matRubber);
  inBore.position.set(0, 0, 0.132 * S);
  inletGroup.add(inBore);
  inBoreGeo.dispose();

  const inFootH = L.inletY - L.rCollar * 0.55;
  const inFootGeo = makeRoundedBox(L.rCollar * 1.9, Math.max(0.025 * S, inFootH + 0.016 * S), 0.068 * S, 0.008 * S, 1, 2.5);
  const inFoot = makeMesh('hose_inlet_foot', inFootGeo, matRubber);
  inFoot.position.set(0, -L.inletY + Math.max(0.025 * S, inFootH + 0.016 * S) * 0.5, 0.056 * S);
  inletGroup.add(inFoot);
  inFootGeo.dispose();

  addSocket('inlet_port', inletGroup, [0, 0, 0.144 * S], [0, 0, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });

  // 4. Outlet Coupling, Molded Floor Cradle & Optional Ball-Valve + Pressure Gauge (Front-Right)
  const outletGroup = makeGroup('outlet_coupling_group');
  outletGroup.position.set(pOutLast[0], pOutLast[1], pOutLast[2]);
  outletGroup.rotation.y = outletYaw;
  animGroup.add(outletGroup);

  const outBoot = markNamedPart(makeMesh('hose_outlet_boot', bootGeo, matRubber));
  outBoot.position.set(0, 0, -0.020 * S);
  outletGroup.add(outBoot);

  const outNut = markNamedPart(makeMesh('hose_outlet_nut', hexNutGeo, matBrass));
  outNut.position.set(0, 0, 0.036 * S);
  outletGroup.add(outNut);

  const manifoldLen = 0.092 * S;
  const manifoldW = L.rNut * 1.92;
  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(manifoldW, manifoldW * 0.96, manifoldLen, 0.012 * S, 2, 2.5));
  const manifoldMesh = markNamedPart(makeMesh('hose_outlet_manifold', manifoldGeo, matBrass));
  manifoldMesh.position.set(0, 0, 0.072 * S + manifoldLen * 0.5);
  outletGroup.add(manifoldMesh);
  manifoldGeo.dispose();

  const cradleH = L.outletY - manifoldW * 0.36;
  const cradleGeo = makeRoundedBox(manifoldW * 1.32, Math.max(0.03 * S, cradleH + 0.018 * S), manifoldLen * 1.15, 0.010 * S, 2, 2.4);
  const cradleMesh = markNamedPart(makeMesh('hose_outlet_cradle', cradleGeo, matRubber));
  cradleMesh.position.set(0, -L.outletY + Math.max(0.03 * S, cradleH + 0.018 * S) * 0.5, 0.072 * S + manifoldLen * 0.5);
  outletGroup.add(cradleMesh);
  cradleGeo.dispose();

  // Status LED ring embedded into manifold collar
  const ledRingGeo = new THREE.TorusGeometry(L.rCollar * 0.78, 0.0085 * S, 8, 16);
  const ledRing = markNamedPart(makeMesh('hose_outlet_led', ledRingGeo, matLed, false));
  ledRing.position.set(0, 0, 0.074 * S + manifoldLen);
  outletGroup.add(ledRing);
  ledRingGeo.dispose();

  let outletTipZ = 0.074 * S + manifoldLen;

  if (L.hasValveNozzle) {
    const valveBodyGeo = makeLatheProfile([
      [0, 0],
      [L.rCollar * 1.05, 0],
      [L.rCollar * 1.12, 0.016 * S],
      [L.rCollar * 1.12, 0.056 * S],
      [L.rCollar * 0.92, 0.070 * S],
      [0, 0.070 * S]
    ], 12);
    valveBodyGeo.rotateX(Math.PI * 0.5);
    const valveBody = markNamedPart(makeMesh('valve_body', valveBodyGeo, matSteel));
    valveBody.position.set(0, 0, outletTipZ - 0.006 * S);
    outletGroup.add(valveBody);
    valveBodyGeo.dispose();

    // Side Ball-Valve Stem & Vinyl-Dipped Shutoff Lever
    const stemGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0],
      [0.014 * S, 0.034 * S],
      [0.018 * S, 0.038 * S],
      [0, 0.038 * S]
    ], 10);
    stemGeo.rotateZ(-Math.PI * 0.5);
    const valveStem = makeMesh('valve_stem', stemGeo, matBrass);
    valveStem.position.set(L.rCollar * 0.85, 0, outletTipZ + 0.028 * S);
    outletGroup.add(valveStem);
    stemGeo.dispose();

    const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.026 * S, 0.135 * S, 0.008 * S, 2, 2.5));
    const valveHandle = markNamedPart(makeMesh('valve_handle', leverGeo, matGrip));
    valveHandle.position.set(L.rCollar * 0.85 + 0.038 * S, 0.016 * S, outletTipZ + 0.068 * S);
    valveHandle.rotation.x = -0.18;
    outletGroup.add(valveHandle);
    leverGeo.dispose();

    // Top Industrial Pressure Gauge Assembly
    const gStemH = 0.034 * S;
    const gStemGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0],
      [0.012 * S, gStemH],
      [0, gStemH]
    ], 10);
    const gaugeStem = makeMesh('gauge_stem', gStemGeo, matBrass);
    gaugeStem.position.set(0, manifoldW * 0.42, 0.072 * S + manifoldLen * 0.5);
    outletGroup.add(gaugeStem);
    gStemGeo.dispose();

    const gaugeH = 0.028 * S;
    const bezelGeo = makeLatheProfile([
      [0, 0],
      [L.rGauge * 0.92, 0],
      [L.rGauge, 0.006 * S],
      [L.rGauge, gaugeH - 0.005 * S],
      [L.rGauge * 0.92, gaugeH],
      [0, gaugeH]
    ], 18);
    const gaugeBezel = markNamedPart(makeMesh('gauge_bezel', bezelGeo, matBrass));
    gaugeBezel.position.set(0, manifoldW * 0.42 + gStemH - 0.006 * S, 0.072 * S + manifoldLen * 0.5);
    outletGroup.add(gaugeBezel);
    bezelGeo.dispose();

    mountSurfaceDecal('gauge_face_decal', gaugeBezel, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: outletGroup
    });

    const lensGeo = new THREE.SphereGeometry(L.rGauge * 0.86, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.36);
    const gaugeLens = makeMesh('gauge_lens', lensGeo, matGlass, false);
    gaugeLens.position.set(0, manifoldW * 0.42 + gStemH + gaugeH - L.rGauge * 0.50, 0.072 * S + manifoldLen * 0.5);
    outletGroup.add(gaugeLens);
    lensGeo.dispose();

    // Tapered Flow Nozzle Tip
    const nozzleCollar = makeMesh('nozzle_collar', collarGeo, matBrass);
    nozzleCollar.position.set(0, 0, outletTipZ + 0.056 * S);
    outletGroup.add(nozzleCollar);

    const nozzleTipGeo = makeLatheProfile([
      [0, 0],
      [L.rCollar * 0.82, 0],
      [L.rCollar * 0.72, 0.022 * S],
      [L.rCollar * 0.54, 0.068 * S],
      [L.rCollar * 0.60, 0.076 * S],
      [L.rCollar * 0.48, 0.084 * S],
      [0, 0.084 * S]
    ], 14);
    nozzleTipGeo.rotateX(Math.PI * 0.5);
    const nozzleTip = markNamedPart(makeMesh('nozzle_tip', nozzleTipGeo, matSteel));
    nozzleTip.position.set(0, 0, outletTipZ + 0.112 * S);
    outletGroup.add(nozzleTip);
    nozzleTipGeo.dispose();

    outletTipZ += 0.198 * S;
  } else {
    const capGeo = makeLatheProfile([
      [0, 0],
      [L.rCollar * 1.06, 0],
      [L.rCollar * 1.06, 0.028 * S],
      [L.rCollar * 0.84, 0.044 * S],
      [0, 0.044 * S]
    ], 12);
    capGeo.rotateX(Math.PI * 0.5);
    const dustCap = markNamedPart(makeMesh('outlet_dust_cap', capGeo, matSteel));
    dustCap.position.set(0, 0, outletTipZ - 0.004 * S);
    outletGroup.add(dustCap);
    capGeo.dispose();

    const capRingGeo = new THREE.TorusGeometry(L.rCollar * 0.42, 0.007 * S, 8, 12);
    const capRing = makeMesh('outlet_cap_ring', capRingGeo, matBrass);
    capRing.position.set(0, 0, outletTipZ + 0.048 * S);
    capRing.rotation.y = Math.PI * 0.5;
    outletGroup.add(capRing);
    capRingGeo.dispose();

    outletTipZ += 0.062 * S;
  }

  bootGeo.dispose();
  hexNutGeo.dispose();
  collarGeo.dispose();

  addSocket('outlet_port', outletGroup, [0, 0, outletTipZ], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_muzzle'],
    provides: 'pipe_port'
  });

  // 5. Three Heavy-Duty Retention Cinch Straps + Grounded Floor Pads + Buckles & Rivets
  const strapAngles = [Math.PI * 0.18, Math.PI * 0.92, -Math.PI * 0.78];
  const strapSpanX = L.rHose * 2.38;
  const strapW = 0.056 * S;
  const strapPadGeo = makeRoundedBox(strapSpanX + 0.044 * S, L.padH, strapW + 0.024 * S, 0.006 * S, 1, 2.5);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapSpanX * 0.62, 0.024 * S, strapW + 0.016 * S, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const halfWrapX = L.rHose * 1.14;
  const wrapBotY = L.padH * 0.72;
  const wrapTopY = L.padH + L.stackH + 0.006 * S;
  const strapLoopPts = [
    [-halfWrapX, wrapBotY, 0],
    [halfWrapX, wrapBotY, 0],
    [halfWrapX, wrapTopY, 0],
    [-halfWrapX, wrapTopY, 0]
  ];
  const strapBandGeo = makeTaperedTube(strapLoopPts, 0.011 * S, 24, 6, {
    closed: true,
    profile: 'strap',
    aspect: 2.35,
    normalHint: [0, 0, 1]
  });

  for (let sIdx = 0; sIdx < strapAngles.length; sIdx++) {
    const ang = strapAngles[sIdx];
    const num = sIdx + 1;
    const strapGroup = makeGroup(`cinch_strap_${num}`);
    strapGroup.position.set(L.rCoil * Math.cos(ang), 0, L.rCoil * Math.sin(ang));
    strapGroup.rotation.y = -ang;
    animGroup.add(strapGroup);

    const padMesh = makeMesh(`strap_pad_${num}`, strapPadGeo, matRubber);
    padMesh.position.set(0, L.padH * 0.5, 0);
    strapGroup.add(padMesh);

    const bandMesh = markNamedPart(makeMesh(`strap_band_${num}`, strapBandGeo, matRubber));
    strapGroup.add(bandMesh);

    const buckleMesh = markNamedPart(makeMesh(`strap_buckle_${num}`, buckleGeo, matSteel));
    buckleMesh.position.set(0, wrapTopY + 0.010 * S, 0);
    strapGroup.add(buckleMesh);

    const rivetMesh = makeMesh(`strap_rivet_${num}`, rivetGeo, matBrass);
    rivetMesh.position.set(halfWrapX + 0.010 * S, (wrapBotY + wrapTopY) * 0.5, 0);
    strapGroup.add(rivetMesh);
  }
  strapPadGeo.dispose();
  strapBandGeo.dispose();
  buckleGeo.dispose();
  rivetGeo.dispose();

  // 6. Front Spec Plate & Stencil Decal (mounted on Strap #1 outer face)
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.068 * S, 0.132 * S, 0.004 * S, 1, 2.6));
  const plateAng = strapAngles[0];
  const specPlate = markNamedPart(makeMesh('hose_spec_plate', plateGeo, matSteel));
  specPlate.position.set(
    (L.rCoil + halfWrapX + 0.014 * S) * Math.cos(plateAng),
    L.padH + L.stackH * 0.5,
    (L.rCoil + halfWrapX + 0.014 * S) * Math.sin(plateAng)
  );
  specPlate.rotation.y = -plateAng;
  animGroup.add(specPlate);
  plateGeo.dispose();

  mountSurfaceDecal('hose_spec_decal', specPlate, matSpecDecal, [0.116 * S, 0.056 * S], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Top Stack Socket & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.padH + L.stackH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_hose_coil',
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