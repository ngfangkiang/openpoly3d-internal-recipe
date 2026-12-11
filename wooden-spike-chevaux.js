// Asset: wooden_spike_chevaux | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'wooden_spike_chevaux',
  name: 'Wooden Spike Chevaux',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_cover', 'tactical_obstacle', 'customizable_colorway'],
  sceneTags: ['barricade', 'chevaux', 'spikes', 'wood', 'fortification', 'medieval', 'obstacle', 'debris'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ground impact point facing oncoming threats along +Z',
    top_stack: 'Center spine of the main timber beam for small props or status markers',
    snap_left: 'Left beam end for chaining adjacent barricades along -X',
    snap_right: 'Right beam end for chaining adjacent barricades along +X'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'siege_oak',
      options: ['siege_oak', 'charred_fortress', 'ironwood_watch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barricadeWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.15,
      max: 2.25,
      step: 0.1
    },
    stakePairs: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasWarningLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Siege Oak Chevaux',
      values: { colorway: 'siege_oak', accentColor: '', barricadeWidth: 1.65, stakePairs: 4, hasWarningLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Barrier',
      values: { colorway: 'charred_fortress', accentColor: '', barricadeWidth: 1.15, stakePairs: 3, hasWarningLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Fortress Barricade',
      values: { colorway: 'ironwood_watch', accentColor: '', barricadeWidth: 2.25, stakePairs: 5, hasWarningLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Barricade',
      values: { colorway: 'charred_fortress', accentColor: '#FF9E2C', barricadeWidth: 1.75, stakePairs: 4, hasWarningLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unlit Roadblock',
      values: { colorway: 'ironwood_watch', accentColor: '#00E5FF', barricadeWidth: 2.05, stakePairs: 5, hasWarningLantern: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'sandbag_fortification_wall',
    'wooden_palisade_section',
    'iron_caltrop_cluster',
    'siege_supply_barrel_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['siege_oak', 'charred_fortress', 'ironwood_watch'], 'siege_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barricadeWidth = clamp(options.barricadeWidth, 1.15, 2.25, 1.65);
  const stakePairs = clampInt(options.stakePairs, 3, 5, 4);
  const hasWarningLantern = options.hasWarningLantern !== undefined ? Boolean(options.hasWarningLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barricadeWidth, stakePairs, hasWarningLantern, nightMode, scale: scaleVal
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
    siege_oak: {
      wood: '#946238',
      woodDark: '#684223',
      iron: '#3C434D',
      steel: '#8A95A3',
      brass: '#C99846',
      rope: '#B89B6A',
      glow: '#FF9E2C'
    },
    charred_fortress: {
      wood: '#5A4435',
      woodDark: '#3E2E24',
      iron: '#2E333B',
      steel: '#76808E',
      brass: '#B8843B',
      rope: '#8E7858',
      glow: '#FF7B29'
    },
    ironwood_watch: {
      wood: '#7A5B42',
      woodDark: '#4F3928',
      iron: '#363F4B',
      steel: '#A4B0BE',
      brass: '#D4A24C',
      rope: '#C4AD82',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.siege_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const beamW = barricadeWidth * S;
  const beamH = 0.19 * S;
  const beamD = 0.19 * S;
  const rStake = 0.043 * S;
  const stakePairOffsetX = rStake * 1.08;
  const legBelow = 0.62 * S;
  const legAbove = 0.86 * S;
  const stakeTiltRad = 0.72;
  const beamY = legBelow * Math.cos(stakeTiltRad) + rStake * 0.88 * Math.sin(stakeTiltRad);
  const footSpreadZ = legBelow * Math.sin(stakeTiltRad);
  const usableSpanX = beamW - 0.34 * S;
  const stakeStep = stakePairs > 1 ? usableSpanX / (stakePairs - 1) : 0;
  const railLocY = -0.58 * legBelow;
  const railY = beamY + railLocY * Math.cos(stakeTiltRad);
  const railZ = railLocY * Math.sin(stakeTiltRad) - rStake * 0.72;
  const plaqueX = stakePairs % 2 === 0 ? 0 : -stakeStep * 0.5;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const L = strictLayout({
    S, beamW, beamH, beamD, rStake, stakePairOffsetX,
    legBelow, legAbove, stakeTiltRad, beamY, footSpreadZ,
    usableSpanX, stakeStep, railLocY, railY, railZ, plaqueX,
    stakePairs, smoothness
  });

  const matWoodMain = makeMat('mat_chevaux_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_chevaux_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.80,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_chevaux_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.55,
    hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_chevaux_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.25,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_chevaux_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_chevaux_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matLanternGlass = makeMat('mat_chevaux_glass', 'glass_clear', {
    color: '#D8EEF8',
    roughness: 0.12,
    metalness: 0.08,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_chevaux_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.siege_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_chevaux_wood) matByName.mat_chevaux_wood.color.set(p.wood);
    if (matByName.mat_chevaux_wood_dark) matByName.mat_chevaux_wood_dark.color.set(p.woodDark);
    if (matByName.mat_chevaux_iron) matByName.mat_chevaux_iron.color.set(p.iron);
    if (matByName.mat_chevaux_steel) matByName.mat_chevaux_steel.color.set(p.steel);
    if (matByName.mat_chevaux_brass) matByName.mat_chevaux_brass.color.set(p.brass);
    if (matByName.mat_chevaux_rope) matByName.mat_chevaux_rope.color.set(p.rope);
    if (matByName.mat_chevaux_glow) {
      matByName.mat_chevaux_glow.color.set(gHex);
      setDayEmissive(matByName.mat_chevaux_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_chevaux_glow, gHex, 1.65);
    }
  });

  const beamGeo = makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.026 * S, {
    segments: 2,
    smoothness: L.smoothness
  });
  const beamMesh = markNamedPart(makeMesh('beam_main', beamGeo, matWoodMain));
  beamMesh.position.set(0, L.beamY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.beamH + 0.022 * S, L.beamD + 0.022 * S, 0.012 * S, {
    segments: 1,
    smoothness: 2.6
  }));
  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.044 * S, 0.008 * S, {
    segments: 1,
    smoothness: 2.8
  }));
  const ringGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 14);
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const capX = sx * (L.beamW * 0.5 - 0.018 * S);
    const cap = markNamedPart(makeMesh(`beam_end_cap_${sideTag}`, endCapGeo, matIron));
    cap.position.set(capX, L.beamY, 0);
    animGroup.add(cap);

    const staple = makeMesh(`beam_ring_staple_${sideTag}`, stapleGeo, matIron);
    staple.position.set(sx * (L.beamW * 0.5 + 0.008 * S), L.beamY, 0);
    animGroup.add(staple);

    const dragRing = markNamedPart(makeMesh(`beam_drag_ring_${sideTag}`, ringGeo, matBrass));
    dragRing.position.set(sx * (L.beamW * 0.5 + 0.054 * S), L.beamY - 0.016 * S, 0);
    dragRing.rotation.set(0, Math.PI * 0.5, sx * 0.24);
    animGroup.add(dragRing);

    for (const sz of [-1, 1]) {
      const capRivet = makeMesh(`beam_cap_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      capRivet.position.set(capX, L.beamY + 0.045 * S, sz * (L.beamD * 0.5 + 0.014 * S));
      animGroup.add(capRivet);
    }
  }
  endCapGeo.dispose();
  stapleGeo.dispose();
  ringGeo.dispose();

  const stakeProfile = [
    [0, -L.legBelow],
    [L.rStake * 0.78, -L.legBelow],
    [L.rStake * 0.94, -L.legBelow + 0.065 * S],
    [L.rStake * 1.00, -0.10 * S],
    [L.rStake * 1.08, 0.0],
    [L.rStake * 1.00, 0.14 * S],
    [L.rStake * 0.86, L.legAbove - 0.28 * S],
    [L.rStake * 0.50, L.legAbove - 0.10 * S],
    [0, L.legAbove]
  ];
  const stakeGeo = makeLatheProfile(stakeProfile, 10, null, 38);

  const tipProfile = [
    [0, L.legAbove - 0.24 * S],
    [L.rStake * 0.96, L.legAbove - 0.24 * S],
    [L.rStake * 0.92, L.legAbove - 0.17 * S],
    [L.rStake * 0.62, L.legAbove - 0.05 * S],
    [0, L.legAbove + 0.055 * S]
  ];
  const tipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(tipProfile, 6, null, 25)));

  const footShoeProfile = [
    [0, -L.legBelow - 0.008 * S],
    [L.rStake * 0.86, -L.legBelow - 0.008 * S],
    [L.rStake * 0.98, -L.legBelow + 0.065 * S],
    [L.rStake * 0.84, -L.legBelow + 0.082 * S],
    [0, -L.legBelow + 0.082 * S]
  ];
  const footShoeGeo = bakeConvexEdgeHighlight(makeLatheProfile(footShoeProfile, 8, null, 30));

  const lashHalfY = L.beamH * 0.5 + 0.022 * S;
  const lashHalfZ = L.beamD * 0.5 + 0.022 * S;
  const lashPts = [
    [0, lashHalfY, -lashHalfZ * 0.72],
    [0, lashHalfY, lashHalfZ * 0.72],
    [0, lashHalfY * 0.72, lashHalfZ],
    [0, -lashHalfY * 0.72, lashHalfZ],
    [0, -lashHalfY, lashHalfZ * 0.72],
    [0, -lashHalfY, -lashHalfZ * 0.72],
    [0, -lashHalfY * 0.72, -lashHalfZ],
    [0, lashHalfY * 0.72, -lashHalfZ]
  ];
  const lashGeo = makeTaperedTube(lashPts, 0.017 * S, 16, 6, { closed: true, profile: 'round' });

  const stakeCentersX = [];
  for (let i = 0; i < L.stakePairs; i++) {
    const cx = L.stakePairs > 1 ? -L.usableSpanX * 0.5 + i * L.stakeStep : 0;
    stakeCentersX.push(cx);

    const microYawFwd = (rand() - 0.5) * 0.06;
    const microYawRear = (rand() - 0.5) * 0.06;

    const fwdX = cx - L.stakePairOffsetX;
    const fwdStake = markNamedPart(makeMesh(`stake_fwd_${i + 1}`, stakeGeo, i % 2 === 0 ? matWoodDark : matWoodMain));
    fwdStake.position.set(fwdX, L.beamY, 0);
    fwdStake.rotation.set(L.stakeTiltRad, microYawFwd, 0);
    animGroup.add(fwdStake);

    const fwdTip = makeMesh(`stake_tip_fwd_${i + 1}`, tipGeo, matSteel);
    fwdTip.position.set(fwdX, L.beamY, 0);
    fwdTip.rotation.set(L.stakeTiltRad, microYawFwd, 0);
    animGroup.add(fwdTip);

    const fwdShoe = makeMesh(`stake_shoe_fwd_${i + 1}`, footShoeGeo, matIron);
    fwdShoe.position.set(fwdX, L.beamY, 0);
    fwdShoe.rotation.set(L.stakeTiltRad, microYawFwd, 0);
    animGroup.add(fwdShoe);

    const rearX = cx + L.stakePairOffsetX;
    const rearStake = markNamedPart(makeMesh(`stake_rear_${i + 1}`, stakeGeo, i % 2 === 0 ? matWoodMain : matWoodDark));
    rearStake.position.set(rearX, L.beamY, 0);
    rearStake.rotation.set(-L.stakeTiltRad, microYawRear, 0);
    animGroup.add(rearStake);

    const rearTip = makeMesh(`stake_tip_rear_${i + 1}`, tipGeo, matSteel);
    rearTip.position.set(rearX, L.beamY, 0);
    rearTip.rotation.set(-L.stakeTiltRad, microYawRear, 0);
    animGroup.add(rearTip);

    const rearShoe = makeMesh(`stake_shoe_rear_${i + 1}`, footShoeGeo, matIron);
    rearShoe.position.set(rearX, L.beamY, 0);
    rearShoe.rotation.set(-L.stakeTiltRad, microYawRear, 0);
    animGroup.add(rearShoe);

    const lashA = makeMesh(`rope_lash_${i + 1}_a`, lashGeo, matRope);
    lashA.position.set(cx, L.beamY, 0);
    lashA.rotation.set(0, 0, 0.14);
    animGroup.add(lashA);

    const lashB = makeMesh(`rope_lash_${i + 1}_b`, lashGeo, matRope);
    lashB.position.set(cx, L.beamY, 0);
    lashB.rotation.set(0, 0, -0.14);
    animGroup.add(lashB);
  }
  stakeGeo.dispose();
  tipGeo.dispose();
  footShoeGeo.dispose();
  lashGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.beamH + 0.018 * S, L.beamD + 0.018 * S, 0.008 * S, {
    segments: 1,
    smoothness: 2.8
  }));
  for (let i = 0; i < stakeCentersX.length - 1; i++) {
    const midX = (stakeCentersX[i] + stakeCentersX[i + 1]) * 0.5;
    if (Math.abs(midX - L.plaqueX) < 0.08 * S) continue;
    const band = makeMesh(`beam_band_${i + 1}`, bandGeo, matIron);
    band.position.set(midX, L.beamY, 0);
    animGroup.add(band);

    const topRiv = makeMesh(`beam_band_rivet_top_${i + 1}`, rivetGeo, matBrass);
    topRiv.position.set(midX, L.beamY + L.beamH * 0.5 + 0.012 * S, 0);
    animGroup.add(topRiv);

    const fwdRiv = makeMesh(`beam_band_rivet_fwd_${i + 1}`, rivetGeo, matBrass);
    fwdRiv.position.set(midX, L.beamY, L.beamD * 0.5 + 0.012 * S);
    animGroup.add(fwdRiv);
  }
  bandGeo.dispose();

  const railSpanW = L.usableSpanX + 0.12 * S;
  const railGeo = makeRoundedBox(railSpanW, 0.056 * S, 0.046 * S, 0.010 * S, {
    segments: 1,
    smoothness: L.smoothness
  });
  const rearRail = markNamedPart(makeMesh('rear_stabilizer_rail', railGeo, matWoodDark));
  rearRail.position.set(0, L.railY, L.railZ);
  animGroup.add(rearRail);
  railGeo.dispose();

  const railClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.068 * S, 0.062 * S, 0.008 * S, {
    segments: 1,
    smoothness: 2.8
  }));
  for (let i = 0; i < stakeCentersX.length; i++) {
    const clampX = stakeCentersX[i] - L.stakePairOffsetX;
    const clampMesh = makeMesh(`rear_rail_clamp_${i + 1}`, railClampGeo, matIron);
    clampMesh.position.set(clampX, L.railY, L.railZ + 0.006 * S);
    animGroup.add(clampMesh);
  }
  railClampGeo.dispose();

  const plaqueGeo = makeRoundedBox(0.28 * S, 0.125 * S, 0.024 * S, 0.008 * S, {
    segments: 1,
    smoothness: 2.5
  });
  const frontPlaque = markNamedPart(makeMesh('front_hazard_plaque', plaqueGeo, matWoodDark));
  frontPlaque.position.set(L.plaqueX, L.beamY, L.beamD * 0.5 + 0.008 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  for (const sx of [-1, 1]) {
    const pRiv = makeMesh(`plaque_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    pRiv.position.set(L.plaqueX + sx * 0.118 * S, L.beamY, L.beamD * 0.5 + 0.022 * S);
    animGroup.add(pRiv);
  }

  const matHazardDecal = makeCanvasDecal('mat_chevaux_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2819';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#D4A24C';
    for (let x = -32; x < w + 32; x += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 12);
      ctx2d.lineTo(x + 18, 12);
      ctx2d.lineTo(x + 4, 30);
      ctx2d.lineTo(x - 14, 30);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HALT', w * 0.5, h * 0.64, w - 40);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('chevaux_hazard_decal', frontPlaque, matHazardDecal, [0.24 * S, 0.102 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasWarningLantern) {
    const mountX = L.beamW * 0.5 - 0.105 * S;
    const hookTopY = L.beamY + 0.42 * S;
    const hookTipX = mountX + 0.19 * S;
    const hookTipZ = 0.05 * S;

    const bracketCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.beamH + 0.024 * S, L.beamD + 0.024 * S, 0.010 * S, {
      segments: 1,
      smoothness: 2.7
    }));
    const bracketCollar = makeMesh('lantern_mount_collar', bracketCollarGeo, matIron);
    bracketCollar.position.set(mountX, L.beamY, 0);
    animGroup.add(bracketCollar);
    bracketCollarGeo.dispose();

    const crookPts = [
      [mountX, L.beamY + L.beamH * 0.35, 0],
      [mountX, L.beamY + 0.24 * S, 0.01 * S],
      [mountX + 0.05 * S, hookTopY + 0.04 * S, 0.03 * S],
      [hookTipX - 0.03 * S, hookTopY + 0.05 * S, hookTipZ],
      [hookTipX, hookTopY, hookTipZ]
    ];
    const crookGeo = makeTaperedTube(crookPts, [0.018 * S, 0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S], 18, 8, {
      profile: 'round'
    });
    const crookMesh = markNamedPart(makeMesh('lantern_iron_crook', crookGeo, matIron));
    animGroup.add(crookMesh);
    crookGeo.dispose();

    const lanternTopY = hookTopY - 0.065 * S;
    const lanternH = 0.16 * S;
    const rLantern = 0.064 * S;

    makeStrutBetween(
      'lantern_hang_chain',
      [hookTipX, hookTopY + 0.008 * S, hookTipZ],
      [hookTipX, lanternTopY - 0.008 * S, hookTipZ],
      0.008 * S,
      matBrass,
      { parent: animGroup, radialSeg: 6 }
    );

    const bailGeo = new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12);
    const bailMesh = makeMesh('lantern_bail_ring', bailGeo, matBrass);
    bailMesh.position.set(hookTipX, lanternTopY + 0.012 * S, hookTipZ);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    const capProfile = [
      [0, 0.048 * S],
      [rLantern * 0.42, 0.038 * S],
      [rLantern * 1.16, 0.006 * S],
      [rLantern * 1.12, -0.006 * S],
      [0, -0.006 * S]
    ];
    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(capProfile, 8, null, 28));
    const lanternCap = markNamedPart(makeMesh('lantern_cap', lanternCapGeo, matIron));
    lanternCap.position.set(hookTipX, lanternTopY, hookTipZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBotY = lanternTopY - lanternH;
    const baseProfile = [
      [0, 0.010 * S],
      [rLantern * 1.06, 0.010 * S],
      [rLantern * 0.92, -0.022 * S],
      [rLantern * 0.46, -0.036 * S],
      [0, -0.036 * S]
    ];
    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile(baseProfile, 8, null, 28));
    const lanternBase = makeMesh('lantern_base', lanternBaseGeo, matIron);
    lanternBase.position.set(hookTipX, lanternBotY, hookTipZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const glassProfile = [
      [0, lanternBotY + 0.006 * S],
      [rLantern * 0.78, lanternBotY + 0.006 * S],
      [rLantern * 0.86, lanternBotY + lanternH * 0.5],
      [rLantern * 0.80, lanternTopY - 0.004 * S],
      [0, lanternTopY - 0.004 * S]
    ];
    const lanternGlassGeo = makeLatheProfile(glassProfile, 10, null, 45);
    const lanternGlass = makeMesh('lantern_glass', lanternGlassGeo, matLanternGlass, false);
    lanternGlass.position.set(hookTipX, 0, hookTipZ);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const coreGeo = makeSmoothBlob(rLantern * 0.42, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: 19
    });
    const lanternCore = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matLanternCore, false));
    lanternCore.position.set(hookTipX, lanternBotY + lanternH * 0.48, hookTipZ);
    animGroup.add(lanternCore);
    coreGeo.dispose();

    for (let c = 0; c < 4; c++) {
      const ang = (c * Math.PI) * 0.5 + Math.PI * 0.25;
      const barX = hookTipX + Math.cos(ang) * rLantern * 0.96;
      const barZ = hookTipZ + Math.sin(ang) * rLantern * 0.96;
      makeStrutBetween(
        `lantern_cage_bar_${c + 1}`,
        [barX, lanternBotY, barZ],
        [barX, lanternTopY, barZ],
        0.0065 * S,
        matIron,
        { parent: animGroup, radialSeg: 6 }
      );
    }
  }

  rivetGeo.dispose();

  addSocket('front_entry', animGroup, [0, 0, L.footSpreadZ + 0.08 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.beamY + L.beamH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('snap_left', animGroup, [-L.beamW * 0.5, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [L.beamW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_chevaux_barricade',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}