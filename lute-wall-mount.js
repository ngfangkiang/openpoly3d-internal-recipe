// Asset: lute_wall_mount | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted heraldic plaque with brass cradle, optional flanking candle sconces, and stylized Renaissance lute.
// AlignMode: wall-back (+Z front, Z=0 rear mounting plane), static_diorama rig, vinyl_chibi proportions.

export const meta = {
  id: 'lute_wall_mount',
  name: 'Lute Wall Mount',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'decorative_prop', 'musical_instrument', 'customizable_colorway'],
  sceneTags: ['dungeon', 'tavern', 'bard', 'lute', 'wall_mount', 'instrument', 'medieval', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear flush mounting anchor on the plaque back face for wall attachment',
    instrument_cradle: 'Front brass yoke cradle where the lute neck rests or swaps with another prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_bard',
      options: ['royal_bard', 'tavern_oak', 'elven_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plaqueHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.72,
      max: 1.08,
      step: 0.04
    },
    hasLuteMounted: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWallSconces: {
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
      label: 'Royal Bard Lute Mount',
      values: { colorway: 'royal_bard', accentColor: '', plaqueHeight: 0.88, hasLuteMounted: true, hasWallSconces: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tavern Plaque',
      values: { colorway: 'tavern_oak', accentColor: '', plaqueHeight: 0.72, hasLuteMounted: true, hasWallSconces: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Elven Masterpiece',
      values: { colorway: 'elven_gilded', accentColor: '', plaqueHeight: 1.08, hasLuteMounted: true, hasWallSconces: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Candlelit Tavern Night',
      values: { colorway: 'royal_bard', accentColor: '#FF9E2C', plaqueHeight: 0.92, hasLuteMounted: true, hasWallSconces: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Wall Cradle',
      values: { colorway: 'tavern_oak', accentColor: '#00E5FF', plaqueHeight: 0.84, hasLuteMounted: false, hasWallSconces: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tavern_wooden_tankard',
    'wall_mounted_torch',
    'bard_lyre_stand',
    'medieval_shield_plaque'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_bard', 'tavern_oak', 'elven_gilded'], 'royal_bard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plaqueHeight = clamp(options.plaqueHeight, 0.72, 1.08, 0.88);
  const hasLuteMounted = options.hasLuteMounted !== undefined ? Boolean(options.hasLuteMounted) : true;
  const hasWallSconces = options.hasWallSconces !== undefined ? Boolean(options.hasWallSconces) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plaqueHeight, hasLuteMounted, hasWallSconces, nightMode, scale: scaleVal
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
    royal_bard: {
      plaque: '#5C3822', inlay: '#784B2E', spruce: '#E4C187', bowl: '#9E542B',
      ebony: '#2D211B', brass: '#D8A648', leather: '#4A2C1A', ribbon: '#C93B4B',
      ivory: '#F7EEDB', flame: '#FF9E2C'
    },
    tavern_oak: {
      plaque: '#6E4726', inlay: '#8C5E36', spruce: '#D9B277', bowl: '#874D28',
      ebony: '#382B22', brass: '#C49545', leather: '#5A3A22', ribbon: '#3B8C5A',
      ivory: '#EFE3CA', flame: '#FFB347'
    },
    elven_gilded: {
      plaque: '#47362B', inlay: '#644C3B', spruce: '#EFE0BE', bowl: '#B37A42',
      ebony: '#262328', brass: '#E8C15A', leather: '#3F2E26', ribbon: '#2F6FD6',
      ivory: '#FFF7E8', flame: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_bard;
  const flameHex = resolveHex(accentColor, pal.flame);
  const ribbonHex = resolveHex(accentColor, pal.ribbon);

  const S = scaleVal;
  const pH = plaqueHeight * S;
  const pW = pH * 0.56;
  const pD = 0.044 * S;
  const inlayD = 0.012 * S;
  const plaqueFrontZ = pD + inlayD;
  const neckYokeY = pH * 0.24;
  const bodyRestY = -pH * 0.27;
  const sconceY = pH * 0.08;
  const luteCenterZ = plaqueFrontZ + 0.095 * S;
  const bowlW = 0.28 * S;
  const bowlH = 0.36 * S;
  const bowlD = 0.135 * S;
  const bowlCenterY = -pH * 0.09;
  const neckLen = 0.25 * S;
  const neckWBot = 0.056 * S;
  const neckWTop = 0.042 * S;
  const neckD = 0.030 * S;
  const neckBotY = bowlCenterY + bowlH * 0.44;
  const neckTopY = neckBotY + neckLen;
  const pegboxLen = 0.112 * S;
  const soundboardZ = luteCenterZ + bowlD * 0.36;

  const L = strictLayout({
    S, pH, pW, pD, inlayD, plaqueFrontZ, neckYokeY, bodyRestY, sconceY,
    luteCenterZ, bowlW, bowlH, bowlD, bowlCenterY, neckLen, neckWBot, neckWTop,
    neckD, neckBotY, neckTopY, pegboxLen, soundboardZ,
    hasLuteMounted, hasWallSconces
  });

  const matPlaque = makeMat('mat_plaque_wood', 'wood_natural', {
    color: pal.plaque, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matInlay = makeMat('mat_plaque_inlay', 'wood_natural', {
    color: pal.inlay, roughness: 0.70, metalness: 0.02
  });
  const matSpruce = makeMat('mat_lute_spruce', 'wood_natural', {
    color: pal.spruce, roughness: 0.66, metalness: 0.02
  });
  const matBowl = makeMat('mat_lute_bowl', 'wood_natural', {
    color: pal.bowl, roughness: 0.50, metalness: 0.03
  });
  const matEbony = makeMat('mat_ebony_trim', 'secondary_trim', {
    color: pal.ebony, roughness: 0.62, metalness: 0.04, microKind: 'wood'
  });
  const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_leather_pad', 'secondary_trim', {
    color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather'
  });
  const matRibbon = makeMat('mat_ribbon_cloth', 'cloth_accent', {
    color: ribbonHex, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matIvory = makeMat('mat_bone_ivory', 'primary_surface', {
    color: pal.ivory, roughness: 0.44, metalness: 0.02
  });
  const matFlame = makeMat('mat_sconce_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.10,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_bard;
    const fHex = rHex(applied.accentColor, p.flame);
    const rCol = rHex(applied.accentColor, p.ribbon);
    if (matByName.mat_plaque_wood) matByName.mat_plaque_wood.color.set(p.plaque);
    if (matByName.mat_plaque_inlay) matByName.mat_plaque_inlay.color.set(p.inlay);
    if (matByName.mat_lute_spruce) matByName.mat_lute_spruce.color.set(p.spruce);
    if (matByName.mat_lute_bowl) matByName.mat_lute_bowl.color.set(p.bowl);
    if (matByName.mat_ebony_trim) matByName.mat_ebony_trim.color.set(p.ebony);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
    if (matByName.mat_leather_pad) matByName.mat_leather_pad.color.set(p.leather);
    if (matByName.mat_ribbon_cloth) matByName.mat_ribbon_cloth.color.set(rCol);
    if (matByName.mat_bone_ivory) matByName.mat_bone_ivory.color.set(p.ivory);
    if (matByName.mat_sconce_flame) {
      matByName.mat_sconce_flame.color.set(fHex);
      setDayEmissive(matByName.mat_sconce_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_sconce_flame, fHex, 1.50);
    }
  });

  // 1. Heraldic Wooden Wall Plaque (back face sits at z = 0)
  const hw = L.pW * 0.5;
  const hh = L.pH * 0.5;
  const shieldPts = [
    [0, hh],
    [hw * 0.62, hh * 0.94],
    [hw, hh * 0.72],
    [hw * 0.94, hh * 0.14],
    [hw * 0.84, -hh * 0.36],
    [hw * 0.52, -hh * 0.78],
    [0, -hh],
    [-hw * 0.52, -hh * 0.78],
    [-hw * 0.84, -hh * 0.36],
    [-hw * 0.94, hh * 0.14],
    [-hw, hh * 0.72],
    [-hw * 0.62, hh * 0.94]
  ];
  const plaqueGeo = makeBeveledExtrude(shieldPts, L.pD, 0.010 * S, {
    axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
  });
  const plaqueMesh = markNamedPart(makeMesh('wall_plaque_base', plaqueGeo, matPlaque));
  plaqueMesh.position.set(0, 0, L.pD * 0.5);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const inlayPts = shieldPts.map(([x, y]) => [x * 0.84, y * 0.86]);
  const inlayGeo = makeBeveledExtrude(inlayPts, L.inlayD, 0.005 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  });
  const inlayMesh = markNamedPart(makeMesh('wall_plaque_inlay', inlayGeo, matInlay));
  inlayMesh.position.set(0, 0, L.pD + L.inlayD * 0.5 - 0.002 * S);
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  // Rear mounting hardware for back_34 polish
  const rearBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pW * 0.36, 0.068 * S, 0.010 * S, 0.004 * S, 1, 2.8));
  for (const [bIdx, by] of [[1, hh * 0.42], [2, -hh * 0.38]]) {
    const rb = makeMesh(`plaque_rear_cleat_${bIdx}`, rearBracketGeo, matBrass);
    rb.position.set(0, by, 0.005 * S);
    animGroup.add(rb);
  }
  rearBracketGeo.dispose();

  // Perimeter chunky brass rivets & top/bottom heraldic finials
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const rivetCoords = [
    [-hw * 0.72, hh * 0.62], [hw * 0.72, hh * 0.62],
    [-hw * 0.74, -hh * 0.24], [hw * 0.74, -hh * 0.24],
    [-hw * 0.40, -hh * 0.68], [hw * 0.40, -hh * 0.68]
  ];
  for (const [idx, [rx, ry]] of rivetCoords.entries()) {
    const riv = makeMesh(`plaque_rivet_${idx + 1}`, rivetGeo, matBrass);
    riv.scale.set(1, 1, 0.65);
    riv.position.set(rx, ry, L.pD + 0.004 * S);
    animGroup.add(riv);
  }
  rivetGeo.dispose();

  const crestPts = [
    [0, 0.062 * S], [0.032 * S, 0.036 * S], [0.058 * S, 0.044 * S],
    [0.042 * S, 0.002 * S], [0.022 * S, -0.022 * S], [-0.022 * S, -0.022 * S],
    [-0.042 * S, 0.002 * S], [-0.058 * S, 0.044 * S], [-0.032 * S, 0.036 * S]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.022 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const crestMesh = markNamedPart(makeMesh('plaque_top_crest', crestGeo, matBrass));
  crestMesh.position.set(0, hh - 0.006 * S, L.pD * 0.58);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const bottomCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.042 * S], [0.014 * S, -0.032 * S], [0.024 * S, -0.012 * S], [0.018 * S, 0.018 * S], [0, 0.024 * S]
  ], 10));
  const bottomCap = makeMesh('plaque_bottom_finial', bottomCapGeo, matBrass);
  bottomCap.position.set(0, -hh - 0.004 * S, L.pD * 0.52);
  animGroup.add(bottomCap);
  bottomCapGeo.dispose();

  // Engraved brass nameplate decal on lower plaque
  const matNameplate = makeCanvasDecal('mat_plaque_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2613';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B04E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#A87C32';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#F7D47A';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BARDIC LUTE', w * 0.5, h * 0.52, w - 52);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.45 });
  mountSurfaceDecal('plaque_nameplate_decal', inlayMesh, matNameplate, [L.pW * 0.44, 0.068 * S], {
    face: '+z',
    offsetUV: [0, -hh * 0.64],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Upper Brass Neck Cradle Yoke & Lower Body Rest Bracket
  const yokeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.022 * S, 0.008 * S, 2, 2.4));
  const yokeBase = markNamedPart(makeMesh('cradle_yoke_flange', yokeBaseGeo, matBrass));
  yokeBase.position.set(0, L.neckYokeY, L.plaqueFrontZ + 0.006 * S);
  animGroup.add(yokeBase);
  yokeBaseGeo.dispose();

  const yokeHubZ = L.luteCenterZ - 0.016 * S;
  makeStrutBetween('cradle_yoke_stem', [0, L.neckYokeY, L.plaqueFrontZ - 0.006 * S], [0, L.neckYokeY, yokeHubZ], 0.014 * S, matBrass, {
    embed: 0.010 * S, radialSeg: 10, parent: animGroup
  });

  const yokeHub = makeMesh('cradle_yoke_hub', new THREE.SphereGeometry(0.020 * S, 10, 8), matBrass);
  yokeHub.position.set(0, L.neckYokeY, yokeHubZ);
  animGroup.add(yokeHub);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const forkPts = [
      [0, L.neckYokeY, yokeHubZ],
      [sx * 0.036 * S, L.neckYokeY, yokeHubZ + 0.016 * S],
      [sx * 0.044 * S, L.neckYokeY + 0.004 * S, yokeHubZ + 0.056 * S],
      [sx * 0.034 * S, L.neckYokeY + 0.016 * S, yokeHubZ + 0.082 * S]
    ];
    const armGeo = makeTaperedTube(forkPts, [0.012 * S, 0.011 * S, 0.010 * S, 0.008 * S], 12, 8);
    animGroup.add(makeMesh(`cradle_fork_arm_${tag}`, armGeo, matBrass));
    armGeo.dispose();

    const padPts = [
      [sx * 0.038 * S, L.neckYokeY + 0.001 * S, yokeHubZ + 0.024 * S],
      [sx * 0.043 * S, L.neckYokeY + 0.005 * S, yokeHubZ + 0.058 * S],
      [sx * 0.036 * S, L.neckYokeY + 0.014 * S, yokeHubZ + 0.076 * S]
    ];
    const padGeo = makeTaperedTube(padPts, 0.0135 * S, 8, 8);
    animGroup.add(makeMesh(`cradle_fork_pad_${tag}`, padGeo, matLeather));
    padGeo.dispose();

    const tipBall = makeMesh(`cradle_fork_tip_${tag}`, new THREE.SphereGeometry(0.013 * S, 8, 6), matBrass);
    tipBall.position.set(sx * 0.034 * S, L.neckYokeY + 0.016 * S, yokeHubZ + 0.084 * S);
    animGroup.add(tipBall);
  }

  // Lower brass rest shelf for lute body
  const restShelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.024 * S, 0.088 * S, 0.008 * S, 2, 2.4));
  const restShelf = markNamedPart(makeMesh('cradle_lower_rest', restShelfGeo, matBrass));
  restShelf.position.set(0, L.bodyRestY, L.plaqueFrontZ + 0.036 * S);
  animGroup.add(restShelf);
  restShelfGeo.dispose();

  const restPadGeo = makeRoundedBox(0.125 * S, 0.014 * S, 0.064 * S, 0.005 * S, 2, 2.2);
  const restPad = makeMesh('cradle_lower_pad', restPadGeo, matLeather);
  restPad.position.set(0, L.bodyRestY + 0.014 * S, L.plaqueFrontZ + 0.038 * S);
  animGroup.add(restPad);
  restPadGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `cradle_lower_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.046 * S, L.bodyRestY - 0.052 * S, L.plaqueFrontZ - 0.008 * S],
      [sx * 0.046 * S, L.bodyRestY - 0.006 * S, L.plaqueFrontZ + 0.062 * S],
      0.009 * S, matBrass, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 3. Optional Twin Flanking Brass Wall Sconces
  if (L.hasWallSconces) {
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.014 * S, 0.004 * S], [0.042 * S, 0.016 * S], [0.046 * S, 0.028 * S],
      [0.036 * S, 0.030 * S], [0.026 * S, 0.018 * S], [0, 0.016 * S]
    ], 12));
    const candleGeo = makeLatheProfile([
      [0, 0], [0.021 * S, 0.002 * S], [0.020 * S, 0.088 * S], [0.016 * S, 0.100 * S],
      [0.006 * S, 0.095 * S], [0, 0.094 * S]
    ], 10);
    const flameGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0.014 * S], [0.015 * S, 0.028 * S], [0.008 * S, 0.046 * S], [0, 0.060 * S]
    ], 10);
    const rosetteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.062 * S, 0.028 * S, 0.008 * S, 1, 2.5));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const anchorX = sx * (hw * 0.88);
      const cupX = sx * (hw + 0.072 * S);
      const cupY = L.sconceY + 0.024 * S;
      const cupZ = L.pD + 0.066 * S;

      const ros = makeMesh(`sconce_rosette_${tag}`, rosetteGeo, matBrass);
      ros.position.set(anchorX, L.sconceY, L.pD * 0.66);
      animGroup.add(ros);

      const scrollPts = [
        [anchorX, L.sconceY, L.pD * 0.62],
        [sx * (hw + 0.038 * S), L.sconceY - 0.032 * S, L.pD + 0.028 * S],
        [sx * (hw + 0.078 * S), L.sconceY - 0.018 * S, cupZ],
        [cupX, cupY + 0.006 * S, cupZ]
      ];
      const armGeo = makeTaperedTube(scrollPts, [0.011 * S, 0.0095 * S, 0.0085 * S, 0.008 * S], 14, 8);
      animGroup.add(makeMesh(`sconce_arm_${tag}`, armGeo, matBrass));
      armGeo.dispose();

      const cup = markNamedPart(makeMesh(`sconce_cup_${tag}`, cupGeo, matBrass));
      cup.position.set(cupX, cupY, cupZ);
      animGroup.add(cup);

      const candle = makeMesh(`sconce_candle_${tag}`, candleGeo, matIvory);
      candle.position.set(cupX, cupY + 0.016 * S, cupZ);
      animGroup.add(candle);

      const flame = makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false);
      flame.position.set(cupX, cupY + 0.112 * S, cupZ);
      animGroup.add(flame);
    }
    cupGeo.dispose();
    candleGeo.dispose();
    flameGeo.dispose();
    rosetteGeo.dispose();
  }

  // 4. Hero Stylized Pear-Shaped Renaissance Lute
  if (L.hasLuteMounted) {
    // Pear-shaped ribbed rear bowl
    const bowlProfile = [
      [0, -0.50], [0.22, -0.48], [0.42, -0.36], [0.50, -0.16],
      [0.48, 0.06], [0.36, 0.28], [0.20, 0.44], [0.11, 0.50], [0, 0.50]
    ];
    const bowlLathePts = bowlProfile.map(([r, y]) => [r * L.bowlW, y * L.bowlH]);
    const bowlGeo = makeLatheProfile(bowlLathePts, 18, [1.0, 1.0, L.bowlD / L.bowlW]);
    const bowlMesh = markNamedPart(makeMesh('lute_soundbox_bowl', bowlGeo, matBowl));
    bowlMesh.position.set(0, L.bowlCenterY, L.luteCenterZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    // Sculpted longitudinal dark-wood stave ribs hugging the rear bowl for 3/4 & side polish
    for (const [rIdx, ang] of [-1.05, -0.55, 0, 0.55, 1.05].entries()) {
      const ribPts = [];
      for (const [rx, ry] of bowlProfile.slice(1, -1)) {
        const px = Math.sin(ang) * rx * L.bowlW * 1.015;
        const py = L.bowlCenterY + ry * L.bowlH;
        const pz = L.luteCenterZ - Math.cos(ang) * rx * L.bowlD * 0.52;
        ribPts.push([px, py, pz]);
      }
      const ribGeo = makeTaperedTube(ribPts, 0.0045 * S, 12, 6);
      animGroup.add(makeMesh(`lute_bowl_rib_${rIdx + 1}`, ribGeo, matEbony));
      ribGeo.dispose();
    }

    // Front spruce soundboard (flat pear silhouette seated cleanly on the front face)
    const sbPts = [
      [0, -0.49 * L.bowlH],
      [0.24 * L.bowlW, -0.46 * L.bowlH],
      [0.44 * L.bowlW, -0.30 * L.bowlH],
      [0.49 * L.bowlW, -0.08 * L.bowlH],
      [0.44 * L.bowlW, 0.14 * L.bowlH],
      [0.29 * L.bowlW, 0.34 * L.bowlH],
      [0.12 * L.bowlW, 0.49 * L.bowlH],
      [-0.12 * L.bowlW, 0.49 * L.bowlH],
      [-0.29 * L.bowlW, 0.34 * L.bowlH],
      [-0.44 * L.bowlW, 0.14 * L.bowlH],
      [-0.49 * L.bowlW, -0.08 * L.bowlH],
      [-0.44 * L.bowlW, -0.30 * L.bowlH],
      [-0.24 * L.bowlW, -0.46 * L.bowlH]
    ];
    const sbThick = 0.022 * S;
    const sbGeo = makeBeveledExtrude(sbPts, sbThick, 0.006 * S, {
      axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
    });
    const soundboardMesh = markNamedPart(makeMesh('lute_soundboard', sbGeo, matSpruce));
    soundboardMesh.position.set(0, L.bowlCenterY, L.soundboardZ - sbThick * 0.5);
    animGroup.add(soundboardMesh);
    sbGeo.dispose();

    // Rosette soundhole bezel + circular carved mandala decal
    const rosetteY = L.bowlCenterY + 0.02 * L.bowlH;
    const rRosette = 0.056 * S;
    const rosetteBezel = makeMesh('lute_rosette_bezel', new THREE.TorusGeometry(rRosette, 0.0065 * S, 8, 20), matEbony);
    rosetteBezel.position.set(0, rosetteY, L.soundboardZ + 0.002 * S);
    animGroup.add(rosetteBezel);

    const matRosette = makeCanvasDecal('mat_lute_rosette_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#24150B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#DFB977';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.lineWidth = 4;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * w * 0.12, cy + Math.sin(a) * w * 0.12);
        ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * w * 0.40);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#F2CF88';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.24, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#D8A648';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.62, metalness: 0.12 });
    mountSurfaceDecal('lute_rosette_decal', soundboardMesh, matRosette, [rRosette * 1.82, rRosette * 1.82], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0, 0.02 * L.bowlH],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Bridge & bone saddle
    const bridgeY = L.bowlCenterY - 0.27 * L.bowlH;
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.5));
    const bridgeMesh = markNamedPart(makeMesh('lute_bridge', bridgeGeo, matEbony));
    bridgeMesh.position.set(0, bridgeY, L.soundboardZ + 0.006 * S);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const saddleGeo = makeRoundedBox(0.088 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.4);
    const saddleMesh = makeMesh('lute_bridge_saddle', saddleGeo, matIvory);
    saddleMesh.position.set(0, bridgeY + 0.004 * S, L.soundboardZ + 0.014 * S);
    animGroup.add(saddleMesh);
    saddleGeo.dispose();

    // Tailpiece end-button at base of bowl
    const endPin = makeMesh('lute_end_pin', new THREE.SphereGeometry(0.014 * S, 8, 6), matBrass);
    endPin.position.set(0, L.bowlCenterY - L.bowlH * 0.50, L.luteCenterZ + 0.010 * S);
    animGroup.add(endPin);

    // Tapered Neck & Ebony Fingerboard
    const neckZ = L.soundboardZ - L.neckD * 0.5 - 0.004 * S;
    const neckGeo = makeRoundedBox(L.neckWBot, L.neckLen + 0.025 * S, L.neckD, 0.008 * S, {
      segments: 2, smoothness: 2.4, taper: L.neckWTop / L.neckWBot, taperAnchor: 'bottom'
    });
    const neckMesh = markNamedPart(makeMesh('lute_neck', neckGeo, matBowl));
    neckMesh.position.set(0, L.neckBotY + L.neckLen * 0.5 - 0.010 * S, neckZ);
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const fbGeo = makeRoundedBox(L.neckWBot * 0.94, L.neckLen + 0.016 * S, 0.010 * S, 0.003 * S, {
      segments: 1, smoothness: 2.6, taper: L.neckWTop / L.neckWBot, taperAnchor: 'bottom'
    });
    const fbMesh = makeMesh('lute_fingerboard', fbGeo, matEbony);
    fbMesh.position.set(0, L.neckBotY + L.neckLen * 0.5 - 0.006 * S, L.soundboardZ + 0.002 * S);
    animGroup.add(fbMesh);
    fbGeo.dispose();

    // Chunky brass frets across fingerboard
    for (let f = 0; f < 6; f++) {
      const t = (f + 0.6) / 6.4;
      const fy = L.neckBotY + t * L.neckLen;
      const fw = (L.neckWBot + (L.neckWTop - L.neckWBot) * t) * 0.96;
      const fretGeo = makeRoundedBox(fw, 0.0045 * S, 0.005 * S, 0.0015 * S, 1, 2.2);
      const fret = makeMesh(`lute_fret_${f + 1}`, fretGeo, matBrass);
      fret.position.set(0, fy, L.soundboardZ + 0.007 * S);
      animGroup.add(fret);
      fretGeo.dispose();
    }

    // Ivory nut at top of fingerboard
    const nutGeo = makeRoundedBox(L.neckWTop * 1.02, 0.009 * S, 0.010 * S, 0.002 * S, 1, 2.2);
    const nutMesh = makeMesh('lute_nut', nutGeo, matIvory);
    nutMesh.position.set(0, L.neckTopY + 0.002 * S, L.soundboardZ + 0.006 * S);
    animGroup.add(nutMesh);
    nutGeo.dispose();

    // 5 Metallic Strings spanning bridge to nut
    for (let sIdx = 0; sIdx < 5; sIdx++) {
      const u = (sIdx / 4) - 0.5;
      const xBot = u * 0.068 * S;
      const xTop = u * (L.neckWTop * 0.72);
      makeStrutBetween(
        `lute_string_${sIdx + 1}`,
        [xBot, bridgeY + 0.004 * S, L.soundboardZ + 0.016 * S],
        [xTop, L.neckTopY + 0.002 * S, L.soundboardZ + 0.011 * S],
        0.0022 * S, matBrass, { embed: 0.002 * S, radialSeg: 6, shadow: false, parent: animGroup }
      );
    }

    // Classic Bent-Back Renaissance Pegbox + 6 Turned Tuning Pegs
    const pegGroup = new THREE.Group();
    pegGroup.name = 'lute_pegbox_group';
    pegGroup.position.set(0, L.neckTopY + 0.004 * S, neckZ + 0.004 * S);
    pegGroup.rotation.x = -0.74;
    animGroup.add(pegGroup);

    const pbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.neckWTop * 1.06, L.pegboxLen, 0.024 * S, 0.006 * S, {
      segments: 2, smoothness: 2.4, taper: 0.78, taperAnchor: 'bottom'
    }));
    const pbMesh = markNamedPart(makeMesh('lute_pegbox', pbGeo, matEbony));
    pbMesh.position.set(0, L.pegboxLen * 0.48, 0);
    pegGroup.add(pbMesh);
    pbGeo.dispose();

    const pegTipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.0055 * S, 0.002 * S], [0.005 * S, 0.020 * S],
      [0.011 * S, 0.028 * S], [0.013 * S, 0.038 * S], [0.007 * S, 0.044 * S], [0, 0.045 * S]
    ], 8));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      for (let pIdx = 0; pIdx < 3; pIdx++) {
        const py = (0.24 + pIdx * 0.27) * L.pegboxLen;
        const peg = makeMesh(`lute_peg_${sideTag}_${pIdx + 1}`, pegTipGeo, matBowl);
        peg.position.set(sx * (L.neckWTop * 0.44), py, 0);
        peg.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        peg.rotation.x = (rand() - 0.5) * 0.35;
        pegGroup.add(peg);
      }
    }
    pegTipGeo.dispose();

    // Hero Asymmetric Accent: Draped Bardic Velvet Ribbon & Gold Tassel on right side (-X) of neck
    const knotMesh = makeMesh('lute_ribbon_knot', new THREE.SphereGeometry(0.018 * S, 10, 8), matRibbon);
    knotMesh.scale.set(1.2, 0.85, 0.9);
    knotMesh.position.set(-L.neckWTop * 0.56, L.neckTopY - 0.018 * S, neckZ + 0.006 * S);
    animGroup.add(knotMesh);

    const ribTail1Pts = [
      [-L.neckWTop * 0.56, L.neckTopY - 0.018 * S, neckZ + 0.006 * S],
      [-L.neckWTop * 1.15, L.neckTopY - 0.068 * S, neckZ + 0.016 * S],
      [-L.neckWTop * 1.35, L.neckTopY - 0.145 * S, neckZ + 0.012 * S],
      [-L.neckWTop * 1.10, L.neckTopY - 0.215 * S, neckZ + 0.018 * S]
    ];
    const ribTail1Geo = makeTaperedTube(ribTail1Pts, [0.012 * S, 0.014 * S, 0.015 * S, 0.011 * S], 12, 8, {
      profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1]
    });
    animGroup.add(markNamedPart(makeMesh('lute_ribbon_tail_1', ribTail1Geo, matRibbon)));
    ribTail1Geo.dispose();

    const ribTail2Pts = [
      [-L.neckWTop * 0.56, L.neckTopY - 0.018 * S, neckZ + 0.006 * S],
      [-L.neckWTop * 0.85, L.neckTopY - 0.056 * S, neckZ + 0.022 * S],
      [-L.neckWTop * 0.92, L.neckTopY - 0.125 * S, neckZ + 0.020 * S]
    ];
    const ribTail2Geo = makeTaperedTube(ribTail2Pts, [0.010 * S, 0.012 * S, 0.010 * S], 10, 8, {
      profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1]
    });
    animGroup.add(makeMesh('lute_ribbon_tail_2', ribTail2Geo, matRibbon));
    ribTail2Geo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, -0.044 * S], [0.014 * S, -0.040 * S], [0.011 * S, -0.014 * S],
      [0.013 * S, -0.006 * S], [0.008 * S, 0.004 * S], [0, 0.006 * S]
    ], 10);
    const tasselMesh = makeMesh('lute_ribbon_tassel', tasselGeo, matBrass);
    tasselMesh.position.set(-L.neckWTop * 1.10, L.neckTopY - 0.215 * S, neckZ + 0.018 * S);
    animGroup.add(tasselMesh);
    tasselGeo.dispose();
  }

  // 5. Standard Sockets & Colliders
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small'
  });
  addSocket('instrument_cradle', animGroup, [0, L.neckYokeY, yokeHubZ + 0.036 * S], [0, 0, 0], {
    accepts: ['prop_small', 'weapon_melee']
  });

  addAutoCollider(animGroup, {
    name: 'col_lute_wall_mount',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}