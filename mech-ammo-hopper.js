// Asset: mech_ammo_hopper | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Armored mech autocannon ammo hopper with rotary drive gear, hinged lid, and optional feed chute

export const meta = {
  id: 'mech_ammo_hopper',
  name: 'Mech Ammo Hopper',
  pack: 'mecha_kaiju',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'openable_container', 'pipe_ports', 'ammo_resupply'],
  sceneTags: ['mech', 'mecha', 'ammo', 'hopper', 'machinery', 'military', 'industrial', 'ordnance'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left flanged pneumatic/ammo conduit port',
    port_b: 'Right flanged feed/conduit port',
    interior_socket: 'Inside hollow hopper cavity for stacked ordnance packs or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_ordnance',
      options: ['olive_ordnance', 'hazard_foundry', 'ace_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    teethCount: {
      type: 'number',
      group: 'proportion',
      default: 12,
      min: 8,
      max: 16,
      step: 2
    },
    hasFeedChute: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.20,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Ordnance Hopper',
      values: { colorway: 'olive_ordnance', accentColor: '', teethCount: 12, hasFeedChute: true, openAmount: 0.20, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Reserve Bin',
      values: { colorway: 'hazard_foundry', accentColor: '', teethCount: 8, hasFeedChute: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Assault Feeder',
      values: { colorway: 'ace_cobalt', accentColor: '', teethCount: 16, hasFeedChute: true, openAmount: 0.65, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Hangar Active',
      values: { colorway: 'olive_ordnance', accentColor: '#00E5FF', teethCount: 12, hasFeedChute: true, openAmount: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Foundry Chuteless Hopper',
      values: { colorway: 'hazard_foundry', accentColor: '#FF9E2C', teethCount: 14, hasFeedChute: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'mech_autocannon_crate',
    'mecha_hangar_gantry',
    'hydraulic_shell_loader',
    'armored_battery_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeOffsetGroup, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_ordnance', 'hazard_foundry', 'ace_cobalt'], 'olive_ordnance');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const teethCount = clampInt(options.teethCount, 8, 16, 12);
  const hasFeedChute = options.hasFeedChute !== undefined ? Boolean(options.hasFeedChute) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.20);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, teethCount, hasFeedChute, openAmount, nightMode, scale: S });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    olive_ordnance: { armor: '#4C5B42', trim: '#D4A24C', housing: '#343B44', base: '#252930', brass: '#D8A84E', copper: '#C46E42', glow: '#FF9E2C' },
    hazard_foundry: { armor: '#D69A2B', trim: '#B8C4D0', housing: '#363C46', base: '#22262C', brass: '#E2B456', copper: '#B85A3A', glow: '#FF3B6B' },
    ace_cobalt:     { armor: '#2F5FA8', trim: '#DCE4EC', housing: '#2E3642', base: '#20242C', brass: '#D4A24C', copper: '#C86D44', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_ordnance;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = 1.32 * S;
  const baseH = 0.16 * S;
  const baseD = 0.96 * S;
  const housingW = 0.92 * S;
  const housingH = 0.44 * S;
  const housingD = 0.64 * S;
  const coreZ = -0.04 * S;
  const binW = 0.90 * S;
  const binH = 0.50 * S;
  const binD = 0.62 * S;
  const binWall = 0.062 * S;
  const housingCenterY = baseH + housingH * 0.5 - 0.015 * S;
  const housingTopY = baseH + housingH - 0.015 * S;
  const binCenterY = housingTopY - 0.012 * S + binH * 0.5;
  const binTopY = housingTopY - 0.012 * S + binH;
  const binFloorY = binTopY - binH * 0.76;
  const lidH = 0.068 * S;
  const lidHingeY = binTopY;
  const lidHingeZ = coreZ - binD * 0.5;
  const axleY = baseH + housingH * 0.62;
  const gearZ = coreZ + housingD * 0.5 + 0.085 * S;
  const rGear = 0.225 * S;
  const rShell = 0.036 * S;
  const rWheel = 0.115 * S;
  const portZ = coreZ - 0.12 * S;
  const clutchZ = coreZ + 0.16 * S;
  const smooth = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    S, baseW, baseH, baseD,
    housingW, housingH, housingD, coreZ,
    binW, binH, binD, binWall,
    housingCenterY, housingTopY, binCenterY, binTopY, binFloorY,
    lidH, lidHingeY, lidHingeZ,
    axleY, gearZ, rGear, rShell, rWheel, portZ, clutchZ, smooth
  });

  const matBase = makeMat('mat_hopper_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04
  });
  const matArmor = makeMat('mat_hopper_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.46, metalness: 0.22, hdrMetalness: 0.45,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matHousing = makeMat('mat_hopper_housing', 'metal_hardware', {
    color: pal.housing, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84,
    microKind: 'panel_lines'
  });
  const matGear = makeMat('mat_hopper_gear', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_z'
  });
  const matWheel = makeMat('mat_hopper_wheel', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    aoAxis: 'radial_x'
  });
  const matBrass = makeMat('mat_hopper_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCopper = makeMat('mat_hopper_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlow = makeMat('mat_hopper_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_ordnance;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hopper_base) matByName.mat_hopper_base.color.set(p.base);
    if (matByName.mat_hopper_armor) matByName.mat_hopper_armor.color.set(p.armor);
    if (matByName.mat_hopper_housing) matByName.mat_hopper_housing.color.set(p.housing);
    if (matByName.mat_hopper_gear) matByName.mat_hopper_gear.color.set(p.trim);
    if (matByName.mat_hopper_wheel) matByName.mat_hopper_wheel.color.set(p.trim);
    if (matByName.mat_hopper_brass) matByName.mat_hopper_brass.color.set(p.brass);
    if (matByName.mat_hopper_copper) matByName.mat_hopper_copper.color.set(p.copper);
    if (matByName.mat_hopper_beacon) {
      matByName.mat_hopper_beacon.color.set(g);
      setDayEmissive(matByName.mat_hopper_beacon, g, 0.28);
      setNightEmissive(matByName.mat_hopper_beacon, g, 1.55);
    }
    if (matByName.mat_hopper_gauge_decal) {
      setDayEmissive(matByName.mat_hopper_gauge_decal, g, 0.20);
      setNightEmissive(matByName.mat_hopper_gauge_decal, g, 1.15);
    }
  });

  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, L.smooth);
  const baseSlab = markNamedPart(makeMesh('hopper_base_plinth', baseGeo, matBase));
  baseSlab.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseSlab);
  baseGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.055 * S, 0.14 * S, 0.012 * S, 1, 2.6));
  const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.028 * S], [0.018 * S, 0.036 * S], [0, 0.036 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lx = sx * (L.baseW * 0.5 - 0.11 * S);
      const lz = sz * (L.baseD * 0.5 - 0.11 * S);
      const lug = makeMesh(`hopper_anchor_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matHousing);
      lug.position.set(lx, L.baseH + 0.016 * S, lz);
      animGroup.add(lug);
      const bolt = makeMesh(`hopper_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(lx, L.baseH + 0.038 * S, lz);
      animGroup.add(bolt);
    }
  }
  lugGeo.dispose();
  boltGeo.dispose();

  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.032 * S, 2, L.smooth));
  const housing = markNamedPart(makeMesh('hopper_drive_housing', housingGeo, matHousing));
  housing.position.set(0, L.housingCenterY, L.coreZ);
  animGroup.add(housing);
  housingGeo.dispose();

  const binGeo = makeRecessedPanel(L.binW, L.binH, L.binD, L.binWall, L.binH * 0.76, 0.018 * S, { upAxis: '+y' });
  const hopperBin = markNamedPart(makeMesh('hopper_ammo_bin', binGeo, matArmor));
  hopperBin.position.set(0, L.binCenterY, L.coreZ);
  animGroup.add(hopperBin);
  binGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.044 * S, 0.048 * S, L.binD + 0.044 * S, 0.012 * S, 1, 2.6));
  const collar = markNamedPart(makeMesh('hopper_waist_collar', collarGeo, matHousing));
  collar.position.set(0, L.housingTopY, L.coreZ);
  animGroup.add(collar);
  collarGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.binH - 0.05 * S, 0.056 * S, 0.010 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rx = sx * (L.binW * 0.5 - 0.014 * S);
      const rz = L.coreZ + sz * (L.binD * 0.5 - 0.014 * S);
      const rib = makeMesh(`hopper_corner_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matHousing);
      rib.position.set(rx, L.binCenterY, rz);
      animGroup.add(rib);

      const rivet = makeMesh(`hopper_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(rx + sx * 0.018 * S, L.binTopY - 0.07 * S, rz + sz * 0.018 * S);
      animGroup.add(rivet);
    }
  }
  ribGeo.dispose();
  rivetGeo.dispose();

  const finGeo = makeRoundedBox(0.68 * S, 0.028 * S, 0.068 * S, 0.008 * S, 1, 2.6);
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`hopper_rear_fin_${f + 1}`, finGeo, matHousing);
    fin.position.set(0, L.baseH + 0.08 * S + f * 0.095 * S, L.coreZ - L.housingD * 0.5 - 0.022 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.075 * S, 0.014 * S, 1, 2.6));
  const rearBox = makeMesh('hopper_rear_junction_box', rearBoxGeo, matHousing);
  rearBox.position.set(-0.20 * S, L.binCenterY - 0.02 * S, L.coreZ - L.binD * 0.5 - 0.026 * S);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  makeStrutBetween('hopper_rear_conduit_1', [0.18 * S, L.housingTopY - 0.04 * S, L.coreZ - L.housingD * 0.5 - 0.02 * S], [0.18 * S, L.binCenterY + 0.10 * S, L.coreZ - L.binD * 0.5 - 0.02 * S], 0.018 * S, matBrass, { parent: animGroup });
  makeStrutBetween('hopper_rear_conduit_2', [0.26 * S, L.housingTopY - 0.04 * S, L.coreZ - L.housingD * 0.5 - 0.02 * S], [0.26 * S, L.binCenterY + 0.10 * S, L.coreZ - L.binD * 0.5 - 0.02 * S], 0.018 * S, matHousing, { parent: animGroup });

  const shellCasingGeo = makeLatheProfile([
    [0, -0.18 * S],
    [L.rShell * 1.05, -0.18 * S],
    [L.rShell * 1.05, -0.16 * S],
    [L.rShell, -0.155 * S],
    [L.rShell, 0.06 * S],
    [L.rShell * 0.78, 0.10 * S],
    [0, 0.10 * S]
  ], 10);
  shellCasingGeo.rotateX(Math.PI * 0.5);

  const shellTipGeo = makeLatheProfile([
    [0, 0.095 * S],
    [L.rShell * 0.78, 0.095 * S],
    [L.rShell * 0.62, 0.15 * S],
    [L.rShell * 0.22, 0.195 * S],
    [0, 0.21 * S]
  ], 10);
  shellTipGeo.rotateX(Math.PI * 0.5);

  const shellDx = L.rShell * 2.12;
  const row1Y = L.binFloorY + L.rShell + 0.004 * S;
  const row2Y = row1Y + L.rShell * Math.sqrt(3);
  for (let i = 0; i < 7; i++) {
    const sx = (i - 3) * shellDx;
    const c1 = makeMesh(`hopper_shell_r1_c${i + 1}`, shellCasingGeo, matBrass);
    c1.position.set(sx, row1Y, L.coreZ);
    const t1 = makeMesh(`hopper_shell_r1_t${i + 1}`, shellTipGeo, matCopper);
    t1.position.set(sx, row1Y, L.coreZ);
    animGroup.add(c1, t1);
  }
  for (let i = 0; i < 6; i++) {
    const sx = (i - 2.5) * shellDx;
    const c2 = makeMesh(`hopper_shell_r2_c${i + 1}`, shellCasingGeo, matBrass);
    c2.position.set(sx, row2Y, L.coreZ);
    const t2 = makeMesh(`hopper_shell_r2_t${i + 1}`, shellTipGeo, matCopper);
    t2.position.set(sx, row2Y, L.coreZ);
    animGroup.add(c2, t2);
  }
  shellCasingGeo.dispose();
  shellTipGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_hopper_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#151A22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.85, Math.PI * 1.95);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6EEF6';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('hopper_round_counter_gauge', hopperBin, matGaugeDecal, [0.19 * S, 0.19 * S], {
    face: '+z', shape: 'circle', offsetUV: [-0.22 * S, 0.03 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });

  const gaugeBezelGeo = new THREE.TorusGeometry(0.102 * S, 0.013 * S, 8, 18);
  const gaugeBezel = makeMesh('hopper_gauge_bezel', gaugeBezelGeo, matBrass);
  gaugeBezel.position.set(-0.22 * S, L.binCenterY + 0.03 * S, L.coreZ + L.binD * 0.5 + 0.004 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_hopper_hazard_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8A825';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x - 10, 24);
      ctx2d.lineTo(x - 28, 24);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E8A825';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 28, w - 12, h - 34);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('30MM FEED', w * 0.5, h * 0.64, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10 });
  mountSurfaceDecal('hopper_front_stencil', hopperBin, matStencilDecal, [0.30 * S, 0.145 * S], {
    face: '+z', offsetUV: [0.16 * S, 0.03 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });

  const driveShaftGeo = makeLatheProfile([[0, -0.09 * S], [0.068 * S, -0.09 * S], [0.068 * S, 0.09 * S], [0, 0.09 * S]], 12);
  driveShaftGeo.rotateX(Math.PI * 0.5);
  const driveShaft = makeMesh('hopper_drive_shaft', driveShaftGeo, matHousing);
  driveShaft.position.set(0, L.axleY, L.gearZ - 0.075 * S);
  animGroup.add(driveShaft);
  driveShaftGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.gearZ], {
    role: 'feed_drive_gear',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(teethCount, L.rGear, L.rGear * 0.80, 0.46),
    0.088 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }
  ));
  gearPivot.add(markNamedPart(makeMesh('hopper_drive_gear', cogGeo, matGear)));
  cogGeo.dispose();

  const gearHubGeo = makeLatheProfile([[0, -0.064 * S], [0.086 * S, -0.064 * S], [0.086 * S, 0.064 * S], [0.056 * S, 0.074 * S], [0, 0.074 * S]], 12);
  gearHubGeo.rotateX(Math.PI * 0.5);
  gearPivot.add(makeMesh('hopper_gear_hub', gearHubGeo, matHousing));
  gearHubGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.115 * S, 0], [0.115 * S, 0.036 * S],
    [0.086 * S, 0.036 * S], [0.086 * S, 0.145 * S], [0, 0.145 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = makeMesh(`hopper_pipe_flange_${sgn > 0 ? 'r' : 'l'}`, flangeGeo, matHousing);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.housingW * 0.5 - 0.01 * S), L.axleY, L.portZ);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  const beaconArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.042 * S, 0.10 * S, 0.010 * S, 1, 2.6));
  const beaconArm = makeMesh('hopper_beacon_bracket', beaconArmGeo, matHousing);
  beaconArm.position.set(-L.binW * 0.5 - 0.055 * S, L.housingTopY + 0.08 * S, L.coreZ + 0.14 * S);
  animGroup.add(beaconArm);
  beaconArmGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.032 * S], [0.040 * S, 0.048 * S], [0, 0.048 * S]], 10);
  const beaconBase = makeMesh('hopper_beacon_base', beaconBaseGeo, matHousing);
  beaconBase.position.set(-L.binW * 0.5 - 0.085 * S, L.housingTopY + 0.098 * S, L.coreZ + 0.14 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDome = markNamedPart(makeMesh('hopper_status_beacon', new THREE.SphereGeometry(0.044 * S, 10, 8), matGlow, false));
  beaconDome.position.set(-L.binW * 0.5 - 0.085 * S, L.housingTopY + 0.155 * S, L.coreZ + 0.14 * S);
  animGroup.add(beaconDome);

  const ledStripGeo = makeRoundedBox(0.022 * S, 0.20 * S, 0.036 * S, 0.005 * S, 1, 2.4);
  const ledStrip = makeMesh('hopper_level_indicator', ledStripGeo, matGlow, false);
  ledStrip.position.set(-L.binW * 0.5 - 0.004 * S, L.binCenterY + 0.04 * S, L.coreZ + 0.14 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'hopper_lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.032 * S, L.lidH, L.binD + 0.032 * S, 0.018 * S, 2, L.smooth));
  const lidMesh = markNamedPart(makeMesh('hopper_armored_lid', lidGeo, matArmor));
  lidMesh.position.set(0, L.lidH * 0.5, L.binD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.034 * S, L.binD - 0.04 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const lRib = makeMesh(`hopper_lid_rib_${sx > 0 ? 'l' : 'r'}`, lidRibGeo, matHousing);
    lRib.position.set(sx * 0.25 * S, L.lidH + 0.010 * S, L.binD * 0.5);
    lidOffset.add(lRib);
  }
  lidRibGeo.dispose();

  const handleBarGeo = makeRoundedBox(0.24 * S, 0.024 * S, 0.026 * S, 0.008 * S, 1, 2.5);
  const handlePostGeo = makeRoundedBox(0.028 * S, 0.046 * S, 0.026 * S, 0.006 * S, 1, 2.5);
  const lidHandle = makeMesh('hopper_lid_handle_bar', handleBarGeo, matBrass);
  lidHandle.position.set(0, L.lidH + 0.046 * S, L.binD - 0.08 * S);
  lidOffset.add(lidHandle);
  for (const sx of [-1, 1]) {
    const hPost = makeMesh(`hopper_lid_handle_post_${sx > 0 ? 'l' : 'r'}`, handlePostGeo, matHousing);
    hPost.position.set(sx * 0.095 * S, L.lidH + 0.020 * S, L.binD - 0.08 * S);
    lidOffset.add(hPost);
  }
  handleBarGeo.dispose();
  handlePostGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.096 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const lidClasp = makeMesh('hopper_lid_front_clasp', claspGeo, matBrass);
  lidClasp.position.set(0, -0.012 * S, L.binD + 0.022 * S);
  lidOffset.add(lidClasp);
  claspGeo.dispose();

  const hingeKnuckleGeo = makeLatheProfile([[0, -0.045 * S], [0.026 * S, -0.045 * S], [0.026 * S, 0.045 * S], [0, 0.045 * S]], 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`hopper_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matHousing);
    knuckle.position.set(sx * 0.25 * S, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  if (hasFeedChute) {
    const chuteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.16 * S, 0.28 * S, 0.018 * S, 2, 2.5));
    const chute = markNamedPart(makeMesh('hopper_feed_chute', chuteGeo, matHousing));
    chute.position.set(L.binW * 0.5 + 0.12 * S, L.binCenterY - 0.04 * S, L.coreZ + 0.04 * S);
    chute.rotation.z = -0.26;
    animGroup.add(chute);
    chuteGeo.dispose();

    const chuteHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.046 * S, 0.30 * S, 0.010 * S, 1, 2.6));
    const chuteHood = makeMesh('hopper_chute_guard', chuteHoodGeo, matArmor);
    chuteHood.position.set(L.binW * 0.5 + 0.13 * S, L.binCenterY + 0.042 * S, L.coreZ + 0.04 * S);
    chuteHood.rotation.z = -0.26;
    animGroup.add(chuteHood);
    chuteHoodGeo.dispose();

    makeStrutBetween(
      'hopper_chute_brace',
      [L.baseW * 0.44, L.baseH + 0.01 * S, L.coreZ + 0.04 * S],
      [L.binW * 0.5 + 0.18 * S, L.binCenterY - 0.12 * S, L.coreZ + 0.04 * S],
      0.024 * S, matHousing, { parent: animGroup }
    );

    const linkGeo = makeRoundedBox(0.055 * S, 0.042 * S, 0.20 * S, 0.010 * S, 1, 2.5);
    for (let k = 0; k < 3; k++) {
      const link = makeMesh(`hopper_belt_link_${k + 1}`, linkGeo, matBrass);
      link.position.set(L.binW * 0.5 + 0.22 * S + k * 0.058 * S, L.binCenterY - 0.095 * S - k * 0.024 * S, L.coreZ + 0.04 * S);
      link.rotation.z = -0.34;
      animGroup.add(link);
    }
    linkGeo.dispose();

    const clutchPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [-L.housingW * 0.5 - 0.11 * S, L.axleY - 0.04 * S, L.clutchZ], {
      role: 'clutch_handwheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.018 * S, 8, 16);
    wheelRimGeo.rotateY(Math.PI * 0.5);
    clutchPivot.add(makeMesh('hopper_clutch_rim', wheelRimGeo, matWheel));
    wheelRimGeo.dispose();

    const spokeGeo = makeRoundedBox(0.020 * S, L.rWheel * 1.9, 0.020 * S, 0.005 * S, 1, 2.5);
    const sp1 = makeMesh('hopper_clutch_spoke_1', spokeGeo, matHousing);
    const sp2 = makeMesh('hopper_clutch_spoke_2', spokeGeo, matHousing);
    sp2.rotation.x = Math.PI * 0.5;
    clutchPivot.add(sp1, sp2);
    spokeGeo.dispose();

    makeStrutBetween(
      'hopper_clutch_shaft',
      [-L.housingW * 0.5 + 0.02 * S, L.axleY - 0.04 * S, L.clutchZ],
      [-L.housingW * 0.5 - 0.11 * S, L.axleY - 0.04 * S, L.clutchZ],
      0.024 * S, matHousing, { parent: animGroup }
    );
  }

  addSocket('port_a', animGroup, [-L.housingW * 0.5 - 0.135 * S, L.axleY, L.portZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.housingW * 0.5 + 0.135 * S, L.axleY, L.portZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('interior_socket', animGroup, [0, L.binFloorY + 0.14 * S, L.coreZ], [0, 0, 0], {
    accepts: ['pickup', 'ammo_quiver', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_hopper_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}