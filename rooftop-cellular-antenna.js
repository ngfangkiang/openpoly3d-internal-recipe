// Asset: rooftop_cellular_antenna | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Rooftop 5G cellular mast with ballast sled, multi-sector radomes, RRU boxes, telecom cabinet, microwave dish & concentric anemometer rotor.

export const meta = {
  id: 'rooftop_cellular_antenna',
  name: 'Rooftop Cellular Antenna',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_machinery', 'pipe_ports', 'telecom_beacon', 'customizable_colorway'],
  sceneTags: ['rooftop', 'cellular', 'antenna', '5g', 'telecom', 'mast', 'industrial', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left cabinet conduit gland for rooftop power or fiber cable tray connection',
    port_b: 'Right cabinet conduit gland for daisy-chained telecom conduit runs',
    vfx_beacon: 'Aviation obstruction beacon dome apex for warning pulse VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_white',
      options: ['metro_white', 'industrial_slate', 'cyber_stealth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.6,
      max: 4.0,
      step: 0.2
    },
    sectorCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasMicrowaveDish: {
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
      min: 0.85,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro 5G Tri-Sector Mast',
      values: { colorway: 'metro_white', accentColor: '', mastHeight: 3.2, sectorCount: 3, hasMicrowaveDish: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dual-Sector Relay',
      values: { colorway: 'industrial_slate', accentColor: '', mastHeight: 2.6, sectorCount: 2, hasMicrowaveDish: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'High-Gain Quad-Sector Tower',
      values: { colorway: 'metro_white', accentColor: '', mastHeight: 4.0, sectorCount: 4, hasMicrowaveDish: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Active Stealth Array',
      values: { colorway: 'cyber_stealth', accentColor: '#00E5FF', mastHeight: 3.4, sectorCount: 3, hasMicrowaveDish: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Quad-Sector Macro Array',
      values: { colorway: 'industrial_slate', accentColor: '#FF9E2C', mastHeight: 3.0, sectorCount: 4, hasMicrowaveDish: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'rooftop_hvac_chiller',
    'industrial_cable_tray_bridge',
    'rooftop_solar_inverter_box',
    'satellite_uplink_dish_array'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_white', 'industrial_slate', 'cyber_stealth'], 'metro_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 2.6, 4.0, 3.2);
  const sectorCount = clampInt(options.sectorCount, 2, 4, 3);
  const hasMicrowaveDish = options.hasMicrowaveDish !== undefined ? Boolean(options.hasMicrowaveDish) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, sectorCount, hasMicrowaveDish, nightMode, scale: S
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
    metro_white:      { radome: '#E8EDF2', steel: '#B4C0CC', dark: '#39414C', concrete: '#7D848E', glow: '#FF3B4E', trim: '#D4A24C' },
    industrial_slate: { radome: '#CBD4DE', steel: '#94A1B0', dark: '#2F3640', concrete: '#6A717B', glow: '#FF9E2C', trim: '#C89B42' },
    cyber_stealth:    { radome: '#4E5868', steel: '#7E8C9E', dark: '#242933', concrete: '#4C525C', glow: '#00E5FF', trim: '#5FA8D3' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const mastH = mastHeight * S;
  const padH = 0.042 * S;
  const sledH = 0.088 * S;
  const sledTopY = padH + sledH - 0.008 * S;
  const basePlateH = 0.056 * S;
  const mastBaseY = sledTopY + basePlateH - 0.012 * S;
  const mastTopY = mastBaseY + mastH;
  const frameHalfW = 0.78 * S;
  const frameHalfD = 0.72 * S;
  const rMastBot = 0.112 * S;
  const rMastTop = 0.078 * S;
  const braceTopY = mastBaseY + mastH * 0.36;
  const crownY = mastTopY - 0.64 * S;
  const dishY = mastBaseY + mastH * 0.56;
  const rotorY = mastTopY + 0.24 * S;
  const cabW = 0.44 * S;
  const cabH = 0.56 * S;
  const cabD = 0.32 * S;
  const cabX = -0.50 * S;
  const cabZ = 0.12 * S;
  const cabBaseY = sledTopY + 0.06 * S;
  const panelW = 0.26 * S;
  const panelH = 0.94 * S;
  const panelD = 0.12 * S;
  const panelOrbit = 0.34 * S;
  const rDish = 0.27 * S;
  const rBeacon = 0.056 * S;
  const rRotorArm = 0.18 * S;
  const rCup = 0.042 * S;

  const L = strictLayout({
    S, mastH, padH, sledH, sledTopY, basePlateH, mastBaseY, mastTopY,
    frameHalfW, frameHalfD, rMastBot, rMastTop, braceTopY, crownY, dishY, rotorY,
    cabW, cabH, cabD, cabX, cabZ, cabBaseY,
    panelW, panelH, panelD, panelOrbit, rDish, rBeacon, rRotorArm, rCup
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matRadome = makeMat('mat_antenna_radome', 'primary_surface', {
    color: pal.radome, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_antenna_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRotor = makeMat('mat_antenna_rotor', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matDark = makeMat('mat_antenna_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.80, microKind: 'panel_lines'
  });
  const matConcrete = makeMat('mat_antenna_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02
  });
  const matRubber = makeMat('mat_antenna_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matTrim = makeMat('mat_antenna_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_antenna_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_antenna_radome) matByName.mat_antenna_radome.color.set(p.radome);
    if (matByName.mat_antenna_steel) matByName.mat_antenna_steel.color.set(p.steel);
    if (matByName.mat_antenna_rotor) matByName.mat_antenna_rotor.color.set(p.steel);
    if (matByName.mat_antenna_dark) matByName.mat_antenna_dark.color.set(p.dark);
    if (matByName.mat_antenna_concrete) matByName.mat_antenna_concrete.color.set(p.concrete);
    if (matByName.mat_antenna_trim) matByName.mat_antenna_trim.color.set(p.trim);
    if (matByName.mat_antenna_beacon) {
      matByName.mat_antenna_beacon.color.set(g);
      setDayEmissive(matByName.mat_antenna_beacon, g, 0.28);
      setNightEmissive(matByName.mat_antenna_beacon, g, 1.65);
    }
    if (matByName.mat_cab_telemetry) {
      setDayEmissive(matByName.mat_cab_telemetry, g, 0.16);
      setNightEmissive(matByName.mat_cab_telemetry, g, 1.05);
    }
  });

  // 1. Rooftop Non-Penetrating Ballast Sled & Concrete Counterweights
  const padGeo = makeRoundedBox(0.24 * S, L.padH, 0.24 * S, 0.012 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`roof_rubber_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
      pad.position.set(sx * (L.frameHalfW - 0.10 * S), L.padH * 0.5, sz * (L.frameHalfD - 0.10 * S));
      animGroup.add(pad);
    }
  }
  padGeo.dispose();

  const longBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.sledH, L.frameHalfD * 2.0, 0.014 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const beam = markNamedPart(makeMesh(`sled_rail_${sx > 0 ? 'l' : 'r'}`, longBeamGeo, matSteel));
    beam.position.set(sx * (L.frameHalfW - 0.10 * S), L.padH + L.sledH * 0.5 - 0.008 * S, 0);
    animGroup.add(beam);
  }
  longBeamGeo.dispose();

  const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfW * 2.0 - 0.14 * S, L.sledH - 0.016 * S, 0.10 * S, 0.012 * S, 1, smoothVal));
  for (const [ci, cz] of [[1, -L.frameHalfD + 0.11 * S], [2, 0], [3, L.frameHalfD - 0.11 * S]]) {
    const cBeam = makeMesh(`sled_crossbeam_${ci}`, crossBeamGeo, matSteel);
    cBeam.position.set(0, L.padH + L.sledH * 0.5 - 0.008 * S, cz);
    animGroup.add(cBeam);
  }
  crossBeamGeo.dispose();

  const ballastGeo = makeRoundedBox(0.46 * S, 0.14 * S, 0.34 * S, 0.018 * S, 2, 2.4);
  for (const [bi, bx, bz] of [
    [1, 0.42 * S, 0.36 * S],
    [2, 0.42 * S, -0.36 * S],
    [3, -0.42 * S, -0.36 * S]
  ]) {
    const blk = makeMesh(`ballast_block_${bi}`, ballastGeo, matConcrete);
    blk.position.set(bx, L.sledTopY + 0.062 * S, bz);
    animGroup.add(blk);
  }
  ballastGeo.dispose();

  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, L.basePlateH, 0.44 * S, 0.016 * S, 2, smoothVal));
  const basePlate = markNamedPart(makeMesh('mast_base_plate', basePlateGeo, matDark));
  basePlate.position.set(0, L.sledTopY + L.basePlateH * 0.5 - 0.010 * S, 0);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const boltGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.044 * S, 0.008 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`base_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * 0.16 * S, L.sledTopY + L.basePlateH + 0.004 * S, sz * 0.16 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Main Galvanized Steel Mast, Collars, Tripod Struts & Rear Cable Ladder
  const mastGeo = makeLatheProfile([
    [0, 0],
    [L.rMastBot * 1.28, 0],
    [L.rMastBot * 1.28, 0.09 * S],
    [L.rMastBot, 0.14 * S],
    [L.rMastBot * 0.94, L.mastH * 0.45],
    [L.rMastTop * 1.06, L.mastH * 0.46],
    [L.rMastTop * 1.06, L.mastH * 0.49],
    [L.rMastTop * 0.98, L.mastH * 0.50],
    [L.rMastTop, L.mastH - 0.06 * S],
    [L.rMastTop * 1.25, L.mastH - 0.04 * S],
    [L.rMastTop * 1.25, L.mastH],
    [0, L.mastH]
  ], 16);
  const mastMesh = markNamedPart(makeMesh('mast_main_column', mastGeo, matSteel));
  mastMesh.position.set(0, L.mastBaseY, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.055 * S],
    [L.rMastBot * 1.38, -0.055 * S],
    [L.rMastBot * 1.38, 0.055 * S],
    [0, 0.055 * S]
  ], 14);
  const braceCollar = makeMesh('mast_brace_collar', collarGeo, matDark);
  braceCollar.position.set(0, L.braceTopY, 0);
  animGroup.add(braceCollar);
  collarGeo.dispose();

  const tripodAnchors = [
    [L.frameHalfW - 0.12 * S, L.sledTopY, L.frameHalfD - 0.14 * S],
    [L.frameHalfW - 0.12 * S, L.sledTopY, -L.frameHalfD + 0.14 * S],
    [-L.frameHalfW + 0.12 * S, L.sledTopY, -L.frameHalfD + 0.14 * S]
  ];
  for (let ti = 0; ti < tripodAnchors.length; ti++) {
    const a = tripodAnchors[ti];
    const ang = Math.atan2(a[0], a[2]);
    const topPt = [Math.sin(ang) * L.rMastBot * 1.05, L.braceTopY, Math.cos(ang) * L.rMastBot * 1.05];
    makeStrutBetween(`mast_tripod_strut_${ti + 1}`, a, topPt, 0.028 * S, matSteel, {
      embed: 0.025 * S, radialSeg: 8, parent: animGroup
    });
  }

  // Rear vertical cable ladder (-Z) for rich back_34 detail
  const ladderZ = -L.rMastBot - 0.058 * S;
  const ladderTopY = L.crownY + 0.25 * S;
  const ladderH = ladderTopY - L.mastBaseY;
  const railGeo = makeRoundedBox(0.022 * S, ladderH, 0.024 * S, 0.005 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const lRail = makeMesh(`cable_ladder_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matDark);
    lRail.position.set(sx * 0.068 * S, L.mastBaseY + ladderH * 0.5, ladderZ);
    animGroup.add(lRail);
  }
  railGeo.dispose();

  const rungCount = Math.max(5, Math.floor(ladderH / (0.38 * S)));
  const rungGeo = makeRoundedBox(0.14 * S, 0.018 * S, 0.020 * S, 0.004 * S, 1, 2.5);
  for (let ri = 0; ri < rungCount; ri++) {
    const ry = L.mastBaseY + 0.22 * S + ri * ((ladderH - 0.36 * S) / Math.max(1, rungCount - 1));
    const rung = makeMesh(`cable_ladder_rung_${ri + 1}`, rungGeo, matSteel);
    rung.position.set(0, ry, ladderZ);
    animGroup.add(rung);
  }
  rungGeo.dispose();

  // 3. Weatherproof Telecom Baseband Cabinet (Asymmetric Hero Focal on -X)
  const cabLegGeo = makeRoundedBox(0.055 * S, 0.08 * S, 0.055 * S, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cLeg = makeMesh(`cab_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cabLegGeo, matDark);
      cLeg.position.set(L.cabX + sx * (L.cabW * 0.36), L.sledTopY + 0.03 * S, L.cabZ + sz * (L.cabD * 0.34));
      animGroup.add(cLeg);
    }
  }
  cabLegGeo.dispose();

  const cabBodyGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.042 * S, 0.026 * S, 0.014 * S, { upAxis: '+z' });
  const cabBody = markNamedPart(makeMesh('telecom_junction_cabinet', cabBodyGeo, matRadome));
  cabBody.position.set(L.cabX, L.cabBaseY + L.cabH * 0.5, L.cabZ);
  animGroup.add(cabBody);
  cabBodyGeo.dispose();

  const cabHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.04 * S, 0.048 * S, L.cabD + 0.05 * S, 0.012 * S, 1, smoothVal, 0.94));
  const cabHood = makeMesh('telecom_cabinet_hood', cabHoodGeo, matDark);
  cabHood.position.set(L.cabX, L.cabBaseY + L.cabH + 0.016 * S, L.cabZ + 0.012 * S);
  animGroup.add(cabHood);
  cabHoodGeo.dispose();

  const cabLatchGeo = makeRoundedBox(0.026 * S, 0.088 * S, 0.026 * S, 0.006 * S, 1, 2.6);
  const cabLatch = makeMesh('telecom_cabinet_latch', cabLatchGeo, matTrim);
  cabLatch.position.set(L.cabX + L.cabW * 0.34, L.cabBaseY + L.cabH * 0.50, L.cabZ + L.cabD * 0.5 - 0.006 * S);
  animGroup.add(cabLatch);
  cabLatchGeo.dispose();

  const cabFinGeo = makeRoundedBox(0.032 * S, 0.024 * S, L.cabD * 0.68, 0.005 * S, 1, 2.6);
  for (let fi = 0; fi < 4; fi++) {
    const cFin = makeMesh(`cab_cooling_fin_${fi + 1}`, cabFinGeo, matDark);
    cFin.position.set(L.cabX - L.cabW * 0.5 - 0.010 * S, L.cabBaseY + 0.14 * S + fi * 0.095 * S, L.cabZ);
    animGroup.add(cFin);
  }
  cabFinGeo.dispose();

  const matCabDecal = makeCanvasDecal('mat_cab_telemetry', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // RF Hazard Warning Triangle
    ctx2d.fillStyle = '#F5B82E';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w * 0.74, 152);
    ctx2d.lineTo(w * 0.26, 152);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#181C22';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RF', w * 0.5, 134, w * 0.42);
    // Signal Telemetry Bars
    for (let bi = 0; bi < 4; bi++) {
      ctx2d.fillStyle = bi < 3 ? '#3FB950' : '#00E5FF';
      const bh = 24 + bi * 16;
      ctx2d.fillRect(58 + bi * 36, 260 - bh, 24, bh);
    }
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('5G NODE', w * 0.5, 314, w - 48);
  }, {
    width: 256, height: 352, roughness: 0.34, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.05
  });
  mountSurfaceDecal('telecom_cabinet_decal', cabBody, matCabDecal, [L.cabW * 0.68, L.cabH * 0.70], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.026 * S,
    offsetUV: [-0.02 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Conduit Flange Ports (port_a, port_b)
  const portGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.052 * S, 0.024 * S], [0.038 * S, 0.024 * S], [0.038 * S, 0.085 * S], [0, 0.085 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const pFlange = makeMesh(`cab_conduit_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matSteel);
    pFlange.rotation.z = -sgn * Math.PI * 0.5;
    pFlange.position.set(L.cabX + sgn * (L.cabW * 0.5 - 0.006 * S), L.cabBaseY + 0.11 * S, L.cabZ);
    animGroup.add(pFlange);
  }
  portGeo.dispose();

  // Coax Feeder Cable Trunks from Cabinet to Rear Cable Ladder
  for (let ci = 0; ci < 2; ci++) {
    const zOff = (ci - 0.5) * 0.065 * S;
    const cablePts = [
      [L.cabX + 0.10 * S, L.cabBaseY + L.cabH - 0.01 * S, L.cabZ + zOff],
      [L.cabX + 0.14 * S, L.cabBaseY + L.cabH + 0.16 * S, L.cabZ + zOff],
      [-0.14 * S, L.cabBaseY + L.cabH + 0.22 * S, ladderZ - 0.01 * S],
      [(ci - 0.5) * 0.048 * S, L.braceTopY + 0.10 * S, ladderZ - 0.012 * S],
      [(ci - 0.5) * 0.048 * S, L.crownY - 0.18 * S, ladderZ - 0.012 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.018 * S, 18, 7, { capEnds: true });
    animGroup.add(makeMesh(`coax_feeder_trunk_${ci + 1}`, cableGeo, matRubber));
    cableGeo.dispose();
  }

  // 4. Multi-Sector 5G Antenna Crown, Standoff Rings & RRU Transceivers
  const ringGeo = makeLatheProfile([
    [0, -0.045 * S], [L.rMastTop * 1.48, -0.045 * S], [L.rMastTop * 1.48, 0.045 * S], [0, 0.045 * S]
  ], 14);
  for (const [ri, ry] of [[1, L.crownY - 0.24 * S], [2, L.crownY + 0.26 * S]]) {
    const cRing = makeMesh(`crown_mount_ring_${ri}`, ringGeo, matDark);
    cRing.position.set(0, ry, 0);
    animGroup.add(cRing);
  }
  ringGeo.dispose();

  const panelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW, L.panelH, L.panelD, 0.028 * S, 2, 2.30));
  const ribGeo = makeRoundedBox(0.026 * S, L.panelH * 0.84, 0.018 * S, 0.005 * S, 1, 2.5);
  const rruGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.28 * S, 0.11 * S, 0.014 * S, 1, 2.5));
  const ledGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (let si = 0; si < sectorCount; si++) {
    const az = si * ((Math.PI * 2) / sectorCount);
    const sinA = Math.sin(az);
    const cosA = Math.cos(az);

    // Upper & lower standoff brackets
    for (const [bi, by] of [[1, L.crownY - 0.24 * S], [2, L.crownY + 0.26 * S]]) {
      makeStrutBetween(
        `sector_${si + 1}_arm_${bi}`,
        [sinA * L.rMastTop * 0.85, by, cosA * L.rMastTop * 0.85],
        [sinA * (L.panelOrbit - L.panelD * 0.38), by, cosA * (L.panelOrbit - L.panelD * 0.38)],
        0.022 * S,
        matSteel,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // 5G Sector Radome Panel (slight 4-deg mechanical downtilt)
    const sectorGroup = new THREE.Group();
    sectorGroup.name = `sector_unit_${si + 1}`;
    sectorGroup.position.set(sinA * L.panelOrbit, L.crownY, cosA * L.panelOrbit);
    sectorGroup.rotation.set(0, az, 0);
    animGroup.add(sectorGroup);

    const panel = markNamedPart(makeMesh(`sector_radome_${si + 1}`, panelGeo, matRadome));
    panel.rotation.x = 0.065;
    sectorGroup.add(panel);

    const rib = makeMesh(`sector_rib_${si + 1}`, ribGeo, matSteel);
    rib.position.set(0, 0, L.panelD * 0.5 + 0.002 * S);
    rib.rotation.x = 0.065;
    sectorGroup.add(rib);

    // RRU (Remote Radio Unit) Heatsink Box mounted behind panel
    const rru = makeMesh(`sector_rru_${si + 1}`, rruGeo, matDark);
    rru.position.set(0, -0.04 * S, -0.115 * S);
    sectorGroup.add(rru);

    const rruLed = makeMesh(`sector_rru_led_${si + 1}`, ledGeo, matGlow, false);
    rruLed.position.set(0.055 * S, 0.05 * S, -0.172 * S);
    sectorGroup.add(rruLed);

    // Coax Jumper Cable looping from radome base into RRU
    const jumpGeo = makeTaperedTube([
      [0, -L.panelH * 0.48, -0.01 * S],
      [0.02 * S, -L.panelH * 0.56, -0.05 * S],
      [0.02 * S, -L.panelH * 0.42, -0.12 * S],
      [0, -0.17 * S, -0.12 * S]
    ], 0.012 * S, 10, 6, { capEnds: true });
    sectorGroup.add(makeMesh(`sector_jumper_${si + 1}`, jumpGeo, matRubber));
    jumpGeo.dispose();
  }
  panelGeo.dispose(); ribGeo.dispose(); rruGeo.dispose(); ledGeo.dispose();

  // 5. Optional Side-Mounted Microwave Backhaul Drum Dish (Articulated Yaw Pivot)
  if (hasMicrowaveDish) {
    const boomLen = 0.34 * S;
    makeStrutBetween(
      'dish_standoff_boom',
      [L.rMastTop * 0.75, L.dishY, 0],
      [boomLen, L.dishY, 0],
      0.026 * S,
      matSteel,
      { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'dish_brace_strut',
      [L.rMastTop * 0.80, L.dishY - 0.24 * S, 0],
      [boomLen - 0.04 * S, L.dishY, 0],
      0.018 * S,
      matSteel,
      { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
    );

    const dishPivot = markNamedPart(mountPivotAtLocal('dish_yaw_pivot', animGroup, [boomLen, L.dishY, 0], {
      role: 'antenna_azimuth',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y'],
      limitsDeg: { y: [-55, 55] }
    }));
    const dishOffset = makeOffsetGroup(dishPivot, 'dish_aim_offset', { rot: [0, 0.38, 0] });

    const dishDrumGeo = makeLatheProfile([
      [0, -0.10 * S],
      [L.rDish * 0.44, -0.10 * S],
      [L.rDish * 0.56, -0.05 * S],
      [L.rDish, 0.02 * S],
      [L.rDish, 0.12 * S],
      [L.rDish * 0.94, 0.125 * S],
      [0, 0.125 * S]
    ], 18);
    dishDrumGeo.rotateX(Math.PI * 0.5);
    const dishDrum = markNamedPart(makeMesh('microwave_drum_housing', dishDrumGeo, matDark));
    dishDrum.position.set(0, 0, 0.06 * S);
    dishOffset.add(dishDrum);
    dishDrumGeo.dispose();

    const radomeCapGeo = makeLatheProfile([
      [0, 0],
      [L.rDish * 0.94, 0],
      [L.rDish * 0.94, 0.022 * S],
      [L.rDish * 0.65, 0.042 * S],
      [0, 0.048 * S]
    ], 18);
    radomeCapGeo.rotateX(Math.PI * 0.5);
    const radomeCap = makeMesh('microwave_radome_cover', radomeCapGeo, matRadome);
    radomeCap.position.set(0, 0, 0.18 * S);
    dishOffset.add(radomeCap);
    radomeCapGeo.dispose();

    const matDishDecal = makeCanvasDecal('mat_dish_emblem', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E8EDF2';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#39414C';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.25, 0, Math.PI * 2); ctx2d.stroke();
      ctx2d.fillStyle = '#39414C';
      ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.06 });
    mountSurfaceDecal('microwave_radome_emblem', radomeCap, matDishDecal, [L.rDish * 1.45, L.rDish * 1.45], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: dishOffset
    });
  }

  // 6. Aviation Obstruction Warning Beacon (Offset Below Rotor Sweep Plane)
  const beaconX = 0.18 * S;
  const beaconY = L.mastTopY - 0.10 * S;
  const beaconZ = 0.14 * S;
  makeStrutBetween(
    'beacon_mount_arm',
    [0, beaconY - 0.04 * S, 0],
    [beaconX, beaconY, beaconZ],
    0.018 * S,
    matSteel,
    { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
  );

  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.22, 0], [L.rBeacon * 1.22, 0.045 * S], [L.rBeacon * 0.96, 0.065 * S], [0, 0.065 * S]
  ], 12);
  const beaconBase = makeMesh('aviation_beacon_base', beaconBaseGeo, matDark);
  beaconBase.position.set(beaconX, beaconY - 0.01 * S, beaconZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon, 0],
    [L.rBeacon * 1.04, 0.035 * S],
    [L.rBeacon * 0.92, 0.078 * S],
    [L.rBeacon * 0.55, 0.105 * S],
    [0, 0.114 * S]
  ], 14);
  const beaconDome = markNamedPart(makeMesh('aviation_beacon_dome', beaconDomeGeo, matGlow, false));
  beaconDome.position.set(beaconX, beaconY + 0.050 * S, beaconZ);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const guardRingGeo = new THREE.TorusGeometry(L.rBeacon * 1.16, 0.008 * S, 6, 14);
  guardRingGeo.rotateX(Math.PI * 0.5);
  const guardRing = makeMesh('aviation_beacon_guard', guardRingGeo, matTrim);
  guardRing.position.set(beaconX, beaconY + 0.088 * S, beaconZ);
  animGroup.add(guardRing);
  guardRingGeo.dispose();

  // 7. Concentric Crown Wind-Speed Anemometer Rotor (rotary_mechanism primary pivot)
  const spindleGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.034 * S, 0.06 * S], [0.024 * S, 0.25 * S], [0, 0.25 * S]
  ], 12);
  const spindle = makeMesh('anemometer_spindle', spindleGeo, matDark);
  spindle.position.set(0, L.mastTopY - 0.015 * S, 0);
  animGroup.add(spindle);
  spindleGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 26, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rotorHubGeo = makeLatheProfile([
    [0, -0.036 * S], [0.048 * S, -0.036 * S], [0.052 * S, 0], [0.042 * S, 0.042 * S], [0, 0.052 * S]
  ], 12);
  rotorPivot.add(markNamedPart(makeMesh('anemometer_rotor_hub', rotorHubGeo, matRotor)));
  rotorHubGeo.dispose();

  const armGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.010 * S, L.rRotorArm], [0, L.rRotorArm]
  ], 8);
  armGeo.rotateZ(-Math.PI * 0.5);
  const cupGeo = makeLatheProfile([
    [0, -L.rCup * 0.55], [L.rCup * 0.65, -L.rCup * 0.45], [L.rCup, 0], [L.rCup * 0.92, L.rCup * 0.24], [0, L.rCup * 0.16]
  ], 12);
  cupGeo.rotateX(Math.PI * 0.5);

  for (let ai = 0; ai < 3; ai++) {
    const aRad = ai * ((Math.PI * 2) / 3);
    const armHolder = new THREE.Group();
    armHolder.rotation.y = aRad;
    rotorPivot.add(armHolder);

    const rArm = makeMesh(`anemometer_arm_${ai + 1}`, armGeo, matRotor);
    armHolder.add(rArm);

    const cup = makeMesh(`anemometer_cup_${ai + 1}`, cupGeo, matRotor);
    cup.position.set(L.rRotorArm, 0, 0);
    armHolder.add(cup);
  }
  armGeo.dispose();
  cupGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [L.cabX - L.cabW * 0.5 - 0.08 * S, L.cabBaseY + 0.11 * S, L.cabZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.cabX + L.cabW * 0.5 + 0.08 * S, L.cabBaseY + 0.11 * S, L.cabZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_beacon', animGroup, [beaconX, beaconY + 0.165 * S, beaconZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([basePlate, cabBody], {
    name: 'col_antenna_sled_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([mastMesh], {
    name: 'col_antenna_mast_array',
    type: 'capsule',
    axis: 'y',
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