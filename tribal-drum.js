// Asset: tribal_drum | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'tribal_drum',
  name: 'Ceremonial Tribal Drum',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'musical_instrument', 'ritual_prop', 'customizable_colorway'],
  sceneTags: ['tribal', 'drum', 'djembe', 'campfire', 'music', 'ritual', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of stretched hide drumhead for rhythm VFX, offerings, or small props',
    slot_1: 'Side leather carry loop for hanging mallets, charms, or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'savanna_ochre',
      options: ['savanna_ochre', 'jungle_jade', 'obsidian_ritual']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.55,
      max: 1.05,
      step: 0.05
    },
    lacingPairs: {
      type: 'integer',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasStandAndMallets: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Savanna Ceremonial Djembe',
      values: { colorway: 'savanna_ochre', accentColor: '', drumHeight: 0.78, lacingPairs: 8, hasStandAndMallets: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Camp Hand Drum',
      values: { colorway: 'savanna_ochre', accentColor: '', drumHeight: 0.55, lacingPairs: 6, hasStandAndMallets: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Chieftain War Drum',
      values: { colorway: 'obsidian_ritual', accentColor: '', drumHeight: 1.05, lacingPairs: 12, hasStandAndMallets: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Shamanic Spirit Drum',
      values: { colorway: 'jungle_jade', accentColor: '#00E5FF', drumHeight: 0.85, lacingPairs: 10, hasStandAndMallets: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Unmounted Temple Drum',
      values: { colorway: 'obsidian_ritual', accentColor: '#FF9E2C', drumHeight: 0.95, lacingPairs: 8, hasStandAndMallets: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'campfire_stone_ring',
    'tribal_totem_post',
    'woven_camp_stool',
    'shaman_rattle_staff'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeRoundedBox,
    makeFaceted, makeFeatherGeo, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['savanna_ochre', 'jungle_jade', 'obsidian_ritual'], 'savanna_ochre');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.55, 1.05, 0.78);
  const lacingPairs = clampInt(options.lacingPairs, 6, 12, 8);
  const hasStandAndMallets = options.hasStandAndMallets !== undefined ? Boolean(options.hasStandAndMallets) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumHeight, lacingPairs, hasStandAndMallets, nightMode, scale: scaleVal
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
    savanna_ochre: {
      wood: '#8E5830', woodDark: '#5A361C', hide: '#E8CFA6',
      rope: '#C9A46A', leather: '#5C3820', brass: '#D4A24C',
      bone: '#EFE6D2', feather: '#C93B4B', rune: '#FF9E2C',
      paintPrimary: '#8C2D19', paintSecondary: '#2E2118'
    },
    jungle_jade: {
      wood: '#7A4E2D', woodDark: '#472C19', hide: '#E2CCA4',
      rope: '#B89B67', leather: '#4D331E', brass: '#C8A352',
      bone: '#E9E2CE', feather: '#2F8F63', rune: '#00E5FF',
      paintPrimary: '#1E6B52', paintSecondary: '#29221A'
    },
    obsidian_ritual: {
      wood: '#4B3A33', woodDark: '#2E2320', hide: '#D8BE94',
      rope: '#A98A5B', leather: '#3B281E', brass: '#E0AE48',
      bone: '#EAE0CC', feather: '#D95D39', rune: '#FF3B6B',
      paintPrimary: '#9E2A2B', paintSecondary: '#1E1A18'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.savanna_ochre;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const drumH = drumHeight * S;
  const rRim = (0.195 + (drumHeight - 0.78) * 0.10) * S;
  const rBelly = rRim * 1.12;
  const rWaist = rRim * 0.56;
  const rFoot = rRim * 0.80;
  const yFootRing = drumH * 0.08;
  const yWaist = drumH * 0.36;
  const yLowerRing = drumH * 0.52;
  const yBelly = drumH * 0.74;
  const yUpperRing = drumH * 0.935;
  const headCapY = drumH + 0.012 * S;
  const L = strictLayout({
    S, drumH, rRim, rBelly, rWaist, rFoot,
    yFootRing, yWaist, yLowerRing, yBelly, yUpperRing, headCapY,
    lacingPairs, hasStandAndMallets
  });

  const evalShellR = (y) => {
    const t = Math.max(0, Math.min(1, y / L.drumH));
    if (t <= 0.08) return L.rFoot * (1.0 - 0.04 * (t / 0.08));
    if (t <= 0.36) {
      const u = (t - 0.08) / 0.28;
      const s = u * u * (3 - 2 * u);
      return L.rFoot * 0.96 + (L.rWaist - L.rFoot * 0.96) * s;
    }
    if (t <= 0.74) {
      const u = (t - 0.36) / 0.38;
      const s = u * u * (3 - 2 * u);
      return L.rWaist + (L.rBelly - L.rWaist) * s;
    }
    const u = (t - 0.74) / 0.26;
    const s = u * u * (3 - 2 * u);
    return L.rBelly + (L.rRim - L.rBelly) * s;
  };

  const matWood = makeMat('mat_drum_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_drum_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matHide = makeMat('mat_drum_hide', 'organic_skin', {
    color: pal.hide, roughness: 0.62, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matRope = makeMat('mat_drum_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_drum_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.70, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBone = makeMat('mat_drum_bone', 'stone_mineral', {
    color: pal.bone, roughness: 0.46, metalness: 0.04,
    microTexture: true, microKind: 'horn_bone'
  });
  const matFeather = makeMat('mat_drum_feather', 'cloth_accent', {
    color: pal.feather, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matRune = makeMat('mat_drum_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.savanna_ochre;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_drum_wood) matByName.mat_drum_wood.color.set(p.wood);
    if (matByName.mat_drum_wood_dark) matByName.mat_drum_wood_dark.color.set(p.woodDark);
    if (matByName.mat_drum_hide) matByName.mat_drum_hide.color.set(p.hide);
    if (matByName.mat_drum_rope) matByName.mat_drum_rope.color.set(p.rope);
    if (matByName.mat_drum_leather) matByName.mat_drum_leather.color.set(p.leather);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_bone) matByName.mat_drum_bone.color.set(p.bone);
    if (matByName.mat_drum_feather) matByName.mat_drum_feather.color.set(p.feather);
    if (matByName.mat_drum_rune) {
      matByName.mat_drum_rune.color.set(gHex);
      setDayEmissive(matByName.mat_drum_rune, gHex, 0.16);
      setNightEmissive(matByName.mat_drum_rune, gHex, 1.45);
    }
  });

  const shellPairs = [[0, 0], [L.rFoot * 0.94, 0]];
  const shellSamples = 18;
  for (let i = 0; i <= shellSamples; i++) {
    const y = (i / shellSamples) * (L.drumH - 0.014 * S);
    shellPairs.push([evalShellR(y), y]);
  }
  shellPairs.push([L.rRim * 0.90, L.drumH - 0.012 * S], [0, L.drumH - 0.012 * S]);
  const shellGeo = makeLatheProfile(shellPairs, lodSeg(24, 16), null, 45);
  const shellMesh = markNamedPart(makeMesh('drum_shell_body', shellGeo, matWood));
  animGroup.add(shellMesh);
  shellGeo.dispose();

  const headPairs = [
    [0, L.drumH - 0.018 * S],
    [L.rRim + 0.012 * S, L.drumH - 0.056 * S],
    [L.rRim + 0.015 * S, L.drumH - 0.022 * S],
    [L.rRim + 0.008 * S, L.drumH + 0.002 * S],
    [L.rRim * 0.92, L.drumH + 0.010 * S],
    [L.rRim * 0.50, L.drumH + 0.012 * S],
    [0, L.drumH + 0.013 * S]
  ];
  const headGeo = makeLatheProfile(headPairs, lodSeg(24, 16), null, 50);
  const headMesh = markNamedPart(makeMesh('drum_hide_head', headGeo, matHide));
  animGroup.add(headMesh);
  headGeo.dispose();

  const matDrumheadDecal = makeCanvasDecal('mat_drumhead_motif', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.48;
    ctx2d.fillStyle = pal.hide;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.paintSecondary;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.paintPrimary;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();

    const spikes = 16;
    ctx2d.fillStyle = pal.paintPrimary;
    for (let i = 0; i < spikes; i++) {
      const a0 = (i / spikes) * Math.PI * 2;
      const a1 = ((i + 0.5) / spikes) * Math.PI * 2;
      const a2 = ((i + 1) / spikes) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * rMax * 0.56, cy + Math.sin(a0) * rMax * 0.56);
      ctx2d.lineTo(cx + Math.cos(a1) * rMax * 0.74, cy + Math.sin(a1) * rMax * 0.74);
      ctx2d.lineTo(cx + Math.cos(a2) * rMax * 0.56, cy + Math.sin(a2) * rMax * 0.56);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.strokeStyle = pal.paintSecondary;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.50, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.paintSecondary;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * rMax * 0.36, cy + Math.sin(a) * rMax * 0.36, 9, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.strokeStyle = pal.paintPrimary;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    for (let s = 0; s <= 90; s++) {
      const frac = s / 90;
      const ang = frac * Math.PI * 4.5;
      const rad = frac * rMax * 0.24;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (s === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.64, metalness: 0.02 });

  const flatHeadDiam = L.rRim * 1.76;
  mountSurfaceDecal('drum_head_motif_decal', headMesh, matDrumheadDecal, [flatHeadDiam, flatHeadDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const makeRingPts = (rad, y, count = 20) => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      pts.push([Math.cos(a) * rad, y, Math.sin(a) * rad]);
    }
    return pts;
  };

  const rUpperRing = evalShellR(L.yUpperRing) + 0.017 * S;
  const upperRingGeo = makeTaperedTube(makeRingPts(rUpperRing, L.yUpperRing, 24), 0.015 * S, lodSeg(24, 16), 8, { closed: true, profile: 'round' });
  const upperRing = markNamedPart(makeMesh('drum_upper_tension_ring', upperRingGeo, matLeather));
  animGroup.add(upperRing);
  upperRingGeo.dispose();

  const rLowerRing = evalShellR(L.yLowerRing) + 0.014 * S;
  const lowerRingGeo = makeTaperedTube(makeRingPts(rLowerRing, L.yLowerRing, 24), 0.014 * S, lodSeg(24, 16), 8, { closed: true, profile: 'round' });
  const lowerRing = markNamedPart(makeMesh('drum_lower_tension_ring', lowerRingGeo, matLeather));
  animGroup.add(lowerRing);
  lowerRingGeo.dispose();

  const rWaistBelt = evalShellR(L.yWaist) + 0.011 * S;
  const waistBeltGeo = makeTaperedTube(makeRingPts(rWaistBelt, L.yWaist, 20), 0.016 * S, lodSeg(20, 14), 8, { closed: true, profile: 'strap', aspect: 1.8 });
  const waistBelt = markNamedPart(makeMesh('drum_waist_belt', waistBeltGeo, matWoodDark));
  animGroup.add(waistBelt);
  waistBeltGeo.dispose();

  const rFootRing = evalShellR(L.yFootRing) + 0.010 * S;
  const footRingGeo = makeTaperedTube(makeRingPts(rFootRing, L.yFootRing, 20), 0.014 * S, lodSeg(20, 14), 8, { closed: true, profile: 'd_trim', aspect: 1.4 });
  const footRing = markNamedPart(makeMesh('drum_foot_collar', footRingGeo, matWoodDark));
  animGroup.add(footRing);
  footRingGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  const yMidBelly = L.yBelly;
  const rMidBelly = evalShellR(yMidBelly) + 0.016 * S;

  for (let i = 0; i < L.lacingPairs; i++) {
    const a0 = (i / L.lacingPairs) * Math.PI * 2;
    const aMid = ((i + 0.5) / L.lacingPairs) * Math.PI * 2;
    const aNext = ((i + 1) / L.lacingPairs) * Math.PI * 2;

    const pTopA = [Math.cos(a0) * rUpperRing, L.yUpperRing, Math.sin(a0) * rUpperRing];
    const pMidL = [Math.cos(aMid) * rMidBelly, yMidBelly, Math.sin(aMid) * rMidBelly];
    const pBot = [Math.cos(aMid) * rLowerRing, L.yLowerRing, Math.sin(aMid) * rLowerRing];
    const pTopB = [Math.cos(aNext) * rUpperRing, L.yUpperRing, Math.sin(aNext) * rUpperRing];

    const cordGeoA = makeTaperedTube([pTopA, pMidL, pBot], 0.0065 * S, 8, 6, { profile: 'round' });
    const cordA = makeMesh(`drum_lace_a_${i + 1}`, cordGeoA, matRope);
    animGroup.add(cordA);
    cordGeoA.dispose();

    const cordGeoB = makeTaperedTube([pTopB, pMidL, pBot], 0.0065 * S, 8, 6, { profile: 'round' });
    const cordB = makeMesh(`drum_lace_b_${i + 1}`, cordGeoB, matRope);
    animGroup.add(cordB);
    cordGeoB.dispose();

    const peg = makeMesh(`drum_tuning_peg_${i + 1}`, pegGeo, matBone);
    peg.position.set(Math.cos(a0) * (rUpperRing + 0.004 * S), L.yUpperRing - 0.006 * S, Math.sin(a0) * (rUpperRing + 0.004 * S));
    peg.rotation.set(0, -a0 + Math.PI * 0.5, (rand() - 0.5) * 0.08);
    animGroup.add(peg);

    const stud = makeMesh(`drum_foot_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(aMid) * (rFootRing + 0.009 * S), L.yFootRing, Math.sin(aMid) * (rFootRing + 0.009 * S));
    animGroup.add(stud);
  }
  studGeo.dispose();
  pegGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.048 * S], [0.032 * S, 0], [0, -0.048 * S], [-0.032 * S, 0]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const yPlaque = L.drumH * 0.21;
  const rPlaque = evalShellR(yPlaque);

  for (let q = 0; q < 4; q++) {
    const ang = q * Math.PI * 0.5;
    const sx = Math.sin(ang);
    const cz = Math.cos(ang);

    const plaque = makeMesh(`drum_totem_plaque_${q + 1}`, plaqueGeo, matBrass);
    plaque.position.set(sx * (rPlaque + 0.003 * S), yPlaque, cz * (rPlaque + 0.003 * S));
    plaque.rotation.y = ang;
    animGroup.add(plaque);

    const gem = makeMesh(`drum_spirit_rune_${q + 1}`, runeGemGeo, matRune, false);
    gem.position.set(sx * (rPlaque + 0.015 * S), yPlaque, cz * (rPlaque + 0.015 * S));
    gem.rotation.set(0.25, ang + 0.4, 0.15);
    animGroup.add(gem);
  }
  plaqueGeo.dispose();
  runeGemGeo.dispose();

  const backHandleR = evalShellR(L.yBelly) + 0.006 * S;
  const handlePts = [
    [0, L.yBelly + 0.068 * S, -(backHandleR - 0.008 * S)],
    [0, L.yBelly + 0.056 * S, -(backHandleR + 0.046 * S)],
    [0, L.yBelly - 0.056 * S, -(backHandleR + 0.046 * S)],
    [0, L.yBelly - 0.068 * S, -(backHandleR - 0.008 * S)]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.012 * S, 12, 8, { profile: 'strap', aspect: 1.5 });
  const backHandle = markNamedPart(makeMesh('drum_back_carry_handle', handleGeo, matLeather));
  animGroup.add(backHandle);
  handleGeo.dispose();

  const anchorRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
  for (const [idx, hy] of [[1, L.yBelly + 0.064 * S], [2, L.yBelly - 0.064 * S]]) {
    const ar = makeMesh(`drum_handle_ring_${idx}`, anchorRingGeo, matBrass);
    ar.position.set(0, hy, -(backHandleR + 0.004 * S));
    ar.rotation.y = Math.PI * 0.5;
    animGroup.add(ar);
  }
  anchorRingGeo.dispose();

  if (L.hasStandAndMallets) {
    const rStandBase = L.rFoot + 0.072 * S;
    const legCollarY = L.yWaist + 0.02 * S;
    const rCollar = evalShellR(legCollarY) + 0.006 * S;
    const standNodes = [];

    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2 + Math.PI / 6;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const legPts = [
        [ca * rCollar, legCollarY, sa * rCollar],
        [ca * (rCollar + 0.048 * S), legCollarY * 0.56, sa * (rCollar + 0.048 * S)],
        [ca * rStandBase, 0.018 * S, sa * rStandBase]
      ];
      const legGeo = makeTaperedTube(legPts, [0.020 * S, 0.022 * S, 0.024 * S], 10, 8, { profile: 'd_trim', aspect: 1.25 });
      const legMesh = markNamedPart(makeMesh(`drum_stand_leg_${k + 1}`, legGeo, matWoodDark));
      animGroup.add(legMesh);
      legGeo.dispose();

      const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.056 * S, 0.008 * S, 1, 2.6));
      const footPad = makeMesh(`drum_stand_pad_${k + 1}`, footPadGeo, matBrass);
      footPad.position.set(ca * rStandBase, 0.014 * S, sa * rStandBase);
      footPad.rotation.y = -a;
      animGroup.add(footPad);
      footPadGeo.dispose();

      standNodes.push([ca * (rStandBase * 0.84), 0.095 * S, sa * (rStandBase * 0.84)]);
    }

    for (let k = 0; k < 3; k++) {
      const pA = standNodes[k];
      const pB = standNodes[(k + 1) % 3];
      makeStrutBetween(`drum_stand_brace_${k + 1}`, pA, pB, 0.011 * S, matWoodDark, { embed: 0.012 * S, parent: animGroup });
    }

    const rSideAttach = evalShellR(L.yBelly) + 0.018 * S;
    const holsterLoopGeo = new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 14);
    const holsterLoop = markNamedPart(makeMesh('drum_mallet_holster_loop', holsterLoopGeo, matLeather));
    holsterLoop.position.set(rSideAttach + 0.012 * S, L.yBelly, 0.03 * S);
    holsterLoop.rotation.set(Math.PI * 0.5, 0.12, 0);
    animGroup.add(holsterLoop);
    holsterLoopGeo.dispose();

    const shaftLen = 0.34 * S;
    const bulbGeo = new THREE.SphereGeometry(0.028 * S, 12, 10);
    const capGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.085 * S, 0.020 * S, 0.006 * S, 1, 2.5));

    for (const [mIdx, tiltX, zOff] of [[1, 0.24, 0.014 * S], [2, -0.22, -0.014 * S]]) {
      const mGroup = new THREE.Group();
      mGroup.name = `drum_mallet_${mIdx}`;
      mGroup.position.set(rSideAttach + 0.016 * S, L.yBelly, 0.03 * S + zOff);
      mGroup.rotation.set(tiltX, 0.08 * (mIdx === 1 ? 1 : -1), -0.14);

      const shaftGeo = makeTaperedTube([[0, -shaftLen * 0.45, 0], [0, shaftLen * 0.55, 0]], [0.0085 * S, 0.0065 * S], 6, 8);
      mGroup.add(makeMesh(`drum_mallet_shaft_${mIdx}`, shaftGeo, matWood));
      shaftGeo.dispose();

      const bulb = makeMesh(`drum_mallet_bulb_${mIdx}`, bulbGeo, matHide);
      bulb.position.set(0, shaftLen * 0.55, 0);
      mGroup.add(bulb);

      const grip = makeMesh(`drum_mallet_grip_${mIdx}`, gripGeo, matLeather);
      grip.position.set(0, -shaftLen * 0.24, 0);
      mGroup.add(grip);

      const cap = makeMesh(`drum_mallet_cap_${mIdx}`, capGeo, matBrass);
      cap.position.set(0, -shaftLen * 0.45, 0);
      mGroup.add(cap);

      animGroup.add(mGroup);
    }
    bulbGeo.dispose();
    capGeo.dispose();
    gripGeo.dispose();

    const talismanX = -(rUpperRing + 0.012 * S);
    const cordPts = [
      [talismanX + 0.012 * S, L.yUpperRing, 0.02 * S],
      [talismanX - 0.016 * S, L.yUpperRing - 0.06 * S, 0.024 * S],
      [talismanX - 0.010 * S, L.yUpperRing - 0.14 * S, 0.020 * S]
    ];
    const talCordGeo = makeTaperedTube(cordPts, 0.005 * S, 8, 6);
    animGroup.add(markNamedPart(makeMesh('drum_talisman_cord', talCordGeo, matRope)));
    talCordGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.014 * S, 8, 8);
    for (const [bIdx, by, matB] of [
      [1, L.yUpperRing - 0.065 * S, matBone],
      [2, L.yUpperRing - 0.098 * S, matRune]
    ]) {
      const bead = makeMesh(`drum_talisman_bead_${bIdx}`, beadGeo, matB, bIdx === 1);
      bead.position.set(talismanX - 0.014 * S, by, 0.022 * S);
      animGroup.add(bead);
    }
    beadGeo.dispose();

    for (const [fIdx, yawOff, rollOff, fLen] of [
      [1, -0.25, 0.18, 0.13 * S],
      [2, 0.02, 0.04, 0.15 * S],
      [3, 0.28, -0.14, 0.12 * S]
    ]) {
      const fGeo = makeFeatherGeo(fLen, 0.032 * S, 0.005 * S, { side: 'l', style: 'avian_organic', droop: 0.012 * S });
      const fMesh = makeMesh(`drum_talisman_feather_${fIdx}`, fGeo, fIdx === 2 ? matBone : matFeather);
      fMesh.position.set(talismanX - 0.010 * S, L.yUpperRing - 0.135 * S, 0.020 * S);
      fMesh.rotation.set(Math.PI * 0.5 + 0.12, yawOff, rollOff + (rand() - 0.5) * 0.06);
      animGroup.add(fMesh);
      fGeo.dispose();
    }
  }

  addSocket('top_stack', animGroup, [0, L.headCapY + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.yBelly, -(backHandleR + 0.048 * S)], [0, Math.PI, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_drum_body',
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