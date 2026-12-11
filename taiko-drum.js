// Asset: taiko_drum | Pack: holiday | OpenPoly3D V1.0 Recipe
// Traditional Japanese Matsuri Nagado-Daiko on wooden trestle stand with mitsudomoe crests, brass byo studs, optional chochin lanterns & hinoki bachi rack.

export const meta = {
  id: 'taiko_drum',
  name: 'Festival Taiko Drum',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'musical_instrument', 'festival_prop', 'night_lantern_glow', 'customizable_colorway'],
  sceneTags: ['taiko', 'drum', 'festival', 'matsuri', 'japanese', 'music', 'lantern', 'holiday', 'prop'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper crown of the taiko barrel for small festival ornaments or VFX status signifiers',
    slot_1: 'Front base deck in front of the trestle stand for offerings, pickups, or impact VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_lacquer',
      options: ['crimson_lacquer', 'keyaki_natural', 'obsidian_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.02,
      step: 0.04
    },
    hasFestivalLanterns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBachiRack: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Matsuri Taiko',
      values: { colorway: 'crimson_lacquer', accentColor: '', drumDiameter: 0.78, hasFestivalLanterns: true, hasBachiRack: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Keyaki Drum',
      values: { colorway: 'keyaki_natural', accentColor: '', drumDiameter: 0.58, hasFestivalLanterns: false, hasBachiRack: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Obsidian O-Daiko',
      values: { colorway: 'obsidian_gold', accentColor: '', drumDiameter: 1.02, hasFestivalLanterns: true, hasBachiRack: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Festival Lanterns',
      values: { colorway: 'crimson_lacquer', accentColor: '#FF9E2C', drumDiameter: 0.82, hasFestivalLanterns: true, hasBachiRack: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dojo Practice Taiko',
      values: { colorway: 'keyaki_natural', accentColor: '#C93B4B', drumDiameter: 0.90, hasFestivalLanterns: false, hasBachiRack: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'festival_paper_lantern_post',
    'wooden_matsuri_stall',
    'hinoki_bachi_pair',
    'shrine_offering_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_lacquer', 'keyaki_natural', 'obsidian_gold'], 'crimson_lacquer');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumDiameter = clamp(options.drumDiameter, 0.58, 1.02, 0.78);
  const hasFestivalLanterns = options.hasFestivalLanterns !== undefined ? Boolean(options.hasFestivalLanterns) : true;
  const hasBachiRack = options.hasBachiRack !== undefined ? Boolean(options.hasBachiRack) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumDiameter, hasFestivalLanterns, hasBachiRack, nightMode, scale: scaleVal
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
    crimson_lacquer: {
      barrel: '#9E242B',
      stand: '#5C3A21',
      brass: '#D9A84E',
      iron: '#2B2F36',
      head: '#F2E5C9',
      cloth: '#C93B4B',
      bachi: '#E3C696',
      lantern: '#FFF1D0',
      glow: '#FF9E2C',
      crest: '#1F1B18'
    },
    keyaki_natural: {
      barrel: '#9C6234',
      stand: '#6E4726',
      brass: '#D4A24C',
      iron: '#363C45',
      head: '#F4E9D2',
      cloth: '#2F5FA8',
      bachi: '#E8CEA2',
      lantern: '#FFF4DA',
      glow: '#FFAA3B',
      crest: '#261D17'
    },
    obsidian_gold: {
      barrel: '#262930',
      stand: '#3B281E',
      brass: '#E5B852',
      iron: '#1D2026',
      head: '#EFE3C8',
      cloth: '#B83242',
      bachi: '#DEC293',
      lantern: '#FFECD1',
      glow: '#FFB347',
      crest: '#9E242B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_lacquer;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rHead = drumDiameter * 0.5 * S;
  const rBelly = rHead * 1.15;
  const barrelDepth = drumDiameter * 1.12 * S;
  const halfDepth = barrelDepth * 0.5;
  const skidH = 0.075 * S;
  const skidW = 0.085 * S;
  const skidLen = Math.max(0.86 * S, barrelDepth * 1.08);
  const standHalfSpanX = rBelly * 0.84;
  const cradleY = skidH + rBelly * 0.86;
  const drumCenterY = cradleY + rBelly * 0.42;
  const postW = 0.072 * S;
  const rStud = 0.015 * S;
  const rKanRing = 0.048 * S;
  const rLantern = 0.088 * S;
  const lanternH = 0.24 * S;
  const lanternPostH = drumCenterY + rBelly + 0.34 * S;
  const rBachi = 0.016 * S;
  const bachiLen = 0.44 * S;

  const L = strictLayout({
    S, rHead, rBelly, barrelDepth, halfDepth,
    skidH, skidW, skidLen, standHalfSpanX, cradleY, drumCenterY,
    postW, rStud, rKanRing, rLantern, lanternH, lanternPostH,
    rBachi, bachiLen, hasFestivalLanterns, hasBachiRack
  });

  const smooth = roleProfile.smoothness || 2.35;

  const matBarrel = makeMat('mat_taiko_barrel', 'primary_surface', {
    color: pal.barrel, roughness: 0.42, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.28,
    microKind: 'wood', normalScale: 0.35
  });
  const matStand = makeMat('mat_taiko_stand', 'wood_natural', {
    color: pal.stand, roughness: 0.74, metalness: 0.02
  });
  const matHead = makeMat('mat_taiko_head', 'secondary_trim', {
    color: pal.head, roughness: 0.78, metalness: 0.01, microKind: 'leather', normalScale: 0.30
  });
  const matBrass = makeMat('mat_taiko_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_taiko_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCloth = makeMat('mat_taiko_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBachi = makeMat('mat_taiko_bachi', 'wood_natural', {
    color: pal.bachi, roughness: 0.68, metalness: 0.02
  });
  const matLantern = makeMat('mat_taiko_lantern', 'emissive_core', {
    color: pal.lantern, roughness: 0.36, metalness: 0.02,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_lacquer;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_taiko_barrel) matByName.mat_taiko_barrel.color.set(p.barrel);
    if (matByName.mat_taiko_stand) matByName.mat_taiko_stand.color.set(p.stand);
    if (matByName.mat_taiko_head) matByName.mat_taiko_head.color.set(p.head);
    if (matByName.mat_taiko_brass) matByName.mat_taiko_brass.color.set(p.brass);
    if (matByName.mat_taiko_iron) matByName.mat_taiko_iron.color.set(p.iron);
    if (matByName.mat_taiko_cloth) matByName.mat_taiko_cloth.color.set(p.cloth);
    if (matByName.mat_taiko_bachi) matByName.mat_taiko_bachi.color.set(p.bachi);
    if (matByName.mat_taiko_lantern) {
      matByName.mat_taiko_lantern.color.set(p.lantern);
      setDayEmissive(matByName.mat_taiko_lantern, gHex, 0.18);
      setNightEmissive(matByName.mat_taiko_lantern, gHex, 1.50);
    }
  });

  // --- 1. Trestle Stand (Dai) seated flat at y = 0 ---
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidLen, 0.014 * S, 2, smooth);
  const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.012 * S, L.skidH + 0.010 * S, 0.095 * S, 0.010 * S, 1, 2.8));
  const uprightH = L.cradleY - L.skidH + 0.03 * S;
  const uprightGeo = makeRoundedBox(L.postW, uprightH, 0.092 * S, 0.012 * S, 2, smooth);

  const cradleHalfZ = L.skidLen * 0.34;
  const cradlePts = [
    [-cradleHalfZ, -0.055 * S],
    [cradleHalfZ, -0.055 * S],
    [cradleHalfZ * 0.94, 0.105 * S],
    [cradleHalfZ * 0.52, 0.048 * S],
    [0, 0.018 * S],
    [-cradleHalfZ * 0.52, 0.048 * S],
    [-cradleHalfZ * 0.94, 0.105 * S]
  ];
  const cradleGeo = makeBeveledExtrude(cradlePts, L.postW * 1.15, 0.010 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  });
  const feltPadGeo = makeRoundedBox(L.postW * 1.22, 0.024 * S, cradleHalfZ * 1.15, 0.008 * S, 2, 2.2);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * L.standHalfSpanX;

    const skid = markNamedPart(makeMesh(`taiko_skid_${tag}`, skidGeo, matStand));
    skid.position.set(sx, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const cap = makeMesh(`taiko_skid_cap_${tag}_${fTag}`, footCapGeo, matBrass);
      cap.position.set(sx, L.skidH * 0.5 + 0.002 * S, sz * (L.skidLen * 0.5 - 0.048 * S));
      animGroup.add(cap);

      const braceStart = [sx, L.skidH * 0.72, sz * (L.skidLen * 0.36)];
      const braceEnd = [sx, L.cradleY - 0.02 * S, sz * (L.skidLen * 0.12)];
      makeStrutBetween(`taiko_brace_${tag}_${fTag}`, braceStart, braceEnd, [0.028 * S, 0.024 * S], matStand, {
        parent: animGroup, embed: 0.02 * S, radialSeg: 8
      });
    }

    const upright = markNamedPart(makeMesh(`taiko_upright_${tag}`, uprightGeo, matStand));
    upright.position.set(sx, L.skidH + uprightH * 0.5 - 0.012 * S, 0);
    animGroup.add(upright);

    const cradle = markNamedPart(makeMesh(`taiko_cradle_${tag}`, cradleGeo, matStand));
    cradle.position.set(sx, L.cradleY, 0);
    animGroup.add(cradle);

    const felt = makeMesh(`taiko_felt_pad_${tag}`, feltPadGeo, matCloth);
    felt.position.set(sx, L.cradleY + 0.032 * S, 0);
    animGroup.add(felt);
  }
  skidGeo.dispose(); footCapGeo.dispose(); uprightGeo.dispose(); cradleGeo.dispose(); feltPadGeo.dispose();

  const crossSpanX = L.standHalfSpanX * 2 + L.skidW * 0.55;
  const crossGeo = makeRoundedBox(crossSpanX, 0.068 * S, 0.068 * S, 0.012 * S, 2, smooth);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.082 * S, 0.082 * S, 0.008 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const fTag = sz > 0 ? 'f' : 'b';
    const cz = sz * (L.skidLen * 0.30);
    const bar = markNamedPart(makeMesh(`taiko_crossbar_${fTag}`, crossGeo, matStand));
    bar.position.set(0, L.skidH + 0.068 * S, cz);
    animGroup.add(bar);

    for (const sx of [-1, 1]) {
      const brk = makeMesh(`taiko_bracket_${sx > 0 ? 'l' : 'r'}_${fTag}`, bracketGeo, matBrass);
      brk.position.set(sx * L.standHalfSpanX, L.skidH + 0.068 * S, cz);
      animGroup.add(brk);
    }
  }
  const centerPlinth = markNamedPart(makeMesh('taiko_center_beam', makeRoundedBox(L.standHalfSpanX * 1.92, 0.044 * S, L.skidLen * 0.42, 0.010 * S, 2, smooth), matStand));
  centerPlinth.position.set(0, L.skidH + 0.018 * S, 0);
  animGroup.add(centerPlinth);
  crossGeo.dispose(); bracketGeo.dispose();

  // --- 2. Hero Taiko Barrel & Drumheads on drum_tilt_pivot ---
  const drumPivot = markNamedPart(mountPivotAtLocal('drum_tilt_pivot', animGroup, [0, L.drumCenterY, 0], {
    role: 'drum_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-20, 20] }
  }));
  const drumOffset = makeOffsetGroup(drumPivot, 'drum_tilt_offset', { rot: [-0.16, 0, 0] });

  const barrelPts = [
    [0, -L.halfDepth],
    [L.rHead * 0.98, -L.halfDepth],
    [L.rHead * 1.03, -L.halfDepth * 0.88],
    [L.rBelly * 0.95, -L.halfDepth * 0.56],
    [L.rBelly, -L.halfDepth * 0.18],
    [L.rBelly, L.halfDepth * 0.18],
    [L.rBelly * 0.95, L.halfDepth * 0.56],
    [L.rHead * 1.03, L.halfDepth * 0.88],
    [L.rHead * 0.98, L.halfDepth],
    [0, L.halfDepth]
  ];
  const barrelGeo = makeLatheProfile(barrelPts, lodSeg(24, 16), null, 38);
  const barrelMesh = markNamedPart(makeMesh('taiko_barrel', barrelGeo, matBarrel));
  barrelMesh.rotation.x = Math.PI * 0.5;
  drumOffset.add(barrelMesh);
  barrelGeo.dispose();

  const headGeo = makeLatheProfile([
    [0, 0],
    [L.rHead * 0.96, 0],
    [L.rHead * 1.005, 0.010 * S],
    [L.rHead * 0.95, 0.022 * S],
    [L.rHead * 0.52, 0.026 * S],
    [0, 0.028 * S]
  ], lodSeg(22, 14), null, 35);

  const rimGeo = new THREE.TorusGeometry(L.rHead * 1.002, 0.018 * S, 8, lodSeg(24, 16));
  const studGeo = new THREE.SphereGeometry(L.rStud, 7, 5);
  const studCount = 12;

  const matCrestDecal = makeCanvasDecal('mat_taiko_crest', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.crest;
    ctx2d.lineWidth = w * 0.032;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = w * 0.016;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();

    // Mitsudomoe (3-comma spiral motif)
    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(ang);
      ctx2d.fillStyle = pal.crest;
      ctx2d.beginPath();
      ctx2d.arc(0, -rad * 0.34, rad * 0.22, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.arc(0, 0, rad * 0.56, -Math.PI * 0.5, Math.PI * 0.12);
      ctx2d.arc(0, -rad * 0.14, rad * 0.30, Math.PI * 0.18, -Math.PI * 0.5, true);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }
  }, { size: 256, clipCircle: true, roughness: 0.72, metalness: 0.05 });

  for (const sz of [1, -1]) {
    const fTag = sz > 0 ? 'f' : 'b';
    const headMesh = markNamedPart(makeMesh(`taiko_head_${fTag}`, headGeo, matHead));
    headMesh.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    headMesh.position.set(0, 0, sz * (L.halfDepth - 0.004 * S));
    drumOffset.add(headMesh);

    const rim = makeMesh(`taiko_rim_${fTag}`, rimGeo, matIron);
    rim.position.set(0, 0, sz * (L.halfDepth - 0.010 * S));
    drumOffset.add(rim);

    mountSurfaceDecal(`taiko_crest_${fTag}`, headMesh, matCrestDecal, [L.rHead * 1.48, L.rHead * 1.48], {
      face: sz > 0 ? '+z' : '-z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: drumOffset
    });

    for (let i = 0; i < studCount; i++) {
      const ang = (i / studCount) * Math.PI * 2;
      const rRingStud = L.rHead * 1.032;
      const stud = makeMesh(`taiko_stud_${fTag}_${i + 1}`, studGeo, matBrass);
      stud.position.set(Math.cos(ang) * rRingStud, Math.sin(ang) * rRingStud, sz * (L.halfDepth * 0.84));
      drumOffset.add(stud);
    }
  }
  headGeo.dispose(); rimGeo.dispose(); studGeo.dispose();

  // Side Carrying Hardware (Kan Plates, Torus Rings & Braided Silk Tassels)
  const kanPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.048 * S, 0.016 * S], [0.022 * S, 0.024 * S], [0, 0.024 * S]
  ], 10));
  const kanRingGeo = new THREE.TorusGeometry(L.rKanRing, 0.010 * S, 8, 16);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const plate = markNamedPart(makeMesh(`taiko_kan_plate_${tag}`, kanPlateGeo, matBrass));
    plate.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    plate.position.set(sgn * (L.rBelly - 0.008 * S), 0.04 * S, 0);
    drumOffset.add(plate);

    const ring = makeMesh(`taiko_kan_ring_${tag}`, kanRingGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sgn * (L.rBelly + 0.022 * S), 0.04 * S - L.rKanRing * 0.72, 0);
    drumOffset.add(ring);

    const tasselGeo = makeTaperedTube([
      [0, 0, 0],
      [sgn * 0.012 * S, -0.065 * S, 0],
      [sgn * 0.016 * S, -0.155 * S, 0.008 * S]
    ], [0.012 * S, 0.022 * S, 0.028 * S], { tubularSeg: 8, radialSeg: 8 });
    const tassel = makeMesh(`taiko_tassel_${tag}`, tasselGeo, matCloth);
    tassel.position.set(sgn * (L.rBelly + 0.024 * S), 0.04 * S - L.rKanRing * 1.52, 0);
    drumOffset.add(tassel);
    tasselGeo.dispose();
  }
  kanPlateGeo.dispose(); kanRingGeo.dispose();

  // --- 3. Structure Knob 1: Festival Chochin Lantern Posts ---
  if (L.hasFestivalLanterns) {
    const postGeo = makeRoundedBox(0.046 * S, L.lanternPostH, 0.046 * S, 0.009 * S, 2, smooth);
    const lanternPts = [
      [0, -L.lanternH * 0.5],
      [L.rLantern * 0.54, -L.lanternH * 0.5],
      [L.rLantern * 0.92, -L.lanternH * 0.30],
      [L.rLantern * 1.02, -L.lanternH * 0.12],
      [L.rLantern * 0.95, 0],
      [L.rLantern * 1.02, L.lanternH * 0.12],
      [L.rLantern * 0.92, L.lanternH * 0.30],
      [L.rLantern * 0.54, L.lanternH * 0.5],
      [0, L.lanternH * 0.5]
    ];
    const lanternGeo = makeLatheProfile(lanternPts, lodSeg(16, 12), null, 35);
    const capGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.62, 0], [L.rLantern * 0.58, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const miniTasselGeo = makeLatheProfile([
      [0, -0.075 * S], [0.018 * S, -0.070 * S], [0.010 * S, 0], [0, 0]
    ], 8);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const px = sgn * (L.standHalfSpanX + 0.012 * S);
      const pz = -L.skidLen * 0.40;

      const post = markNamedPart(makeMesh(`taiko_lantern_post_${tag}`, postGeo, matStand));
      post.position.set(px, L.skidH + L.lanternPostH * 0.5 - 0.02 * S, pz);
      animGroup.add(post);

      const armTopY = L.skidH + L.lanternPostH - 0.03 * S;
      const hookX = px + sgn * 0.18 * S;
      const hookZ = pz + 0.22 * S;
      const armGeo = makeTaperedTube([
        [px, armTopY - 0.04 * S, pz],
        [px + sgn * 0.09 * S, armTopY + 0.05 * S, pz + 0.10 * S],
        [hookX, armTopY + 0.02 * S, hookZ]
      ], [0.022 * S, 0.018 * S, 0.014 * S], { tubularSeg: 8, radialSeg: 8 });
      const arm = makeMesh(`taiko_lantern_arm_${tag}`, armGeo, matStand);
      animGroup.add(arm);
      armGeo.dispose();

      const lanternCenterY = armTopY - 0.07 * S - L.lanternH * 0.5;
      makeStrutBetween(`taiko_lantern_cord_${tag}`, [hookX, armTopY + 0.02 * S, hookZ], [hookX, lanternCenterY + L.lanternH * 0.5 + 0.015 * S, hookZ], 0.006 * S, matBrass, {
        parent: animGroup, embed: 0.010 * S, radialSeg: 6
      });

      const lantern = markNamedPart(makeMesh(`taiko_lantern_${tag}`, lanternGeo, matLantern));
      lantern.position.set(hookX, lanternCenterY, hookZ);
      animGroup.add(lantern);

      const topCap = makeMesh(`taiko_lantern_cap_top_${tag}`, capGeo, matIron);
      topCap.position.set(hookX, lanternCenterY + L.lanternH * 0.5 - 0.006 * S, hookZ);
      const botCap = makeMesh(`taiko_lantern_cap_bot_${tag}`, capGeo, matIron);
      botCap.position.set(hookX, lanternCenterY - L.lanternH * 0.5 - 0.020 * S, hookZ);
      const ltassel = makeMesh(`taiko_lantern_tassel_${tag}`, miniTasselGeo, matCloth);
      ltassel.position.set(hookX, lanternCenterY - L.lanternH * 0.5 - 0.016 * S, hookZ);
      animGroup.add(topCap, botCap, ltassel);
    }
    postGeo.dispose(); lanternGeo.dispose(); capGeo.dispose(); miniTasselGeo.dispose();
  }

  // --- 4. Structure Knob 2: Side Bachi Drumstick Rack & Paired Hinoki Drumsticks ---
  if (L.hasBachiRack) {
    const rackX = -(L.standHalfSpanX + L.skidW * 0.5 + 0.048 * S);
    const rackY = L.skidH + 0.24 * S;
    const rackBase = markNamedPart(makeMesh('taiko_bachi_rack', makeRoundedBox(0.088 * S, 0.042 * S, 0.24 * S, 0.009 * S, 2, smooth), matStand));
    rackBase.position.set(rackX, rackY, 0.06 * S);
    animGroup.add(rackBase);

    makeStrutBetween('taiko_bachi_rack_strut', [-(L.standHalfSpanX), L.skidH + 0.09 * S, 0.06 * S], [rackX, rackY, 0.06 * S], 0.016 * S, matBrass, {
      parent: animGroup, embed: 0.015 * S, radialSeg: 8
    });

    const bachiGeo = makeLatheProfile([
      [0, -L.bachiLen * 0.5],
      [L.rBachi * 0.78, -L.bachiLen * 0.5],
      [L.rBachi, -L.bachiLen * 0.35],
      [L.rBachi * 0.92, L.bachiLen * 0.42],
      [L.rBachi * 0.72, L.bachiLen * 0.49],
      [0, L.bachiLen * 0.5]
    ], 10);
    const gripGeo = makeLatheProfile([
      [0, -0.06 * S], [L.rBachi * 1.12, -0.06 * S], [L.rBachi * 1.12, 0.06 * S], [0, 0.06 * S]
    ], 10);

    for (const [idx, zOff, tiltZ] of [[1, 0.015 * S, 0.16], [2, 0.105 * S, 0.22]]) {
      const microTilt = (rand() - 0.5) * 0.04;
      const bachi = markNamedPart(makeMesh(`taiko_bachi_${idx}`, bachiGeo, matBachi));
      bachi.position.set(rackX - 0.008 * S, rackY + L.bachiLen * 0.30, zOff);
      bachi.rotation.set(0.18 + microTilt, 0, tiltZ);
      const grip = makeMesh(`taiko_bachi_grip_${idx}`, gripGeo, matCloth);
      grip.position.set(0, -L.bachiLen * 0.28, 0);
      bachi.add(grip);
      animGroup.add(bachi);
    }
    bachiGeo.dispose(); gripGeo.dispose();
  }

  addSocket('top_stack', drumOffset, [0, L.rBelly, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.skidH + 0.040 * S, L.skidLen * 0.16], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_taiko_main',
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