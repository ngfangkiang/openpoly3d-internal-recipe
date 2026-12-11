// Asset: giant_dry_cell_battery | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Oversized stylized dry cell battery prop with recessed charge gauge, hinged fuse bay, and cutoff lever.
export const meta = {
  id: 'giant_dry_cell_battery',
  name: 'Giant Dry Cell Battery',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'interactive_power_source', 'openable_hatch', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'battery', 'dry_cell', 'power', 'prop', 'industrial', 'giant'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top positive terminal cap for stacking props or overhead power conduits',
    interior_socket: 'Inside recessed side fuse bay for replaceable cells or glowing fuses',
    slot_1: 'Rear heavy-duty terminal busbar port for jumper cables or electrical VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_copper',
      options: ['classic_copper', 'volt_cobalt', 'hazard_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cellHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.25,
      max: 2.15,
      step: 0.05
    },
    hasSideCage: {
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Copper Dry Cell',
      values: { colorway: 'classic_copper', accentColor: '', cellHeight: 1.65, hasSideCage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cobalt Cell',
      values: { colorway: 'volt_cobalt', accentColor: '', cellHeight: 1.25, hasSideCage: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Industrial Reserve Cell',
      values: { colorway: 'hazard_olive', accentColor: '', cellHeight: 2.15, hasSideCage: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Overcharged Night Cell',
      values: { colorway: 'volt_cobalt', accentColor: '#00E5FF', cellHeight: 1.75, hasSideCage: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Uncaged Copper Cell',
      values: { colorway: 'classic_copper', accentColor: '#FF9E2C', cellHeight: 1.90, hasSideCage: false, openAmount: 0.4, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'heavy_jumper_cable_reel',
    'retro_voltmeter_console',
    'industrial_fuse_box',
    'portable_arc_generator'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_copper', 'volt_cobalt', 'hazard_olive'], 'classic_copper');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cellHeight = clamp(options.cellHeight, 1.25, 2.15, 1.65);
  const hasSideCage = options.hasSideCage !== undefined ? Boolean(options.hasSideCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cellHeight, hasSideCage, openAmount, nightMode, scale: scaleVal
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
    classic_copper: {
      jacket: '#252930',
      crown: '#D48A45',
      steel: '#3C434E',
      rubber: '#2B3038',
      grip: '#C93B4B',
      emissive: '#FF9E2C',
      stripe: '#D48A45'
    },
    volt_cobalt: {
      jacket: '#244A8F',
      crown: '#C2CDD8',
      steel: '#363E4A',
      rubber: '#262B33',
      grip: '#FF9E2C',
      emissive: '#00E5FF',
      stripe: '#4DA6FF'
    },
    hazard_olive: {
      jacket: '#4B5B3B',
      crown: '#C9A24B',
      steel: '#373D44',
      rubber: '#282C30',
      grip: '#D95338',
      emissive: '#76FF03',
      stripe: '#E6B83C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_copper;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const totalH = cellHeight * S;
  const rBody = 0.42 * S;
  const basePlinthH = 0.105 * S;
  const crownH = 0.085 * S;
  const capH = 0.095 * S;
  const jacketBotY = basePlinthH;
  const jacketH = Math.max(0.62 * S, totalH - basePlinthH - crownH - capH);
  const jacketTopY = jacketBotY + jacketH;
  const rCap = rBody * 0.34;
  const topCapY = jacketTopY + crownH + capH;

  const bandBotY = jacketBotY + 0.08 * S;
  const bandTopY = jacketTopY - 0.08 * S;
  const gaugeY = jacketBotY + jacketH * 0.36;
  const gaugeW = 0.28 * S;
  const gaugeH = 0.24 * S;
  const gaugeD = 0.085 * S;

  const fuseBayY = jacketBotY + jacketH * 0.50;
  const fuseBayW = 0.26 * S;
  const fuseBayH = 0.36 * S;
  const fuseBayD = 0.10 * S;
  const fuseBayCenterX = rBody - 0.015 * S;
  const fuseBayOuterX = fuseBayCenterX + fuseBayD * 0.5;
  const fuseBayInnerX = fuseBayOuterX - 0.032 * S;

  const leverY = jacketBotY + jacketH * 0.52;
  const rearBusY = jacketBotY + jacketH * 0.34;

  const L = strictLayout({
    S, totalH, rBody, basePlinthH, crownH, capH,
    jacketBotY, jacketH, jacketTopY, rCap, topCapY,
    bandBotY, bandTopY, gaugeY, gaugeW, gaugeH, gaugeD,
    fuseBayY, fuseBayW, fuseBayH, fuseBayD, fuseBayCenterX, fuseBayOuterX, fuseBayInnerX,
    leverY, rearBusY,
    hasSideCage,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matJacket = makeMat('mat_battery_jacket', 'primary_surface', {
    color: pal.jacket,
    roughness: 0.44,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matCrown = makeMat('mat_battery_crown', 'metal_hardware', {
    color: pal.crown,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_battery_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.84,
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_battery_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGrip = makeMat('mat_battery_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.48,
    metalness: 0.05
  });
  const matCeramic = makeMat('mat_battery_ceramic', 'stone_mineral', {
    color: '#D8DDE4',
    roughness: 0.72,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_battery_glass', 'glass_clear', {
    color: '#A8E2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const matEmissive = makeMat('mat_battery_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_copper;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_battery_jacket) matByName.mat_battery_jacket.color.set(p.jacket);
    if (matByName.mat_battery_crown) matByName.mat_battery_crown.color.set(p.crown);
    if (matByName.mat_battery_steel) matByName.mat_battery_steel.color.set(p.steel);
    if (matByName.mat_battery_rubber) matByName.mat_battery_rubber.color.set(p.rubber);
    if (matByName.mat_battery_grip) matByName.mat_battery_grip.color.set(p.grip);
    if (matByName.mat_battery_emissive) {
      matByName.mat_battery_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_battery_emissive, gHex, 0.28);
      setNightEmissive(matByName.mat_battery_emissive, gHex, 1.45);
    }
  });

  const segMain = lodSeg(32, 18);
  const segSub = lodSeg(20, 12);

  // 1. Primary Massing: Negative Plinth, Dry Cell Jacket, Crown & Positive Terminal Cap
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rBody + 0.036 * S, 0],
    [L.rBody + 0.044 * S, 0.022 * S],
    [L.rBody + 0.044 * S, 0.056 * S],
    [L.rBody + 0.028 * S, 0.072 * S],
    [L.rBody + 0.016 * S, L.basePlinthH],
    [0, L.basePlinthH]
  ], segMain, null, 38);
  const plinthMesh = markNamedPart(makeMesh('battery_base_plinth', plinthGeo, matRubber));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const negRimGeo = makeLatheProfile([
    [0, L.basePlinthH - 0.026 * S],
    [L.rBody + 0.022 * S, L.basePlinthH - 0.026 * S],
    [L.rBody + 0.026 * S, L.basePlinthH - 0.010 * S],
    [L.rBody + 0.018 * S, L.basePlinthH + 0.006 * S],
    [0, L.basePlinthH + 0.006 * S]
  ], segMain, null, 35);
  const negRimMesh = makeMesh('battery_neg_rim', negRimGeo, matSteel);
  animGroup.add(negRimMesh);
  negRimGeo.dispose();

  const jacketGeo = makeLatheProfile([
    [0, 0],
    [L.rBody - 0.012 * S, 0],
    [L.rBody, 0.024 * S],
    [L.rBody, L.jacketH * 0.48],
    [L.rBody - 0.006 * S, L.jacketH * 0.50],
    [L.rBody, L.jacketH * 0.52],
    [L.rBody, L.jacketH - 0.024 * S],
    [L.rBody - 0.014 * S, L.jacketH],
    [0, L.jacketH]
  ], segMain, null, 40);
  const jacketMesh = markNamedPart(makeMesh('battery_jacket', jacketGeo, matJacket));
  jacketMesh.position.set(0, L.jacketBotY, 0);
  animGroup.add(jacketMesh);
  jacketGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, 0],
    [L.rBody + 0.006 * S, 0],
    [L.rBody + 0.022 * S, 0.018 * S],
    [L.rBody + 0.022 * S, 0.044 * S],
    [L.rBody - 0.012 * S, 0.064 * S],
    [L.rBody * 0.82, L.crownH],
    [0, L.crownH]
  ], segMain, null, 36);
  const crownMesh = markNamedPart(makeMesh('battery_crown', crownGeo, matCrown));
  crownMesh.position.set(0, L.jacketTopY - 0.006 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const insulGeo = makeLatheProfile([
    [0, 0],
    [L.rBody * 0.72, 0],
    [L.rBody * 0.74, 0.016 * S],
    [L.rBody * 0.68, 0.028 * S],
    [0, 0.028 * S]
  ], segSub, null, 36);
  const insulMesh = makeMesh('battery_insulator_ring', insulGeo, matRubber);
  insulMesh.position.set(0, L.jacketTopY + L.crownH - 0.010 * S, 0);
  animGroup.add(insulMesh);
  insulGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rCap + 0.018 * S, 0],
    [L.rCap + 0.018 * S, 0.018 * S],
    [L.rCap, 0.028 * S],
    [L.rCap, L.capH - 0.016 * S],
    [L.rCap - 0.016 * S, L.capH],
    [0, L.capH]
  ], segSub, null, 35);
  const capMesh = markNamedPart(makeMesh('battery_pos_terminal', capGeo, matCrown));
  capMesh.position.set(0, L.jacketTopY + L.crownH - 0.004 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const plusBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCap * 0.92, 0.016 * S, 0.030 * S, 0.005 * S, 1, 2.8));
  const plusBarX = makeMesh('terminal_plus_bar_x', plusBarGeo, matSteel);
  plusBarX.position.set(0, L.topCapY + 0.004 * S, 0);
  animGroup.add(plusBarX);
  const plusBarZ = makeMesh('terminal_plus_bar_z', plusBarGeo, matSteel);
  plusBarZ.rotation.y = Math.PI * 0.5;
  plusBarZ.position.set(0, L.topCapY + 0.009 * S, 0);
  animGroup.add(plusBarZ);
  plusBarGeo.dispose();

  // 2. Clamping Bands & Chunky 1.5x Rivets
  const bandGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rBody + 0.014 * S, -0.028 * S],
    [L.rBody + 0.020 * S, -0.018 * S],
    [L.rBody + 0.020 * S, 0.018 * S],
    [L.rBody + 0.014 * S, 0.028 * S],
    [0, 0.028 * S]
  ], segMain, null, 35);
  const bandLower = markNamedPart(makeMesh('battery_band_lower', bandGeo, matSteel));
  bandLower.position.set(0, L.bandBotY, 0);
  animGroup.add(bandLower);
  const bandUpper = markNamedPart(makeMesh('battery_band_upper', bandGeo, matCrown));
  bandUpper.position.set(0, L.bandTopY, 0);
  animGroup.add(bandUpper);
  bandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const rRivetRing = L.rBody + 0.021 * S;
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rx = Math.cos(ang) * rRivetRing;
    const rz = Math.sin(ang) * rRivetRing;
    const rivBot = makeMesh(`band_rivet_bot_${i + 1}`, rivetGeo, matCrown);
    rivBot.position.set(rx, L.bandBotY, rz);
    animGroup.add(rivBot);
    const rivTop = makeMesh(`band_rivet_top_${i + 1}`, rivetGeo, matSteel);
    rivTop.position.set(rx, L.bandTopY, rz);
    animGroup.add(rivTop);
  }
  rivetGeo.dispose();

  // 3. Front Recessed Telemetry Panel, 5-Bar LED Charge Meter, Circular Voltmeter & Brand Decal
  const gaugeGeo = makeRecessedPanel(L.gaugeW, L.gaugeH, L.gaugeD, 0.026 * S, 0.032 * S, 0.010 * S, { upAxis: '+z' });
  const gaugeMesh = markNamedPart(makeMesh('front_gauge_housing', gaugeGeo, matSteel));
  gaugeMesh.position.set(0, L.gaugeY, L.rBody - 0.012 * S);
  animGroup.add(gaugeMesh);
  gaugeGeo.dispose();

  const ledGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.115 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  for (let i = 0; i < 5; i++) {
    const lx = (-2 + i) * 0.042 * S;
    const bar = makeMesh(`charge_led_bar_${i + 1}`, ledGeo, matEmissive, false);
    bar.position.set(lx, L.gaugeY + 0.016 * S, L.rBody + L.gaugeD * 0.5 - 0.026 * S);
    animGroup.add(bar);
  }
  ledGeo.dispose();

  const lensGeo = makeRoundedBox(L.gaugeW - 0.056 * S, L.gaugeH - 0.056 * S, 0.010 * S, 0.004 * S, 1, 2.5);
  const lensMesh = makeMesh('front_gauge_lens', lensGeo, matGlass, false);
  lensMesh.position.set(0, L.gaugeY, L.rBody + L.gaugeD * 0.5 - 0.006 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const rDial = 0.072 * S;
  const dialBezelGeo = makeLatheProfile([
    [0, 0],
    [rDial + 0.014 * S, 0],
    [rDial + 0.014 * S, 0.026 * S],
    [rDial, 0.036 * S],
    [0, 0.036 * S]
  ], segSub, null, 35);
  const dialBezel = markNamedPart(makeMesh('front_volt_dial_bezel', dialBezelGeo, matCrown));
  dialBezel.rotation.x = Math.PI * 0.5;
  dialBezel.position.set(0, L.gaugeY - L.gaugeH * 0.5 - rDial - 0.032 * S, L.rBody - 0.014 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_volt_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F7F2E4';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let t = 0; t <= 8; t++) {
      const a = Math.PI * 0.8 + (t / 8) * Math.PI * 1.4;
      ctx2d.strokeStyle = t >= 6 ? '#C93B4B' : '#2B3038';
      ctx2d.lineWidth = t % 2 === 0 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.66, cy + Math.sin(a) * rad * 0.66);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.54, cy - rad * 0.40);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B3038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('1.5V DC', cx, cy + rad * 0.54, w * 0.58);
  }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.06 });

  mountSurfaceDecal('front_volt_dial_face', dialBezel, matDialDecal, [rDial * 1.76, rDial * 1.76], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matLabelDecal = makeCanvasDecal('mat_battery_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(0, 0, w, h * 0.24);
    ctx2d.fillRect(0, h * 0.84, w, h * 0.16);
    ctx2d.fillStyle = '#1C2026';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('+ HEAVY DUTY DRY CELL +', w * 0.5, h * 0.17, w - 36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = '900 74px sans-serif';
    ctx2d.fillText('VOLT-MAX', w * 0.5, h * 0.56, w - 44);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('SERIES D-900  •  1.5V', w * 0.5, h * 0.76, w - 48);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('front_brand_label', jacketMesh, matLabelDecal, [0.46 * S, 0.23 * S], {
    face: '+z',
    offsetUV: [0, L.jacketH * 0.22],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Hinged Side Fuse Bay (+X side -> door_l_pivot)
  const fuseBayGeo = makeRecessedPanel(L.fuseBayD, L.fuseBayH, L.fuseBayW, 0.024 * S, 0.048 * S, 0.009 * S, { upAxis: '+x' });
  const fuseBayMesh = markNamedPart(makeMesh('side_fuse_bay', fuseBayGeo, matSteel));
  fuseBayMesh.position.set(L.fuseBayCenterX, L.fuseBayY, 0);
  animGroup.add(fuseBayMesh);
  fuseBayGeo.dispose();

  const rFuse = 0.022 * S;
  const fuseTubeGeo = new THREE.CylinderGeometry(rFuse, rFuse, 0.17 * S, 12);
  const fuseCoreGeo = new THREE.CylinderGeometry(rFuse * 0.36, rFuse * 0.36, 0.14 * S, 8);
  const fuseCapGeo = new THREE.CylinderGeometry(rFuse * 1.14, rFuse * 1.14, 0.034 * S, 12);
  for (const [fIdx, fz] of [[1, -0.045 * S], [2, 0.045 * S]]) {
    const fTube = makeMesh(`fuse_glass_${fIdx}`, fuseTubeGeo, matGlass, false);
    fTube.position.set(L.fuseBayInnerX, L.fuseBayY, fz);
    animGroup.add(fTube);
    const fCore = makeMesh(`fuse_filament_${fIdx}`, fuseCoreGeo, matEmissive, false);
    fCore.position.set(L.fuseBayInnerX, L.fuseBayY, fz);
    animGroup.add(fCore);
    for (const sy of [-1, 1]) {
      const fCap = makeMesh(`fuse_cap_${fIdx}_${sy > 0 ? 't' : 'b'}`, fuseCapGeo, matCrown);
      fCap.position.set(L.fuseBayInnerX, L.fuseBayY + sy * 0.092 * S, fz);
      animGroup.add(fCap);
    }
  }
  fuseTubeGeo.dispose();
  fuseCoreGeo.dispose();
  fuseCapGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.fuseBayOuterX, L.fuseBayY, -L.fuseBayW * 0.5], {
    role: 'hatch_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 115] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.65, 0] });

  const doorThick = 0.022 * S;
  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorThick, L.fuseBayH - 0.012 * S, L.fuseBayW, 0.006 * S, 1, 2.8));
  const doorMesh = markNamedPart(makeMesh('fuse_bay_door', doorGeo, matCrown));
  doorMesh.position.set(doorThick * 0.5, 0, L.fuseBayW * 0.5);
  doorLOffset.add(doorMesh);
  doorGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.088 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const latchMesh = makeMesh('fuse_door_handle', latchGeo, matRubber);
  latchMesh.position.set(doorThick + 0.010 * S, 0, L.fuseBayW - 0.036 * S);
  doorLOffset.add(latchMesh);
  latchGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_fuse_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2229';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.54, h * 0.16);
    ctx2d.lineTo(w * 0.34, h * 0.52);
    ctx2d.lineTo(w * 0.50, h * 0.52);
    ctx2d.lineTo(w * 0.44, h * 0.80);
    ctx2d.lineTo(w * 0.68, h * 0.44);
    ctx2d.lineTo(w * 0.52, h * 0.44);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH AMP', w * 0.5, h * 0.92, w - 28);
  }, { width: 192, height: 256, roughness: 0.38, metalness: 0.08 });

  mountSurfaceDecal('fuse_door_hazard_sign', doorMesh, matHazardDecal, [L.fuseBayW * 0.68, L.fuseBayH * 0.68], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: doorLOffset
  });

  // 5. Articulated Power Cutoff Lever (-X side -> lever_pivot)
  const switchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.24 * S, 0.17 * S, 0.014 * S, 1, L.smoothness));
  const switchBox = markNamedPart(makeMesh('side_breaker_box', switchBoxGeo, matSteel));
  switchBox.position.set(-L.rBody - 0.018 * S, L.leverY, 0);
  animGroup.add(switchBox);
  switchBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.rBody - 0.056 * S, L.leverY, 0], {
    role: 'breaker_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_throw_offset', { rot: [(openAmount - 0.5) * 1.4, 0, 0] });

  const leverArmL = makeStrutBetween('breaker_arm_f', [0, 0, 0.044 * S], [-0.075 * S, 0.16 * S, 0.044 * S], 0.011 * S, matCrown, { embed: 0.014 * S, parent: leverOffset });
  const leverArmR = makeStrutBetween('breaker_arm_b', [0, 0, -0.044 * S], [-0.075 * S, 0.16 * S, -0.044 * S], 0.011 * S, matCrown, { embed: 0.014 * S, parent: leverOffset });
  void leverArmL;
  void leverArmR;

  const leverHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.145 * S, 0.014 * S, 2, 2.4));
  const leverHandle = markNamedPart(makeMesh('breaker_lever_handle', leverHandleGeo, matGrip));
  leverHandle.position.set(-0.075 * S, 0.165 * S, 0);
  leverOffset.add(leverHandle);
  leverHandleGeo.dispose();

  // 6. Back-3/4 Polish: Rear Busbar Terminal Block, Ceramic Insulators, Braided Jumper Cable & Spec Plate
  const busBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.095 * S, 0.014 * S, 1, L.smoothness));
  const busBlock = markNamedPart(makeMesh('rear_busbar_block', busBlockGeo, matSteel));
  busBlock.position.set(0, L.rearBusY, -L.rBody - 0.014 * S);
  animGroup.add(busBlock);
  busBlockGeo.dispose();

  const ceramGeo = makeLatheProfile([
    [0, 0],
    [0.034 * S, 0],
    [0.034 * S, 0.016 * S],
    [0.024 * S, 0.028 * S],
    [0.032 * S, 0.042 * S],
    [0.020 * S, 0.058 * S],
    [0, 0.058 * S]
  ], 14, null, 35);
  for (const sx of [-1, 1]) {
    const cer = makeMesh(`rear_insulator_${sx > 0 ? 'l' : 'r'}`, ceramGeo, matCeramic);
    cer.rotation.x = -Math.PI * 0.5;
    cer.position.set(sx * 0.078 * S, L.rearBusY, -L.rBody - 0.054 * S);
    animGroup.add(cer);
  }
  ceramGeo.dispose();

  const cableGeo = makeTaperedTube([
    [0.078 * S, L.rearBusY, -L.rBody - 0.092 * S],
    [0.125 * S, L.rearBusY - 0.09 * S, -L.rBody - 0.115 * S],
    [0.110 * S, L.basePlinthH + 0.08 * S, -L.rBody - 0.085 * S],
    [0.065 * S, L.basePlinthH * 0.55, -L.rBody - 0.010 * S]
  ], 0.020 * S, 16, 10, { capEnds: true });
  const cableMesh = markNamedPart(makeMesh('rear_ground_cable', cableGeo, matRubber));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  const specPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.18 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const specPlate = markNamedPart(makeMesh('rear_spec_plate', specPlateGeo, matSteel));
  specPlate.position.set(0, L.jacketBotY + L.jacketH * 0.72, -L.rBody - 0.004 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C2CDD8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CAUTION: DRY CELL', 22, 46, w - 44);
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('TYPE: CARBON-ZINC GIANT', 22, 78, w - 44);
    ctx2d.fillText('DO NOT SHORT TERMINALS', 22, 106, w - 44);
  }, { width: 320, height: 160, roughness: 0.40, metalness: 0.18 });

  mountSurfaceDecal('rear_spec_decal', specPlate, matSpecDecal, [0.28 * S, 0.14 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Structure Knob: Heavy-Duty External Protective Cage & Top Crane Lift Lugs
  if (L.hasSideCage) {
    const rRail = L.rBody + 0.072 * S;
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.092 * S, 0.009 * S, 1, 2.8));
    const bumperGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.16 * S, 10);
    const diagAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];

    for (let i = 0; i < diagAngles.length; i++) {
      const a = diagAngles[i];
      const cosA = Math.cos(a);
      const sinA = Math.sin(a);
      const px = cosA * rRail;
      const pz = sinA * rRail;

      makeStrutBetween(
        `cage_guard_rail_${i + 1}`,
        [px, L.bandBotY - 0.015 * S, pz],
        [px, L.bandTopY + 0.015 * S, pz],
        0.018 * S,
        matSteel,
        { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
      );

      const bumper = makeMesh(`cage_rubber_bumper_${i + 1}`, bumperGeo, matRubber);
      bumper.position.set(px, L.jacketBotY + L.jacketH * 0.50, pz);
      animGroup.add(bumper);

      for (const [bTag, by] of [['bot', L.bandBotY], ['top', L.bandTopY]]) {
        const br = makeMesh(`cage_bracket_${i + 1}_${bTag}`, bracketGeo, matCrown);
        br.position.set(cosA * (L.rBody + 0.038 * S), by, sinA * (L.rBody + 0.038 * S));
        br.rotation.y = Math.atan2(cosA, sinA);
        animGroup.add(br);
      }
    }
    bracketGeo.dispose();
    bumperGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.046 * S, 0], [0.046 * S, 0], [0.036 * S, 0.082 * S], [-0.036 * S, 0.082 * S]],
      0.026 * S, 0.006 * S,
      {
        axis: 'z',
        cornerRadius: 0.010 * S,
        bevelSegments: 1,
        holes: [[[-0.018 * S, 0.036 * S], [0.018 * S, 0.036 * S], [0.018 * S, 0.062 * S], [-0.018 * S, 0.062 * S]]]
      }
    ));
    for (const sx of [-1, 1]) {
      const lug = markNamedPart(makeMesh(`top_crane_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matSteel));
      lug.position.set(sx * (L.rBody * 0.64), L.jacketTopY + L.crownH - 0.018 * S, 0);
      animGroup.add(lug);
    }
    lugGeo.dispose();
  }

  // 8. Standard Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.topCapY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.fuseBayInnerX, L.fuseBayY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-0.078 * S, L.rearBusY, -L.rBody - 0.112 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_battery_body',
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