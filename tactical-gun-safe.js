// Asset: tactical_gun_safe | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Armored floor-standing tactical gun safe with recessed hollow vault cavity, hinged slab door, rotary 3-spoke wheel, locking bolts & interior armory rack.
export const meta = {
  id: 'tactical_gun_safe',
  name: 'Tactical Gun Safe',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['tactical', 'safe', 'armory', 'vault', 'military', 'container', 'security', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Main lower armory bay inside the safe for tactical gear or loot pickups',
    slot_1: 'Upper interior shelf slot for sidearms, optics, or ammo boxes',
    slot_2: 'Lower rifle rack anchor for upright long-arm storage',
    top_stack: 'Reinforced flat top deck of the safe for stacking ammo crates, radios, or lamps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_olive',
      options: ['matte_olive', 'obsidian_swat', 'desert_tan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    safeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasInteriorRack: {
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
      label: 'Tactical Olive Vault',
      values: { colorway: 'matte_olive', accentColor: '', safeWidth: 0.86, hasInteriorRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Locker',
      values: { colorway: 'obsidian_swat', accentColor: '', safeWidth: 0.68, hasInteriorRack: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Armory Safe',
      values: { colorway: 'desert_tan', accentColor: '', safeWidth: 1.12, hasInteriorRack: true, openAmount: 0.65, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Biometric Night Vault',
      values: { colorway: 'obsidian_swat', accentColor: '#00E5FF', safeWidth: 0.90, hasInteriorRack: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Desert Strongbox',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', safeWidth: 1.04, hasInteriorRack: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'biometric_wall_terminal',
    'armory_weapon_rack',
    'heavy_padlock_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_olive', 'obsidian_swat', 'desert_tan'], 'matte_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const safeWidth = clamp(options.safeWidth, 0.68, 1.12, 0.86);
  const hasInteriorRack = options.hasInteriorRack !== undefined ? Boolean(options.hasInteriorRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, safeWidth, hasInteriorRack, openAmount, nightMode, scale: scaleVal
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
    matte_olive:   { armor: '#455143', trim: '#2E353C', steel: '#B4C0CC', rubber: '#262A30', foam: '#343940', ammo: '#5C6B47', led: '#3FB950', stripe: '#D4A24C' },
    obsidian_swat: { armor: '#343B45', trim: '#232830', steel: '#BCC8D4', rubber: '#1F2329', foam: '#2B3038', ammo: '#46505C', led: '#00E5FF', stripe: '#FF9E2C' },
    desert_tan:    { armor: '#9B896C', trim: '#463F36', steel: '#B8C2CC', rubber: '#2C2824', foam: '#3B3630', ammo: '#78684D', led: '#FF9E2C', stripe: '#3A414A' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_olive;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const cabW = safeWidth * S;
  const cabH = 1.44 * S;
  const cabD = 0.64 * S;
  const footH = 0.028 * S;
  const plinthH = 0.064 * S;
  const cabBaseY = footH + plinthH;
  const cabMidY = cabBaseY + cabH * 0.5;
  const cabTopY = cabBaseY + cabH;
  const wallT = 0.056 * S;
  const recessDepth = cabD - wallT;
  const innerW = cabW - wallT * 2;
  const innerH = cabH - wallT * 2;
  const innerBackZ = cabD * 0.5 - recessDepth;
  const doorThick = 0.068 * S;
  const doorW = cabW - 0.032 * S;
  const doorH = cabH - 0.032 * S;
  const hingeX = -cabW * 0.5 + 0.016 * S;
  const hingeZ = cabD * 0.5 + 0.014 * S;
  const shelfY = cabBaseY + wallT + innerH * 0.72;
  const rBolt = 0.018 * S;
  const rHub = 0.044 * S;
  const rKnob = 0.017 * S;
  const rHinge = 0.020 * S;
  const rRivet = 0.009 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, cabW, cabH, cabD, footH, plinthH, cabBaseY, cabMidY, cabTopY,
    wallT, recessDepth, innerW, innerH, innerBackZ,
    doorThick, doorW, doorH, hingeX, hingeZ, shelfY,
    rBolt, rHub, rKnob, rHinge, rRivet, smoothness
  });

  const matArmor = makeMat('mat_safe_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.56, metalness: 0.28, hdrMetalness: 0.56,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.45,
    weathering: 'subtle', aoMode: 'warm'
  });
  const matTrim = makeMat('mat_safe_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.74,
    microTexture: true, microKind: 'metal', normalScale: 0.35, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_safe_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_safe_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.65
  });
  const matFoam = makeMat('mat_safe_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.5
  });
  const matAmmo = makeMat('mat_safe_ammo', 'secondary_trim', {
    color: pal.ammo, roughness: 0.62, metalness: 0.16, hdrMetalness: 0.34, weathering: 'subtle'
  });
  const matLed = makeMat('mat_safe_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matKeypadDecal = makeCanvasDecal('mat_safe_keypad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181D24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B5563';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#0D2630';
    ctx2d.fillRect(20, 18, w - 40, 46);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 18, w - 40, 46);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARMORY LOCK', w * 0.5, 48, w - 52);
    const cols = 3;
    const rows = 4;
    const bx0 = 26;
    const by0 = 78;
    const bw = 56;
    const bh = 28;
    const gx = 16;
    const gy = 10;
    const labels = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = bx0 + c * (bw + gx);
        const y = by0 + r * (bh + gy);
        ctx2d.fillStyle = '#2B333E';
        ctx2d.fillRect(x, y, bw, bh);
        ctx2d.strokeStyle = '#5D6876';
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(x, y, bw, bh);
        ctx2d.fillStyle = '#DCE4EE';
        ctx2d.font = 'bold 17px monospace';
        ctx2d.fillText(labels[r * cols + c], x + bw * 0.5, y + 20, bw - 8);
      }
    }
  }, {
    width: 256, height: 240, roughness: 0.24, metalness: 0.12, transparent: false,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.12,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const matStencilDecal = makeCanvasDecal('mat_safe_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(10, 10, w - 20, 10);
    ctx2d.fillRect(10, h - 20, w - 20, 10);
    ctx2d.fillStyle = '#E5ECF4';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SEC-04', w * 0.5, h * 0.54, w - 36);
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillText('ARMORY VAULT', w * 0.5, h * 0.76, w - 36);
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.15 });

  const matSpecPlateDecal = makeCanvasDecal('mat_safe_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E2E9F0';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL GS-400', w * 0.5, 42, w - 28);
    ctx2d.fillStyle = '#9FB0C2';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('FIRE RATED 90 MIN', w * 0.5, 70, w - 28);
    ctx2d.fillText('BALLISTIC STEEL', w * 0.5, 96, w - 28);
  }, { width: 256, height: 120, roughness: 0.36, metalness: 0.35, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_olive;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_safe_armor) matByName.mat_safe_armor.color.set(p.armor);
    if (matByName.mat_safe_trim) matByName.mat_safe_trim.color.set(p.trim);
    if (matByName.mat_safe_steel) matByName.mat_safe_steel.color.set(p.steel);
    if (matByName.mat_safe_rubber) matByName.mat_safe_rubber.color.set(p.rubber);
    if (matByName.mat_safe_foam) matByName.mat_safe_foam.color.set(p.foam);
    if (matByName.mat_safe_ammo) matByName.mat_safe_ammo.color.set(p.ammo);
    if (matByName.mat_safe_led) {
      matByName.mat_safe_led.color.set(lHex);
      setDayEmissive(matByName.mat_safe_led, lHex, 0.25);
      setNightEmissive(matByName.mat_safe_led, lHex, 1.55);
    }
    if (matByName.mat_safe_keypad_decal) {
      setDayEmissive(matByName.mat_safe_keypad_decal, lHex, 0.12);
      setNightEmissive(matByName.mat_safe_keypad_decal, lHex, 0.65);
    }
  });

  // 1. Primary Plinth, Leveling Feet & Armored Hollow Vault Body
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.032 * S, L.plinthH, L.cabD + 0.032 * S, 0.014 * S, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('safe_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, L.footH * 0.35], [0.038 * S, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`safe_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.065 * S), 0, sz * (L.cabD * 0.5 - 0.065 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.recessDepth, 0.018 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('safe_cabinet_body', cabGeo, matArmor));
  cabMesh.position.set(0, L.cabMidY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // 2. Secondary Exterior Armor: Top Crown Deck, Corner Bumpers, Tie-Down Rings & Back/Side Details
  const topCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.044 * S, 0.028 * S, L.cabD - 0.044 * S, 0.010 * S, 2, L.smoothness));
  const topCrown = markNamedPart(makeMesh('safe_top_crown', topCrownGeo, matTrim));
  topCrown.position.set(0, L.cabTopY + 0.010 * S, 0);
  animGroup.add(topCrown);
  topCrownGeo.dispose();

  const tieSaddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, 0.038 * S, 0.005 * S, 1, 2.8));
  const tieRingGeo = new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const saddle = makeMesh(`safe_top_tie_saddle_${sx > 0 ? 'l' : 'r'}`, tieSaddleGeo, matTrim);
    saddle.position.set(sx * (L.cabW * 0.34), L.cabTopY + 0.026 * S, -L.cabD * 0.24);
    animGroup.add(saddle);

    const ring = makeMesh(`safe_top_tie_ring_${sx > 0 ? 'l' : 'r'}`, tieRingGeo, matSteel);
    ring.rotation.x = Math.PI * 0.32;
    ring.position.set(sx * (L.cabW * 0.34), L.cabTopY + 0.042 * S, -L.cabD * 0.22);
    animGroup.add(ring);
  }
  tieSaddleGeo.dispose(); tieRingGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.095 * S, 0.064 * S, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      for (const [bTag, by] of [['top', L.cabTopY - 0.045 * S], ['bot', L.cabBaseY + 0.048 * S]]) {
        const bumper = makeMesh(`safe_bumper_${bTag}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrim);
        bumper.position.set(sx * (L.cabW * 0.5 - 0.020 * S), by, sz * (L.cabD * 0.5 - 0.020 * S));
        animGroup.add(bumper);
      }
    }
  }
  bumperGeo.dispose();

  // Side recessed grab handles
  const sideBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, 0.028 * S, 0.006 * S, 1, 2.6));
  const sideBarGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.19 * S], [0, 0.19 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const [hIdx, hz] of [[1, -0.095 * S], [2, 0.095 * S]]) {
      const brk = makeMesh(`safe_side_bracket_${sx > 0 ? 'l' : 'r'}_${hIdx}`, sideBracketGeo, matTrim);
      brk.position.set(sx * (L.cabW * 0.5 + 0.008 * S), L.cabMidY + 0.14 * S, hz);
      animGroup.add(brk);
    }
    const bar = makeMesh(`safe_side_handle_${sx > 0 ? 'l' : 'r'}`, sideBarGeo, matSteel);
    bar.rotation.x = Math.PI * 0.5;
    bar.position.set(sx * (L.cabW * 0.5 + 0.022 * S), L.cabMidY + 0.14 * S, -0.095 * S);
    animGroup.add(bar);
  }
  sideBracketGeo.dispose(); sideBarGeo.dispose();

  // Back-3/4 Polish: Structural ribs, rear dehumidifier housing & spec plate
  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.cabH - 0.24 * S, 0.024 * S, 0.007 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`safe_back_rib_${sx > 0 ? 'l' : 'r'}`, backRibGeo, matTrim);
    rib.position.set(sx * (L.cabW * 0.28), L.cabMidY, -L.cabD * 0.5 - 0.006 * S);
    animGroup.add(rib);
  }
  backRibGeo.dispose();

  const ventBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const ventBox = markNamedPart(makeMesh('safe_rear_dehumidifier', ventBoxGeo, matTrim));
  ventBox.position.set(0, L.cabBaseY + 0.22 * S, -L.cabD * 0.5 - 0.012 * S);
  animGroup.add(ventBox);
  ventBoxGeo.dispose();

  const grommetGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.018 * S], [0.016 * S, 0.024 * S], [0, 0.024 * S]], 12);
  const grommet = makeMesh('safe_rear_cable_port', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(0.08 * S, L.cabBaseY + 0.22 * S, -L.cabD * 0.5 - 0.022 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  mountSurfaceDecal('safe_rear_spec_plate', cabMesh, matSpecPlateDecal, [0.24 * S, 0.115 * S], {
    face: '-z',
    offsetUV: [0, 0.24 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3. Interior Cavity Lining, Overhead LED Strip & Optional Tactical Armory Rack
  const backFoamGeo = makeRoundedBox(L.innerW - 0.016 * S, L.innerH - 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5);
  const backFoam = makeMesh('safe_interior_back_liner', backFoamGeo, matFoam);
  backFoam.position.set(0, L.cabMidY, L.innerBackZ + 0.017 * S);
  animGroup.add(backFoam);
  backFoamGeo.dispose();

  const floorFoamGeo = makeRoundedBox(L.innerW - 0.016 * S, 0.018 * S, L.recessDepth - 0.036 * S, 0.004 * S, 1, 2.5);
  const floorFoam = makeMesh('safe_interior_floor_liner', floorFoamGeo, matFoam);
  floorFoam.position.set(0, L.cabBaseY + L.wallT + 0.017 * S, L.innerBackZ + L.recessDepth * 0.5);
  animGroup.add(floorFoam);
  floorFoamGeo.dispose();

  const innerLightGeo = makeRoundedBox(L.innerW * 0.56, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  const innerLight = markNamedPart(makeMesh('safe_interior_led_bar', innerLightGeo, matLed, false));
  innerLight.position.set(0, L.cabTopY - L.wallT - 0.015 * S, L.cabD * 0.5 - 0.08 * S);
  animGroup.add(innerLight);
  innerLightGeo.dispose();

  if (hasInteriorRack) {
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.020 * S, 0.026 * S, L.recessDepth - 0.075 * S, 0.005 * S, 1, 2.6));
    const shelf = markNamedPart(makeMesh('safe_upper_shelf', shelfGeo, matTrim));
    shelf.position.set(0, L.shelfY, L.innerBackZ + (L.recessDepth - 0.055 * S) * 0.5 + 0.012 * S);
    animGroup.add(shelf);
    shelfGeo.dispose();

    const lowerBayH = L.shelfY - (L.cabBaseY + L.wallT + 0.026 * S);
    const dividerGeo = makeRoundedBox(0.022 * S, lowerBayH - 0.008 * S, L.recessDepth - 0.09 * S, 0.004 * S, 1, 2.5);
    const divider = markNamedPart(makeMesh('safe_interior_divider', dividerGeo, matFoam));
    divider.position.set(L.innerW * 0.10, L.cabBaseY + L.wallT + 0.026 * S + lowerBayH * 0.5, L.innerBackZ + (L.recessDepth - 0.07 * S) * 0.5 + 0.014 * S);
    animGroup.add(divider);
    dividerGeo.dispose();

    const rackSpanW = L.innerW * 0.54;
    const rackRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(rackSpanW, 0.032 * S, 0.068 * S, 0.006 * S, 1, 2.5));
    const rackRest = markNamedPart(makeMesh('safe_rifle_barrel_rest', rackRestGeo, matRubber));
    rackRest.position.set(-L.innerW * 0.19, L.cabBaseY + L.wallT + lowerBayH * 0.64, L.innerBackZ + 0.064 * S);
    animGroup.add(rackRest);
    rackRestGeo.dispose();

    const notchPinGeo = makeRoundedBox(0.016 * S, 0.028 * S, 0.044 * S, 0.004 * S, 1, 2.4);
    for (let ni = 0; ni < 4; ni++) {
      const nx = -L.innerW * 0.42 + (ni + 0.5) * (rackSpanW / 4);
      const pin = makeMesh(`safe_rack_divider_peg_${ni + 1}`, notchPinGeo, matTrim);
      pin.position.set(nx, L.cabBaseY + L.wallT + lowerBayH * 0.64, L.innerBackZ + 0.108 * S);
      animGroup.add(pin);
    }
    notchPinGeo.dispose();

    // Sub-shelf on the right gear column
    const subShelfW = L.innerW * 0.36;
    const subShelfGeo = makeRoundedBox(subShelfW, 0.020 * S, L.recessDepth - 0.10 * S, 0.004 * S, 1, 2.5);
    for (const [sIdx, sy] of [[1, 0.34], [2, 0.66]]) {
      const subShelf = makeMesh(`safe_gear_subshelf_${sIdx}`, subShelfGeo, matTrim);
      subShelf.position.set(L.innerW * 0.30, L.cabBaseY + L.wallT + 0.026 * S + lowerBayH * sy, L.innerBackZ + (L.recessDepth - 0.08 * S) * 0.5 + 0.014 * S);
      animGroup.add(subShelf);
    }
    subShelfGeo.dispose();

    // Stylized tactical ammo can resting cleanly on the upper shelf
    const ammoW = 0.24 * S;
    const ammoH = 0.145 * S;
    const ammoD = 0.15 * S;
    const ammoGeo = bakeConvexEdgeHighlight(makeRoundedBox(ammoW, ammoH, ammoD, 0.010 * S, 1, 2.6));
    const ammoCan = markNamedPart(makeMesh('safe_interior_ammo_can', ammoGeo, matAmmo));
    ammoCan.position.set(-L.innerW * 0.22, L.shelfY + 0.011 * S + ammoH * 0.5, L.innerBackZ + 0.20 * S);
    animGroup.add(ammoCan);
    ammoGeo.dispose();

    const ammoLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(ammoW + 0.014 * S, 0.024 * S, ammoD + 0.014 * S, 0.006 * S, 1, 2.6));
    const ammoLid = makeMesh('safe_interior_ammo_lid', ammoLidGeo, matTrim);
    ammoLid.position.set(-L.innerW * 0.22, L.shelfY + 0.011 * S + ammoH + 0.004 * S, L.innerBackZ + 0.20 * S);
    animGroup.add(ammoLid);
    ammoLidGeo.dispose();

    // Compact tactical pistol/optics case on upper-right shelf
    const caseW = 0.20 * S;
    const caseH = 0.072 * S;
    const caseD = 0.16 * S;
    const caseGeo = bakeConvexEdgeHighlight(makeRoundedBox(caseW, caseH, caseD, 0.009 * S, 1, 2.6));
    const pistolCase = markNamedPart(makeMesh('safe_interior_gear_case', caseGeo, matRubber));
    pistolCase.position.set(L.innerW * 0.22, L.shelfY + 0.011 * S + caseH * 0.5, L.innerBackZ + 0.20 * S);
    animGroup.add(pistolCase);
    caseGeo.dispose();
  }

  // 4. External Heavy Barrel Hinges (Cabinet side)
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.088 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.056 * S], [L.rHinge, -0.056 * S], [L.rHinge, 0.056 * S], [0, 0.056 * S]
  ], 12);
  for (const [hIdx, hy] of [[1, L.cabBaseY + L.cabH * 0.22], [2, L.cabBaseY + L.cabH * 0.78]]) {
    const leaf = makeMesh(`safe_hinge_leaf_${hIdx}`, hingeLeafGeo, matTrim);
    leaf.position.set(L.hingeX - 0.010 * S, hy, L.cabD * 0.5 - 0.004 * S);
    animGroup.add(leaf);

    const barrel = makeMesh(`safe_hinge_barrel_${hIdx}`, hingeBarrelGeo, matSteel);
    barrel.position.set(L.hingeX, hy, L.hingeZ);
    animGroup.add(barrel);
  }
  hingeLeafGeo.dispose(); hingeBarrelGeo.dispose();

  // 5. Hinged Armored Vault Door (`door_l_pivot` -> `door_open_offset`, Zeroed Rest Pose)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.cabMidY, L.hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-118, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.85, 0] });

  const doorSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.015 * S, 2, L.smoothness));
  const doorSlab = markNamedPart(makeMesh('safe_vault_door', doorSlabGeo, matArmor));
  doorSlab.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5 - 0.014 * S);
  doorOffset.add(doorSlab);
  doorSlabGeo.dispose();

  // Raised armored front faceplate frame on door
  const facePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.095 * S, L.doorH - 0.11 * S, 0.020 * S, 0.010 * S, 2, L.smoothness));
  const facePlate = makeMesh('safe_door_armor_plate', facePlateGeo, matTrim);
  facePlate.position.set(L.doorW * 0.5, 0, L.doorThick - 0.012 * S);
  doorOffset.add(facePlate);
  facePlateGeo.dispose();

  // Door corner bolts/rivets (1.5x chunky hardware)
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const rx of [0.095 * S, L.doorW - 0.095 * S]) {
    for (const ry of [-L.doorH * 0.42, 0, L.doorH * 0.42]) {
      const rMesh = makeMesh(`safe_door_rivet_${rx > L.doorW * 0.5 ? 'r' : 'l'}_${Math.round((ry + 1) * 10)}`, rivetGeo, matSteel);
      rMesh.position.set(rx, ry, L.doorThick + 0.001 * S);
      doorOffset.add(rMesh);
    }
  }
  rivetGeo.dispose();

  // Heavy Live Locking Bolts on the door's +X free edge
  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.056 * S], [L.rBolt * 0.86, 0.064 * S], [0, 0.064 * S]
  ], 12);
  for (const [bIdx, by] of [[1, -L.doorH * 0.30], [2, 0], [3, L.doorH * 0.30]]) {
    const bolt = makeMesh(`safe_locking_bolt_${bIdx}`, boltGeo, matSteel);
    bolt.rotation.z = -Math.PI * 0.5;
    bolt.position.set(L.doorW - 0.016 * S, by, L.doorThick * 0.5 - 0.014 * S);
    doorOffset.add(bolt);
  }
  boltGeo.dispose();

  // Interior door MOLLE organizer rails when rack is enabled
  if (hasInteriorRack) {
    const molleGeo = makeRoundedBox(L.doorW * 0.72, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    for (const [mIdx, my] of [[1, -0.34 * S], [2, -0.12 * S], [3, 0.12 * S], [4, 0.34 * S]]) {
      const rail = makeMesh(`safe_door_molle_rail_${mIdx}`, molleGeo, matRubber);
      rail.position.set(L.doorW * 0.5, my, -0.018 * S);
      doorOffset.add(rail);
    }
    molleGeo.dispose();
  }

  // Biometric Keypad Console + Status LED Beacon (High-contrast focal affordance)
  const keypadW = 0.19 * S;
  const keypadH = 0.21 * S;
  const keypadBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(keypadW, keypadH, 0.030 * S, 0.009 * S, 1, 2.6));
  const keypadBezel = markNamedPart(makeMesh('safe_keypad_console', keypadBezelGeo, matTrim));
  keypadBezel.position.set(L.doorW * 0.5, L.doorH * 0.20, L.doorThick + 0.008 * S);
  doorOffset.add(keypadBezel);
  keypadBezelGeo.dispose();

  mountSurfaceDecal('safe_keypad_face', keypadBezel, matKeypadDecal, [keypadW - 0.028 * S, keypadH - 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  const ledBeaconGeo = makeRoundedBox(0.11 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  const ledBeacon = markNamedPart(makeMesh('safe_status_beacon', ledBeaconGeo, matLed, false));
  ledBeacon.position.set(L.doorW * 0.5, L.doorH * 0.20 + keypadH * 0.5 + 0.016 * S, L.doorThick + 0.010 * S);
  doorOffset.add(ledBeacon);
  ledBeaconGeo.dispose();

  mountSurfaceDecal('safe_front_stencil', facePlate, matStencilDecal, [0.26 * S, 0.125 * S], {
    face: '+z',
    offsetUV: [0, -L.doorH * 0.28],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 6. Articulated Rotary 3-Spoke Vault Wheel (`handle_wheel_pivot`, Zeroed Rest Pose)
  const wheelPivot = markNamedPart(mountPivotAtLocal('handle_wheel_pivot', doorOffset, [L.doorW * 0.5, -L.doorH * 0.06, L.doorThick + 0.018 * S], {
    role: 'vault_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const wheelOffset = makeOffsetGroup(wheelPivot, 'handle_wheel_offset', { rot: [0, 0, -openAmount * 1.15] });

  const escutcheonGeo = makeLatheProfile([
    [0, 0], [L.rHub * 1.48, 0], [L.rHub * 1.36, 0.020 * S], [0, 0.020 * S]
  ], 16);
  const escutcheon = makeMesh('safe_wheel_escutcheon', escutcheonGeo, matTrim);
  escutcheon.rotation.x = Math.PI * 0.5;
  escutcheon.position.set(0, 0, -0.016 * S);
  wheelOffset.add(escutcheon);
  escutcheonGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, 0], [L.rHub, 0], [L.rHub, 0.048 * S], [L.rHub * 0.82, 0.058 * S], [0, 0.058 * S]
  ], 16);
  const wheelHub = markNamedPart(makeMesh('safe_wheel_hub', hubGeo, matSteel));
  wheelHub.rotation.x = Math.PI * 0.5;
  wheelHub.position.set(0, 0, 0);
  wheelOffset.add(wheelHub);
  hubGeo.dispose();

  const spokeLen = 0.145 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.85, 0], [L.rKnob, 0.016 * S], [L.rKnob, 0.046 * S], [L.rKnob * 0.72, 0.056 * S], [0, 0.056 * S]
  ], 12);
  for (let si = 0; si < 3; si++) {
    const ang = (si * Math.PI * 2) / 3 + Math.PI * 0.5;
    const dx = Math.cos(ang) * spokeLen;
    const dy = Math.sin(ang) * spokeLen;
    makeStrutBetween(
      `safe_wheel_spoke_${si + 1}`,
      [0, 0, 0.036 * S],
      [dx, dy, 0.048 * S],
      [0.013 * S, 0.011 * S],
      matSteel,
      { embedA: 0.012 * S, embedB: 0.008 * S, radialSeg: 10, parent: wheelOffset }
    );
    const knob = makeMesh(`safe_wheel_knob_${si + 1}`, knobGeo, matRubber);
    knob.rotation.z = ang - Math.PI * 0.5;
    knob.position.set(dx * 0.92, dy * 0.92, 0.048 * S);
    wheelOffset.add(knob);
  }
  knobGeo.dispose();

  // 7. Standard Hardware Interface Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.cabBaseY + L.wallT + 0.04 * S, L.innerBackZ + L.recessDepth * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.shelfY + 0.016 * S, L.innerBackZ + 0.20 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'weapon_ranged']
  });
  addSocket('slot_2', animGroup, [-L.innerW * 0.20, L.cabBaseY + L.wallT + 0.03 * S, L.innerBackZ + 0.16 * S], [0, 0, 0], {
    accepts: ['weapon_ranged', 'weapon_melee', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.cabTopY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, cabMesh, topCrown], {
    name: 'col_safe_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([doorSlab, keypadBezel, wheelHub], {
    name: 'col_safe_door',
    type: 'box',
    parentNode: doorOffset,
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