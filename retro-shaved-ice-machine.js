// Asset: retro_shaved_ice_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Countertop vintage hand-crank shaved ice shaver with hinged ice-press lid, spoked flywheel,
// frosted glass hopper, recessed drip tray, rainbow shaved ice bowl, and side syrup bottles.

export const meta = {
  id: 'retro_shaved_ice_machine',
  name: 'Retro Shaved Ice Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'rotary_crank', 'customizable_colorway'],
  sceneTags: ['retro', 'shaved_ice', 'kakigori', 'dessert', 'appliance', 'stall', 'summer', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Drip grate platform directly beneath the shaving chute for bowls or cups',
    top_stack: 'Top crown of the hinged ice-press lid for small stall toppers or garnishes',
    cup_slot: 'Side condiment shelf anchor for syrup bottles or extra dessert cups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_mint',
      options: ['retro_mint', 'shaved_berry', 'classic_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hasShavedIceBowl: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    syrupCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 0,
      max: 2,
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
      label: 'Mint Kakigori Shaver',
      values: { colorway: 'retro_mint', accentColor: '', hasShavedIceBowl: true, syrupCount: 2, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Counter Shaver',
      values: { colorway: 'classic_cream', accentColor: '', hasShavedIceBowl: false, syrupCount: 0, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Festival Ice Stall',
      values: { colorway: 'shaved_berry', accentColor: '', hasShavedIceBowl: true, syrupCount: 2, openAmount: 0.4, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Market Glow Shaver',
      values: { colorway: 'retro_mint', accentColor: '#00E5FF', hasShavedIceBowl: true, syrupCount: 1, openAmount: 0.3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Hopper Berry Shaver',
      values: { colorway: 'shaved_berry', accentColor: '#FF9E2C', hasShavedIceBowl: false, syrupCount: 1, openAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'vintage_syrup_bottle_rack',
    'summer_kakigori_banner_stand',
    'retro_dessert_bowl_stack',
    'insulated_ice_block_cooler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_mint', 'shaved_berry', 'classic_cream'], 'retro_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hasShavedIceBowl = options.hasShavedIceBowl !== undefined ? Boolean(options.hasShavedIceBowl) : true;
  const syrupCount = clampInt(options.syrupCount, 0, 2, 2);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hasShavedIceBowl, syrupCount, openAmount, nightMode, scale: scaleVal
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
    retro_mint:    { body: '#5CC3B6', trim: '#2E6E6B', bowl: '#FFF6E5', syrupA: '#FF3B6B', syrupB: '#00B8D9', glow: '#FF9E2C' },
    shaved_berry:  { body: '#D94B64', trim: '#6B2435', bowl: '#FFF6E5', syrupA: '#FFB703', syrupB: '#3B8C5A', glow: '#00E5FF' },
    classic_cream: { body: '#F2E5CE', trim: '#4A5568', bowl: '#5CC3B6', syrupA: '#E63946', syrupB: '#2F6FD6', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_mint;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = 0.48 * S;
  const baseH = 0.095 * S;
  const baseD = 0.44 * S;
  const footH = 0.028 * S;
  const baseTopY = footH + baseH;
  const grateTopY = baseTopY - 0.008 * S;
  const frontZ = 0.055 * S;
  const colZ = -0.145 * S;
  const colW = 0.165 * S;
  const colD = 0.110 * S;
  const drumBotY = baseTopY + 0.195 * S;
  const drumH = 0.068 * S;
  const rChamber = 0.112 * S;
  const chamberH = 0.185 * S;
  const chamberBotY = drumBotY + drumH;
  const lidHingeY = chamberBotY + chamberH;
  const lidHingeZ = frontZ - rChamber - 0.012 * S;
  const chamberLocalZ = frontZ - lidHingeZ;
  const crankX = baseW * 0.5 + 0.058 * S;
  const crankY = drumBotY + drumH * 0.48;
  const rWheel = 0.118 * S;
  const shelfW = 0.145 * S;
  const shelfD = 0.24 * S;
  const shelfCenterX = -baseW * 0.5 - shelfW * 0.5 + 0.008 * S;
  const shelfTopY = baseTopY - 0.018 * S;
  const rBowl = 0.095 * S;
  const rBottle = 0.032 * S;
  const lidCapTopLocalY = 0.145 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, baseTopY, grateTopY,
    frontZ, colZ, colW, colD, drumBotY, drumH,
    rChamber, chamberH, chamberBotY, lidHingeY, lidHingeZ, chamberLocalZ,
    crankX, crankY, rWheel, shelfW, shelfD, shelfCenterX, shelfTopY,
    rBowl, rBottle, lidCapTopLocalY,
    hasShavedIceBowl, syrupCount
  });

  const matBody = makeMat('mat_shaver_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.14,
    clearcoat: 0.35, clearcoatRoughness: 0.24, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_shaver_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.50, metalness: 0.18
  });
  const matRubber = makeMat('mat_shaver_rubber', 'secondary_trim', {
    color: '#2B303A', roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matWood = makeMat('mat_shaver_wood', 'wood_natural', {
    color: '#9C6B3F', roughness: 0.72, metalness: 0.02
  });
  const matChrome = makeMat('mat_shaver_chrome', 'metal_hardware', {
    color: '#C8D3DE', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_shaver_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_shaver_glass', 'glass_clear', {
    color: '#BCE8FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matIce = makeMat('mat_shaved_ice', 'stone_mineral', {
    color: '#EEF6FC', roughness: 0.44, metalness: 0.04
  });
  const matBowl = makeMat('mat_dessert_bowl', 'primary_surface', {
    color: pal.bowl, roughness: 0.28, metalness: 0.04
  });
  const matSyrupA = makeMat('mat_syrup_a', 'cloth_accent', {
    color: pal.syrupA, roughness: 0.14, metalness: 0.04
  });
  const matSyrupB = makeMat('mat_syrup_b', 'cloth_accent', {
    color: pal.syrupB, roughness: 0.14, metalness: 0.04
  });
  const matGlow = makeMat('mat_shaver_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_mint;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shaver_body) matByName.mat_shaver_body.color.set(p.body);
    if (matByName.mat_shaver_trim) matByName.mat_shaver_trim.color.set(p.trim);
    if (matByName.mat_dessert_bowl) matByName.mat_dessert_bowl.color.set(p.bowl);
    if (matByName.mat_syrup_a) matByName.mat_syrup_a.color.set(p.syrupA);
    if (matByName.mat_syrup_b) matByName.mat_syrup_b.color.set(p.syrupB);
    if (matByName.mat_shaver_glow) {
      matByName.mat_shaver_glow.color.set(gHex);
      setDayEmissive(matByName.mat_shaver_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_shaver_glow, gHex, 1.55);
    }
  });

  // 1. Rubber feet & recessed cast-iron base plinth with chrome drip grate
  const footGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.010 * S], [0.030 * S, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`shaver_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.40), 0, sz * (L.baseD * 0.38));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.044 * S, 0.030 * S, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('shaver_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const trimBandGeo = makeRoundedBox(L.baseW + 0.014 * S, 0.022 * S, L.baseD + 0.014 * S, 0.008 * S, 2, 2.5);
  const trimBand = makeMesh('shaver_base_trim', trimBandGeo, matTrim);
  trimBand.position.set(0, L.footH + 0.018 * S, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const grateFrameGeo = makeRoundedBox(L.baseW - 0.105 * S, 0.012 * S, L.baseD - 0.115 * S, 0.005 * S, 1, 2.4);
  const grateFrame = markNamedPart(makeMesh('drip_grate_plate', grateFrameGeo, matTrim));
  grateFrame.position.set(0, L.grateTopY - 0.010 * S, 0.008 * S);
  animGroup.add(grateFrame);
  grateFrameGeo.dispose();

  const slatGeo = makeRoundedBox(L.baseW - 0.13 * S, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  for (let i = -2; i <= 2; i++) {
    const slat = makeMesh(`drip_grate_slat_${i + 3}`, slatGeo, matChrome);
    slat.position.set(0, L.grateTopY - 0.004 * S, 0.012 * S + i * 0.042 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Front vintage brass nameplate, pilot lamp & side drain spigot
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.046 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const badgePlate = makeMesh('front_nameplate_frame', badgePlateGeo, matBrass);
  badgePlate.position.set(0, L.footH + L.baseH * 0.56, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matFrontBadge = makeCanvasDecal('mat_front_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SHAVED ICE', w * 0.5, h * 0.40, w - 36);
    ctx2d.fillStyle = '#5CC3B6';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('DELUXE · 1958', w * 0.5, h * 0.72, w - 40);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.22 });
  mountSurfaceDecal('front_brand_decal', badgePlate, matFrontBadge, [0.165 * S, 0.036 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const pilotBezelGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, 0.014 * S], [0, 0.014 * S]], 12);
  const pilotBezel = makeMesh('pilot_lamp_bezel', pilotBezelGeo, matChrome);
  pilotBezel.rotation.x = Math.PI * 0.5;
  pilotBezel.position.set(L.baseW * 0.34, L.footH + L.baseH * 0.58, L.baseD * 0.5 - 0.002 * S);
  animGroup.add(pilotBezel);
  pilotBezelGeo.dispose();

  const pilotLensGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
  const pilotLens = markNamedPart(makeMesh('pilot_lamp_lens', pilotLensGeo, matGlow, false));
  pilotLens.position.set(L.baseW * 0.34, L.footH + L.baseH * 0.58, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(pilotLens);
  pilotLensGeo.dispose();

  const drainSpoutGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.010 * S, 0.034 * S], [0, 0.034 * S]], 10);
  const drainSpout = makeMesh('drain_spigot', drainSpoutGeo, matBrass);
  drainSpout.rotation.z = -Math.PI * 0.5;
  drainSpout.position.set(L.baseW * 0.5 - 0.006 * S, L.footH + 0.042 * S, L.baseD * 0.22);
  animGroup.add(drainSpout);
  drainSpoutGeo.dispose();

  // 2. Sculpted rear cast-iron column, gearbox & cantilevered shaving neck (4-view back detail)
  const colH = L.drumBotY + L.drumH * 0.85 - (L.baseTopY - 0.015 * S);
  const colGeo = makeRoundedBox(L.colW, colH, L.colD, 0.022 * S, 2, 2.4, 0.88);
  const colMesh = markNamedPart(makeMesh('rear_spine_column', colGeo, matBody));
  colMesh.position.set(0, L.baseTopY - 0.015 * S + colH * 0.5, L.colZ);
  animGroup.add(colMesh);
  colGeo.dispose();

  const colFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.034 * S, 0.028 * S, L.colD + 0.030 * S, 0.010 * S, 1, 2.6));
  const colFlange = makeMesh('column_base_flange', colFlangeGeo, matTrim);
  colFlange.position.set(0, L.baseTopY + 0.008 * S, L.colZ);
  animGroup.add(colFlange);
  colFlangeGeo.dispose();

  // Rear motor/gearbox bump + cooling fins + brass spec plate (back_34 polish)
  const rearBoxGeo = makeRoundedBox(L.colW * 0.78, colH * 0.52, 0.048 * S, 0.014 * S, 2, 2.5);
  const rearBox = makeMesh('rear_gearbox_housing', rearBoxGeo, matTrim);
  rearBox.position.set(0, L.baseTopY + colH * 0.44, L.colZ - L.colD * 0.5 - 0.014 * S);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const finGeo = makeRoundedBox(L.colW * 0.62, 0.010 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`rear_cooling_fin_${f + 1}`, finGeo, matChrome);
    fin.position.set(0, L.baseTopY + colH * 0.30 + f * 0.026 * S, L.colZ - L.colD * 0.5 - 0.036 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const matRearSpec = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B303A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL K-58', w * 0.5, h * 0.38, w - 24);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('CAST IRON DRIVE', w * 0.5, h * 0.70, w - 24);
  }, { width: 192, height: 96, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('rear_spec_plate', rearBox, matRearSpec, [0.095 * S, 0.044 * S], {
    face: '-z',
    offsetUV: [0, 0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Curved twin structural side ribs supporting the cantilevered shaving drum
  for (const sx of [-1, 1]) {
    const strutGeo = makeTaperedTube([
      [sx * (L.colW * 0.44), L.baseTopY + 0.010 * S, L.colZ + 0.025 * S],
      [sx * (L.colW * 0.50), L.baseTopY + 0.135 * S, L.colZ + 0.065 * S],
      [sx * (L.rChamber * 0.72), L.drumBotY + 0.028 * S, L.frontZ - 0.020 * S]
    ], [0.018 * S, 0.016 * S, 0.015 * S], 14, 10, { capEnds: true });
    const strut = makeMesh(`neck_brace_${sx > 0 ? 'l' : 'r'}`, strutGeo, matTrim);
    animGroup.add(strut);
    strutGeo.dispose();
  }

  // Cantilevered shaving drum bridge & blade housing
  const neckBridgeGeo = makeRoundedBox(L.colW * 0.86, L.drumH * 0.92, L.frontZ - L.colZ + 0.04 * S, 0.016 * S, 2, 2.4);
  const neckBridge = makeMesh('shaver_neck_arm', neckBridgeGeo, matBody);
  neckBridge.position.set(0, L.drumBotY + L.drumH * 0.48, (L.colZ + L.frontZ) * 0.5);
  animGroup.add(neckBridge);
  neckBridgeGeo.dispose();

  const drumGeo = makeLatheProfile([
    [0, 0],
    [L.rChamber * 0.88, 0],
    [L.rChamber * 1.06, 0.014 * S],
    [L.rChamber * 1.08, L.drumH - 0.012 * S],
    [L.rChamber * 1.04, L.drumH],
    [0, L.drumH]
  ], 24);
  const drumMesh = markNamedPart(makeMesh('shaving_drum_collar', drumGeo, matBody));
  drumMesh.position.set(0, L.drumBotY, L.frontZ);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  // Stainless steel ice discharge chute + under-chute warm glow ring
  const chuteGeo = makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [0.056 * S, 0.018 * S],
    [0.072 * S, 0.046 * S],
    [0, 0.046 * S]
  ], 20);
  const chuteMesh = markNamedPart(makeMesh('ice_discharge_chute', chuteGeo, matChrome));
  chuteMesh.position.set(0, L.drumBotY - 0.042 * S, L.frontZ);
  animGroup.add(chuteMesh);
  chuteGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(0.068 * S, 0.006 * S, 8, 20);
  const glowRing = makeMesh('chute_glow_ring', glowRingGeo, matGlow, false);
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, L.drumBotY - 0.004 * S, L.frontZ);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  // Front brass blade-fineness adjuster knob
  const dialPin = makeStrutBetween(
    'blade_dial_stem',
    [0, L.drumBotY + L.drumH * 0.48, L.frontZ + L.rChamber * 0.82],
    [0, L.drumBotY + L.drumH * 0.48, L.frontZ + L.rChamber + 0.026 * S],
    0.009 * S, matChrome, { embed: 0.008 * S, parent: animGroup }
  );
  const dialKnobGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.010 * S], [0.020 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const dialKnob = markNamedPart(makeMesh('blade_adjust_knob', dialKnobGeo, matBrass));
  dialKnob.rotation.x = Math.PI * 0.5;
  dialKnob.position.set(0, L.drumBotY + L.drumH * 0.48, L.frontZ + L.rChamber + 0.018 * S);
  animGroup.add(dialKnob);
  dialKnobGeo.dispose();
  void dialPin;

  // 3. Transparent glass ice hopper, chrome collar rings & inner frosted ice block
  const rimRingGeo = new THREE.TorusGeometry(L.rChamber, 0.011 * S, 10, 24);
  const botRim = makeMesh('hopper_bottom_ring', rimRingGeo, matChrome);
  botRim.rotation.x = Math.PI * 0.5;
  botRim.position.set(0, L.chamberBotY + 0.004 * S, L.frontZ);
  animGroup.add(botRim);

  const topRim = makeMesh('hopper_top_ring', rimRingGeo, matChrome);
  topRim.rotation.x = Math.PI * 0.5;
  topRim.position.set(0, L.lidHingeY - 0.006 * S, L.frontZ);
  animGroup.add(topRim);
  rimRingGeo.dispose();

  const glassHopperGeo = makeLatheProfile([
    [0, 0],
    [L.rChamber - 0.002 * S, 0],
    [L.rChamber - 0.002 * S, L.chamberH],
    [0, L.chamberH]
  ], 24);
  const glassHopper = markNamedPart(makeMesh('ice_hopper_glass', glassHopperGeo, matGlass, false));
  glassHopper.position.set(0, L.chamberBotY, L.frontZ);
  animGroup.add(glassHopper);
  glassHopperGeo.dispose();

  const iceBlockGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
    L.rChamber * 1.18, L.chamberH * 0.62, L.rChamber * 1.18, 0.016 * S, 1, 2.2
  )));
  const iceBlock = markNamedPart(makeMesh('hopper_ice_block', iceBlockGeo, matIce));
  iceBlock.position.set(0, L.chamberBotY + L.chamberH * 0.34, L.frontZ);
  iceBlock.rotation.y = 0.28;
  animGroup.add(iceBlock);
  iceBlockGeo.dispose();

  // 4. Hinged top ice-press lid & screw spindle (Mandatory lid_pivot at Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.036 * S], [0.013 * S, -0.036 * S], [0.013 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);
  const hingeKnuckle = makeMesh('lid_hinge_knuckle', hingeKnuckleGeo, matBrass);
  hingeKnuckle.rotation.z = Math.PI * 0.5;
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidDomeGeo = makeLatheProfile([
    [0, 0],
    [L.rChamber + 0.010 * S, 0],
    [L.rChamber + 0.012 * S, 0.016 * S],
    [L.rChamber * 0.88, 0.044 * S],
    [L.rChamber * 0.44, 0.062 * S],
    [0, 0.066 * S]
  ], 24);
  const lidDome = markNamedPart(makeMesh('ice_press_lid', lidDomeGeo, matBody));
  lidDome.position.set(0, 0, L.chamberLocalZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const lidClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const lidClasp = makeMesh('lid_front_clasp', lidClaspGeo, matBrass);
  lidClasp.position.set(0, -0.008 * S, L.chamberLocalZ + L.rChamber + 0.012 * S);
  lidOffset.add(lidClasp);
  lidClaspGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, -0.025 * S], [0.012 * S, -0.025 * S], [0.012 * S, 0.125 * S], [0, 0.125 * S]
  ], 12);
  const spindleMesh = makeMesh('press_screw_spindle', spindleGeo, matChrome);
  spindleMesh.position.set(0, 0.010 * S, L.chamberLocalZ);
  lidOffset.add(spindleMesh);
  spindleGeo.dispose();

  const pressKnobGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.044 * S, 0.012 * S], [0.040 * S, 0.026 * S], [0.018 * S, 0.032 * S], [0, 0.034 * S]
  ], 16);
  const pressKnob = markNamedPart(makeMesh('press_top_knob', pressKnobGeo, matBrass));
  pressKnob.position.set(0, 0.115 * S, L.chamberLocalZ);
  lidOffset.add(pressKnob);
  pressKnobGeo.dispose();

  const clampPlateGeo = makeLatheProfile([
    [0, 0], [L.rChamber * 0.62, 0], [L.rChamber * 0.62, 0.012 * S], [0, 0.012 * S]
  ], 16);
  const clampPlate = makeMesh('inner_ice_clamp', clampPlateGeo, matChrome);
  clampPlate.position.set(0, -0.024 * S, L.chamberLocalZ);
  lidOffset.add(clampPlate);
  clampPlateGeo.dispose();

  // 5. Spoked Side Hand-Crank Flywheel (Autonomous Rotary Extension on +X)
  makeStrutBetween(
    'crank_drive_axle',
    [L.rChamber * 0.55, L.crankY, L.frontZ],
    [L.crankX + 0.012 * S, L.crankY, L.frontZ],
    0.015 * S, matChrome, { embed: 0.012 * S, parent: animGroup }
  );

  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [L.crankX, L.crankY, L.frontZ], {
    role: 'hand_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 20, spinAxis: 'x' }
  }));

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.015 * S, 10, 24);
  const wheelRim = markNamedPart(makeMesh('flywheel_rim', wheelRimGeo, matTrim));
  wheelRim.rotation.y = Math.PI * 0.5;
  crankPivot.add(wheelRim);
  wheelRimGeo.dispose();

  const wheelHubGeo = makeLatheProfile([
    [0, -0.022 * S], [0.028 * S, -0.022 * S], [0.026 * S, 0.020 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const wheelHub = makeMesh('flywheel_hub', wheelHubGeo, matBrass);
  wheelHub.rotation.z = -Math.PI * 0.5;
  crankPivot.add(wheelHub);
  wheelHubGeo.dispose();

  const spokeGeo = makeRoundedBox(0.014 * S, L.rWheel * 1.92, 0.018 * S, 0.005 * S, 1, 2.4);
  for (let sp = 0; sp < 2; sp++) {
    const spoke = makeMesh(`flywheel_spoke_${sp + 1}`, spokeGeo, matTrim);
    spoke.rotation.x = sp * Math.PI * 0.5;
    crankPivot.add(spoke);
  }
  spokeGeo.dispose();

  makeStrutBetween(
    'crank_handle_pin',
    [-0.006 * S, L.rWheel * 0.88, 0],
    [0.092 * S, L.rWheel * 0.88, 0],
    0.008 * S, matBrass, { embed: 0.006 * S, parent: crankPivot }
  );

  const gripGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.019 * S, 0.024 * S], [0.018 * S, 0.058 * S], [0.012 * S, 0.072 * S], [0, 0.072 * S]
  ], 14);
  const gripMesh = markNamedPart(makeMesh('crank_wood_grip', gripGeo, matWood));
  gripMesh.rotation.z = -Math.PI * 0.5;
  gripMesh.position.set(0.018 * S, L.rWheel * 0.88, 0);
  crankPivot.add(gripMesh);
  gripGeo.dispose();

  // 6. Optional Hero Rainbow Shaved Ice Bowl (structure knob: hasShavedIceBowl)
  if (L.hasShavedIceBowl) {
    const bowlGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.050 * S, 0.014 * S],
      [L.rBowl * 0.92, 0.038 * S],
      [L.rBowl, 0.070 * S],
      [L.rBowl - 0.010 * S, 0.070 * S],
      [L.rBowl * 0.72, 0.024 * S],
      [0, 0.022 * S]
    ], 22);
    const bowlMesh = markNamedPart(makeMesh('shaved_ice_bowl', bowlGeo, matBowl));
    bowlMesh.position.set(0, L.grateTopY - 0.002 * S, L.frontZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const snowMoundGeo = makeSmoothBlob(L.rBowl * 0.86, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.4, scaleX: 1.0, scaleY: 0.96, scaleZ: 1.0, seed: 11
    });
    const snowMound = markNamedPart(makeMesh('shaved_ice_mound', snowMoundGeo, matIce));
    snowMound.position.set(0, L.grateTopY + 0.078 * S, L.frontZ);
    animGroup.add(snowMound);
    snowMoundGeo.dispose();

    const syrupCapAGeo = makeSmoothBlob(L.rBowl * 0.62, {
      wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.8, scaleX: 1.08, scaleY: 0.56, scaleZ: 0.92, seed: 17
    });
    const syrupCapA = makeMesh('syrup_glaze_left', syrupCapAGeo, matSyrupA);
    syrupCapA.position.set(0.022 * S, L.grateTopY + 0.118 * S, L.frontZ + 0.012 * S);
    animGroup.add(syrupCapA);
    syrupCapAGeo.dispose();

    const syrupCapBGeo = makeSmoothBlob(L.rBowl * 0.58, {
      wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.6, scaleX: 0.98, scaleY: 0.54, scaleZ: 0.96, seed: 23
    });
    const syrupCapB = makeMesh('syrup_glaze_right', syrupCapBGeo, matSyrupB);
    syrupCapB.position.set(-0.024 * S, L.grateTopY + 0.114 * S, L.frontZ - 0.008 * S);
    animGroup.add(syrupCapB);
    syrupCapBGeo.dispose();

    const cherryGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
    const cherryMesh = makeMesh('ice_cherry_topper', cherryGeo, matSyrupA);
    cherryMesh.position.set(0, L.grateTopY + 0.148 * S, L.frontZ);
    animGroup.add(cherryMesh);
    cherryGeo.dispose();

    const spoonHandleGeo = makeRoundedBox(0.012 * S, 0.115 * S, 0.006 * S, 0.002 * S, 1, 2.4);
    const spoonMesh = makeMesh('dessert_spoon', spoonHandleGeo, matChrome);
    spoonMesh.position.set(0.056 * S, L.grateTopY + 0.108 * S, L.frontZ + 0.022 * S);
    spoonMesh.rotation.set(0.18, 0.25, -0.52);
    animGroup.add(spoonMesh);
    spoonHandleGeo.dispose();
  }

  // 7. Side Condiment Shelf & Syrup Bottles (structure knob: syrupCount)
  if (L.syrupCount > 0) {
    const shelfGeo = makeRoundedBox(L.shelfW, 0.020 * S, L.shelfD, 0.006 * S, 1, 2.5);
    const shelfMesh = markNamedPart(makeMesh('side_condiment_shelf', shelfGeo, matWood));
    shelfMesh.position.set(L.shelfCenterX, L.shelfTopY - 0.010 * S, L.frontZ);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    makeStrutBetween(
      'shelf_support_f',
      [-L.baseW * 0.48, L.footH + 0.024 * S, L.frontZ + 0.070 * S],
      [L.shelfCenterX - L.shelfW * 0.28, L.shelfTopY - 0.014 * S, L.frontZ + 0.070 * S],
      0.009 * S, matTrim, { embed: 0.008 * S, parent: animGroup }
    );
    makeStrutBetween(
      'shelf_support_b',
      [-L.baseW * 0.48, L.footH + 0.024 * S, L.frontZ - 0.070 * S],
      [L.shelfCenterX - L.shelfW * 0.28, L.shelfTopY - 0.014 * S, L.frontZ - 0.070 * S],
      0.009 * S, matTrim, { embed: 0.008 * S, parent: animGroup }
    );

    const bottleGlassGeo = makeLatheProfile([
      [0, 0],
      [L.rBottle, 0],
      [L.rBottle, 0.096 * S],
      [L.rBottle * 0.44, 0.132 * S],
      [L.rBottle * 0.44, 0.156 * S],
      [0, 0.156 * S]
    ], 16);
    const bottleCoreGeo = makeLatheProfile([
      [0, 0.006 * S],
      [L.rBottle * 0.84, 0.006 * S],
      [L.rBottle * 0.84, 0.088 * S],
      [L.rBottle * 0.36, 0.116 * S],
      [0, 0.116 * S]
    ], 14);
    const spoutGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0], [0.015 * S, 0.016 * S], [0.006 * S, 0.044 * S], [0, 0.044 * S]
    ], 10);

    const zOffsets = L.syrupCount === 1 ? [0] : [-0.056 * S, 0.056 * S];
    for (let b = 0; b < L.syrupCount; b++) {
      const bz = L.frontZ + zOffsets[b];
      const bx = L.shelfCenterX - 0.006 * S;
      const coreMat = b === 0 ? matSyrupA : matSyrupB;

      const core = makeMesh(`syrup_liquid_${b + 1}`, bottleCoreGeo, coreMat);
      core.position.set(bx, L.shelfTopY, bz);
      animGroup.add(core);

      const glass = makeMesh(`syrup_bottle_${b + 1}`, bottleGlassGeo, matGlass, false);
      glass.position.set(bx, L.shelfTopY, bz);
      animGroup.add(glass);

      const spout = makeMesh(`syrup_spout_${b + 1}`, spoutGeo, matChrome);
      spout.position.set(bx, L.shelfTopY + 0.152 * S, bz);
      animGroup.add(spout);
    }
    bottleGlassGeo.dispose();
    bottleCoreGeo.dispose();
    spoutGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.grateTopY, L.frontZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidCapTopLocalY, L.chamberLocalZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cup_slot', animGroup, [L.shelfCenterX, L.shelfTopY, L.frontZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_shaved_ice_machine',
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