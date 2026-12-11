// Asset: wooden_ema_prayer_tag | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Traditional Japanese Shinto wooden wishing plaque with pitched eaves, braided musubi cord, painted torii decal, calligraphy reverse, and optional brass suzu bell & skinned silk tassel.

export const meta = {
  id: 'wooden_ema_prayer_tag',
  name: 'Wooden Ema Prayer Tag',
  pack: 'loot_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'shrine_charm', 'customizable_colorway'],
  sceneTags: ['ema', 'prayer_tag', 'shinto', 'shrine', 'wood', 'charm', 'feudal_japan', 'pickup', 'vinyl_chibi'],
  region: ['east_asia', 'japan'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of the wooden ema plaque for pickup, shrine rack hanging, or hand inspection'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hinoki_shrine',
      options: ['hinoki_shrine', 'vermilion_festival', 'midnight_kitsune']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plaqueWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.42,
      step: 0.02
    },
    hasBrassFittings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBellTassel: {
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
      label: 'Hinoki Shrine Ema',
      values: {
        colorway: 'hinoki_shrine',
        accentColor: '',
        plaqueWidth: 0.34,
        hasBrassFittings: true,
        hasBellTassel: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Plain Pocket Ema',
      values: {
        colorway: 'hinoki_shrine',
        accentColor: '',
        plaqueWidth: 0.26,
        hasBrassFittings: false,
        hasBellTassel: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Festival Ema',
      values: {
        colorway: 'vermilion_festival',
        accentColor: '',
        plaqueWidth: 0.42,
        hasBrassFittings: true,
        hasBellTassel: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Kitsune Spirit Ema',
      values: {
        colorway: 'midnight_kitsune',
        accentColor: '#00E5FF',
        plaqueWidth: 0.36,
        hasBrassFittings: true,
        hasBellTassel: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Festival Bell Plaque',
      values: {
        colorway: 'vermilion_festival',
        accentColor: '#FF9E2C',
        plaqueWidth: 0.38,
        hasBrassFittings: false,
        hasBellTassel: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'shinto_omamori_charm',
    'wooden_shrine_omikuji_box',
    'lacquered_sake_offerings_tray',
    'stone_kitsune_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    mountPivotAtLocal, makeBonePivot, registerJoint,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSkinnedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hinoki_shrine', 'vermilion_festival', 'midnight_kitsune'], 'hinoki_shrine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plaqueWidth = clamp(options.plaqueWidth, 0.26, 0.42, 0.34);
  const hasBrassFittings = options.hasBrassFittings !== undefined ? Boolean(options.hasBrassFittings) : true;
  const hasBellTassel = options.hasBellTassel !== undefined ? Boolean(options.hasBellTassel) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, plaqueWidth, hasBrassFittings, hasBellTassel, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'midnight_kitsune' ? 'legendary' : colorway === 'vermilion_festival' ? 'epic' : 'rare'
  });

  const PALETTES = {
    hinoki_shrine: {
      wood: '#C89B65',
      eave: '#7A4E2A',
      cord: '#C93B4B',
      brass: '#D4A24C',
      dark: '#35261C',
      gem: '#FF9E2C',
      decalBg: '#F6E8CC',
      decalInk: '#3A2618',
      decalRed: '#C93B4B'
    },
    vermilion_festival: {
      wood: '#B87E48',
      eave: '#A82A32',
      cord: '#E03E4E',
      brass: '#E6B84C',
      dark: '#38221A',
      gem: '#FF3B6B',
      decalBg: '#FFF3DC',
      decalInk: '#361E16',
      decalRed: '#D42E3A'
    },
    midnight_kitsune: {
      wood: '#6D5242',
      eave: '#2F3647',
      cord: '#9E3254',
      brass: '#C9A86A',
      dark: '#222630',
      gem: '#00E5FF',
      decalBg: '#E9DFCE',
      decalInk: '#252B3B',
      decalRed: '#B83350'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hinoki_shrine;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const W = plaqueWidth * S;
  const eaveH = 0.205 * S;
  const peakH = 0.292 * S;
  const plaqueD = 0.042 * S;
  const plaqueBevel = 0.006 * S;
  const halfD = plaqueD * 0.5 + plaqueBevel;
  const footH = 0.014 * S;
  const eyeletY = footH + peakH - 0.036 * S;
  const gemY = footH + eaveH + 0.008 * S;
  const knotY = footH + peakH + 0.034 * S;
  const loopTopY = footH + peakH + 0.145 * S;
  const rEyelet = 0.014 * S;
  const rCord = 0.0075 * S;
  const rBell = 0.023 * S;
  const rGem = 0.015 * S;
  const bellX = W * 0.5 + 0.040 * S;
  const bellY = footH + eaveH - 0.044 * S;
  const tasselTopY = bellY - rBell - 0.008 * S;

  const L = strictLayout({
    S, W, eaveH, peakH, plaqueD, plaqueBevel, halfD, footH,
    eyeletY, gemY, knotY, loopTopY,
    rEyelet, rCord, rBell, rGem, bellX, bellY, tasselTopY,
    hasBrassFittings, hasBellTassel
  });

  const matWood = makeMat('mat_ema_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matEave = makeMat('mat_ema_eave', 'wood_natural', {
    color: pal.eave, roughness: 0.62, metalness: 0.04
  });
  const matCord = makeMat('mat_ema_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_ema_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_ema_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.04
  });
  const matGem = makeMat('mat_ema_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hinoki_shrine;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_ema_wood) matByName.mat_ema_wood.color.set(p.wood);
    if (matByName.mat_ema_eave) matByName.mat_ema_eave.color.set(p.eave);
    if (matByName.mat_ema_cord) matByName.mat_ema_cord.color.set(p.cord);
    if (matByName.mat_ema_brass) matByName.mat_ema_brass.color.set(p.brass);
    if (matByName.mat_ema_dark) matByName.mat_ema_dark.color.set(p.dark);
    if (matByName.mat_ema_gem) {
      matByName.mat_ema_gem.color.set(gHex);
      setDayEmissive(matByName.mat_ema_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_ema_gem, gHex, 1.45);
    }
  });

  // Primary: Pentagonal beveled cedar ema plaque
  const plaquePts = [
    [-L.W * 0.5, 0],
    [L.W * 0.5, 0],
    [L.W * 0.5, L.eaveH],
    [0, L.peakH],
    [-L.W * 0.5, L.eaveH]
  ];
  const plaqueGeo = makeBeveledExtrude(plaquePts, L.plaqueD, L.plaqueBevel, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2, smoothBevel: true
  });
  const plaqueMesh = markNamedPart(makeMesh('ema_wood_plaque', plaqueGeo, matWood));
  plaqueMesh.position.set(0, L.footH, 0);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  // Bottom sculpted rest pads for grounded vinyl_chibi stance
  const footGeo = makeRoundedBox(0.068 * S, L.footH + 0.008 * S, L.plaqueD + 0.016 * S, 0.006 * S, 2, 2.35);
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const foot = makeMesh(`ema_base_foot_${sideTag}`, footGeo, matEave);
    foot.position.set(sx * (L.W * 0.30), (L.footH + 0.008 * S) * 0.5, 0);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Secondary: Pitched gable roof eaves & central ridge cap
  const slopeDx = L.W * 0.5;
  const slopeDy = L.peakH - L.eaveH;
  const slopeLen = Math.hypot(slopeDx, slopeDy) + 0.022 * S;
  const slopeAng = Math.atan2(slopeDy, slopeDx);
  const eaveGeo = bakeConvexEdgeHighlight(makeRoundedBox(slopeLen, 0.020 * S, L.plaqueD + 0.024 * S, 0.005 * S, 2, 2.45));
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const eave = markNamedPart(makeMesh(`ema_roof_eave_${sideTag}`, eaveGeo, matEave));
    eave.position.set(sx * (L.W * 0.255), L.footH + (L.peakH + L.eaveH) * 0.5 + 0.010 * S, 0);
    eave.rotation.z = -sx * slopeAng;
    animGroup.add(eave);
  }
  eaveGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.024 * S, L.plaqueD + 0.032 * S, 0.006 * S, 2, 2.4));
  const ridgeCap = markNamedPart(makeMesh('ema_ridge_cap', ridgeGeo, matBrass));
  ridgeCap.position.set(0, L.footH + L.peakH + 0.013 * S, 0);
  animGroup.add(ridgeCap);
  ridgeGeo.dispose();

  // Eyelet grommet rings & dark bore hole
  const grommetGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rEyelet, 0.0045 * S, 8, 16));
  for (const [fTag, sz] of [['f', 1], ['b', -1]]) {
    const ring = makeMesh(`ema_eyelet_ring_${fTag}`, grommetGeo, matBrass);
    ring.position.set(0, L.eyeletY, sz * (L.halfD + 0.002 * S));
    animGroup.add(ring);
  }
  grommetGeo.dispose();

  const boreGeo = new THREE.CylinderGeometry(L.rEyelet * 0.72, L.rEyelet * 0.72, L.halfD * 2 + 0.002 * S, 10);
  boreGeo.rotateX(Math.PI * 0.5);
  const boreMesh = makeMesh('ema_eyelet_bore', boreGeo, matDark, false);
  boreMesh.position.set(0, L.eyeletY, 0);
  animGroup.add(boreMesh);
  boreGeo.dispose();

  // Sacred spirit gem inside core_pivot (localized emissive focal point)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.gemY, L.halfD + 0.008 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const bezelGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rGem * 1.12, 0.0042 * S, 8, 14));
  const bezelMesh = makeMesh('ema_gem_bezel', bezelGeo, matBrass);
  corePivot.add(bezelMesh);
  bezelGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const gemMesh = markNamedPart(makeMesh('ema_spirit_gem', gemGeo, matGem, false));
  gemMesh.scale.set(1.0, 1.0, 0.58);
  gemMesh.position.set(0, 0, 0.004 * S);
  corePivot.add(gemMesh);
  gemGeo.dispose();

  // Braided hanging cord loop & decorative Japanese musubi bow knot
  const cordLoopPts = [
    [0, L.eyeletY, L.halfD * 0.45],
    [-0.012 * S, L.knotY - 0.012 * S, 0.010 * S],
    [-0.036 * S, L.knotY + 0.056 * S, 0.004 * S],
    [-0.022 * S, L.loopTopY, 0],
    [0, L.loopTopY + 0.010 * S, 0],
    [0.022 * S, L.loopTopY, 0],
    [0.036 * S, L.knotY + 0.056 * S, -0.004 * S],
    [0.012 * S, L.knotY - 0.012 * S, -0.010 * S],
    [0, L.eyeletY, -L.halfD * 0.45]
  ];
  const cordLoopGeo = makeTaperedTube(cordLoopPts, L.rCord, 20, 8, { profile: 'round' });
  const cordLoopMesh = markNamedPart(makeMesh('ema_cord_loop', cordLoopGeo, matCord));
  animGroup.add(cordLoopMesh);
  cordLoopGeo.dispose();

  const knotCenterGeo = makeRoundedBox(0.030 * S, 0.024 * S, 0.028 * S, 0.009 * S, 2, 2.2);
  const knotCenter = markNamedPart(makeMesh('ema_musubi_knot', knotCenterGeo, matCord));
  knotCenter.position.set(0, L.knotY, 0);
  animGroup.add(knotCenter);
  knotCenterGeo.dispose();

  const bowLoopGeo = new THREE.TorusGeometry(0.020 * S, L.rCord * 0.92, 8, 14);
  for (const [bTag, sx] of [['l', -1], ['r', 1]]) {
    const bow = makeMesh(`ema_knot_bow_${bTag}`, bowLoopGeo, matCord);
    bow.position.set(sx * 0.024 * S, L.knotY + 0.002 * S, 0);
    bow.rotation.set(0.18, sx * 0.25, sx * 0.28);
    bow.scale.set(1.15, 0.78, 0.85);
    animGroup.add(bow);

    const tailPts = [
      [sx * 0.010 * S, L.knotY - 0.004 * S, 0.008 * S],
      [sx * 0.024 * S, L.knotY - 0.024 * S, 0.014 * S],
      [sx * 0.032 * S, L.knotY - 0.044 * S, 0.018 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [L.rCord * 0.85, L.rCord * 0.78, L.rCord * 0.55], 8, 6);
    animGroup.add(makeMesh(`ema_knot_tail_${bTag}`, tailGeo, matCord));
    tailGeo.dispose();
  }
  bowLoopGeo.dispose();

  // Optional Structure 1: Decorative brass corner brackets, rivets & eave finials
  if (L.hasBrassFittings) {
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, L.plaqueD + 0.020 * S, 0.006 * S, 2, 2.6));
    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, L.plaqueD + 0.028 * S, 0.005 * S, 2, 2.5));

    for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
      const bracket = makeMesh(`ema_corner_clasp_${sideTag}`, cornerGeo, matBrass);
      bracket.position.set(sx * (L.W * 0.5 - 0.016 * S), L.footH + 0.020 * S, 0);
      animGroup.add(bracket);

      for (const [fTag, sz] of [['f', 1], ['b', -1]]) {
        const rivet = makeMesh(`ema_corner_rivet_${sideTag}_${fTag}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.W * 0.5 - 0.018 * S), L.footH + 0.022 * S, sz * (L.halfD + 0.006 * S));
        animGroup.add(rivet);
      }

      const finial = makeMesh(`ema_eave_finial_${sideTag}`, finialGeo, matBrass);
      finial.position.set(sx * (L.W * 0.5 + 0.004 * S), L.footH + L.eaveH + 0.008 * S, 0);
      finial.rotation.z = -sx * slopeAng;
      animGroup.add(finial);
    }
    cornerGeo.dispose();
    rivetGeo.dispose();
    finialGeo.dispose();
  }

  // Optional Structure 2: Asymmetric hanging brass suzu bell & skinned silk tassel
  if (L.hasBellTassel) {
    const hookGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 8, 12));
    const hook = makeMesh('ema_eave_hook', hookGeo, matBrass);
    hook.position.set(L.W * 0.5 + 0.006 * S, L.footH + L.eaveH - 0.006 * S, 0);
    animGroup.add(hook);
    hookGeo.dispose();

    const bellCordPts = [
      [L.W * 0.5 + 0.010 * S, L.footH + L.eaveH - 0.008 * S, 0],
      [L.bellX, L.footH + L.eaveH - 0.014 * S, 0],
      [L.bellX, L.bellY + L.rBell * 0.85, 0]
    ];
    const bellCordGeo = makeTaperedTube(bellCordPts, 0.0045 * S, 8, 6);
    animGroup.add(makeMesh('ema_bell_cord', bellCordGeo, matCord));
    bellCordGeo.dispose();

    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -L.rBell],
      [L.rBell * 0.65, -L.rBell * 0.82],
      [L.rBell, -L.rBell * 0.12],
      [L.rBell * 1.10, 0],
      [L.rBell, L.rBell * 0.12],
      [L.rBell * 0.72, L.rBell * 0.82],
      [L.rBell * 0.28, L.rBell],
      [0, L.rBell]
    ], 14));
    const bellMesh = markNamedPart(makeMesh('ema_suzu_bell', bellGeo, matBrass));
    bellMesh.position.set(L.bellX, L.bellY, 0);
    animGroup.add(bellMesh);
    bellGeo.dispose();

    const slitGeo = makeRoundedBox(L.rBell * 1.55, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    const slitMesh = makeMesh('ema_bell_slit', slitGeo, matDark, false);
    slitMesh.position.set(L.bellX, L.bellY - L.rBell * 0.72, L.rBell * 0.52);
    animGroup.add(slitMesh);
    slitGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [L.bellX, L.tasselTopY, 0], {
      role: 'cloth_root',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-30, 30], z: [-30, 30] }
    }));

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.008 * S],
      [0.011 * S, 0.008 * S],
      [0.013 * S, -0.008 * S],
      [0, -0.008 * S]
    ], 12));
    const capMesh = makeMesh('ema_tassel_cap', capGeo, matBrass);
    tasselPivot.add(capMesh);
    capGeo.dispose();

    const tasselLen = 0.088 * S;
    const tasselPts = [
      [0, -0.006 * S, 0],
      [0.002 * S, -tasselLen * 0.35, 0.002 * S],
      [0.004 * S, -tasselLen * 0.70, 0.003 * S],
      [0.005 * S, -tasselLen, 0.004 * S]
    ];
    const tasselRig = makeSkinnedTube('ema_silk_tassel', tasselPts, [0.009 * S, 0.012 * S, 0.014 * S, 0.011 * S], matCord, {
      boneCount: 3,
      bonePrefix: 'tassel',
      parent: tasselPivot,
      pinRoot: true,
      tubularSeg: 12,
      radialSeg: 8
    });
    for (let i = 0; i < tasselRig.bones.length; i++) {
      registerJoint(tasselRig.bones[i], {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-25, 25], z: [-25, 25] }
      });
    }
  }

  // Tertiary: High-resolution front shrine art & back calligraphy decals
  const matFrontDecal = makeCanvasDecal('mat_ema_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);

    // Double vermilion & gold frame
    ctx2d.strokeStyle = pal.decalRed;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    // Rising sun disc
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, h * 0.24, 0, Math.PI * 2);
    ctx2d.fill();

    // Traditional Torii gate silhouette
    ctx2d.fillStyle = pal.decalRed;
    ctx2d.fillRect(w * 0.24, h * 0.30, w * 0.52, h * 0.07);
    ctx2d.fillRect(w * 0.29, h * 0.42, w * 0.42, h * 0.05);
    ctx2d.fillRect(w * 0.34, h * 0.34, w * 0.06, h * 0.44);
    ctx2d.fillRect(w * 0.60, h * 0.34, w * 0.06, h * 0.44);
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.fillRect(w * 0.23, h * 0.28, w * 0.54, h * 0.03);
    ctx2d.fillRect(w * 0.46, h * 0.36, w * 0.08, h * 0.07);

    // Sakura petals accent
    ctx2d.fillStyle = '#FF8FA3';
    for (const [px, py, pr] of [[0.18, 0.28, 10], [0.82, 0.34, 11], [0.22, 0.72, 9], [0.79, 0.68, 10]]) {
      ctx2d.beginPath();
      ctx2d.arc(w * px, h * py, pr, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // Bottom calligraphy banner
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SHINTO EMA', w * 0.5, h * 0.84, w - 80);
  }, { width: 512, height: 320, roughness: 0.70, metalness: 0.04 });

  const decalOffsetY = (0.104 * S) - (L.peakH * 0.5);
  mountSurfaceDecal('ema_front_art_decal', plaqueMesh, matFrontDecal, [L.W * 0.78, L.eaveH * 0.72], {
    face: '+z',
    offsetUV: [0, decalOffsetY],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_ema_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);

    // Subtle vertical calligraphy guide lines
    ctx2d.strokeStyle = 'rgba(80, 56, 36, 0.25)';
    ctx2d.lineWidth = 2;
    for (let i = 1; i <= 5; i++) {
      const lx = (w * i) / 6;
      ctx2d.beginPath();
      ctx2d.moveTo(lx, 36);
      ctx2d.lineTo(lx, h - 36);
      ctx2d.stroke();
    }

    // Brush-stroke prayer inscription
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.font = 'bold 30px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PEACE & FORTUNE', w * 0.52, h * 0.34, w - 96);
    ctx2d.font = '24px serif';
    ctx2d.fillText('SAFE JOURNEY', w * 0.52, h * 0.56, w - 96);
    ctx2d.fillText('GOOD HEALTH', w * 0.52, h * 0.74, w - 96);

    // Traditional vermilion hanko stamp seal
    ctx2d.strokeStyle = pal.decalRed;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(44, h - 104, 58, 58);
    ctx2d.fillStyle = pal.decalRed;
    ctx2d.font = 'bold 26px serif';
    ctx2d.fillText('福', 73, h - 74, 48);
  }, { width: 512, height: 320, roughness: 0.74, metalness: 0.02 });

  mountSurfaceDecal('ema_back_wish_decal', plaqueMesh, matBackDecal, [L.W * 0.78, L.eaveH * 0.72], {
    face: '-z',
    offsetUV: [0, decalOffsetY],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Sockets & Analytical Collider
  addSocket('pickup_center', animGroup, [0, L.footH + L.peakH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_ema_plaque',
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