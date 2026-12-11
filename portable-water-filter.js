// Asset: portable_water_filter | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Portable backcountry pump water filter with articulated lever, flip-top spout cap, UV core, and detachable intake hose.

export const meta = {
  id: 'portable_water_filter',
  name: 'Portable Water Filter',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'interactive_pump', 'openable_cap', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'survival', 'water', 'filter', 'pump', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside filter chamber for replacement cartridge or purification status VFX',
    top_stack: 'Top of flip-cap spout assembly for small camp tags or status icons',
    slot_1: 'Front outlet spout nozzle for filling camp canteens or mugs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_rescue',
      options: ['alpine_rescue', 'forest_ranger', 'arctic_expedition']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chamberHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.58,
      step: 0.04
    },
    hasIntakeHose: {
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
      label: 'Alpine Rescue Filter',
      values: { colorway: 'alpine_rescue', accentColor: '', chamberHeight: 0.44, hasIntakeHose: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Pocket Filter',
      values: { colorway: 'forest_ranger', accentColor: '', chamberHeight: 0.34, hasIntakeHose: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Expedition Basecamp Purifier',
      values: { colorway: 'arctic_expedition', accentColor: '', chamberHeight: 0.58, hasIntakeHose: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night UV Sterilizer Mode',
      values: { colorway: 'alpine_rescue', accentColor: '#00E5FF', chamberHeight: 0.46, hasIntakeHose: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Ranger Field Filter',
      values: { colorway: 'forest_ranger', accentColor: '#FF9E2C', chamberHeight: 0.52, hasIntakeHose: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'collapsible_camp_canteen',
    'camp_titanium_mug',
    'solar_camp_lantern',
    'ultralight_backpacking_stove'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_rescue', 'forest_ranger', 'arctic_expedition'], 'alpine_rescue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chamberHeight = clamp(options.chamberHeight, 0.34, 0.58, 0.44);
  const hasIntakeHose = options.hasIntakeHose !== undefined ? Boolean(options.hasIntakeHose) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chamberHeight, hasIntakeHose, openAmount, nightMode, scale: scaleVal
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
    alpine_rescue:     { body: '#E86A28', rubber: '#2E343D', metal: '#B8C4D0', brass: '#D4A24C', hose: '#4C5664', floatCol: '#F2B83B', uv: '#00E5FF' },
    forest_ranger:     { body: '#3B8C5A', rubber: '#33302B', metal: '#A8B2BC', brass: '#CFA049', hose: '#6E5A44', floatCol: '#E86A28', uv: '#FF9E2C' },
    arctic_expedition: { body: '#2F6FD6', rubber: '#2A313B', metal: '#D0DAE4', brass: '#C8A658', hose: '#5A6878', floatCol: '#FF5C5C', uv: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_rescue;
  const uvHex = resolveHex(accentColor, pal.uv);

  const S = scaleVal;
  const footH = 0.024 * S;
  const baseH = 0.088 * S;
  const rBase = 0.165 * S;
  const rChamber = 0.132 * S;
  const rCore = 0.088 * S;
  const chamberH = chamberHeight * S;
  const chamberBotY = footH + baseH - 0.012 * S;
  const chamberTopY = chamberBotY + chamberH;
  const collarH = 0.068 * S;
  const rCollar = 0.156 * S;
  const headH = 0.138 * S;
  const headW = 0.255 * S;
  const headD = 0.245 * S;
  const headCenterY = chamberTopY + collarH + headH * 0.44;
  const headTopY = headCenterY + headH * 0.5;
  const spoutY = headCenterY + 0.012 * S;
  const rSpout = 0.032 * S;
  const spoutLen = 0.095 * S;
  const spoutFrontZ = headD * 0.5 + spoutLen;
  const rGauge = 0.044 * S;
  const rGaugeFace = 0.036 * S;
  const leverHingeY = headTopY + 0.042 * S;
  const leverHingeZ = -headD * 0.36;
  const rHose = 0.017 * S;
  const rStrainer = 0.046 * S;
  const strainerH = 0.135 * S;
  const strainerX = -(rBase + rStrainer + 0.085 * S);
  const strainerZ = rBase * 0.52;

  const L = strictLayout({
    S, footH, baseH, rBase, rChamber, rCore, chamberH, chamberBotY, chamberTopY,
    collarH, rCollar, headH, headW, headD, headCenterY, headTopY,
    spoutY, rSpout, spoutLen, spoutFrontZ, rGauge, rGaugeFace,
    leverHingeY, leverHingeZ, rHose, rStrainer, strainerH, strainerX, strainerZ
  });

  const matBody = makeMat('mat_filter_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_filter_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_filter_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_filter_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matCeramic = makeMat('mat_filter_ceramic', 'stone_mineral', {
    color: '#EAE4D8', roughness: 0.82, metalness: 0.02
  });
  const matHose = makeMat('mat_filter_hose', 'cloth_accent', {
    color: pal.hose, roughness: 0.76, metalness: 0.02, microKind: 'woven_basket'
  });
  const matFloat = makeMat('mat_filter_float', 'cloth_accent', {
    color: pal.floatCol, roughness: 0.68, metalness: 0.02
  });
  const matGlass = makeMat('mat_filter_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matUvCore = makeMat('mat_filter_uv_core', 'emissive_core', {
    color: uvHex, roughness: 0.14, metalness: 0.12,
    emissive: uvHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: uvHex, dayEmissiveIntensity: 0.22,
    nightEmissive: uvHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_filter_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#FFF8EC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2E343D';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.lineWidth = 16;
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.74, Math.PI * 0.75, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E86A28';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.74, Math.PI * 1.65, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.46, cy - r * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2E343D';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('0.1uM', cx, cy + r * 0.56, w * 0.62);
  }, {
    size: 256, clipCircle: true, roughness: 0.22, metalness: 0.08,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: uvHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const matBackPlateDecal = makeCanvasDecal('mat_filter_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AQUA-PUMP MK4', w * 0.5, 48, w - 36);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CERAMIC + UV 2.0L/M', w * 0.5, 86, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('FIELD PURIFIER', w * 0.5, 114, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_rescue;
    const uHex = rHex(applied.accentColor, p.uv);
    if (matByName.mat_filter_body) matByName.mat_filter_body.color.set(p.body);
    if (matByName.mat_filter_rubber) matByName.mat_filter_rubber.color.set(p.rubber);
    if (matByName.mat_filter_metal) matByName.mat_filter_metal.color.set(p.metal);
    if (matByName.mat_filter_brass) matByName.mat_filter_brass.color.set(p.brass);
    if (matByName.mat_filter_hose) matByName.mat_filter_hose.color.set(p.hose);
    if (matByName.mat_filter_float) matByName.mat_filter_float.color.set(p.floatCol);
    if (matByName.mat_filter_uv_core) {
      matByName.mat_filter_uv_core.color.set(uHex);
      setDayEmissive(matByName.mat_filter_uv_core, uHex, 0.22);
      setNightEmissive(matByName.mat_filter_uv_core, uHex, 1.45);
    }
    if (matByName.mat_filter_gauge_decal) {
      setDayEmissive(matByName.mat_filter_gauge_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_filter_gauge_decal, uHex, 0.55);
    }
  });

  // 1. Primary Base Plinth & Anti-Slip Rubber Feet
  const baseProfile = [
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase, L.baseH * 0.22],
    [L.rBase, L.baseH * 0.72],
    [L.rBase * 0.90, L.baseH * 0.92],
    [L.rChamber * 1.06, L.baseH],
    [0, L.baseH]
  ];
  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile(baseProfile, 24));
  const baseMesh = markNamedPart(makeMesh('filter_base_plinth', baseGeo, matRubber));
  baseMesh.position.set(0, L.footH, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footPadGeo = makeRoundedBox(0.068 * S, L.footH + 0.012 * S, 0.068 * S, 0.012 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const pad = makeMesh(`filter_foot_pad_${i + 1}`, footPadGeo, matBody);
    pad.position.set(Math.cos(ang) * L.rBase * 0.76, (L.footH + 0.012 * S) * 0.5, Math.sin(ang) * L.rBase * 0.76);
    pad.rotation.y = -ang;
    animGroup.add(pad);
  }
  footPadGeo.dispose();

  // 2. Internal Pleated Ceramic Micro-Filter Cartridge & UV Sterilizer Ring
  const pleatPairs = [[0, 0], [L.rCore * 0.94, 0], [L.rCore * 0.94, 0.025 * S]];
  const pleatCount = 7;
  const usableH = L.chamberH - 0.065 * S;
  for (let p = 0; p < pleatCount; p++) {
    const yA = 0.032 * S + (p / pleatCount) * usableH;
    const yM = yA + (0.5 / pleatCount) * usableH;
    const yB = yA + (1.0 / pleatCount) * usableH;
    pleatPairs.push([L.rCore * 0.80, yA], [L.rCore, yM], [L.rCore * 0.80, yB]);
  }
  pleatPairs.push([L.rCore * 0.94, L.chamberH - 0.02 * S], [0, L.chamberH - 0.02 * S]);
  const coreGeo = makeLatheProfile(pleatPairs, 20);
  const coreMesh = markNamedPart(makeMesh('filter_cartridge_core', coreGeo, matCeramic));
  coreMesh.position.set(0, L.chamberBotY + 0.01 * S, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const uvRingGeo = new THREE.TorusGeometry(L.rCore * 0.98, 0.012 * S, 10, 20);
  const uvRing = markNamedPart(makeMesh('filter_uv_ring', uvRingGeo, matUvCore, false));
  uvRing.rotation.x = Math.PI * 0.5;
  uvRing.position.set(0, L.chamberBotY + L.chamberH * 0.82, 0);
  animGroup.add(uvRing);
  uvRingGeo.dispose();

  // 3. Clear Polycarbonate Filter Chamber Cylinder
  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rChamber, 0],
    [L.rChamber, L.chamberH],
    [0, L.chamberH]
  ], 24);
  const glassMesh = markNamedPart(makeMesh('filter_chamber_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.chamberBotY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 4. Upper Manifold Collar, Sculpted Pump Head & Collar Bolts
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rChamber * 1.08, 0],
    [L.rCollar, L.collarH * 0.35],
    [L.rCollar, L.collarH * 0.78],
    [L.rCollar * 0.90, L.collarH],
    [0, L.collarH]
  ], 24));
  const collarMesh = markNamedPart(makeMesh('pump_head_collar', collarGeo, matRubber));
  collarMesh.position.set(0, L.chamberTopY - 0.01 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.032 * S, 2, 2.35, 0.94));
  const headMesh = markNamedPart(makeMesh('pump_head_housing', headGeo, matBody));
  headMesh.position.set(0, L.headCenterY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 6);
  for (let b = 0; b < 4; b++) {
    const bang = (b * Math.PI * 0.5) + Math.PI * 0.25;
    const bolt = makeMesh(`collar_hex_bolt_${b + 1}`, boltGeo, matMetal);
    bolt.position.set(Math.cos(bang) * (L.rCollar - 0.016 * S), L.chamberTopY + L.collarH - 0.006 * S, Math.sin(bang) * (L.rCollar - 0.016 * S));
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // Twin Protective Side Roll-Bars framing the clear chamber
  for (const [idx, sx] of [-1, 1].entries()) {
    const barX = sx * (L.rChamber + 0.022 * S);
    makeStrutBetween(
      `chamber_rollbar_${idx === 0 ? 'r' : 'l'}`,
      [barX, L.footH + L.baseH * 0.55, 0],
      [barX, L.chamberTopY + L.collarH * 0.55, 0],
      0.012 * S,
      matMetal,
      { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
  }

  // 5. Front Dial Pressure/Purity Gauge + Status LED
  const gaugeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rGauge, 0],
    [L.rGauge, 0.026 * S],
    [L.rGauge * 0.90, 0.034 * S],
    [0, 0.034 * S]
  ], 20));
  const gaugeBezel = markNamedPart(makeMesh('filter_gauge_bezel', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(-L.headW * 0.24, L.headCenterY + 0.014 * S, L.headD * 0.5 - 0.008 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('filter_gauge_face', gaugeBezel, matGaugeDecal, [L.rGaugeFace * 1.82, L.rGaugeFace * 1.82], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
  const statusLed = makeMesh('filter_status_led', ledGeo, matUvCore, false);
  statusLed.position.set(-L.headW * 0.24, L.headCenterY - 0.042 * S, L.headD * 0.5 + 0.004 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  // Back-3/4 Spec Plate & Mounting Clip
  const backPlateGeo = makeRoundedBox(L.headW * 0.66, L.headH * 0.56, 0.016 * S, 0.006 * S, 1, 2.4);
  const backPlate = markNamedPart(makeMesh('filter_back_plate', backPlateGeo, matRubber));
  backPlate.position.set(0, L.headCenterY - 0.006 * S, -L.headD * 0.5 - 0.004 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  mountSurfaceDecal('filter_back_spec_decal', backPlate, matBackPlateDecal, [L.headW * 0.58, L.headH * 0.46], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Hero Asymmetry: +X Side Molded Lug & Anodized Carabiner Clip
  const lugGeo = makeRoundedBox(0.046 * S, 0.036 * S, 0.044 * S, 0.010 * S, 1, 2.3);
  const carryLug = makeMesh('carabiner_carry_lug', lugGeo, matRubber);
  carryLug.position.set(L.headW * 0.5 + 0.012 * S, L.headCenterY - 0.015 * S, 0);
  animGroup.add(carryLug);
  lugGeo.dispose();

  const carabOuter = [
    [-0.022 * S, 0.044 * S], [0.026 * S, 0.038 * S], [0.032 * S, -0.036 * S],
    [0.018 * S, -0.052 * S], [-0.022 * S, -0.048 * S], [-0.030 * S, 0.0]
  ];
  const carabHole = [
    [-0.011 * S, 0.030 * S], [0.014 * S, 0.026 * S], [0.018 * S, -0.024 * S],
    [0.008 * S, -0.036 * S], [-0.011 * S, -0.034 * S], [-0.016 * S, 0.0]
  ];
  const carabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(carabOuter, 0.014 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1, holes: [carabHole]
  }));
  const carabMesh = markNamedPart(makeMesh('side_carabiner_clip', carabGeo, matMetal));
  carabMesh.position.set(L.headW * 0.5 + 0.036 * S, L.headCenterY - 0.048 * S, 0);
  carabMesh.rotation.set(0, 0.25, -0.18);
  animGroup.add(carabMesh);
  carabGeo.dispose();

  // 7. Front Outlet Spout & Articulated Flip-Top Dust Cap (lid_pivot)
  const spoutX = L.headW * 0.22;
  const spoutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rSpout * 1.15, 0],
    [L.rSpout * 1.05, L.spoutLen * 0.35],
    [L.rSpout * 0.85, L.spoutLen * 0.88],
    [L.rSpout * 0.72, L.spoutLen],
    [0, L.spoutLen]
  ], 18));
  const spoutMesh = markNamedPart(makeMesh('outlet_water_spout', spoutGeo, matBrass));
  spoutMesh.rotation.x = Math.PI * 0.5;
  spoutMesh.position.set(spoutX, L.spoutY, L.headD * 0.5 - 0.012 * S);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [spoutX, L.spoutY + L.rSpout * 1.05, L.spoutFrontZ - 0.034 * S], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const knuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.048 * S, 10);
  const knuckle = makeMesh('spout_cap_knuckle', knuckleGeo, matMetal);
  knuckle.rotation.z = Math.PI * 0.5;
  lidOffset.add(knuckle);
  knuckleGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSpout * 2.25, L.rSpout * 2.25, 0.044 * S, 0.012 * S, 1, 2.4));
  const capMesh = markNamedPart(makeMesh('spout_flip_cap', capGeo, matRubber));
  capMesh.position.set(0, -L.rSpout * 1.02, 0.024 * S);
  lidOffset.add(capMesh);
  capGeo.dispose();

  const tabGeo = makeRoundedBox(0.028 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.2);
  const capTab = makeMesh('spout_cap_thumb_tab', tabGeo, matBody);
  capTab.position.set(0, -L.rSpout * 2.15, 0.026 * S);
  lidOffset.add(capTab);
  tabGeo.dispose();

  // 8. Top Piston Shaft, Rear Trunnion Clevis & Articulated Pump Lever (lever_pivot)
  const pistonBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.042 * S, 0.024 * S], [0.030 * S, 0.036 * S], [0, 0.036 * S]
  ], 16));
  const pistonBoss = makeMesh('pump_piston_boss', pistonBossGeo, matRubber);
  pistonBoss.position.set(0, L.headTopY - 0.006 * S, 0.015 * S);
  animGroup.add(pistonBoss);
  pistonBossGeo.dispose();

  makeStrutBetween(
    'pump_piston_rod',
    [0, L.headTopY + 0.012 * S, 0.015 * S],
    [0, L.leverHingeY + 0.018 * S + openAmount * 0.032 * S, 0.015 * S],
    0.014 * S,
    matMetal,
    { embed: 0.012 * S, radialSeg: 12, parent: animGroup }
  );

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.056 * S, 0.012 * S, 1, 2.4));
  const clevis = markNamedPart(makeMesh('pump_rear_clevis', clevisGeo, matMetal));
  clevis.position.set(0, L.headTopY + 0.022 * S, L.leverHingeZ);
  animGroup.add(clevis);
  clevisGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverHingeY, L.leverHingeZ], {
    role: 'pump_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_stroke_offset', { rot: [-openAmount * 0.65, 0, 0] });

  const leverLen = L.headD * 1.16;
  for (const [idx, sx] of [-1, 1].entries()) {
    makeStrutBetween(
      `pump_lever_arm_${idx === 0 ? 'r' : 'l'}`,
      [sx * 0.034 * S, 0, 0],
      [sx * 0.044 * S, 0.018 * S, leverLen],
      0.013 * S,
      matMetal,
      { embed: 0.012 * S, radialSeg: 10, parent: leverOffset }
    );
  }
  const handleLen = 0.21 * S;
  const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -handleLen * 0.5],
    [0.022 * S, -handleLen * 0.5],
    [0.028 * S, -handleLen * 0.36],
    [0.025 * S, 0],
    [0.028 * S, handleLen * 0.36],
    [0.022 * S, handleLen * 0.5],
    [0, handleLen * 0.5]
  ], 18));
  const gripMesh = markNamedPart(makeMesh('pump_lever_t_grip', gripGeo, matRubber));
  gripMesh.rotation.z = Math.PI * 0.5;
  gripMesh.position.set(0, 0.018 * S, leverLen);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  // 9. Optional Side Intake Hose, Brass Barb & Weighted Pre-Filter Strainer (structure knob)
  if (hasIntakeHose) {
    const barbY = L.footH + L.baseH * 0.54;
    const barbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.024 * S, 0.020 * S],
      [0.018 * S, 0.028 * S],
      [0.022 * S, 0.042 * S],
      [0.016 * S, 0.056 * S],
      [0, 0.056 * S]
    ], 14));
    const barbMesh = markNamedPart(makeMesh('intake_brass_barb', barbGeo, matBrass));
    barbMesh.rotation.z = Math.PI * 0.5;
    barbMesh.position.set(-L.rBase + 0.012 * S, barbY, 0);
    animGroup.add(barbMesh);
    barbGeo.dispose();

    const hosePts = [
      [-L.rBase - 0.036 * S, barbY, 0],
      [-L.rBase - 0.115 * S, barbY + 0.012 * S, -0.02 * S],
      [-L.rBase - 0.165 * S, L.rHose + 0.048 * S, 0.06 * S],
      [L.strainerX - 0.035 * S, L.strainerH + 0.055 * S, L.strainerZ - 0.04 * S],
      [L.strainerX, L.strainerH + 0.032 * S, L.strainerZ],
      [L.strainerX, L.strainerH - 0.008 * S, L.strainerZ]
    ];
    const hoseGeo = makeTaperedTube(hosePts, L.rHose, 24, 10, { profile: 'round', capEnds: true });
    const hoseMesh = markNamedPart(makeMesh('intake_braided_hose', hoseGeo, matHose));
    animGroup.add(hoseMesh);
    hoseGeo.dispose();

    const strainerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rStrainer * 0.92, 0],
      [L.rStrainer, 0.018 * S],
      [L.rStrainer * 0.88, 0.030 * S],
      [L.rStrainer * 0.92, L.strainerH * 0.78],
      [L.rStrainer * 0.72, L.strainerH * 0.90],
      [0.020 * S, L.strainerH],
      [0, L.strainerH]
    ], 18));
    const strainerMesh = markNamedPart(makeMesh('intake_prefilter_strainer', strainerGeo, matMetal));
    strainerMesh.position.set(L.strainerX, 0, L.strainerZ);
    animGroup.add(strainerMesh);
    strainerGeo.dispose();

    const floatGeo = makeLatheProfile([
      [0, 0],
      [L.rStrainer * 1.18, 0.008 * S],
      [L.rStrainer * 1.24, 0.026 * S],
      [L.rStrainer * 1.18, 0.044 * S],
      [0, 0.050 * S]
    ], 18);
    const floatCollar = markNamedPart(makeMesh('intake_float_collar', floatGeo, matFloat));
    floatCollar.position.set(L.strainerX, L.strainerH * 0.42, L.strainerZ);
    animGroup.add(floatCollar);
    floatGeo.dispose();
  }

  // 10. Strongly-Bound Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.chamberBotY + L.chamberH * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.014 * S, 0.024 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [spoutX, L.spoutY, L.spoutFrontZ + 0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_portable_water_filter',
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