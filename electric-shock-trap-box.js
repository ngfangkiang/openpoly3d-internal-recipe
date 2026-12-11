// Asset: electric_shock_trap_box | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (lid_pivot + emitter_tray_pivot + lever_pivot + core_pivot)
// Hollow armored trap housing with spring-loaded Tesla coil tray, breaker lever, pressure gauge, and crackling arcs.

export const meta = {
  id: 'electric_shock_trap_box',
  name: 'Electric Shock Trap Box',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'kinetic_trap', 'openable_container', 'customizable_colorway'],
  sceneTags: ['trap', 'electric', 'shock', 'hazard', 'trigger', 'industrial', 'tesla', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the pop-up shock emitter tray for status VFX or relic batteries',
    top_stack: 'Top center of the armored lid when closed for stacking small props or decoys',
    vfx_emitter: 'Central high-voltage plasma core node for electric discharge and spark bursts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'tactical_slate', 'arcane_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.66,
      max: 1.14,
      step: 0.04
    },
    coilPairs: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.80,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Sprung Hazard Shock Trap',
      values: { colorway: 'hazard_yellow', accentColor: '', boxWidth: 0.86, coilPairs: 2, openAmount: 0.80, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Armed Closed Decoy Box',
      values: { colorway: 'tactical_slate', accentColor: '', boxWidth: 0.68, coilPairs: 1, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Overcharged Triple-Coil Rig',
      values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', boxWidth: 1.12, coilPairs: 3, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Surge Overload',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', boxWidth: 0.94, coilPairs: 2, openAmount: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Arcane Brass Coffer Trap',
      values: { colorway: 'arcane_brass', accentColor: '#FF9E2C', boxWidth: 0.74, coilPairs: 3, openAmount: 0.45, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'pressure_plate_trigger',
    'high_voltage_tesla_pylon',
    'wall_tripwire_emitter',
    'industrial_breaker_lever'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeLightningBoltGeo, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'tactical_slate', 'arcane_brass'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.66, 1.14, 0.86);
  const coilPairs = clampInt(options.coilPairs, 1, 3, 2);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.80);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, coilPairs, openAmount, nightMode, scale: scaleVal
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
    hazard_yellow:  { body: '#D99B26', trim: '#2E343D', steel: '#9AA6B4', copper: '#D67B3E', ceramic: '#DCE3EA', grip: '#C93B4B', arc: '#00E5FF' },
    tactical_slate: { body: '#475261', trim: '#232830', steel: '#B0BCC8', copper: '#C98A42', ceramic: '#CFD8E0', grip: '#E0532C', arc: '#36F2FF' },
    arcane_brass:   { body: '#5D4032', trim: '#2C2420', steel: '#8B929E', copper: '#D4A24C', ceramic: '#E8DFCF', grip: '#B8335A', arc: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const arcHex = resolveHex(accentColor, pal.arc);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.56 * S;
  const footH = 0.042 * S;
  const wallThick = 0.052 * S;
  const recessDepth = 0.31 * S;
  const lidH = 0.105 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + (baseH - recessDepth);
  const trayRestY = cavityFloorY + 0.024 * S;
  const trayThick = 0.028 * S;
  const trayLiftMax = 0.16 * S;
  const trayLift = openAmount * trayLiftMax;
  const trayW = baseW - wallThick * 2 - 0.024 * S;
  const trayD = baseD - wallThick * 2 - 0.024 * S;
  const coilH = 0.23 * S;
  const rCoil = 0.036 * S;
  const rFinial = 0.034 * S;
  const rGauge = 0.068 * S;
  const coreLocalY = trayThick + 0.115 * S;
  const smoothness = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, recessDepth,
    lidH, lidHingeY, lidHingeZ, cavityFloorY,
    trayRestY, trayThick, trayLiftMax, trayLift, trayW, trayD,
    coilH, rCoil, rFinial, rGauge, coreLocalY, coilPairs, smoothness
  });

  const matBody = makeMat('mat_trap_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.48,
    metalness: 0.18,
    hdrMetalness: 0.35,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_trap_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_trap_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matCopper = makeMat('mat_trap_copper', 'metal_hardware', {
    color: pal.copper,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCeramic = makeMat('mat_trap_ceramic', 'stone_mineral', {
    color: pal.ceramic,
    roughness: 0.36,
    metalness: 0.02
  });
  const matGrip = makeMat('mat_trap_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_trap_glass', 'glass_clear', {
    color: '#AEE8FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const matArc = makeMat('mat_trap_arc', 'emissive_core', {
    color: arcHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: arcHex,
    emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: arcHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: arcHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const aHex = rHex(applied.accentColor, p.arc);
    if (matByName.mat_trap_body) matByName.mat_trap_body.color.set(p.body);
    if (matByName.mat_trap_trim) matByName.mat_trap_trim.color.set(p.trim);
    if (matByName.mat_trap_steel) matByName.mat_trap_steel.color.set(p.steel);
    if (matByName.mat_trap_copper) matByName.mat_trap_copper.color.set(p.copper);
    if (matByName.mat_trap_ceramic) matByName.mat_trap_ceramic.color.set(p.ceramic);
    if (matByName.mat_trap_grip) matByName.mat_trap_grip.color.set(p.grip);
    if (matByName.mat_trap_arc) {
      matByName.mat_trap_arc.color.set(aHex);
      setDayEmissive(matByName.mat_trap_arc, aHex, 0.42);
      setNightEmissive(matByName.mat_trap_arc, aHex, 1.65);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.recessDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('trap_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH, 0.115 * S, 0.012 * S, 2, L.smoothness, 0.90));
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH + 0.014 * S, 0.068 * S, 0.012 * S, 2, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`trap_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.062 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.062 * S));
      animGroup.add(foot);

      const guard = makeMesh(`trap_corner_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matTrim);
      guard.position.set(sx * (L.baseW * 0.5 - 0.022 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.022 * S));
      animGroup.add(guard);

      for (const [rIdx, ry] of [L.footH + 0.065 * S, L.lidHingeY - 0.055 * S].entries()) {
        const rivet = makeMesh(`trap_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${rIdx}`, rivetGeo, matSteel);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.020 * S), ry, sz * (L.baseD * 0.5 + 0.014 * S));
        animGroup.add(rivet);
      }
    }
  }
  footGeo.dispose();
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  const lowerSkirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.08 * S, 0.036 * S, L.baseD + 0.018 * S, 0.008 * S, 1, 2.5));
  const lowerSkirt = makeMesh('trap_lower_trim', lowerSkirtGeo, matTrim);
  lowerSkirt.position.set(0, L.footH + 0.022 * S, 0);
  animGroup.add(lowerSkirt);
  lowerSkirtGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, 0.052 * S], [0.075 * S, 0.052 * S], [0.062 * S, -0.058 * S], [0, -0.082 * S], [-0.062 * S, -0.058 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('trap_front_latch', latchGeo, matSteel));
  latchPlate.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(latchPlate);
  latchGeo.dispose();

  const statusLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const statusLens = markNamedPart(makeMesh('trap_status_led', statusLensGeo, matArc, false));
  statusLens.position.set(0, L.lidHingeY - 0.046 * S, L.baseD * 0.5 + 0.025 * S);
  animGroup.add(statusLens);
  statusLensGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_trap_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let i = -h; i < w + h; i += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 18, 0);
      ctx2d.lineTo(i - 6, 26);
      ctx2d.lineTo(i - 24, 26);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(i, h - 26);
      ctx2d.lineTo(i + 18, h - 26);
      ctx2d.lineTo(i - 6, h);
      ctx2d.lineTo(i - 24, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 28, w - 16, h - 56);
    ctx2d.fillStyle = '#FFDE59';
    ctx2d.beginPath();
    ctx2d.moveTo(64, 40);
    ctx2d.lineTo(42, 82);
    ctx2d.lineTo(58, 82);
    ctx2d.lineTo(46, 120);
    ctx2d.lineTo(84, 72);
    ctx2d.lineTo(66, 72);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.56, h * 0.50, w * 0.68);
  }, { width: 512, height: 160, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('trap_hazard_plate', baseMesh, matFrontDecal, [Math.min(L.baseW * 0.54, 0.46 * S), 0.145 * S], {
    face: '+z',
    offsetUV: [0, -0.075 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.baseH * 0.62, 0.036 * S, 0.005 * S, 1, 2.4));
  const finCount = 5;
  for (let i = 0; i < finCount; i++) {
    const fx = (i - (finCount - 1) * 0.5) * 0.062 * S;
    const fin = makeMesh(`trap_rear_fin_${i + 1}`, finGeo, matTrim);
    fin.position.set(fx, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.012 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const groundCableGeo = makeTaperedTube(
    [
      [-L.baseW * 0.28, L.footH + 0.09 * S, -L.baseD * 0.5 + 0.008 * S],
      [-L.baseW * 0.26, L.footH + 0.07 * S, -L.baseD * 0.5 - 0.042 * S],
      [L.baseW * 0.26, L.footH + 0.07 * S, -L.baseD * 0.5 - 0.042 * S],
      [L.baseW * 0.28, L.footH + 0.09 * S, -L.baseD * 0.5 + 0.008 * S]
    ],
    0.014 * S, lodSeg(14, 8), lodSeg(8, 6)
  );
  animGroup.add(makeMesh('trap_rear_ground_cable', groundCableGeo, matCopper));
  groundCableGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.095 * S, lodSeg(12, 8));
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [hIdx, hx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const knuckle = makeMesh(`trap_rear_hinge_${hIdx + 1}`, hingeKnuckleGeo, matSteel);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const sideHandleGeo = makeTaperedTube(
    [
      [0, 0.03 * S, -0.09 * S],
      [0.048 * S, 0.01 * S, -0.075 * S],
      [0.056 * S, -0.02 * S, 0],
      [0.048 * S, 0.01 * S, 0.075 * S],
      [0, 0.03 * S, 0.09 * S]
    ],
    0.013 * S, lodSeg(12, 8), lodSeg(8, 6)
  );
  const handleR = makeMesh('trap_side_handle_r', sideHandleGeo, matSteel);
  handleR.rotation.y = Math.PI;
  handleR.position.set(-L.baseW * 0.5 - 0.004 * S, L.footH + L.baseH * 0.36, -0.08 * S);
  animGroup.add(handleR);
  sideHandleGeo.dispose();

  const gaugeBezelGeo = makeLatheProfile(
    [
      [0, 0],
      [L.rGauge * 1.14, 0],
      [L.rGauge * 1.14, 0.026 * S],
      [L.rGauge * 0.96, 0.034 * S],
      [L.rGauge * 0.92, 0.024 * S],
      [0, 0.024 * S]
    ],
    lodSeg(18, 12)
  );
  gaugeBezelGeo.rotateZ(Math.PI * 0.5);
  const gaugeBezel = markNamedPart(makeMesh('trap_voltage_gauge', gaugeBezelGeo, matCopper));
  gaugeBezel.position.set(-L.baseW * 0.5 + 0.006 * S, L.footH + L.baseH * 0.62, 0.085 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_trap_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2E343D';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, -Math.PI * 0.25, Math.PI * 0.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.58, cy - r * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('kV', cx, cy + r * 0.56, w * 0.45);
  }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.05 });
  mountSurfaceDecal('trap_gauge_face', gaugeBezel, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const gaugeGlassGeo = new THREE.CylinderGeometry(L.rGauge * 0.90, L.rGauge * 0.90, 0.008 * S, lodSeg(16, 10));
  gaugeGlassGeo.rotateZ(Math.PI * 0.5);
  const gaugeGlass = makeMesh('trap_gauge_glass', gaugeGlassGeo, matGlass, false);
  gaugeGlass.position.set(-L.baseW * 0.5 - 0.025 * S, L.footH + L.baseH * 0.62, 0.085 * S);
  animGroup.add(gaugeGlass);
  gaugeGlassGeo.dispose();

  const leverBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.15 * S, 0.12 * S, 0.008 * S, 1, 2.4));
  const leverBox = makeMesh('trap_breaker_housing', leverBoxGeo, matTrim);
  leverBox.position.set(L.baseW * 0.5 + 0.012 * S, L.footH + L.baseH * 0.54, 0.02 * S);
  animGroup.add(leverBox);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.baseW * 0.5 + 0.032 * S, L.footH + L.baseH * 0.54, 0.02 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [(0.5 - openAmount) * 0.95, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.028 * S, lodSeg(12, 8));
  leverHubGeo.rotateZ(Math.PI * 0.5);
  leverOffset.add(makeMesh('trap_lever_hub', leverHubGeo, matSteel));
  leverHubGeo.dispose();

  const leverArm = makeStrutBetween('trap_lever_arm', [0, 0, 0], [0.024 * S, 0.135 * S, 0], 0.010 * S, matSteel, {
    embed: 0.010 * S, radialSeg: 8, parent: leverOffset
  });
  markNamedPart(leverArm);

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.034 * S, 0.010 * S, 2, 2.2));
  const leverGrip = markNamedPart(makeMesh('trap_lever_grip', leverGripGeo, matGrip));
  leverGrip.position.set(0.032 * S, 0.140 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  const emitterTrayPivot = markNamedPart(mountPivotAtLocal('emitter_tray_pivot', animGroup, [0, L.trayRestY, 0], {
    role: 'emitter_lift',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.trayLiftMax] },
    defaultOpenRatio: openAmount
  }));
  const trayOffset = makeOffsetGroup(emitterTrayPivot, 'emitter_tray_offset', { rot: [0, 0, 0], pos: [0, L.trayLift, 0] });

  const trayPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.trayThick, L.trayD, 0.008 * S, 1, 2.4));
  const trayPlate = markNamedPart(makeMesh('trap_emitter_tray', trayPlateGeo, matTrim));
  trayPlate.position.set(0, L.trayThick * 0.5, 0);
  trayOffset.add(trayPlate);
  trayPlateGeo.dispose();

  for (const [sIdx, sx] of [-L.trayW * 0.36, L.trayW * 0.36].entries()) {
    makeStrutBetween(
      `trap_lift_rod_${sIdx + 1}`,
      [sx, 0.005 * S, 0],
      [sx, -L.trayLift - 0.03 * S, 0],
      0.014 * S,
      matSteel,
      { embed: 0.012 * S, radialSeg: 8, parent: trayOffset }
    );
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', trayOffset, [0, L.coreLocalY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 32, spinAxis: 'y' }
  }));

  const coreBaseGeo = makeLatheProfile(
    [[0, 0], [0.072 * S, 0], [0.068 * S, 0.032 * S], [0.048 * S, 0.052 * S], [0, 0.052 * S]],
    lodSeg(14, 10)
  );
  const coreBase = makeMesh('trap_core_pedestal', coreBaseGeo, matSteel);
  coreBase.position.set(0, L.trayThick - 0.006 * S, 0);
  trayOffset.add(coreBase);
  coreBaseGeo.dispose();

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('trap_plasma_core', coreCrystalGeo, matArc, false));
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(0.068 * S, 0.009 * S, 8, lodSeg(16, 10));
  const coreRing = makeMesh('trap_core_ring', coreRingGeo, matCopper);
  coreRing.rotation.x = Math.PI * 0.5;
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  const coilProfile = [
    [0, 0],
    [L.rCoil * 1.18, 0],
    [L.rCoil * 1.12, L.coilH * 0.14],
    [L.rCoil * 0.72, L.coilH * 0.22],
    [L.rCoil * 1.04, L.coilH * 0.34],
    [L.rCoil * 0.68, L.coilH * 0.44],
    [L.rCoil * 0.96, L.coilH * 0.56],
    [L.rCoil * 0.64, L.coilH * 0.66],
    [L.rCoil * 0.88, L.coilH * 0.78],
    [L.rCoil * 0.52, L.coilH * 0.92],
    [0, L.coilH * 0.92]
  ];
  const coilGeo = makeLatheProfile(coilProfile, lodSeg(14, 10));
  const copperBandGeo = new THREE.TorusGeometry(L.rCoil * 0.96, 0.009 * S, 6, lodSeg(14, 10));
  copperBandGeo.rotateX(Math.PI * 0.5);
  const finialGeo = new THREE.SphereGeometry(L.rFinial, lodSeg(12, 8), lodSeg(8, 6));

  const coilTipPositions = [];
  const xSpan = L.trayW * 0.74;
  const zOffset = L.trayD * 0.24;

  for (let i = 0; i < L.coilPairs; i++) {
    const cx = L.coilPairs === 1 ? 0 : (i / (L.coilPairs - 1) - 0.5) * xSpan;
    const pairTips = [];
    for (const [sIdx, sz] of [-zOffset, zOffset].entries()) {
      const sideTag = sIdx === 0 ? 'b' : 'f';
      const coilMesh = makeMesh(`trap_coil_${i + 1}_${sideTag}`, coilGeo, matCeramic);
      coilMesh.position.set(cx, L.trayThick - 0.005 * S, sz);
      trayOffset.add(coilMesh);

      const band = makeMesh(`trap_coil_winding_${i + 1}_${sideTag}`, copperBandGeo, matCopper);
      band.position.set(cx, L.trayThick + L.coilH * 0.45, sz);
      trayOffset.add(band);

      const tipY = L.trayThick + L.coilH * 0.94 + L.rFinial * 0.65;
      const finial = makeMesh(`trap_coil_finial_${i + 1}_${sideTag}`, finialGeo, matCopper);
      finial.position.set(cx, tipY, sz);
      trayOffset.add(finial);

      makeStrutBetween(
        `trap_busbar_${i + 1}_${sideTag}`,
        [cx, L.trayThick + 0.012 * S, sz],
        [0, L.trayThick + 0.012 * S, 0],
        0.008 * S,
        matCopper,
        { embed: 0.010 * S, radialSeg: 6, parent: trayOffset }
      );
      pairTips.push([cx, tipY, sz]);
    }
    coilTipPositions.push(pairTips);
  }
  coilGeo.dispose();
  copperBandGeo.dispose();
  finialGeo.dispose();

  if (openAmount >= 0.25) {
    for (let i = 0; i < coilTipPositions.length; i++) {
      const [tipA, tipB] = coilTipPositions[i];
      const arcPairGeo = makeLightningBoltGeo(tipA, tipB, {
        segments: 9,
        jaggedness: 0.032 * S,
        radius: 0.0075 * S,
        branches: 1,
        seed: 17 + i * 11
      });
      const arcPair = makeMesh(`trap_electric_arc_${i + 1}`, arcPairGeo, matArc, false);
      arcPair.userData.allowFloat = true;
      trayOffset.add(arcPair);
      arcPairGeo.dispose();

      const arcCoreGeo = makeLightningBoltGeo(tipB, [0, L.coreLocalY, 0], {
        segments: 7,
        jaggedness: 0.024 * S,
        radius: 0.006 * S,
        branches: 0,
        seed: 41 + i * 7
      });
      const arcCore = makeMesh(`trap_core_arc_${i + 1}`, arcCoreGeo, matArc, false);
      arcCore.userData.allowFloat = true;
      trayOffset.add(arcCore);
      arcCoreGeo.dispose();
    }
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidGeo = makeRecessedPanel(L.baseW * 1.02, L.lidH, L.baseD * 1.02, 0.046 * S, L.lidH * 0.58, 0.012 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('trap_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const reflectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.78, 0.014 * S, L.baseD * 0.72, 0.004 * S, 1, 2.2));
  const reflector = makeMesh('trap_lid_reflector', reflectorGeo, matCopper);
  reflector.position.set(0, L.lidH * 0.44, L.baseD * 0.5);
  lidOffset.add(reflector);
  reflectorGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.026 * S, L.baseD * 0.94, 0.008 * S, 1, 2.4));
  for (const [rIdx, rx] of [-L.baseW * 0.34, L.baseW * 0.34].entries()) {
    const rib = makeMesh(`trap_lid_rib_${rIdx + 1}`, ribGeo, matTrim);
    rib.position.set(rx, L.lidH + 0.008 * S, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.088 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  const hasp = makeMesh('trap_lid_hasp', haspGeo, matSteel);
  hasp.position.set(0, -0.008 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_trap_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242932';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.54, h * 0.16);
    ctx2d.lineTo(w * 0.32, h * 0.54);
    ctx2d.lineTo(w * 0.48, h * 0.54);
    ctx2d.lineTo(w * 0.40, h * 0.84);
    ctx2d.lineTo(w * 0.68, h * 0.44);
    ctx2d.lineTo(w * 0.52, h * 0.44);
    ctx2d.closePath();
    ctx2d.fill();
  }, { size: 256, roughness: 0.40, metalness: 0.15 });
  mountSurfaceDecal('trap_lid_emblem', lidMesh, matTopDecal, [Math.min(L.baseW * 0.44, 0.36 * S), L.baseD * 0.56], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', trayOffset, [0, L.trayThick + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.018 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(baseMesh, {
    name: 'col_trap_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_trap_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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