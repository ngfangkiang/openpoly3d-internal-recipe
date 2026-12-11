// Asset: sabertooth_skull | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Sculpted Smilodon cranium with sagittal crest, zygomatic arches, articulated jaw_pivot, twin curved saber fangs, optional brass museum plinth & arcane night embers.

export const meta = {
  id: 'sabertooth_skull',
  name: 'Sabertooth Skull',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'inspectable_relic', 'articulated_jaw', 'customizable_colorway'],
  sceneTags: ['dungeon', 'skull', 'sabertooth', 'fossil', 'trophy', 'relic', 'prehistoric'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the cranium for stacking candles, crowns, or small arcane charms',
    mouth_fx: 'Inside the articulated sabertooth jaws for breath, smoke, or relic aura VFX',
    plinth_slot: 'Front deck of the display plinth for small key, coin, or plaque props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fossil_ivory',
      options: ['fossil_ivory', 'obsidian_relic', 'gilded_trophy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fangLength: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.20,
      max: 0.40,
      step: 0.02
    },
    hasPedestal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    jawOpen: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Museum Fossil Specimen',
      values: { colorway: 'fossil_ivory', accentColor: '', fangLength: 0.30, hasPedestal: true, jawOpen: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Grounded Relic Skull',
      values: { colorway: 'fossil_ivory', accentColor: '', fangLength: 0.22, hasPedestal: false, jawOpen: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gilded Trophy',
      values: { colorway: 'gilded_trophy', accentColor: '', fangLength: 0.40, hasPedestal: true, jawOpen: 0.65, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Cursed Obsidian Altar Skull',
      values: { colorway: 'obsidian_relic', accentColor: '#00E5FF', fangLength: 0.34, hasPedestal: true, jawOpen: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Snarling Floor Trophy',
      values: { colorway: 'gilded_trophy', accentColor: '#FF9E2C', fangLength: 0.36, hasPedestal: false, jawOpen: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'fossil_ribcage_arch',
    'obsidian_altar_pedestal',
    'ancient_bone_totem',
    'brass_museum_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fossil_ivory', 'obsidian_relic', 'gilded_trophy'], 'fossil_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fangLength = clamp(options.fangLength, 0.20, 0.40, 0.30);
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const jawOpen = clamp(options.jawOpen, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, fangLength, hasPedestal, jawOpen, nightMode, scale: scaleVal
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
    fossil_ivory:   { bone: '#E6D8BE', fang: '#FAF3E3', cavity: '#261E19', plinth: '#6B4426', brass: '#D4A24C', stone: '#6E6962', glow: '#FF9E2C' },
    obsidian_relic: { bone: '#444A56', fang: '#C9D3DF', cavity: '#161920', plinth: '#2A2F38', brass: '#8D99AB', stone: '#363C46', glow: '#00E5FF' },
    gilded_trophy:  { bone: '#EFE2C6', fang: '#F6DFAB', cavity: '#291D18', plinth: '#5B2B23', brass: '#E6B84C', stone: '#756A5C', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.fossil_ivory;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const fangLen = fangLength * S;
  const footH = 0.028 * S;
  const plinthW = 0.56 * S;
  const plinthH = 0.092 * S;
  const plinthD = 0.64 * S;
  const deckW = 0.48 * S;
  const deckH = 0.036 * S;
  const deckD = 0.56 * S;
  const deckTopY = hasPedestal ? (footH + plinthH + deckH) : 0.044 * S;
  const skullY = deckTopY + Math.max(fangLen + 0.092 * S, 0.36 * S);
  const jawHingeY = skullY - 0.056 * S;
  const jawHingeZ = -0.105 * S;
  const fangRootX = 0.090 * S;
  const fangRootY = skullY - 0.032 * S;
  const fangRootZ = 0.228 * S;
  const orbitX = 0.118 * S;
  const orbitY = skullY + 0.028 * S;
  const orbitZ = 0.095 * S;
  const L = strictLayout({
    S, fangLen, footH, plinthW, plinthH, plinthD, deckW, deckH, deckD, deckTopY,
    skullY, jawHingeY, jawHingeZ, fangRootX, fangRootY, fangRootZ,
    orbitX, orbitY, orbitZ
  });

  const matBone = makeMat('mat_skull_bone', 'primary_surface', {
    color: pal.bone, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'horn_bone',
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matFang = makeMat('mat_skull_fang', 'secondary_trim', {
    color: pal.fang, roughness: 0.38, metalness: 0.05, microTexture: true, microKind: 'horn_bone'
  });
  const matCavity = makeMat('mat_skull_cavity', 'stone_mineral', {
    color: pal.cavity, roughness: 0.90, metalness: 0.0
  });
  const matPlinth = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.plinth, roughness: 0.72, metalness: 0.03
  });
  const matStone = makeMat('mat_cradle_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02
  });
  const matBrass = makeMat('mat_brass_mount', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_skull_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fossil_ivory;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_skull_bone) matByName.mat_skull_bone.color.set(p.bone);
    if (matByName.mat_skull_fang) matByName.mat_skull_fang.color.set(p.fang);
    if (matByName.mat_skull_cavity) matByName.mat_skull_cavity.color.set(p.cavity);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.plinth);
    if (matByName.mat_cradle_stone) matByName.mat_cradle_stone.color.set(p.stone);
    if (matByName.mat_brass_mount) matByName.mat_brass_mount.color.set(p.brass);
    if (matByName.mat_skull_glow) {
      matByName.mat_skull_glow.color.set(gHex);
      setDayEmissive(matByName.mat_skull_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_skull_glow, gHex, 1.45);
    }
  });

  const makeSkullRing = (rx, ryTop, ryBot, crestH, cheekBulge) => {
    const pts = [];
    const n = 16;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      let x = ca * rx;
      let y = sa >= 0 ? sa * ryTop : sa * ryBot;
      if (sa > 0.72 && crestH > 0) {
        const t = (sa - 0.72) / 0.28;
        y += crestH * t * t;
        x *= (1.0 - 0.28 * t);
      }
      if (sa > -0.35 && sa < 0.35 && cheekBulge !== 0) {
        const w = Math.cos((sa / 0.35) * Math.PI * 0.5);
        x += Math.sign(ca) * cheekBulge * w;
      }
      pts.push([x, y]);
    }
    return pts;
  };

  // 1. Primary Cranium & Snout Loft (+Z forward)
  const craniumPath = [
    [0, L.skullY - 0.015 * S, -0.315 * S],
    [0, L.skullY + 0.012 * S, -0.240 * S],
    [0, L.skullY + 0.022 * S, -0.125 * S],
    [0, L.skullY + 0.018 * S, -0.005 * S],
    [0, L.skullY + 0.014 * S, 0.105 * S],
    [0, L.skullY - 0.004 * S, 0.215 * S],
    [0, L.skullY - 0.024 * S, 0.305 * S],
    [0, L.skullY - 0.034 * S, 0.345 * S]
  ];
  const craniumStations = [
    { t: 0.00, profile: makeSkullRing(0.068 * S, 0.065 * S, 0.052 * S, 0.032 * S, 0) },
    { t: 0.13, profile: makeSkullRing(0.118 * S, 0.105 * S, 0.072 * S, 0.044 * S, 0.010 * S) },
    { t: 0.31, profile: makeSkullRing(0.136 * S, 0.120 * S, 0.080 * S, 0.046 * S, 0.012 * S) },
    { t: 0.48, profile: makeSkullRing(0.112 * S, 0.108 * S, 0.074 * S, 0.024 * S, -0.008 * S) },
    { t: 0.64, profile: makeSkullRing(0.144 * S, 0.112 * S, 0.066 * S, 0.008 * S, 0.018 * S) },
    { t: 0.80, profile: makeSkullRing(0.126 * S, 0.088 * S, 0.054 * S, 0.002 * S, 0.016 * S) },
    { t: 0.94, profile: makeSkullRing(0.098 * S, 0.066 * S, 0.042 * S, 0.000, 0.004 * S) },
    { t: 1.00, profile: makeSkullRing(0.056 * S, 0.036 * S, 0.026 * S, 0.000, 0) }
  ];
  const craniumGeo = makeLoftSurface(craniumPath, craniumStations, {
    tubularSeg: 26, radialSeg: 16, closed: false, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const craniumMesh = markNamedPart(makeMesh('skull_cranium', craniumGeo, matBone));
  animGroup.add(craniumMesh);
  craniumGeo.dispose();

  // Prominent dorsal sagittal crest fin & rear nuchal rim (back_34 & top_down silhouette)
  const crestGeo = makeTaperedTube(
    [
      [0, L.skullY + 0.058 * S, -0.322 * S],
      [0, L.skullY + 0.142 * S, -0.255 * S],
      [0, L.skullY + 0.168 * S, -0.140 * S],
      [0, L.skullY + 0.138 * S, -0.020 * S],
      [0, L.skullY + 0.110 * S, 0.070 * S]
    ],
    [0.016 * S, 0.026 * S, 0.024 * S, 0.018 * S, 0.010 * S],
    14, 8, { profile: 'd_trim', aspect: 1.65, normalHint: [0, 1, 0] }
  );
  const crestMesh = markNamedPart(makeMesh('skull_sagittal_crest', crestGeo, matBone));
  animGroup.add(crestMesh);
  crestGeo.dispose();

  // Rear occipital foramen magnum & twin occipital condyles (back_34 detail)
  const foramenGeo = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.55, seed: 3 });
  const foramenMesh = makeMesh('skull_foramen_magnum', foramenGeo, matCavity, false);
  foramenMesh.position.set(0, L.skullY - 0.026 * S, -0.312 * S);
  animGroup.add(foramenMesh);
  foramenGeo.dispose();

  const condyleGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.88, scaleY: 1.15, scaleZ: 1.0, seed: 11 });
  for (const sx of [-1, 1]) {
    const condyle = makeMesh(`skull_occipital_condyle_${sx > 0 ? 'l' : 'r'}`, condyleGeo, matBone);
    condyle.position.set(sx * 0.046 * S, L.skullY - 0.046 * S, -0.302 * S);
    animGroup.add(condyle);
  }
  condyleGeo.dispose();

  // Deep recessed nasal cavity + sculpted nasal bridge rim
  const nasalCavityGeo = makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.18, scaleY: 1.25, scaleZ: 0.72, seed: 5 });
  const nasalCavity = markNamedPart(makeMesh('skull_nasal_cavity', nasalCavityGeo, matCavity, false));
  nasalCavity.position.set(0, L.skullY - 0.008 * S, 0.308 * S);
  animGroup.add(nasalCavity);
  nasalCavityGeo.dispose();

  const nasalBridgeGeo = makeTaperedTube(
    [
      [0, L.skullY + 0.118 * S, 0.115 * S],
      [0, L.skullY + 0.096 * S, 0.205 * S],
      [0, L.skullY + 0.062 * S, 0.285 * S],
      [0, L.skullY + 0.044 * S, 0.324 * S]
    ],
    [0.036 * S, 0.032 * S, 0.026 * S, 0.018 * S],
    10, 8, { profile: 'd_trim', aspect: 0.78, normalHint: [0, 1, 0] }
  );
  animGroup.add(makeMesh('skull_nasal_bridge', nasalBridgeGeo, matBone));
  nasalBridgeGeo.dispose();

  // Twin recessed orbital cavities, heavy supraorbital brow ridges & flared zygomatic arches
  const orbitCavityGeo = makeSmoothBlob(0.056 * S, { wSeg: 12, hSeg: 10, amp: 0.03, scaleX: 0.72, scaleY: 1.02, scaleZ: 1.05, seed: 9 });
  const canineSocketGeo = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.85, scaleY: 1.18, scaleZ: 1.22, seed: 13 });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';

    const orbit = makeMesh(`skull_orbit_cavity_${tag}`, orbitCavityGeo, matCavity, false);
    orbit.position.set(sx * L.orbitX, L.orbitY, L.orbitZ);
    orbit.rotation.y = sx * 0.38;
    animGroup.add(orbit);

    // Supraorbital brow arch
    const browGeo = makeTaperedTube(
      [
        [sx * 0.062 * S, L.skullY + 0.106 * S, 0.155 * S],
        [sx * 0.132 * S, L.skullY + 0.102 * S, 0.125 * S],
        [sx * 0.158 * S, L.skullY + 0.072 * S, 0.055 * S],
        [sx * 0.135 * S, L.skullY + 0.046 * S, 0.005 * S]
      ],
      [0.020 * S, 0.026 * S, 0.022 * S, 0.016 * S],
      10, 8, { profile: 'round' }
    );
    animGroup.add(makeMesh(`skull_brow_ridge_${tag}`, browGeo, matBone));
    browGeo.dispose();

    // Sweeping zygomatic arch (cheekbone) enclosing temporal fenestra
    const zygoGeo = makeTaperedTube(
      [
        [sx * 0.108 * S, L.skullY - 0.018 * S, -0.188 * S],
        [sx * 0.192 * S, L.skullY - 0.028 * S, -0.115 * S],
        [sx * 0.214 * S, L.skullY - 0.016 * S, -0.012 * S],
        [sx * 0.184 * S, L.skullY - 0.004 * S, 0.088 * S],
        [sx * 0.132 * S, L.skullY - 0.014 * S, 0.165 * S]
      ],
      [0.024 * S, 0.028 * S, 0.030 * S, 0.028 * S, 0.024 * S],
      14, 8, { profile: 'd_trim', aspect: 1.32, normalHint: [0, 1, 0] }
    );
    animGroup.add(markNamedPart(makeMesh(`skull_zygomatic_${tag}`, zygoGeo, matBone)));
    zygoGeo.dispose();

    // Maxillary canine boss (alveolar collar) gripping the huge saber root
    const boss = makeMesh(`skull_canine_boss_${tag}`, canineSocketGeo, matBone);
    boss.position.set(sx * L.fangRootX, L.fangRootY + 0.026 * S, L.fangRootZ);
    animGroup.add(boss);

    // Hero Sabertooth Upper Canine (curved scimitar blade profile)
    const fangPts = [
      [sx * L.fangRootX, L.fangRootY + 0.032 * S, L.fangRootZ + 0.004 * S],
      [sx * (L.fangRootX + 0.006 * S), L.fangRootY - L.fangLen * 0.26, L.fangRootZ + 0.008 * S],
      [sx * (L.fangRootX + 0.004 * S), L.fangRootY - L.fangLen * 0.56, L.fangRootZ - 0.010 * S],
      [sx * (L.fangRootX - 0.004 * S), L.fangRootY - L.fangLen * 0.82, L.fangRootZ - 0.042 * S],
      [sx * (L.fangRootX - 0.010 * S), L.fangRootY - L.fangLen, L.fangRootZ - 0.076 * S]
    ];
    const fangRadii = [0.026 * S, 0.024 * S, 0.019 * S, 0.011 * S, 0.0025 * S];
    const fangGeo = makeTaperedTube(fangPts, fangRadii, 16, 10, {
      profile: 'blade_lock', aspect: 1.85, normalHint: [0, 0, 1]
    });
    animGroup.add(markNamedPart(makeMesh(`skull_saber_fang_${tag}`, fangGeo, matFang)));
    fangGeo.dispose();

    // Upper carnassial molars (2 per side)
    for (const [mIdx, mz, mr, mh] of [[1, 0.145 * S, 0.018 * S, 0.042 * S], [2, 0.095 * S, 0.015 * S, 0.032 * S]]) {
      const molarGeo = makeTaperedTube(
        [[sx * 0.088 * S, L.skullY - 0.032 * S, mz], [sx * 0.086 * S, L.skullY - 0.032 * S - mh, mz - 0.006 * S]],
        [mr, mr * 0.22], 6, 8, { profile: 'd_trim', aspect: 1.45, normalHint: [0, 0, 1] }
      );
      animGroup.add(makeMesh(`skull_upper_molar_${tag}_${mIdx}`, molarGeo, matFang));
      molarGeo.dispose();
    }
  }
  orbitCavityGeo.dispose();
  canineSocketGeo.dispose();

  // 6 Upper incisors across the premaxilla arc
  for (let i = 0; i < 6; i++) {
    const t = (i / 5) - 0.5;
    const ix = t * 0.118 * S;
    const iz = 0.326 * S - t * t * 0.085 * S;
    const iLen = (0.036 + (0.5 - Math.abs(t)) * 0.014) * S;
    const incGeo = makeTaperedTube(
      [[ix, L.skullY - 0.036 * S, iz], [ix * 0.96, L.skullY - 0.036 * S - iLen, iz + 0.006 * S]],
      [0.0095 * S, 0.0025 * S], 5, 6
    );
    animGroup.add(makeMesh(`skull_upper_incisor_${i + 1}`, incGeo, matFang));
    incGeo.dispose();
  }

  // Hero Asymmetry: Brass collector staple clasp across right parietal fracture + left museum brass tag ring
  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.8));
  for (const [si, sz, sy] of [[1, -0.145 * S, 0.112 * S], [2, -0.095 * S, 0.118 * S]]) {
    const staple = makeMesh(`skull_repair_clasp_${si}`, stapleGeo, matBrass);
    staple.position.set(-0.078 * S, L.skullY + sy, sz);
    staple.rotation.set(0.18, 0.25, -0.58);
    animGroup.add(staple);
  }
  stapleGeo.dispose();

  const tagRing = makeMesh('skull_museum_tag_ring', new THREE.TorusGeometry(0.018 * S, 0.004 * S, 6, 12), matBrass);
  tagRing.position.set(0.214 * S, L.skullY - 0.036 * S, -0.012 * S);
  tagRing.rotation.y = Math.PI * 0.5;
  animGroup.add(tagRing);

  // 2. Articulated Lower Jaw / Mandible (jaw_pivot -> jaw_open_offset)
  const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', animGroup, [0, L.jawHingeY, L.jawHingeZ], {
    role: 'jaw_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 52] },
    defaultOpenRatio: jawOpen
  }));
  const jawOffset = makeOffsetGroup(jawPivot, 'jaw_open_offset', { rot: [jawOpen * 0.80, 0, 0] });

  // Mandibular symphysis (chunky Smilodon chin block)
  const chinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.128 * S, 0.072 * S, 0.068 * S, 0.018 * S, 2, 2.35, 0.88));
  const chinMesh = markNamedPart(makeMesh('jaw_chin_symphysis', chinGeo, matBone));
  chinMesh.position.set(0, -0.062 * S, 0.342 * S);
  jawOffset.add(chinMesh);
  chinGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';

    // Mandibular ramus sweeping cleanly inside the upper saber canines (x <= 0.070 * S)
    const ramusGeo = makeTaperedTube(
      [
        [sx * 0.104 * S, 0.002 * S, 0.000],
        [sx * 0.094 * S, -0.036 * S, 0.078 * S],
        [sx * 0.076 * S, -0.058 * S, 0.185 * S],
        [sx * 0.064 * S, -0.064 * S, 0.285 * S],
        [sx * 0.044 * S, -0.062 * S, 0.348 * S]
      ],
      [0.022 * S, 0.028 * S, 0.026 * S, 0.024 * S, 0.020 * S],
      14, 8, { profile: 'd_trim', aspect: 1.48, normalHint: [0, 1, 0] }
    );
    jawOffset.add(markNamedPart(makeMesh(`jaw_ramus_${tag}`, ramusGeo, matBone)));
    ramusGeo.dispose();

    // Coronoid process rising behind the orbit
    const coroGeo = makeTaperedTube(
      [
        [sx * 0.096 * S, -0.018 * S, 0.042 * S],
        [sx * 0.092 * S, 0.032 * S, 0.048 * S],
        [sx * 0.088 * S, 0.068 * S, 0.026 * S]
      ],
      [0.022 * S, 0.018 * S, 0.009 * S],
      8, 8, { profile: 'd_trim', aspect: 1.4, normalHint: [0, 0, 1] }
    );
    jawOffset.add(makeMesh(`jaw_coronoid_${tag}`, coroGeo, matBone));
    coroGeo.dispose();

    // Lower canine tooth (modest Smilodon lower canine)
    const lowCanineGeo = makeTaperedTube(
      [
        [sx * 0.056 * S, -0.038 * S, 0.326 * S],
        [sx * 0.058 * S, 0.014 * S, 0.336 * S]
      ],
      [0.012 * S, 0.0025 * S], 6, 8
    );
    jawOffset.add(makeMesh(`jaw_lower_canine_${tag}`, lowCanineGeo, matFang));
    lowCanineGeo.dispose();

    // Lower carnassial teeth
    for (const [mIdx, mz, mh] of [[1, 0.238 * S, 0.032 * S], [2, 0.188 * S, 0.026 * S]]) {
      const lMolarGeo = makeTaperedTube(
        [[sx * 0.068 * S, -0.042 * S, mz], [sx * 0.068 * S, -0.042 * S + mh, mz]],
        [0.014 * S, 0.0035 * S], 5, 6, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1] }
      );
      jawOffset.add(makeMesh(`jaw_lower_molar_${tag}_${mIdx}`, lMolarGeo, matFang));
      lMolarGeo.dispose();
    }
  }

  // 4 Lower incisors
  for (let i = 0; i < 4; i++) {
    const t = (i / 3) - 0.5;
    const ix = t * 0.064 * S;
    const iz = 0.354 * S - t * t * 0.024 * S;
    const lIncGeo = makeTaperedTube(
      [[ix, -0.038 * S, iz], [ix, -0.006 * S, iz + 0.008 * S]],
      [0.0075 * S, 0.002 * S], 4, 6
    );
    jawOffset.add(makeMesh(`jaw_lower_incisor_${i + 1}`, lIncGeo, matFang));
    lIncGeo.dispose();
  }

  // 3. Arcane Eye-Socket Embers & Forehead Rune Core (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.orbitY, L.orbitZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.65 }
  }));
  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  for (const sx of [-1, 1]) {
    const ember = makeMesh(`skull_eye_ember_${sx > 0 ? 'l' : 'r'}`, emberGeo, matGlow, false);
    ember.position.set(sx * (L.orbitX - 0.008 * S), 0, 0.012 * S);
    ember.rotation.set(0.35, sx * 0.5, 0.25);
    corePivot.add(ember);
  }
  emberGeo.dispose();

  const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const foreheadRune = makeMesh('skull_forehead_rune', runeGeo, matGlow, false);
  foreheadRune.position.set(0, 0.088 * S, 0.032 * S);
  foreheadRune.scale.set(0.75, 1.35, 0.45);
  corePivot.add(foreheadRune);
  runeGeo.dispose();

  // 4. Structure Knob Branch: Museum Plinth + Brass Cradle vs. Low Grounded Fossil Stone Cushion
  if (hasPedestal) {
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, 2.35, 0.94));
    const plinthMesh = markNamedPart(makeMesh('plinth_base', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.014 * S, 2, 2.35, 0.95));
    const deckMesh = markNamedPart(makeMesh('plinth_upper_deck', deckGeo, matPlinth));
    deckMesh.position.set(0, L.footH + L.plinthH + L.deckH * 0.5, 0);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    // 4 Corner brass feet & decorative corner studs
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.footH + 0.008 * S, 0.085 * S, 0.012 * S, 1, 2.6));
    const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
        foot.position.set(sx * (L.plinthW * 0.5 - 0.055 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.055 * S));
        animGroup.add(foot);

        const stud = makeMesh(`plinth_deck_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
        stud.position.set(sx * (L.deckW * 0.5 - 0.036 * S), L.deckTopY + 0.004 * S, sz * (L.deckD * 0.5 - 0.036 * S));
        animGroup.add(stud);
      }
    }
    footGeo.dispose();
    studGeo.dispose();

    // Brass mounting flange + twin structural support rods bridging plinth deck to skull base
    const flangeGeo = makeRoundedBox(0.18 * S, 0.020 * S, 0.24 * S, 0.008 * S, 1, 2.5);
    const flange = makeMesh('plinth_brass_flange', flangeGeo, matBrass);
    flange.position.set(0, L.deckTopY + 0.006 * S, -0.095 * S);
    animGroup.add(flange);
    flangeGeo.dispose();

    // Rear main support post into occipital base
    makeStrutBetween(
      'mount_rod_rear',
      [0, L.deckTopY, -0.155 * S],
      [0, L.skullY - 0.042 * S, -0.185 * S],
      [0.019 * S, 0.015 * S],
      matBrass,
      { embedA: 0.018 * S, embedB: 0.032 * S, radialSeg: 10, parent: animGroup }
    );
    // Forward diagonal stabilizing rod into cranial base (clear of jaw sweep)
    makeStrutBetween(
      'mount_rod_mid',
      [0, L.deckTopY, -0.055 * S],
      [0, L.skullY - 0.036 * S, -0.045 * S],
      [0.015 * S, 0.012 * S],
      matBrass,
      { embedA: 0.018 * S, embedB: 0.032 * S, radialSeg: 10, parent: animGroup }
    );

    // Sculpted brass collar ring at the occipital cradle junction
    const collarGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 14);
    const collar = makeMesh('mount_cradle_collar', collarGeo, matBrass);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(0, L.deckTopY + (L.skullY - L.deckTopY) * 0.45, -0.168 * S);
    animGroup.add(collar);
    collarGeo.dispose();

    // Brass specimen nameplate decal on front plinth face
    const matPlaqueDecal = makeCanvasDecal('mat_plinth_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#332414';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F6DFAB';
      ctx2d.font = 'bold 26px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SMILODON', w * 0.5, h * 0.39, w - 34);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.fillText('FATALIS · PLEISTOCENE', w * 0.5, h * 0.72, w - 34);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.42 });

    mountSurfaceDecal('plinth_nameplate_decal', plinthMesh, matPlaqueDecal, [0.25 * S, 0.068 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  } else {
    // Grounded fossil stone cradle slab + twin bone-rest stone spurs supporting skull cleanly on y = 0
    const slabGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.24 * S, {
      wSeg: 12, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 1.15, scaleY: 0.22, scaleZ: 1.38, seed: 21
    })));
    const slabMesh = markNamedPart(makeMesh('fossil_stone_slab', slabGeo, matStone));
    slabMesh.position.set(0, 0.024 * S, -0.02 * S);
    animGroup.add(slabMesh);
    slabGeo.dispose();

    // Natural fossil matrix rock pillar supporting the cranium base
    makeStrutBetween(
      'fossil_matrix_pillar',
      [0, 0.024 * S, -0.145 * S],
      [0, L.skullY - 0.042 * S, -0.165 * S],
      [0.068 * S, 0.052 * S],
      matStone,
      { embedA: 0.020 * S, embedB: 0.036 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.skullY + 0.168 * S, -0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'hat']
  });
  addSocket('mouth_fx', jawOffset, [0, -0.015 * S, 0.24 * S], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_status']
  });
  addSocket('plinth_slot', animGroup, [0, L.deckTopY, 0.22 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_sabertooth_skull',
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