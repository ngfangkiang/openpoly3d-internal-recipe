// Asset: wooden_pillory_stocks | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_pillory_stocks',
  name: 'Wooden Pillory Stocks',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_yoke', 'medieval_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'pillory', 'stocks', 'wood', 'iron', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center neck cutout opening of the pillory yoke for status VFX or props',
    slot_1: 'Left wrist cutout opening of the pillory yoke',
    slot_2: 'Right wrist cutout opening of the pillory yoke',
    top_stack: 'Top crest of the hinged upper yoke beam for stacking props or candles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'dark_dungeon', 'royal_courtyard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    yokeHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.05,
      max: 1.50,
      step: 0.05
    },
    hasPlatformAndLantern: {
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
      step: 0.1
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
      label: 'Town Square Pillory',
      values: {
        colorway: 'weathered_oak',
        accentColor: '',
        yokeHeight: 1.28,
        hasPlatformAndLantern: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Dungeon Stocks',
      values: {
        colorway: 'dark_dungeon',
        accentColor: '',
        yokeHeight: 1.05,
        hasPlatformAndLantern: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Courtyard Pillory',
      values: {
        colorway: 'royal_courtyard',
        accentColor: '',
        yokeHeight: 1.48,
        hasPlatformAndLantern: true,
        openAmount: 0.65,
        nightMode: false,
        scale: 1.2
      }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Watch',
      values: {
        colorway: 'dark_dungeon',
        accentColor: '#FF9E2C',
        yokeHeight: 1.25,
        hasPlatformAndLantern: true,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Frame Pillory',
      values: {
        colorway: 'royal_courtyard',
        accentColor: '#00E5FF',
        yokeHeight: 1.38,
        hasPlatformAndLantern: false,
        openAmount: 0.85,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'dungeon_iron_shackles',
    'medieval_wooden_cage',
    'wall_mounted_iron_torch',
    'town_square_notice_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'dark_dungeon', 'royal_courtyard'], 'weathered_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const yokeHeight = clamp(options.yokeHeight, 1.05, 1.50, 1.28);
  const hasPlatformAndLantern = options.hasPlatformAndLantern !== undefined ? Boolean(options.hasPlatformAndLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, yokeHeight, hasPlatformAndLantern, openAmount, nightMode, scale: scaleVal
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
    weathered_oak:   { wood: '#8F623B', darkWood: '#634124', iron: '#3A414A', brass: '#D4A24C', flame: '#FF9E2C' },
    dark_dungeon:    { wood: '#5E4431', darkWood: '#3F2D20', iron: '#2C323B', brass: '#B68B46', flame: '#FF7A29' },
    royal_courtyard: { wood: '#9E6A3E', darkWood: '#714626', iron: '#434C58', brass: '#E2B352', flame: '#FFC247' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const plinthH = hasPlatformAndLantern ? 0.13 * S : 0.0;
  const deckPlankH = hasPlatformAndLantern ? 0.026 * S : 0.0;
  const baseFloorY = plinthH + deckPlankH;
  const footH = 0.105 * S;
  const footW = 0.145 * S;
  const footD = 0.72 * S;
  const postW = 0.135 * S;
  const postD = 0.135 * S;
  const innerSpan = 1.08 * S;
  const postX = innerSpan * 0.5 + postW * 0.5;
  const yokeW = innerSpan - 0.012 * S;
  const yokeHalfW = yokeW * 0.5;
  const yokeD = 0.092 * S;
  const lowerYokeH = 0.24 * S;
  const upperYokeH = 0.24 * S;
  const yokeCrownH = 0.036 * S;
  const yokeSplitY = baseFloorY + yokeHeight * S;
  const postTopY = yokeSplitY + upperYokeH + yokeCrownH + 0.14 * S;
  const postH = postTopY - (baseFloorY + footH * 0.65);
  const rNeck = 0.094 * S;
  const rWrist = 0.052 * S;
  const wristX = 0.305 * S;
  const hingeX = 0.21 * S;
  const claspX = 0.43 * S;
  const crossTieY = baseFloorY + footH + 0.18 * S;
  const plinthW = postX * 2 + postW + 0.38 * S;
  const plinthD = footD + 0.24 * S;
  const rRivet = 0.012 * S;

  const L = strictLayout({
    S, plinthH, deckPlankH, baseFloorY, footH, footW, footD,
    postW, postD, innerSpan, postX, yokeW, yokeHalfW, yokeD,
    lowerYokeH, upperYokeH, yokeCrownH, yokeSplitY, postTopY, postH,
    rNeck, rWrist, wristX, hingeX, claspX, crossTieY, plinthW, plinthD, rRivet
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_pillory_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_pillory_wood_dark', 'wood_natural', {
    color: pal.darkWood, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_pillory_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_pillory_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_pillory_glass', 'glass_clear', {
    color: '#FFF2D6', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_pillory_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.08,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_pillory_wood) matByName.mat_pillory_wood.color.set(p.wood);
    if (matByName.mat_pillory_wood_dark) matByName.mat_pillory_wood_dark.color.set(p.darkWood);
    if (matByName.mat_pillory_iron) matByName.mat_pillory_iron.color.set(p.iron);
    if (matByName.mat_pillory_brass) matByName.mat_pillory_brass.color.set(p.brass);
    if (matByName.mat_pillory_flame) {
      matByName.mat_pillory_flame.color.set(fHex);
      setDayEmissive(matByName.mat_pillory_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_pillory_flame, fHex, 1.55);
    }
  });

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  if (hasPlatformAndLantern) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, {
      segments: 2, smoothness: smoothVal, taper: 0.96
    });
    const plinthMesh = markNamedPart(makeMesh('pillory_plinth', plinthGeo, matDarkWood));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plankCount = 4;
    const plankD = (L.plinthD - 0.05 * S) / plankCount - 0.010 * S;
    const plankGeo = makeRoundedBox(L.plinthW - 0.04 * S, L.deckPlankH, plankD, 0.008 * S, {
      segments: 1, smoothness: smoothVal
    });
    for (let i = 0; i < plankCount; i++) {
      const pz = -L.plinthD * 0.5 + 0.025 * S + (i + 0.5) * ((L.plinthD - 0.05 * S) / plankCount);
      const plank = makeMesh(`plinth_deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matDarkWood);
      plank.position.set(0, L.plinthH + L.deckPlankH * 0.5, pz);
      plank.rotation.y = (rand() - 0.5) * 0.012;
      animGroup.add(plank);
    }
    plankGeo.dispose();

    const stepGeo = makeRoundedBox(L.innerSpan * 0.72, L.plinthH * 0.56, 0.22 * S, 0.012 * S, {
      segments: 2, smoothness: smoothVal, taper: 0.96
    });
    const stepMesh = markNamedPart(makeMesh('plinth_front_step', stepGeo, matWood));
    stepMesh.position.set(0, L.plinthH * 0.28, L.plinthD * 0.5 + 0.095 * S);
    animGroup.add(stepMesh);
    stepGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.plinthH + 0.012 * S, 0.068 * S, 0.008 * S, 1, 3.0));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cb = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
        cb.position.set(sx * (L.plinthW * 0.5 - 0.024 * S), L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.024 * S));
        animGroup.add(cb);
      }
    }
    cornerGeo.dispose();
  }

  const sledProfile = [
    [-L.footD * 0.5, 0],
    [L.footD * 0.5, 0],
    [L.footD * 0.42, L.footH],
    [-L.footD * 0.42, L.footH]
  ];
  const sledGeo = makeBeveledExtrude(sledProfile, L.footW, 0.012 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  });
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.018 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.95
  });
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036 * S, 0.055 * S, L.postD + 0.036 * S, 0.012 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.86
  }));
  const postBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.042 * S, L.postD + 0.022 * S, 0.008 * S, 1, 3.0));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const sled = markNamedPart(makeMesh(`pillory_sled_${sideTag}`, sledGeo, matDarkWood));
    sled.position.set(px, L.baseFloorY, 0);
    animGroup.add(sled);

    const post = markNamedPart(makeMesh(`pillory_post_${sideTag}`, postGeo, matWood));
    post.position.set(px, L.baseFloorY + L.footH * 0.65 + L.postH * 0.5, 0);
    animGroup.add(post);

    const cap = makeMesh(`pillory_post_cap_${sideTag}`, capGeo, matDarkWood);
    cap.position.set(px, L.postTopY + 0.020 * S, 0);
    animGroup.add(cap);

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.048 * S, 0.018 * S], [0.026 * S, 0.042 * S], [0.032 * S, 0.068 * S], [0, 0.088 * S]
    ], 12));
    const finial = makeMesh(`pillory_post_finial_${sideTag}`, finialGeo, matIron);
    finial.position.set(px, L.postTopY + 0.044 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    for (const [bIdx, by] of [[1, L.crossTieY], [2, L.yokeSplitY - L.lowerYokeH * 0.52], [3, L.postTopY - 0.05 * S]]) {
      const band = makeMesh(`post_iron_band_${sideTag}_${bIdx}`, postBandGeo, matIron);
      band.position.set(px, by, 0);
      animGroup.add(band);

      for (const sz of [-1, 1]) {
        const rv = makeMesh(`post_band_rivet_${sideTag}_${bIdx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(px, by, sz * (L.postD * 0.5 + 0.014 * S));
        animGroup.add(rv);
      }
    }

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      makeStrutBetween(
        `pillory_brace_${sideTag}_${fTag}`,
        [px, L.baseFloorY + L.footH * 0.72, sz * (L.footD * 0.36)],
        [px, L.baseFloorY + L.footH + 0.34 * S, sz * (L.postD * 0.35)],
        [0.032 * S, 0.032 * S],
        matDarkWood,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  sledGeo.dispose();
  postGeo.dispose();
  capGeo.dispose();
  postBandGeo.dispose();

  const crossTieGeo = makeRoundedBox(L.innerSpan + 0.04 * S, 0.115 * S, 0.095 * S, 0.014 * S, {
    segments: 2, smoothness: smoothVal
  });
  const crossTieMesh = markNamedPart(makeMesh('pillory_cross_tie', crossTieGeo, matDarkWood));
  crossTieMesh.position.set(0, L.crossTieY, 0);
  animGroup.add(crossTieMesh);
  crossTieGeo.dispose();

  const plaqueBoardGeo = makeRoundedBox(0.46 * S, 0.145 * S, 0.024 * S, 0.008 * S, {
    segments: 1, smoothness: smoothVal
  });
  const plaqueBoard = markNamedPart(makeMesh('pillory_notice_plaque', plaqueBoardGeo, matWood));
  plaqueBoard.position.set(0, L.crossTieY, 0.056 * S);
  animGroup.add(plaqueBoard);
  plaqueBoardGeo.dispose();

  const matNoticeDecal = makeCanvasDecal('mat_pillory_notice_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6D2AE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5B3A1E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3B2312';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BY ROYAL DECREE', w * 0.5, h * 0.36, w - 56);
    ctx2d.font = 'bold 24px serif';
    ctx2d.fillStyle = '#7A251B';
    ctx2d.fillText('TOWN STOCKS', w * 0.5, h * 0.68, w - 56);
    ctx2d.fillStyle = '#B82929';
    ctx2d.beginPath();
    ctx2d.arc(w - 42, h - 34, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 384, height: 128, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('pillory_notice_decal', plaqueBoard, matNoticeDecal, [0.42 * S, 0.12 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lowerPts = [
    [-L.yokeHalfW, -L.lowerYokeH],
    [L.yokeHalfW, -L.lowerYokeH],
    [L.yokeHalfW, 0]
  ];
  const lowerCutouts = [
    [L.wristX, L.rWrist],
    [0, L.rNeck],
    [-L.wristX, L.rWrist]
  ];
  for (const [cx, rad] of lowerCutouts) {
    const segs = 10;
    for (let i = 0; i <= segs; i++) {
      const ang = (i / segs) * Math.PI;
      lowerPts.push([cx + Math.cos(ang) * rad, -Math.sin(ang) * rad]);
    }
  }
  lowerPts.push([-L.yokeHalfW, 0]);

  const lowerYokeGeo = makeBeveledExtrude(lowerPts, L.yokeD, 0.010 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  });
  const lowerYokeMesh = markNamedPart(makeMesh('pillory_yoke_lower', lowerYokeGeo, matWood));
  lowerYokeMesh.position.set(0, L.yokeSplitY, 0);
  animGroup.add(lowerYokeMesh);
  lowerYokeGeo.dispose();

  const lowerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW + 0.008 * S, 0.030 * S, L.yokeD + 0.016 * S, 0.006 * S, 1, 3.0));
  const lowerTrim = makeMesh('yoke_lower_iron_rail', lowerTrimGeo, matIron);
  lowerTrim.position.set(0, L.yokeSplitY - L.lowerYokeH + 0.012 * S, 0);
  animGroup.add(lowerTrim);
  lowerTrimGeo.dispose();

  const stapleGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 8, 12);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.135 * S, 0.014 * S, 0.005 * S, 1, 3.0));
  const knuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.068 * S, 10);

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const hx = sx * L.hingeX;

    const knuckle = markNamedPart(makeMesh(`yoke_hinge_knuckle_${sTag}`, knuckleGeo, matIron));
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.yokeSplitY, -L.yokeD * 0.5 - 0.012 * S);
    animGroup.add(knuckle);

    const strapLow = makeMesh(`yoke_hinge_strap_low_${sTag}`, hingeStrapGeo, matIron);
    strapLow.position.set(hx, L.yokeSplitY - 0.078 * S, -L.yokeD * 0.5 - 0.008 * S);
    animGroup.add(strapLow);

    const pinRv = makeMesh(`yoke_hinge_rivet_low_${sTag}`, rivetGeo, matBrass);
    pinRv.position.set(hx, L.yokeSplitY - 0.115 * S, -L.yokeD * 0.5 - 0.016 * S);
    animGroup.add(pinRv);

    const cx = sx * L.claspX;
    const staple = makeMesh(`yoke_front_staple_${sTag}`, stapleGeo, matIron);
    staple.position.set(cx, L.yokeSplitY - 0.072 * S, L.yokeD * 0.5 + 0.014 * S);
    animGroup.add(staple);
  }

  const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.076 * S, 0.032 * S, 0.010 * S, {
    segments: 2, smoothness: 2.5, taper: 0.92
  }));
  const padlockBody = markNamedPart(makeMesh('pillory_padlock_body', padlockBodyGeo, matIron));
  padlockBody.position.set(-L.claspX, L.yokeSplitY - 0.132 * S, L.yokeD * 0.5 + 0.022 * S);
  animGroup.add(padlockBody);
  padlockBodyGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 12, Math.PI);
  const padlockShackle = makeMesh('pillory_padlock_shackle', shackleGeo, matBrass);
  padlockShackle.position.set(-L.claspX, L.yokeSplitY - 0.094 * S, L.yokeD * 0.5 + 0.022 * S);
  animGroup.add(padlockShackle);
  shackleGeo.dispose();

  const keyholeGem = makeMesh('pillory_padlock_emblem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0))), matFlame, false);
  keyholeGem.position.set(-L.claspX, L.yokeSplitY - 0.132 * S, L.yokeD * 0.5 + 0.039 * S);
  animGroup.add(keyholeGem);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.yokeSplitY, -L.yokeD * 0.5], {
    role: 'yoke_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const upperPts = [[-L.yokeHalfW, 0]];
  const upperCutouts = [
    [-L.wristX, L.rWrist],
    [0, L.rNeck],
    [L.wristX, L.rWrist]
  ];
  for (const [cx, rad] of upperCutouts) {
    const segs = 10;
    for (let i = 0; i <= segs; i++) {
      const ang = Math.PI - (i / segs) * Math.PI;
      upperPts.push([cx + Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
  }
  upperPts.push([L.yokeHalfW, 0]);
  upperPts.push([L.yokeHalfW, L.upperYokeH]);
  upperPts.push([L.yokeHalfW * 0.45, L.upperYokeH + L.yokeCrownH * 0.82]);
  upperPts.push([0, L.upperYokeH + L.yokeCrownH]);
  upperPts.push([-L.yokeHalfW * 0.45, L.upperYokeH + L.yokeCrownH * 0.82]);
  upperPts.push([-L.yokeHalfW, L.upperYokeH]);

  const upperYokeGeo = makeBeveledExtrude(upperPts, L.yokeD, 0.010 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  });
  const upperYokeMesh = markNamedPart(makeMesh('pillory_yoke_upper', upperYokeGeo, matWood));
  upperYokeMesh.position.set(0, 0, L.yokeD * 0.5);
  lidOffset.add(upperYokeMesh);
  upperYokeGeo.dispose();

  const crestBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.028 * S, L.yokeD + 0.018 * S, 0.006 * S, 1, 3.0));
  const crestBand = makeMesh('yoke_upper_crest_band', crestBandGeo, matIron);
  crestBand.position.set(0, L.upperYokeH + L.yokeCrownH - 0.006 * S, L.yokeD * 0.5);
  lidOffset.add(crestBand);
  crestBandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.145 * S, 0.016 * S, 0.005 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const hx = sx * L.hingeX;
    const strapUp = makeMesh(`yoke_hinge_strap_up_${sTag}`, hingeStrapGeo, matIron);
    strapUp.position.set(hx, 0.078 * S, -0.008 * S);
    lidOffset.add(strapUp);

    const rvUp = makeMesh(`yoke_hinge_rivet_up_${sTag}`, rivetGeo, matBrass);
    rvUp.position.set(hx, 0.115 * S, -0.016 * S);
    lidOffset.add(rvUp);

    const cx = sx * L.claspX;
    const hasp = markNamedPart(makeMesh(`yoke_front_hasp_${sTag}`, haspGeo, matIron));
    hasp.position.set(cx, 0.006 * S, L.yokeD + 0.012 * S);
    lidOffset.add(hasp);

    const haspRv = makeMesh(`yoke_hasp_rivet_${sTag}`, rivetGeo, matBrass);
    haspRv.position.set(cx, 0.052 * S, L.yokeD + 0.022 * S);
    lidOffset.add(haspRv);
  }
  hingeStrapGeo.dispose();
  knuckleGeo.dispose();
  stapleGeo.dispose();
  haspGeo.dispose();

  if (hasPlatformAndLantern) {
    const bracketBaseX = L.postX + L.postW * 0.45;
    const bracketBaseY = L.postTopY - 0.14 * S;
    const lanternX = L.postX + 0.27 * S;
    const lanternHookY = L.postTopY - 0.06 * S;

    const armGeo = makeTaperedTube([
      [bracketBaseX - 0.015 * S, bracketBaseY, 0],
      [bracketBaseX + 0.09 * S, bracketBaseY + 0.06 * S, 0],
      [lanternX - 0.04 * S, lanternHookY + 0.025 * S, 0],
      [lanternX, lanternHookY, 0]
    ], [0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S], 12, 8, { profile: 'round' });
    const armMesh = markNamedPart(makeMesh('lantern_bracket_arm', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      'lantern_bracket_strut',
      [bracketBaseX - 0.01 * S, bracketBaseY - 0.13 * S, 0],
      [bracketBaseX + 0.11 * S, bracketBaseY + 0.04 * S, 0],
      [0.010 * S, 0.010 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    const rLink = 0.018 * S;
    const linkGeo = new THREE.TorusGeometry(rLink, 0.005 * S, 6, 10);
    const hookRing = makeMesh('lantern_hook_ring', linkGeo, matIron);
    hookRing.position.set(lanternX, lanternHookY - 0.018 * S, 0);
    animGroup.add(hookRing);

    const lanternTopY = lanternHookY - 0.042 * S;
    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.078 * S, 0], [0.066 * S, 0.036 * S], [0.026 * S, 0.064 * S], [0, 0.072 * S]
    ], 8));
    const lanternCap = markNamedPart(makeMesh('lantern_roof_cap', lanternCapGeo, matIron));
    lanternCap.position.set(lanternX, lanternTopY - 0.062 * S, 0);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternH = 0.155 * S;
    const lanternMidY = lanternTopY - 0.062 * S - lanternH * 0.5;
    const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.028 * S, 0.125 * S, 0.006 * S, 1, 2.8));
    const lanternBase = makeMesh('lantern_base_plate', lanternBaseGeo, matIron);
    lanternBase.position.set(lanternX, lanternMidY - lanternH * 0.5 - 0.010 * S, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const glassGeo = makeRoundedBox(0.098 * S, lanternH - 0.012 * S, 0.098 * S, 0.012 * S, 1, 2.4);
    const lanternGlass = makeMesh('lantern_glass_pane', glassGeo, matGlass, false);
    lanternGlass.position.set(lanternX, lanternMidY, 0);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0.012 * S], [0.026 * S, 0.038 * S], [0.012 * S, 0.068 * S], [0, 0.082 * S]
    ], 10);
    const lanternFlame = markNamedPart(makeMesh('lantern_inner_flame', flameGeo, matFlame, false));
    lanternFlame.position.set(lanternX, lanternMidY - lanternH * 0.28, 0);
    animGroup.add(lanternFlame);
    flameGeo.dispose();

    for (const cx of [-1, 1]) {
      for (const cz of [-1, 1]) {
        makeStrutBetween(
          `lantern_bar_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`,
          [lanternX + cx * 0.052 * S, lanternMidY - lanternH * 0.5, cz * 0.052 * S],
          [lanternX + cx * 0.052 * S, lanternMidY + lanternH * 0.5, cz * 0.052 * S],
          [0.006 * S, 0.006 * S],
          matIron,
          { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }

    const ringBoltX = -L.postX - L.postW * 0.5 - 0.016 * S;
    const ringBoltY = L.yokeSplitY - 0.16 * S;
    const ringBolt = markNamedPart(makeMesh('shackle_ring_bolt', new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 12), matIron));
    ringBolt.rotation.y = Math.PI * 0.5;
    ringBolt.position.set(ringBoltX, ringBoltY, 0);
    animGroup.add(ringBolt);

    for (let li = 0; li < 5; li++) {
      const ch = makeMesh(`shackle_chain_link_${li + 1}`, linkGeo, matIron);
      ch.position.set(ringBoltX - 0.012 * S, ringBoltY - 0.032 * S - li * (rLink * 1.45), 0);
      ch.rotation.y = li % 2 === 0 ? 0 : Math.PI * 0.5;
      animGroup.add(ch);
    }
    const cuffMesh = makeMesh('shackle_iron_cuff', new THREE.TorusGeometry(0.038 * S, 0.011 * S, 8, 14), matIron);
    cuffMesh.position.set(ringBoltX - 0.012 * S, ringBoltY - 0.032 * S - 5 * (rLink * 1.45) - 0.022 * S, 0);
    animGroup.add(cuffMesh);
    linkGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.yokeSplitY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.wristX, L.yokeSplitY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.wristX, L.yokeSplitY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.upperYokeH + L.yokeCrownH, L.yokeD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pillory_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_pillory_yoke_upper',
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