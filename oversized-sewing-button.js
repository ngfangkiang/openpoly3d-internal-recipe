// Asset: oversized_sewing_button | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi oversized sewing button with countersunk eyelets, braided yarn stitches,
// brass tailor hallmark decal, crystal charm tail, and optional propped oversized sewing needle.

export const meta = {
  id: 'oversized_sewing_button',
  name: 'Oversized Sewing Button',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_top', 'crafting_prop', 'customizable_colorway'],
  sceneTags: ['sewing', 'button', 'crafting', 'tailor', 'miniature', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the button dish for stacking small crafting props or miniature figures',
    slot_1: 'Front-left rim perch for pins, beads, or small companion pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_bakelite',
      options: ['crimson_bakelite', 'warm_walnut', 'pearl_azure']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    buttonDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    holeCount: {
      type: 'select',
      group: 'structure',
      default: '4_hole',
      options: ['4_hole', '2_hole']
    },
    hasSewingNeedle: {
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
      label: 'Crimson Bakelite Button',
      values: { colorway: 'crimson_bakelite', accentColor: '', buttonDiameter: 0.96, holeCount: '4_hole', hasSewingNeedle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Hole Walnut Button',
      values: { colorway: 'warm_walnut', accentColor: '', buttonDiameter: 0.72, holeCount: '2_hole', hasSewingNeedle: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Pearl Azure Button',
      values: { colorway: 'pearl_azure', accentColor: '', buttonDiameter: 1.24, holeCount: '4_hole', hasSewingNeedle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Enchanted Tailor Night Button',
      values: { colorway: 'pearl_azure', accentColor: '#00E5FF', buttonDiameter: 1.00, holeCount: '4_hole', hasSewingNeedle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide 2-Hole Atelier Button',
      values: { colorway: 'warm_walnut', accentColor: '#FF9E2C', buttonDiameter: 1.08, holeCount: '2_hole', hasSewingNeedle: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'giant_wooden_spool',
    'tailor_pincushion',
    'brass_thimble_stool',
    'tailor_shears_prop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup,
    makeLatheProfile, makeRoundedBox, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_bakelite', 'warm_walnut', 'pearl_azure'], 'crimson_bakelite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const buttonDiameter = clamp(options.buttonDiameter, 0.72, 1.24, 0.96);
  const holeCount = pick(options.holeCount, ['4_hole', '2_hole'], '4_hole');
  const hasSewingNeedle = options.hasSewingNeedle !== undefined ? Boolean(options.hasSewingNeedle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, buttonDiameter, holeCount, hasSewingNeedle, nightMode, scale: scaleVal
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
    crimson_bakelite: {
      body: '#C93B4B',
      rim: '#F2D6B3',
      yarn: '#FFF2DC',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      bore: '#2C181C',
      gem: '#FF9E2C'
    },
    warm_walnut: {
      body: '#8C5A34',
      rim: '#D6AE7B',
      yarn: '#C9444B',
      brass: '#D8A852',
      steel: '#B2BECB',
      bore: '#291A10',
      gem: '#FF9E2C'
    },
    pearl_azure: {
      body: '#3C7FD6',
      rim: '#DCEBF7',
      yarn: '#F6E7C8',
      brass: '#DFB660',
      steel: '#C2CEDB',
      bore: '#182538',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_bakelite;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rBtn = buttonDiameter * 0.5 * S;
  const btnH = 0.175 * S;
  const dishY = 0.118 * S;
  const rimTopY = btnH;
  const rDish = rBtn * 0.72;
  const rRimMid = rBtn * 0.855;
  const holeOffset = rDish * 0.36;
  const rHole = rBtn * 0.115;
  const rThread = 0.024 * S;
  const rPip = 0.019 * S;
  const rShaft = 0.017 * S;
  const rEyeHead = 0.032 * S;
  const isFourHole = holeCount === '4_hole';

  const L = strictLayout({
    S, rBtn, btnH, dishY, rimTopY, rDish, rRimMid,
    holeOffset, rHole, rThread, rPip, rShaft, rEyeHead,
    isFourHole, hasSewingNeedle
  });

  const matBody = makeMat('mat_button_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'warm_walnut' ? 0.54 : 0.38,
    metalness: 0.04,
    clearcoat: colorway === 'warm_walnut' ? 0.14 : 0.28,
    clearcoatRoughness: 0.26,
    hdrClearcoat: 0.45,
    microTexture: true,
    microKind: colorway === 'warm_walnut' ? 'wood' : roleProfile.primaryMicroKind,
    normalScale: 0.28,
    aoMode: 'warm'
  });

  const matRim = makeMat('mat_button_rim', 'secondary_trim', {
    color: pal.rim,
    roughness: 0.46,
    metalness: 0.08,
    aoMode: 'warm'
  });

  const matYarn = makeMat('mat_thread_yarn', 'cloth_accent', {
    color: pal.yarn,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.55,
    aoMode: 'warm'
  });

  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });

  const matSteel = makeMat('mat_steel_needle', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });

  const matBore = makeMat('mat_hole_shadow', 'stone_mineral', {
    color: pal.bore,
    roughness: 0.92,
    metalness: 0.0
  });

  const matGem = makeMat('mat_charm_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_bakelite;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_button_body) matByName.mat_button_body.color.set(p.body);
    if (matByName.mat_button_rim) matByName.mat_button_rim.color.set(p.rim);
    if (matByName.mat_thread_yarn) matByName.mat_thread_yarn.color.set(p.yarn);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_steel_needle) matByName.mat_steel_needle.color.set(p.steel);
    if (matByName.mat_hole_shadow) matByName.mat_hole_shadow.color.set(p.bore);
    if (matByName.mat_charm_gem) {
      matByName.mat_charm_gem.color.set(gHex);
      setDayEmissive(matByName.mat_charm_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_charm_gem, gHex, 1.35);
    }
  });

  // 1. Primary sculpted button body (watertight lathe profile)
  const buttonProfile = [
    [0, 0],
    [L.rBtn * 0.76, 0],
    [L.rBtn * 0.90, 0.014 * S],
    [L.rBtn * 0.985, 0.052 * S],
    [L.rBtn, 0.095 * S],
    [L.rBtn * 0.982, 0.138 * S],
    [L.rBtn * 0.925, 0.168 * S],
    [L.rRimMid, L.rimTopY],
    [L.rBtn * 0.775, 0.166 * S],
    [L.rDish, 0.132 * S],
    [L.rDish * 0.80, L.dishY + 0.004 * S],
    [0, L.dishY]
  ];
  const bodyGeo = makeLatheProfile(buttonProfile, lodSeg(32, 20), null, 38);
  const bodyMesh = markNamedPart(makeMesh('button_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Secondary inlaid inner bezel ring & 8 sculpted rim pips
  const bezelGeo = new THREE.TorusGeometry(L.rBtn * 0.78, 0.011 * S, lodSeg(10, 6), lodSeg(32, 20));
  bezelGeo.rotateX(Math.PI * 0.5);
  const bezelMesh = markNamedPart(makeMesh('button_inner_bezel', bezelGeo, matRim));
  bezelMesh.position.set(0, 0.155 * S, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const pipGeo = new THREE.SphereGeometry(L.rPip, lodSeg(10, 8), lodSeg(8, 6));
  pipGeo.scale(1.0, 0.58, 1.0);
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4 + Math.PI / 8;
    const pipMat = i % 2 === 0 ? matBrass : matRim;
    const pip = makeMesh(`button_outer_bead_${i + 1}`, pipGeo, pipMat);
    pip.position.set(
      Math.cos(ang) * L.rRimMid,
      L.rimTopY - 0.003 * S,
      Math.sin(ang) * L.rRimMid
    );
    animGroup.add(pip);
  }
  pipGeo.dispose();

  // 3. Countersunk buttonholes (eyelets + dark recessed bores)
  const holeCoords = L.isFourHole
    ? [
        [-L.holeOffset, -L.holeOffset],
        [L.holeOffset, -L.holeOffset],
        [L.holeOffset, L.holeOffset],
        [-L.holeOffset, L.holeOffset]
      ]
    : [
        [-L.holeOffset, 0],
        [L.holeOffset, 0]
      ];

  const eyeletProfile = [
    [L.rHole * 0.56, -0.010 * S],
    [L.rHole, -0.010 * S],
    [L.rHole * 1.04, 0.004 * S],
    [L.rHole * 0.86, 0.013 * S],
    [L.rHole * 0.66, 0.011 * S],
    [L.rHole * 0.56, 0.002 * S],
    [L.rHole * 0.56, -0.010 * S]
  ];
  const eyeletGeo = makeLatheProfile(eyeletProfile, lodSeg(18, 12), null, 34);
  const boreGeo = new THREE.CylinderGeometry(L.rHole * 0.60, L.rHole * 0.54, 0.014 * S, lodSeg(14, 10));

  for (let i = 0; i < holeCoords.length; i++) {
    const [hx, hz] = holeCoords[i];
    const eyelet = markNamedPart(makeMesh(`button_eyelet_${i + 1}`, eyeletGeo, matRim));
    eyelet.position.set(hx, L.dishY, hz);
    animGroup.add(eyelet);

    const bore = makeMesh(`button_bore_${i + 1}`, boreGeo, matBore, false);
    bore.position.set(hx, L.dishY + 0.002 * S, hz);
    animGroup.add(bore);
  }
  eyeletGeo.dispose();
  boreGeo.dispose();

  // 4. Chunky braided yarn stitches bridging the buttonholes
  if (L.isFourHole) {
    const stitchAGeo = makeTaperedTube(
      [
        [-L.holeOffset, L.dishY - 0.006 * S, -L.holeOffset],
        [-L.holeOffset * 0.55, L.dishY + 0.036 * S, -L.holeOffset * 0.55],
        [0, L.dishY + 0.048 * S, 0],
        [L.holeOffset * 0.55, L.dishY + 0.036 * S, L.holeOffset * 0.55],
        [L.holeOffset, L.dishY - 0.006 * S, L.holeOffset]
      ],
      [L.rThread * 0.84, L.rThread, L.rThread * 1.08, L.rThread, L.rThread * 0.84],
      lodSeg(20, 12),
      lodSeg(10, 8)
    );
    const stitchA = markNamedPart(makeMesh('thread_stitch_1', stitchAGeo, matYarn));
    animGroup.add(stitchA);
    stitchAGeo.dispose();

    const stitchBGeo = makeTaperedTube(
      [
        [L.holeOffset, L.dishY - 0.006 * S, -L.holeOffset],
        [L.holeOffset * 0.55, L.dishY + 0.068 * S, -L.holeOffset * 0.55],
        [0, L.dishY + 0.098 * S, 0],
        [-L.holeOffset * 0.55, L.dishY + 0.068 * S, L.holeOffset * 0.55],
        [-L.holeOffset, L.dishY - 0.006 * S, L.holeOffset]
      ],
      [L.rThread * 0.84, L.rThread, L.rThread * 1.08, L.rThread, L.rThread * 0.84],
      lodSeg(20, 12),
      lodSeg(10, 8)
    );
    const stitchB = markNamedPart(makeMesh('thread_stitch_2', stitchBGeo, matYarn));
    animGroup.add(stitchB);
    stitchBGeo.dispose();

    const cinchGeo = new THREE.TorusGeometry(L.rThread * 1.25, 0.009 * S, 8, 16);
    cinchGeo.rotateX(Math.PI * 0.5);
    const cinch = markNamedPart(makeMesh('thread_center_cinch', cinchGeo, matBrass));
    cinch.position.set(0, L.dishY + 0.072 * S, 0);
    animGroup.add(cinch);
    cinchGeo.dispose();
  } else {
    for (const [idx, zOff] of [[1, -0.024 * S], [2, 0.024 * S]]) {
      const pGeo = makeTaperedTube(
        [
          [-L.holeOffset, L.dishY - 0.006 * S, zOff * 0.6],
          [-L.holeOffset * 0.52, L.dishY + 0.048 * S, zOff],
          [0, L.dishY + 0.062 * S, zOff],
          [L.holeOffset * 0.52, L.dishY + 0.048 * S, zOff],
          [L.holeOffset, L.dishY - 0.006 * S, zOff * 0.6]
        ],
        [L.rThread * 0.82, L.rThread, L.rThread * 1.06, L.rThread, L.rThread * 0.82],
        lodSeg(18, 12),
        lodSeg(10, 8)
      );
      const pMesh = markNamedPart(makeMesh(`thread_stitch_${idx}`, pGeo, matYarn));
      animGroup.add(pMesh);
      pGeo.dispose();
    }

    const tieGeo = new THREE.TorusGeometry(0.046 * S, 0.009 * S, 8, 16);
    tieGeo.rotateY(Math.PI * 0.5);
    const tie = markNamedPart(makeMesh('thread_center_cinch', tieGeo, matBrass));
    tie.position.set(0, L.dishY + 0.060 * S, 0);
    animGroup.add(tie);
    tieGeo.dispose();
  }

  // 5. Asymmetric trailing thread curl + brass ferrule & glowing crystal bead charm (back-left)
  const tailStartZ = L.isFourHole ? -L.holeOffset : 0;
  const tailTipX = -L.rBtn * 1.18;
  const tailTipZ = -L.rBtn * 0.34;
  const tailYFloor = L.rThread * 0.92;
  const tailPoints = [
    [-L.holeOffset, L.dishY + 0.002 * S, tailStartZ],
    [-L.rDish * 0.82, L.rimTopY + 0.010 * S, -L.rBtn * 0.24],
    [-L.rRimMid * 1.02, L.rimTopY + 0.018 * S, -L.rBtn * 0.36],
    [-L.rBtn * 1.04, 0.088 * S, -L.rBtn * 0.44],
    [-L.rBtn * 1.10, tailYFloor, -L.rBtn * 0.50],
    [tailTipX, tailYFloor, tailTipZ]
  ];
  const tailGeo = makeTaperedTube(
    tailPoints,
    [L.rThread * 0.78, L.rThread * 0.88, L.rThread * 0.86, L.rThread * 0.82, L.rThread * 0.78, L.rThread * 0.68],
    lodSeg(24, 14),
    lodSeg(10, 8)
  );
  const tailMesh = markNamedPart(makeMesh('thread_tail_curl', tailGeo, matYarn));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const charmCapGeo = makeLatheProfile(
    [[0, -0.014 * S], [0.022 * S, -0.014 * S], [0.026 * S, 0.004 * S], [0.016 * S, 0.018 * S], [0, 0.018 * S]],
    lodSeg(12, 8)
  );
  const charmCap = markNamedPart(makeMesh('charm_brass_cap', charmCapGeo, matBrass));
  charmCap.position.set(tailTipX - 0.010 * S, tailYFloor + 0.004 * S, tailTipZ + 0.014 * S);
  charmCap.rotation.set(Math.PI * 0.48, 0.22, -0.35);
  animGroup.add(charmCap);
  charmCapGeo.dispose();

  const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const charmMesh = markNamedPart(makeMesh('thread_knot_charm', charmGeo, matGem, false));
  charmMesh.position.set(tailTipX - 0.022 * S, 0.036 * S, tailTipZ + 0.044 * S);
  charmMesh.rotation.set(0.35 + (rand() - 0.5) * 0.08, 0.62, 0.18);
  animGroup.add(charmMesh);
  charmGeo.dispose();

  // 6. Front rim brass tailor hallmark plate + 2 rivets + unobstructed canvas decal
  const tagW = 0.24 * S;
  const tagH = 0.022 * S;
  const tagD = 0.102 * S;
  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, tagD, 0.007 * S, 2, 2.4));
  const tagMesh = markNamedPart(makeMesh('tailor_tag_plate', tagGeo, matBrass));
  tagMesh.position.set(0, L.rimTopY + 0.003 * S, L.rRimMid);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [idx, sx] of [[1, -1], [2, 1]]) {
    const rv = makeMesh(`tailor_tag_rivet_${idx}`, rivetGeo, matRim);
    rv.position.set(sx * (tagW * 0.40), L.rimTopY + tagH * 0.5 + 0.002 * S, L.rRimMid);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const matHallmarkDecal = makeCanvasDecal('mat_hallmark_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3C2812';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8C068';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7DF9C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.36, w - 34);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText(L.isFourHole ? 'NO. 04' : 'NO. 02', w * 0.5, h * 0.70, w - 34);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.25 });

  mountSurfaceDecal('tailor_tag_decal', tagMesh, matHallmarkDecal, [tagW * 0.72, tagD * 0.76], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Optional oversized propped sewing needle + threaded yarn loop
  if (L.hasSewingNeedle) {
    const pEye = new THREE.Vector3(L.rBtn * 1.06, L.rEyeHead, L.rBtn * 0.40);
    const pRim = new THREE.Vector3(L.rBtn * 0.78, L.rimTopY + L.rShaft * 0.88, -L.rBtn * 0.14);
    const needleDir = new THREE.Vector3().subVectors(pRim, pEye).normalize();
    const needleLen = L.rBtn * 1.92;

    const needleGroup = makeGroup('sewing_needle_group');
    needleGroup.position.copy(pEye);
    needleGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), needleDir);
    animGroup.add(needleGroup);

    const shaftProfile = [
      [0, -0.020 * S],
      [L.rEyeHead * 0.72, -0.016 * S],
      [L.rEyeHead * 0.96, 0.018 * S],
      [L.rEyeHead * 0.92, 0.115 * S],
      [L.rShaft * 1.04, 0.175 * S],
      [L.rShaft, needleLen * 0.62],
      [L.rShaft * 0.62, needleLen * 0.84],
      [0, needleLen]
    ];
    const shaftGeo = makeLatheProfile(shaftProfile, lodSeg(18, 12), [1.0, 1.0, 0.78], 36);
    const shaftMesh = markNamedPart(makeMesh('sewing_needle_shaft', shaftGeo, matSteel));
    needleGroup.add(shaftMesh);
    shaftGeo.dispose();

    const eyeSlotGeo = makeRoundedBox(L.rEyeHead * 0.56, 0.072 * S, L.rEyeHead * 1.62, 0.005 * S, 1, 2.4);
    const eyeSlotMesh = markNamedPart(makeMesh('sewing_needle_eye_bore', eyeSlotGeo, matBore, false));
    eyeSlotMesh.position.set(0, 0.068 * S, 0);
    needleGroup.add(eyeSlotMesh);
    eyeSlotGeo.dispose();

    const collarGeo = new THREE.TorusGeometry(L.rShaft * 1.18, 0.007 * S, 8, 16);
    collarGeo.rotateX(Math.PI * 0.5);
    const collarMesh = markNamedPart(makeMesh('sewing_needle_collar', collarGeo, matBrass));
    collarMesh.position.set(0, 0.168 * S, 0);
    needleGroup.add(collarMesh);
    collarGeo.dispose();

    const eyeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    const eyeGemMesh = makeMesh('sewing_needle_accent_gem', eyeGemGeo, matGem, false);
    eyeGemMesh.position.set(0, -0.022 * S, 0);
    needleGroup.add(eyeGemMesh);
    eyeGemGeo.dispose();

    // Threaded yarn loop passing through the needle eye and resting on the floor
    const eyeWorld = pEye.clone().addScaledVector(needleDir, 0.068 * S);
    const loopGeo = makeTaperedTube(
      [
        [L.rBtn * 0.84, 0.024 * S, L.rBtn * 0.32],
        [L.rBtn * 0.96, L.rThread * 0.96, L.rBtn * 0.56],
        [eyeWorld.x + 0.03 * S, eyeWorld.y + 0.008 * S, eyeWorld.z + 0.02 * S],
        [eyeWorld.x - 0.02 * S, eyeWorld.y, eyeWorld.z - 0.03 * S],
        [L.rBtn * 1.16, L.rThread * 0.92, L.rBtn * 0.10],
        [L.rBtn * 0.94, 0.026 * S, -L.rBtn * 0.06]
      ],
      [L.rThread * 0.72, L.rThread * 0.78, L.rThread * 0.76, L.rThread * 0.74, L.rThread * 0.78, L.rThread * 0.72],
      lodSeg(22, 14),
      lodSeg(10, 8)
    );
    const loopMesh = markNamedPart(makeMesh('needle_thread_loop', loopGeo, matYarn));
    animGroup.add(loopMesh);
    loopGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.dishY + 0.098 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.rBtn * 0.54, L.rimTopY, L.rBtn * 0.54], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_button_body',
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