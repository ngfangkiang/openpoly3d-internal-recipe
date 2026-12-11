// Asset: oxygen_refill_station | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Interactive sci-fi/medical O2 refill kiosk with hinged polycarbonate bay door, side pressure lever, recessed telemetry screen, circular gauge, coiled hose, and optional twin rear reserve tanks.
export const meta = {
  id: 'oxygen_refill_station',
  name: 'Oxygen Refill Station',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'interactive_refill', 'openable_container', 'customizable_colorway'],
  sceneTags: ['scifi', 'oxygen', 'refill', 'station', 'kiosk', 'medical', 'diving', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed refill bay for docking portable O2 canisters or energy cells',
    slot_1: 'Side holster cradle for handheld refill nozzle or utility tool',
    top_stack: 'Top service deck for stacking small beacons, kits, or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'medical_white',
      options: ['medical_white', 'orbital_teal', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stationHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.62,
      min: 1.30,
      max: 1.95,
      step: 0.05
    },
    hasReserveTanks: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Medical O2 Kiosk',
      values: { colorway: 'medical_white', accentColor: '', stationHeight: 1.62, hasReserveTanks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wall-Line Unit',
      values: { colorway: 'orbital_teal', accentColor: '', stationHeight: 1.30, hasReserveTanks: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Industrial Refill Rig',
      values: { colorway: 'hazard_amber', accentColor: '', stationHeight: 1.95, hasReserveTanks: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Active Night Refill Bay',
      values: { colorway: 'orbital_teal', accentColor: '#00E5FF', stationHeight: 1.65, hasReserveTanks: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Hazard Dispenser',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', stationHeight: 1.50, hasReserveTanks: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'portable_oxygen_canister',
    'airlock_control_panel',
    'hazmat_supply_crate',
    'emergency_wall_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['medical_white', 'orbital_teal', 'hazard_amber'], 'medical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stationHeight = clamp(options.stationHeight, 1.30, 1.95, 1.62);
  const hasReserveTanks = options.hasReserveTanks !== undefined ? Boolean(options.hasReserveTanks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, stationHeight, hasReserveTanks, openAmount, nightMode, scale: scaleVal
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
    medical_white: { body: '#E8EEF4', trim: '#39434F', steel: '#B4C0CC', brass: '#D4A24C', tank: '#2F8F9D', lever: '#D64545', glow: '#00E5FF', screenBg: '#0E2433' },
    orbital_teal:  { body: '#2C5E6E', trim: '#28313B', steel: '#A8B7C4', brass: '#CFA052', tank: '#DCE6EE', lever: '#F29F3D', glow: '#38F2FF', screenBg: '#0B1F29' },
    hazard_amber:  { body: '#D99126', trim: '#333840', steel: '#9AA5B1', brass: '#C7933E', tank: '#4A5563', lever: '#C93B4B', glow: '#FFB833', screenBg: '#24190C' }
  };
  const pal = PALETTES[colorway] || PALETTES.medical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = stationHeight * S;
  const footH = 0.032 * S;
  const plinthH = 0.11 * S;
  const plinthW = 0.78 * S;
  const plinthD = 0.62 * S;
  const bodyW = 0.68 * S;
  const bodyD = 0.44 * S;
  const hoodH = 0.24 * S;
  const beaconH = 0.11 * S;
  const bodyH = Math.max(0.78 * S, totalH - footH - plinthH - hoodH - beaconH);
  const bodyBaseY = footH + plinthH;
  const bodyCenterY = bodyBaseY + bodyH * 0.5;
  const bodyTopY = bodyBaseY + bodyH;
  const bodyFrontZ = bodyD * 0.5;
  const bodyRearZ = -bodyD * 0.5;

  const bayW = bodyW * 0.66;
  const bayH = bodyH * 0.48;
  const bayD = 0.15 * S;
  const bayCenterY = bodyBaseY + bodyH * 0.60;
  const bayFrontZ = bodyFrontZ + 0.055 * S;
  const bayCenterZ = bayFrontZ - bayD * 0.5;
  const doorHingeX = -bayW * 0.5 + 0.016 * S;
  const doorHingeZ = bayFrontZ + 0.006 * S;

  const rTank = 0.105 * S;
  const tankH = bodyH * 0.82;
  const tankOffsetX = bodyW * 0.24;
  const tankZ = bodyRearZ - rTank - 0.048 * S;
  const rGauge = 0.058 * S;
  const rBeacon = 0.068 * S;
  const rPipe = 0.014 * S;
  const rHose = 0.015 * S;

  const L = strictLayout({
    S, totalH, footH, plinthH, plinthW, plinthD,
    bodyW, bodyH, bodyD, hoodH, beaconH,
    bodyBaseY, bodyCenterY, bodyTopY, bodyFrontZ, bodyRearZ,
    bayW, bayH, bayD, bayCenterY, bayFrontZ, bayCenterZ,
    doorHingeX, doorHingeZ,
    rTank, tankH, tankOffsetX, tankZ, rGauge, rBeacon, rPipe, rHose,
    hasReserveTanks
  });

  const matBody = makeMat('mat_station_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_station_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_station_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_station_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matTank = makeMat('mat_station_tank', 'primary_surface', {
    color: pal.tank, roughness: 0.36, metalness: 0.22
  });
  const matLever = makeMat('mat_station_lever', 'cloth_accent', {
    color: pal.lever, roughness: 0.48, metalness: 0.06
  });
  const matGlass = makeMat('mat_station_glass', 'glass_clear', {
    color: '#AEE8F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_station_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_o2_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('O2 REFILL', 30, 82, 290);
    ctx2d.fillStyle = '#E8F7FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('98.6% PURE', 30, 140, 270);
    ctx2d.fillStyle = '#53D769';
    ctx2d.fillRect(30, 168, 250, 28);
    ctx2d.strokeStyle = '#9ADCF0';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(30, 168, 320, 28);
    ctx2d.fillStyle = '#B8E9F8';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('210 BAR  READY', 30, 226, 330);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(432, 128, 48, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('O2', 432, 142, 74);
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.05,
    transparent: false,
    dayEmissive: '#4CE0FF', dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_o2_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#F7F9FC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B3440';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 8 ? '#D64545' : '#2B3440';
      ctx2d.lineWidth = i % 2 === 0 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (r * 0.72), cy + Math.sin(a) * (r * 0.72));
      ctx2d.lineTo(cx + Math.cos(a) * (r * 0.90), cy + Math.sin(a) * (r * 0.90));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B3440';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + r * 0.56, r * 0.9);
    ctx2d.strokeStyle = '#D64545';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.58, cy - r * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B3440';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.22, metalness: 0.05, clipCircle: true });

  const matBadgeDecal = makeCanvasDecal('mat_o2_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252C35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 18, h);
      ctx2d.lineTo(x + 18 + 24, h - 24);
      ctx2d.lineTo(x + 24, h - 24);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('O2 PRESSURIZED', w * 0.5, 56, w - 28);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('NO OPEN FLAME  •  210 BAR', w * 0.5, 86, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.medical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_station_body) matByName.mat_station_body.color.set(p.body);
    if (matByName.mat_station_trim) matByName.mat_station_trim.color.set(p.trim);
    if (matByName.mat_station_steel) matByName.mat_station_steel.color.set(p.steel);
    if (matByName.mat_station_brass) matByName.mat_station_brass.color.set(p.brass);
    if (matByName.mat_station_tank) matByName.mat_station_tank.color.set(p.tank);
    if (matByName.mat_station_lever) matByName.mat_station_lever.color.set(p.lever);
    if (matByName.mat_station_glow) {
      matByName.mat_station_glow.color.set(gHex);
      setDayEmissive(matByName.mat_station_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_station_glow, gHex, 1.55);
    }
    if (matByName.mat_o2_screen_decal) {
      setDayEmissive(matByName.mat_o2_screen_decal, '#4CE0FF', 0.22);
      setNightEmissive(matByName.mat_o2_screen_decal, gHex, 0.95);
    }
  });

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.footH, 0.12 * S, 0.010 * S, 2, 2.4));
  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.014 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`station_foot_${tag}`, footGeo, matTrim);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.075 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.075 * S));
      animGroup.add(foot);
      const bolt = makeMesh(`plinth_bolt_${tag}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.055 * S), L.footH + L.plinthH + 0.005 * S, sz * (L.plinthD * 0.5 - 0.055 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, 2.4, 0.94));
  const plinthMesh = markNamedPart(makeMesh('station_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.028 * S, 2, 2.35, 0.96));
  const bodyMesh = markNamedPart(makeMesh('station_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.bodyH * 0.86, 0.068 * S, 0.012 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`station_corner_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matTrim);
    bumper.position.set(sx * (L.bodyW * 0.5 - 0.010 * S), L.bodyCenterY, L.bodyFrontZ - 0.020 * S);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.036 * S, L.bayD * 0.62, 0.012 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('refill_bay_housing', bayGeo, matTrim));
  bayMesh.position.set(0, L.bayCenterY, L.bayCenterZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const bayFloorY = L.bayCenterY - L.bayH * 0.5 + 0.036 * S;
  const bayInnerZ = L.bayFrontZ - L.bayD * 0.34;
  const padGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.092 * S, 0.012 * S], [0.080 * S, 0.020 * S], [0, 0.020 * S]], lodSeg(18, 12));
  const padMesh = markNamedPart(makeMesh('bay_canister_pad', padGeo, matSteel));
  padMesh.position.set(0, bayFloorY - 0.004 * S, bayInnerZ);
  animGroup.add(padMesh);
  padGeo.dispose();

  const couplerGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.036 * S, 0.028 * S], [0.024 * S, 0.042 * S],
    [0.026 * S, 0.072 * S], [0.046 * S, 0.082 * S], [0, 0.082 * S]
  ], lodSeg(16, 10));
  const couplerMesh = markNamedPart(makeMesh('bay_fill_coupler', couplerGeo, matBrass));
  couplerMesh.position.set(0, L.bayCenterY + L.bayH * 0.5 - 0.036 * S - 0.076 * S, bayInnerZ);
  animGroup.add(couplerMesh);
  couplerGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bayCenterY + 0.015 * S, L.bayFrontZ - L.bayD * 0.58], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const coreBarGeo = makeRoundedBox(L.bayW * 0.44, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.2);
  const coreBar = markNamedPart(makeMesh('o2_purity_core_bar', coreBarGeo, matGlow, false));
  coreBar.position.set(0, L.bayH * 0.28, 0);
  corePivot.add(coreBar);
  coreBarGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.bayCenterY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.55, 0] });

  const doorW = L.bayW - 0.032 * S;
  const doorH = L.bayH - 0.032 * S;
  const doorFrameGeo = makeRecessedPanel(doorW, doorH, 0.022 * S, 0.030 * S, 0.018 * S, 0.006 * S, { upAxis: '+z', omitBack: true });
  const doorFrame = markNamedPart(makeMesh('bay_door_frame', doorFrameGeo, matSteel));
  doorFrame.position.set(doorW * 0.5, 0, 0.011 * S);
  doorOffset.add(doorFrame);
  doorFrameGeo.dispose();

  const doorGlassGeo = makeRoundedBox(doorW - 0.056 * S, doorH - 0.056 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const doorGlass = makeMesh('bay_door_glass', doorGlassGeo, matGlass, false);
  doorGlass.position.set(doorW * 0.5, 0, 0.011 * S);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const doorHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.095 * S, 0.026 * S, 0.006 * S, 2, 2.4));
  const doorHandle = makeMesh('bay_door_handle', doorHandleGeo, matLever);
  doorHandle.position.set(doorW - 0.018 * S, 0, 0.026 * S);
  doorOffset.add(doorHandle);
  doorHandleGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.044 * S, 8);
  for (const hy of [-doorH * 0.30, doorH * 0.30]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${hy > 0 ? 'top' : 'bot'}`, hingeKnuckleGeo, matSteel);
    knuckle.position.set(L.doorHingeX, L.bayCenterY + hy, L.doorHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  mountSurfaceDecal('station_lower_badge', bodyMesh, matBadgeDecal, [L.bodyW * 0.56, 0.14 * S], {
    face: '+z',
    offsetUV: [0, -L.bodyH * 0.30],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const hoodPts = [
    [-L.bodyD * 0.48, 0],
    [L.bodyD * 0.48, 0],
    [L.bodyD * 0.38, L.hoodH],
    [-L.bodyD * 0.42, L.hoodH]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.bodyW * 0.94, 0.018 * S, {
    axis: 'x', cornerRadius: 0.020 * S, bevelSegments: 2
  }));
  const hoodMesh = markNamedPart(makeMesh('station_instrument_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.bodyTopY - 0.012 * S, 0);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const screenBezelW = L.bodyW * 0.52;
  const screenBezelH = L.hoodH * 0.68;
  const screenBezelGeo = makeRecessedPanel(screenBezelW, screenBezelH, 0.032 * S, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('telemetry_screen_bezel', screenBezelGeo, matTrim));
  screenBezel.position.set(-L.bodyW * 0.12, L.bodyTopY + L.hoodH * 0.46, L.bodyFrontZ - 0.022 * S);
  screenBezel.rotation.x = -0.18;
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  mountSurfaceDecal('telemetry_screen_face', screenBezel, matScreenDecal, [screenBezelW - 0.042 * S, screenBezelH - 0.042 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.003 * S,
    parent: screenBezel
  });

  const screenGlassGeo = makeRoundedBox(screenBezelW - 0.036 * S, screenBezelH - 0.036 * S, 0.005 * S, 0.002 * S, 1, 2.0);
  const screenGlass = makeMesh('telemetry_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, 0, 0.012 * S);
  screenBezel.add(screenGlass);
  screenGlassGeo.dispose();

  const gaugeGroup = makeGroup('pressure_gauge_assembly');
  gaugeGroup.position.set(L.bodyW * 0.25, L.bodyTopY + L.hoodH * 0.46, L.bodyFrontZ - 0.010 * S);
  gaugeGroup.rotation.x = -0.18;
  animGroup.add(gaugeGroup);

  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 1.06, 0], [L.rGauge * 1.12, 0.014 * S], [L.rGauge * 1.04, 0.032 * S],
    [L.rGauge * 0.90, 0.034 * S], [L.rGauge * 0.90, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(20, 14));
  const gaugeMesh = markNamedPart(makeMesh('pressure_gauge_bezel', gaugeBezelGeo, matBrass));
  gaugeMesh.rotation.x = Math.PI * 0.5;
  gaugeGroup.add(gaugeMesh);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('pressure_gauge_dial', gaugeMesh, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: gaugeMesh
  });

  const deckTopY = L.bodyTopY + L.hoodH - 0.012 * S;
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.12, 0.026 * S], [L.rBeacon * 0.92, 0.036 * S], [0, 0.036 * S]
  ], lodSeg(18, 12));
  const beaconBase = markNamedPart(makeMesh('status_beacon_base', beaconBaseGeo, matTrim));
  beaconBase.position.set(0, deckTopY - 0.006 * S, -0.02 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.52, 0], [L.rBeacon * 0.54, 0.044 * S], [L.rBeacon * 0.34, 0.064 * S], [0, 0.068 * S]
  ], lodSeg(14, 10));
  const beaconCore = makeMesh('status_beacon_emitter', beaconCoreGeo, matGlow, false);
  beaconCore.position.set(0, deckTopY + 0.026 * S, -0.02 * S);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.88, 0], [L.rBeacon * 0.90, 0.048 * S], [L.rBeacon * 0.66, 0.078 * S], [0, 0.088 * S]
  ], lodSeg(18, 12));
  const beaconDome = markNamedPart(makeMesh('status_beacon_dome', beaconDomeGeo, matGlass, false));
  beaconDome.position.set(0, deckTopY + 0.026 * S, -0.02 * S);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  for (const sx of [-1, 1]) {
    const railPts = [
      [sx * L.bodyW * 0.36, deckTopY - 0.010 * S, -L.bodyD * 0.30],
      [sx * L.bodyW * 0.36, deckTopY + 0.062 * S, -L.bodyD * 0.24],
      [sx * L.bodyW * 0.36, deckTopY + 0.062 * S, L.bodyD * 0.22],
      [sx * L.bodyW * 0.36, deckTopY - 0.010 * S, L.bodyD * 0.28]
    ];
    const railGeo = makeTaperedTube(railPts, 0.013 * S, lodSeg(16, 10), 8, { capEnds: true });
    const railMesh = makeMesh(`top_guard_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matSteel);
    animGroup.add(railMesh);
    railGeo.dispose();
  }

  const leverHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.16 * S, 0.11 * S, 0.012 * S, 2, 2.4));
  const leverHousing = markNamedPart(makeMesh('valve_lever_housing', leverHousingGeo, matTrim));
  leverHousing.position.set(L.bodyW * 0.5 + 0.016 * S, L.bayCenterY + 0.02 * S, 0.02 * S);
  animGroup.add(leverHousing);
  leverHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bodyW * 0.5 + 0.044 * S, L.bayCenterY + 0.02 * S, 0.02 * S], {
    role: 'lever_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 72] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [openAmount * 1.15, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.032 * S, 10);
  const leverHub = makeMesh('valve_lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArm = makeStrutBetween('valve_lever_arm', [0.008 * S, 0, 0], [0.024 * S, 0.20 * S, 0], 0.011 * S, matSteel, { parent: leverOffset });
  leverArm.castShadow = true;

  const leverGripGeo = makeLatheProfile([
    [0, -0.042 * S], [0.022 * S, -0.040 * S], [0.026 * S, 0], [0.022 * S, 0.040 * S], [0, 0.042 * S]
  ], lodSeg(14, 10));
  const leverGrip = markNamedPart(makeMesh('valve_lever_grip', leverGripGeo, matLever));
  leverGrip.rotation.z = Math.PI * 0.5;
  leverGrip.position.set(0.038 * S, 0.205 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.14 * S, 0.11 * S, 0.012 * S, 2, 2.4));
  const holsterMesh = markNamedPart(makeMesh('nozzle_holster_bracket', holsterGeo, matTrim));
  holsterMesh.position.set(-L.bodyW * 0.5 - 0.024 * S, L.bayCenterY + 0.05 * S, 0.03 * S);
  animGroup.add(holsterMesh);
  holsterGeo.dispose();

  const nozzleBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.13 * S, 0.052 * S, 0.010 * S, 2, 2.3));
  const nozzleBody = markNamedPart(makeMesh('refill_nozzle_handle', nozzleBodyGeo, matLever));
  nozzleBody.position.set(-L.bodyW * 0.5 - 0.046 * S, L.bayCenterY + 0.07 * S, 0.03 * S);
  nozzleBody.rotation.z = 0.16;
  animGroup.add(nozzleBody);
  nozzleBodyGeo.dispose();

  const nozzleTipGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.014 * S, 0.055 * S], [0.010 * S, 0.072 * S], [0, 0.072 * S]
  ], lodSeg(12, 8));
  const nozzleTip = makeMesh('refill_nozzle_tip', nozzleTipGeo, matBrass);
  nozzleTip.position.set(-L.bodyW * 0.5 - 0.056 * S, L.bayCenterY + 0.13 * S, 0.03 * S);
  nozzleTip.rotation.z = 0.16;
  animGroup.add(nozzleTip);
  nozzleTipGeo.dispose();

  const hosePts = [
    [-L.bodyW * 0.5 + 0.015 * S, L.bodyBaseY + 0.22 * S, -0.02 * S],
    [-L.bodyW * 0.5 - 0.095 * S, L.bodyBaseY + 0.16 * S, 0.02 * S],
    [-L.bodyW * 0.5 - 0.125 * S, L.bodyBaseY + 0.34 * S, 0.06 * S],
    [-L.bodyW * 0.5 - 0.078 * S, L.bayCenterY - 0.06 * S, 0.04 * S],
    [-L.bodyW * 0.5 - 0.042 * S, L.bayCenterY + 0.02 * S, 0.03 * S]
  ];
  const hoseGeo = makeTaperedTube(hosePts, L.rHose, lodSeg(24, 14), lodSeg(10, 8), { capEnds: true });
  const hoseMesh = markNamedPart(makeMesh('o2_refill_hose', hoseGeo, matTrim));
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  const rearVentGeo = makeRecessedPanel(L.bodyW * 0.64, L.bodyH * 0.32, 0.042 * S, 0.028 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' });
  const rearVent = makeMesh('rear_cooling_vent', rearVentGeo, matTrim);
  rearVent.position.set(0, L.bodyBaseY + L.bodyH * 0.26, L.bodyRearZ - 0.008 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.50, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`rear_vent_louver_${i + 1}`, louverGeo, matSteel);
    louver.position.set(0, L.bodyBaseY + L.bodyH * 0.16 + i * 0.052 * S, L.bodyRearZ - 0.018 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  let tankGroup = null;
  if (L.hasReserveTanks) {
    tankGroup = makeGroup('reserve_tanks_assembly');
    animGroup.add(tankGroup);

    const tankProfile = [
      [0, 0],
      [L.rTank * 0.86, 0],
      [L.rTank, 0.024 * S],
      [L.rTank, L.tankH * 0.78],
      [L.rTank * 0.84, L.tankH * 0.90],
      [L.rTank * 0.42, L.tankH * 0.97],
      [L.rTank * 0.28, L.tankH],
      [0, L.tankH]
    ];
    const tankGeo = makeLatheProfile(tankProfile, lodSeg(20, 14));
    const valveGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.028 * S, 0.036 * S], [0.018 * S, 0.054 * S],
      [0.038 * S, 0.062 * S], [0.038 * S, 0.074 * S], [0, 0.074 * S]
    ], lodSeg(14, 10));
    const strapGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.010 * S, 8, lodSeg(20, 14));
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTank * 2.15, 0.038 * S, 0.075 * S, 0.008 * S, 2, 2.4));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const tx = sx * L.tankOffsetX;
      const tankBaseY = L.bodyBaseY + 0.045 * S;

      const tankMesh = markNamedPart(makeMesh(`reserve_o2_tank_${sideTag}`, tankGeo, matTank));
      tankMesh.position.set(tx, tankBaseY, L.tankZ);
      tankGroup.add(tankMesh);

      const valveMesh = makeMesh(`reserve_tank_valve_${sideTag}`, valveGeo, matBrass);
      valveMesh.position.set(tx, tankBaseY + L.tankH - 0.008 * S, L.tankZ);
      tankGroup.add(valveMesh);

      for (const [bIdx, frac] of [[1, 0.24], [2, 0.64]]) {
        const sy = tankBaseY + L.tankH * frac;
        const strap = makeMesh(`tank_strap_${sideTag}_${bIdx}`, strapGeo, matSteel);
        strap.rotation.x = Math.PI * 0.5;
        strap.position.set(tx, sy, L.tankZ);
        tankGroup.add(strap);

        const cradle = makeMesh(`tank_cradle_${sideTag}_${bIdx}`, cradleGeo, matTrim);
        cradle.position.set(tx, sy, L.bodyRearZ - 0.028 * S);
        tankGroup.add(cradle);
      }

      const pipePts = [
        [tx, tankBaseY + L.tankH + 0.032 * S, L.tankZ],
        [tx, tankBaseY + L.tankH + 0.062 * S, L.tankZ + 0.055 * S],
        [tx * 0.55, tankBaseY + L.tankH + 0.032 * S, L.bodyRearZ + 0.020 * S]
      ];
      const pipeGeo = makeTaperedTube(pipePts, L.rPipe, lodSeg(14, 10), 8, { capEnds: true });
      const pipeMesh = makeMesh(`tank_manifold_pipe_${sideTag}`, pipeGeo, matBrass);
      tankGroup.add(pipeMesh);
      pipeGeo.dispose();
    }

    tankGeo.dispose();
    valveGeo.dispose();
    strapGeo.dispose();
    cradleGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, bayFloorY + 0.020 * S, bayInnerZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.5 - 0.052 * S, L.bayCenterY + 0.07 * S, 0.03 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, deckTopY + 0.002 * S, L.bodyD * 0.14], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, bodyMesh, bayMesh, hoodMesh], {
    name: 'col_station_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (tankGroup) {
    addAutoCollider(tankGroup, {
      name: 'col_reserve_tanks',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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