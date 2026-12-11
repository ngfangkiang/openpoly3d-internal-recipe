// Asset: sand_hourglass_timer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sculpted brass & hardwood sand hourglass timer with dynamic sand levels, optional gimbal cradle, and luminous night core.
export const meta = {
  id: 'sand_hourglass_timer',
  name: 'Sand Hourglass Timer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_timer', 'customizable_colorway', 'luminous_night_accent'],
  sceneTags: ['hourglass', 'timer', 'sand', 'brass', 'antique', 'tabletop', 'prop', 'chronometer'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the upper wood cap for stacking small tokens or candles',
    vfx_origin: 'Center of the pinched glass waist for subtle time-magic or sparkle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'obsidian_alchemist', 'ivory_maritime']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pillarCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasGimbalFrame: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    sandProgress: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Brass Timer',
      values: { colorway: 'antique_brass', accentColor: '', pillarCount: 4, hasGimbalFrame: false, sandProgress: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Timer',
      values: { colorway: 'ivory_maritime', accentColor: '', pillarCount: 3, hasGimbalFrame: false, sandProgress: 0.15, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gimbal Chronometer',
      values: { colorway: 'antique_brass', accentColor: '', pillarCount: 6, hasGimbalFrame: true, sandProgress: 0.65, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Alchemist Luminous Timer',
      values: { colorway: 'obsidian_alchemist', accentColor: '#00E5FF', pillarCount: 4, hasGimbalFrame: true, sandProgress: 0.50, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Hex-Pillar Finished Timer',
      values: { colorway: 'ivory_maritime', accentColor: '#FF9E2C', pillarCount: 6, hasGimbalFrame: false, sandProgress: 1.0, nightMode: false, scale: 0.90 }
    }
  },
  relatedAssets: [
    'brass_pocket_compass',
    'antique_desk_astrolabe',
    'wooden_chess_clock',
    'vintage_magnifying_glass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'obsidian_alchemist', 'ivory_maritime'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pillarCount = clampInt(options.pillarCount, 3, 6, 4);
  const hasGimbalFrame = Boolean(options.hasGimbalFrame);
  const sandProgress = clamp(options.sandProgress, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pillarCount, hasGimbalFrame, sandProgress, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    antique_brass:      { wood: '#6E4726', brass: '#D4A24C', bronze: '#5A4332', sand: '#E2C285', glass: '#AEE2F7', glow: '#FF9E2C' },
    obsidian_alchemist: { wood: '#2F3540', brass: '#B8C4D0', bronze: '#414A58', sand: '#C7B8E8', glass: '#8FD3F4', glow: '#00E5FF' },
    ivory_maritime:     { wood: '#D9C7A7', brass: '#C9953B', bronze: '#634A34', sand: '#F0D7A7', glass: '#B8E8FA', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const glassHalfH = 0.145 * S;
  const rBulb = 0.068 * S;
  const rNeck = 0.013 * S;
  const capH = 0.032 * S;
  const rCap = 0.108 * S;
  const capInnerY = glassHalfH - 0.008 * S;
  const capOuterY = capInnerY + capH;
  const rPillarRing = 0.084 * S;
  const footH = 0.022 * S;
  const pedH = 0.044 * S;
  const rPed = 0.132 * S;
  const rBelt = 0.101 * S;
  const rYoke = 0.136 * S;
  const frameCenterY = hasGimbalFrame ? (pedH + capOuterY + 0.024 * S) : (footH - 0.006 * S + capOuterY);

  const L = strictLayout({
    S, glassHalfH, rBulb, rNeck, capH, rCap, capInnerY, capOuterY,
    rPillarRing, footH, pedH, rPed, rBelt, rYoke, frameCenterY,
    pillarCount, hasGimbalFrame, sandProgress
  });

  const matWood = makeMat('mat_hourglass_wood', 'wood_natural', {
    color: pal.wood,
    roughness: Math.max(0.68, roleProfile.roughnessLadder.fabricOrWood || 0.72),
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_hourglass_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBronze = makeMat('mat_hourglass_bronze', 'secondary_trim', {
    color: pal.bronze,
    roughness: 0.46,
    metalness: 0.36,
    hdrMetalness: 0.65
  });
  const matSand = makeMat('mat_hourglass_sand', 'stone_mineral', {
    color: pal.sand,
    roughness: 0.88,
    metalness: 0.0,
    aoBottom: 0.86,
    aoTop: 1.04
  });
  const matGlass = makeMat('mat_hourglass_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    renderOrder: 10,
    transparentLayer: 'outer'
  });
  const matGlowCore = makeMat('mat_hourglass_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hourglass_wood) matByName.mat_hourglass_wood.color.set(p.wood);
    if (matByName.mat_hourglass_brass) matByName.mat_hourglass_brass.color.set(p.brass);
    if (matByName.mat_hourglass_bronze) matByName.mat_hourglass_bronze.color.set(p.bronze);
    if (matByName.mat_hourglass_sand) matByName.mat_hourglass_sand.color.set(p.sand);
    if (matByName.mat_hourglass_glass) matByName.mat_hourglass_glass.color.set(p.glass);
    if (matByName.mat_hourglass_glow) {
      matByName.mat_hourglass_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hourglass_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_hourglass_glow, gHex, 1.45);
    }
  });

  const evalGlassRadius = (u) => {
    const a = Math.min(1, Math.max(0, Math.abs(u)));
    const swell = Math.pow(Math.sin(a * Math.PI * 0.88), 1.35);
    return L.rNeck + (L.rBulb - L.rNeck) * swell;
  };

  // --- Optional Gimbal Pedestal & Semicircular Meridian Cradle ---
  if (L.hasGimbalFrame) {
    const pedGeo = makeLatheProfile([
      [0, 0],
      [L.rPed, 0],
      [L.rPed * 1.02, L.pedH * 0.24],
      [L.rPed * 0.94, L.pedH * 0.42],
      [L.rPed * 0.86, L.pedH * 0.65],
      [L.rPed * 0.78, L.pedH * 0.92],
      [L.rPed * 0.72, L.pedH],
      [0, L.pedH]
    ], lodSeg(24, 14));
    const pedMesh = markNamedPart(makeMesh('gimbal_pedestal', pedGeo, matWood));
    animGroup.add(pedMesh);
    pedGeo.dispose();

    const pedRim = makeMesh('gimbal_pedestal_rim', new THREE.TorusGeometry(L.rPed * 0.95, 0.0065 * S, 8, lodSeg(24, 14)), matBrass);
    pedRim.rotation.x = Math.PI * 0.5;
    pedRim.position.y = L.pedH * 0.38;
    animGroup.add(pedRim);

    const yokePts = [];
    const yokeSteps = 18;
    const yokeBotY = L.pedH - 0.010 * S;
    const yokeSpanY = L.frameCenterY - yokeBotY;
    for (let i = 0; i <= yokeSteps; i++) {
      const ang = -Math.PI + (i / yokeSteps) * Math.PI;
      yokePts.push([Math.cos(ang) * L.rYoke, L.frameCenterY + Math.sin(ang) * yokeSpanY, 0]);
    }
    const yokeGeo = bakeConvexEdgeHighlight(makeTaperedTube(yokePts, 0.0085 * S, lodSeg(20, 12), 8, {
      profile: 'rect', aspect: 1.55, normalHint: [0, 0, 1], capEnds: true
    }));
    const yokeMesh = markNamedPart(makeMesh('gimbal_yoke_arch', yokeGeo, matBrass));
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    const bossGeo = makeLatheProfile([
      [0, -0.014 * S], [0.016 * S, -0.014 * S], [0.018 * S, 0],
      [0.014 * S, 0.012 * S], [0.019 * S, 0.020 * S], [0.012 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const boss = makeMesh(`gimbal_trunnion_knob_${tag}`, bossGeo, matBrass);
      boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      boss.position.set(sx * L.rYoke, L.frameCenterY, 0);
      animGroup.add(boss);

      const pin = makeStrutBetween(
        `gimbal_trunnion_pin_${tag}`,
        [sx * L.rYoke, L.frameCenterY, 0],
        [sx * L.rBelt, L.frameCenterY, 0],
        0.0075 * S,
        matBronze,
        { embed: 0.010 * S, radialSeg: 10, parent: animGroup }
      );
      markNamedPart(pin);
    }
    bossGeo.dispose();
  }

  // --- Articulated Hourglass Flip Pivot (Zeroed Rest Pose) ---
  const flipPivot = markNamedPart(mountPivotAtLocal('hourglass_flip_pivot', animGroup, [0, L.frameCenterY, 0], {
    role: 'hourglass_flip',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-180, 180] }
  }));
  const cageHost = makeOffsetGroup(flipPivot, 'hourglass_cage_offset', { rot: [0, 0, 0] });

  // --- Bottom & Top Turned Wood Caps ---
  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rCap * 0.96, 0],
    [L.rCap * 1.02, L.capH * 0.22],
    [L.rCap * 1.00, L.capH * 0.52],
    [L.rCap * 0.92, L.capH * 0.78],
    [L.rCap * 0.88, L.capH],
    [0, L.capH]
  ], lodSeg(24, 14));

  const botCap = markNamedPart(makeMesh('cap_bottom', capGeo, matWood));
  botCap.position.y = -L.capOuterY;
  cageHost.add(botCap);

  const topCap = markNamedPart(makeMesh('cap_top', capGeo, matWood));
  topCap.rotation.x = Math.PI;
  topCap.position.y = L.capOuterY;
  cageHost.add(topCap);
  capGeo.dispose();

  const capRimGeo = new THREE.TorusGeometry(L.rCap * 0.99, 0.0055 * S, 8, lodSeg(24, 14));
  const botRim = makeMesh('cap_bottom_rim', capRimGeo, matBrass);
  botRim.rotation.x = Math.PI * 0.5;
  botRim.position.y = -L.capOuterY + L.capH * 0.45;
  cageHost.add(botRim);

  const topRim = makeMesh('cap_top_rim', capRimGeo, matBrass);
  topRim.rotation.x = Math.PI * 0.5;
  topRim.position.y = L.capOuterY - L.capH * 0.45;
  cageHost.add(topRim);
  capRimGeo.dispose();

  // --- 4 Turned Brass Bun Feet (Standard Tabletop Mode) ---
  if (!L.hasGimbalFrame) {
    const footGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0],
      [0.020 * S, L.footH * 0.42],
      [0.017 * S, L.footH * 0.78],
      [0.013 * S, L.footH + 0.006 * S],
      [0, L.footH + 0.006 * S]
    ], 12);
    for (let i = 0; i < 4; i++) {
      const ang = (Math.PI * 0.25) + (i * Math.PI * 0.5);
      const foot = makeMesh(`hourglass_foot_${i + 1}`, footGeo, matBrass);
      foot.position.set(Math.cos(ang) * (L.rCap * 0.74), -L.capOuterY - L.footH + 0.006 * S, Math.sin(ang) * (L.rCap * 0.74));
      cageHost.add(foot);
    }
    footGeo.dispose();
  }

  // --- Top-Down Compass / Sundial Medallion Decal + Bezel ---
  const rDial = L.rCap * 0.58;
  const topBezel = makeMesh('top_dial_bezel', new THREE.TorusGeometry(rDial, 0.0045 * S, 8, lodSeg(24, 14)), matBrass);
  topBezel.rotation.x = Math.PI * 0.5;
  topBezel.position.y = L.capOuterY + 0.002 * S;
  cageHost.add(topBezel);

  const matCompassDecal = makeCanvasDecal('mat_hourglass_compass_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#2B2218';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.70, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const rIn = i % 3 === 0 ? r * 0.56 : r * 0.72;
      ctx2d.strokeStyle = i % 3 === 0 ? '#F2D08B' : '#B8893D';
      ctx2d.lineWidth = i % 3 === 0 ? 5 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
      ctx2d.lineTo(cx + Math.cos(a) * (r - 12), cy + Math.sin(a) * (r - 12));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.48);
    ctx2d.lineTo(cx + r * 0.14, cy);
    ctx2d.lineTo(cx, cy + r * 0.48);
    ctx2d.lineTo(cx - r * 0.14, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.32 });
  mountSurfaceDecal('top_compass_decal', topCap, matCompassDecal, [rDial * 1.84, rDial * 1.84], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: cageHost
  });

  // --- Front Engraved Timer Plaque & Back Maker's Plate (4-View Detail) ---
  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.8));
  const frontPlaque = markNamedPart(makeMesh('front_plaque_plate', frontPlaqueGeo, matBrass));
  frontPlaque.position.set(0, -L.capOuterY + L.capH * 0.46, L.rCap * 0.96);
  cageHost.add(frontPlaque);

  const matPlaqueDecal = makeCanvasDecal('mat_hourglass_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#332415';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B857';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF0C2';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('V · MIN', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.30 });
  mountSurfaceDecal('front_plaque_decal', frontPlaque, matPlaqueDecal, [0.064 * S, 0.017 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: cageHost
  });

  const backPlate = makeMesh('back_maker_plate', frontPlaqueGeo, matBronze);
  backPlate.position.set(0, -L.capOuterY + L.capH * 0.46, -L.rCap * 0.96);
  cageHost.add(backPlate);
  frontPlaqueGeo.dispose();

  const backRivetGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rv = makeMesh(`back_plate_rivet_${sx > 0 ? 'l' : 'r'}`, backRivetGeo, matBrass);
    rv.position.set(sx * 0.025 * S, -L.capOuterY + L.capH * 0.46, -L.rCap * 1.02);
    cageHost.add(rv);
  }
  backRivetGeo.dispose();

  // --- Turned Brass Baluster Pillars & Top Finials ---
  const pillarSpan = L.capInnerY * 2 + 0.018 * S;
  const pH = pillarSpan * 0.5;
  const pillarGeo = makeLatheProfile([
    [0, -pH],
    [0.011 * S, -pH],
    [0.012 * S, -pH * 0.88],
    [0.0075 * S, -pH * 0.78],
    [0.0065 * S, -pH * 0.35],
    [0.0105 * S, -pH * 0.14],
    [0.012 * S, 0],
    [0.0105 * S, pH * 0.14],
    [0.0065 * S, pH * 0.35],
    [0.0075 * S, pH * 0.78],
    [0.012 * S, pH * 0.88],
    [0.011 * S, pH],
    [0, pH]
  ], lodSeg(12, 8));

  const finialGeo = makeLatheProfile([
    [0, -0.004 * S],
    [0.0085 * S, -0.004 * S],
    [0.0095 * S, 0.004 * S],
    [0.0060 * S, 0.010 * S],
    [0.0085 * S, 0.016 * S],
    [0.0040 * S, 0.022 * S],
    [0, 0.024 * S]
  ], 10);

  for (let i = 0; i < L.pillarCount; i++) {
    const angOffset = L.pillarCount === 4 ? Math.PI * 0.25 : Math.PI * 0.5;
    const ang = angOffset + (i / L.pillarCount) * Math.PI * 2;
    const px = Math.cos(ang) * L.rPillarRing;
    const pz = Math.sin(ang) * L.rPillarRing;
    const pillar = makeMesh(`brass_pillar_${i + 1}`, pillarGeo, matBrass);
    pillar.position.set(px, 0, pz);
    cageHost.add(pillar);

    const finial = makeMesh(`pillar_finial_${i + 1}`, finialGeo, matBrass);
    finial.position.set(px, L.capOuterY - 0.002 * S, pz);
    cageHost.add(finial);
  }
  pillarGeo.dispose();
  finialGeo.dispose();

  // --- Equatorial Gimbal Belt Ring (Active when Gimbal Cradle is Enabled) ---
  if (L.hasGimbalFrame) {
    const beltMesh = markNamedPart(makeMesh('gimbal_belt_ring', new THREE.TorusGeometry(L.rBelt, 0.007 * S, 8, lodSeg(28, 16)), matBrass));
    beltMesh.rotation.x = Math.PI * 0.5;
    cageHost.add(beltMesh);

    const spokeRivetGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.020 * S, 8);
    for (let i = 0; i < L.pillarCount; i++) {
      const angOffset = L.pillarCount === 4 ? Math.PI * 0.25 : Math.PI * 0.5;
      const ang = angOffset + (i / L.pillarCount) * Math.PI * 2;
      const link = makeMesh(`belt_pillar_link_${i + 1}`, spokeRivetGeo, matBronze);
      link.position.set(Math.cos(ang) * ((L.rPillarRing + L.rBelt) * 0.5), 0, Math.sin(ang) * ((L.rPillarRing + L.rBelt) * 0.5));
      link.rotation.z = Math.PI * 0.5;
      link.rotation.y = -ang;
      cageHost.add(link);
    }
    spokeRivetGeo.dispose();
  }

  // --- Brass Ferrules & Pinched Waist Collar ---
  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [0.039 * S, 0],
    [0.041 * S, 0.008 * S],
    [0.036 * S, 0.018 * S],
    [0.029 * S, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(18, 12));

  const botFerrule = makeMesh('ferrule_bottom', ferruleGeo, matBronze);
  botFerrule.position.y = -L.capInnerY - 0.004 * S;
  cageHost.add(botFerrule);

  const topFerrule = makeMesh('ferrule_top', ferruleGeo, matBronze);
  topFerrule.rotation.x = Math.PI;
  topFerrule.position.y = L.capInnerY + 0.004 * S;
  cageHost.add(topFerrule);
  ferruleGeo.dispose();

  const waistCollar = markNamedPart(makeMesh('waist_collar', new THREE.TorusGeometry(L.rNeck + 0.0065 * S, 0.0048 * S, 8, lodSeg(18, 12)), matBrass));
  waistCollar.rotation.x = Math.PI * 0.5;
  cageHost.add(waistCollar);

  const waistGem = markNamedPart(makeMesh('waist_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0))), matGlowCore, false));
  waistGem.position.set(0, 0, L.rNeck + 0.0125 * S);
  cageHost.add(waistGem);

  const waistRivetGeo = new THREE.SphereGeometry(0.0038 * S, 8, 6);
  for (const [rIdx, ang] of [[1, Math.PI * 0.5], [2, Math.PI], [3, Math.PI * 1.5]]) {
    const wr = makeMesh(`waist_rivet_${rIdx}`, waistRivetGeo, matBrass);
    wr.position.set(Math.sin(ang) * (L.rNeck + 0.011 * S), 0, Math.cos(ang) * (L.rNeck + 0.011 * S));
    cageHost.add(wr);
  }
  waistRivetGeo.dispose();

  // --- Inner Sand Volumes (Upper Draining Funnel, Lower Conical Pile, Falling Stream) ---
  const sandInset = 0.0065 * S;
  const upperFill = 1.0 - L.sandProgress;
  let lowerPeakY = -0.94 * L.glassHalfH;

  if (upperFill > 0.03) {
    const uTop = 0.12 + upperFill * 0.72;
    const upperPts = [[0, 0.04 * L.glassHalfH]];
    const uSteps = 10;
    for (let i = 0; i <= uSteps; i++) {
      const u = 0.06 + (i / uSteps) * (uTop - 0.06);
      upperPts.push([Math.max(0.004 * S, evalGlassRadius(u) - sandInset), u * L.glassHalfH]);
    }
    const rTopSand = Math.max(0.006 * S, evalGlassRadius(uTop) - sandInset);
    upperPts.push([rTopSand * 0.48, (uTop - 0.055) * L.glassHalfH]);
    upperPts.push([0, Math.max(0.06, uTop - 0.12) * L.glassHalfH]);

    const upperSandGeo = makeLatheProfile(upperPts, lodSeg(18, 12));
    const upperSand = markNamedPart(makeMesh('sand_upper', upperSandGeo, matSand));
    cageHost.add(upperSand);
    upperSandGeo.dispose();
  }

  if (L.sandProgress > 0.03) {
    const uRim = -0.94 + L.sandProgress * 0.48;
    const uPeak = -0.94 + L.sandProgress * 0.76;
    lowerPeakY = uPeak * L.glassHalfH;
    const lowerPts = [[0, -0.94 * L.glassHalfH]];
    const lSteps = 8;
    for (let i = 0; i <= lSteps; i++) {
      const u = -0.94 + (i / lSteps) * (uRim - (-0.94));
      lowerPts.push([Math.max(0.005 * S, evalGlassRadius(u) - sandInset), u * L.glassHalfH]);
    }
    const rRimSand = Math.max(0.006 * S, evalGlassRadius(uRim) - sandInset);
    lowerPts.push([rRimSand * 0.52, ((uRim + uPeak) * 0.52) * L.glassHalfH]);
    lowerPts.push([0, lowerPeakY]);

    const lowerSandGeo = makeLatheProfile(lowerPts, lodSeg(18, 12));
    const lowerSand = markNamedPart(makeMesh('sand_lower', lowerSandGeo, matSand));
    cageHost.add(lowerSand);
    lowerSandGeo.dispose();
  }

  if (L.sandProgress > 0.02 && L.sandProgress < 0.98) {
    const streamTopY = 0.08 * L.glassHalfH;
    const streamBotY = lowerPeakY - 0.008 * S;
    const streamMidY = (streamTopY + streamBotY) * 0.5;
    const streamGeo = makeLatheProfile([
      [0, streamBotY],
      [0.0042 * S, streamBotY],
      [0.0022 * S, streamMidY],
      [0.0030 * S, streamTopY],
      [0, streamTopY]
    ], 10);
    const streamMesh = markNamedPart(makeMesh('sand_stream', streamGeo, matGlowCore, false));
    cageHost.add(streamMesh);
    streamGeo.dispose();
  }

  // --- Blown Double-Bulb Glass Vessel (Watertight Lathe, FrontSide depthWrite:false) ---
  const glassPts = [[0, -L.glassHalfH]];
  const gSteps = 26;
  for (let i = 0; i <= gSteps; i++) {
    const u = -1 + (i / gSteps) * 2;
    glassPts.push([evalGlassRadius(u), u * L.glassHalfH]);
  }
  glassPts.push([0, L.glassHalfH]);
  const glassGeo = makeLatheProfile(glassPts, lodSeg(24, 14));
  const glassMesh = markNamedPart(makeMesh('glass_vessel', glassGeo, matGlass, false));
  cageHost.add(glassMesh);
  glassGeo.dispose();

  // --- Standard Sockets & Analytical Collider ---
  addSocket('top_stack', cageHost, [0, L.capOuterY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_origin', cageHost, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_hourglass_body',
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