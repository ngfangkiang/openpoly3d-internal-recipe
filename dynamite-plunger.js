// Asset: dynamite_plunger | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (prismatic plunger + safety toggle)
// Pivot: bottom-center | Align: bottom-only | Shading: hybrid

export const meta = {
  id: 'dynamite_plunger',
  name: 'Dynamite Plunger Detonator',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'prismatic_plunger', 'customizable_colorway'],
  sceneTags: ['dynamite', 'plunger', 'detonator', 'trigger', 'mining', 'western', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the T-handle crossbar for status indicators or hand grip cues',
    slot_1: 'Left brass binding post terminal for outgoing detonation cable',
    slot_2: 'Right brass binding post terminal for outgoing detonation cable'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_mahogany',
      options: ['vintage_mahogany', 'hazard_steel', 'mine_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.68,
      step: 0.02
    },
    hasSideSpool: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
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
      label: 'Vintage Blasting Box',
      values: { colorway: 'vintage_mahogany', accentColor: '', boxHeight: 0.54, hasSideSpool: true, pressAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mine Trigger',
      values: { colorway: 'mine_brass', accentColor: '', boxHeight: 0.42, hasSideSpool: false, pressAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Industrial Detonator',
      values: { colorway: 'hazard_steel', accentColor: '', boxHeight: 0.68, hasSideSpool: true, pressAmount: 0.8, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Armed Night Detonator',
      values: { colorway: 'hazard_steel', accentColor: '#FF3B30', boxHeight: 0.58, hasSideSpool: true, pressAmount: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Brass Field Box',
      values: { colorway: 'mine_brass', accentColor: '#FF9E2C', boxHeight: 0.60, hasSideSpool: false, pressAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dynamite_crate_cluster',
    'mining_cable_spool',
    'warning_blast_signpost',
    'ore_minecart_bumper'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_mahogany', 'hazard_steel', 'mine_brass'], 'vintage_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxHeight = clamp(options.boxHeight, 0.42, 0.68, 0.54);
  const hasSideSpool = options.hasSideSpool !== undefined ? Boolean(options.hasSideSpool) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxHeight, hasSideSpool, pressAmount, nightMode, scale: scaleVal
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
    vintage_mahogany: { body: '#8B4F2B', trim: '#3A414A', brass: '#D4A24C', grip: '#C93B4B', wire: '#2B3038', lamp: '#FF9E2C', tnt: '#C93B4B' },
    hazard_steel:     { body: '#4D5661', trim: '#2E333B', brass: '#E0AC3E', grip: '#E0483E', wire: '#252930', lamp: '#FF3B30', tnt: '#D6453A' },
    mine_brass:       { body: '#7A5430', trim: '#4A3B2E', brass: '#E3B450', grip: '#3B6E52', wire: '#302A26', lamp: '#00E5FF', tnt: '#B83838' }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_mahogany;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const boxH = boxHeight * S;
  const boxW = 0.36 * S;
  const boxD = 0.30 * S;
  const footH = 0.028 * S;
  const plinthH = 0.044 * S;
  const plinthW = boxW + 0.056 * S;
  const plinthD = boxD + 0.052 * S;
  const boxBotY = footH + plinthH;
  const boxTopY = boxBotY + boxH;
  const capH = 0.032 * S;
  const deckY = boxTopY + capH;
  const collarH = 0.068 * S;
  const stroke = Math.min(0.24 * S, boxH * 0.44);
  const plungerRestY = deckY + collarH + stroke + 0.036 * S;
  const rShaft = 0.021 * S;
  const handleHalfW = 0.175 * S;
  const rHandle = 0.028 * S;
  const handleTopLocalY = 0.042 * S + rHandle;
  const termX = boxW * 0.31;
  const termZ = boxD * 0.25;
  const rPost = 0.017 * S;
  const leverY = boxBotY + boxH * 0.72;
  const rSpool = 0.072 * S;
  const spoolX = boxW * 0.5 + 0.068 * S;
  const spoolY = boxBotY + boxH * 0.48;
  const rStick = 0.024 * S;
  const stickLen = 0.22 * S;
  const bundleX = -(boxW * 0.5 + 0.088 * S);

  const L = strictLayout({
    S, boxH, boxW, boxD, footH, plinthH, plinthW, plinthD, boxBotY, boxTopY,
    capH, deckY, collarH, stroke, plungerRestY, rShaft, handleHalfW, rHandle,
    handleTopLocalY, termX, termZ, rPost, leverY, rSpool, spoolX, spoolY,
    rStick, stickLen, bundleX, hasSideSpool
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const bodyMicro = colorway === 'hazard_steel' ? 'panel_lines' : 'wood';

  const matBody = makeMat('mat_plunger_body', 'wood_natural', {
    color: pal.body, roughness: colorway === 'hazard_steel' ? 0.52 : 0.74, metalness: colorway === 'hazard_steel' ? 0.35 : 0.03,
    microTexture: true, microKind: bodyMicro, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_plunger_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_plunger_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_plunger_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_plunger_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matWire = makeMat('mat_plunger_wire', 'secondary_trim', {
    color: pal.wire, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matTnt = makeMat('mat_plunger_tnt', 'primary_surface', {
    color: pal.tnt, roughness: 0.58, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matFuse = makeMat('mat_plunger_fuse', 'cloth_accent', {
    color: '#E2C285', roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'woven_basket'
  });
  const matLamp = makeMat('mat_plunger_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.12,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.22,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_plunger_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_mahogany;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_plunger_body) matByName.mat_plunger_body.color.set(p.body);
    if (matByName.mat_plunger_trim) matByName.mat_plunger_trim.color.set(p.trim);
    if (matByName.mat_plunger_brass) matByName.mat_plunger_brass.color.set(p.brass);
    if (matByName.mat_plunger_grip) matByName.mat_plunger_grip.color.set(p.grip);
    if (matByName.mat_plunger_wire) matByName.mat_plunger_wire.color.set(p.wire);
    if (matByName.mat_plunger_tnt) matByName.mat_plunger_tnt.color.set(p.tnt);
    if (matByName.mat_plunger_lamp) {
      matByName.mat_plunger_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_plunger_lamp, lHex, 0.22);
      setNightEmissive(matByName.mat_plunger_lamp, lHex, 1.45);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.034 * S, L.footH * 0.65], [0.026 * S, L.footH], [0, L.footH]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plunger_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWire);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.048 * S), 0, sz * (L.plinthD * 0.5 - 0.044 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.94
  }));
  const plinthMesh = markNamedPart(makeMesh('plunger_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bodyGeo = makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.022 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.94
  });
  const bodyMesh = markNamedPart(makeMesh('plunger_box_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.boxBotY + L.boxH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.98, L.capH, L.boxD * 0.98, 0.011 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.96
  }));
  const topCap = markNamedPart(makeMesh('plunger_top_deck', topCapGeo, matTrim));
  topCap.position.set(0, L.boxTopY + L.capH * 0.5, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.boxH * 0.94, 0.036 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const strap = makeMesh(`box_corner_strap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, strapGeo, matBrass);
      strap.position.set(sx * (L.boxW * 0.5 - 0.010 * S), L.boxBotY + L.boxH * 0.49, sz * (L.boxD * 0.5 - 0.010 * S));
      animGroup.add(strap);

      for (const [ryIdx, ryFrac] of [0.16, 0.50, 0.84].entries()) {
        const rivet = makeMesh(`box_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ryIdx + 1}`, rivetGeo, matBrass);
        rivet.position.set(
          sx * (L.boxW * 0.5 - 0.004 * S),
          L.boxBotY + L.boxH * ryFrac,
          sz * (L.boxD * 0.5 + 0.009 * S)
        );
        animGroup.add(rivet);
      }
    }
  }
  strapGeo.dispose();
  rivetGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.062 * S, 0],
    [0.060 * S, 0.014 * S],
    [0.044 * S, 0.022 * S],
    [0.042 * S, L.collarH * 0.72],
    [0.048 * S, L.collarH * 0.84],
    [0.046 * S, L.collarH],
    [0, L.collarH]
  ], lodSeg(16, 12));
  const collarMesh = markNamedPart(makeMesh('plunger_guide_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.deckY - 0.006 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`collar_bolt_${i + 1}`, boltGeo, matSteel);
    bolt.position.set(Math.cos(ang) * 0.048 * S, L.deckY + 0.014 * S, Math.sin(ang) * 0.048 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.45, 0],
    [L.rPost * 1.45, 0.014 * S],
    [L.rPost * 0.78, 0.016 * S],
    [L.rPost * 0.78, 0.042 * S],
    [L.rPost * 1.25, 0.046 * S],
    [L.rPost * 1.25, 0.066 * S],
    [L.rPost * 0.65, 0.074 * S],
    [0, 0.074 * S]
  ], lodSeg(14, 10));
  const insulatorGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.85, 0], [L.rPost * 1.75, 0.016 * S], [0, 0.016 * S]
  ], lodSeg(12, 8));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const ins = makeMesh(`terminal_insulator_${sideTag}`, insulatorGeo, matWire);
    ins.position.set(sx * L.termX, L.deckY - 0.004 * S, L.termZ);
    animGroup.add(ins);

    const post = markNamedPart(makeMesh(`terminal_post_${sideTag}`, postGeo, matBrass));
    post.position.set(sx * L.termX, L.deckY + 0.010 * S, L.termZ);
    animGroup.add(post);
  }
  postGeo.dispose();
  insulatorGeo.dispose();

  const frontPlateGeo = makeRecessedPanel(L.boxW * 0.72, L.boxH * 0.28, 0.028 * S, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const frontPlate = markNamedPart(makeMesh('front_control_bezel', frontPlateGeo, matTrim));
  frontPlate.position.set(0, L.boxBotY + L.boxH * 0.72, L.boxD * 0.5 + 0.008 * S);
  animGroup.add(frontPlate);
  frontPlateGeo.dispose();

  const lampBezelGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.026 * S, 0.016 * S], [0.020 * S, 0.020 * S], [0, 0.020 * S]
  ], lodSeg(14, 10));
  const lampBezel = makeMesh('armed_lamp_bezel', lampBezelGeo, matBrass);
  lampBezel.rotation.x = Math.PI / 2;
  lampBezel.position.set(-L.boxW * 0.16, L.leverY, L.boxD * 0.5 + 0.012 * S);
  animGroup.add(lampBezel);
  lampBezelGeo.dispose();

  const lampCoreGeo = new THREE.SphereGeometry(0.016 * S, 12, 10);
  const lampCore = markNamedPart(makeMesh('armed_lamp_core', lampCoreGeo, matLamp, false));
  lampCore.position.set(-L.boxW * 0.16, L.leverY, L.boxD * 0.5 + 0.028 * S);
  animGroup.add(lampCore);
  lampCoreGeo.dispose();

  const lampGlassGeo = new THREE.SphereGeometry(0.021 * S, 12, 10);
  const lampGlass = makeMesh('armed_lamp_glass', lampGlassGeo, matGlass, false);
  lampGlass.position.set(-L.boxW * 0.16, L.leverY, L.boxD * 0.5 + 0.029 * S);
  animGroup.add(lampGlass);
  lampGlassGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.boxW * 0.16, L.leverY, L.boxD * 0.5 + 0.018 * S], {
    role: 'safety_toggle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: pressAmount
  }));
  const leverAngle = (pressAmount > 0.2 || nightMode) ? -0.45 : 0.45;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_toggle_offset', { rot: [leverAngle, 0, 0] });

  const leverStemGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.008 * S, 0.012 * S], [0.006 * S, 0.052 * S], [0, 0.052 * S]
  ], 10);
  const leverStem = makeMesh('safety_lever_stem', leverStemGeo, matSteel);
  leverStem.rotation.x = Math.PI / 2;
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  const leverKnob = markNamedPart(makeMesh('safety_lever_knob', leverKnobGeo, matGrip));
  leverKnob.position.set(0, 0, 0.054 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const matDangerDecal = makeCanvasDecal('mat_danger_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8B838';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    const stripe = 22;
    for (let x = -h; x < w + h; x += stripe * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripe, 0);
      ctx2d.lineTo(x + stripe - 20, 20);
      ctx2d.lineTo(x - 20, 20);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 20);
      ctx2d.lineTo(x + stripe, h - 20);
      ctx2d.lineTo(x + stripe - 20, h);
      ctx2d.lineTo(x - 20, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(14, 24, w - 28, h - 48);
    ctx2d.strokeStyle = '#E8B838';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 28, w - 36, h - 56);
    ctx2d.fillStyle = '#FF4D3D';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DANGER', w * 0.5, h * 0.44, w - 52);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('BLAST TRIGGER', w * 0.5, h * 0.68, w - 52);
  }, { width: 256, height: 160, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('front_danger_plaque', bodyMesh, matDangerDecal, [L.boxW * 0.66, L.boxH * 0.34], {
    face: '+z',
    offsetUV: [0, -L.boxH * 0.14],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const rearHatchGeo = makeRecessedPanel(L.boxW * 0.68, L.boxH * 0.52, 0.024 * S, 0.022 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('rear_service_hatch', rearHatchGeo, matTrim));
  rearHatch.position.set(0, L.boxBotY + L.boxH * 0.50, -(L.boxD * 0.5 + 0.006 * S));
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const matSerialDecal = makeCanvasDecal('mat_serial_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL MK-IV', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#E8DFC8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('50-CAP MAGNETO', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.35 });
  mountSurfaceDecal('rear_serial_plate', rearHatch, matSerialDecal, [L.boxW * 0.48, L.boxH * 0.22], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const carryGeo = makeTaperedTube([
    [-(L.boxW * 0.5 - 0.012 * S), L.boxBotY + L.boxH * 0.62, -0.055 * S],
    [-(L.boxW * 0.5 + 0.036 * S), L.boxBotY + L.boxH * 0.58, -0.032 * S],
    [-(L.boxW * 0.5 + 0.040 * S), L.boxBotY + L.boxH * 0.56, 0.032 * S],
    [-(L.boxW * 0.5 - 0.012 * S), L.boxBotY + L.boxH * 0.62, 0.055 * S]
  ], 0.011 * S, lodSeg(14, 10), 8, { profile: 'strap', aspect: 1.4 });
  const carryHandle = markNamedPart(makeMesh('side_carry_handle', carryGeo, matWire));
  animGroup.add(carryHandle);
  carryGeo.dispose();

  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, L.plungerRestY, 0], {
    role: 'plunger_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-L.stroke, 0] },
    defaultOpenRatio: pressAmount
  }));
  const plungerSlideOffset = makeOffsetGroup(plungerPivot, 'plunger_slide_offset', [0, 0, 0], [0, -pressAmount * L.stroke, 0]);

  const shaftLen = L.stroke + 0.14 * S;
  const shaftGeo = makeLatheProfile([
    [0, -shaftLen],
    [L.rShaft, -shaftLen],
    [L.rShaft, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(14, 10));
  const shaftMesh = markNamedPart(makeMesh('plunger_rack_shaft', shaftGeo, matSteel));
  plungerSlideOffset.add(shaftMesh);
  shaftGeo.dispose();

  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.012 * S, 0.014 * S, 0.0025 * S, 1, 2.8));
  for (let ti = 0; ti < 6; ti++) {
    const ty = -0.035 * S - ti * (L.stroke * 0.16);
    const tooth = makeMesh(`plunger_rack_tooth_${ti + 1}`, toothGeo, matTrim);
    tooth.position.set(0, ty, L.rShaft + 0.003 * S);
    plungerSlideOffset.add(tooth);
  }
  toothGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.048 * S, -0.006 * S],
    [0.048 * S, -0.006 * S],
    [0.056 * S, 0.046 * S],
    [-0.056 * S, 0.046 * S]
  ], 0.052 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  const yokeMesh = markNamedPart(makeMesh('plunger_t_yoke', yokeGeo, matBrass));
  yokeMesh.position.set(0, 0.004 * S, 0);
  plungerSlideOffset.add(yokeMesh);
  yokeGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, -L.handleHalfW],
    [L.rHandle * 0.85, -L.handleHalfW],
    [L.rHandle * 1.12, -L.handleHalfW + 0.018 * S],
    [L.rHandle * 0.96, -L.handleHalfW + 0.045 * S],
    [L.rHandle * 1.04, 0],
    [L.rHandle * 0.96, L.handleHalfW - 0.045 * S],
    [L.rHandle * 1.12, L.handleHalfW - 0.018 * S],
    [L.rHandle * 0.85, L.handleHalfW],
    [0, L.handleHalfW]
  ], lodSeg(16, 12));
  const handleMesh = markNamedPart(makeMesh('plunger_t_handle', handleGeo, matGrip));
  handleMesh.rotation.z = Math.PI * 0.5;
  handleMesh.position.set(0, 0.042 * S, 0);
  plungerSlideOffset.add(handleMesh);
  handleGeo.dispose();

  const endCapGeo = makeLatheProfile([
    [0, 0], [L.rHandle * 1.08, 0], [L.rHandle * 1.02, 0.016 * S], [L.rHandle * 0.65, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(12, 8));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`plunger_handle_cap_${tag}`, endCapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.handleHalfW - 0.006 * S), 0.042 * S, 0);
    plungerSlideOffset.add(cap);
  }
  endCapGeo.dispose();

  if (L.hasSideSpool) {
    const bracketTop = makeStrutBetween(
      'spool_bracket_upper',
      [L.boxW * 0.5 - 0.015 * S, L.spoolY + 0.048 * S, 0],
      [L.spoolX + 0.018 * S, L.spoolY + 0.008 * S, 0],
      0.012 * S,
      matTrim,
      { parent: animGroup }
    );
    const bracketBot = makeStrutBetween(
      'spool_bracket_lower',
      [L.boxW * 0.5 - 0.015 * S, L.spoolY - 0.048 * S, 0],
      [L.spoolX + 0.018 * S, L.spoolY - 0.008 * S, 0],
      0.012 * S,
      matTrim,
      { parent: animGroup }
    );
    bracketTop.castShadow = true;
    bracketBot.castShadow = true;

    const spoolGeo = makeLatheProfile([
      [0, -0.036 * S],
      [L.rSpool, -0.036 * S],
      [L.rSpool, -0.024 * S],
      [L.rSpool * 0.52, -0.022 * S],
      [L.rSpool * 0.52, 0.022 * S],
      [L.rSpool, 0.024 * S],
      [L.rSpool, 0.036 * S],
      [0, 0.036 * S]
    ], lodSeg(16, 10));
    const spoolMesh = markNamedPart(makeMesh('side_wire_spool', spoolGeo, matBrass));
    spoolMesh.rotation.z = Math.PI * 0.5;
    spoolMesh.position.set(L.spoolX, L.spoolY, 0);
    animGroup.add(spoolMesh);
    spoolGeo.dispose();

    const coilGeo = makeLatheProfile([
      [0, -0.023 * S], [L.rSpool * 0.86, -0.023 * S], [L.rSpool * 0.90, 0], [L.rSpool * 0.86, 0.023 * S], [0, 0.023 * S]
    ], lodSeg(14, 10));
    const coilMesh = makeMesh('side_wire_coil', coilGeo, matWire);
    coilMesh.rotation.z = Math.PI * 0.5;
    coilMesh.position.set(L.spoolX, L.spoolY, 0);
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const leadWireLGeo = makeTaperedTube([
      [L.spoolX, L.spoolY + L.rSpool * 0.72, 0.012 * S],
      [L.spoolX + 0.018 * S, L.deckY + 0.02 * S, L.termZ * 0.65],
      [L.termX + 0.025 * S, L.deckY + 0.056 * S, L.termZ],
      [L.termX, L.deckY + 0.036 * S, L.termZ]
    ], 0.0065 * S, lodSeg(14, 10), 6);
    const leadWireL = makeMesh('detonator_lead_wire_l', leadWireLGeo, matWire);
    animGroup.add(leadWireL);
    leadWireLGeo.dispose();

    const leadWireRGeo = makeTaperedTube([
      [L.spoolX, L.spoolY + L.rSpool * 0.68, -0.014 * S],
      [L.spoolX - 0.012 * S, L.deckY + 0.032 * S, -0.02 * S],
      [0.01 * S, L.deckY + 0.048 * S, L.termZ + 0.045 * S],
      [-L.termX, L.deckY + 0.036 * S, L.termZ]
    ], 0.0065 * S, lodSeg(16, 10), 6);
    const leadWireR = makeMesh('detonator_lead_wire_r', leadWireRGeo, matWire);
    animGroup.add(leadWireR);
    leadWireRGeo.dispose();

    const stickGeo = makeLatheProfile([
      [0, -L.stickLen * 0.5],
      [L.rStick * 0.92, -L.stickLen * 0.5],
      [L.rStick, -L.stickLen * 0.44],
      [L.rStick, L.stickLen * 0.44],
      [L.rStick * 0.92, L.stickLen * 0.5],
      [0, L.stickLen * 0.5]
    ], lodSeg(12, 8));
    const stickPositions = [
      [L.bundleX - L.rStick * 1.02, L.rStick, 0.02 * S],
      [L.bundleX + L.rStick * 1.02, L.rStick, 0.02 * S],
      [L.bundleX, L.rStick + L.rStick * Math.sqrt(3), 0.02 * S]
    ];
    for (const [idx, [sx, sy, sz]] of stickPositions.entries()) {
      const stick = makeMesh(`side_dynamite_stick_${idx + 1}`, stickGeo, matTnt);
      stick.rotation.x = Math.PI * 0.5;
      stick.position.set(sx, sy, sz);
      animGroup.add(stick);
    }
    stickGeo.dispose();

    const bandY = L.rStick * 1.55;
    for (const [bIdx, bz] of [[1, -0.048 * S], [2, 0.088 * S]]) {
      const bandPts = [
        [L.bundleX - L.rStick * 2.15, L.rStick * 0.55, bz],
        [L.bundleX + L.rStick * 2.15, L.rStick * 0.55, bz],
        [L.bundleX + L.rStick * 1.25, L.rStick * 2.95, bz],
        [L.bundleX, L.rStick * 3.72, bz],
        [L.bundleX - L.rStick * 1.25, L.rStick * 2.95, bz]
      ];
      const bandGeo = makeTaperedTube(bandPts, 0.007 * S, 16, 6, { closed: true, profile: 'strap', aspect: 1.8 });
      const bandMesh = makeMesh(`side_bundle_strap_${bIdx}`, bandGeo, matWire);
      animGroup.add(bandMesh);
      bandGeo.dispose();
    }

    const fuseGeo = makeTaperedTube([
      [L.bundleX, bandY + 0.012 * S, 0.02 * S + L.stickLen * 0.48],
      [L.bundleX - 0.018 * S, bandY + 0.048 * S, 0.02 * S + L.stickLen * 0.62],
      [L.bundleX + 0.022 * S, bandY + 0.024 * S, 0.02 * S + L.stickLen * 0.76]
    ], 0.0045 * S, 10, 6);
    const fuseMesh = makeMesh('side_bundle_fuse', fuseGeo, matFuse);
    animGroup.add(fuseMesh);
    fuseGeo.dispose();
  }

  addSocket('top_stack', plungerSlideOffset, [0, L.handleTopLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.termX, L.deckY + 0.056 * S, L.termZ], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.termX, L.deckY + 0.056 * S, L.termZ], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_plunger_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(plungerSlideOffset, {
    name: 'col_plunger_handle',
    type: 'box',
    parentNode: plungerSlideOffset,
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