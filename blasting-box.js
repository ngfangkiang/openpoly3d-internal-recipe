// Asset: blasting_box | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Kinetic plunger blasting machine with prismatic T-handle, hinged arming lever, and optional wire reel.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'blasting_box',
  name: 'Vintage Blasting Box',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'kinetic_trigger', 'plunger_switch', 'customizable_colorway'],
  sceneTags: ['blasting', 'detonator', 'plunger', 'mining', 'trigger', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the T-handle plunger crossbar',
    interior_socket: 'Center of the blasting box housing for trigger status VFX',
    slot_1: 'Left brass binding post terminal for outgoing wire connection',
    slot_2: 'Right brass binding post terminal for outgoing wire connection'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mine_oak',
      options: ['mine_oak', 'hazard_steel', 'field_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    hasWireLeads: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    plungerPressed: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Mine Oak Box',
      values: { colorway: 'mine_oak', accentColor: '', boxWidth: 0.42, hasWireLeads: true, plungerPressed: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Detonator',
      values: { colorway: 'field_olive', accentColor: '', boxWidth: 0.34, hasWireLeads: false, plungerPressed: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Hazard Plunger',
      values: { colorway: 'hazard_steel', accentColor: '', boxWidth: 0.54, hasWireLeads: true, plungerPressed: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Armed Night Trigger',
      values: { colorway: 'hazard_steel', accentColor: '#FF3B6B', boxWidth: 0.46, hasWireLeads: true, plungerPressed: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unwired Blasting Box',
      values: { colorway: 'mine_oak', accentColor: '#00E5FF', boxWidth: 0.48, hasWireLeads: false, plungerPressed: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_mining_crate',
    'red_warning_beacon',
    'coiled_detonator_spool',
    'industrial_hazard_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mine_oak', 'hazard_steel', 'field_olive'], 'mine_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.34, 0.54, 0.42);
  const hasWireLeads = options.hasWireLeads !== undefined ? Boolean(options.hasWireLeads) : true;
  const plungerPressed = clamp(options.plungerPressed, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasWireLeads, plungerPressed, nightMode, scale: scaleVal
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
    mine_oak:     { body: '#9C6B3F', iron: '#3A414A', brass: '#D4A24C', grip: '#C93B4B', wire: '#D98A2B', beacon: '#FF9E2C' },
    hazard_steel: { body: '#525964', iron: '#2E333B', brass: '#E2B347', grip: '#E0443E', wire: '#E6B830', beacon: '#FF3B6B' },
    field_olive:  { body: '#4C5E46', iron: '#333A3F', brass: '#C69A4A', grip: '#B83A3A', wire: '#3F474E', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.mine_oak;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.46 * S;
  const boxD = 0.34 * S;
  const footH = 0.032 * S;
  const plinthH = 0.038 * S;
  const bodyBaseY = footH + plinthH;
  const topDeckY = bodyBaseY + boxH;
  const deckPlateH = 0.022 * S;
  const deckTopY = topDeckY + deckPlateH;
  const plungerTravel = 0.22 * S;
  const shaftLen = 0.30 * S;
  const handleW = Math.max(0.28 * S, boxW * 0.76);
  const rShaft = 0.021 * S;
  const rHandle = 0.026 * S;
  const rPost = 0.022 * S;
  const rGauge = 0.056 * S;
  const rBeacon = 0.026 * S;
  const rReel = 0.115 * S;
  const rRivet = 0.010 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, boxW, boxH, boxD, footH, plinthH, bodyBaseY, topDeckY, deckPlateH, deckTopY,
    plungerTravel, shaftLen, handleW, rShaft, rHandle, rPost, rGauge, rBeacon, rReel, rRivet,
    hasWireLeads, plungerPressed
  });

  const bodySlot = colorway === 'mine_oak' ? 'wood_natural' : 'primary_surface';
  const matBody = makeMat('mat_box_body', bodySlot, {
    color: pal.body,
    roughness: colorway === 'mine_oak' ? 0.76 : 0.64,
    metalness: colorway === 'mine_oak' ? 0.02 : 0.18,
    microKind: colorway === 'mine_oak' ? 'wood' : 'panel_lines',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_box_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_box_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_box_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.46,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matWire = makeMat('mat_box_wire', 'secondary_trim', {
    color: pal.wire,
    roughness: 0.68,
    metalness: 0.03,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_box_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });
  const matBeacon = makeMat('mat_box_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mine_oak;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_box_body) matByName.mat_box_body.color.set(p.body);
    if (matByName.mat_box_iron) matByName.mat_box_iron.color.set(p.iron);
    if (matByName.mat_box_brass) matByName.mat_box_brass.color.set(p.brass);
    if (matByName.mat_box_grip) matByName.mat_box_grip.color.set(p.grip);
    if (matByName.mat_box_wire) matByName.mat_box_wire.color.set(p.wire);
    if (matByName.mat_box_beacon) {
      matByName.mat_box_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_box_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_box_beacon, bHex, 1.45);
    }
  });

  // --- Primary Base, Plinth & Main Enclosure ---
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.012 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`box_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.boxW * 0.5 - 0.052 * S), L.footH * 0.5, sz * (L.boxD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.032 * S, L.plinthH + 0.008 * S, L.boxD + 0.032 * S, 0.012 * S, 2, 2.45));
  const plinthMesh = markNamedPart(makeMesh('blasting_box_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.002 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bodyGeo = makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.022 * S, {
    segments: 2,
    smoothness: smoothVal,
    taper: 0.94,
    taperAnchor: 'bottom'
  });
  const bodyMesh = markNamedPart(makeMesh('blasting_box_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBaseY + L.boxH * 0.5 - 0.006 * S, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Top reinforced metal deck plate
  const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.92, L.deckPlateH + 0.010 * S, L.boxD * 0.90, 0.010 * S, 2, 2.5));
  const topPlateMesh = markNamedPart(makeMesh('blasting_box_top_plate', topPlateGeo, matIron));
  topPlateMesh.position.set(0, L.topDeckY + L.deckPlateH * 0.5 - 0.004 * S, 0);
  animGroup.add(topPlateMesh);
  topPlateGeo.dispose();

  // Corner vertical armor strips & domed brass rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.boxH * 0.96, 0.044 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`box_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
      corner.position.set(sx * (L.boxW * 0.472), L.bodyBaseY + L.boxH * 0.49, sz * (L.boxD * 0.472));
      animGroup.add(corner);

      for (const [ryIdx, ryFrac] of [[1, 0.16], [2, 0.50], [3, 0.84]]) {
        const rivet = makeMesh(`box_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ryIdx}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.boxW * 0.472), L.bodyBaseY + L.boxH * ryFrac, sz * (L.boxD * 0.472 + 0.022 * S));
        animGroup.add(rivet);
      }
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // --- Front Control Panel, Nameplate Decal, Charge Gauge & Armed Beacon ---
  const frontPanelW = L.boxW * 0.72;
  const frontPanelH = L.boxH * 0.76;
  const frontPanelD = 0.028 * S;
  const frontZ = L.boxD * 0.486;
  const frontPanelGeo = makeRecessedPanel(frontPanelW, frontPanelH, frontPanelD, 0.026 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const frontPanel = markNamedPart(makeMesh('front_control_panel', frontPanelGeo, matIron));
  frontPanel.position.set(0, L.bodyBaseY + L.boxH * 0.50, frontZ);
  animGroup.add(frontPanel);
  frontPanelGeo.dispose();

  const matPlateDecal = makeCanvasDecal('mat_blasting_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23272E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Hazard stripe footer
    ctx2d.fillStyle = '#E2B347';
    ctx2d.fillRect(16, h - 54, w - 32, 36);
    ctx2d.fillStyle = '#1E2228';
    for (let x = -40; x < w + 40; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 54);
      ctx2d.lineTo(x + 24, h - 54);
      ctx2d.lineTo(x + 6, h - 18);
      ctx2d.lineTo(x - 18, h - 18);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F7E7C6';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BLASTING BOX', w * 0.5, h * 0.34, w - 64);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('MODEL MK-IV  ·  PUSH TO FIRE', w * 0.5, h * 0.62, w - 64);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.25, transparent: false });

  mountSurfaceDecal('front_nameplate_decal', frontPanel, matPlateDecal, [frontPanelW * 0.78, frontPanelH * 0.38], {
    face: '+z',
    offsetUV: [0, -frontPanelH * 0.20],
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Circular Charge Gauge on upper-left of front panel
  const gaugeX = -frontPanelW * 0.21;
  const gaugeY = L.bodyBaseY + L.boxH * 0.65;
  const gaugeZ = frontZ + frontPanelD * 0.22;
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge, 0],
    [L.rGauge, 0.022 * S],
    [L.rGauge * 0.86, 0.028 * S],
    [0, 0.028 * S]
  ], 18);
  const gaugeBezel = markNamedPart(makeMesh('charge_gauge_bezel', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI / 2;
  gaugeBezel.position.set(gaugeX, gaugeY, gaugeZ);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_charge_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2E333B';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    // Red danger zone arc
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 16;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, -0.55, 0.35);
    ctx2d.stroke();
    // Tick marks
    ctx2d.strokeStyle = '#2E333B';
    ctx2d.lineWidth = 5;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.85 + (i / 8) * Math.PI * 1.3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }
    // Needle
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.54, cy - rad * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2E333B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VOLTS', cx, cy + rad * 0.54, w * 0.56);
  }, { width: 256, height: 256, roughness: 0.24, metalness: 0.05, clipCircle: true });

  const gaugeFaceDiam = L.rGauge * 2 * 0.84;
  mountSurfaceDecal('charge_gauge_dial', gaugeBezel, matGaugeDecal, [gaugeFaceDiam, gaugeFaceDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const gaugeGlassGeo = new THREE.SphereGeometry(L.rGauge * 0.82, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.42);
  const gaugeGlass = makeMesh('charge_gauge_glass', gaugeGlassGeo, matGlass, false);
  gaugeGlass.rotation.x = Math.PI / 2;
  gaugeGlass.position.set(gaugeX, gaugeY, gaugeZ + 0.022 * S);
  animGroup.add(gaugeGlass);
  gaugeGlassGeo.dispose();

  // Armed Status Beacon on upper-right of front panel
  const beaconX = frontPanelW * 0.22;
  const beaconY = gaugeY;
  const beaconCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 1.32, 0],
    [L.rBeacon * 1.24, 0.018 * S],
    [L.rBeacon * 0.92, 0.024 * S],
    [0, 0.024 * S]
  ], 14);
  const beaconCollar = makeMesh('armed_beacon_collar', beaconCollarGeo, matBrass);
  beaconCollar.rotation.x = Math.PI / 2;
  beaconCollar.position.set(beaconX, beaconY, gaugeZ);
  animGroup.add(beaconCollar);
  beaconCollarGeo.dispose();

  const beaconLensGeo = new THREE.SphereGeometry(L.rBeacon, 14, 10);
  const beaconLens = markNamedPart(makeMesh('armed_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.scale.set(1, 1, 0.72);
  beaconLens.position.set(beaconX, beaconY, gaugeZ + 0.022 * S);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // --- Back Face Detail (back_34 Polish: Inspection Hatch + Louvers) ---
  const backZ = -L.boxD * 0.482;
  const backHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.68, L.boxH * 0.68, 0.024 * S, 0.008 * S, 2, 2.6));
  const backHatch = markNamedPart(makeMesh('rear_inspection_hatch', backHatchGeo, matIron));
  backHatch.position.set(0, L.bodyBaseY + L.boxH * 0.50, backZ);
  animGroup.add(backHatch);
  backHatchGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.46, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  for (const [lvIdx, lvY] of [[1, 0.36], [2, 0.50], [3, 0.64]]) {
    const louver = makeMesh(`rear_vent_louver_${lvIdx}`, louverGeo, matBrass);
    louver.position.set(0, L.bodyBaseY + L.boxH * lvY, backZ - 0.012 * S);
    louver.rotation.x = 0.22;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // --- Top Deck Hardware: Plunger Bushing & Twin Brass Binding Posts ---
  const bushingGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft * 2.35, 0],
    [L.rShaft * 2.25, 0.020 * S],
    [L.rShaft * 1.75, 0.028 * S],
    [L.rShaft * 1.65, 0.056 * S],
    [L.rShaft * 1.38, 0.064 * S],
    [0, 0.064 * S]
  ], 16);
  const bushingMesh = markNamedPart(makeMesh('plunger_deck_bushing', bushingGeo, matBrass));
  bushingMesh.position.set(0, L.deckTopY - 0.006 * S, 0);
  animGroup.add(bushingMesh);
  bushingGeo.dispose();

  const postBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.25, 0],
    [L.rPost * 1.15, 0.018 * S],
    [L.rPost * 0.62, 0.022 * S],
    [L.rPost * 0.62, 0.048 * S],
    [L.rPost * 1.05, 0.052 * S],
    [L.rPost * 1.05, 0.072 * S],
    [L.rPost * 0.55, 0.078 * S],
    [0, 0.078 * S]
  ], 14);
  const postX = L.boxW * 0.30;
  const postZ = L.boxD * 0.28;
  for (const [pTag, sx] of [['l', 1], ['r', -1]]) {
    const postMesh = markNamedPart(makeMesh(`binding_post_${pTag}`, postBaseGeo, matBrass));
    postMesh.position.set(sx * postX, L.deckTopY - 0.006 * S, postZ);
    animGroup.add(postMesh);
  }
  postBaseGeo.dispose();

  // --- Kinematic Joint 1: Prismatic Sliding T-Handle Plunger ---
  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, L.deckTopY, 0], {
    role: 'plunger_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-L.plungerTravel, 0] },
    slideAxis: [0, 1, 0],
    defaultOpenRatio: plungerPressed
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, -plungerPressed * L.plungerTravel, 0]
  });

  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaft * 1.75, L.shaftLen + 0.04 * S, L.rShaft * 1.75, 0.005 * S, 1, 2.8));
  const shaftMesh = markNamedPart(makeMesh('plunger_rack_shaft', shaftGeo, matIron));
  shaftMesh.position.set(0, L.shaftLen * 0.5 - 0.02 * S, 0);
  plungerOffset.add(shaftMesh);
  shaftGeo.dispose();

  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaft * 1.55, 0.012 * S, 0.014 * S, 0.003 * S, 1, 3.0));
  for (let ti = 0; ti < 5; ti++) {
    const tooth = makeMesh(`plunger_rack_tooth_${ti + 1}`, toothGeo, matBrass);
    tooth.position.set(0, 0.075 * S + ti * 0.036 * S, L.rShaft * 0.92);
    plungerOffset.add(tooth);
  }
  toothGeo.dispose();

  const tCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.064 * S, 0.068 * S, 0.012 * S, 2, 2.4));
  const tCollar = markNamedPart(makeMesh('plunger_t_collar', tCollarGeo, matIron));
  tCollar.position.set(0, L.shaftLen + 0.018 * S, 0);
  plungerOffset.add(tCollar);
  tCollarGeo.dispose();

  const handleHalf = L.handleW * 0.5;
  const handleGeo = makeLatheProfile([
    [0, -handleHalf],
    [L.rHandle * 1.15, -handleHalf],
    [L.rHandle * 1.24, -handleHalf + 0.022 * S],
    [L.rHandle * 0.96, -handleHalf * 0.55],
    [L.rHandle * 1.06, 0],
    [L.rHandle * 0.96, handleHalf * 0.55],
    [L.rHandle * 1.24, handleHalf - 0.022 * S],
    [L.rHandle * 1.15, handleHalf],
    [0, handleHalf]
  ], 16);
  const handleMesh = markNamedPart(makeMesh('plunger_t_handle', handleGeo, matGrip));
  handleMesh.rotation.z = -Math.PI * 0.5;
  handleMesh.position.set(0, L.shaftLen + 0.022 * S, 0);
  plungerOffset.add(handleMesh);
  handleGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rHandle * 1.18, 0],
    [L.rHandle * 1.08, 0.016 * S],
    [0, 0.022 * S]
  ], 14);
  for (const [cTag, sx] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`plunger_handle_cap_${cTag}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (handleHalf - 0.004 * S), L.shaftLen + 0.022 * S, 0);
    plungerOffset.add(cap);
  }
  capGeo.dispose();

  // --- Kinematic Joint 2: Hinged Side Safety Arming Lever (lever_pivot) ---
  const leverMountX = L.boxW * 0.485;
  const leverMountY = L.bodyBaseY + L.boxH * 0.66;
  const leverMountZ = 0.02 * S;
  const leverBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, -0.056 * S], [0.042 * S, -0.056 * S], [0.042 * S, 0.056 * S], [-0.042 * S, 0.056 * S]],
    0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const leverBase = makeMesh('arming_lever_housing', leverBaseGeo, matIron);
  leverBase.position.set(leverMountX + 0.006 * S, leverMountY, leverMountZ);
  animGroup.add(leverBase);
  leverBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverMountX + 0.018 * S, leverMountY, leverMountZ], {
    role: 'arming_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] },
    defaultOpenRatio: plungerPressed
  }));
  const leverAng = -0.58 + plungerPressed * 1.16;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_throw_offset', { rot: [leverAng, 0, 0] });

  const leverArm = makeStrutBetween('arming_lever_arm', [0, 0, 0], [0.022 * S, 0.115 * S, 0], [0.011 * S, 0.009 * S], matBrass, {
    embedA: 0.010 * S,
    embedB: 0.010 * S,
    radialSeg: 10,
    parent: leverOffset
  });
  markNamedPart(leverArm);

  const leverKnobGeo = new THREE.SphereGeometry(0.024 * S, 12, 10);
  const leverKnob = markNamedPart(makeMesh('arming_lever_knob', leverKnobGeo, matGrip));
  leverKnob.position.set(0.022 * S, 0.118 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // Right-side (+X) lower forged carry handle
  const handleLoopGeo = makeTaperedTube([
    [0, 0.036 * S, -0.072 * S],
    [0.042 * S, 0.032 * S, -0.068 * S],
    [0.048 * S, 0.0, 0],
    [0.042 * S, 0.032 * S, 0.068 * S],
    [0, 0.036 * S, 0.072 * S]
  ], 0.011 * S, 16, 8);
  const carryHandleL = makeMesh('side_carry_handle_l', handleLoopGeo, matIron);
  carryHandleL.position.set(L.boxW * 0.478, L.bodyBaseY + L.boxH * 0.30, 0);
  animGroup.add(carryHandleL);

  // --- Structure Knob: Optional Asymmetric Side Wire Reel & Twin Lead Cables ---
  if (hasWireLeads) {
    const reelX = -L.boxW * 0.50 - 0.048 * S;
    const reelY = L.bodyBaseY + L.boxH * 0.46;
    const reelBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.054 * S, 0.082 * S, 0.008 * S, 1, 2.8));
    const reelBracket = markNamedPart(makeMesh('wire_reel_bracket', reelBracketGeo, matIron));
    reelBracket.position.set(-L.boxW * 0.48 - 0.016 * S, reelY, 0);
    animGroup.add(reelBracket);
    reelBracketGeo.dispose();

    const flangeGeo = makeLatheProfile([
      [0, -0.008 * S],
      [L.rReel, -0.008 * S],
      [L.rReel, 0.008 * S],
      [0, 0.008 * S]
    ], 18);
    for (const [fTag, fx] of [['inner', reelX + 0.028 * S], ['outer', reelX - 0.028 * S]]) {
      const flange = makeMesh(`wire_reel_flange_${fTag}`, flangeGeo, matIron);
      flange.rotation.z = Math.PI * 0.5;
      flange.position.set(fx, reelY, 0);
      animGroup.add(flange);
    }
    flangeGeo.dispose();

    const coilGeo = makeLatheProfile([
      [0, -0.024 * S],
      [L.rReel * 0.80, -0.024 * S],
      [L.rReel * 0.86, 0],
      [L.rReel * 0.80, 0.024 * S],
      [0, 0.024 * S]
    ], 18);
    const coilMesh = markNamedPart(makeMesh('wire_reel_coil', coilGeo, matWire));
    coilMesh.rotation.z = Math.PI * 0.5;
    coilMesh.position.set(reelX, reelY, 0);
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const reelHubGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.022 * S, 0.026 * S],
      [0, 0.030 * S]
    ], 12);
    const reelHub = makeMesh('wire_reel_hub', reelHubGeo, matBrass);
    reelHub.rotation.z = Math.PI * 0.5;
    reelHub.position.set(reelX - 0.030 * S, reelY, 0);
    animGroup.add(reelHub);
    reelHubGeo.dispose();

    // Twin insulated lead wires routing from top binding posts to the side wire spool
    const leadLeftGeo = makeTaperedTube([
      [postX, L.deckTopY + 0.044 * S, postZ],
      [postX * 0.65, L.deckTopY + 0.062 * S, postZ + 0.042 * S],
      [-postX * 0.55, L.deckTopY + 0.056 * S, postZ + 0.048 * S],
      [-L.boxW * 0.50 - 0.022 * S, L.deckTopY - 0.015 * S, postZ * 0.72],
      [reelX, reelY + L.rReel * 0.65, 0.032 * S]
    ], 0.0085 * S, 20, 8);
    const leadLeft = markNamedPart(makeMesh('detonator_lead_wire_l', leadLeftGeo, matWire));
    animGroup.add(leadLeft);
    leadLeftGeo.dispose();

    const leadRightGeo = makeTaperedTube([
      [-postX, L.deckTopY + 0.044 * S, postZ],
      [-L.boxW * 0.50 - 0.018 * S, L.deckTopY + 0.032 * S, postZ + 0.020 * S],
      [reelX + 0.008 * S, reelY + L.rReel * 0.72, 0.055 * S],
      [reelX, reelY + L.rReel * 0.58, 0.010 * S]
    ], 0.0085 * S, 16, 8);
    const leadRight = markNamedPart(makeMesh('detonator_lead_wire_r', leadRightGeo, matWire));
    animGroup.add(leadRight);
    leadRightGeo.dispose();
  } else {
    const carryHandleR = makeMesh('side_carry_handle_r', handleLoopGeo, matIron);
    carryHandleR.rotation.y = Math.PI;
    carryHandleR.position.set(-L.boxW * 0.478, L.bodyBaseY + L.boxH * 0.30, 0);
    animGroup.add(carryHandleR);
  }
  handleLoopGeo.dispose();

  // --- Standard Sockets & Colliders ---
  addSocket('top_stack', plungerOffset, [0, L.shaftLen + 0.022 * S + L.rHandle * 1.1, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.bodyBaseY + L.boxH * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [postX, L.deckTopY + 0.072 * S, postZ], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-postX, L.deckTopY + 0.072 * S, postZ], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_blasting_box_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(plungerOffset, {
    name: 'col_blasting_plunger',
    type: 'box',
    parentNode: plungerPivot,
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