// Asset: warm_incubator_box | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Tabletop/floor warm egg & specimen incubator with hollow recessed chamber,
// hinged clear vaulted canopy, glowing ceramic heat emitters, digital thermostat, and top humidity dial.

export const meta = {
  id: 'warm_incubator_box',
  name: 'Warm Incubator Box',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['incubator', 'warm', 'egg', 'hatchery', 'crafting', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside warm nesting chamber for eggs, seedlings, or glowing specimens',
    top_stack: 'Top crown of closed canopy hood for stacking small jars or notebooks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cozy_cream',
      options: ['cozy_cream', 'farmhouse_oak', 'clinical_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 1.02,
      step: 0.04
    },
    eggCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 0,
      max: 6,
      step: 1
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
      label: 'Cozy Cream Hatcher',
      values: { colorway: 'cozy_cream', accentColor: '', boxWidth: 0.78, eggCount: 3, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Incubator',
      values: { colorway: 'clinical_mint', accentColor: '', boxWidth: 0.62, eggCount: 0, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Farmhouse Brooder',
      values: { colorway: 'farmhouse_oak', accentColor: '', boxWidth: 1.02, eggCount: 6, openAmount: 0.55, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Warmth Glow',
      values: { colorway: 'cozy_cream', accentColor: '#FF9E2C', boxWidth: 0.82, eggCount: 4, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Clinical Bio-Box',
      values: { colorway: 'clinical_mint', accentColor: '#00E5FF', boxWidth: 0.94, eggCount: 2, openAmount: 0.25, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'speckled_hatching_egg',
    'brass_heat_lamp_stand',
    'wooden_feed_scoop',
    'glass_humidity_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cozy_cream', 'farmhouse_oak', 'clinical_mint'], 'cozy_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.62, 1.02, 0.78);
  const eggCount = clampInt(options.eggCount, 0, 6, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, eggCount, openAmount, nightMode, scale: scaleVal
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
    cozy_cream:    { body: '#F3E7D3', trim: '#D49A48', dark: '#4A3B32', rubber: '#3B3430', bed: '#E4C484', egg: '#FFF5E4', glass: '#B8E4F8', glow: '#FF9E2C' },
    farmhouse_oak: { body: '#A46F42', trim: '#C98544', dark: '#3E332C', rubber: '#2F2A28', bed: '#D9B675', egg: '#F7E7CE', glass: '#C6E7F5', glow: '#FF8C24' },
    clinical_mint: { body: '#DCEEE8', trim: '#9FB4C4', dark: '#394652', rubber: '#2E353E', bed: '#D6E2DC', egg: '#F8FBFA', glass: '#A8E2FF', glow: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.cozy_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.30 * S;
  const baseD = 0.56 * S;
  const wallT = 0.052 * S;
  const footH = 0.042 * S;
  const cavityDepth = baseH * 0.68;
  const cavityFloorY = footH + baseH - cavityDepth;
  const lidH = 0.20 * S;
  const archH = 0.085 * S;
  const hoodH = 0.072 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rEgg = 0.048 * S;
  const rKnob = 0.022 * S;
  const rTube = 0.011 * S;
  const rBulb = 0.028 * S;
  const rDial = 0.046 * S;
  const rHandle = 0.012 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, wallT, footH,
    cavityDepth, cavityFloorY, lidH, archH, hoodH,
    lidHingeY, lidHingeZ, rEgg, rKnob, rTube, rBulb, rDial, rHandle,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.35),
    eggCount
  });

  const matBody = makeMat('mat_inc_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'farmhouse_oak' ? 0.68 : 0.44,
    metalness: 0.04,
    microTexture: colorway === 'farmhouse_oak',
    microKind: colorway === 'farmhouse_oak' ? 'wood' : 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_inc_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_inc_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_inc_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBed = makeMat('mat_inc_bedding', 'cloth_accent', {
    color: pal.bed, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matEgg = makeMat('mat_inc_egg', 'organic_skin', {
    color: pal.egg, roughness: 0.50, metalness: 0.02
  });
  const matGlass = makeMat('mat_inc_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matHeatGlow = makeMat('mat_inc_heat_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_inc_thermostat_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3C5264';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#9FB7C9';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('THERMO-WARM', 26, 46, w - 160);

    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('OK', w - 28, 46, 80);

    ctx2d.fillStyle = '#FFB347';
    ctx2d.font = 'bold 78px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('37.5°C', 26, 136, w - 175);

    ctx2d.fillStyle = '#7CE0FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('62%', w - 26, 118, 120);
    ctx2d.fillStyle = '#9FB7C9';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('HUMIDITY', w - 26, 146, 120);

    for (let i = 0; i < 8; i++) {
      ctx2d.fillStyle = i < 6 ? '#FF9E2C' : '#324250';
      ctx2d.fillRect(26 + i * 56, 178, 44, 42);
    }
  }, {
    width: 512, height: 256,
    transparent: false,
    roughness: 0.20, metalness: 0.08,
    emissive: '#FFB347', emissiveIntensity: nightMode ? 0.95 : 0.25,
    dayEmissive: '#FFB347', dayEmissiveIntensity: 0.25,
    nightEmissive: '#FFB347', nightEmissiveIntensity: 0.95
  });

  const matTopDialDecal = makeCanvasDecal('mat_inc_humidity_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FAF3E3';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#4A3B32';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, -Math.PI * 0.8, -Math.PI * 0.15);
    ctx2d.stroke();

    for (let i = 0; i < 9; i++) {
      const a = -Math.PI * 1.15 + (i / 8) * Math.PI * 1.3;
      ctx2d.strokeStyle = '#3B3430';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.28, cy + Math.sin(a) * h * 0.28);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.39, cy + Math.sin(a) * h * 0.39);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#D93B3B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.22, cy - h * 0.20);
    ctx2d.stroke();

    ctx2d.fillStyle = '#3B3430';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#4A3B32';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('WARM', cx, cy + h * 0.27, w * 0.56);
  }, {
    width: 256, height: 256,
    clipCircle: true,
    roughness: 0.26, metalness: 0.06
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cozy_cream;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_inc_body) matByName.mat_inc_body.color.set(p.body);
    if (matByName.mat_inc_trim) matByName.mat_inc_trim.color.set(p.trim);
    if (matByName.mat_inc_dark) matByName.mat_inc_dark.color.set(p.dark);
    if (matByName.mat_inc_rubber) matByName.mat_inc_rubber.color.set(p.rubber);
    if (matByName.mat_inc_bedding) matByName.mat_inc_bedding.color.set(p.bed);
    if (matByName.mat_inc_egg) matByName.mat_inc_egg.color.set(p.egg);
    if (matByName.mat_inc_glass) matByName.mat_inc_glass.color.set(p.glass);
    if (matByName.mat_inc_heat_glow) {
      matByName.mat_inc_heat_glow.color.set(gHex);
      setDayEmissive(matByName.mat_inc_heat_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_inc_heat_glow, gHex, 1.40);
    }
    if (matByName.mat_inc_thermostat_screen) {
      setDayEmissive(matByName.mat_inc_thermostat_screen, '#FFB347', 0.25);
      setNightEmissive(matByName.mat_inc_thermostat_screen, '#FFB347', 0.95);
    }
  });

  // 1. Primary Hollow Incubator Base
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('incubator_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.020 * S, 0.044 * S, L.baseD + 0.020 * S, 0.012 * S, 2, L.smoothness));
  const skirtMesh = makeMesh('incubator_lower_skirt', skirtGeo, matTrim);
  skirtMesh.position.set(0, L.footH + 0.028 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, L.footH * 0.35],
    [0.038 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 14);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.baseH * 0.78, 0.046 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`incubator_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.068 * S), 0, sz * (L.baseD * 0.5 - 0.068 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`incubator_bumper_${tag}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.56, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`incubator_rivet_${tag}`, rivetGeo, matDark);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.84, sz * (L.baseD * 0.5 + 0.012 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); bumperGeo.dispose(); rivetGeo.dispose();

  // 2. Front Thermostat Console, Knobs, LED & Catch Plate (+Z)
  const panelW = Math.min(L.baseW * 0.58, 0.44 * S);
  const panelH = L.baseH * 0.58;
  const panelD = 0.036 * S;
  const consoleGeo = makeRecessedPanel(panelW, panelH, panelD, 0.020 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('thermostat_console', consoleGeo, matDark));
  consoleMesh.position.set(-0.04 * S, L.footH + L.baseH * 0.56, L.baseD * 0.5 + panelD * 0.5 - 0.008 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  mountSurfaceDecal('thermostat_screen_decal', consoleMesh, matScreenDecal, [panelW * 0.78, panelH * 0.68], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob, 0], [L.rKnob, 0.018 * S],
    [L.rKnob * 0.82, 0.026 * S], [0, 0.026 * S]
  ], 14);
  for (const [ki, ky] of [[1, 0.68], [2, 0.42]]) {
    const knob = markNamedPart(makeMesh(`thermostat_knob_${ki}`, knobGeo, matTrim));
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(panelW * 0.5 + 0.026 * S, L.footH + L.baseH * ky, L.baseD * 0.5 - 0.004 * S);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.014 * S, 0.012 * S], [0, 0.012 * S]
  ], 10);
  const ledBezel = makeMesh('status_led_bezel', ledBezelGeo, matDark);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(panelW * 0.5 + 0.026 * S, L.footH + L.baseH * 0.84, L.baseD * 0.5 - 0.004 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGem = makeMesh('status_led_core', new THREE.SphereGeometry(0.011 * S, 10, 8), matHeatGlow, false);
  ledGem.position.set(panelW * 0.5 + 0.026 * S, L.footH + L.baseH * 0.84, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(ledGem);

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const catchPlate = markNamedPart(makeMesh('front_latch_catch', catchGeo, matTrim));
  catchPlate.position.set(0, L.lidHingeY - 0.022 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(catchPlate);
  catchGeo.dispose();

  // 3. Side Carry Handles & Louvered Vents (±X)
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.6));
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, 0.14 * S, 0.003 * S, 1, 2.4));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const xWall = sx * (L.baseW * 0.5);
    const yHandle = L.footH + L.baseH * 0.68;

    for (const sz of [-1, 1]) {
      const boss = makeMesh(`handle_boss_${sideTag}_${sz > 0 ? 'f' : 'b'}`, bossGeo, matDark);
      boss.position.set(xWall + sx * 0.006 * S, yHandle, sz * 0.095 * S);
      animGroup.add(boss);
    }

    const handlePts = [
      [xWall - sx * 0.006 * S, yHandle, -0.095 * S],
      [xWall + sx * 0.052 * S, yHandle - 0.006 * S, -0.078 * S],
      [xWall + sx * 0.056 * S, yHandle - 0.012 * S, 0],
      [xWall + sx * 0.052 * S, yHandle - 0.006 * S, 0.078 * S],
      [xWall - sx * 0.006 * S, yHandle, 0.095 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, L.rHandle, 16, 10, { profile: 'round' });
    const handleMesh = markNamedPart(makeMesh(`side_carry_handle_${sideTag}`, handleGeo, matTrim));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const ventGeo = makeRecessedPanel(0.028 * S, 0.092 * S, 0.19 * S, 0.016 * S, 0.014 * S, 0.006 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const ventMesh = makeMesh(`side_intake_vent_${sideTag}`, ventGeo, matDark);
    ventMesh.position.set(xWall + sx * 0.006 * S, L.footH + L.baseH * 0.34, 0);
    animGroup.add(ventMesh);
    ventGeo.dispose();

    for (const [li, ly] of [[1, -0.018 * S], [2, 0.018 * S]]) {
      const louver = makeMesh(`side_vent_louver_${sideTag}_${li}`, louverGeo, matTrim);
      louver.position.set(xWall + sx * 0.014 * S, L.footH + L.baseH * 0.34 + ly, 0);
      animGroup.add(louver);
    }
  }
  bossGeo.dispose(); louverGeo.dispose();

  // 4. Back-3/4 Details: Rear Exhaust Grille, Hinge Knuckles & Power Cord Inlet (-Z)
  const rearVentGeo = makeRecessedPanel(L.baseW * 0.44, 0.11 * S, 0.028 * S, 0.016 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('rear_exhaust_grille', rearVentGeo, matDark));
  rearVent.position.set(-L.baseW * 0.12, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const powerBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const powerBox = markNamedPart(makeMesh('rear_power_inlet', powerBoxGeo, matRubber));
  powerBox.position.set(L.baseW * 0.24, L.footH + L.baseH * 0.44, -L.baseD * 0.5 - 0.008 * S);
  animGroup.add(powerBox);
  powerBoxGeo.dispose();

  const cordPts = [
    [L.baseW * 0.24, L.footH + L.baseH * 0.44, -L.baseD * 0.5 - 0.012 * S],
    [L.baseW * 0.24, L.footH + L.baseH * 0.36, -L.baseD * 0.5 - 0.056 * S],
    [L.baseW * 0.21, L.footH + 0.038 * S, -L.baseD * 0.5 - 0.068 * S],
    [L.baseW * 0.15, 0.014 * S, -L.baseD * 0.5 - 0.052 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, [0.014 * S, 0.010 * S, 0.009 * S, 0.009 * S], 14, 8, { profile: 'round' });
  const cordMesh = makeMesh('rear_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const knuckleGeo = makeLatheProfile([
    [0, -0.042 * S], [0.018 * S, -0.042 * S], [0.018 * S, 0.042 * S], [0, 0.042 * S]
  ], 12);
  for (const [hi, hx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const knuckle = makeMesh(`rear_hinge_knuckle_${hi}`, knuckleGeo, matDark);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 5. Interior Chamber: Warm Grate, Cozy Nest Bedding, Heat Emitters & Eggs
  const innerW = L.baseW - L.wallT * 2.15;
  const innerD = L.baseD - L.wallT * 2.15;

  const grateGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW, 0.022 * S, innerD, 0.006 * S, 1, 2.6));
  const grateMesh = makeMesh('interior_warm_grate', grateGeo, matDark);
  grateMesh.position.set(0, L.cavityFloorY + 0.011 * S, 0);
  animGroup.add(grateMesh);
  grateGeo.dispose();

  const bedGeo = makeSmoothBlob(Math.min(innerW, innerD) * 0.40, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.2,
    scaleX: (innerW * 0.44) / (Math.min(innerW, innerD) * 0.40),
    scaleY: 0.28,
    scaleZ: (innerD * 0.42) / (Math.min(innerW, innerD) * 0.40),
    seed: 19
  });
  const bedMesh = markNamedPart(makeMesh('interior_nest_bedding', bedGeo, matBed));
  bedMesh.position.set(0, L.cavityFloorY + 0.046 * S, 0);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  // Twin side ceramic heat emitters inside chamber walls
  const heaterLen = innerD * 0.72;
  const heaterGeo = makeLatheProfile([
    [0, -heaterLen * 0.5], [L.rTube, -heaterLen * 0.5],
    [L.rTube, heaterLen * 0.5], [0, heaterLen * 0.5]
  ], 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (innerW * 0.5 - 0.020 * S);
    const hy = L.lidHingeY - 0.052 * S;
    const tube = markNamedPart(makeMesh(`heat_emitter_tube_${tag}`, heaterGeo, matHeatGlow, false));
    tube.rotation.x = Math.PI * 0.5;
    tube.position.set(hx, hy, 0);
    animGroup.add(tube);

    for (const sz of [-1, 1]) {
      const hz = sz * (heaterLen * 0.42);
      makeStrutBetween(`heat_emitter_bracket_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [sx * (innerW * 0.5 + 0.014 * S), hy, hz],
        [hx, hy, hz],
        0.008 * S, matDark, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  heaterGeo.dispose();

  // Incubating Eggs (structure knob: 0..6)
  if (L.eggCount > 0) {
    const eggGeo = makeLatheProfile([
      [0, 0],
      [L.rEgg * 0.52, L.rEgg * 0.14],
      [L.rEgg * 0.94, L.rEgg * 0.52],
      [L.rEgg * 1.00, L.rEgg * 0.96],
      [L.rEgg * 0.86, L.rEgg * 1.50],
      [L.rEgg * 0.54, L.rEgg * 1.98],
      [0, L.rEgg * 2.24]
    ], 14);

    const cols = L.eggCount <= 3 ? L.eggCount : Math.ceil(L.eggCount / 2);
    const rows = L.eggCount <= 3 ? 1 : 2;
    const spanX = Math.min(innerW * 0.66, (cols - 1) * (L.rEgg * 2.45));
    const spanZ = rows > 1 ? Math.min(innerD * 0.48, L.rEgg * 2.55) : 0;

    for (let i = 0; i < L.eggCount; i++) {
      const row = rows > 1 ? Math.floor(i / cols) : 0;
      const colCountInRow = rows > 1 && row === 1 ? L.eggCount - cols : cols;
      const col = rows > 1 && row === 1 ? i - cols : i;
      const rowSpanX = colCountInRow > 1 ? Math.min(spanX, (colCountInRow - 1) * (L.rEgg * 2.45)) : 0;
      const ex = colCountInRow > 1 ? -rowSpanX * 0.5 + (col / (colCountInRow - 1)) * rowSpanX : 0;
      const ez = rows > 1 ? (row === 0 ? -spanZ * 0.5 : spanZ * 0.5) : 0;

      const egg = makeMesh(`incubating_egg_${i + 1}`, eggGeo, matEgg);
      egg.position.set(ex, L.cavityFloorY + 0.058 * S, ez);
      egg.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
      animGroup.add(egg);
    }
    eggGeo.dispose();
  }

  // 6. Hinged Clear Vaulted Canopy Lid (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const gasketGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.baseW * 0.99, 0.028 * S, L.baseD * 0.99, 0.036 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' }));
  const gasketMesh = markNamedPart(makeMesh('lid_rim_gasket', gasketGeo, matRubber));
  gasketMesh.position.set(0, 0.014 * S, L.baseD * 0.5);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const domeGeo = makeVaultedChestBox(
    L.baseW * 0.95, L.baseW * 0.88, L.lidH,
    L.baseD * 0.95, L.baseD * 0.88, L.archH,
    { hollow: true, wallThickness: 0.022 * S }
  );
  const lidDome = markNamedPart(makeMesh('lid_clear_dome', domeGeo, matGlass, false));
  lidDome.position.set(0, 0.022 * S + L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidDome);
  domeGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * S, 0.046 * S, L.lidH + 0.012 * S,
    L.baseD * 0.97, L.baseD * 0.90, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const [ri, rx] of [[1, -L.baseW * 0.32], [2, L.baseW * 0.32]]) {
    const rib = makeMesh(`lid_frame_rib_${ri}`, ribGeo, matTrim);
    rib.position.set(rx, 0.022 * S + L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Lid Front Lift Handle & Hasp
  const lidHandlePts = [
    [-0.085 * S, 0.056 * S, L.baseD - 0.004 * S],
    [-0.072 * S, 0.052 * S, L.baseD + 0.046 * S],
    [0, 0.050 * S, L.baseD + 0.052 * S],
    [0.072 * S, 0.052 * S, L.baseD + 0.046 * S],
    [0.085 * S, 0.056 * S, L.baseD - 0.004 * S]
  ];
  const lidHandleGeo = makeTaperedTube(lidHandlePts, L.rHandle, 16, 10, { profile: 'round' });
  const lidHandle = markNamedPart(makeMesh('lid_front_handle', lidHandleGeo, matTrim));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.064 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const haspMesh = makeMesh('lid_front_hasp', haspGeo, matDark);
  haspMesh.position.set(0, -0.006 * S, L.baseD + 0.008 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // 7. Overhead Warm Heat-Lamp Hood, Inner Bulb & Top Circular Humidity Dial (top_down polish)
  const crownY = 0.022 * S + L.lidH + L.archH;
  const hoodGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.105 * S, -0.014 * S],
    [0.112 * S, 0.012 * S],
    [0.082 * S, L.hoodH * 0.68],
    [0.058 * S, L.hoodH],
    [0, L.hoodH]
  ], 18);
  const heatHood = markNamedPart(makeMesh('lid_heat_lamp_hood', hoodGeo, matTrim));
  heatHood.position.set(0, crownY - 0.008 * S, L.baseD * 0.5);
  lidOffset.add(heatHood);
  hoodGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, -L.rBulb * 1.4],
    [L.rBulb * 0.85, -L.rBulb * 1.1],
    [L.rBulb, -L.rBulb * 0.45],
    [L.rBulb * 0.65, 0.010 * S],
    [0, 0.010 * S]
  ], 14);
  const heatBulb = markNamedPart(makeMesh('lid_heat_lamp_bulb', bulbGeo, matHeatGlow, false));
  heatBulb.position.set(0, crownY - 0.014 * S, L.baseD * 0.5);
  lidOffset.add(heatBulb);
  bulbGeo.dispose();

  mountSurfaceDecal('top_humidity_dial_decal', heatHood, matTopDialDecal, [L.rDial * 2, L.rDial * 2], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 8. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, crownY + L.hoodH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_incubator_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidDome, {
    name: 'col_incubator_lid',
    type: 'box',
    parentNode: lidOffset,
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