// Asset: yarn_winder | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: rotary_mechanism | Cozy Artisan Wood Tabletop Yarn Ball Winder

export const meta = {
  id: 'yarn_winder',
  name: 'Artisan Yarn Ball Winder',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'rotary_crank', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'yarn', 'winder', 'textile', 'workshop', 'cozy', 'artisan', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial of the rotating yarn spool for status markers or small craft props',
    slot_1: 'Yarn guide eyelet loop on the folding arm for feeding thread or yarn skeins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'mint_enamel', 'cherry_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spoolSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    hasYarnCake: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCraftLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    crankTurn: {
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
      label: 'Walnut & Brass Winder',
      values: { colorway: 'walnut_brass', accentColor: '', spoolSize: 1.0, hasYarnCake: true, hasCraftLamp: true, crankTurn: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Bare Bobbin',
      values: { colorway: 'mint_enamel', accentColor: '', spoolSize: 0.75, hasYarnCake: false, hasCraftLamp: false, crankTurn: 0.2, nightMode: false }
    },
    grand_max: {
      label: 'Jumbo Cherry Yarn Cake',
      values: { colorway: 'cherry_copper', accentColor: '#C93B4B', spoolSize: 1.30, hasYarnCake: true, hasCraftLamp: true, crankTurn: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Late-Night Knitting Lamp',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', spoolSize: 1.05, hasYarnCake: true, hasCraftLamp: true, crankTurn: 0.7, nightMode: true }
    },
    alt_silhouette: {
      label: 'Mint Enamel Bare Spool',
      values: { colorway: 'mint_enamel', accentColor: '#2F6FD6', spoolSize: 1.15, hasYarnCake: false, hasCraftLamp: true, crankTurn: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_yarn_swift',
    'knitter_project_basket',
    'bamboo_knitting_needles',
    'tailor_pincushion_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'mint_enamel', 'cherry_copper'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spoolSize = clamp(options.spoolSize, 0.75, 1.30, 1.0);
  const hasYarnCake = options.hasYarnCake !== undefined ? Boolean(options.hasYarnCake) : true;
  const hasCraftLamp = options.hasCraftLamp !== undefined ? Boolean(options.hasCraftLamp) : true;
  const crankTurn = clamp(options.crankTurn, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, spoolSize, hasYarnCake, hasCraftLamp, crankTurn, nightMode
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
    walnut_brass:  { wood: '#7E502C', body: '#3B424C', brass: '#D4A24C', steel: '#B8C4D0', yarn: '#C94A58', yarnAlt: '#E27A84', glow: '#FF9E2C' },
    mint_enamel:   { wood: '#A97848', body: '#4D9B8B', brass: '#DFB662', steel: '#C2CDD8', yarn: '#F0B64D', yarnAlt: '#F8D486', glow: '#FFE08A' },
    cherry_copper: { wood: '#6B3324', body: '#46373B', brass: '#C97B4B', steel: '#B4BFC9', yarn: '#3B7EA8', yarnAlt: '#6FA9CE', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const yarnHex = resolveHex(accentColor, pal.yarn);
  const glowHex = pal.glow;

  const baseW = 0.36;
  const baseH = 0.044;
  const baseD = 0.28;
  const footH = 0.022;
  const rFoot = 0.024;
  const plinthBotY = footH - 0.004;
  const plinthTopY = plinthBotY + baseH;

  const gearBoxW = 0.165;
  const gearBoxH = 0.115;
  const gearBoxD = 0.165;
  const gearBoxBotY = plinthTopY - 0.006;
  const gearBoxTopY = gearBoxBotY + gearBoxH;

  const turntableY = gearBoxTopY + 0.012;
  const rDrivenGear = 0.068;
  const drivenGearH = 0.016;
  const bobbinTiltRad = 0.22;
  const bobbinH = 0.185 * spoolSize;
  const rSpindle = 0.020 * Math.pow(spoolSize, 0.35);
  const rYarnCake = 0.092 * spoolSize;
  const yarnCakeH = 0.142 * spoolSize;

  const crankX = gearBoxW * 0.5 + 0.036;
  const crankY = gearBoxBotY + gearBoxH * 0.54;
  const rDriveGear = 0.062;
  const crankArmLen = 0.105;
  const handleLen = 0.088;
  const rHandle = 0.018;

  const guideBaseX = -baseW * 0.38;
  const guideBaseY = plinthTopY - 0.004;
  const guideBaseZ = baseD * 0.34;
  const rEyelet = 0.018;

  const lampBaseX = -baseW * 0.40;
  const lampBaseY = plinthTopY - 0.004;
  const lampBaseZ = -baseD * 0.38;
  const rLampShade = 0.046;

  const L = strictLayout({
    baseW, baseH, baseD, footH, rFoot, plinthBotY, plinthTopY,
    gearBoxW, gearBoxH, gearBoxD, gearBoxBotY, gearBoxTopY,
    turntableY, rDrivenGear, drivenGearH, bobbinTiltRad, bobbinH, rSpindle, rYarnCake, yarnCakeH,
    crankX, crankY, rDriveGear, crankArmLen, handleLen, rHandle,
    guideBaseX, guideBaseY, guideBaseZ, rEyelet,
    lampBaseX, lampBaseY, lampBaseZ, rLampShade,
    spoolSize, hasYarnCake, hasCraftLamp
  });

  const matWood = makeMat('mat_winder_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matBody = makeMat('mat_winder_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.34, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_winder_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_winder_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_winder_rubber', 'secondary_trim', {
    color: '#2A2E35', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matYarn = makeMat('mat_winder_yarn', 'cloth_accent', {
    color: yarnHex, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matYarnStrand = makeMat('mat_winder_yarn_strand', 'cloth_accent', {
    color: pal.yarnAlt, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLampBulb = makeMat('mat_winder_bulb', 'emissive_core', {
    color: '#FFF4DC', roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: false
  });

  const matPlaqueDecal = makeCanvasDecal('mat_winder_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#9C7230';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#F2CF7E';
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER NO.04', w * 0.5, h * 0.38, w - 48);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillStyle = '#E5BE68';
    ctx2d.fillText('YARN WINDER', w * 0.5, h * 0.68, w - 48);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.45 });

  const matCounterDial = makeCanvasDecal('mat_winder_counter_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3B2E1E';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (r * 0.72), cy + Math.sin(a) * (r * 0.72));
      ctx2d.lineTo(cx + Math.cos(a) * (r * 0.90), cy + Math.sin(a) * (r * 0.90));
      ctx2d.lineWidth = i % 3 === 0 ? 4 : 2;
      ctx2d.strokeStyle = '#3B2E1E';
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#523B22';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('YARDS', cx, cy + r * 0.42, r * 1.1);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.48, cy - r * 0.44);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const yHex = rHex(applied.accentColor, p.yarn);
    if (matByName.mat_winder_wood) matByName.mat_winder_wood.color.set(p.wood);
    if (matByName.mat_winder_body) matByName.mat_winder_body.color.set(p.body);
    if (matByName.mat_winder_brass) matByName.mat_winder_brass.color.set(p.brass);
    if (matByName.mat_winder_steel) matByName.mat_winder_steel.color.set(p.steel);
    if (matByName.mat_winder_yarn) matByName.mat_winder_yarn.color.set(yHex);
    if (matByName.mat_winder_yarn_strand) matByName.mat_winder_yarn_strand.color.set(applied.accentColor ? yHex : p.yarnAlt);
    if (matByName.mat_winder_bulb) {
      setDayEmissive(matByName.mat_winder_bulb, p.glow, 0.16);
      setNightEmissive(matByName.mat_winder_bulb, p.glow, 1.55);
    }
    if (matByName.mat_winder_counter_dial) {
      setDayEmissive(matByName.mat_winder_counter_dial, '#000000', 0.0);
      setNightEmissive(matByName.mat_winder_counter_dial, p.glow, 0.55);
    }
  });

  // --- 1. Hardwood Base Plinth, Rubber Feet & Maker's Plaque ---
  const plinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.014, { segments: 2, smoothness: 2.35, taper: 0.95 });
  const plinthMesh = markNamedPart(makeMesh('winder_base_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.plinthBotY + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.88, L.footH], [0, L.footH]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`winder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.042), 0, sz * (L.baseD * 0.5 - 0.042));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.baseH * 0.72, 0.036, 0.006, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matBrass);
      brk.position.set(sx * (L.baseW * 0.5 - 0.012), L.plinthBotY + L.baseH * 0.48, sz * (L.baseD * 0.5 - 0.012));
      animGroup.add(brk);
    }
  }
  cornerBracketGeo.dispose();

  mountSurfaceDecal('winder_maker_plaque', plinthMesh, matPlaqueDecal, [0.115, 0.030], {
    face: '+z',
    surfaceOffset: 0.0045,
    offsetUV: [0, 0],
    parent: animGroup
  });

  // --- 2. Cast-Iron / Enamel Gearbox Housing, Collar, Rivets & Yardage Counter ---
  const gearBoxGeo = makeRoundedBox(L.gearBoxW, L.gearBoxH, L.gearBoxD, 0.022, { segments: 2, smoothness: 2.35, taper: 0.88 });
  const gearBoxMesh = markNamedPart(makeMesh('winder_gearbox', gearBoxGeo, matBody));
  gearBoxMesh.position.set(0, L.gearBoxBotY + L.gearBoxH * 0.5, 0);
  animGroup.add(gearBoxMesh);
  gearBoxGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rDrivenGear * 0.92, 0], [L.rDrivenGear * 0.92, 0.010],
    [L.rDrivenGear * 0.78, 0.020], [0, 0.020]
  ], lodSeg(20, 12)));
  const collarMesh = makeMesh('gearbox_top_collar', collarGeo, matBrass);
  collarMesh.position.set(0, L.gearBoxTopY - 0.006, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0065, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`gearbox_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.gearBoxW * 0.44), L.gearBoxBotY + 0.018, sz * (L.gearBoxD * 0.44));
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // Front-right yardage counter housing & circular dial
  const counterBezelGeo = makeLatheProfile([
    [0, 0], [0.032, 0], [0.034, 0.012], [0.030, 0.022], [0, 0.022]
  ], lodSeg(18, 12));
  const counterBezel = markNamedPart(makeMesh('winder_counter_bezel', counterBezelGeo, matBrass));
  counterBezel.position.set(L.baseW * 0.33, L.plinthTopY - 0.004, L.baseD * 0.28);
  animGroup.add(counterBezel);
  counterBezelGeo.dispose();

  mountSurfaceDecal('winder_counter_dial', counterBezel, matCounterDial, [0.052, 0.052], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0035,
    parent: animGroup
  });

  // --- 3. Rear Table C-Clamp & Brass Thumbscrew (Back-3/4 Focal Detail) ---
  const clampPts = [
    [-0.024, 0.052], [0.038, 0.052], [0.038, 0.028], [0.004, 0.028],
    [0.004, -0.018], [0.044, -0.018], [0.044, -0.042], [-0.024, -0.042]
  ];
  const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clampPts, 0.048, 0.005, {
    axis: 'x', cornerRadius: 0.006, bevelSegments: 1
  }));
  const clampMesh = markNamedPart(makeMesh('table_c_clamp', clampGeo, matBody));
  clampMesh.rotation.y = Math.PI;
  clampMesh.position.set(0, L.plinthBotY + 0.046, -L.baseD * 0.5 - 0.008);
  animGroup.add(clampMesh);
  clampGeo.dispose();

  const screwGeo = makeLatheProfile([
    [0, 0], [0.011, 0], [0.011, 0.016], [0.007, 0.018], [0.007, 0.072], [0.018, 0.076], [0.018, 0.084], [0, 0.084]
  ], lodSeg(14, 10));
  const screwMesh = makeMesh('clamp_screw_shaft', screwGeo, matBrass);
  screwMesh.position.set(0, 0.014, -L.baseD * 0.5 - 0.034);
  animGroup.add(screwMesh);
  screwGeo.dispose();

  const thumbBarGeo = makeRoundedBox(0.064, 0.012, 0.014, 0.005, 1, 2.4);
  const thumbBar = makeMesh('clamp_thumb_bar', thumbBarGeo, matBrass);
  thumbBar.position.set(0, 0.022, -L.baseD * 0.5 - 0.034);
  animGroup.add(thumbBar);
  thumbBarGeo.dispose();

  // --- 4. Side Hand-Crank & Exposed Brass Drive Gear (gear_pivot) ---
  const axleBossGeo = makeLatheProfile([
    [0, 0], [0.026, 0], [0.024, 0.022], [0.016, 0.026], [0.016, 0.056], [0, 0.056]
  ], lodSeg(16, 10));
  const axleBoss = makeMesh('crank_axle_boss', axleBossGeo, matSteel);
  axleBoss.rotation.z = -Math.PI * 0.5;
  axleBoss.position.set(L.gearBoxW * 0.5 - 0.014, L.crankY, 0);
  animGroup.add(axleBoss);
  axleBossGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.crankX, L.crankY, 0], {
    role: 'crank_gear',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'x' }
  }));
  const crankRad = crankTurn * Math.PI * 2;
  const gearOffset = makeOffsetGroup(gearPivot, 'gear_offset', { rot: [crankRad, 0, 0] });

  const driveCogPts = makeCogPoints(18, L.rDriveGear, L.rDriveGear * 0.80, 0.46);
  const driveGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(driveCogPts, 0.016, 0.003, {
    axis: 'x', bevelSegments: 1
  }));
  const driveGearMesh = markNamedPart(makeMesh('drive_brass_gear', driveGearGeo, matBrass));
  gearOffset.add(driveGearMesh);
  driveGearGeo.dispose();

  const gearHubGeo = makeLatheProfile([
    [0, 0], [0.024, 0], [0.024, 0.016], [0.016, 0.026], [0, 0.026]
  ], lodSeg(16, 10));
  const gearHub = makeMesh('drive_gear_hub', gearHubGeo, matSteel);
  gearHub.rotation.z = -Math.PI * 0.5;
  gearHub.position.set(-0.004, 0, 0);
  gearOffset.add(gearHub);
  gearHubGeo.dispose();

  const armPts = [
    [-0.014, -0.014], [0.014, -0.014], [0.011, L.crankArmLen * 0.6],
    [0.015, L.crankArmLen + 0.012], [-0.015, L.crankArmLen + 0.012], [-0.011, L.crankArmLen * 0.6]
  ];
  const crankArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.014, 0.003, {
    axis: 'x', cornerRadius: 0.008, bevelSegments: 1
  }));
  const crankArm = markNamedPart(makeMesh('crank_arm', crankArmGeo, matSteel));
  crankArm.position.set(0.014, 0, 0);
  gearOffset.add(crankArm);
  crankArmGeo.dispose();

  const handleFerruleGeo = makeLatheProfile([
    [0, 0], [0.011, 0], [0.011, 0.022], [0, 0.022]
  ], lodSeg(12, 8));
  const handleFerrule = makeMesh('crank_handle_ferrule', handleFerruleGeo, matBrass);
  handleFerrule.rotation.z = -Math.PI * 0.5;
  handleFerrule.position.set(0.012, L.crankArmLen, 0);
  gearOffset.add(handleFerrule);
  handleFerruleGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0], [L.rHandle * 0.68, 0], [L.rHandle * 0.88, L.handleLen * 0.22],
    [L.rHandle * 0.78, L.handleLen * 0.52], [L.rHandle, L.handleLen * 0.80],
    [L.rHandle * 0.72, L.handleLen * 0.96], [0, L.handleLen]
  ], lodSeg(18, 12));
  const crankHandle = markNamedPart(makeMesh('crank_wood_handle', handleGeo, matWood));
  crankHandle.rotation.z = -Math.PI * 0.5;
  crankHandle.position.set(0.028, L.crankArmLen, 0);
  gearOffset.add(crankHandle);
  handleGeo.dispose();

  // --- 5. Rotating Yarn Spool / Bobbin & Cross-Wound Yarn Cake (rotor_pivot) ---
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.turntableY, 0], {
    role: 'rotor_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 42, spinAxis: 'y' }
  }));
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_offset', { rot: [0, crankRad * 1.6, 0] });

  const drivenCogPts = makeCogPoints(16, L.rDrivenGear, L.rDrivenGear * 0.80, 0.46);
  const drivenGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(drivenCogPts, L.drivenGearH, 0.0028, {
    axis: 'y', bevelSegments: 1
  }));
  const drivenGearMesh = markNamedPart(makeMesh('driven_turntable_gear', drivenGearGeo, matBrass));
  drivenGearMesh.position.set(0, L.drivenGearH * 0.5, 0);
  rotorOffset.add(drivenGearMesh);
  drivenGearGeo.dispose();

  const carrierCupGeo = makeLatheProfile([
    [0, 0], [L.rDrivenGear * 0.78, 0], [L.rDrivenGear * 0.86, 0.016],
    [L.rDrivenGear * 0.62, 0.032], [0, 0.032]
  ], lodSeg(20, 12));
  const carrierCup = makeMesh('bobbin_carrier_cup', carrierCupGeo, matBody);
  carrierCup.position.set(0, L.drivenGearH - 0.003, 0);
  rotorOffset.add(carrierCup);
  carrierCupGeo.dispose();

  // Tilted spindle sub-group inside rotorOffset for authentic cross-winding wobble silhouette
  const spindleTiltGroup = new THREE.Group();
  spindleTiltGroup.name = 'bobbin_tilt_assembly';
  spindleTiltGroup.position.set(0, L.drivenGearH + 0.022, 0);
  spindleTiltGroup.rotation.z = L.bobbinTiltRad;
  rotorOffset.add(spindleTiltGroup);

  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rYarnCake * 0.74, 0], [L.rYarnCake * 0.76, 0.008],
    [L.rYarnCake * 0.66, 0.014], [0, 0.014]
  ], lodSeg(20, 12));
  const lowerFlange = makeMesh('bobbin_lower_flange', flangeGeo, matBrass);
  lowerFlange.position.set(0, -0.002, 0);
  spindleTiltGroup.add(lowerFlange);
  flangeGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, 0], [L.rSpindle * 1.35, 0], [L.rSpindle * 1.15, L.bobbinH * 0.14],
    [L.rSpindle * 0.96, L.bobbinH * 0.78], [L.rSpindle * 1.12, L.bobbinH * 0.86],
    [L.rSpindle * 0.82, L.bobbinH * 0.94], [0, L.bobbinH]
  ], lodSeg(18, 12));
  const spindleMesh = markNamedPart(makeMesh('bobbin_wood_spindle', spindleGeo, matWood));
  spindleTiltGroup.add(spindleMesh);
  spindleGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [L.rSpindle * 0.78, 0], [L.rSpindle * 1.10, 0.014],
    [L.rSpindle * 0.92, 0.028], [0, 0.034]
  ], lodSeg(14, 10));
  const finialMesh = makeMesh('bobbin_brass_finial', finialGeo, matBrass);
  finialMesh.position.set(0, L.bobbinH - 0.006, 0);
  spindleTiltGroup.add(finialMesh);
  finialGeo.dispose();

  if (L.hasYarnCake) {
    const cakeY0 = 0.010;
    const cakeY1 = cakeY0 + L.yarnCakeH;
    const rOuter = L.rYarnCake;
    const yarnCakeGeo = makeLatheProfile([
      [0, cakeY0],
      [rOuter * 0.72, cakeY0],
      [rOuter * 0.96, cakeY0 + L.yarnCakeH * 0.14],
      [rOuter, cakeY0 + L.yarnCakeH * 0.48],
      [rOuter * 0.95, cakeY0 + L.yarnCakeH * 0.84],
      [rOuter * 0.70, cakeY1],
      [0, cakeY1]
    ], lodSeg(24, 14));
    const yarnCakeMesh = markNamedPart(makeMesh('wound_yarn_cake', yarnCakeGeo, matYarn));
    spindleTiltGroup.add(yarnCakeMesh);
    yarnCakeGeo.dispose();

    const evalCakeRadius = (y, t) => {
      const bulge = Math.sin(t * Math.PI);
      return rOuter * (0.80 + 0.21 * bulge);
    };
    const strandAGeo = wrapRibbonOnSurface(evalCakeRadius, cakeY0 + 0.014, cakeY1 - 0.014, {
      turns: 2.5, samples: 40, thickness: 0.006, width: 0.011, embed: 0.002, startDeg: 0, profile: 'round'
    });
    const strandA = makeMesh('yarn_cake_strand_a', strandAGeo, matYarnStrand);
    spindleTiltGroup.add(strandA);
    strandAGeo.dispose();

    const strandBGeo = wrapRibbonOnSurface(evalCakeRadius, cakeY0 + 0.016, cakeY1 - 0.016, {
      turns: -2.2, samples: 38, thickness: 0.0055, width: 0.010, embed: 0.002, startDeg: 95, profile: 'round'
    });
    const strandB = makeMesh('yarn_cake_strand_b', strandBGeo, matYarn);
    spindleTiltGroup.add(strandB);
    strandBGeo.dispose();

    // Tucked yarn tail loop resting cleanly on the lower brass flange
    const tailPts = [
      [rOuter * 0.96, cakeY0 + L.yarnCakeH * 0.28, 0.018],
      [rOuter * 1.04, cakeY0 + 0.026, 0.036],
      [rOuter * 0.86, cakeY0 + 0.008, 0.056],
      [rOuter * 0.62, cakeY0 + 0.010, 0.044]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.0055, 0.0052, 0.0048, 0.0042], 14, 7, { profile: 'round' });
    const tailMesh = makeMesh('yarn_cake_tail', tailGeo, matYarnStrand);
    spindleTiltGroup.add(tailMesh);
    tailGeo.dispose();
  } else {
    // Bare bobbin structural ribs + starter brass catch collar
    const ribGeo = makeRoundedBox(0.010, L.bobbinH * 0.68, 0.010, 0.003, 1, 2.2);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const rib = makeMesh(`bobbin_slot_rib_${i + 1}`, ribGeo, matBrass);
      rib.position.set(Math.cos(a) * (L.rSpindle * 1.12), L.bobbinH * 0.44, Math.sin(a) * (L.rSpindle * 1.12));
      rib.rotation.y = -a;
      spindleTiltGroup.add(rib);
    }
    ribGeo.dispose();
  }

  // --- 6. Articulated Wire Yarn Guide Arm & Tension Post (guide_arm_pivot) ---
  const guidePivot = markNamedPart(mountPivotAtLocal('guide_arm_pivot', animGroup, [L.guideBaseX, L.guideBaseY, L.guideBaseZ], {
    role: 'guide_arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-90, 25] }
  }));

  const swivelPostGeo = makeLatheProfile([
    [0, 0], [0.018, 0], [0.018, 0.014], [0.013, 0.022], [0.013, 0.052], [0.016, 0.058], [0, 0.058]
  ], lodSeg(14, 10));
  const swivelPost = makeMesh('guide_swivel_post', swivelPostGeo, matBrass);
  guidePivot.add(swivelPost);
  swivelPostGeo.dispose();

  const wirePts = [
    [0, 0.044, 0],
    [-0.038, 0.088, 0.032],
    [-0.064, 0.168, 0.058],
    [-0.042, 0.224, 0.054],
    [-0.016, 0.236, 0.042]
  ];
  const guideWireGeo = makeTaperedTube(wirePts, [0.0055, 0.0048, 0.0045, 0.0042, 0.0040], 20, 8, { profile: 'round' });
  const guideWire = markNamedPart(makeMesh('yarn_guide_wire', guideWireGeo, matSteel));
  guidePivot.add(guideWire);
  guideWireGeo.dispose();

  const eyeletPos = [-0.012, 0.236, 0.042];
  const eyeletGeo = new THREE.TorusGeometry(L.rEyelet, 0.0042, 8, 16);
  const eyeletMesh = markNamedPart(makeMesh('yarn_guide_eyelet', eyeletGeo, matBrass));
  eyeletMesh.position.set(eyeletPos[0], eyeletPos[1], eyeletPos[2]);
  eyeletMesh.rotation.y = Math.PI * 0.35;
  guidePivot.add(eyeletMesh);
  eyeletGeo.dispose();

  // Secondary brass tension disc post on front-left plinth deck
  const tensionPostGeo = makeLatheProfile([
    [0, 0], [0.014, 0], [0.014, 0.008], [0.006, 0.010], [0.006, 0.024],
    [0.017, 0.026], [0.017, 0.032], [0.006, 0.034], [0.017, 0.036],
    [0.017, 0.042], [0.008, 0.045], [0.011, 0.054], [0, 0.056]
  ], lodSeg(14, 10));
  const tensionPost = makeMesh('yarn_tension_post', tensionPostGeo, matBrass);
  tensionPost.position.set(-L.baseW * 0.22, L.plinthTopY - 0.004, L.baseD * 0.34);
  animGroup.add(tensionPost);
  tensionPostGeo.dispose();

  // --- 7. Optional Gooseneck Brass Craft Lamp (Structure Toggle + Night Atmosphere) ---
  if (L.hasCraftLamp) {
    const lampBaseGeo = makeLatheProfile([
      [0, 0], [0.026, 0], [0.024, 0.014], [0.016, 0.024], [0, 0.024]
    ], lodSeg(16, 10));
    const lampBase = makeMesh('craft_lamp_base', lampBaseGeo, matBrass);
    lampBase.position.set(L.lampBaseX, L.lampBaseY, L.lampBaseZ);
    animGroup.add(lampBase);
    lampBaseGeo.dispose();

    const lampTopY = L.turntableY + L.bobbinH + 0.145;
    const neckPts = [
      [L.lampBaseX, L.lampBaseY + 0.016, L.lampBaseZ],
      [L.lampBaseX - 0.034, L.lampBaseY + 0.18, L.lampBaseZ - 0.024],
      [L.lampBaseX - 0.018, lampTopY, L.lampBaseZ + 0.016],
      [L.lampBaseX + 0.058, lampTopY + 0.012, L.lampBaseZ + 0.056],
      [L.lampBaseX + 0.088, lampTopY - 0.022, L.lampBaseZ + 0.072]
    ];
    const neckGeo = makeTaperedTube(neckPts, [0.009, 0.0075, 0.0068, 0.0065, 0.0075], 24, 9, { profile: 'round' });
    const lampNeck = markNamedPart(makeMesh('craft_lamp_gooseneck', neckGeo, matBrass));
    animGroup.add(lampNeck);
    neckGeo.dispose();

    const shadeTip = neckPts[neckPts.length - 1];
    const shadeGroup = new THREE.Group();
    shadeGroup.name = 'craft_lamp_head';
    shadeGroup.position.set(shadeTip[0], shadeTip[1], shadeTip[2]);
    shadeGroup.rotation.set(0.32, 0.45, -0.42);
    animGroup.add(shadeGroup);

    const shadeGeo = makeLatheProfile([
      [0, 0.022], [0.014, 0.022], [0.024, 0.004], [L.rLampShade, -0.042],
      [L.rLampShade * 0.92, -0.044], [0.018, -0.002], [0, -0.002]
    ], lodSeg(18, 12));
    const shadeMesh = markNamedPart(makeMesh('craft_lamp_shade', shadeGeo, matBody));
    shadeGroup.add(shadeMesh);
    shadeGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.017, 12, 10);
    const bulbMesh = makeMesh('craft_lamp_bulb', bulbGeo, matLampBulb, false);
    bulbMesh.position.set(0, -0.022, 0);
    shadeGroup.add(bulbMesh);
    bulbGeo.dispose();

    // Small toggle switch stud on lamp base
    const switchStrut = makeStrutBetween(
      'craft_lamp_switch',
      [L.lampBaseX + 0.012, L.lampBaseY + 0.014, L.lampBaseZ + 0.012],
      [L.lampBaseX + 0.026, L.lampBaseY + 0.028, L.lampBaseZ + 0.024],
      [0.0045, 0.0035],
      matSteel,
      { parent: animGroup }
    );
    switchStrut.name = 'craft_lamp_switch';
  }

  // --- 8. Sockets & Analytical Colliders ---
  addSocket('top_stack', spindleTiltGroup, [0, L.bobbinH + 0.028, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', guidePivot, [eyeletPos[0], eyeletPos[1], eyeletPos[2]], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, gearBoxMesh, clampMesh], {
    name: 'col_winder_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_winder_spool',
    type: 'capsule',
    axis: 'y',
    parentNode: rotorPivot,
    layer: 'mechanism'
  });
  addAutoCollider(gearPivot, {
    name: 'col_winder_crank',
    type: 'box',
    parentNode: gearPivot,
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