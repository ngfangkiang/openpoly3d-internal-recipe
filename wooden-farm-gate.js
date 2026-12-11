// Asset: wooden_farm_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked) | Rig: hinge_mechanism (dual swinging leaves)
// Style: vinyl_chibi cozy artisan timber with forged iron strap hinges, Z-braces & ranch lantern

export const meta = {
  id: 'wooden_farm_gate',
  name: 'Wooden Farm Gate',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'customizable_colorway'],
  sceneTags: ['farm', 'gate', 'fence', 'wooden', 'ranch', 'modular', 'pasture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular fence mating seam at x = -1.0m',
    snap_right: 'Right 2m modular fence mating seam at x = +1.0m',
    wall_mount: 'Front face of right gate post for small ranch signs or wreaths'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunlit_cedar',
      options: ['sunlit_cedar', 'weathered_barn', 'whitewash_ranch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.15,
      max: 1.75,
      step: 0.15
    },
    picketRows: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasOverheadArch: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Sunlit Ranch Arch Gate',
      values: {
        colorway: 'sunlit_cedar', accentColor: '', gateHeight: 1.45,
        picketRows: 3, hasOverheadArch: true, openAmount: 0.0, nightMode: false
      }
    },
    compact_min: {
      label: 'Low Pasture Gate',
      values: {
        colorway: 'weathered_barn', accentColor: '', gateHeight: 1.15,
        picketRows: 2, hasOverheadArch: false, openAmount: 0.0, nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Open Estate Gate',
      values: {
        colorway: 'whitewash_ranch', accentColor: '', gateHeight: 1.75,
        picketRows: 4, hasOverheadArch: true, openAmount: 0.7, nightMode: false
      }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Gate',
      values: {
        colorway: 'sunlit_cedar', accentColor: '#FF9E2C', gateHeight: 1.60,
        picketRows: 3, hasOverheadArch: true, openAmount: 0.4, nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Open Whitewash Picket Gate',
      values: {
        colorway: 'whitewash_ranch', accentColor: '#FF9E2C', gateHeight: 1.45,
        picketRows: 4, hasOverheadArch: false, openAmount: 0.5, nightMode: false
      }
    }
  },
  relatedAssets: [
    'wooden_pasture_fence',
    'farm_hay_bale_stack',
    'rustic_barn_mailbox',
    'wooden_water_trough'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunlit_cedar', 'weathered_barn', 'whitewash_ranch'], 'sunlit_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateHeight = clamp(options.gateHeight, 1.15, 1.75, 1.45);
  const picketRows = clampInt(options.picketRows, 2, 4, 3);
  const hasOverheadArch = options.hasOverheadArch !== undefined ? Boolean(options.hasOverheadArch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gateHeight, picketRows, hasOverheadArch, openAmount, nightMode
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
    sunlit_cedar: {
      wood: '#9C6B3F', woodDark: '#6E4726', stone: '#7A828E',
      iron: '#3A414A', brass: '#D4A24C', glass: '#DDF2FF', flame: '#FF9E2C',
      signBg: '#5C3A1E', signBorder: '#D4A24C', signText: '#FFF6E5'
    },
    weathered_barn: {
      wood: '#7D6856', woodDark: '#544539', stone: '#68707A',
      iron: '#2F353E', brass: '#B88C4A', glass: '#CFE4EE', flame: '#FF9E2C',
      signBg: '#463A30', signBorder: '#B88C4A', signText: '#F2E7D5'
    },
    whitewash_ranch: {
      wood: '#E8E0D2', woodDark: '#8F6A48', stone: '#8A8F96',
      iron: '#353C46', brass: '#D9A74A', glass: '#E2F6FF', flame: '#FFB347',
      signBg: '#6E4B2E', signBorder: '#E8E0D2', signText: '#FFF6E5'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunlit_cedar;
  const flameHex = resolveHex(accentColor, pal.flame);
  const smooth = roleProfile.smoothness || 2.35;

  const postX = 0.855;
  const postW = 0.165;
  const postD = 0.165;
  const plinthW = 0.23;
  const plinthH = 0.15;
  const plinthD = 0.23;
  const postH = hasOverheadArch ? gateHeight + 0.88 : gateHeight + 0.24;
  const totalH = hasOverheadArch ? postH + 0.26 : postH + 0.16;
  const gateClearBot = 0.11;
  const leafTopY = gateHeight;
  const leafH = leafTopY - gateClearBot;
  const hingeX = postX - postW * 0.5 - 0.016;
  const hingeZ = 0.032;
  const centerGap = 0.024;
  const leafW = hingeX - centerGap * 0.5;
  const stileW = 0.082;
  const stileD = 0.068;
  const railD = 0.044;
  const braceD = 0.056;
  const archSpanX = postX + postW * 0.5 + 0.04;
  const archBaseY = postH - 0.04;

  const L = strictLayout({
    tileW: 2.0,
    postX,
    postW,
    postD,
    plinthW,
    plinthH,
    plinthD,
    postH,
    totalH,
    gateClearBot,
    leafTopY,
    leafH,
    hingeX,
    hingeZ,
    centerGap,
    leafW,
    stileW,
    stileD,
    railD,
    braceD,
    archSpanX,
    archBaseY,
    picketRows,
    hasOverheadArch
  });

  const matWood = makeMat('mat_gate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, aoYRange: [0, L.totalH]
  });
  const matWoodDark = makeMat('mat_gate_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, aoYRange: [0, L.totalH]
  });
  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.totalH]
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matFlame = makeMat('mat_gate_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunlit_cedar;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_gate_wood) matByName.mat_gate_wood.color.set(p.wood);
    if (matByName.mat_gate_wood_dark) matByName.mat_gate_wood_dark.color.set(p.woodDark);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_glass) matByName.mat_gate_glass.color.set(p.glass);
    if (matByName.mat_gate_flame) {
      matByName.mat_gate_flame.color.set(fHex);
      setDayEmissive(matByName.mat_gate_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_gate_flame, fHex, 1.55);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018, 1, 2.4)));
  const postGeo = makeRoundedBox(L.postW, L.postH - L.plinthH + 0.03, L.postD, 0.018, { segments: 2, smoothness: smooth });
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036, 0.044, L.postD + 0.036, 0.010, 1, 2.6));
  const stubSpan = 1.0 - (L.postX + L.postW * 0.5) + 0.02;
  const stubRailGeo = makeRoundedBox(stubSpan, 0.095, 0.046, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });

  let postLeftMesh = null;
  let postRightMesh = null;

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const plinth = markNamedPart(makeMesh(`post_plinth_${tag}`, plinthGeo, matStone));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const post = markNamedPart(makeMesh(`gate_post_${tag}`, postGeo, matWoodDark));
    post.position.set(px, L.plinthH - 0.015 + (L.postH - L.plinthH + 0.03) * 0.5, 0);
    animGroup.add(post);
    if (sgn < 0) postLeftMesh = post; else postRightMesh = post;

    const collar = makeMesh(`post_collar_${tag}`, collarGeo, matIron);
    collar.position.set(px, L.plinthH + 0.022, 0);
    animGroup.add(collar);

    const stubCenterX = sgn * (1.0 - stubSpan * 0.5);
    const stubYs = [L.gateClearBot + 0.20, L.leafTopY - 0.16];
    for (let si = 0; si < stubYs.length; si++) {
      const stub = makeMesh(`fence_stub_rail_${tag}_${si + 1}`, stubRailGeo, matWood);
      stub.position.set(stubCenterX, stubYs[si], 0);
      animGroup.add(stub);
    }
  }
  plinthGeo.dispose();
  postGeo.dispose();
  collarGeo.dispose();
  stubRailGeo.dispose();

  const sillW = (L.postX - L.plinthW * 0.5) * 2 - 0.016;
  const sillGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(sillW, 0.046, 0.20, 0.012, 1, 2.5)));
  const sillMesh = markNamedPart(makeMesh('gate_threshold_sill', sillGeo, matStone));
  sillMesh.position.set(0, 0.023, 0);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const horseshoeGeo = new THREE.TorusGeometry(0.044, 0.010, 6, 12, Math.PI * 1.45);
  const horseshoe = makeMesh('post_lucky_horseshoe', horseshoeGeo, matBrass);
  horseshoe.position.set(L.postX, L.leafTopY - 0.22, L.postD * 0.5 + 0.008);
  horseshoe.rotation.z = Math.PI * 0.78;
  animGroup.add(horseshoe);
  horseshoeGeo.dispose();

  const buildLantern = (namePrefix, parentNode, anchorPos) => {
    const lGroup = new THREE.Group();
    lGroup.name = `${namePrefix}_group`;
    lGroup.position.set(anchorPos[0], anchorPos[1], anchorPos[2]);
    parentNode.add(lGroup);

    const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.088, 0], [0.088, 0], [0.042, 0.068], [-0.042, 0.068]],
      0.176, 0.008, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
    ));
    const cap = makeMesh(`${namePrefix}_cap`, capGeo, matIron);
    cap.position.set(0, -0.068, 0);
    lGroup.add(cap);
    capGeo.dispose();

    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.032, 0.145, 0.008, 1, 2.6));
    const base = makeMesh(`${namePrefix}_base`, baseGeo, matIron);
    base.position.set(0, -0.255, 0);
    lGroup.add(base);
    baseGeo.dispose();

    const glassGeo = makeRoundedBox(0.112, 0.175, 0.112, 0.010, 1, 2.5);
    const glass = makeMesh(`${namePrefix}_glass`, glassGeo, matGlass, false);
    glass.position.set(0, -0.158, 0);
    lGroup.add(glass);
    glassGeo.dispose();

    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));
    const flame = markNamedPart(makeMesh(`${namePrefix}_flame`, flameGeo, matFlame, false));
    flame.scale.set(0.85, 1.35, 0.85);
    flame.position.set(0, -0.165, 0);
    lGroup.add(flame);
    flameGeo.dispose();

    const barOffsets = [[-0.062, -0.062], [0.062, -0.062], [-0.062, 0.062], [0.062, 0.062]];
    for (let bi = 0; bi < barOffsets.length; bi++) {
      makeStrutBetween(
        `${namePrefix}_cage_${bi + 1}`,
        [barOffsets[bi][0], -0.066, barOffsets[bi][1]],
        [barOffsets[bi][0], -0.248, barOffsets[bi][1]],
        0.007, matIron, { embed: 0.008, radialSeg: 6, parent: lGroup }
      );
    }
    return lGroup;
  };

  if (L.hasOverheadArch) {
    const archPts = [
      [-L.archSpanX, 0.0],
      [-L.archSpanX, 0.13],
      [-0.36, 0.24],
      [0.0, 0.27],
      [0.36, 0.24],
      [L.archSpanX, 0.13],
      [L.archSpanX, 0.0],
      [0.42, 0.09],
      [0.0, 0.12],
      [-0.42, 0.09]
    ];
    const archGeo = makeBeveledExtrude(archPts, 0.155, 0.014, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 });
    const archMesh = markNamedPart(makeMesh('gate_overhead_arch', archGeo, matWoodDark));
    archMesh.position.set(0, L.archBaseY, 0);
    animGroup.add(archMesh);
    archGeo.dispose();

    const archCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.046, 0.195, 0.010, 1, 2.5));
    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      const postCap = makeMesh(`arch_post_cap_${tag}`, archCapGeo, matIron);
      postCap.position.set(sgn * L.postX, L.archBaseY + 0.015, 0);
      animGroup.add(postCap);

      makeStrutBetween(
        `arch_knee_brace_${tag}`,
        [sgn * (L.postX - L.postW * 0.42), L.archBaseY - 0.34, 0],
        [sgn * (L.postX - 0.38), L.archBaseY + 0.08, 0],
        0.036, matWoodDark, { embed: 0.025, radialSeg: 6, parent: animGroup }
      );
    }
    archCapGeo.dispose();

    const signGeo = makeRoundedBox(0.76, 0.20, 0.042, 0.012, 2, 2.4);
    const signBoard = markNamedPart(makeMesh('gate_ranch_signboard', signGeo, matWood));
    signBoard.position.set(0, L.archBaseY + 0.19, 0.088);
    animGroup.add(signBoard);
    signGeo.dispose();

    const signStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.18, 0.058, 0.006, 1, 2.6));
    for (const sgn of [-1, 1]) {
      const sStrap = makeMesh(`sign_mount_strap_${sgn < 0 ? 'l' : 'r'}`, signStrapGeo, matIron);
      sStrap.position.set(sgn * 0.28, L.archBaseY + 0.18, 0.072);
      animGroup.add(sStrap);
    }
    signStrapGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_farm_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.signBorder;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = pal.signBorder;
      ctx2d.beginPath();
      ctx2d.arc(54, h * 0.5, 14, 0, Math.PI * 2);
      ctx2d.arc(w - 54, h * 0.5, 14, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = pal.signText;
      ctx2d.font = 'bold 46px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('OAKRIDGE FARM', w * 0.5, h * 0.52, w - 150);
    }, { width: 512, height: 144, roughness: 0.62, metalness: 0.04 });

    mountSurfaceDecal('gate_sign_front_decal', signBoard, matSignDecal, [0.70, 0.165], {
      face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    makeStrutBetween(
      'arch_lantern_chain',
      [0, L.archBaseY + 0.10, 0],
      [0, L.archBaseY - 0.04, 0],
      0.011, matIron, { embed: 0.018, radialSeg: 6, parent: animGroup }
    );
    buildLantern('arch_lantern', animGroup, [0, L.archBaseY - 0.03, 0]);
  } else {
    const capBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.044, 0.046, L.postD + 0.044, 0.010, 1, 2.5));
    const capTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW - 0.018, 0.048, L.postD - 0.018, 0.012, 1, 2.4, 0.65));
    const rFinial = 0.036;
    const finialGeo = new THREE.SphereGeometry(rFinial, 10, 8);

    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      const px = sgn * L.postX;
      const capBase = makeMesh(`post_cap_base_${tag}`, capBaseGeo, matWood);
      capBase.position.set(px, L.postH + 0.018, 0);
      const capTop = makeMesh(`post_cap_top_${tag}`, capTopGeo, matWoodDark);
      capTop.position.set(px, L.postH + 0.060, 0);
      const finial = makeMesh(`post_finial_${tag}`, finialGeo, matBrass);
      finial.position.set(px, L.postH + 0.088 + rFinial * 0.72, 0);
      animGroup.add(capBase, capTop, finial);
    }
    capBaseGeo.dispose();
    capTopGeo.dispose();
    finialGeo.dispose();

    const bracketY = L.postH - 0.10;
    makeStrutBetween(
      'post_lantern_arm',
      [-L.postX, bracketY, L.postD * 0.35],
      [-L.postX, bracketY + 0.04, L.postD * 0.5 + 0.17],
      0.013, matIron, { embed: 0.025, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      'post_lantern_brace',
      [-L.postX, bracketY - 0.14, L.postD * 0.42],
      [-L.postX, bracketY + 0.02, L.postD * 0.5 + 0.12],
      0.010, matIron, { embed: 0.018, radialSeg: 6, parent: animGroup }
    );
    buildLantern('post_lantern', animGroup, [-L.postX, bracketY + 0.02, L.postD * 0.5 + 0.16]);
  }

  const stileGeo = makeRoundedBox(L.stileW, L.leafH, L.stileD, 0.012, { segments: 2, smoothness: smooth });
  const stileCapGeo = makeRoundedBox(L.stileW + 0.014, 0.036, L.stileD + 0.014, 0.010, 1, 2.5, 0.78);
  const innerSpanW = L.leafW - L.stileW * 1.6;
  const railH = Math.min(0.115, (L.leafH - 0.16) / (L.picketRows + 1.2));
  const railGeo = makeRoundedBox(innerSpanW, railH, L.railD, 0.010, { segments: 2, smoothness: smooth });
  const strapLen = Math.min(L.leafW * 0.56, 0.42);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapLen, 0.056, L.stileD + 0.016, 0.008, 1, 2.8));
  const rBarrel = 0.018;
  const barrelGeo = new THREE.CylinderGeometry(rBarrel, rBarrel, 0.084, 8);
  const rRivet = 0.009;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 6, 5);
  const rRing = 0.046;
  const ringGeo = new THREE.TorusGeometry(rRing, 0.010, 6, 12);

  const openAngle = openAmount * 1.42;
  const buildGateLeaf = (side) => {
    const isLeft = side === 'l';
    const dir = isLeft ? 1 : -1;
    const pivotX = isLeft ? -L.hingeX : L.hingeX;
    const pivotName = isLeft ? 'door_l_pivot' : 'door_r_pivot';

    const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [pivotX, 0, L.hingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-100, 100] },
      defaultOpenRatio: openAmount
    }));
    const leafOffset = makeOffsetGroup(pivot, `door_${side}_open_offset`, {
      rot: [0, isLeft ? -openAngle : openAngle, 0]
    });

    const localZ = -L.hingeZ;
    const hingeStileX = dir * (L.stileW * 0.5 + 0.008);
    const latchStileX = dir * (L.leafW - L.stileW * 0.5);
    const midLeafX = (hingeStileX + latchStileX) * 0.5;
    const midLeafY = L.gateClearBot + L.leafH * 0.5;

    const hingeStile = markNamedPart(makeMesh(`gate_leaf_${side}_hinge_stile`, stileGeo, matWood));
    hingeStile.position.set(hingeStileX, midLeafY, localZ);
    leafOffset.add(hingeStile);

    const latchStile = markNamedPart(makeMesh(`gate_leaf_${side}_latch_stile`, stileGeo, matWood));
    latchStile.position.set(latchStileX, midLeafY, localZ);
    leafOffset.add(latchStile);

    for (const [ci, cx] of [[1, hingeStileX], [2, latchStileX]]) {
      const sCap = makeMesh(`gate_leaf_${side}_stile_cap_${ci}`, stileCapGeo, matWoodDark);
      sCap.position.set(cx, L.leafTopY + 0.012, localZ);
      leafOffset.add(sCap);
    }

    const railBotY = L.gateClearBot + 0.13;
    const railTopY = L.leafTopY - 0.13;
    for (let ri = 0; ri < L.picketRows; ri++) {
      const t = L.picketRows > 1 ? ri / (L.picketRows - 1) : 0.5;
      const ry = railBotY + t * (railTopY - railBotY);
      const rail = makeMesh(`gate_leaf_${side}_rail_${ri + 1}`, railGeo, matWood);
      rail.position.set(midLeafX, ry, localZ);
      rail.rotation.z = (rand() - 0.5) * 0.022;
      leafOffset.add(rail);
    }

    const dx = Math.abs(latchStileX - hingeStileX) - L.stileW * 0.72;
    const dy = railTopY - railBotY;
    const braceLen = Math.hypot(dx, dy);
    const braceGeo = makeRoundedBox(braceLen, 0.072, L.braceD, 0.010, { segments: 2, smoothness: smooth });
    const brace = markNamedPart(makeMesh(`gate_leaf_${side}_z_brace`, braceGeo, matWoodDark));
    brace.position.set(midLeafX, (railBotY + railTopY) * 0.5, localZ);
    brace.rotation.z = isLeft ? Math.atan2(dy, dx) : -Math.atan2(dy, dx);
    leafOffset.add(brace);
    braceGeo.dispose();

    const hingeYs = [railBotY + 0.02, railTopY - 0.02];
    for (let hi = 0; hi < hingeYs.length; hi++) {
      const hy = hingeYs[hi];
      const strap = makeMesh(`gate_leaf_${side}_hinge_strap_${hi + 1}`, strapGeo, matIron);
      strap.position.set(dir * (strapLen * 0.5 + 0.008), hy, localZ);
      leafOffset.add(strap);

      const barrel = makeMesh(`gate_leaf_${side}_hinge_barrel_${hi + 1}`, barrelGeo, matIron);
      barrel.position.set(0, hy, 0);
      leafOffset.add(barrel);

      makeStrutBetween(
        `gate_post_${side}_pintle_${hi + 1}`,
        [isLeft ? -L.postX : L.postX, hy, L.hingeZ * 0.5],
        [pivotX, hy, L.hingeZ],
        0.014, matIron, { embed: 0.024, radialSeg: 6, parent: animGroup }
      );

      for (const rz of [-1, 1]) {
        const riv = makeMesh(`gate_leaf_${side}_rivet_${hi + 1}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(dir * (strapLen * 0.72), hy, localZ + rz * (L.stileD * 0.5 + 0.008));
        leafOffset.add(riv);
      }
    }

    for (const rz of [-1, 1]) {
      const handle = makeMesh(`gate_leaf_${side}_ring_${rz > 0 ? 'f' : 'b'}`, ringGeo, matIron);
      handle.position.set(dir * (L.leafW - L.stileW * 0.58), midLeafY + 0.04, localZ + rz * (L.stileD * 0.5 + 0.016));
      leafOffset.add(handle);
    }

    if (isLeft) {
      const latchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.082, L.stileD + 0.026, 0.008, 1, 2.6));
      const latchBox = markNamedPart(makeMesh('gate_latch_housing', latchBoxGeo, matIron));
      latchBox.position.set(L.leafW - 0.035, midLeafY + 0.14, localZ);
      leafOffset.add(latchBox);
      latchBoxGeo.dispose();

      const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.024, 0.024, 0.006, 1, 2.6));
      const bolt = makeMesh('gate_latch_bolt', boltGeo, matBrass);
      bolt.position.set(L.leafW + 0.012, midLeafY + 0.14, localZ + L.stileD * 0.5 + 0.014);
      leafOffset.add(bolt);
      boltGeo.dispose();
    } else {
      const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.076, L.stileD + 0.024, 0.008, 1, 2.6));
      const catchMesh = makeMesh('gate_latch_catch', catchGeo, matIron);
      catchMesh.position.set(-(L.leafW - 0.028), midLeafY + 0.14, localZ);
      leafOffset.add(catchMesh);
      catchGeo.dispose();
    }

    addAutoCollider(leafOffset, {
      name: `col_gate_leaf_${side}`,
      type: 'box',
      parentNode: leafOffset,
      layer: 'architecture'
    });
  };

  buildGateLeaf('l');
  buildGateLeaf('r');

  stileGeo.dispose();
  stileCapGeo.dispose();
  railGeo.dispose();
  strapGeo.dispose();
  barrelGeo.dispose();
  rivetGeo.dispose();
  ringGeo.dispose();

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('wall_mount', animGroup, [L.postX, L.leafTopY * 0.68, L.postD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  if (postLeftMesh) {
    addAutoCollider(postLeftMesh, { name: 'col_post_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  }
  if (postRightMesh) {
    addAutoCollider(postRightMesh, { name: 'col_post_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}