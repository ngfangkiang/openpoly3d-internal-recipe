// Asset: royal_wax_seal_stamp | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi collectible
export const meta = {
  id: 'royal_wax_seal_stamp',
  name: 'Royal Wax Seal Stamp',
  pack: 'detective_mystery_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'mystery_clue', 'customizable_colorway'],
  sceneTags: ['wax_seal', 'stamp', 'parchment', 'letter', 'detective', 'mystery', 'royal', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for equipping or displaying the royal wax seal stamp'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'emerald_guild', 'obsidian_arcane']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasWaxKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCrownFinial: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Decree Stamp',
      values: { colorway: 'royal_crimson', accentColor: '', handleHeight: 0.34, hasWaxKit: true, hasCrownFinial: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Field Stamp',
      values: { colorway: 'emerald_guild', accentColor: '', handleHeight: 0.26, hasWaxKit: false, hasCrownFinial: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Chancellor Set',
      values: { colorway: 'royal_crimson', accentColor: '', handleHeight: 0.44, hasWaxKit: true, hasCrownFinial: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Seal Ritual',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', handleHeight: 0.36, hasWaxKit: true, hasCrownFinial: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Ivory Signet',
      values: { colorway: 'emerald_guild', accentColor: '#FF9E2C', handleHeight: 0.38, hasWaxKit: false, hasCrownFinial: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_magnifying_glass',
    'quill_inkwell_set',
    'sealed_evidence_dossier',
    'brass_skeleton_key'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'emerald_guild', 'obsidian_arcane'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleHeight = clamp(options.handleHeight, 0.26, 0.44, 0.34);
  const hasWaxKit = options.hasWaxKit !== undefined ? Boolean(options.hasWaxKit) : true;
  const hasCrownFinial = options.hasCrownFinial !== undefined ? Boolean(options.hasCrownFinial) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleHeight, hasWaxKit, hasCrownFinial, nightMode, scale: scaleVal
  });

  const rarityMap = { royal_crimson: 'epic', emerald_guild: 'rare', obsidian_arcane: 'legendary' };
  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: rarityMap[colorway] || 'epic'
  });

  const PALETTES = {
    royal_crimson:   { wood: '#7C3E26', brass: '#D8A648', darkMetal: '#4A3828', wax: '#B82538', parchment: '#F3E5C8', ribbon: '#8C1D2C', gem: '#FF3B6B' },
    emerald_guild:   { wood: '#5A4632', brass: '#CFA452', darkMetal: '#3A4248', wax: '#277A52', parchment: '#EFE3C6', ribbon: '#1F5C40', gem: '#3FB950' },
    obsidian_arcane: { wood: '#2F333D', brass: '#B6C2D0', darkMetal: '#262B36', wax: '#5C2E8A', parchment: '#E6DEC8', ribbon: '#3F2366', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const envW = 0.44 * S;
  const envH = 0.022 * S;
  const envD = 0.34 * S;
  const stampX = hasWaxKit ? -0.085 * S : 0;
  const stampZ = hasWaxKit ? -0.035 * S : 0;
  const stampBaseY = hasWaxKit ? envH - 0.003 * S : 0;
  const rDie = 0.082 * S;
  const dieH = 0.044 * S;
  const rCollar = 0.064 * S;
  const ferruleH = 0.042 * S;
  const rFerrule = 0.036 * S;
  const handleH = handleHeight * S;
  const rWaist = 0.026 * S;
  const rBulb = 0.062 * S;
  const rCrown = 0.040 * S;
  const rSeal = 0.064 * S;
  const rSealDish = 0.046 * S;
  const rStick = 0.017 * S;
  const stickLen = 0.155 * S;
  const handleBaseY = stampBaseY + dieH + ferruleH - 0.010 * S;
  const handleTopY = handleBaseY + handleH;

  const L = strictLayout({
    S, envW, envH, envD, stampX, stampZ, stampBaseY,
    rDie, dieH, rCollar, ferruleH, rFerrule, handleH,
    rWaist, rBulb, rCrown, rSeal, rSealDish, rStick, stickLen,
    handleBaseY, handleTopY
  });

  const matWood = makeMat('mat_stamp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_stamp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
  });
  const matDarkMetal = makeMat('mat_stamp_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matWax = makeMat('mat_seal_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.20, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.18
  });
  const matParchment = makeMat('mat_parchment', 'cloth_accent', {
    color: pal.parchment, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matRibbon = makeMat('mat_silk_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.66, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_stamp_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matWaxCrest = makeCanvasDecal('mat_wax_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.wax;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F6D98B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.24);
    ctx2d.lineTo(cx + w * 0.11, cy - w * 0.04);
    ctx2d.lineTo(cx + w * 0.20, cy - w * 0.14);
    ctx2d.lineTo(cx + w * 0.15, cy + w * 0.14);
    ctx2d.lineTo(cx - w * 0.15, cy + w * 0.14);
    ctx2d.lineTo(cx - w * 0.20, cy - w * 0.14);
    ctx2d.lineTo(cx - w * 0.11, cy - w * 0.04);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillRect(cx - w * 0.16, cy + w * 0.17, w * 0.32, w * 0.05);
  }, {
    size: 256, clipCircle: true, roughness: 0.24, metalness: 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.04,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.78,
    nightUseAccent: true
  });

  const matLetterScript = makeCanvasDecal('mat_letter_script_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B3624';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3B281A';
    ctx2d.font = 'italic bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ROYAL DECREE', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#6A4E36';
    ctx2d.fillRect(w * 0.18, h * 0.60, w * 0.64, 4);
    ctx2d.fillRect(w * 0.26, h * 0.74, w * 0.48, 3);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.0, alphaTest: 0.15 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_stamp_wood) matByName.mat_stamp_wood.color.set(p.wood);
    if (matByName.mat_stamp_brass) matByName.mat_stamp_brass.color.set(p.brass);
    if (matByName.mat_stamp_dark_metal) matByName.mat_stamp_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_seal_wax) matByName.mat_seal_wax.color.set(p.wax);
    if (matByName.mat_parchment) matByName.mat_parchment.color.set(p.parchment);
    if (matByName.mat_silk_ribbon) matByName.mat_silk_ribbon.color.set(p.ribbon);
    if (matByName.mat_stamp_gem) {
      matByName.mat_stamp_gem.color.set(gHex);
      setDayEmissive(matByName.mat_stamp_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_stamp_gem, gHex, 1.35);
    }
    if (matByName.mat_wax_crest_decal) {
      setDayEmissive(matByName.mat_wax_crest_decal, gHex, 0.04);
      setNightEmissive(matByName.mat_wax_crest_decal, gHex, 0.78);
    }
  });

  // --- Primary Hero: Heavy Turned Brass Die & Ferrule ---
  const dieGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDie * 0.96, 0],
    [L.rDie, 0.008 * S],
    [L.rDie, L.dieH * 0.42],
    [L.rDie * 0.88, L.dieH * 0.58],
    [L.rDie * 0.92, L.dieH * 0.76],
    [L.rCollar, L.dieH],
    [0, L.dieH]
  ], 22));
  const dieMesh = markNamedPart(makeMesh('stamp_brass_die', dieGeo, matBrass));
  dieMesh.position.set(L.stampX, L.stampBaseY, L.stampZ);
  animGroup.add(dieMesh);
  dieGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.dieH - 0.004 * S],
    [L.rCollar * 1.06, L.dieH - 0.004 * S],
    [L.rCollar * 1.08, L.dieH + 0.012 * S],
    [L.rFerrule * 1.18, L.dieH + 0.022 * S],
    [0, L.dieH + 0.022 * S]
  ], 20));
  const collarMesh = markNamedPart(makeMesh('stamp_collar_ring', collarGeo, matDarkMetal));
  collarMesh.position.set(L.stampX, L.stampBaseY, L.stampZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.dieH + 0.012 * S],
    [L.rFerrule * 1.12, L.dieH + 0.012 * S],
    [L.rFerrule * 0.94, L.dieH + L.ferruleH * 0.55],
    [L.rFerrule * 1.16, L.dieH + L.ferruleH],
    [0, L.dieH + L.ferruleH]
  ], 18));
  const ferruleMesh = markNamedPart(makeMesh('stamp_ferrule', ferruleGeo, matBrass));
  ferruleMesh.position.set(L.stampX, L.stampBaseY, L.stampZ);
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const beadGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) * 0.25;
    const bead = makeMesh(`stamp_collar_bead_${i + 1}`, beadGeo, matBrass);
    bead.position.set(
      L.stampX + Math.cos(ang) * (L.rCollar * 1.04),
      L.stampBaseY + L.dieH + 0.005 * S,
      L.stampZ + Math.sin(ang) * (L.rCollar * 1.04)
    );
    animGroup.add(bead);
  }
  beadGeo.dispose();

  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0.016 * S], [0.018 * S, 0.016 * S], [0.014 * S, -0.014 * S], [0, -0.024 * S], [-0.014 * S, -0.014 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const esc = makeMesh(`stamp_escutcheon_${tag}`, escGeo, matBrass);
    esc.position.set(L.stampX, L.stampBaseY + L.dieH * 0.52, L.stampZ + sz * (L.rDie * 0.95));
    if (sz < 0) esc.rotation.y = Math.PI;
    animGroup.add(esc);
  }
  escGeo.dispose();

  // --- Turned Baroque Wood Handle ---
  const evalHandleR = (t) => {
    if (t < 0.24) return L.rFerrule * 0.88 - (L.rFerrule * 0.88 - L.rWaist) * (t / 0.24);
    if (t < 0.68) {
      const u = (t - 0.24) / 0.44;
      return L.rWaist + (L.rBulb - L.rWaist) * Math.sin(u * Math.PI * 0.78);
    }
    const v = (t - 0.68) / 0.32;
    return L.rBulb * 0.88 - (L.rBulb * 0.88 - L.rCrown * 0.82) * Math.sin(v * Math.PI * 0.5);
  };

  const handlePairs = [[0, 0]];
  const hSteps = 14;
  for (let i = 0; i <= hSteps; i++) {
    const t = i / hSteps;
    handlePairs.push([evalHandleR(t), t * L.handleH]);
  }
  handlePairs.push([0, L.handleH]);
  const handleGeo = makeLatheProfile(handlePairs, 22);
  const handleMesh = markNamedPart(makeMesh('stamp_wood_handle', handleGeo, matWood));
  handleMesh.position.set(L.stampX, L.handleBaseY, L.stampZ);
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const waistRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.handleH * 0.21],
    [L.rWaist + 0.008 * S, L.handleH * 0.21],
    [L.rWaist + 0.011 * S, L.handleH * 0.245],
    [L.rWaist + 0.008 * S, L.handleH * 0.28],
    [0, L.handleH * 0.28]
  ], 18));
  const waistRing = makeMesh('stamp_waist_ring', waistRingGeo, matBrass);
  waistRing.position.set(L.stampX, L.handleBaseY, L.stampZ);
  animGroup.add(waistRing);
  waistRingGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const c = Math.cos(ang);
    const sn = Math.sin(ang);
    const ribPts = [];
    for (let k = 0; k <= 6; k++) {
      const t = 0.30 + (k / 6) * 0.52;
      const r = evalHandleR(t) + 0.0025 * S;
      ribPts.push([L.stampX + c * r, L.handleBaseY + t * L.handleH, L.stampZ + sn * r]);
    }
    const inlayGeo = makeTaperedTube(ribPts, [0.003 * S, 0.005 * S, 0.003 * S], 10, 6, { profile: 'strap' });
    animGroup.add(makeMesh(`stamp_grip_inlay_${i + 1}`, inlayGeo, matBrass));
    inlayGeo.dispose();
  }

  // --- Crown Finial & Core Pivot (or Smooth Cap when disabled) ---
  if (hasCrownFinial) {
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.006 * S],
      [L.rCrown * 0.94, -0.006 * S],
      [L.rCrown * 1.16, 0.012 * S],
      [L.rCrown * 0.92, 0.026 * S],
      [L.rCrown * 1.04, 0.036 * S],
      [0, 0.032 * S]
    ], 18));
    const bezelMesh = markNamedPart(makeMesh('stamp_crown_bezel', bezelGeo, matBrass));
    bezelMesh.position.set(L.stampX, L.handleTopY, L.stampZ);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.8));
    for (let i = 0; i < 4; i++) {
      const ang = (i * 0.5) * Math.PI;
      const prong = makeMesh(`stamp_crown_prong_${i + 1}`, prongGeo, matBrass);
      prong.position.set(
        L.stampX + Math.cos(ang) * (L.rCrown * 0.78),
        L.handleTopY + 0.044 * S,
        L.stampZ + Math.sin(ang) * (L.rCrown * 0.78)
      );
      prong.rotation.set(Math.sin(ang) * 0.24, 0, -Math.cos(ang) * 0.24);
      animGroup.add(prong);
    }
    prongGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.stampX, L.handleTopY + 0.056 * S, L.stampZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const gemMesh = markNamedPart(makeMesh('stamp_crown_gem', gemGeo, matGem, false));
    gemMesh.scale.set(0.92, 1.18, 0.92);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // Side Silk Tassel anchored to ferrule collar
    const tasselLoop = makeMesh('stamp_tassel_loop', new THREE.TorusGeometry(0.015 * S, 0.004 * S, 8, 12), matBrass);
    tasselLoop.position.set(L.stampX - L.rFerrule * 1.15, L.stampBaseY + L.dieH + L.ferruleH * 0.65, L.stampZ);
    animGroup.add(tasselLoop);

    const cordPts = [
      [L.stampX - L.rFerrule * 1.24, L.stampBaseY + L.dieH + L.ferruleH * 0.60, L.stampZ],
      [L.stampX - L.rDie - 0.016 * S, L.stampBaseY + L.dieH * 1.05, L.stampZ + 0.008 * S],
      [L.stampX - L.rDie - 0.022 * S, L.stampBaseY + L.dieH * 0.55, L.stampZ + 0.016 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.005 * S, 8, 6);
    animGroup.add(makeMesh('stamp_tassel_cord', cordGeo, matRibbon));
    cordGeo.dispose();

    const tasselBellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.010 * S, 0.018 * S], [0, 0.022 * S]
    ], 10));
    const tasselBell = makeMesh('stamp_tassel_bell', tasselBellGeo, matBrass);
    tasselBell.position.set(L.stampX - L.rDie - 0.022 * S, L.stampBaseY + L.dieH * 0.38, L.stampZ + 0.016 * S);
    animGroup.add(tasselBell);
    tasselBellGeo.dispose();

    const tasselSkirtGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0.002 * S], [0.014 * S, 0.032 * S], [0, 0.036 * S]
    ], 12);
    const tasselSkirt = makeMesh('stamp_tassel_skirt', tasselSkirtGeo, matRibbon);
    tasselSkirt.position.set(L.stampX - L.rDie - 0.022 * S, L.stampBaseY + 0.008 * S, L.stampZ + 0.016 * S);
    animGroup.add(tasselSkirt);
    tasselSkirtGeo.dispose();
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.005 * S], [L.rCrown * 0.90, -0.005 * S], [L.rCrown * 0.72, 0.016 * S], [0, 0.024 * S]
    ], 16));
    const capMesh = markNamedPart(makeMesh('stamp_top_cap', capGeo, matBrass));
    capMesh.position.set(L.stampX, L.handleTopY, L.stampZ);
    animGroup.add(capMesh);
    capGeo.dispose();
  }

  // --- Interactive Wax Sealing Kit (Parchment Envelope, Fresh Wax Seal, Sealing Wax Stick) ---
  if (hasWaxKit) {
    const envGeo = makeRoundedBox(L.envW, L.envH, L.envD, 0.006 * S, 2, 2.3);
    const envMesh = markNamedPart(makeMesh('parchment_envelope', envGeo, matParchment));
    envMesh.position.set(0, L.envH * 0.5, 0);
    animGroup.add(envMesh);
    envGeo.dispose();

    const flapPts = [
      [-L.envW * 0.46, -L.envD * 0.46],
      [L.envW * 0.46, -L.envD * 0.46],
      [0.035 * S, 0.072 * S]
    ];
    const flapGeo = makeBeveledExtrude(flapPts, 0.007 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 });
    const flapMesh = makeMesh('parchment_flap', flapGeo, matParchment);
    flapMesh.position.set(0, L.envH + 0.003 * S, 0);
    animGroup.add(flapMesh);
    flapGeo.dispose();

    mountSurfaceDecal('letter_calligraphy_decal', envMesh, matLetterScript, [0.13 * S, 0.06 * S], {
      face: '+y',
      offsetUV: [-0.12 * S, -0.11 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const wrapPts = [
      [-L.envW * 0.34, L.envH + 0.004 * S, -L.envD * 0.505],
      [-L.envW * 0.34, L.envH + 0.004 * S, L.envD * 0.505],
      [-L.envW * 0.34, 0.004 * S, L.envD * 0.505],
      [-L.envW * 0.34, 0.004 * S, -L.envD * 0.505]
    ];
    const ribbonGeo = makeTaperedTube(wrapPts, 0.009 * S, 16, 6, { profile: 'strap', closed: true });
    animGroup.add(makeMesh('envelope_silk_ribbon', ribbonGeo, matRibbon));
    ribbonGeo.dispose();

    // Freshly Stamped Wax Seal Medallion (cleared from stamp by >= 0.018 * S)
    const sealX = 0.035 * S;
    const sealZ = 0.078 * S;
    const puddleGeo = makeSmoothBlob(L.rSeal, {
      wSeg: 14, hSeg: 8, amp: 0.14, freq: 5.0, scaleX: 1.06, scaleY: 0.22, scaleZ: 0.96, seed: 19
    });
    const puddleMesh = markNamedPart(makeMesh('wax_seal_puddle', puddleGeo, matWax));
    puddleMesh.position.set(sealX, L.envH + 0.007 * S, sealZ);
    animGroup.add(puddleMesh);
    puddleGeo.dispose();

    const sealRimGeo = makeLatheProfile([
      [0, 0],
      [L.rSeal * 0.86, 0],
      [L.rSeal * 0.88, 0.015 * S],
      [L.rSealDish, 0.018 * S],
      [L.rSealDish * 0.96, 0.011 * S],
      [0, 0.011 * S]
    ], 22);
    const sealRimMesh = makeMesh('wax_seal_rim', sealRimGeo, matWax);
    sealRimMesh.position.set(sealX, L.envH + 0.004 * S, sealZ);
    animGroup.add(sealRimMesh);
    sealRimGeo.dispose();

    const sealDishGeo = makeLatheProfile([
      [0, 0], [L.rSealDish * 0.95, 0], [L.rSealDish * 0.95, 0.012 * S], [0, 0.012 * S]
    ], 20);
    const sealDishMesh = markNamedPart(makeMesh('wax_seal_dish', sealDishGeo, matWax));
    sealDishMesh.position.set(sealX, L.envH + 0.005 * S, sealZ);
    animGroup.add(sealDishMesh);
    sealDishGeo.dispose();

    mountSurfaceDecal('wax_seal_crest_decal', sealDishMesh, matWaxCrest, [L.rSealDish * 1.66, L.rSealDish * 1.66], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Hexagonal Sealing Wax Stick + Gold Foil Band + Melted Tip
    const hexPts = [];
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      hexPts.push([Math.cos(a) * L.rStick, Math.sin(a) * L.rStick]);
    }
    const stickGeo = makeBeveledExtrude(hexPts, L.stickLen, 0.003 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 });
    const stickMesh = markNamedPart(makeMesh('sealing_wax_stick', stickGeo, matWax));
    const stickYaw = 0.22 + (rand() - 0.5) * 0.06;
    const stickX = 0.135 * S;
    const stickZ = -0.065 * S;
    stickMesh.position.set(stickX, L.envH + L.rStick - 0.002 * S, stickZ);
    stickMesh.rotation.y = stickYaw;
    animGroup.add(stickMesh);
    stickGeo.dispose();

    const foilPts = hexPts.map(([hx, hy]) => [hx * 1.14, hy * 1.14]);
    const foilGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(foilPts, 0.044 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }));
    const foilMesh = makeMesh('wax_stick_foil_band', foilGeo, matBrass);
    foilMesh.position.set(stickX, L.envH + L.rStick - 0.002 * S, stickZ);
    foilMesh.rotation.y = stickYaw;
    animGroup.add(foilMesh);
    foilGeo.dispose();

    const dripGeo = makeSmoothBlob(L.rStick * 1.12, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 4.0, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.25, seed: 31 });
    const dripMesh = makeMesh('wax_stick_melted_tip', dripGeo, matWax);
    dripMesh.position.set(
      stickX + Math.sin(stickYaw) * (L.stickLen * 0.50),
      L.envH + L.rStick * 0.85,
      stickZ + Math.cos(stickYaw) * (L.stickLen * 0.50)
    );
    animGroup.add(dripMesh);
    dripGeo.dispose();

    const dropGeo = makeSmoothBlob(0.013 * S, { wSeg: 10, hSeg: 6, amp: 0.14, freq: 4.0, scaleX: 1.1, scaleY: 0.36, scaleZ: 0.95, seed: 43 });
    for (const [di, dx, dz, ds] of [[1, 0.125, 0.055, 1.0], [2, 0.145, 0.092, 0.74]]) {
      const drop = makeMesh(`wax_droplet_${di}`, dropGeo, matWax);
      drop.position.set(dx * S, L.envH + 0.004 * S, dz * S);
      drop.scale.setScalar(ds);
      animGroup.add(drop);
    }
    dropGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [L.stampX, L.handleBaseY + L.handleH * 0.45, L.stampZ], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_wax_seal_stamp',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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