// Asset: carved_wooden_djembe | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Goblet-shaped hand-carved West African djembe with Mali-weave rope lacing,
// taut rawhide head decal, brass studs, carry handle, and optional kessing rattle ear.

export const meta = {
  id: 'carved_wooden_djembe',
  name: 'Carved Wooden Djembe',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'musical_instrument', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['djembe', 'drum', 'percussion', 'music', 'stage', 'wood', 'carved', 'artisan', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center of stretched rawhide drumhead for mallets, drumsticks, or small stage props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'savanna_mahogany',
      options: ['savanna_mahogany', 'ebony_gilded', 'sunbaked_teak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.50,
      max: 0.74,
      step: 0.04
    },
    ropePairs: {
      type: 'number',
      group: 'structure',
      default: 12,
      min: 8,
      max: 16,
      step: 2
    },
    hasRattleEar: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Savanna Mahogany Djembe',
      values: { colorway: 'savanna_mahogany', accentColor: '', drumHeight: 0.62, ropePairs: 12, hasRattleEar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Djembe',
      values: { colorway: 'sunbaked_teak', accentColor: '', drumHeight: 0.50, ropePairs: 8, hasRattleEar: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Master Ebony Djembe',
      values: { colorway: 'ebony_gilded', accentColor: '', drumHeight: 0.74, ropePairs: 16, hasRattleEar: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Stage Glow Concert Djembe',
      values: { colorway: 'ebony_gilded', accentColor: '#FF9E2C', drumHeight: 0.64, ropePairs: 14, hasRattleEar: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sunbaked Teak Studio Drum',
      values: { colorway: 'sunbaked_teak', accentColor: '#00E5FF', drumHeight: 0.60, ropePairs: 10, hasRattleEar: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_drum_mallet_pair',
    'woven_bamboo_marimba',
    'stage_acoustic_guitar_stand',
    'hand_carved_cajon_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['savanna_mahogany', 'ebony_gilded', 'sunbaked_teak'], 'savanna_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.50, 0.74, 0.62);
  const ropePairs = clampInt(options.ropePairs, 8, 16, 12);
  const hasRattleEar = options.hasRattleEar !== undefined ? Boolean(options.hasRattleEar) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, drumHeight, ropePairs, hasRattleEar, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    savanna_mahogany: {
      wood: '#8D522B', woodDark: '#562E17', head: '#EEDCC0', rope: '#D8C39E',
      cloth: '#C93B4B', iron: '#3A414A', brass: '#D4A24C', rubber: '#2C3038', glow: '#FF9E2C'
    },
    ebony_gilded: {
      wood: '#4B362A', woodDark: '#2C1E16', head: '#E8D5B5', rope: '#C99A49',
      cloth: '#2F6FD6', iron: '#2B313B', brass: '#E6B84C', rubber: '#22262E', glow: '#FF9E2C'
    },
    sunbaked_teak: {
      wood: '#B07642', woodDark: '#734824', head: '#F4E5CA', rope: '#5B3E28',
      cloth: '#3B8C5A', iron: '#454D58', brass: '#CFA049', rubber: '#333840', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.savanna_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const H = drumHeight * S;
  const L = strictLayout({
    S,
    H,
    footRingH: 0.030 * S,
    rBase: 0.122 * S,
    rWaist: 0.082 * S,
    rLowerRing: 0.126 * S,
    rBelly: 0.184 * S,
    rHead: 0.192 * S,
    waistY: H * 0.34,
    lowerRingY: H * 0.49,
    weaveY: H * 0.65,
    upperRingMidY: H - 0.062 * S,
    upperRingTopY: H - 0.026 * S,
    bowlTopY: H - 0.016 * S,
    headTopY: H,
    carveY: H * 0.41,
    footCarveY: H * 0.17,
    medallionY: H * 0.34,
    rRope: 0.0055 * S,
    rRingTube: 0.009 * S,
    rStud: 0.0095 * S,
    ropePairs,
    hasRattleEar
  });

  const evalShellRadius = (y) => {
    const t = clamp(y / L.H, 0, 1, 0);
    if (t <= 0.06) return L.rBase;
    if (t <= 0.34) {
      const u = (t - 0.06) / 0.28;
      const s = u * u * (3 - 2 * u);
      return L.rBase * (1 - s) + L.rWaist * s;
    }
    if (t <= 0.49) {
      const u = (t - 0.34) / 0.15;
      const s = u * u * (3 - 2 * u);
      return L.rWaist * (1 - s) + L.rLowerRing * s;
    }
    if (t <= 0.80) {
      const u = (t - 0.49) / 0.31;
      const s = Math.sin(u * Math.PI * 0.5);
      return L.rLowerRing * (1 - s) + L.rBelly * s;
    }
    const u = Math.min(1, (t - 0.80) / 0.175);
    return L.rBelly * (1 - u) + L.rHead * u;
  };

  const matWood = makeMat('mat_djembe_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.66, metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_djembe_carving', 'wood_natural', {
    color: pal.woodDark, roughness: 0.58, metalness: 0.04
  });
  const matHead = makeMat('mat_djembe_head', 'organic_skin', {
    color: pal.head, roughness: 0.74, metalness: 0.02, microKind: 'leather'
  });
  const matRope = makeMat('mat_djembe_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matCloth = makeMat('mat_djembe_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_djembe_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_djembe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_djembe_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_djembe_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.savanna_mahogany;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_djembe_wood) matByName.mat_djembe_wood.color.set(p.wood);
    if (matByName.mat_djembe_carving) matByName.mat_djembe_carving.color.set(p.woodDark);
    if (matByName.mat_djembe_head) matByName.mat_djembe_head.color.set(p.head);
    if (matByName.mat_djembe_rope) matByName.mat_djembe_rope.color.set(p.rope);
    if (matByName.mat_djembe_cloth) matByName.mat_djembe_cloth.color.set(p.cloth);
    if (matByName.mat_djembe_iron) matByName.mat_djembe_iron.color.set(p.iron);
    if (matByName.mat_djembe_brass) matByName.mat_djembe_brass.color.set(p.brass);
    if (matByName.mat_djembe_rubber) matByName.mat_djembe_rubber.color.set(p.rubber);
    if (matByName.mat_djembe_glow) {
      matByName.mat_djembe_glow.color.set(g);
      setDayEmissive(matByName.mat_djembe_glow, g, 0.18);
      setNightEmissive(matByName.mat_djembe_glow, g, 1.45);
    }
  });

  // 1. Primary Goblet Shell (Watertight Closed Lathe)
  const shellPairs = [
    [0, L.H * 0.09],
    [L.rBase * 0.64, L.H * 0.09],
    [L.rBase * 0.74, 0.012 * S],
    [L.rBase, 0.012 * S]
  ];
  const profileSteps = 22;
  for (let i = 1; i <= profileSteps; i++) {
    const y = 0.012 * S + (L.bowlTopY - 0.012 * S) * (i / profileSteps);
    shellPairs.push([evalShellRadius(y), y]);
  }
  shellPairs.push(
    [L.rHead * 0.89, L.bowlTopY],
    [L.rHead * 0.86, L.bowlTopY - 0.018 * S],
    [0, L.bowlTopY - 0.018 * S]
  );
  const shellGeo = makeLatheProfile(shellPairs, 24);
  const shellMesh = markNamedPart(makeMesh('djembe_wood_shell', shellGeo, matWood));
  animGroup.add(shellMesh);
  shellGeo.dispose();

  // Protective Rubber Foot Ring
  const footGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rBase * 0.78, 0.008 * S],
    [L.rBase * 0.82, 0],
    [L.rBase + 0.009 * S, 0],
    [L.rBase + 0.012 * S, L.footRingH * 0.45],
    [L.rBase + 0.006 * S, L.footRingH],
    [L.rBase - 0.006 * S, L.footRingH],
    [L.rBase * 0.78, 0.012 * S],
    [0, 0.012 * S]
  ], 24);
  const footRing = markNamedPart(makeMesh('djembe_foot_ring', footGeo, matRubber));
  animGroup.add(footRing);
  footGeo.dispose();

  // Turned Waist Bead Collars
  for (const [idx, yOff] of [[1, -0.024 * S], [2, 0.024 * S]]) {
    const wy = L.waistY + yOff;
    const rw = evalShellRadius(wy) + 0.004 * S;
    const bead = makeMesh(`djembe_waist_bead_${idx}`, new THREE.TorusGeometry(rw, 0.0085 * S, 8, 22), matWoodDark);
    bead.rotation.x = Math.PI * 0.5;
    bead.position.y = wy;
    animGroup.add(bead);
  }

  // 2. Stretched Rawhide Drumhead + Circular Patina Decal
  const headPairs = [
    [0, L.bowlTopY - 0.012 * S],
    [L.rHead * 0.90, L.bowlTopY - 0.012 * S],
    [L.rHead + 0.008 * S, L.bowlTopY - 0.020 * S],
    [L.rHead + 0.010 * S, L.bowlTopY + 0.004 * S],
    [L.rHead * 0.96, L.headTopY - 0.003 * S],
    [L.rHead * 0.50, L.headTopY - 0.001 * S],
    [0, L.headTopY]
  ];
  const headGeo = makeLatheProfile(headPairs, 24);
  const headMesh = markNamedPart(makeMesh('djembe_drumhead', headGeo, matHead));
  animGroup.add(headMesh);
  headGeo.dispose();

  const matHeadDecal = makeCanvasDecal('mat_djembe_head_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy, r * 0.05, cx, cy, r);
    grad.addColorStop(0, '#D8BC92');
    grad.addColorStop(0.45, '#E9D4B2');
    grad.addColorStop(0.84, '#F1E1C6');
    grad.addColorStop(1, '#C5A276');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(110, 68, 34, 0.35)';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = 'rgba(130, 82, 42, 0.25)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.76, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(110, 68, 34, 0.28)';
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      const px = cx + Math.cos(a) * r * 0.81;
      const py = cy + Math.sin(a) * r * 0.81;
      ctx2d.beginPath();
      ctx2d.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 512, height: 512, roughness: 0.76, metalness: 0.01, clipCircle: true });

  mountSurfaceDecal('djembe_head_patina_decal', headMesh, matHeadDecal, [L.rHead * 1.66, L.rHead * 1.66], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Tuning Rings & Fabric Crown Trim
  const rTopRing = evalShellRadius(L.upperRingTopY) + 0.011 * S;
  const rMidRing = evalShellRadius(L.upperRingMidY) + 0.010 * S;
  const rLowRing = evalShellRadius(L.lowerRingY) + 0.010 * S;

  const upperRingTop = markNamedPart(makeMesh('djembe_crown_ring_top', new THREE.TorusGeometry(rTopRing, L.rRingTube, 8, 24), matIron));
  upperRingTop.rotation.x = Math.PI * 0.5;
  upperRingTop.position.y = L.upperRingTopY;

  const upperRingMid = markNamedPart(makeMesh('djembe_crown_ring_mid', new THREE.TorusGeometry(rMidRing, L.rRingTube * 0.92, 8, 24), matIron));
  upperRingMid.rotation.x = Math.PI * 0.5;
  upperRingMid.position.y = L.upperRingMidY;

  const lowerRing = markNamedPart(makeMesh('djembe_waist_ring', new THREE.TorusGeometry(rLowRing, L.rRingTube * 1.05, 8, 24), matIron));
  lowerRing.rotation.x = Math.PI * 0.5;
  lowerRing.position.y = L.lowerRingY;

  const crownWrapGeo = wrapRibbonOnSurface(
    (y) => evalShellRadius(y) + 0.011 * S,
    L.upperRingMidY + 0.005 * S,
    L.upperRingTopY - 0.004 * S,
    { turns: 1.0, samples: 28, thickness: 0.009 * S, width: 0.024 * S, embed: 0.003 * S, profile: 'strap' }
  );
  const crownWrap = markNamedPart(makeMesh('djembe_crown_cloth_wrap', crownWrapGeo, matCloth));
  animGroup.add(upperRingTop, upperRingMid, lowerRing, crownWrap);
  crownWrapGeo.dispose();

  // 4. Vertical Mali-Weave Tuning Ropes + Horizontal Diamond Tension Belt
  const yMidBowl = (L.upperRingMidY + L.lowerRingY) * 0.52;
  const rMidBowlRope = evalShellRadius(yMidBowl) + L.rRope * 0.85;
  for (let i = 0; i < L.ropePairs; i++) {
    const a0 = (i / L.ropePairs) * Math.PI * 2;
    const aMid = ((i + 0.5) / L.ropePairs) * Math.PI * 2;
    const a1 = ((i + 1.0) / L.ropePairs) * Math.PI * 2;

    const pTop0 = [Math.sin(a0) * rMidRing, L.upperRingMidY, Math.cos(a0) * rMidRing];
    const pMidL = [Math.sin((a0 + aMid) * 0.5) * rMidBowlRope, yMidBowl, Math.cos((a0 + aMid) * 0.5) * rMidBowlRope];
    const pBot = [Math.sin(aMid) * rLowRing, L.lowerRingY, Math.cos(aMid) * rLowRing];
    const pMidR = [Math.sin((aMid + a1) * 0.5) * rMidBowlRope, yMidBowl, Math.cos((aMid + a1) * 0.5) * rMidBowlRope];
    const pTop1 = [Math.sin(a1) * rMidRing, L.upperRingMidY, Math.cos(a1) * rMidRing];

    const ropeGeoL = makeTaperedTube([pTop0, pMidL, pBot], L.rRope, 6, 5);
    const ropeL = makeMesh(`djembe_rope_l_${i + 1}`, ropeGeoL, matRope);
    animGroup.add(ropeL);
    ropeGeoL.dispose();

    const ropeGeoR = makeTaperedTube([pBot, pMidR, pTop1], L.rRope, 6, 5);
    const ropeR = makeMesh(`djembe_rope_r_${i + 1}`, ropeGeoR, matRope);
    animGroup.add(ropeR);
    ropeGeoR.dispose();
  }

  for (const [bIdx, yShift] of [[1, -0.011 * S], [2, 0.011 * S]]) {
    const weaveGeo = wrapRibbonOnSurface(
      (y) => evalShellRadius(y) + L.rRope * 1.65,
      L.weaveY + yShift - 0.004 * S,
      L.weaveY + yShift + 0.004 * S,
      { turns: 1.0, samples: 32, thickness: L.rRope * 1.25, width: L.rRope * 1.85, embed: 0.002 * S, profile: 'round' }
    );
    const weaveMesh = markNamedPart(makeMesh(`djembe_mali_weave_${bIdx}`, weaveGeo, matRope));
    animGroup.add(weaveMesh);
    weaveGeo.dispose();
  }

  // 5. Hand-Carved Wooden Relief Diamonds, Pedestal Flutes & Brass Studs
  const diamondGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.032 * S], [0.022 * S, 0], [0, -0.032 * S], [-0.022 * S, 0]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
  const rCarveShell = evalShellRadius(L.carveY);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const tilt = (rand() - 0.5) * 0.04;
    const panel = makeMesh(`djembe_carved_diamond_${i + 1}`, diamondGeo, matWoodDark);
    panel.position.set(Math.sin(ang) * (rCarveShell - 0.002 * S), L.carveY, Math.cos(ang) * (rCarveShell - 0.002 * S));
    panel.rotation.set(0.22 + tilt, ang, 0);
    animGroup.add(panel);

    const stud = makeMesh(`djembe_brass_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.sin(ang) * (rCarveShell + 0.007 * S), L.carveY, Math.cos(ang) * (rCarveShell + 0.007 * S));
    animGroup.add(stud);
  }
  diamondGeo.dispose();
  studGeo.dispose();

  const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.H * 0.16, 0.018 * S, 0.005 * S, 1, 2.6));
  const rFootCarve = evalShellRadius(L.footCarveY);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const flute = makeMesh(`djembe_foot_flute_${i + 1}`, fluteGeo, matWoodDark);
    flute.position.set(Math.sin(ang) * (rFootCarve - 0.003 * S), L.footCarveY, Math.cos(ang) * (rFootCarve - 0.003 * S));
    flute.rotation.set(-0.14, ang, 0);
    animGroup.add(flute);
  }
  fluteGeo.dispose();

  // 6. Front Focal Brass Sun-Medallion & Stage Night Accent Gem (+Z)
  const rMedallion = evalShellRadius(L.medallionY);
  const medFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [0, 0.036 * S], [0.028 * S, 0.020 * S], [0.036 * S, 0], [0.028 * S, -0.020 * S],
      [0, -0.036 * S], [-0.028 * S, -0.020 * S], [-0.036 * S, 0], [-0.028 * S, 0.020 * S]
    ],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const medFrame = markNamedPart(makeMesh('djembe_front_medallion', medFrameGeo, matBrass));
  medFrame.position.set(0, L.medallionY, rMedallion + 0.002 * S);
  animGroup.add(medFrame);
  medFrameGeo.dispose();

  const medGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const medGem = markNamedPart(makeMesh('djembe_stage_gem', medGemGeo, matGlow, false));
  medGem.position.set(0, L.medallionY, rMedallion + 0.014 * S);
  animGroup.add(medGem);
  medGemGeo.dispose();

  // 7. Asymmetric Braided Rope Carry Handle (+X Side)
  const hTopR = rMidRing + 0.004 * S;
  const hMidR = rMidBowlRope + 0.044 * S;
  const hBotR = rLowRing + 0.004 * S;
  const handleGeo = makeTaperedTube([
    [hTopR, L.upperRingMidY - 0.005 * S, 0],
    [hMidR, (L.upperRingMidY + L.lowerRingY) * 0.56, 0.008 * S],
    [hMidR * 0.96, (L.upperRingMidY + L.lowerRingY) * 0.44, -0.006 * S],
    [hBotR, L.lowerRingY + 0.005 * S, 0]
  ], [0.010 * S, 0.014 * S, 0.014 * S, 0.010 * S], 12, 8);
  const carryHandle = markNamedPart(makeMesh('djembe_carry_handle', handleGeo, matCloth));
  animGroup.add(carryHandle);
  handleGeo.dispose();

  // 8. Optional Traditional Hammered Brass Kessing (Rattle Ear)
  if (L.hasRattleEar) {
    const kAng = -Math.PI * 0.36;
    const kx = Math.sin(kAng) * (rTopRing + 0.004 * S);
    const kz = Math.cos(kAng) * (rTopRing + 0.004 * S);
    const kOutX = Math.sin(kAng) * (rTopRing + 0.068 * S);
    const kOutZ = Math.cos(kAng) * (rTopRing + 0.068 * S);

    makeStrutBetween(
      'djembe_kessing_tang',
      [kx, L.upperRingTopY, kz],
      [kOutX, L.upperRingTopY + 0.036 * S, kOutZ],
      0.0065 * S, matIron, { parent: animGroup, embed: 0.010 * S }
    );

    const leafPts = [
      [0, -0.048 * S], [0.046 * S, -0.022 * S], [0.056 * S, 0.028 * S],
      [0.032 * S, 0.068 * S], [0, 0.082 * S], [-0.032 * S, 0.068 * S],
      [-0.056 * S, 0.028 * S], [-0.046 * S, -0.022 * S]
    ];
    const kessingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      leafPts, 0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const kessingPlate = markNamedPart(makeMesh('djembe_kessing_plate', kessingGeo, matBrass));
    kessingPlate.position.set(kOutX, L.upperRingTopY + 0.054 * S, kOutZ);
    kessingPlate.rotation.set(-0.22, kAng, 0);
    animGroup.add(kessingPlate);
    kessingGeo.dispose();

    const jingleGeo = new THREE.TorusGeometry(0.012 * S, 0.0028 * S, 6, 12);
    const jingleOffsets = [
      [-0.044, 0.034], [-0.026, 0.068], [0, 0.080], [0.026, 0.068], [0.044, 0.034]
    ];
    for (let j = 0; j < jingleOffsets.length; j++) {
      const [ox, oy] = jingleOffsets[j];
      const ring = makeMesh(`djembe_kessing_jingle_${j + 1}`, jingleGeo, matIron);
      ring.position.set(ox * S, oy * S, 0);
      ring.rotation.y = Math.PI * 0.5;
      kessingPlate.add(ring);
    }
    jingleGeo.dispose();
  }

  addSocket('tabletop_center', animGroup, [0, L.headTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_djembe_body',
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