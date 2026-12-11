// Asset: hanging_shop_cloth | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Wall-mounted stylized shop cloth (noren/market banner) with timber valance, turned rod, swaying panels, and optional night lantern.

export const meta = {
  id: 'hanging_shop_cloth',
  name: 'Hanging Shop Cloth',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mountable', 'shop_signage', 'swaying_cloth', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['shop', 'cloth', 'noren', 'banner', 'signage', 'market', 'storefront', 'lantern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the timber valance beam for small signage toppers, charms, or ivy',
    slot_1: 'Right iron bracket hook for a hanging shop lantern or welcome bell',
    slot_2: 'Left iron bracket hook for a secondary hanging charm or wind chime'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'indigo_linen',
      options: ['indigo_linen', 'crimson_market', 'sage_apothecary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clothWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 0.95,
      max: 1.95,
      step: 0.05
    },
    panelCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSideLantern: {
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
      label: 'Indigo Noren Shop Cloth',
      values: { colorway: 'indigo_linen', accentColor: '', clothWidth: 1.45, panelCount: 3, hasSideLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stall Cloth',
      values: { colorway: 'sage_apothecary', accentColor: '', clothWidth: 0.95, panelCount: 2, hasSideLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Market Banner Cloth',
      values: { colorway: 'crimson_market', accentColor: '', clothWidth: 1.95, panelCount: 4, hasSideLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Lantern Shop Cloth',
      values: { colorway: 'indigo_linen', accentColor: '#FF9E2C', clothWidth: 1.50, panelCount: 3, hasSideLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Twin-Panel Banner',
      values: { colorway: 'crimson_market', accentColor: '#00E5FF', clothWidth: 1.75, panelCount: 2, hasSideLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_shop_signboard',
    'hanging_paper_lantern',
    'market_awning_canopy',
    'wooden_display_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeSubdividedSheet, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['indigo_linen', 'crimson_market', 'sage_apothecary'], 'indigo_linen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clothWidth = clamp(options.clothWidth, 0.95, 1.95, 1.45);
  const panelCount = clampInt(options.panelCount, 2, 4, 3);
  const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, clothWidth, panelCount, hasSideLantern, nightMode, scale: scaleVal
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
    indigo_linen: {
      cloth: '#2C4A7A',
      trim: '#F2E5C9',
      wood: '#8C5B34',
      rod: '#C89B5B',
      iron: '#3A414A',
      brass: '#D4A24C',
      glow: '#FF9E2C',
      crestBg: '#223A61',
      crestInk: '#FFF4DC'
    },
    crimson_market: {
      cloth: '#B83644',
      trim: '#FFF2D6',
      wood: '#7A4C2A',
      rod: '#C69454',
      iron: '#353B45',
      brass: '#E0AE4F',
      glow: '#FFB140',
      crestBg: '#8F2632',
      crestInk: '#FFF5E1'
    },
    sage_apothecary: {
      cloth: '#3D7A5A',
      trim: '#EFE4C8',
      wood: '#94673D',
      rod: '#D0A768',
      iron: '#3D464B',
      brass: '#CFA04E',
      glow: '#FFE082',
      crestBg: '#2D5E44',
      crestInk: '#FFF6E3'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.indigo_linen;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalClothW = clothWidth * S;
  const clothH = 0.74 * S;
  const clothThick = 0.016 * S;
  const slitGap = 0.032 * S;
  const panelW = (totalClothW - slitGap * (panelCount - 1)) / panelCount;
  const rodW = totalClothW + 0.24 * S;
  const rRod = 0.024 * S;
  const ledgerW = totalClothW + 0.16 * S;
  const ledgerH = 0.14 * S;
  const ledgerD = 0.056 * S;
  const bracketReach = 0.26 * S;
  const bracketX = totalClothW * 0.44;
  const rodY = 0.86 * S;
  const rodZ = ledgerD + bracketReach - 0.035 * S;
  const valanceY = rodY + 0.105 * S;
  const valanceW = ledgerW + 0.08 * S;
  const valanceD = bracketReach + ledgerD + 0.05 * S;
  const rBolt = 0.013 * S;
  const rLantern = 0.082 * S;
  const lanternH = 0.20 * S;
  const rBead = 0.016 * S;

  const L = strictLayout({
    S, totalClothW, clothH, clothThick, slitGap, panelW, panelCount, hasSideLantern,
    rodW, rRod, ledgerW, ledgerH, ledgerD, bracketReach, bracketX,
    rodY, rodZ, valanceY, valanceW, valanceD, rBolt, rLantern, lanternH, rBead
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const matCloth = makeMat('mat_cloth_primary', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matTrim = makeMat('mat_cloth_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_timber_frame', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03
  });
  const matRod = makeMat('mat_bamboo_rod', 'wood_natural', {
    color: pal.rod,
    roughness: 0.58,
    metalness: 0.04
  });
  const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLantern = makeMat('mat_lantern_paper', 'emissive_core', {
    color: '#FFF3DA',
    roughness: 0.42,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.indigo_linen;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cloth_primary) matByName.mat_cloth_primary.color.set(p.cloth);
    if (matByName.mat_cloth_trim) matByName.mat_cloth_trim.color.set(p.trim);
    if (matByName.mat_timber_frame) matByName.mat_timber_frame.color.set(p.wood);
    if (matByName.mat_bamboo_rod) matByName.mat_bamboo_rod.color.set(p.rod);
    if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_lantern_paper) {
      setDayEmissive(matByName.mat_lantern_paper, gHex, 0.14);
      setNightEmissive(matByName.mat_lantern_paper, gHex, 1.45);
    }
  });

  // 1. Wall-mounted timber ledger & back mounting cleats
  const ledgerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ledgerW, L.ledgerH, L.ledgerD, 0.014 * S, 2, smoothVal));
  const ledgerMesh = markNamedPart(makeMesh('wall_backplate', ledgerGeo, matWood));
  ledgerMesh.position.set(0, L.rodY + 0.02 * S, L.ledgerD * 0.5);
  animGroup.add(ledgerMesh);
  ledgerGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.095 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.115 * S, 0.016 * S, 0.006 * S, 1, 2.6));
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.056 * S, L.bracketReach + 0.03 * S, 0.010 * S, 2, smoothVal));
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.068 * S, 0.062 * S, 0.012 * S, 2, 2.4));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * L.bracketX;

    const cleat = makeMesh(`wall_cleat_${tag}`, cleatGeo, matIron);
    cleat.position.set(bx, L.rodY + 0.02 * S, 0.008 * S);
    animGroup.add(cleat);

    const plate = makeMesh(`bracket_plate_${tag}`, plateGeo, matIron);
    plate.position.set(bx, L.rodY + 0.015 * S, L.ledgerD + 0.004 * S);
    animGroup.add(plate);

    for (const [bIdx, byOff] of [[1, 0.038 * S], [2, -0.038 * S]]) {
      const bolt = makeMesh(`wall_bolt_${tag}_${bIdx}`, boltGeo, matBrass);
      bolt.position.set(bx, L.rodY + 0.015 * S + byOff, L.ledgerD + 0.012 * S);
      animGroup.add(bolt);
    }

    const arm = markNamedPart(makeMesh(`bracket_arm_${tag}`, armGeo, matWood));
    arm.position.set(bx, L.rodY + 0.038 * S, L.ledgerD + L.bracketReach * 0.5 - 0.01 * S);
    animGroup.add(arm);

    makeStrutBetween(
      `bracket_brace_${tag}`,
      [bx, L.rodY - 0.042 * S, L.ledgerD - 0.005 * S],
      [bx, L.rodY + 0.028 * S, L.rodZ - 0.045 * S],
      [0.014 * S, 0.012 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    const clampMesh = makeMesh(`rod_clamp_${tag}`, clampGeo, matIron);
    clampMesh.position.set(bx, L.rodY, L.rodZ);
    animGroup.add(clampMesh);
  }
  cleatGeo.dispose();
  plateGeo.dispose();
  armGeo.dispose();
  boltGeo.dispose();
  clampGeo.dispose();

  // 2. Stepped top timber valance eave (rich top-down & 3/4 silhouette)
  const valanceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.valanceW, 0.046 * S, L.valanceD, 0.014 * S, 2, smoothVal, 0.94));
  const valanceMesh = markNamedPart(makeMesh('valance_beam', valanceGeo, matWood));
  valanceMesh.position.set(0, L.valanceY, L.valanceD * 0.5 + 0.002 * S);
  animGroup.add(valanceMesh);
  valanceGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.valanceW - 0.08 * S, 0.032 * S, L.valanceD - 0.075 * S, 0.010 * S, 2, smoothVal));
  const ridgeMesh = markNamedPart(makeMesh('valance_ridge', ridgeGeo, matIron));
  ridgeMesh.position.set(0, L.valanceY + 0.032 * S, L.valanceD * 0.5 - 0.012 * S);
  animGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  const headerPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.042 * S, 0.018 * S, 0.006 * S, 1, 2.5));
  const headerPlaque = markNamedPart(makeMesh('valance_center_plaque', headerPlaqueGeo, matBrass));
  headerPlaque.position.set(0, L.valanceY, L.valanceD + 0.006 * S);
  animGroup.add(headerPlaque);
  headerPlaqueGeo.dispose();

  // 3. Turned hanging pole & brass finial endcaps (watertight lathe)
  const halfRod = L.rodW * 0.5;
  const rodProfile = [
    [0, -halfRod],
    [L.rRod * 0.86, -halfRod],
    [L.rRod, -halfRod + 0.03 * S],
    [L.rRod * 1.06, -halfRod * 0.35],
    [L.rRod, 0],
    [L.rRod * 1.06, halfRod * 0.35],
    [L.rRod, halfRod - 0.03 * S],
    [L.rRod * 0.86, halfRod],
    [0, halfRod]
  ];
  const rodGeo = makeLatheProfile(rodProfile, 14, null, 38);
  const rodMesh = markNamedPart(makeMesh('hanging_rod', rodGeo, matRod));
  rodMesh.rotation.z = -Math.PI * 0.5;
  rodMesh.position.set(0, L.rodY, L.rodZ);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  const finialProfile = [
    [0, 0],
    [L.rRod * 1.18, 0],
    [L.rRod * 1.24, 0.016 * S],
    [L.rRod * 0.92, 0.030 * S],
    [L.rRod * 1.32, 0.052 * S],
    [L.rRod * 1.10, 0.072 * S],
    [L.rRod * 0.45, 0.088 * S],
    [0, 0.094 * S]
  ];
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile(finialProfile, 12, null, 35));
  for (const sx of [-1, 1]) {
    const finial = markNamedPart(makeMesh(`rod_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass));
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (halfRod - 0.012 * S), L.rodY, L.rodZ);
    animGroup.add(finial);
  }
  finialGeo.dispose();

  // 4. Swaying Shop Cloth Assembly (Zeroed Rest Pose pivot + preview breeze offset)
  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0, L.rodY, L.rodZ], {
    role: 'cloth_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-22, 22] },
    idleMotion: { swayAmpDeg: 6, swayHz: 0.55 }
  }));
  const flagOffset = makeOffsetGroup(flagPivot, 'flag_sway_offset', { rot: [0.055, 0, 0] });

  const matCrestFront = makeCanvasDecal('mat_cloth_crest_front', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = pal.crestBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.crestInk;
    ctx2d.lineWidth = w * 0.048;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = w * 0.022;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.66, 0, Math.PI * 2);
    ctx2d.stroke();

    // Stylized 4-petal market emblem diamond inside crest
    ctx2d.fillStyle = pal.crestInk;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rOuter * 0.46);
    ctx2d.lineTo(cx + rOuter * 0.34, cy);
    ctx2d.lineTo(cx, cy + rOuter * 0.46);
    ctx2d.lineTo(cx - rOuter * 0.34, cy);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.crestBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.02, clipCircle: true });

  const matCrestBack = makeCanvasDecal('mat_cloth_maker_back', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.crestBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.crestInk;
    ctx2d.lineWidth = w * 0.055;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.32, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.crestInk;
    ctx2d.fillRect(cx - w * 0.14, cy - h * 0.04, w * 0.28, h * 0.08);
  }, { width: 128, height: 128, roughness: 0.85, metalness: 0.02, clipCircle: true });

  const loopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.rRod * 2.55, L.rRod * 2.45, 0.011 * S, 2, 2.3));
  const hemGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW * 1.02, 0.058 * S, L.clothThick + 0.012 * S, 0.008 * S, 1, 2.4));
  const beadGeo = new THREE.SphereGeometry(L.rBead, 8, 6);

  const panelStartX = -L.totalClothW * 0.5 + L.panelW * 0.5;
  const decalSize = Math.min(L.panelW * 0.62, L.clothH * 0.36);

  for (let i = 0; i < L.panelCount; i++) {
    const idx = i + 1;
    const px = panelStartX + i * (L.panelW + L.slitGap);
    const tiltZ = (rand() - 0.5) * 0.032;
    const curveVar = (0.018 + (i % 2) * 0.006) * S;

    const panelGeo = makeSubdividedSheet(L.panelW, L.clothH, L.clothThick, {
      segX: 8,
      segY: 10,
      topWidthRatio: 1.0,
      bottomWidthRatio: 1.035,
      curveZ: curveVar,
      slopeZ: 0.012 * S,
      pleatAmp: 0.007 * S,
      pleatCount: 2,
      centered: false
    });
    const panelMesh = markNamedPart(makeMesh(`cloth_panel_${idx}`, panelGeo, matCloth));
    panelMesh.position.set(px, -L.rRod * 0.55, 0);
    panelMesh.rotation.z = tiltZ;
    flagOffset.add(panelMesh);
    panelGeo.dispose();

    // Twin woven hanging loops clasping the rod cleanly into top hem
    for (const [lIdx, lxFrac] of [[1, -0.30], [2, 0.30]]) {
      const loop = makeMesh(`cloth_loop_${idx}_${lIdx}`, loopGeo, matTrim);
      loop.position.set(px + lxFrac * L.panelW, -0.008 * S, 0);
      flagOffset.add(loop);
    }

    // Contrasting bottom hem trim + brass corner weights
    const hemY = -L.rRod * 0.55 - L.clothH + 0.028 * S;
    const hem = makeMesh(`cloth_hem_${idx}`, hemGeo, matTrim);
    hem.position.set(px, hemY, 0.014 * S);
    hem.rotation.z = tiltZ;
    flagOffset.add(hem);

    const bead = makeMesh(`cloth_weight_${idx}`, beadGeo, matBrass);
    bead.position.set(px, hemY - 0.036 * S, 0.015 * S);
    flagOffset.add(bead);

    // Front circular shop crest decal conformed to each cloth panel
    mountSurfaceDecal(`cloth_crest_front_${idx}`, panelMesh, matCrestFront, [decalSize, decalSize], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0055 * S,
      offsetUV: [0, 0.04 * S],
      conformToSurface: 'auto',
      parent: flagOffset
    });

    // Subtle back maker seal on center/first panel for 360-degree craft
    if (i === Math.floor(L.panelCount * 0.5)) {
      mountSurfaceDecal(`cloth_seal_back_${idx}`, panelMesh, matCrestBack, [decalSize * 0.56, decalSize * 0.56], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0055 * S,
        offsetUV: [0, 0.05 * S],
        conformToSurface: 'auto',
        parent: flagOffset
      });
    }
  }
  loopGeo.dispose();
  hemGeo.dispose();
  beadGeo.dispose();

  // 5. Asymmetric Focal Accent: Optional Hanging Shop Lantern on Right Bracket (-X)
  const hookX = -L.bracketX - 0.095 * S;
  const hookTipY = L.rodY - 0.025 * S;
  const hookTipZ = L.rodZ + 0.065 * S;

  if (L.hasSideLantern) {
    const hookPts = [
      [-L.bracketX + 0.01 * S, L.rodY + 0.038 * S, L.rodZ - 0.03 * S],
      [-L.bracketX - 0.055 * S, L.rodY + 0.042 * S, L.rodZ + 0.015 * S],
      [hookX, L.rodY + 0.015 * S, hookTipZ],
      [hookX, hookTipY, hookTipZ]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.012 * S, 0.010 * S, 0.009 * S, 0.008 * S], 12, 8);
    const hookMesh = markNamedPart(makeMesh('lantern_hook_arm', hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const lanternTopY = hookTipY - 0.075 * S;
    makeStrutBetween(
      'lantern_chain',
      [hookX, hookTipY + 0.006 * S, hookTipZ],
      [hookX, lanternTopY - 0.012 * S, hookTipZ],
      [0.007 * S, 0.007 * S],
      matIron,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );

    const lanternCenterY = lanternTopY - L.lanternH * 0.5;
    const bodyProfile = [
      [0, -L.lanternH * 0.5],
      [L.rLantern * 0.55, -L.lanternH * 0.5],
      [L.rLantern * 0.88, -L.lanternH * 0.34],
      [L.rLantern * 1.0, -L.lanternH * 0.12],
      [L.rLantern * 0.94, 0],
      [L.rLantern * 1.0, L.lanternH * 0.12],
      [L.rLantern * 0.88, L.lanternH * 0.34],
      [L.rLantern * 0.55, L.lanternH * 0.5],
      [0, L.lanternH * 0.5]
    ];
    const bodyGeo = makeLatheProfile(bodyProfile, 14, null, 36);
    const lanternBody = markNamedPart(makeMesh('shop_lantern_body', bodyGeo, matLantern));
    lanternBody.position.set(hookX, lanternCenterY, hookTipZ);
    animGroup.add(lanternBody);
    bodyGeo.dispose();

    const capProfile = [
      [0, 0],
      [L.rLantern * 0.64, 0],
      [L.rLantern * 0.68, 0.018 * S],
      [L.rLantern * 0.42, 0.032 * S],
      [0, 0.036 * S]
    ];
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(capProfile, 12, null, 32));
    const capTop = makeMesh('lantern_cap_top', capGeo, matBrass);
    capTop.position.set(hookX, lanternTopY - 0.008 * S, hookTipZ);
    animGroup.add(capTop);

    const capBot = makeMesh('lantern_cap_bot', capGeo, matBrass);
    capBot.rotation.x = Math.PI;
    capBot.position.set(hookX, lanternTopY - L.lanternH + 0.008 * S, hookTipZ);
    animGroup.add(capBot);
    capGeo.dispose();

    const tasselProfile = [
      [0, 0],
      [0.010 * S, -0.012 * S],
      [0.018 * S, -0.068 * S],
      [0.012 * S, -0.088 * S],
      [0, -0.094 * S]
    ];
    const tasselGeo = makeLatheProfile(tasselProfile, 10, null, 35);
    const tassel = makeMesh('lantern_tassel', tasselGeo, matCloth);
    tassel.position.set(hookX, lanternTopY - L.lanternH - 0.018 * S, hookTipZ);
    animGroup.add(tassel);
    tasselGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.valanceY + 0.05 * S, L.valanceD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [hookX, hookTipY, hookTipZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.bracketX + 0.095 * S, hookTipY, hookTipZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([ledgerMesh, valanceMesh, rodMesh], {
    name: 'col_shop_cloth_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(flagOffset, {
    name: 'col_shop_cloth_drape',
    type: 'box',
    parentNode: flagOffset,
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