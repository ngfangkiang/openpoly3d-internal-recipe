// Asset: arctic_barrel | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized frost-bound arctic expedition barrel with hollow cavity, hinged lid, brass spigot, gauge & snow cap

export const meta = {
  id: 'arctic_barrel',
  name: 'Arctic Expedition Barrel',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['arctic', 'tundra', 'barrel', 'expedition', 'winter', 'snow', 'prop', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow barrel cavity for cryo cores, expedition rations, or pickups',
    top_stack: 'Top center of barrel lid for stacking lanterns, thermoses, or winter gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'polar_oak',
      options: ['polar_oak', 'glacier_steel', 'nordic_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.18,
      step: 0.04
    },
    hasFrostCap: {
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
      label: 'Polar Oak Frost Barrel',
      values: { colorway: 'polar_oak', accentColor: '', barrelHeight: 0.94, hasFrostCap: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unfrosted Keg',
      values: { colorway: 'nordic_pine', accentColor: '', barrelHeight: 0.74, hasFrostCap: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Expedition Drum',
      values: { colorway: 'glacier_steel', accentColor: '', barrelHeight: 1.16, hasFrostCap: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cryo-Core Night Barrel',
      values: { colorway: 'glacier_steel', accentColor: '#00E5FF', barrelHeight: 0.98, hasFrostCap: true, openAmount: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Glacier Steel Supply Cask',
      values: { colorway: 'glacier_steel', accentColor: '#FF9E2C', barrelHeight: 0.86, hasFrostCap: false, openAmount: 0.3, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'arctic_supply_crate',
    'frost_expedition_lantern',
    'snowshoe_camp_rack',
    'frozen_fish_bucket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['polar_oak', 'glacier_steel', 'nordic_pine'], 'polar_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.72, 1.18, 0.94);
  const hasFrostCap = options.hasFrostCap !== undefined ? Boolean(options.hasFrostCap) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hasFrostCap, openAmount, nightMode, scale: scaleVal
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
    polar_oak: {
      body: '#8B6240',
      trim: '#3B4552',
      brass: '#D4A24C',
      snow: '#EEF5FB',
      ice: '#8FD3F4',
      lining: '#424E5C',
      glow: '#00E5FF',
      canister: '#C93B4B'
    },
    glacier_steel: {
      body: '#4E6A80',
      trim: '#9BAAB8',
      brass: '#D4A24C',
      snow: '#F0F7FC',
      ice: '#A4E2FA',
      lining: '#2E3A46',
      glow: '#FF9E2C',
      canister: '#2F6FD6'
    },
    nordic_pine: {
      body: '#9C6B3F',
      trim: '#353C45',
      brass: '#C99044',
      snow: '#EDF4FA',
      ice: '#98DCF8',
      lining: '#4A392B',
      glow: '#38E8FF',
      canister: '#3B8C5A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.polar_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyH = barrelHeight * S;
  const rBase = 0.275 * S;
  const rBelly = 0.345 * S;
  const rTop = 0.285 * S;
  const wallThick = 0.042 * S;
  const rInnerTop = rTop - wallThick;
  const rInnerBelly = rBelly - wallThick;
  const rInnerFloor = rBase - wallThick * 0.9;
  const innerFloorY = bodyH * 0.34;
  const lidThick = 0.056 * S;
  const lidHingeY = bodyH;
  const lidHingeZ = -rTop;
  const rRivet = 0.011 * S;
  const rGauge = 0.056 * S;
  const rSpigot = 0.022 * S;
  const lidTopY = lidThick + (hasFrostCap ? 0.072 * S : 0.012 * S);

  const L = strictLayout({
    S, bodyH, rBase, rBelly, rTop, wallThick,
    rInnerTop, rInnerBelly, rInnerFloor, innerFloorY,
    lidThick, lidHingeY, lidHingeZ, rRivet, rGauge, rSpigot, lidTopY
  });

  const evalBarrelR = (u) => {
    const t = Math.max(0, Math.min(1, u));
    const rEnd = L.rBase * (1 - t) + L.rTop * t;
    const bulge = L.rBelly - (L.rBase + L.rTop) * 0.5;
    return rEnd + bulge * Math.sin(Math.PI * t);
  };

  const matBody = makeMat('mat_barrel_body', 'wood_natural', {
    color: pal.body,
    roughness: colorway === 'glacier_steel' ? 0.44 : 0.74,
    metalness: colorway === 'glacier_steel' ? 0.34 : 0.03,
    microKind: colorway === 'glacier_steel' ? 'panel_lines' : 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSnow = makeMat('mat_barrel_snow', 'stone_mineral', {
    color: pal.snow,
    roughness: 0.88,
    metalness: 0.0,
    aoMode: 'cool'
  });
  const matLining = makeMat('mat_barrel_lining', 'secondary_trim', {
    color: pal.lining,
    roughness: 0.82,
    metalness: 0.04
  });
  const matCanister = makeMat('mat_barrel_canister', 'primary_surface', {
    color: pal.canister,
    roughness: 0.42,
    metalness: 0.12
  });
  const matIce = makeMat('mat_barrel_ice', 'glass_clear', {
    color: pal.ice,
    roughness: 0.12,
    metalness: 0.14,
    transparent: true,
    opacity: 0.80,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matGlow = makeMat('mat_barrel_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.polar_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrel_body) {
      matByName.mat_barrel_body.color.set(p.body);
      setBasePbr(matByName.mat_barrel_body, {
        roughness: applied.colorway === 'glacier_steel' ? 0.44 : 0.74,
        metalness: applied.colorway === 'glacier_steel' ? 0.34 : 0.03
      });
    }
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.trim);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_snow) matByName.mat_barrel_snow.color.set(p.snow);
    if (matByName.mat_barrel_ice) matByName.mat_barrel_ice.color.set(p.ice);
    if (matByName.mat_barrel_lining) matByName.mat_barrel_lining.color.set(p.lining);
    if (matByName.mat_barrel_canister) matByName.mat_barrel_canister.color.set(p.canister);
    if (matByName.mat_barrel_glow) {
      matByName.mat_barrel_glow.color.set(gHex);
      setDayEmissive(matByName.mat_barrel_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_barrel_glow, gHex, 1.35);
    }
  });

  const radialSeg = lodSeg(22, 14);
  const bodyProfile = [
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase, 0.022 * S],
    [evalBarrelR(0.14), L.bodyH * 0.14],
    [evalBarrelR(0.32), L.bodyH * 0.32],
    [evalBarrelR(0.50), L.bodyH * 0.50],
    [evalBarrelR(0.68), L.bodyH * 0.68],
    [evalBarrelR(0.86), L.bodyH * 0.86],
    [L.rTop, L.bodyH - 0.020 * S],
    [L.rTop * 0.985, L.bodyH],
    [L.rInnerTop, L.bodyH],
    [L.rInnerTop * 0.99, L.bodyH - 0.026 * S],
    [L.rInnerBelly, L.bodyH * 0.56],
    [L.rInnerFloor, L.innerFloorY + 0.024 * S],
    [L.rInnerFloor * 0.94, L.innerFloorY],
    [0, L.innerFloorY]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, radialSeg, null, 28);
  const bodyMesh = markNamedPart(makeMesh('barrel_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const linerGeo = makeLatheProfile([
    [0, L.innerFloorY + 0.004 * S],
    [L.rInnerFloor * 0.95, L.innerFloorY + 0.004 * S],
    [L.rInnerFloor * 0.95, L.innerFloorY + 0.018 * S],
    [0, L.innerFloorY + 0.018 * S]
  ], lodSeg(16, 10), null, 30);
  const linerMesh = makeMesh('barrel_inner_liner', linerGeo, matLining);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const hoopUs = [0.09, 0.34, 0.67, 0.91];
  const hoopHalfH = 0.028 * S;
  const hoopThick = 0.014 * S;
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const [hi, u] of hoopUs.entries()) {
    const yc = L.bodyH * u;
    const rLow = evalBarrelR(u - hoopHalfH / L.bodyH);
    const rMid = evalBarrelR(u);
    const rHigh = evalBarrelR(u + hoopHalfH / L.bodyH);
    const hGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rLow - 0.006 * S, yc - hoopHalfH],
      [rLow + hoopThick * 0.85, yc - hoopHalfH + 0.004 * S],
      [rMid + hoopThick, yc],
      [rHigh + hoopThick * 0.85, yc + hoopHalfH - 0.004 * S],
      [rHigh - 0.006 * S, yc + hoopHalfH]
    ], radialSeg, null, 24));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hi + 1}`, hGeo, matIron));
    animGroup.add(hoopMesh);
    hGeo.dispose();

    const rivetCount = 6;
    for (let ri = 0; ri < rivetCount; ri++) {
      const ang = (ri / rivetCount) * Math.PI * 2 + (hi % 2) * (Math.PI / rivetCount);
      const rPos = rMid + hoopThick - 0.002 * S;
      const riv = makeMesh(`barrel_rivet_${hi + 1}_${ri + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.sin(ang) * rPos, yc, Math.cos(ang) * rPos);
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.095 * S, 0.088 * S, 0.007 * S, 2, 2.4));
  const handleRingGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 14);
  const handleY = L.bodyH * 0.52;
  const handleR = evalBarrelR(0.52);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = markNamedPart(makeMesh(`barrel_handle_plate_${tag}`, handlePlateGeo, matIron));
    plate.position.set(sx * (handleR - 0.004 * S), handleY, 0);
    animGroup.add(plate);

    const ring = makeMesh(`barrel_handle_ring_${tag}`, handleRingGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.16;
    ring.position.set(sx * (handleR + 0.020 * S), handleY - 0.028 * S, 0);
    animGroup.add(ring);
  }
  handlePlateGeo.dispose();
  handleRingGeo.dispose();

  const spigotY = L.bodyH * 0.22;
  const spigotRWall = evalBarrelR(0.22);
  const spigotFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rSpigot * 1.9, 0],
    [L.rSpigot * 1.8, 0.016 * S],
    [L.rSpigot * 1.05, 0.024 * S],
    [L.rSpigot * 0.95, 0.095 * S],
    [L.rSpigot * 1.15, 0.105 * S],
    [0, 0.112 * S]
  ], 12, null, 24));
  const spigotPipe = markNamedPart(makeMesh('barrel_spigot_pipe', spigotFlangeGeo, matBrass));
  spigotPipe.rotation.x = Math.PI * 0.5;
  spigotPipe.position.set(0, spigotY, spigotRWall - 0.014 * S);
  animGroup.add(spigotPipe);
  spigotFlangeGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, 0],
    [L.rSpigot * 0.62, 0],
    [L.rSpigot * 0.74, 0.048 * S],
    [0, 0.056 * S]
  ], 10, null, 24);
  const spigotNozzle = makeMesh('barrel_spigot_nozzle', nozzleGeo, matBrass);
  spigotNozzle.position.set(0, spigotY - 0.050 * S, spigotRWall + 0.072 * S);
  animGroup.add(spigotNozzle);
  nozzleGeo.dispose();

  const valveWheelGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 12);
  const valveWheel = makeMesh('barrel_spigot_valve', valveWheelGeo, matCanister);
  valveWheel.rotation.x = Math.PI * 0.5;
  valveWheel.position.set(0, spigotY + 0.038 * S, spigotRWall + 0.046 * S);
  animGroup.add(valveWheel);
  valveWheelGeo.dispose();

  const valveStemGeo = makeTaperedTube([[0, spigotY, spigotRWall + 0.046 * S], [0, spigotY + 0.040 * S, spigotRWall + 0.046 * S]], 0.009 * S, 4, 8);
  animGroup.add(makeMesh('barrel_spigot_stem', valveStemGeo, matBrass));
  valveStemGeo.dispose();

  const lockY = L.bodyH - 0.068 * S;
  const lockZ = evalBarrelR(1 - 0.068 * S / L.bodyH);
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.055 * S, 0.048 * S], [0.055 * S, 0.048 * S], [0.044 * S, -0.052 * S], [0, -0.074 * S], [-0.044 * S, -0.052 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('barrel_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, lockY, lockZ + 0.006 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const lockGem = markNamedPart(makeMesh('barrel_lock_gem', lockGemGeo, matGlow, false));
  lockGem.position.set(0, lockY + 0.002 * S, lockZ + 0.022 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_arctic_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(20, 32, 46, 0.88)';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#8FD3F4';
    ctx2d.lineWidth = 4;
    const cx = 62;
    const cy = h * 0.5;
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * 26, cy + Math.sin(a) * 26);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCTIC EXP', 102, h * 0.38, w - 124);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CRYO UNIT 04', 102, h * 0.68, w - 124);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('barrel_front_stencil', bodyMesh, matStencilDecal, [0.24 * S, 0.115 * S], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const gaugeY = L.bodyH * 0.78;
  const gaugeAng = Math.PI * 0.34;
  const gaugeWallR = evalBarrelR(0.78);
  const gaugeStemEndR = gaugeWallR + 0.042 * S;
  const gaugeStemGeo = makeTaperedTube([
    [Math.sin(gaugeAng) * (gaugeWallR - 0.018 * S), gaugeY, Math.cos(gaugeAng) * (gaugeWallR - 0.018 * S)],
    [Math.sin(gaugeAng) * gaugeStemEndR, gaugeY, Math.cos(gaugeAng) * gaugeStemEndR]
  ], 0.014 * S, 4, 8);
  animGroup.add(makeMesh('barrel_gauge_stem', gaugeStemGeo, matBrass));
  gaugeStemGeo.dispose();

  const gaugeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S],
    [L.rGauge * 0.96, -0.018 * S],
    [L.rGauge, -0.008 * S],
    [L.rGauge, 0.016 * S],
    [L.rGauge * 0.88, 0.022 * S],
    [0, 0.022 * S]
  ], 16, null, 24));
  const gaugeBezel = markNamedPart(makeMesh('barrel_temp_gauge', gaugeBezelGeo, matBrass));
  gaugeBezel.position.set(Math.sin(gaugeAng) * gaugeStemEndR, gaugeY, Math.cos(gaugeAng) * gaugeStemEndR);
  gaugeBezel.rotation.set(Math.PI * 0.5, 0, -gaugeAng);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_gauge_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2A3544';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.75, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx - r * 0.54, cy - r * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E2733';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('-40C', cx, cy + r * 0.42, r * 1.2);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.16, metalness: 0.08 });

  mountSurfaceDecal('barrel_gauge_dial', gaugeBezel, matGaugeDial, [L.rGauge * 1.68, L.rGauge * 1.68], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.175 * S, 0.018 * S, 0.005 * S, 2, 2.4));
  const knuckleGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.018 * S, -0.026 * S],
    [0.018 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 10, null, 28);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * 0.105 * S;
    const strap = makeMesh(`barrel_hinge_strap_${tag}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.lidHingeY - 0.095 * S, -(evalBarrelR(0.88) + 0.004 * S));
    animGroup.add(strap);

    const knuckle = makeMesh(`barrel_hinge_knuckle_${tag}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  hingeStrapGeo.dispose();
  knuckleGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.078 * S, 0.018 * S, 0.006 * S, 2, 2.5));
  const rearPlate = markNamedPart(makeMesh('barrel_rear_plate', rearPlateGeo, matBrass));
  rearPlate.position.set(0, L.bodyH * 0.50, -(L.rBelly + 0.002 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const iceMoundGeo = makeSmoothBlob(L.rInnerBelly * 0.72, {
    wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.05, scaleY: 0.42, scaleZ: 1.02, seed: 19
  });
  const iceMound = markNamedPart(makeMesh('barrel_interior_ice', iceMoundGeo, matSnow));
  iceMound.position.set(0, L.innerFloorY + 0.12 * S, 0);
  animGroup.add(iceMound);
  iceMoundGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0)));
  for (const [ci, cx, cy, cz, sc, useGlow] of [
    [1, -0.075, 0.18, 0.045, 1.05, true],
    [2, 0.082, 0.17, -0.035, 0.88, false],
    [3, 0.008, 0.21, 0.015, 0.94, true]
  ]) {
    const crys = makeMesh(`barrel_cryo_crystal_${ci}`, crystalGeo, useGlow ? matGlow : matIce, false);
    crys.position.set(cx * S, L.innerFloorY + cy * S, cz * S);
    crys.scale.set(sc * 0.72, sc * 1.35, sc * 0.72);
    crys.rotation.set(0.25 * ci, 0.8 * ci, -0.18 * ci);
    animGroup.add(crys);
  }
  crystalGeo.dispose();

  const canisterGeo = makeLatheProfile([
    [0, 0],
    [0.048 * S, 0],
    [0.052 * S, 0.012 * S],
    [0.052 * S, 0.145 * S],
    [0.042 * S, 0.165 * S],
    [0.042 * S, 0.190 * S],
    [0, 0.195 * S]
  ], 12, null, 24);
  for (const [ti, tx, tz, tiltZ] of [[1, -0.095, -0.065, 0.14], [2, 0.092, 0.072, -0.12]]) {
    const can = makeMesh(`barrel_supply_canister_${ti}`, canisterGeo, matCanister);
    can.position.set(tx * S, L.innerFloorY + 0.06 * S, tz * S);
    can.rotation.set(0.08 * ti, 0.4 * ti, tiltZ);
    animGroup.add(can);
  }
  canisterGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rInnerTop * 0.94, -0.022 * S],
    [L.rInnerTop * 0.96, 0],
    [L.rTop * 1.03, 0],
    [L.rTop * 1.04, L.lidThick * 0.48],
    [L.rTop * 0.98, L.lidThick],
    [L.rTop * 0.86, L.lidThick],
    [L.rTop * 0.82, L.lidThick * 0.72],
    [0, L.lidThick * 0.72]
  ], radialSeg, null, 24);
  const lidMesh = markNamedPart(makeMesh('barrel_lid', lidGeo, matBody));
  lidMesh.position.set(0, 0, L.rTop);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rTop * 0.99, 0.004 * S],
    [L.rTop * 1.055, 0.008 * S],
    [L.rTop * 1.055, L.lidThick * 0.68],
    [L.rTop * 0.99, L.lidThick * 0.76]
  ], radialSeg, null, 24));
  const lidRim = makeMesh('barrel_lid_rim', lidRimGeo, matIron);
  lidRim.position.set(0, 0, L.rTop);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, L.rTop * 1.88, 0.005 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`lid_strap_${sx > 0 ? 'l' : 'r'}`, lidStrapGeo, matIron);
    strap.position.set(sx * 0.105 * S, L.lidThick * 0.80, L.rTop);
    lidOffset.add(strap);
  }
  lidStrapGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.072 * S, 0.020 * S, 0.006 * S, 2, 2.4));
  const lidHasp = markNamedPart(makeMesh('lid_front_hasp', lidHaspGeo, matBrass));
  lidHasp.position.set(0, -0.012 * S, L.rTop * 2 + 0.014 * S);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  const lidHandleGeo = new THREE.TorusGeometry(0.048 * S, 0.010 * S, 8, 14, Math.PI);
  const lidHandle = makeMesh('lid_top_handle', lidHandleGeo, matBrass);
  lidHandle.position.set(0, L.lidThick * 0.76, L.rTop);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  if (hasFrostCap) {
    const snowCapGeo = makeSmoothBlob(L.rTop * 0.84, {
      wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.8, scaleX: 1.06, scaleY: 0.34, scaleZ: 0.96, seed: 31
    });
    const snowCap = markNamedPart(makeMesh('lid_snow_cap', snowCapGeo, matSnow));
    snowCap.position.set(0.025 * S, L.lidThick + 0.016 * S, L.rTop + 0.018 * S);
    lidOffset.add(snowCap);
    snowCapGeo.dispose();

    const icicleGeo = makeLatheProfile([
      [0, -0.095 * S],
      [0.008 * S, -0.055 * S],
      [0.018 * S, -0.012 * S],
      [0.024 * S, 0.012 * S],
      [0, 0.018 * S]
    ], 8, null, 18);
    const icicleSpecs = [
      [1, 0.18, 0.14, 1.05],
      [2, 0.25, -0.04, 0.82],
      [3, -0.21, 0.12, 0.94],
      [4, -0.14, 0.22, 0.76],
      [5, 0.09, 0.26, 0.88]
    ];
    for (const [ii, ix, iz, isc] of icicleSpecs) {
      const ang = Math.atan2(ix, iz);
      const rEdge = L.rTop * 1.02;
      const icicle = makeMesh(`lid_icicle_${ii}`, icicleGeo, matIce, false);
      icicle.position.set(Math.sin(ang) * rEdge, L.lidThick * 0.28, L.rTop + Math.cos(ang) * rEdge);
      icicle.scale.set(isc, isc * (0.85 + rand() * 0.30), isc);
      lidOffset.add(icicle);
    }
    icicleGeo.dispose();

    const driftGeo = makeSmoothBlob(0.085 * S, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.1, scaleX: 1.45, scaleY: 0.38, scaleZ: 0.65, seed: 47
    });
    for (const [di, ang, u] of [[1, 0.75, 0.67], [2, -1.15, 0.34]]) {
      const rDrift = evalBarrelR(u) + 0.006 * S;
      const drift = makeMesh(`barrel_frost_drift_${di}`, driftGeo, matSnow);
      drift.position.set(Math.sin(ang) * rDrift, L.bodyH * u + 0.024 * S, Math.cos(ang) * rDrift);
      drift.rotation.y = ang;
      animGroup.add(drift);
    }
    driftGeo.dispose();

    const baseSnowGeo = makeLatheProfile([
      [L.rBase * 0.92, 0],
      [L.rBase * 1.16, 0],
      [L.rBase * 1.12, 0.032 * S],
      [L.rBase * 1.02, 0.058 * S],
      [L.rBase * 0.96, 0.042 * S]
    ], radialSeg, null, 34);
    const baseSnow = markNamedPart(makeMesh('barrel_base_snow_collar', baseSnowGeo, matSnow));
    animGroup.add(baseSnow);
    baseSnowGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopY, L.rTop], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_arctic_barrel_body',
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