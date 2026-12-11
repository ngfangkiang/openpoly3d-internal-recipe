// Asset: soviet_nuclear_missile_hatch | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Cold War concrete silo collar with hollow launch shaft, hinged armored blast hatch,
// coupled telescoping hydraulic rams, asymmetric launch console, and optional ICBM warhead tip.

export const meta = {
  id: 'soviet_nuclear_missile_hatch',
  name: 'Soviet Nuclear Missile Hatch',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hazard_trigger', 'customizable_colorway'],
  sceneTags: ['soviet', 'missile', 'silo', 'hatch', 'bunker', 'cold_war', 'retro_tech', 'industrial', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed launch shaft cavity for missile payloads, exhaust VFX, or hidden drops',
    top_stack: 'Top center of blast hatch lid for stacking warning crates, telemetry pods, or small props',
    slot_1: 'Launch control pedestal top for keycards, field radios, or status beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'soviet_olive',
      options: ['soviet_olive', 'arctic_bunker', 'iron_rust']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hatchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.40,
      max: 2.20,
      step: 0.10
    },
    hasMissileTip: {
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
      min: 0.75,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sealed Silo Hatch',
      values: { colorway: 'soviet_olive', accentColor: '', hatchWidth: 1.80, hasMissileTip: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Arctic Bunker Hatch',
      values: { colorway: 'arctic_bunker', accentColor: '', hatchWidth: 1.40, hasMissileTip: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Full Launch Readiness',
      values: { colorway: 'soviet_olive', accentColor: '', hatchWidth: 2.20, hasMissileTip: true, openAmount: 0.75, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Red Alert Night Launch',
      values: { colorway: 'iron_rust', accentColor: '#FF3B30', hatchWidth: 1.90, hasMissileTip: true, openAmount: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Maintenance Shaft',
      values: { colorway: 'arctic_bunker', accentColor: '#FF9E2C', hatchWidth: 1.60, hasMissileTip: false, openAmount: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cold_war_launch_console',
    'bunker_ventilation_stack',
    'radiation_hazard_barrel_cluster',
    'armored_silo_blast_door'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    buildTelescopingPiston, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['soviet_olive', 'arctic_bunker', 'iron_rust'], 'soviet_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hatchWidth = clamp(options.hatchWidth, 1.40, 2.20, 1.80);
  const hasMissileTip = options.hasMissileTip !== undefined ? Boolean(options.hasMissileTip) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, hatchWidth, hasMissileTip, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    soviet_olive: {
      concrete: '#7D8286',
      armor: '#4D5C43',
      trim: '#353B42',
      steel: '#B6C0CA',
      hazard: '#D9A226',
      star: '#C93838',
      glow: '#FF6B2B'
    },
    arctic_bunker: {
      concrete: '#8F9AA3',
      armor: '#687682',
      trim: '#2F3842',
      steel: '#C4D0DA',
      hazard: '#E09F24',
      star: '#C93838',
      glow: '#00E5FF'
    },
    iron_rust: {
      concrete: '#6D6B68',
      armor: '#6B4838',
      trim: '#363332',
      steel: '#A8B0B8',
      hazard: '#D48A28',
      star: '#B8322E',
      glow: '#FF3B30'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.soviet_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const W = hatchWidth * S;
  const D = hatchWidth * 0.92 * S;
  const plinthH = 0.22 * S;
  const plinthW = W + 0.56 * S;
  const plinthD = D + 0.50 * S;
  const collarW = W + 0.18 * S;
  const collarD = D + 0.18 * S;
  const collarH = 0.42 * S;
  const collarEmbed = 0.02 * S;
  const rimY = plinthH - collarEmbed + collarH;
  const lidH = 0.16 * S;
  const lidHingeY = rimY + 0.045 * S;
  const lidHingeZ = -collarD * 0.5 + 0.06 * S;
  const lidZCenter = -lidHingeZ;
  const pistonX = collarW * 0.5 + 0.085 * S;
  const rWheel = 0.20 * S;
  const rMissile = Math.min(W, D) * 0.22;
  const rBeacon = 0.052 * S;

  const L = strictLayout({
    S, W, D, plinthH, plinthW, plinthD,
    collarW, collarD, collarH, collarEmbed, rimY,
    lidH, lidHingeY, lidHingeZ, lidZCenter,
    pistonX, rWheel, rMissile, rBeacon
  });

  const sm = roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.55;

  const matConcrete = makeMat('mat_silo_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.89, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matArmor = makeMat('mat_hatch_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.56, metalness: 0.24, hdrMetalness: 0.46, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_silo_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'metal'
  });
  const matSteel = makeMat('mat_silo_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matHazard = makeMat('mat_silo_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.48, metalness: 0.16, weathering: 'subtle'
  });
  const matStar = makeMat('mat_silo_star', 'cloth_accent', {
    color: pal.star, roughness: 0.44, metalness: 0.14
  });
  const matGlass = makeMat('mat_silo_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_silo_beacon_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matHatchDecal = makeCanvasDecal('mat_hatch_top_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9A226';
    ctx2d.lineWidth = 18;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(28, 28, w - 56, 42);
    ctx2d.clip();
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(28, 28, w - 56, 42);
    ctx2d.fillStyle = '#D9A226';
    for (let x = -40; x < w + 40; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 28);
      ctx2d.lineTo(x + 24, 28);
      ctx2d.lineTo(x + 4, 70);
      ctx2d.lineTo(x - 20, 70);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();

    ctx2d.fillStyle = '#C93838';
    ctx2d.beginPath();
    const cx = w * 0.5;
    const cy = h * 0.52;
    const rOut = 92;
    const rIn = 38;
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
      const rr = i % 2 === 0 ? rOut : rIn;
      const px = cx + Math.cos(a) * rr;
      const py = cy + Math.sin(a) * rr;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8C56A';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();

    ctx2d.fillStyle = '#ECE6D4';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ШАХТА-07', w * 0.5, h * 0.84, w - 96);
  }, { width: 512, height: 512, roughness: 0.54, metalness: 0.12 });

  const matHazardStripDecal = makeCanvasDecal('mat_silo_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D9A226';
    for (let x = -80; x < w + 80; x += 64) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 32, 0);
      ctx2d.lineTo(x - 10, h);
      ctx2d.lineTo(x - 42, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
    ctx2d.strokeStyle = '#D9A226';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
    ctx2d.fillStyle = '#F2EAD8';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ОПАСНО · ПУСК', w * 0.5, h * 0.52, w * 0.60);
  }, { width: 512, height: 128, roughness: 0.52, metalness: 0.10 });

  const matConsoleDecal = makeCanvasDecal('mat_silo_console_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#101A16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38C96B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#38C96B';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ГОТОВНОСТЬ', w * 0.5, 58, w - 36);
    ctx2d.fillStyle = '#FF5533';
    ctx2d.fillRect(34, 92, w - 68, 34);
    ctx2d.fillStyle = '#101A16';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('СТАРТ-07', w * 0.5, 117, w - 84);
    ctx2d.strokeStyle = '#38C96B';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 4; i++) {
      ctx2d.strokeRect(32 + i * 48, 152, 36, 68);
      ctx2d.fillStyle = i < 3 ? '#38C96B' : '#FF9E2C';
      ctx2d.fillRect(38 + i * 48, 174 + (i % 2) * 14, 24, 40 - (i % 2) * 14);
    }
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.22, metalness: 0.05,
    dayEmissive: '#38C96B', dayEmissiveIntensity: 0.22,
    nightEmissive: '#38C96B', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.soviet_olive;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_silo_concrete) matByName.mat_silo_concrete.color.set(p.concrete);
    if (matByName.mat_hatch_armor) matByName.mat_hatch_armor.color.set(p.armor);
    if (matByName.mat_silo_trim) matByName.mat_silo_trim.color.set(p.trim);
    if (matByName.mat_silo_steel) matByName.mat_silo_steel.color.set(p.steel);
    if (matByName.mat_silo_hazard) matByName.mat_silo_hazard.color.set(p.hazard);
    if (matByName.mat_silo_star) matByName.mat_silo_star.color.set(p.star);
    if (matByName.mat_silo_beacon_glow) {
      matByName.mat_silo_beacon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_silo_beacon_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_silo_beacon_glow, gHex, 1.55);
    }
    if (matByName.mat_silo_console_screen) {
      setDayEmissive(matByName.mat_silo_console_screen, '#38C96B', 0.22);
      setNightEmissive(matByName.mat_silo_console_screen, '#38C96B', 1.15);
    }
  });

  // 1. Primary Concrete Bunker Plinth & Hollow Silo Collar
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 2, sm, 0.96);
  const plinthMesh = markNamedPart(makeMesh('silo_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = makeRecessedPanel(
    L.collarW, L.collarH, L.collarD,
    0.19 * S, L.collarH * 0.82, 0.024 * S,
    { upAxis: '+y' }
  );
  const collarMesh = markNamedPart(makeMesh('silo_blast_collar', collarGeo, matConcrete));
  collarMesh.position.set(0, L.plinthH - L.collarEmbed + L.collarH * 0.5, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  mountSurfaceDecal('silo_front_hazard_stencil', collarMesh, matHazardStripDecal, [L.collarW * 0.58, L.collarH * 0.42], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Steel rim coaming frame around top edge of silo collar
  const coamThick = 0.042 * S;
  const coamH = 0.036 * S;
  const coamFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW - 0.02 * S, coamH, coamThick, 0.008 * S, 1, 2.8));
  const coamSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(coamThick, coamH, L.collarD - 0.10 * S, 0.008 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const bar = makeMesh(`silo_coaming_${sz > 0 ? 'f' : 'b'}`, coamFrontGeo, matTrim);
    bar.position.set(0, L.rimY + coamH * 0.35, sz * (L.collarD * 0.5 - coamThick * 0.65));
    animGroup.add(bar);
  }
  for (const sx of [-1, 1]) {
    const bar = makeMesh(`silo_coaming_${sx > 0 ? 'l' : 'r'}`, coamSideGeo, matTrim);
    bar.position.set(sx * (L.collarW * 0.5 - coamThick * 0.65), L.rimY + coamH * 0.35, 0);
    animGroup.add(bar);
  }
  coamFrontGeo.dispose();
  coamSideGeo.dispose();

  // 2. Interior Launch Shaft Details & Optional ICBM Warhead Tip
  const shaftFloorY = L.rimY - L.collarH * 0.82;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.collarH * 0.76, 0.055 * S, 0.008 * S, 1, 2.6));
  const innerHalfX = L.collarW * 0.5 - 0.19 * S - 0.015 * S;
  const innerHalfZ = L.collarD * 0.5 - 0.19 * S - 0.015 * S;
  for (const [ri, rx, rz] of [
    [1, innerHalfX, 0], [2, -innerHalfX, 0], [3, 0, innerHalfZ], [4, 0, -innerHalfZ]
  ]) {
    const rail = makeMesh(`shaft_guide_rail_${ri}`, railGeo, matTrim);
    rail.position.set(rx, shaftFloorY + L.collarH * 0.38, rz);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const floodGeo = makeRoundedBox(0.18 * S, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`shaft_floodlight_${sx > 0 ? 'l' : 'r'}`, floodGeo, matGlow, false);
    strip.rotation.y = Math.PI * 0.5;
    strip.position.set(sx * (innerHalfX - 0.01 * S), L.rimY - 0.065 * S, 0);
    animGroup.add(strip);
  }
  floodGeo.dispose();

  if (hasMissileTip) {
    const coneH = L.collarH * 0.78;
    const warheadProfile = [
      [0, 0],
      [L.rMissile, 0],
      [L.rMissile * 0.96, coneH * 0.28],
      [L.rMissile * 0.80, coneH * 0.56],
      [L.rMissile * 0.48, coneH * 0.82],
      [L.rMissile * 0.18, coneH * 0.95],
      [0, coneH]
    ];
    const warheadGeo = makeLatheProfile(warheadProfile, 18);
    const warheadMesh = markNamedPart(makeMesh('silo_icbm_warhead', warheadGeo, matArmor));
    warheadMesh.position.set(0, shaftFloorY - 0.015 * S, 0);
    animGroup.add(warheadMesh);
    warheadGeo.dispose();

    const tipCapProfile = [
      [0, coneH * 0.76],
      [L.rMissile * 0.54, coneH * 0.76],
      [L.rMissile * 0.22, coneH * 0.94],
      [0, coneH + 0.008 * S]
    ];
    const tipCapGeo = makeLatheProfile(tipCapProfile, 16);
    const tipCapMesh = makeMesh('silo_icbm_nose_cap', tipCapGeo, matStar);
    tipCapMesh.position.set(0, shaftFloorY - 0.015 * S, 0);
    animGroup.add(tipCapMesh);
    tipCapGeo.dispose();

    const stageRingGeo = makeLatheProfile([
      [0, 0],
      [L.rMissile * 1.05, 0],
      [L.rMissile * 1.05, 0.048 * S],
      [0, 0.048 * S]
    ], 18);
    const stageRing = makeMesh('silo_icbm_stage_collar', stageRingGeo, matSteel);
    stageRing.position.set(0, shaftFloorY + coneH * 0.22, 0);
    animGroup.add(stageRing);
    stageRingGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.14 * S, 0.09 * S, 0.01 * S, 1, 2.6));
    for (let c = 0; c < 4; c++) {
      const ang = (c * Math.PI) * 0.5 + Math.PI * 0.25;
      const cl = makeMesh(`silo_missile_clamp_${c + 1}`, clampGeo, matHazard);
      cl.position.set(Math.cos(ang) * (L.rMissile * 1.12), shaftFloorY + 0.08 * S, Math.sin(ang) * (L.rMissile * 1.12));
      cl.rotation.y = -ang;
      animGroup.add(cl);
    }
    clampGeo.dispose();
  }

  // 3. Heavy Rear Hinge Buttresses & Axle (-Z)
  const buttressPts = [
    [-0.14 * S, 0],
    [0.10 * S, 0],
    [0.08 * S, L.collarH + 0.10 * S],
    [-0.08 * S, L.collarH + 0.10 * S]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.12 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const bt = makeMesh(`silo_hinge_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matTrim);
    bt.position.set(sx * (L.W * 0.30), L.plinthH - 0.015 * S, L.lidHingeZ - 0.04 * S);
    animGroup.add(bt);
  }
  buttressGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -L.W * 0.38],
    [0.042 * S, -L.W * 0.38],
    [0.042 * S, L.W * 0.38],
    [0, L.W * 0.38]
  ], 12);
  hingePinGeo.rotateZ(-Math.PI * 0.5);
  const hingePin = markNamedPart(makeMesh('silo_hinge_axle', hingePinGeo, matSteel));
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // Rear low-profile concrete exhaust vents & hydraulic manifold (below lid sweep arc)
  const ventGeo = makeRecessedPanel(0.36 * S, 0.18 * S, 0.14 * S, 0.036 * S, 0.07 * S, 0.01 * S, { upAxis: '-z' });
  for (const sx of [-1, 1]) {
    const vent = makeMesh(`silo_rear_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matTrim);
    vent.position.set(sx * (L.W * 0.24), L.plinthH + 0.09 * S, -L.collarD * 0.5 - 0.05 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // 4. Hinged Blast Hatch Lid (Zeroed Rest Pose -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.4835, 0, 0] });

  const lidSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W, L.lidH, L.D, 0.034 * S, 2, sm, 0.94));
  const lidSlab = markNamedPart(makeMesh('hatch_blast_slab', lidSlabGeo, matArmor));
  lidSlab.position.set(0, L.lidH * 0.5 - 0.02 * S, L.lidZCenter);
  lidOffset.add(lidSlab);
  lidSlabGeo.dispose();

  mountSurfaceDecal('hatch_top_emblem_decal', lidSlab, matHatchDecal, [L.W * 0.64, L.D * 0.64], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  // Top reinforcement ribs (clear of central decal & wheel)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.92, 0.044 * S, 0.072 * S, 0.010 * S, 1, 2.8));
  for (const [rIdx, rz] of [[1, -L.D * 0.36], [2, L.D * 0.36]]) {
    const rib = makeMesh(`hatch_top_rib_${rIdx}`, ribGeo, matTrim);
    rib.position.set(0, L.lidH - 0.012 * S, L.lidZCenter + rz);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Hinge knuckle arms welded to lid rear
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.11 * S, 0.22 * S, 0.014 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const arm = makeMesh(`hatch_hinge_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matTrim);
    arm.position.set(sx * (L.W * 0.30 - 0.085 * S), 0.015 * S, 0.08 * S);
    lidOffset.add(arm);
  }
  armGeo.dispose();

  // Manual override locking wheel on top-right quadrant of blast door (asymmetric focal accent)
  const wheelX = -L.W * 0.26;
  const wheelZ = L.lidZCenter + L.D * 0.20;
  const wheelStemGeo = makeLatheProfile([
    [0, 0], [0.055 * S, 0], [0.045 * S, 0.075 * S], [0, 0.075 * S]
  ], 12);
  const wheelStem = makeMesh('hatch_dogwheel_stem', wheelStemGeo, matTrim);
  wheelStem.position.set(wheelX, L.lidH - 0.025 * S, wheelZ);
  lidOffset.add(wheelStem);
  wheelStemGeo.dispose();

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.022 * S, 8, 18);
  wheelRimGeo.rotateX(Math.PI * 0.5);
  const wheelRim = markNamedPart(makeMesh('hatch_override_wheel', wheelRimGeo, matSteel));
  wheelRim.position.set(wheelX, L.lidH + 0.055 * S, wheelZ);
  lidOffset.add(wheelRim);
  wheelRimGeo.dispose();

  const spokeGeo = makeRoundedBox(L.rWheel * 1.9, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.6);
  for (let sp = 0; sp < 2; sp++) {
    const spoke = makeMesh(`hatch_wheel_spoke_${sp + 1}`, spokeGeo, matTrim);
    spoke.position.set(wheelX, L.lidH + 0.055 * S, wheelZ);
    spoke.rotation.y = sp * Math.PI * 0.5;
    lidOffset.add(spoke);
  }
  spokeGeo.dispose();

  // Underside blast gasket & locking dogs (visible when hatch is open)
  const underRingGeo = new THREE.TorusGeometry(Math.min(L.W, L.D) * 0.34, 0.024 * S, 8, 20);
  underRingGeo.rotateX(Math.PI * 0.5);
  const underRing = makeMesh('hatch_under_gasket', underRingGeo, matTrim);
  underRing.position.set(0, -0.022 * S, L.lidZCenter);
  lidOffset.add(underRing);
  underRingGeo.dispose();

  // Front electromagnetic latch claw on lid (+Z edge)
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.075 * S, 0.012 * S, 1, 2.8));
  const lidLatch = markNamedPart(makeMesh('hatch_front_latch', latchGeo, matHazard));
  lidLatch.position.set(0, L.lidH * 0.36 - 0.02 * S, L.lidZCenter + L.D * 0.5 + 0.02 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  // Heavy bolts along lid perimeter
  const boltGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`hatch_corner_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.W * 0.42), L.lidH - 0.014 * S, L.lidZCenter + sz * (L.D * 0.42));
      lidOffset.add(bolt);
    }
  }
  boltGeo.dispose();

  // 5. Coupled Telescoping Hydraulic Lift Rams (Left & Right)
  const clevisBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.16 * S, 0.014 * S, 1, 2.6));
  const lidLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.075 * S, 0.12 * S, 0.012 * S, 1, 2.6));
  const pBaseY = L.plinthH + 0.08 * S;
  const pBaseZ = L.lidHingeZ + L.D * 0.24;
  const pLidY = L.lidH * 0.36 - 0.02 * S;
  const pLidZ = L.D * 0.52;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const clevis = makeMesh(`silo_piston_clevis_${tag}`, clevisBaseGeo, matTrim);
    clevis.position.set(sx * L.pistonX, L.plinthH + 0.045 * S, pBaseZ);
    animGroup.add(clevis);

    const lug = makeMesh(`hatch_piston_lug_${tag}`, lidLugGeo, matTrim);
    lug.position.set(sx * (L.W * 0.5 + 0.065 * S), pLidY, pLidZ);
    lidOffset.add(lug);

    buildTelescopingPiston(
      `hatch_hydraulic_${tag}`,
      animGroup,
      [sx * L.pistonX, pBaseY, pBaseZ],
      lidOffset,
      [sx * L.pistonX, pLidY, pLidZ],
      [0.052 * S, 0.030 * S],
      { cylinder: matHazard, rod: matSteel },
      { maxStrokeRatio: 2.35 }
    );

    // Hydraulic feed pipe from rear manifold to base clevis
    const pipePts = [
      [sx * (L.W * 0.28), L.plinthH + 0.04 * S, -L.collarD * 0.5 - 0.02 * S],
      [sx * L.pistonX, L.plinthH + 0.04 * S, -L.collarD * 0.5 - 0.02 * S],
      [sx * L.pistonX, L.plinthH + 0.04 * S, pBaseZ]
    ];
    const pipeGeo = makeTaperedTube(pipePts, 0.020 * S, 14, 8);
    animGroup.add(makeMesh(`silo_hydraulic_line_${tag}`, pipeGeo, matSteel));
    pipeGeo.dispose();
  }
  clevisBaseGeo.dispose();
  lidLugGeo.dispose();

  // 6. Asymmetric Launch Control Pedestal (+X, +Z) & Armored Warning Beacons
  const pedX = L.plinthW * 0.38;
  const pedZ = L.plinthD * 0.36;
  const pedPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.34 * S, 0.11 * S, 0.014 * S, 1, 2.6));
  const pedPost = makeMesh('silo_console_stand', pedPostGeo, matTrim);
  pedPost.position.set(pedX, L.plinthH + 0.16 * S, pedZ);
  animGroup.add(pedPost);
  pedPostGeo.dispose();

  const pedHeadGeo = makeRecessedPanel(0.28 * S, 0.24 * S, 0.18 * S, 0.032 * S, 0.045 * S, 0.012 * S, { upAxis: '+z' });
  const pedHead = markNamedPart(makeMesh('silo_launch_console', pedHeadGeo, matArmor));
  pedHead.position.set(pedX, L.plinthH + 0.42 * S, pedZ);
  animGroup.add(pedHead);
  pedHeadGeo.dispose();

  mountSurfaceDecal('silo_console_display', pedHead, matConsoleDecal, [0.19 * S, 0.16 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.045 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.075 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const launchSwitch = makeMesh('silo_launch_lever', switchGeo, matStar);
  launchSwitch.position.set(pedX + 0.155 * S, L.plinthH + 0.42 * S, pedZ + 0.02 * S);
  launchSwitch.rotation.x = -0.35;
  animGroup.add(launchSwitch);
  switchGeo.dispose();

  const cableGeo = makeTaperedTube([
    [pedX, L.plinthH + 0.04 * S, pedZ],
    [pedX * 0.72, L.plinthH + 0.03 * S, L.collarD * 0.5 + 0.06 * S],
    [pedX * 0.52, L.plinthH + 0.12 * S, L.collarD * 0.5 - 0.02 * S]
  ], 0.022 * S, 12, 8);
  animGroup.add(makeMesh('silo_console_conduit', cableGeo, matTrim));
  cableGeo.dispose();

  // Diagonal Armored Warning Beacons (-X/+Z front-right & +X/-Z rear-left)
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.082 * S, 0], [0.076 * S, 0.055 * S], [0.058 * S, 0.08 * S], [0, 0.08 * S]
  ], 12);
  const beaconCoreGeo = new THREE.SphereGeometry(L.rBeacon * 0.68, 10, 8);
  const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 12, 10);
  const beaconCageGeo = new THREE.TorusGeometry(L.rBeacon * 1.18, 0.008 * S, 6, 12);

  const beaconCoords = [
    ['fr', -L.plinthW * 0.38, L.plinthD * 0.36],
    ['bl', L.plinthW * 0.38, -L.plinthD * 0.36]
  ];
  for (const [bTag, bx, bz] of beaconCoords) {
    const bBase = makeMesh(`silo_beacon_base_${bTag}`, beaconBaseGeo, matTrim);
    bBase.position.set(bx, L.plinthH - 0.01 * S, bz);
    const bCore = makeMesh(`silo_beacon_core_${bTag}`, beaconCoreGeo, matGlow, false);
    bCore.position.set(bx, L.plinthH + 0.095 * S, bz);
    const bDome = makeMesh(`silo_beacon_dome_${bTag}`, beaconDomeGeo, matGlass, false);
    bDome.position.set(bx, L.plinthH + 0.10 * S, bz);
    const bCage = makeMesh(`silo_beacon_cage_${bTag}`, beaconCageGeo, matSteel);
    bCage.rotation.x = Math.PI * 0.5;
    bCage.position.set(bx, L.plinthH + 0.105 * S, bz);
    animGroup.add(bBase, bCore, bDome, bCage);
  }
  beaconBaseGeo.dispose();
  beaconCoreGeo.dispose();
  beaconDomeGeo.dispose();
  beaconCageGeo.dispose();

  // Front corner protective bollards
  const bollardGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.048 * S, 0.24 * S], [0.036 * S, 0.27 * S], [0, 0.27 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const bol = makeMesh(`silo_front_bollard_${sx > 0 ? 'l' : 'r'}`, bollardGeo, matHazard);
    bol.position.set(sx * (L.collarW * 0.5 + 0.06 * S), L.plinthH - 0.01 * S, L.collarD * 0.5 + 0.05 * S);
    animGroup.add(bol);
  }
  bollardGeo.dispose();

  // 7. Strongly-Bound Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.rimY - 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status', 'vfx_thruster']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.02 * S, L.lidZCenter], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [pedX, L.plinthH + 0.54 * S, pedZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_silo_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_hatch_lid',
    type: 'box',
    parentNode: lidOffset,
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