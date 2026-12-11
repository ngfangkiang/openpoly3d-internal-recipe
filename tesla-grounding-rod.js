// Asset: tesla_grounding_rod | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Interactive high-voltage Tesla grounding rod with ribbed ceramic insulators, knife-switch breaker, and optional Leyden capacitors.

export const meta = {
  id: 'tesla_grounding_rod',
  name: 'Tesla Grounding Rod',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'interactive_switch', 'electrical_grounding', 'customizable_colorway'],
  sceneTags: ['tesla', 'grounding', 'rod', 'coil', 'electrical', 'retro_tech', 'lab', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown lightning finial terminal for stacking electrical discharge VFX or relay nodes',
    interior_socket: 'Front breaker bay anchor for status indicators or grounding probe pickups',
    slot_1: 'Side earthing lug conduit port for daisy-chaining high-voltage cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'copper_lab',
      options: ['copper_lab', 'hazard_industrial', 'cobalt_wardenclyffe']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rodHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.45,
      min: 1.85,
      max: 3.10,
      step: 0.05
    },
    insulatorTiers: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    hasArcCapacitors: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    leverEngaged: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Copper Lab Grounding Rod',
      values: { colorway: 'copper_lab', accentColor: '', rodHeight: 2.45, insulatorTiers: 3, hasArcCapacitors: true, leverEngaged: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Field Earthing Stake',
      values: { colorway: 'hazard_industrial', accentColor: '', rodHeight: 1.85, insulatorTiers: 2, hasArcCapacitors: false, leverEngaged: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wardenclyffe Heavy Tower',
      values: { colorway: 'cobalt_wardenclyffe', accentColor: '', rodHeight: 3.10, insulatorTiers: 5, hasArcCapacitors: true, leverEngaged: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Live Surge Discharge',
      values: { colorway: 'cobalt_wardenclyffe', accentColor: '#00E5FF', rodHeight: 2.60, insulatorTiers: 4, hasArcCapacitors: true, leverEngaged: 1.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Bare Industrial Mast',
      values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', rodHeight: 2.80, insulatorTiers: 4, hasArcCapacitors: false, leverEngaged: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_voltage_regulator',
    'high_voltage_capacitor_bank',
    'brass_knife_switch_box',
    'retro_oscilloscope_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeLightningBoltGeo, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['copper_lab', 'hazard_industrial', 'cobalt_wardenclyffe'], 'copper_lab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rodHeight = clamp(options.rodHeight, 1.85, 3.10, 2.45);
  const insulatorTiers = clampInt(options.insulatorTiers, 2, 5, 3);
  const hasArcCapacitors = options.hasArcCapacitors !== undefined ? Boolean(options.hasArcCapacitors) : true;
  const leverEngaged = clamp(options.leverEngaged, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rodHeight, insulatorTiers, hasArcCapacitors, leverEngaged, nightMode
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
    copper_lab:          { stone: '#6F757E', iron: '#3A414A', ceramic: '#E8DFCF', copper: '#D48A4C', steel: '#B8C4D0', rubber: '#8A2E2B', glass: '#9ADBF5', plasma: '#00E5FF' },
    hazard_industrial:   { stone: '#686D73', iron: '#454A52', ceramic: '#D9C79E', copper: '#D4A24C', steel: '#A8B2BD', rubber: '#C93B4B', glass: '#A7D8DE', plasma: '#FF9E2C' },
    cobalt_wardenclyffe: { stone: '#5B6270', iron: '#2A3548', ceramic: '#DCE8F2', copper: '#C99552', steel: '#C2CEDB', rubber: '#333A46', glass: '#8FD3F4', plasma: '#38F2FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.copper_lab;
  const plasmaHex = resolveHex(accentColor, pal.plasma);

  const S = rodHeight / 2.45;
  const plinthH = 0.14 * S;
  const rPlinth = 0.45 * S;
  const collarH = 0.08 * S;
  const rCollar = 0.36 * S;
  const housingW = 0.48 * S;
  const housingH = 0.56 * S;
  const housingD = 0.46 * S;
  const housingY = plinthH + collarH + housingH * 0.5 - 0.015 * S;
  const pedestalTopY = plinthH + collarH + housingH - 0.015 * S;
  const capH = 0.075 * S;
  const mastBaseY = pedestalTopY + capH - 0.012 * S;
  const crownY = rodHeight - 0.30 * S;
  const mastSpanH = Math.max(0.75 * S, crownY - mastBaseY);
  const rShaft = 0.052 * S;
  const rInsulator = 0.155 * S;
  const rTorusMajor = 0.23 * S;
  const rTorusTube = 0.068 * S;
  const finialTopY = crownY + rTorusTube + 0.24 * S;
  const switchY = plinthH + collarH + housingH * 0.34;
  const switchPivotZ = housingD * 0.5 + 0.065 * S;
  const capBankX = housingW * 0.5 + 0.22 * S;
  const capBankY = plinthH + collarH + 0.14 * S;
  const rCapJar = 0.095 * S;
  const capJarH = 0.36 * S;

  const L = strictLayout({
    S, rodHeight, insulatorTiers, hasArcCapacitors, leverEngaged,
    plinthH, rPlinth, collarH, rCollar,
    housingW, housingH, housingD, housingY, pedestalTopY, capH,
    mastBaseY, crownY, mastSpanH, rShaft, rInsulator,
    rTorusMajor, rTorusTube, finialTopY,
    switchY, switchPivotZ, capBankX, capBankY, rCapJar, capJarH
  });

  const dayGlow = leverEngaged > 0.35 ? 0.55 : 0.22;
  const nightGlow = leverEngaged > 0.35 ? 1.55 : 1.15;

  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_chassis_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72, microTexture: true, microKind: 'panel_lines'
  });
  const matCeramic = makeMat('mat_ceramic_insulator', 'secondary_trim', {
    color: pal.ceramic, roughness: 0.32, metalness: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.22
  });
  const matCopper = makeMat('mat_copper_coil', 'metal_hardware', {
    color: pal.copper, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microTexture: true, microKind: 'metal'
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_rubber_grip', 'cloth_accent', {
    color: pal.rubber, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_glass_jar', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matPlasma = makeMat('mat_plasma_core', 'emissive_core', {
    color: plasmaHex, roughness: 0.12, metalness: 0.10,
    emissive: plasmaHex, emissiveIntensity: nightMode ? nightGlow : dayGlow,
    dayEmissive: plasmaHex, dayEmissiveIntensity: dayGlow,
    nightEmissive: plasmaHex, nightEmissiveIntensity: nightGlow,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.copper_lab;
    const pHex = rHex(applied.accentColor, p.plasma);
    const dInt = Number(applied.leverEngaged || 0) > 0.35 ? 0.55 : 0.22;
    const nInt = Number(applied.leverEngaged || 0) > 0.35 ? 1.55 : 1.15;
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_chassis_iron) matByName.mat_chassis_iron.color.set(p.iron);
    if (matByName.mat_ceramic_insulator) matByName.mat_ceramic_insulator.color.set(p.ceramic);
    if (matByName.mat_copper_coil) matByName.mat_copper_coil.color.set(p.copper);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
    if (matByName.mat_glass_jar) matByName.mat_glass_jar.color.set(p.glass);
    if (matByName.mat_plasma_core) {
      matByName.mat_plasma_core.color.set(pHex);
      setDayEmissive(matByName.mat_plasma_core, pHex, dInt);
      setNightEmissive(matByName.mat_plasma_core, pHex, nInt);
    }
  });

  // Octagonal concrete grounding plinth & iron anchor collar
  const makeOctPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rPlinth), L.plinthH, 0.016 * S, {
    axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('grounding_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rCollar), L.collarH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const collarMesh = markNamedPart(makeMesh('plinth_iron_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 4 bolted corner anchor lugs & domed steel bolts
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.065 * S, 0.11 * S, 0.014 * S, 2, roleProfile.smoothness));
  const boltGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.016 * S], [0.014 * S, 0.024 * S], [0, 0.026 * S]], 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const lx = Math.cos(ang) * (L.rCollar + 0.02 * S);
    const lz = Math.sin(ang) * (L.rCollar + 0.02 * S);
    const lug = makeMesh(`anchor_lug_${i + 1}`, lugGeo, matSteel);
    lug.position.set(lx, L.plinthH + 0.022 * S, lz);
    lug.rotation.y = -ang + Math.PI * 0.25;
    animGroup.add(lug);

    const bolt = makeMesh(`anchor_bolt_${i + 1}`, boltGeo, matCopper);
    bolt.position.set(lx, L.plinthH + 0.052 * S, lz);
    animGroup.add(bolt);
  }
  lugGeo.dispose();
  boltGeo.dispose();

  // Main tapered cast-iron generator pedestal housing
  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.036 * S, 2, roleProfile.smoothness, 0.90));
  const housingMesh = markNamedPart(makeMesh('pedestal_housing', housingGeo, matIron));
  housingMesh.position.set(0, L.housingY, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  // Upper pedestal chamfered cap flange
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW * 0.98, L.capH, L.housingD * 0.98, 0.022 * S, 2, 2.4));
  const capMesh = markNamedPart(makeMesh('pedestal_top_cap', capGeo, matSteel));
  capMesh.position.set(0, L.pedestalTopY + L.capH * 0.5 - 0.012 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  // Corner brass trim ribs on pedestal
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.housingH * 0.86, 0.036 * S, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`housing_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matCopper);
      rib.position.set(sx * (L.housingW * 0.46), L.housingY, sz * (L.housingD * 0.46));
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // Front recessed instrument console & kilovolt analog gauge
  const consoleW = L.housingW * 0.68;
  const consoleH = L.housingH * 0.34;
  const consoleD = 0.048 * S;
  const consoleGeo = makeRecessedPanel(consoleW, consoleH, consoleD, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('front_instrument_bay', consoleGeo, matSteel));
  consoleMesh.position.set(0, L.housingY + L.housingH * 0.24, L.housingD * 0.5 + consoleD * 0.5 - 0.018 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const rGauge = 0.064 * S;
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [rGauge + 0.012 * S, 0], [rGauge + 0.014 * S, 0.026 * S],
    [rGauge, 0.032 * S], [rGauge * 0.94, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(18, 12));
  const gaugeBezel = markNamedPart(makeMesh('kilovolt_gauge_bezel', gaugeBezelGeo, matCopper));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(-0.045 * S, L.housingY + L.housingH * 0.24, L.housingD * 0.5 + 0.006 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_kv_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#F7F1DF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      const r0 = w * 0.34;
      const r1 = w * 0.43;
      ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#2B3038';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('kV', cx, cy + w * 0.24, w * 0.45);
    const needleAng = Math.PI * 0.85 + leverEngaged * Math.PI * 1.25;
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(needleAng) * w * 0.36, cy + Math.sin(needleAng) * w * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A414A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });
  mountSurfaceDecal('kilovolt_gauge_face', gaugeBezel, matGaugeDecal, [rGauge * 1.72, rGauge * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Glowing surge indicator pilot lamp beside the gauge
  const pilotLampBezelGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.020 * S], [0.018 * S, 0.026 * S], [0, 0.026 * S]], 12);
  const pilotLampBezel = makeMesh('surge_lamp_bezel', pilotLampBezelGeo, matSteel);
  pilotLampBezel.rotation.x = Math.PI * 0.5;
  pilotLampBezel.position.set(0.085 * S, L.housingY + L.housingH * 0.24, L.housingD * 0.5 + 0.008 * S);
  animGroup.add(pilotLampBezel);
  pilotLampBezelGeo.dispose();

  const pilotLampOrb = markNamedPart(makeMesh('surge_pilot_orb', new THREE.SphereGeometry(0.018 * S, 10, 8), matPlasma, false));
  pilotLampOrb.position.set(0.085 * S, L.housingY + L.housingH * 0.24, L.housingD * 0.5 + 0.032 * S);
  animGroup.add(pilotLampOrb);

  // High-voltage nameplate decal on front-lower pedestal face
  const matHazardDecal = makeCanvasDecal('mat_hv_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8B339';
    ctx2d.fillRect(8, 8, w - 16, 20);
    ctx2d.fillRect(8, h - 28, w - 16, 20);
    ctx2d.fillStyle = '#232830';
    for (let x = -16; x < w; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 8); ctx2d.lineTo(x + 14, 8); ctx2d.lineTo(x + 4, 28); ctx2d.lineTo(x - 10, 28);
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 28); ctx2d.lineTo(x + 14, h - 28); ctx2d.lineTo(x + 4, h - 8); ctx2d.lineTo(x - 10, h - 8);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F7F1DF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('GND · 500 kV', w * 0.5, h * 0.59, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('hazard_nameplate_front', plinthMesh, matHazardDecal, [0.24 * S, 0.105 * S], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
  });

  // Rear cooling radiator louver bay & heavy braided earthing cable to driven ground spike
  const rearBayGeo = makeRecessedPanel(L.housingW * 0.66, L.housingH * 0.54, 0.044 * S, 0.026 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_radiator_bay', rearBayGeo, matSteel));
  rearBay.position.set(0, L.housingY, -L.housingD * 0.5 - 0.006 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const louverGeo = makeRoundedBox(L.housingW * 0.54, 0.016 * S, 0.026 * S, 0.004 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`rear_louver_${i + 1}`, louverGeo, matIron);
    fin.position.set(0, L.housingY - 0.085 * S + i * 0.056 * S, -L.housingD * 0.5 - 0.016 * S);
    fin.rotation.x = 0.28;
    animGroup.add(fin);
  }
  louverGeo.dispose();

  // Asymmetric rear-left driven copper grounding spike + heavy braided copper earthing strap
  const spikeX = -L.rPlinth * 0.72;
  const spikeZ = -L.rPlinth * 0.56;
  const spikeGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.14 * S], [0.036 * S, 0.155 * S], [0.036 * S, 0.19 * S], [0, 0.21 * S]
  ], 12);
  const groundSpike = markNamedPart(makeMesh('driven_ground_spike', spikeGeo, matCopper));
  groundSpike.position.set(spikeX, L.plinthH - 0.015 * S, spikeZ);
  animGroup.add(groundSpike);
  spikeGeo.dispose();

  const cablePts = [
    [-L.housingW * 0.44, L.housingY - 0.08 * S, -L.housingD * 0.18],
    [-L.housingW * 0.62, L.housingY - 0.10 * S, -L.housingD * 0.34],
    [spikeX - 0.02 * S, L.plinthH + 0.26 * S, spikeZ - 0.02 * S],
    [spikeX, L.plinthH + 0.15 * S, spikeZ]
  ];
  const cableGeo = makeTaperedTube(cablePts, [0.022 * S, 0.020 * S, 0.020 * S, 0.022 * S], lodSeg(18, 12), lodSeg(10, 6));
  const groundCable = markNamedPart(makeMesh('earthing_braid_cable', cableGeo, matCopper));
  animGroup.add(groundCable);
  cableGeo.dispose();

  // Side earthing lug terminal on -X
  const sideLugGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.045 * S], [0.032 * S, 0.068 * S], [0, 0.072 * S]], 12);
  const sideLug = markNamedPart(makeMesh('side_conduit_lug', sideLugGeo, matCopper));
  sideLug.rotation.z = Math.PI * 0.5;
  sideLug.position.set(-L.housingW * 0.46, L.housingY - 0.08 * S, 0);
  animGroup.add(sideLug);
  sideLugGeo.dispose();

  // Interactive Knife-Switch Breaker Assembly (hinge_mechanism: lever_pivot)
  const switchBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.20 * S, 0.056 * S, 0.012 * S, 2, 2.5));
  const switchBlock = markNamedPart(makeMesh('knife_switch_base', switchBlockGeo, matCeramic));
  switchBlock.position.set(0, L.switchY, L.housingD * 0.5 + 0.022 * S);
  animGroup.add(switchBlock);
  switchBlockGeo.dispose();

  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.046 * S, 0.048 * S, 0.005 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const upperJaw = makeMesh(`switch_jaw_top_${sx > 0 ? 'l' : 'r'}`, jawGeo, matCopper);
    upperJaw.position.set(sx * 0.046 * S, L.switchY + 0.052 * S, L.housingD * 0.5 + 0.058 * S);
    animGroup.add(upperJaw);

    const hingePost = makeMesh(`switch_hinge_post_${sx > 0 ? 'l' : 'r'}`, jawGeo, matCopper);
    hingePost.position.set(sx * 0.046 * S, L.switchY, L.housingD * 0.5 + 0.058 * S);
    animGroup.add(hingePost);
  }
  jawGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.switchY, L.switchPivotZ], {
    role: 'lever_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 45] },
    defaultOpenRatio: leverEngaged
  }));
  const leverAngleRad = -0.78 + leverEngaged * 1.44;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_engaged_offset', { rot: [leverAngleRad, 0, 0] });

  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.028 * S, 0.145 * S, 0.004 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const blade = makeMesh(`switch_blade_${sx > 0 ? 'l' : 'r'}`, bladeGeo, matCopper);
    blade.position.set(sx * 0.046 * S, 0, 0.068 * S);
    leverOffset.add(blade);
  }
  bladeGeo.dispose();

  const handleBarGeo = makeLatheProfile([
    [0, -0.088 * S], [0.020 * S, -0.088 * S], [0.024 * S, -0.060 * S],
    [0.020 * S, 0], [0.024 * S, 0.060 * S], [0.020 * S, 0.088 * S], [0, 0.088 * S]
  ], lodSeg(14, 10));
  const leverHandle = markNamedPart(makeMesh('knife_switch_handle', handleBarGeo, matRubber));
  leverHandle.rotation.z = Math.PI * 0.5;
  leverHandle.position.set(0, 0, 0.142 * S);
  leverOffset.add(leverHandle);
  handleBarGeo.dispose();

  // Central grounding mast shaft (watertight lathe)
  const mastGeo = makeLatheProfile([
    [0, 0], [L.rShaft * 2.1, 0], [L.rShaft * 2.1, 0.055 * S],
    [L.rShaft * 1.35, 0.095 * S], [L.rShaft * 1.08, L.mastSpanH * 0.45],
    [L.rShaft * 0.88, L.mastSpanH], [L.rShaft * 1.45, L.mastSpanH + 0.045 * S],
    [0, L.mastSpanH + 0.055 * S]
  ], lodSeg(18, 12));
  const mastMesh = markNamedPart(makeMesh('central_grounding_mast', mastGeo, matSteel));
  mastMesh.position.set(0, L.mastBaseY, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  // Primary helical copper coil wrapped around lower mast + 3 ceramic standoff posts
  const coilY0 = L.mastBaseY + 0.08 * S;
  const coilY1 = L.mastBaseY + L.mastSpanH * 0.42;
  const coilR = L.rInsulator * 0.94;
  const coilGeo = wrapRibbonOnSurface(
    (y, t) => coilR + (1 - t) * 0.028 * S,
    coilY0, coilY1,
    { turns: 4.5, samples: lodSeg(64, 40), thickness: 0.022 * S, width: 0.024 * S, profile: 'round' }
  );
  const primaryCoil = markNamedPart(makeMesh('primary_copper_coil', coilGeo, matCopper));
  animGroup.add(primaryCoil);
  coilGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const a = (i * 2 * Math.PI) / 3 + Math.PI / 6;
    const px = Math.cos(a) * (coilR + 0.012 * S);
    const pz = Math.sin(a) * (coilR + 0.012 * S);
    makeStrutBetween(`coil_standoff_${i + 1}`, [px, L.mastBaseY - 0.01 * S, pz], [px * 0.92, coilY1 + 0.025 * S, pz * 0.92], [0.018 * S, 0.014 * S], matCeramic, { parent: animGroup, radialSeg: 8 });
  }

  // Stacked ribbed ceramic insulator bells along upper mast
  const insStartY = coilY1 + 0.065 * S;
  const insEndY = L.crownY - L.rTorusTube - 0.085 * S;
  const insStep = (insEndY - insStartY) / Math.max(1, L.insulatorTiers);
  const bellH = Math.min(0.115 * S, insStep * 0.72);
  const bellGeo = makeLatheProfile([
    [0, 0], [L.rShaft * 1.32, 0], [L.rInsulator * 0.98, bellH * 0.22],
    [L.rInsulator * 1.05, bellH * 0.42], [L.rInsulator * 0.78, bellH * 0.68],
    [L.rInsulator * 0.62, bellH * 0.92], [L.rShaft * 1.25, bellH], [0, bellH]
  ], lodSeg(20, 12));
  const ringCollarGeo = makeLatheProfile([
    [0, 0], [L.rShaft * 1.45, 0], [L.rShaft * 1.45, 0.028 * S], [0, 0.028 * S]
  ], 14);

  for (let t = 0; t < L.insulatorTiers; t++) {
    const ty = insStartY + (t + 0.5) * insStep - bellH * 0.5;
    const bellScale = 1.0 - t * 0.045;
    const bell = makeMesh(`ceramic_insulator_${t + 1}`, bellGeo, matCeramic);
    bell.position.set(0, ty, 0);
    bell.scale.set(bellScale, 1, bellScale);
    animGroup.add(bell);

    const band = makeMesh(`insulator_collar_${t + 1}`, ringCollarGeo, matCopper);
    band.position.set(0, ty + bellH - 0.008 * S, 0);
    animGroup.add(band);
  }
  bellGeo.dispose();
  ringCollarGeo.dispose();

  // Mid-upper corona collector ring + 4 radial spider struts
  const collectorY = insStartY + (insEndY - insStartY) * 0.52;
  const rCollector = L.rInsulator * 1.38;
  const collectorGeo = new THREE.TorusGeometry(rCollector, 0.020 * S, lodSeg(10, 8), lodSeg(28, 18));
  const collectorRing = markNamedPart(makeMesh('corona_collector_ring', collectorGeo, matCopper));
  collectorRing.rotation.x = Math.PI * 0.5;
  collectorRing.position.set(0, collectorY, 0);
  animGroup.add(collectorRing);
  collectorGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    makeStrutBetween(
      `collector_strut_${i + 1}`,
      [0, collectorY, 0],
      [Math.cos(a) * rCollector, collectorY, Math.sin(a) * rCollector],
      0.011 * S, matSteel, { parent: animGroup, radialSeg: 6 }
    );
  }

  // Crown Tesla discharge torus, brass throat cup & lightning arrestor finial
  const torusGeo = new THREE.TorusGeometry(L.rTorusMajor, L.rTorusTube, lodSeg(14, 10), lodSeg(32, 20));
  const crownTorus = markNamedPart(makeMesh('tesla_discharge_torus', torusGeo, matCopper));
  crownTorus.rotation.x = Math.PI * 0.5;
  crownTorus.position.set(0, L.crownY, 0);
  animGroup.add(crownTorus);
  torusGeo.dispose();

  const crownCupGeo = makeLatheProfile([
    [0, -0.055 * S], [L.rShaft * 1.8, -0.055 * S], [L.rTorusMajor * 0.85, -0.01 * S],
    [L.rTorusMajor * 0.85, 0.032 * S], [L.rShaft * 1.2, 0.055 * S], [0, 0.062 * S]
  ], lodSeg(18, 12));
  const crownCup = markNamedPart(makeMesh('crown_throat_cup', crownCupGeo, matSteel));
  crownCup.position.set(0, L.crownY, 0);
  animGroup.add(crownCup);
  crownCupGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.032 * S, 0.05 * S], [0.018 * S, 0.14 * S],
    [0.028 * S, 0.18 * S], [0.010 * S, 0.24 * S], [0, 0.275 * S]
  ], lodSeg(14, 10));
  const finialMesh = markNamedPart(makeMesh('lightning_arrestor_finial', finialGeo, matCopper));
  finialMesh.position.set(0, L.crownY + 0.035 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) * 0.5;
    makeStrutBetween(
      `corona_prong_${i + 1}`,
      [Math.cos(a) * L.rTorusMajor, L.crownY + 0.02 * S, Math.sin(a) * L.rTorusMajor],
      [Math.cos(a) * (L.rTorusMajor + 0.085 * S), L.crownY + 0.10 * S, Math.sin(a) * (L.rTorusMajor + 0.085 * S)],
      [0.014 * S, 0.005 * S], matSteel, { parent: animGroup, radialSeg: 6 }
    );
  }

  // Standard core_pivot for crown plasma core orb
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownY + 0.085 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const coreOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 1)));
  const coreOrb = markNamedPart(makeMesh('crown_plasma_core', coreOrbGeo, matPlasma, false));
  corePivot.add(coreOrb);
  coreOrbGeo.dispose();

  // Optional twin side Leyden-jar capacitor banks & live spark-gap discharge arcs
  if (L.hasArcCapacitors) {
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.036 * S, 0.24 * S, 0.008 * S, 1, 2.4));
    const jarBaseGeo = makeLatheProfile([[0, 0], [L.rCapJar * 1.12, 0], [L.rCapJar * 1.12, 0.052 * S], [0, 0.052 * S]], 16);
    const jarFoilGeo = makeLatheProfile([[0, 0], [L.rCapJar * 0.78, 0], [L.rCapJar * 0.78, L.capJarH * 0.78], [0, L.capJarH * 0.78]], 16);
    const jarGlassGeo = makeLatheProfile([
      [0, 0], [L.rCapJar, 0], [L.rCapJar, L.capJarH * 0.92], [L.rCapJar * 0.84, L.capJarH], [0, L.capJarH]
    ], lodSeg(18, 12));
    const jarCapGeo = makeLatheProfile([
      [0, 0], [L.rCapJar * 0.92, 0], [L.rCapJar * 0.92, 0.036 * S], [0.032 * S, 0.062 * S], [0, 0.068 * S]
    ], 14);
    const sparkBallGeo = new THREE.SphereGeometry(0.034 * S, 12, 10);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cx = sx * L.capBankX;

      const shelf = makeMesh(`capacitor_shelf_${sideTag}`, shelfGeo, matIron);
      shelf.position.set(cx, L.capBankY, 0);
      animGroup.add(shelf);

      // Diagonal structural gusset struts anchoring shelf to pedestal housing
      makeStrutBetween(
        `capacitor_gusset_${sideTag}`,
        [sx * (L.housingW * 0.45), L.plinthH + 0.04 * S, 0],
        [cx, L.capBankY - 0.008 * S, 0],
        0.020 * S, matSteel, { parent: animGroup, radialSeg: 8 }
      );

      const jarBase = makeMesh(`capacitor_base_${sideTag}`, jarBaseGeo, matCopper);
      jarBase.position.set(cx, L.capBankY + 0.012 * S, 0);
      animGroup.add(jarBase);

      const foil = makeMesh(`capacitor_foil_${sideTag}`, jarFoilGeo, matCopper);
      foil.position.set(cx, L.capBankY + 0.055 * S, 0);
      animGroup.add(foil);

      const glass = markNamedPart(makeMesh(`capacitor_glass_${sideTag}`, jarGlassGeo, matGlass, false));
      glass.position.set(cx, L.capBankY + 0.055 * S, 0);
      animGroup.add(glass);

      const jarCap = makeMesh(`capacitor_cap_${sideTag}`, jarCapGeo, matSteel);
      jarCap.position.set(cx, L.capBankY + 0.055 * S + L.capJarH - 0.008 * S, 0);
      animGroup.add(jarCap);

      const sparkY = L.capBankY + 0.055 * S + L.capJarH + 0.082 * S;
      const sparkBall = makeMesh(`capacitor_spark_ball_${sideTag}`, sparkBallGeo, matCopper);
      sparkBall.position.set(cx, sparkY, 0);
      animGroup.add(sparkBall);

      // Copper busbar linking capacitor cap into pedestal upper collar
      const busPts = [
        [cx, L.capBankY + 0.055 * S + L.capJarH + 0.03 * S, 0],
        [sx * (L.housingW * 0.56), L.pedestalTopY + 0.09 * S, 0],
        [sx * (L.rShaft * 1.4), L.mastBaseY + 0.04 * S, 0]
      ];
      const busGeo = makeTaperedTube(busPts, 0.014 * S, 12, 8);
      const busMesh = makeMesh(`capacitor_busbar_${sideTag}`, busGeo, matCopper);
      animGroup.add(busMesh);
      busGeo.dispose();

      // Sculpted high-voltage plasma arc bridging spark ball to corona collector ring
      const arcGeo = makeLightningBoltGeo(
        [cx, sparkY + 0.02 * S, 0],
        [sx * rCollector, collectorY, 0],
        { segments: 9, jaggedness: 0.055 * S, radius: 0.009 * S, branches: 1, seed: sx > 0 ? 17 : 31 }
      );
      const arcMesh = markNamedPart(makeMesh(`plasma_discharge_arc_${sideTag}`, arcGeo, matPlasma, false));
      arcMesh.userData.allowFloat = true;
      animGroup.add(arcMesh);
      arcGeo.dispose();
    }
    shelfGeo.dispose();
    jarBaseGeo.dispose();
    jarFoilGeo.dispose();
    jarGlassGeo.dispose();
    jarCapGeo.dispose();
    sparkBallGeo.dispose();
  }

  // Standard sockets & analytical colliders
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.switchY, L.switchPivotZ + 0.08 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.housingW * 0.54, L.housingY - 0.08 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider([plinthMesh, housingMesh], {
    name: 'col_grounding_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mastMesh, crownTorus], {
    name: 'col_grounding_mast',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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