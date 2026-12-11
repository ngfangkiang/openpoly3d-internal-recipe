// Asset: handwheel_pipe_valve | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Flanged cast-iron industrial gate valve with floor saddle, bolted bonnet, rotary handwheel, and optional brass pressure gauge.

export const meta = {
  id: 'handwheel_pipe_valve',
  name: 'Handwheel Pipe Valve',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'interactive_valve', 'customizable_colorway'],
  sceneTags: ['valve', 'handwheel', 'pipe', 'factory', 'industrial', 'machinery', 'steampunk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left flanged pipe intake port (-X outward)',
    port_b: 'Right flanged pipe outlet port (+X outward)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_iron',
      options: ['crimson_iron', 'hazard_brass', 'marine_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spokeCount: {
      type: 'number',
      group: 'proportion',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasPressureGauge: {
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
      label: 'Crimson Iron Gate Valve',
      values: { colorway: 'crimson_iron', accentColor: '', spokeCount: 5, hasPressureGauge: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Marine Shutoff',
      values: { colorway: 'marine_steel', accentColor: '', spokeCount: 3, hasPressureGauge: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Brass Main Valve',
      values: { colorway: 'hazard_brass', accentColor: '', spokeCount: 6, hasPressureGauge: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Pressurized Valve',
      values: { colorway: 'crimson_iron', accentColor: '#00E5FF', spokeCount: 4, hasPressureGauge: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clean Hazard Line Valve',
      values: { colorway: 'hazard_brass', accentColor: '#FF9E2C', spokeCount: 5, hasPressureGauge: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'flanged_elbow_pipe_joint',
    'industrial_pressure_boiler',
    'steam_manifold_junction',
    'factory_control_lever_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_iron', 'hazard_brass', 'marine_steel'], 'crimson_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spokeCount = clampInt(options.spokeCount, 3, 6, 5);
  const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, spokeCount, hasPressureGauge, nightMode, scale: scaleVal
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    crimson_iron: { body: '#3A414A', wheel: '#C93B4B', brass: '#D4A24C', steel: '#B8C4D0', pad: '#252932', glow: '#FF9E2C' },
    hazard_brass: { body: '#464E59', wheel: '#E6A82E', brass: '#D4A24C', steel: '#C2CCD6', pad: '#22262E', glow: '#3FB950' },
    marine_steel: { body: '#3E5366', wheel: '#2F6FD6', brass: '#C8A464', steel: '#D0DAE4', pad: '#232830', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const padW = 0.62 * S;
  const padH = 0.075 * S;
  const padD = 0.44 * S;
  const pipeY = 0.44 * S;
  const rPipe = 0.125 * S;
  const rChamber = 0.188 * S;
  const rFlange = 0.225 * S;
  const flangeThick = 0.056 * S;
  const pipeHalfSpan = 0.56 * S;
  const bonnetBaseY = pipeY + 0.145 * S;
  const bonnetTopY = pipeY + 0.44 * S;
  const wheelY = bonnetTopY + 0.21 * S;
  const stemTopY = wheelY + 0.045 * S;
  const rWheel = 0.30 * S;
  const rWheelTube = 0.032 * S;
  const rHub = 0.068 * S;
  const rGauge = 0.088 * S;
  const L = strictLayout({
    S, padW, padH, padD, pipeY, rPipe, rChamber, rFlange, flangeThick,
    pipeHalfSpan, bonnetBaseY, bonnetTopY, wheelY, stemTopY, rWheel, rWheelTube, rHub, rGauge,
    spokeCount, hasPressureGauge
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matPad = makeMat('mat_valve_pad', 'stone_mineral', {
    color: pal.pad, roughness: 0.88, metalness: 0.03, microKind: 'rubber'
  });
  const matBody = makeMat('mat_valve_body', 'metal_hardware', {
    color: pal.body, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matBrass = makeMat('mat_valve_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_valve_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWheelRadial = makeMat('mat_valve_wheel', 'primary_surface', {
    color: pal.wheel, roughness: 0.30, metalness: 0.14, clearcoat: 0.35, clearcoatRoughness: 0.22,
    aoAxis: 'radial_y'
  });
  const matBrassRadial = makeMat('mat_valve_brass_radial', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_valve_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_valve_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matSpecPlate = makeCanvasDecal('mat_valve_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PN-40 GATE', w * 0.5, h * 0.46, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('DN250 · MAX 40 BAR', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });

  const matGaugeDial = makeCanvasDecal('mat_valve_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#F6F3EA';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.37, Math.PI * 0.78, Math.PI * 1.48);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.37, Math.PI * 1.48, Math.PI * 1.88);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.37, Math.PI * 1.88, Math.PI * 2.22);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#222730';
    ctx2d.lineWidth = 4;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * w * 0.42);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#222730';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + w * 0.24, w * 0.42);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - w * 0.06, cy + w * 0.04);
    ctx2d.lineTo(cx + w * 0.24, cy - w * 0.18);
    ctx2d.stroke();
    ctx2d.fillStyle = '#222730';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.055, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.06,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.05,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_iron;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_valve_body) matByName.mat_valve_body.color.set(p.body);
    if (matByName.mat_valve_wheel) matByName.mat_valve_wheel.color.set(p.wheel);
    if (matByName.mat_valve_brass) matByName.mat_valve_brass.color.set(p.brass);
    if (matByName.mat_valve_brass_radial) matByName.mat_valve_brass_radial.color.set(p.brass);
    if (matByName.mat_valve_steel) matByName.mat_valve_steel.color.set(p.steel);
    if (matByName.mat_valve_pad) matByName.mat_valve_pad.color.set(p.pad);
    if (matByName.mat_valve_beacon) {
      matByName.mat_valve_beacon.color.set(g);
      setDayEmissive(matByName.mat_valve_beacon, g, 0.28);
      setNightEmissive(matByName.mat_valve_beacon, g, 1.55);
    }
    if (matByName.mat_valve_gauge_dial) {
      setDayEmissive(matByName.mat_valve_gauge_dial, '#FFF6E5', 0.05);
      setNightEmissive(matByName.mat_valve_gauge_dial, g, 0.65);
    }
  });

  // 1. Floor Mounting Plinth, Cast Saddle & Anchor Bolts
  const basePadGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.018 * S, 2, smooth);
  const basePad = markNamedPart(makeMesh('valve_base_pad', basePadGeo, matPad));
  basePad.position.set(0, L.padH * 0.5, 0);
  animGroup.add(basePad);
  basePadGeo.dispose();

  const cradleH = L.pipeY - L.rPipe * 0.45 - L.padH;
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, cradleH + 0.03 * S, 0.28 * S, 0.022 * S, 2, smooth, 0.86));
  const cradleMesh = markNamedPart(makeMesh('valve_saddle_cradle', cradleGeo, matBody));
  cradleMesh.position.set(0, L.padH + cradleH * 0.5, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const gussetPts = [[-0.08 * S, 0], [0.08 * S, 0], [0.04 * S, cradleH * 0.92], [-0.04 * S, cradleH * 0.92]];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.032 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }));
  for (const sgn of [-1, 1]) {
    const gusset = makeMesh(`valve_cradle_gusset_${sgn > 0 ? 'l' : 'r'}`, gussetGeo, matBody);
    gusset.rotation.y = Math.PI * 0.5;
    gusset.position.set(sgn * 0.165 * S, L.padH - 0.008 * S, 0);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  const anchorBoltGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.018 * S], [0.020 * S, 0.022 * S], [0.020 * S, 0.036 * S], [0, 0.036 * S]
  ], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const aBolt = makeMesh(`valve_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matSteel);
      aBolt.position.set(sx * (L.padW * 0.40), L.padH - 0.006 * S, sz * (L.padD * 0.36));
      animGroup.add(aBolt);
    }
  }
  anchorBoltGeo.dispose();

  mountSurfaceDecal('valve_spec_plate_front', cradleMesh, matSpecPlate, [0.19 * S, 0.095 * S], {
    face: '+z', offsetUV: [0, 0.005 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.10 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const rearPlate = makeMesh('valve_rear_service_plate', rearPlateGeo, matBrass);
  rearPlate.position.set(0, L.padH + cradleH * 0.48, -0.136 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // 2. Globular Cast-Iron Valve Chamber, Horizontal Pipes & Bolted Flanges
  const chamberGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.22 * S],
    [L.rPipe * 1.05, -0.22 * S],
    [L.rChamber * 0.94, -0.15 * S],
    [L.rChamber, -0.06 * S],
    [L.rChamber * 1.06, -0.02 * S],
    [L.rChamber * 1.06, 0.02 * S],
    [L.rChamber, 0.06 * S],
    [L.rChamber * 0.94, 0.15 * S],
    [L.rPipe * 1.05, 0.22 * S],
    [0, 0.22 * S]
  ], lodSeg(18, 12)));
  const chamberMesh = markNamedPart(makeMesh('valve_body_chamber', chamberGeo, matBody));
  chamberMesh.rotation.z = Math.PI * 0.5;
  chamberMesh.position.set(0, L.pipeY, 0);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  const pipeLen = L.pipeHalfSpan - L.flangeThick - 0.16 * S;
  const pipeBarrelGeo = makeLatheProfile([
    [0, 0], [L.rPipe, 0], [L.rPipe, pipeLen], [L.rPipe * 1.14, pipeLen],
    [L.rPipe * 1.14, pipeLen + 0.02 * S], [0, pipeLen + 0.02 * S]
  ], lodSeg(16, 10));

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeThick * 0.85],
    [L.rFlange * 0.94, L.flangeThick],
    [L.rPipe * 0.86, L.flangeThick],
    [L.rPipe * 0.72, L.flangeThick * 0.35],
    [0, L.flangeThick * 0.35]
  ], lodSeg(20, 12)));

  const flangeBoltGeo = makeLatheProfile([
    [0, -0.015 * S], [0.022 * S, -0.015 * S], [0.022 * S, L.flangeThick + 0.018 * S], [0, L.flangeThick + 0.018 * S]
  ], 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'r' : 'l';
    const barrel = makeMesh(`valve_pipe_barrel_${tag}`, pipeBarrelGeo, matBody);
    barrel.rotation.z = -sgn * Math.PI * 0.5;
    barrel.position.set(sgn * 0.16 * S, L.pipeY, 0);
    animGroup.add(barrel);

    const flange = markNamedPart(makeMesh(`valve_pipe_flange_${tag}`, flangeGeo, matBody));
    flange.rotation.z = -sgn * Math.PI * 0.5;
    flange.position.set(sgn * (L.pipeHalfSpan - L.flangeThick), L.pipeY, 0);
    animGroup.add(flange);

    const rBoltRing = L.rFlange * 0.79;
    for (let bi = 0; bi < 6; bi++) {
      const ang = (bi / 6) * Math.PI * 2 + Math.PI / 6;
      const fBolt = makeMesh(`valve_flange_bolt_${tag}_${bi + 1}`, flangeBoltGeo, matSteel);
      fBolt.rotation.z = -sgn * Math.PI * 0.5;
      fBolt.position.set(
        sgn * (L.pipeHalfSpan - L.flangeThick),
        L.pipeY + Math.sin(ang) * rBoltRing,
        Math.cos(ang) * rBoltRing
      );
      animGroup.add(fBolt);
    }
  }
  pipeBarrelGeo.dispose();
  flangeGeo.dispose();
  flangeBoltGeo.dispose();

  const arrowPts = [
    [-0.085 * S, -0.020 * S], [0.015 * S, -0.020 * S], [0.015 * S, -0.046 * S],
    [0.095 * S, 0], [0.015 * S, 0.046 * S], [0.015 * S, 0.020 * S], [-0.085 * S, 0.020 * S]
  ];
  const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  const flowArrow = makeMesh('valve_flow_arrow', arrowGeo, matBrass);
  flowArrow.position.set(0, L.pipeY, L.rChamber * 1.03);
  animGroup.add(flowArrow);
  arrowGeo.dispose();

  const drainPlugGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.042 * S, 0.024 * S], [0.026 * S, 0.028 * S], [0.026 * S, 0.048 * S], [0, 0.048 * S]
  ], 6);
  const drainPlug = makeMesh('valve_rear_drain_plug', drainPlugGeo, matBrass);
  drainPlug.rotation.x = -Math.PI * 0.5;
  drainPlug.position.set(0, L.pipeY, -L.rChamber * 0.96);
  animGroup.add(drainPlug);
  drainPlugGeo.dispose();

  // 3. Bolted Bonnet, Brass Packing Gland & Threaded Steel Stem
  const bonnetFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.145 * S, 0],
    [0.172 * S, 0.022 * S],
    [0.172 * S, 0.072 * S],
    [0.158 * S, 0.084 * S],
    [0, 0.084 * S]
  ], lodSeg(18, 12)));
  const bonnetFlange = markNamedPart(makeMesh('valve_bonnet_flange', bonnetFlangeGeo, matBody));
  bonnetFlange.position.set(0, L.bonnetBaseY - 0.02 * S, 0);
  animGroup.add(bonnetFlange);
  bonnetFlangeGeo.dispose();

  const bonnetBoltGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.032 * S], [0, 0.032 * S]
  ], 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const bBolt = makeMesh(`valve_bonnet_bolt_${i + 1}`, bonnetBoltGeo, matSteel);
    bBolt.position.set(Math.cos(ang) * 0.132 * S, L.bonnetBaseY + 0.056 * S, Math.sin(ang) * 0.132 * S);
    animGroup.add(bBolt);
  }
  bonnetBoltGeo.dispose();

  const bonnetNeckH = L.bonnetTopY - (L.bonnetBaseY + 0.055 * S);
  const bonnetNeckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.108 * S, 0],
    [0.095 * S, bonnetNeckH * 0.45],
    [0.082 * S, bonnetNeckH * 0.85],
    [0.092 * S, bonnetNeckH],
    [0, bonnetNeckH]
  ], lodSeg(16, 10)));
  const bonnetNeck = markNamedPart(makeMesh('valve_bonnet_neck', bonnetNeckGeo, matBody));
  bonnetNeck.position.set(0, L.bonnetBaseY + 0.052 * S, 0);
  animGroup.add(bonnetNeck);
  bonnetNeckGeo.dispose();

  const packingNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.078 * S, 0], [0.078 * S, 0.058 * S], [0.068 * S, 0.066 * S], [0, 0.066 * S]
  ], 6));
  const packingNut = markNamedPart(makeMesh('valve_packing_nut', packingNutGeo, matBrass));
  packingNut.position.set(0, L.bonnetTopY - 0.008 * S, 0);
  animGroup.add(packingNut);
  packingNutGeo.dispose();

  const stemH = L.stemTopY - (L.bonnetTopY + 0.03 * S);
  const stemProfile = [[0, 0], [0.034 * S, 0]];
  const threadSteps = 7;
  for (let t = 0; t < threadSteps; t++) {
    const y0 = (t / threadSteps) * (stemH * 0.78);
    const yMid = ((t + 0.5) / threadSteps) * (stemH * 0.78);
    stemProfile.push([0.034 * S, y0], [0.039 * S, yMid]);
  }
  stemProfile.push([0.034 * S, stemH * 0.82], [0.030 * S, stemH], [0, stemH]);
  const stemGeo = makeLatheProfile(stemProfile, lodSeg(14, 10));
  const stemMesh = markNamedPart(makeMesh('valve_threaded_stem', stemGeo, matSteel));
  stemMesh.position.set(0, L.bonnetTopY + 0.03 * S, 0);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  // 4. Rotary Handwheel Assembly (Zeroed Rest Pose + Radial-Y AO)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.wheelY, 0], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, L.rWheelTube, lodSeg(12, 8), lodSeg(28, 18));
  wheelRimGeo.rotateX(Math.PI * 0.5);
  const wheelRim = markNamedPart(makeMesh('valve_handwheel_rim', wheelRimGeo, matWheelRadial));
  rotorPivot.add(wheelRim);
  wheelRimGeo.dispose();

  const wheelHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.044 * S],
    [L.rHub * 0.86, -0.044 * S],
    [L.rHub, -0.018 * S],
    [L.rHub, 0.018 * S],
    [L.rHub * 0.84, 0.040 * S],
    [0, 0.040 * S]
  ], lodSeg(16, 10)));
  const wheelHub = markNamedPart(makeMesh('valve_handwheel_hub', wheelHubGeo, matWheelRadial));
  rotorPivot.add(wheelHub);
  wheelHubGeo.dispose();

  const lockNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.034 * S], [0.044 * S, 0.034 * S], [0.044 * S, 0.066 * S], [0.034 * S, 0.074 * S], [0, 0.074 * S]
  ], 6));
  const lockNut = makeMesh('valve_handwheel_lock_nut', lockNutGeo, matBrassRadial);
  rotorPivot.add(lockNut);
  lockNutGeo.dispose();

  const spokeLen = L.rWheel - L.rHub * 0.65;
  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(spokeLen, 0.028 * S, 0.034 * S, 0.008 * S, 1, 2.6));
  const gripGeo = makeRoundedBox(0.032 * S, 0.052 * S, 0.052 * S, 0.012 * S, 1, 2.6);
  for (let i = 0; i < L.spokeCount; i++) {
    const ang = (i / L.spokeCount) * Math.PI * 2;
    const midR = L.rHub * 0.65 + spokeLen * 0.5;
    const spoke = makeMesh(`valve_wheel_spoke_${i + 1}`, spokeGeo, matWheelRadial);
    spoke.rotation.y = -ang;
    spoke.position.set(Math.cos(ang) * midR, 0, Math.sin(ang) * midR);
    rotorPivot.add(spoke);

    const grip = makeMesh(`valve_wheel_grip_${i + 1}`, gripGeo, matWheelRadial);
    grip.rotation.y = -ang;
    grip.position.set(Math.cos(ang) * (L.rWheel + 0.010 * S), 0, Math.sin(ang) * (L.rWheel + 0.010 * S));
    rotorPivot.add(grip);
  }
  spokeGeo.dispose();
  gripGeo.dispose();

  // 5. Status Indicator Beacon (Left Bonnet Shoulder — Asymmetric Focal Accent)
  const beaconBracketGeo = makeTaperedTube([
    [-0.075 * S, L.bonnetBaseY + 0.12 * S, 0],
    [-0.175 * S, L.bonnetBaseY + 0.12 * S, 0.065 * S],
    [-0.175 * S, L.bonnetBaseY + 0.165 * S, 0.065 * S]
  ], [0.018 * S, 0.016 * S, 0.016 * S], 10, 8);
  animGroup.add(makeMesh('valve_beacon_arm', beaconBracketGeo, matBrass));
  beaconBracketGeo.dispose();

  const beaconCollarGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.024 * S], [0.026 * S, 0.034 * S], [0, 0.034 * S]
  ], 10);
  const beaconCollar = makeMesh('valve_beacon_collar', beaconCollarGeo, matBody);
  beaconCollar.position.set(-0.175 * S, L.bonnetBaseY + 0.155 * S, 0.065 * S);
  animGroup.add(beaconCollar);
  beaconCollarGeo.dispose();

  const beaconBulb = markNamedPart(makeMesh('valve_status_beacon', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false));
  beaconBulb.position.set(-0.175 * S, L.bonnetBaseY + 0.198 * S, 0.065 * S);
  animGroup.add(beaconBulb);

  // 6. Optional Brass Pressure Gauge Manifold (Right Side — Well Below Handwheel Sweep)
  if (L.hasPressureGauge) {
    const gx = 0.255 * S;
    const gy = L.bonnetBaseY + 0.175 * S;
    const gz = 0.085 * S;

    const siphonGeo = makeTaperedTube([
      [0.075 * S, L.bonnetBaseY + 0.115 * S, 0],
      [0.195 * S, L.bonnetBaseY + 0.115 * S, gz * 0.7],
      [gx, L.bonnetBaseY + 0.105 * S, gz],
      [gx, gy - L.rGauge * 0.72, gz]
    ], [0.020 * S, 0.016 * S, 0.016 * S, 0.018 * S], 12, 8);
    animGroup.add(makeMesh('valve_gauge_siphon', siphonGeo, matBrass));
    siphonGeo.dispose();

    const gaugeDrumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.034 * S],
      [L.rGauge * 0.94, -0.034 * S],
      [L.rGauge, -0.022 * S],
      [L.rGauge, 0.028 * S],
      [L.rGauge * 0.88, 0.034 * S],
      [0, 0.034 * S]
    ], lodSeg(18, 12)));
    gaugeDrumGeo.rotateX(Math.PI * 0.5);
    const gaugeDrum = markNamedPart(makeMesh('valve_pressure_gauge', gaugeDrumGeo, matBrass));
    gaugeDrum.position.set(gx, gy, gz);
    animGroup.add(gaugeDrum);
    gaugeDrumGeo.dispose();

    const dialSize = L.rGauge * 1.60;
    mountSurfaceDecal('valve_gauge_dial_face', gaugeDrum, matGaugeDial, [dialSize, dialSize], {
      face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const bezelGeo = new THREE.TorusGeometry(L.rGauge * 0.92, 0.011 * S, 8, lodSeg(20, 14));
    const bezelMesh = makeMesh('valve_gauge_bezel', bezelGeo, matSteel);
    bezelMesh.position.set(gx, gy, gz + 0.036 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0], [L.rGauge * 0.84, 0], [L.rGauge * 0.84, 0.008 * S], [0, 0.012 * S]
    ], lodSeg(16, 10));
    glassGeo.rotateX(Math.PI * 0.5);
    const glassMesh = makeMesh('valve_gauge_glass', glassGeo, matGlass, false);
    glassMesh.position.set(gx, gy, gz + 0.038 * S);
    animGroup.add(glassMesh);
    glassGeo.dispose();
  }

  // 7. Standard Pipe Port Sockets & Analytical Collider
  addSocket('port_a', animGroup, [-L.pipeHalfSpan, L.pipeY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port'], provides: 'pipe_port'
  });
  addSocket('port_b', animGroup, [L.pipeHalfSpan, L.pipeY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port'], provides: 'pipe_port'
  });
  addAutoCollider(animGroup, {
    name: 'col_valve_assembly',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}