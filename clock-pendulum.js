// Asset: clock_pendulum | Pack: interior | OpenPoly3D V1.0 Recipe
// Artisan Grandfather Pendulum Clock with swinging brass pendulum, 10:10 articulated hands, hollow cabinet, and openable glass door.
export const meta = {
  id: 'clock_pendulum',
  name: 'Artisan Pendulum Clock',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'openable_cabinet', 'kinetic_pendulum', 'customizable_colorway'],
  sceneTags: ['clock', 'pendulum', 'grandfather_clock', 'interior', 'furniture', 'brass', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the lower pendulum cabinet cavity for hidden keepsakes or glowing relics',
    top_stack: 'Top crown plinth surface for placing small decorative figurines or candles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_brass',
      options: ['mahogany_brass', 'ebony_silver', 'walnut_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clockHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.95,
      min: 1.55,
      max: 2.25,
      step: 0.05
    },
    hasCrownFinials: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mahogany Grandfather Clock',
      values: { colorway: 'mahogany_brass', accentColor: '', clockHeight: 1.95, hasCrownFinials: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Walnut Mantel Tower',
      values: { colorway: 'walnut_emerald', accentColor: '', clockHeight: 1.55, hasCrownFinials: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Ebony Hall Clock',
      values: { colorway: 'ebony_silver', accentColor: '', clockHeight: 2.25, hasCrownFinials: true, openAmount: 0.65, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight Chime Glow',
      values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', clockHeight: 2.00, hasCrownFinials: true, openAmount: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Modern Flat-Crown Clock',
      values: { colorway: 'ebony_silver', accentColor: '#00E5FF', clockHeight: 1.75, hasCrownFinials: false, openAmount: 0.50, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'antique_mantel_clock',
    'vintage_pocket_watch',
    'carved_mahogany_bookshelf',
    'brass_floor_candelabra'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_brass', 'ebony_silver', 'walnut_emerald'], 'mahogany_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clockHeight = clamp(options.clockHeight, 1.55, 2.25, 1.95);
  const hasCrownFinials = options.hasCrownFinials !== undefined ? Boolean(options.hasCrownFinials) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, clockHeight, hasCrownFinials, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    mahogany_brass: { wood: '#6E3B26', woodDark: '#4A2518', metal: '#D4A24C', iron: '#343A42', velvet: '#6B1F2A', glow: '#FF9E2C', dialBg: '#FFF6E5', dialInk: '#2B1E14' },
    ebony_silver:   { wood: '#2E333B', woodDark: '#1E2228', metal: '#C2CDD8', iron: '#48505C', velvet: '#1F3A56', glow: '#00E5FF', dialBg: '#F4F7FA', dialInk: '#1A2028' },
    walnut_emerald: { wood: '#7A5230', woodDark: '#52341C', metal: '#CFA049', iron: '#3A423E', velvet: '#1F4D3A', glow: '#FFB84D', dialBg: '#FCF4DF', dialInk: '#242A22' }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = clockHeight * S;
  const footH = 0.052 * S;
  const baseW = 0.54 * S;
  const baseD = 0.36 * S;
  const baseH = totalH * 0.20;
  const baseCapH = 0.042 * S;
  const waistBotY = footH + baseH + baseCapH;
  const waistW = 0.46 * S;
  const waistD = 0.29 * S;
  const waistH = totalH * 0.43;
  const waistTopY = waistBotY + waistH;
  const hoodCollarH = 0.042 * S;
  const hoodBotY = waistTopY + hoodCollarH;
  const hoodW = 0.50 * S;
  const hoodD = 0.33 * S;
  const hoodH = totalH * 0.23;
  const hoodTopY = hoodBotY + hoodH;
  const corniceH = 0.048 * S;
  const crownTopY = hoodTopY + corniceH;
  const rDial = Math.min(hoodW, hoodH) * 0.37;
  const pendulumLen = waistH * 0.60;
  const rBob = 0.066 * S;

  const L = strictLayout({
    S, totalH, footH, baseW, baseD, baseH, baseCapH,
    waistBotY, waistW, waistD, waistH, waistTopY,
    hoodCollarH, hoodBotY, hoodW, hoodD, hoodH, hoodTopY,
    corniceH, crownTopY, rDial, pendulumLen, rBob,
    smooth: roleProfile.smoothness || 2.45
  });

  const matWood = makeMat('mat_clock_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
  const matWoodDark = makeMat('mat_clock_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.78, metalness: 0.02 });
  const matVelvet = makeMat('mat_clock_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
  const matBrass = makeMat('mat_clock_brass', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_clock_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_clock_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    ctx2d.fillStyle = pal.dialBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.dialInk;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.62, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = i % 5 === 0;
      const r0 = isHour ? rad * 0.80 : rad * 0.83;
      const r1 = rad * 0.86;
      ctx2d.strokeStyle = pal.dialInk;
      ctx2d.lineWidth = isHour ? 5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();
    }

    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = pal.dialInk;
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const nx = cx + Math.cos(ang) * rad * 0.72;
      const ny = cy + Math.sin(ang) * rad * 0.72;
      ctx2d.fillText(numerals[i], nx, ny, 56);
    }

    ctx2d.fillStyle = pal.metal;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - rad * 0.24, rad * 0.16, Math.PI, 0);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E2D4A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - rad * 0.24, rad * 0.13, Math.PI, 0);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFE082';
    ctx2d.beginPath();
    ctx2d.arc(cx + rad * 0.03, cy - rad * 0.30, rad * 0.045, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.dialInk;
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.fillText('CHRONO', cx, cy + rad * 0.32, 140);
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.42, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.0,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clock_wood) matByName.mat_clock_wood.color.set(p.wood);
    if (matByName.mat_clock_wood_dark) matByName.mat_clock_wood_dark.color.set(p.woodDark);
    if (matByName.mat_clock_velvet) matByName.mat_clock_velvet.color.set(p.velvet);
    if (matByName.mat_clock_brass) matByName.mat_clock_brass.color.set(p.metal);
    if (matByName.mat_clock_iron) matByName.mat_clock_iron.color.set(p.iron);
    if (matByName.mat_clock_glow) {
      matByName.mat_clock_glow.color.set(g);
      setDayEmissive(matByName.mat_clock_glow, g, 0.16);
      setNightEmissive(matByName.mat_clock_glow, g, 1.45);
    }
    if (matByName.mat_clock_dial_decal) {
      setDayEmissive(matByName.mat_clock_dial_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_clock_dial_decal, g, 0.55);
    }
  });

  // 1. Base Plinth & Turned Bun Feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.044 * S, L.footH * 0.45],
    [0.036 * S, L.footH * 0.85], [0.042 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`clock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWoodDark);
      foot.position.set(sx * (L.baseW * 0.5 - 0.072 * S), 0, sz * (L.baseD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.016 * S, 2, L.smooth);
  const plinthMesh = markNamedPart(makeMesh('clock_base_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const wainscotGeo = makeRecessedPanel(L.baseW * 0.78, L.baseH * 0.72, 0.022 * S, 0.032 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const wainscot = makeMesh('clock_base_wainscot', wainscotGeo, matWoodDark);
  wainscot.position.set(0, L.footH + L.baseH * 0.5, L.baseD * 0.5 + 0.007 * S);
  animGroup.add(wainscot);
  wainscotGeo.dispose();

  const baseCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.036 * S, L.baseCapH, L.baseD + 0.032 * S, 0.012 * S, 2, 2.6, 0.94));
  const baseCap = markNamedPart(makeMesh('clock_base_molding', baseCapGeo, matWoodDark));
  baseCap.position.set(0, L.footH + L.baseH + L.baseCapH * 0.5, 0);
  animGroup.add(baseCap);
  baseCapGeo.dispose();

  // 2. Hollow Pendulum Trunk Cabinet
  const trunkGeo = makeRecessedPanel(L.waistW, L.waistH, L.waistD, 0.044 * S, L.waistD * 0.78, 0.012 * S, { upAxis: '+z' });
  const trunkMesh = markNamedPart(makeMesh('clock_waist_trunk', trunkGeo, matWood));
  trunkMesh.position.set(0, L.waistBotY + L.waistH * 0.5, 0);
  animGroup.add(trunkMesh);
  trunkGeo.dispose();

  const velvetBackGeo = makeRoundedBox(L.waistW - 0.105 * S, L.waistH - 0.105 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const velvetBack = makeMesh('clock_cabinet_velvet_back', velvetBackGeo, matVelvet);
  velvetBack.position.set(0, L.waistBotY + L.waistH * 0.5, -L.waistD * 0.5 + 0.074 * S);
  animGroup.add(velvetBack);
  velvetBackGeo.dispose();

  const innerLightGeo = makeRoundedBox(L.waistW * 0.44, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.4);
  const innerLight = makeMesh('clock_cabinet_accent_lamp', innerLightGeo, matGlow, false);
  innerLight.position.set(0, L.waistTopY - 0.052 * S, 0.04 * S);
  animGroup.add(innerLight);
  innerLightGeo.dispose();

  const pilasterGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.04 * S], [0.018 * S, 0.06 * S],
    [0.018 * S, L.waistH - 0.06 * S], [0.024 * S, L.waistH - 0.04 * S],
    [0.024 * S, L.waistH], [0, L.waistH]
  ], 10);
  for (const sgn of [-1, 1]) {
    const pil = makeMesh(`clock_waist_pilaster_${sgn > 0 ? 'l' : 'r'}`, pilasterGeo, matWoodDark);
    pil.position.set(sgn * (L.waistW * 0.5 + 0.006 * S), L.waistBotY, L.waistD * 0.5 - 0.036 * S);
    animGroup.add(pil);
  }
  pilasterGeo.dispose();

  // Rear Service Door Panel & Brass Latches (Back 3/4 Polish)
  const rearPanelGeo = makeRecessedPanel(L.waistW * 0.76, L.waistH * 0.76, 0.020 * S, 0.028 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' });
  const rearPanel = markNamedPart(makeMesh('clock_rear_service_panel', rearPanelGeo, matWoodDark));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.waistBotY + L.waistH * 0.5, -L.waistD * 0.5 - 0.007 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.046 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  for (const ly of [0.34, 0.66]) {
    const latch = makeMesh(`clock_rear_latch_${ly > 0.5 ? 'top' : 'bot'}`, latchGeo, matBrass);
    latch.position.set(L.waistW * 0.34, L.waistBotY + L.waistH * ly, -L.waistD * 0.5 - 0.014 * S);
    animGroup.add(latch);
  }
  latchGeo.dispose();

  // 3. Swinging Brass Lyre Pendulum
  const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.waistTopY - 0.056 * S, 0.018 * S], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-11, 11] },
    idleMotion: { swayAmpDeg: 9, swayHz: 0.5 }
  }));
  const pendulumOff = makeOffsetGroup(pendulumPivot, 'pendulum_swing_offset', { rot: [0, 0, 0.10] });

  const suspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.028 * S, 0.006 * S, 1, 2.6));
  const suspBlock = makeMesh('pendulum_suspension_collar', suspGeo, matBrass);
  suspBlock.position.set(0, 0, 0);
  pendulumOff.add(suspBlock);
  suspGeo.dispose();

  makeStrutBetween('pendulum_rod_center', [0, 0, 0], [0, -L.pendulumLen, 0], 0.006 * S, matBrass, { parent: pendulumOff, embed: 0.010 * S });
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(`pendulum_lyre_rod_${tag}`, [sgn * 0.016 * S, -0.02 * S, 0], [sgn * 0.022 * S, -L.pendulumLen + L.rBob * 0.75, 0], 0.0045 * S, matBrass, { parent: pendulumOff, embed: 0.008 * S });
  }
  const lyreBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const lyreBar = makeMesh('pendulum_lyre_crossbar', lyreBarGeo, matBrass);
  lyreBar.position.set(0, -L.pendulumLen * 0.56, 0);
  pendulumOff.add(lyreBar);
  lyreBarGeo.dispose();

  const bobGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rBob * 0.52, -0.020 * S], [L.rBob * 0.90, -0.010 * S],
    [L.rBob, 0], [L.rBob * 0.90, 0.010 * S], [L.rBob * 0.52, 0.020 * S], [0, 0.022 * S]
  ], 18);
  const bobMesh = markNamedPart(makeMesh('pendulum_brass_bob', bobGeo, matBrass));
  bobMesh.rotation.x = Math.PI * 0.5;
  bobMesh.position.set(0, -L.pendulumLen, 0);
  pendulumOff.add(bobMesh);
  bobGeo.dispose();

  const bobRing = makeMesh('pendulum_bob_bezel', new THREE.TorusGeometry(L.rBob * 0.98, 0.007 * S, 8, 20), matBrass);
  bobRing.position.set(0, -L.pendulumLen, 0);
  pendulumOff.add(bobRing);

  const bobGem = makeMesh('pendulum_bob_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matGlow, false);
  bobGem.scale.set(1, 1, 0.55);
  bobGem.position.set(0, -L.pendulumLen, 0.020 * S);
  pendulumOff.add(bobGem);

  const nutGeo = makeLatheProfile([
    [0, -0.036 * S], [0.008 * S, -0.032 * S], [0.015 * S, -0.016 * S], [0.010 * S, 0], [0, 0]
  ], 10);
  const ratingNut = makeMesh('pendulum_rating_nut', nutGeo, matBrass);
  ratingNut.position.set(0, -L.pendulumLen - L.rBob + 0.006 * S, 0);
  pendulumOff.add(ratingNut);
  nutGeo.dispose();

  // 4. Twin Counterweights & Chains (Structure Knob)
  if (hasCrownFinials) {
    const rWeight = 0.024 * S;
    const weightH = 0.165 * S;
    const weightGeo = makeLatheProfile([
      [0, -weightH * 0.5], [rWeight * 0.72, -weightH * 0.5], [rWeight, -weightH * 0.42],
      [rWeight, weightH * 0.42], [rWeight * 0.75, weightH * 0.5], [0, weightH * 0.5]
    ], 12);
    for (const [tag, wx, wyFrac] of [['l', 0.112 * S, 0.68], ['r', -0.112 * S, 0.54]]) {
      const wy = L.waistBotY + L.waistH * wyFrac;
      const wMesh = makeMesh(`clock_counterweight_${tag}`, weightGeo, matBrass);
      wMesh.position.set(wx, wy, -0.034 * S);
      animGroup.add(wMesh);
      makeStrutBetween(`clock_weight_chain_${tag}`, [wx, L.waistTopY - 0.044 * S, -0.034 * S], [wx, wy + weightH * 0.48, -0.034 * S], 0.0035 * S, matIron, { parent: animGroup, embed: 0.006 * S });
    }
    weightGeo.dispose();
  }

  // 5. Openable Front Glass Pendulum Door (Hinged at Viewer-Left -X, Swings Outward +Z via -Y)
  const doorW = L.waistW - 0.048 * S;
  const doorH = L.waistH - 0.048 * S;
  const stileW = 0.036 * S;
  const doorThick = 0.022 * S;

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-doorW * 0.5, L.waistBotY + L.waistH * 0.5, L.waistD * 0.5 + 0.014 * S], {
    role: 'cabinet_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, doorH, doorThick, 0.005 * S, 1, 2.6));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW - stileW * 2 + 0.006 * S, stileW, doorThick - 0.004 * S, 0.005 * S, 1, 2.6));
  const stileL = markNamedPart(makeMesh('clock_door_stile_hinge', stileGeo, matWoodDark));
  stileL.position.set(stileW * 0.5, 0, 0);
  const stileR = makeMesh('clock_door_stile_latch', stileGeo, matWoodDark);
  stileR.position.set(doorW - stileW * 0.5, 0, 0);
  const railTop = makeMesh('clock_door_rail_top', railGeo, matWoodDark);
  railTop.position.set(doorW * 0.5, doorH * 0.5 - stileW * 0.5, 0);
  const railBot = makeMesh('clock_door_rail_bot', railGeo, matWoodDark);
  railBot.position.set(doorW * 0.5, -doorH * 0.5 + stileW * 0.5, 0);
  doorOff.add(stileL, stileR, railTop, railBot);
  stileGeo.dispose(); railGeo.dispose();

  const glassPaneGeo = new THREE.BoxGeometry(doorW - stileW * 1.9, doorH - stileW * 1.9, 0.005 * S);
  const glassPane = makeMesh('clock_door_glass', glassPaneGeo, matGlass, false);
  glassPane.position.set(doorW * 0.5, 0, 0);
  doorOff.add(glassPane);
  glassPaneGeo.dispose();

  const hingeGeo = makeLatheProfile([[0, -0.022 * S], [0.008 * S, -0.022 * S], [0.008 * S, 0.022 * S], [0, 0.022 * S]], 8);
  for (const hy of [-doorH * 0.34, doorH * 0.34]) {
    const hPin = makeMesh(`clock_door_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matBrass);
    hPin.position.set(0, hy, 0.004 * S);
    doorOff.add(hPin);
  }
  hingeGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.007 * S, 0.012 * S], [0.014 * S, 0.022 * S], [0.011 * S, 0.028 * S], [0, 0.030 * S]
  ], 10);
  const doorKnob = makeMesh('clock_door_knob', knobGeo, matBrass);
  doorKnob.rotation.x = Math.PI * 0.5;
  doorKnob.position.set(doorW - stileW * 0.5, 0, doorThick * 0.5 - 0.002 * S);
  doorOff.add(doorKnob);
  knobGeo.dispose();

  // 6. Hood / Clock Dial Housing
  const hoodCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.036 * S, L.hoodCollarH, L.hoodD + 0.032 * S, 0.011 * S, 2, 2.6, 1.05));
  const hoodCollar = makeMesh('clock_hood_collar', hoodCollarGeo, matWoodDark);
  hoodCollar.position.set(0, L.waistTopY + L.hoodCollarH * 0.5, 0);
  animGroup.add(hoodCollar);
  hoodCollarGeo.dispose();

  const hoodGeo = makeRoundedBox(L.hoodW, L.hoodH, L.hoodD, 0.016 * S, 2, L.smooth);
  const hoodMesh = markNamedPart(makeMesh('clock_hood_housing', hoodGeo, matWood));
  hoodMesh.position.set(0, L.hoodBotY + L.hoodH * 0.5, 0);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const hoodColGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.035 * S], [0.020 * S, 0.055 * S],
    [0.019 * S, L.hoodH - 0.055 * S], [0.026 * S, L.hoodH - 0.035 * S],
    [0.026 * S, L.hoodH], [0, L.hoodH]
  ], 10);
  const sideGrilleGeo = makeRecessedPanel(0.020 * S, L.hoodH * 0.58, L.hoodD * 0.52, 0.018 * S, 0.010 * S, 0.004 * S, { upAxis: '+x' });
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const col = makeMesh(`clock_hood_column_${tag}`, hoodColGeo, matWoodDark);
    col.position.set(sgn * (L.hoodW * 0.5 + 0.004 * S), L.hoodBotY, L.hoodD * 0.5 - 0.026 * S);
    animGroup.add(col);

    const grille = makeMesh(`clock_hood_vent_${tag}`, sideGrilleGeo, matBrass);
    if (sgn < 0) grille.rotation.y = Math.PI;
    grille.position.set(sgn * (L.hoodW * 0.5 + 0.006 * S), L.hoodBotY + L.hoodH * 0.5, -0.015 * S);
    animGroup.add(grille);
  }
  hoodColGeo.dispose(); sideGrilleGeo.dispose();

  // Clock Face Plate, Brass Bezel, 512px Dial Decal, Articulated Hands & Protective Glass
  const dialCenterY = L.hoodBotY + L.hoodH * 0.5;
  const dialPlateGeo = new THREE.CylinderGeometry(L.rDial, L.rDial, 0.016 * S, 24);
  dialPlateGeo.rotateX(Math.PI * 0.5);
  const dialPlate = markNamedPart(makeMesh('clock_dial_plate', dialPlateGeo, matBrass));
  dialPlate.position.set(0, dialCenterY, L.hoodD * 0.5 + 0.006 * S);
  animGroup.add(dialPlate);
  dialPlateGeo.dispose();

  mountSurfaceDecal('clock_dial_decal', dialPlate, matDialDecal, [L.rDial * 1.84, L.rDial * 1.84], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bezelMesh = markNamedPart(makeMesh('clock_dial_bezel', new THREE.TorusGeometry(L.rDial * 0.99, 0.016 * S, 10, 28), matBrass));
  bezelMesh.position.set(0, dialCenterY, L.hoodD * 0.5 + 0.018 * S);
  animGroup.add(bezelMesh);

  // Articulated Hour & Minute Hands (10:10 Classic Hero Pose via Offset Groups)
  const hourPivot = markNamedPart(mountPivotAtLocal('hour_hand_pivot', animGroup, [0, dialCenterY, L.hoodD * 0.5 + 0.022 * S], {
    role: 'clock_hour_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -0.0014, spinAxis: 'z' }
  }));
  const hourOff = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0, 0.87] });
  const hourGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.007 * S, -0.022 * S], [0.007 * S, -0.022 * S], [0.009 * S, L.rDial * 0.36],
    [0.016 * S, L.rDial * 0.44], [0, L.rDial * 0.56], [-0.016 * S, L.rDial * 0.44], [-0.009 * S, L.rDial * 0.36]
  ], 0.005 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }));
  const hourMesh = makeMesh('clock_hand_hour', hourGeo, matIron);
  hourOff.add(hourMesh);
  hourGeo.dispose();

  const minutePivot = markNamedPart(mountPivotAtLocal('minute_hand_pivot', animGroup, [0, dialCenterY, L.hoodD * 0.5 + 0.029 * S], {
    role: 'clock_minute_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -0.0167, spinAxis: 'z' }
  }));
  const minuteOff = makeOffsetGroup(minutePivot, 'minute_hand_offset', { rot: [0, 0, -1.05] });
  const minGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.005 * S, -0.026 * S], [0.005 * S, -0.026 * S], [0.006 * S, L.rDial * 0.62],
    [0.011 * S, L.rDial * 0.69], [0, L.rDial * 0.80], [-0.011 * S, L.rDial * 0.69], [-0.006 * S, L.rDial * 0.62]
  ], 0.004 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 }));
  const minMesh = makeMesh('clock_hand_minute', minGeo, matIron);
  minuteOff.add(minMesh);
  minGeo.dispose();

  const centerCap = makeMesh('clock_hands_center_cap', new THREE.SphereGeometry(0.014 * S, 10, 8), matBrass);
  centerCap.scale.set(1, 1, 0.55);
  centerCap.position.set(0, dialCenterY, L.hoodD * 0.5 + 0.032 * S);
  animGroup.add(centerCap);

  const dialGlassGeo = new THREE.CylinderGeometry(L.rDial * 0.96, L.rDial * 0.96, 0.004 * S, 24);
  dialGlassGeo.rotateX(Math.PI * 0.5);
  const dialGlass = makeMesh('clock_dial_glass', dialGlassGeo, matGlass, false);
  dialGlass.position.set(0, dialCenterY, L.hoodD * 0.5 + 0.038 * S);
  animGroup.add(dialGlass);
  dialGlassGeo.dispose();

  // 7. Crown Cornice, Swan-Neck Pediment & Turned Brass Finials
  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.068 * S, L.corniceH, L.hoodD + 0.060 * S, 0.013 * S, 2, 2.5, 1.06));
  const corniceMesh = markNamedPart(makeMesh('clock_crown_cornice', corniceGeo, matWoodDark));
  corniceMesh.position.set(0, L.hoodTopY + L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  let topSocketY = L.crownTopY;
  if (hasCrownFinials) {
    const pedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0.032 * S, 0], [L.hoodW * 0.48, 0], [L.hoodW * 0.44, 0.068 * S],
      [L.hoodW * 0.28, 0.135 * S], [0.11 * S, 0.148 * S], [0.055 * S, 0.095 * S],
      [0.032 * S, 0.072 * S]
    ], L.hoodD * 0.72, 0.010 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
      const ped = makeMesh(`clock_crown_pediment_${sgn > 0 ? 'l' : 'r'}`, pedGeo, matWood);
      if (sgn < 0) ped.rotation.y = Math.PI;
      ped.position.set(0, L.crownTopY - 0.008 * S, 0);
      animGroup.add(ped);
    }
    pedGeo.dispose();

    const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.095 * S, 0.088 * S, 0.010 * S, 1, 2.6));
    const plinthTop = makeMesh('clock_crown_center_plinth', plinthTopGeo, matWoodDark);
    plinthTop.position.set(0, L.crownTopY + 0.042 * S, 0);
    animGroup.add(plinthTop);
    plinthTopGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.014 * S, 0.022 * S], [0.026 * S, 0.052 * S],
      [0.018 * S, 0.082 * S], [0.009 * S, 0.112 * S], [0.003 * S, 0.138 * S], [0, 0.142 * S]
    ], 12);
    const centerFinial = markNamedPart(makeMesh('clock_finial_center', finialGeo, matBrass));
    centerFinial.position.set(0, L.crownTopY + 0.085 * S, 0);
    animGroup.add(centerFinial);

    for (const sgn of [-1, 1]) {
      const sideFinial = makeMesh(`clock_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
      sideFinial.scale.set(0.82, 0.82, 0.82);
      sideFinial.position.set(sgn * (L.hoodW * 0.45), L.crownTopY - 0.006 * S, L.hoodD * 0.28);
      animGroup.add(sideFinial);
    }
    finialGeo.dispose();
    topSocketY = L.crownTopY + 0.090 * S;
  }

  // 8. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.waistBotY + 0.052 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_clock_body',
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