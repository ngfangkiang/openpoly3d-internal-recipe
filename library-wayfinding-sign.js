// Asset: library_wayfinding_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'library_wayfinding_sign',
  name: 'Library Wayfinding Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_signage', 'illuminated_prop', 'customizable_colorway'],
  sceneTags: ['library', 'wayfinding', 'sign', 'signpost', 'directory', 'campus', 'lamp', 'wood', 'brass'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial crest for tiny decorative birds, status icons, or seasonal ornaments',
    slot_1: 'Front-left plinth ledge for a small potted plant, lantern, or stacked books',
    wall_mount: 'Upper directory frame header for small notices or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_oak',
      options: ['heritage_oak', 'midnight_archive', 'modern_atrium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.20,
      max: 3.10,
      step: 0.05
    },
    bladeCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasReadingLantern: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Heritage Oak Directory',
      values: {
        colorway: 'heritage_oak',
        accentColor: '',
        signHeight: 2.55,
        bladeCount: 3,
        hasReadingLantern: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Atrium Post',
      values: {
        colorway: 'modern_atrium',
        accentColor: '',
        signHeight: 2.20,
        bladeCount: 2,
        hasReadingLantern: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Hall Wayfinder',
      values: {
        colorway: 'heritage_oak',
        accentColor: '',
        signHeight: 3.10,
        bladeCount: 4,
        hasReadingLantern: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Evening Archive Lamp',
      values: {
        colorway: 'midnight_archive',
        accentColor: '#FF9E2C',
        signHeight: 2.65,
        bladeCount: 3,
        hasReadingLantern: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Four-Way Modern Hub',
      values: {
        colorway: 'modern_atrium',
        accentColor: '#00E5FF',
        signHeight: 2.40,
        bladeCount: 4,
        hasReadingLantern: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'library_reading_desk',
    'library_book_return_drop',
    'brass_bankers_lamp',
    'wooden_catalog_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_oak', 'midnight_archive', 'modern_atrium'], 'heritage_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.20, 3.10, 2.55);
  const bladeCount = clampInt(options.bladeCount, 2, 4, 3);
  const hasReadingLantern = options.hasReadingLantern !== undefined ? Boolean(options.hasReadingLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, bladeCount, hasReadingLantern, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    heritage_oak: {
      wood: '#8C5A34',
      trimWood: '#563620',
      stone: '#7B8088',
      metal: '#D4A24C',
      iron: '#3A414A',
      enamel: '#2C5E44',
      paper: '#F6EEDC',
      glow: '#FF9E2C'
    },
    midnight_archive: {
      wood: '#5B3B2B',
      trimWood: '#3A251B',
      stone: '#5E646E',
      metal: '#C2944B',
      iron: '#2E343D',
      enamel: '#284A78',
      paper: '#F1EBE0',
      glow: '#7BE3FF'
    },
    modern_atrium: {
      wood: '#C29668',
      trimWood: '#464E59',
      stone: '#8B929B',
      metal: '#B6C2CE',
      iron: '#373E47',
      enamel: '#C85A42',
      paper: '#F5F7FA',
      glow: '#FFE09E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = signHeight * S;
  const baseW = 0.62 * S;
  const baseD = 0.62 * S;
  const baseFootH = 0.085 * S;
  const baseTierH = 0.115 * S;
  const plinthTopY = baseFootH + baseTierH - 0.014 * S;
  const postW = 0.145 * S;
  const finialH = 0.24 * S;
  const postTopY = totalH - finialH;
  const postH = postTopY - (plinthTopY - 0.02 * S);
  const postCenterY = (plinthTopY - 0.02 * S) + postH * 0.5;

  const dirW = 0.52 * S;
  const dirH = 0.66 * S;
  const dirD = 0.075 * S;
  const dirCenterY = Math.min(plinthTopY + 0.86 * S, postTopY - 0.96 * S);
  const dirZ = postW * 0.5 + dirD * 0.5 - 0.012 * S;

  const bladeW = 0.56 * S;
  const bladeH = 0.125 * S;
  const bladeD = 0.032 * S;
  const bladeStepY = 0.165 * S;
  const bladesTopY = postTopY - 0.15 * S;
  const bladesStartY = bladesTopY - (bladeCount - 1) * bladeStepY;

  const lanternArmY = postTopY - 0.22 * S;
  const lanternArmX = 0.44 * S;
  const lanternDropY = 0.10 * S;
  const lanternCenterY = lanternArmY - lanternDropY - 0.14 * S;
  const rLantern = 0.088 * S;
  const finialTopY = postTopY + finialH;

  const L = strictLayout({
    S, totalH, baseW, baseD, baseFootH, baseTierH, plinthTopY,
    postW, postH, postCenterY, postTopY, finialH, finialTopY,
    dirW, dirH, dirD, dirCenterY, dirZ,
    bladeCount, bladeW, bladeH, bladeD, bladeStepY, bladesStartY, bladesTopY,
    hasReadingLantern, lanternArmY, lanternArmX, lanternDropY, lanternCenterY, rLantern
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_sign_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, aoMode: 'warm'
  });
  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, aoMode: 'warm'
  });
  const matTrimWood = makeMat('mat_sign_trim_wood', 'wood_natural', {
    color: pal.trimWood, roughness: 0.68, metalness: 0.04, aoMode: 'warm'
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matEnamel = makeMat('mat_sign_enamel', 'secondary_trim', {
    color: pal.enamel, roughness: 0.42, metalness: 0.08, clearcoat: 0.25, clearcoatRoughness: 0.25
  });
  const matPaper = makeMat('mat_sign_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.78, metalness: 0.01
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_sign_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });

  const matDirDecal = makeCanvasDecal('mat_sign_directory_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paper;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.fillStyle = pal.enamel;
    ctx2d.fillRect(24, 24, w - 48, 86);

    ctx2d.fillStyle = '#FFF9EC';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CENTRAL LIBRARY', w * 0.5, 67, w - 84);

    const rows = [
      ['F1', 'FICTION & READING', '->'],
      ['F2', 'SCIENCE & ARCHIVES', '->'],
      ['F3', 'QUIET STUDY HALL', '^'],
      ['B1', 'RARE MANUSCRIPTS', '<-']
    ];
    let yRow = 152;
    for (const [floorCode, label, arrow] of rows) {
      ctx2d.fillStyle = pal.enamel;
      ctx2d.fillRect(36, yRow - 24, 66, 48);
      ctx2d.fillStyle = '#FFF9EC';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(floorCode, 69, yRow + 1, 56);

      ctx2d.fillStyle = '#2B241D';
      ctx2d.font = 'bold 23px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(label, 118, yRow + 1, 290);

      ctx2d.fillStyle = pal.enamel;
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'right';
      ctx2d.fillText(arrow, w - 40, yRow + 1, 48);

      ctx2d.strokeStyle = 'rgba(140, 110, 74, 0.35)';
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.moveTo(36, yRow + 36);
      ctx2d.lineTo(w - 36, yRow + 36);
      ctx2d.stroke();
      yRow += 80;
    }

    ctx2d.fillStyle = '#5A4A3A';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('INFO DESK AT MAIN ATRIUM', w * 0.5, h - 42, w - 80);
  }, {
    width: 512, height: 512, transparent: false, roughness: 0.44, metalness: 0.04,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.32
  });

  const matRearDecal = makeCanvasDecal('mat_sign_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.enamel;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFF9EC';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIBRARY HOURS', w * 0.5, 68, w - 56);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('MON-SAT 08:00-21:00', w * 0.5, 130, w - 56);
    ctx2d.fillText('SUN 10:00-18:00', w * 0.5, 174, w - 56);
    ctx2d.fillStyle = pal.metal;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('QUIET READING ZONE', w * 0.5, 222, w - 56);
  }, { width: 256, height: 256, transparent: false, roughness: 0.40, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_stone) matByName.mat_sign_stone.color.set(p.stone);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_sign_trim_wood) matByName.mat_sign_trim_wood.color.set(p.trimWood);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.metal);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_enamel) matByName.mat_sign_enamel.color.set(p.enamel);
    if (matByName.mat_sign_paper) matByName.mat_sign_paper.color.set(p.paper);
    if (matByName.mat_sign_glow) {
      matByName.mat_sign_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sign_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_sign_glow, gHex, 1.75);
    }
    if (matByName.mat_sign_directory_decal) {
      setDayEmissive(matByName.mat_sign_directory_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_sign_directory_decal, gHex, 0.32);
    }
  });

  // 1. Stepped Plinth Base & Brass Collar
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseFootH, L.baseD, 0.022 * S, 2, smooth));
  const padMesh = markNamedPart(makeMesh('sign_base_pad', padGeo, matStone));
  padMesh.position.set(0, L.baseFootH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const tierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, L.baseTierH, L.baseD - 0.14 * S, 0.020 * S, 2, smooth, 0.88));
  const tierMesh = markNamedPart(makeMesh('sign_base_tier', tierGeo, matTrimWood));
  tierMesh.position.set(0, L.baseFootH - 0.014 * S + L.baseTierH * 0.5, 0);
  animGroup.add(tierMesh);
  tierGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S], [0.014 * S, 0.028 * S], [0, 0.030 * S]
  ], 8);
  let boltIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`sign_base_bolt_${boltIdx++}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.5 - 0.048 * S), L.baseFootH - 0.008 * S, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.145 * S, 0],
    [0.140 * S, 0.028 * S],
    [0.118 * S, 0.068 * S],
    [0.112 * S, 0.105 * S],
    [0.095 * S, 0.135 * S],
    [0, 0.135 * S]
  ], 14));
  const collarMesh = markNamedPart(makeMesh('sign_post_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.plinthTopY - 0.015 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. Main Timber Post, Trim Rings & Open-Book Finial
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postW, 0.024 * S, 2, smooth, 0.94);
  const postMesh = markNamedPart(makeMesh('sign_main_post', postGeo, matWood));
  postMesh.position.set(0, L.postCenterY, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const postRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026 * S, 0.036 * S, L.postW + 0.026 * S, 0.010 * S, 1, 2.8));
  for (const [idx, ry] of [[1, L.dirCenterY - L.dirH * 0.5 - 0.065 * S], [2, L.dirCenterY + L.dirH * 0.5 + 0.085 * S]]) {
    const ring = makeMesh(`sign_post_ring_${idx}`, postRingGeo, matBrass);
    ring.position.set(0, ry, 0);
    animGroup.add(ring);
  }
  postRingGeo.dispose();

  const capitalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.098 * S, 0],
    [0.125 * S, 0.032 * S],
    [0.118 * S, 0.062 * S],
    [0.088 * S, 0.084 * S],
    [0.048 * S, 0.112 * S],
    [0.062 * S, 0.132 * S],
    [0, 0.136 * S]
  ], 14));
  const capitalMesh = markNamedPart(makeMesh('sign_finial_cap', capitalGeo, matBrass));
  capitalMesh.position.set(0, L.postTopY - 0.014 * S, 0);
  animGroup.add(capitalMesh);
  capitalGeo.dispose();

  // Open-book finial crest (unmistakable library silhouette in 4 views)
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.135 * S, 0.008 * S, 1, 2.6));
  const spineMesh = makeMesh('sign_finial_book_spine', spineGeo, matBrass);
  spineMesh.position.set(0, L.postTopY + 0.126 * S, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const coverGeo = makeRoundedBox(0.096 * S, 0.014 * S, 0.138 * S, 0.004 * S, 1, 2.6);
  const pageGeo = makeRoundedBox(0.086 * S, 0.022 * S, 0.122 * S, 0.005 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const cover = makeMesh(`sign_finial_cover_${sx > 0 ? 'l' : 'r'}`, coverGeo, matEnamel);
    cover.position.set(sx * 0.052 * S, L.postTopY + 0.144 * S, 0);
    cover.rotation.z = sx * 0.34;
    animGroup.add(cover);

    const pages = makeMesh(`sign_finial_pages_${sx > 0 ? 'l' : 'r'}`, pageGeo, matPaper);
    pages.position.set(sx * 0.050 * S, L.postTopY + 0.160 * S, 0);
    pages.rotation.z = sx * 0.34;
    animGroup.add(pages);
  }
  coverGeo.dispose();
  pageGeo.dispose();

  // 3. Front Recessed Directory Board + Hood Light + Rear Hours Plaque
  const dirFrameGeo = makeRecessedPanel(L.dirW, L.dirH, L.dirD, 0.042 * S, 0.028 * S, 0.014 * S, { upAxis: '+z' });
  const dirFrameMesh = markNamedPart(makeMesh('sign_directory_frame', dirFrameGeo, matTrimWood));
  dirFrameMesh.position.set(0, L.dirCenterY, L.dirZ);
  animGroup.add(dirFrameMesh);
  dirFrameGeo.dispose();

  mountSurfaceDecal('sign_directory_decal', dirFrameMesh, matDirDecal, [L.dirW - 0.092 * S, L.dirH - 0.092 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.024 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const dirGlassGeo = makeRoundedBox(L.dirW - 0.088 * S, L.dirH - 0.088 * S, 0.006 * S, 0.002 * S, 1, 2.8);
  const dirGlassMesh = makeMesh('sign_directory_glass', dirGlassGeo, matGlass, false);
  dirGlassMesh.position.set(0, L.dirCenterY, L.dirZ + L.dirD * 0.5 - 0.011 * S);
  animGroup.add(dirGlassMesh);
  dirGlassGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.045 * S, 0.046 * S, L.postW + 0.052 * S, 0.010 * S, 1, 2.8));
  for (const [bIdx, by] of [[1, L.dirCenterY + L.dirH * 0.34], [2, L.dirCenterY - L.dirH * 0.34]]) {
    const br = makeMesh(`sign_dir_bracket_${bIdx}`, bracketGeo, matBrass);
    br.position.set(0, by, 0.012 * S);
    animGroup.add(br);
  }
  bracketGeo.dispose();

  // Directory Brass Awning Hood & Warm Reading LED Bar
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dirW + 0.036 * S, 0.034 * S, L.dirD + 0.068 * S, 0.010 * S, 2, 2.5));
  const hoodMesh = markNamedPart(makeMesh('sign_dir_hood', hoodGeo, matBrass));
  hoodMesh.position.set(0, L.dirCenterY + L.dirH * 0.5 + 0.010 * S, L.dirZ + 0.028 * S);
  hoodMesh.rotation.x = 0.14;
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.dirW - 0.10 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  const ledBarMesh = makeMesh('sign_dir_led', ledBarGeo, matGlow, false);
  ledBarMesh.position.set(0, L.dirCenterY + L.dirH * 0.5 - 0.008 * S, L.dirZ + L.dirD * 0.5 + 0.022 * S);
  animGroup.add(ledBarMesh);
  ledBarGeo.dispose();

  // Rear Hours Plaque (back_34 polish)
  const rearPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.32 * S, 0.030 * S, 0.010 * S, 2, 2.5));
  const rearPlaqueMesh = markNamedPart(makeMesh('sign_rear_plaque', rearPlaqueGeo, matTrimWood));
  rearPlaqueMesh.position.set(0, L.dirCenterY, -L.postW * 0.5 - 0.010 * S);
  animGroup.add(rearPlaqueMesh);
  rearPlaqueGeo.dispose();

  mountSurfaceDecal('sign_rear_decal', rearPlaqueMesh, matRearDecal, [0.275 * S, 0.275 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Directional Wayfinding Arrow Blades (structure knob: bladeCount 2..4)
  const BLADE_SPECS = [
    { text: 'READING ROOM ->', dir: 1, yawDeg: -16 },
    { text: '<- RARE BOOKS', dir: -1, yawDeg: 22 },
    { text: 'STUDY HALL ->', dir: 1, yawDeg: 18 },
    { text: '<- DIGITAL LAB', dir: -1, yawDeg: -24 }
  ];

  const arrowPtsRight = [
    [-0.04 * S, -L.bladeH * 0.5],
    [L.bladeW - 0.11 * S, -L.bladeH * 0.5],
    [L.bladeW, 0],
    [L.bladeW - 0.11 * S, L.bladeH * 0.5],
    [-0.04 * S, L.bladeH * 0.5]
  ];
  const arrowPtsLeft = [
    [0.04 * S, -L.bladeH * 0.5],
    [-(L.bladeW - 0.11 * S), -L.bladeH * 0.5],
    [-L.bladeW, 0],
    [-(L.bladeW - 0.11 * S), L.bladeH * 0.5],
    [0.04 * S, L.bladeH * 0.5]
  ];
  const bladeGeoRight = makeBeveledExtrude(arrowPtsRight, L.bladeD, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 });
  const bladeGeoLeft = makeBeveledExtrude(arrowPtsLeft, L.bladeD, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 });
  const bladeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032 * S, L.bladeH + 0.016 * S, L.postW + 0.032 * S, 0.010 * S, 1, 2.8));

  for (let i = 0; i < L.bladeCount; i++) {
    const spec = BLADE_SPECS[i % BLADE_SPECS.length];
    const by = L.bladesStartY + i * L.bladeStepY;
    const yawRad = (spec.yawDeg + (rand() - 0.5) * 4) * (Math.PI / 180);

    const bladeGroup = new THREE.Group();
    bladeGroup.name = `sign_blade_group_${i + 1}`;
    bladeGroup.position.set(0, by, 0);
    bladeGroup.rotation.y = yawRad;
    animGroup.add(bladeGroup);

    const collar = makeMesh(`sign_blade_collar_${i + 1}`, bladeCollarGeo, matBrass);
    bladeGroup.add(collar);

    const bladeGeo = spec.dir > 0 ? bladeGeoRight : bladeGeoLeft;
    const bladeMesh = markNamedPart(makeMesh(`sign_blade_${i + 1}`, bladeGeo, i % 2 === 0 ? matEnamel : matTrimWood));
    bladeMesh.position.set(spec.dir * (L.postW * 0.5 - 0.010 * S), 0, 0);
    bladeGroup.add(bladeMesh);

    const bladeBg = i % 2 === 0 ? pal.enamel : pal.trimWood;
    const matBladeDecal = makeCanvasDecal(`mat_sign_blade_decal_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = bladeBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.metal;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF9EC';
      ctx2d.font = 'bold 42px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(spec.text, w * 0.5, h * 0.52, w - 44);
    }, { width: 512, height: 128, transparent: false, roughness: 0.42, metalness: 0.06 });

    const decalW = L.bladeW - 0.16 * S;
    const decalH = L.bladeH - 0.028 * S;
    const decalOffsetU = -spec.dir * 0.032 * S;

    mountSurfaceDecal(`sign_blade_decal_f_${i + 1}`, bladeMesh, matBladeDecal, [decalW, decalH], {
      face: '+z',
      offsetUV: [decalOffsetU, 0],
      surfaceOffset: 0.0045 * S,
      parent: bladeGroup
    });
    mountSurfaceDecal(`sign_blade_decal_b_${i + 1}`, bladeMesh, matBladeDecal, [decalW, decalH], {
      face: '-z',
      offsetUV: [-decalOffsetU, 0],
      surfaceOffset: 0.0045 * S,
      parent: bladeGroup
    });
  }
  bladeGeoRight.dispose();
  bladeGeoLeft.dispose();
  bladeCollarGeo.dispose();

  // 5. Optional Overhanging Brass Reading Lantern (structure knob: hasReadingLantern)
  if (L.hasReadingLantern) {
    const armPts = [
      [0, L.lanternArmY, 0],
      [L.lanternArmX * 0.42, L.lanternArmY + 0.065 * S, 0],
      [L.lanternArmX * 0.85, L.lanternArmY + 0.042 * S, 0],
      [L.lanternArmX, L.lanternArmY - 0.010 * S, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.022 * S, 0.017 * S, 0.015 * S, 0.013 * S], 14, 10, { capEnds: true });
    const armMesh = markNamedPart(makeMesh('sign_lantern_arm', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const bracePts = [
      [0, L.lanternArmY - 0.22 * S, 0],
      [L.lanternArmX * 0.30, L.lanternArmY - 0.14 * S, 0],
      [L.lanternArmX * 0.56, L.lanternArmY + 0.038 * S, 0]
    ];
    const braceGeo = makeTaperedTube(bracePts, [0.015 * S, 0.012 * S, 0.011 * S], 10, 8, { capEnds: true });
    const braceMesh = makeMesh('sign_lantern_brace', braceGeo, matBrass);
    animGroup.add(braceMesh);
    braceGeo.dispose();

    const chainTopY = L.lanternArmY - 0.008 * S;
    const lanternRoofY = L.lanternCenterY + 0.095 * S;
    const chainMesh = makeStrutBetween(
      'sign_lantern_chain',
      [L.lanternArmX, chainTopY, 0],
      [L.lanternArmX, lanternRoofY + 0.055 * S, 0],
      0.009 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(chainMesh);

    const roofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.24, 0],
      [L.rLantern * 1.10, 0.026 * S],
      [L.rLantern * 0.56, 0.068 * S],
      [L.rLantern * 0.24, 0.088 * S],
      [0, 0.096 * S]
    ], 12));
    const roofMesh = markNamedPart(makeMesh('sign_lantern_roof', roofGeo, matBrass));
    roofMesh.position.set(L.lanternArmX, lanternRoofY, 0);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.28, 0.008 * S],
      [L.rLantern * 0.78, 0.032 * S],
      [L.rLantern * 1.05, 0.060 * S],
      [0, 0.060 * S]
    ], 12));
    const bowlY = L.lanternCenterY - 0.145 * S;
    const bowlMesh = makeMesh('sign_lantern_bowl', bowlGeo, matBrass);
    bowlMesh.position.set(L.lanternArmX, bowlY, 0);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const bulbGlassGeo = makeLatheProfile([
      [0, -0.095 * S],
      [L.rLantern * 0.72, -0.092 * S],
      [L.rLantern * 0.86, 0],
      [L.rLantern * 0.78, 0.092 * S],
      [0, 0.095 * S]
    ], 14);
    const bulbGlass = makeMesh('sign_lantern_glass', bulbGlassGeo, matGlass, false);
    bulbGlass.position.set(L.lanternArmX, L.lanternCenterY, 0);
    animGroup.add(bulbGlass);
    bulbGlassGeo.dispose();

    const coreGeo = new THREE.SphereGeometry(L.rLantern * 0.40, 12, 10);
    const coreMesh = markNamedPart(makeMesh('sign_lantern_core', coreGeo, matGlow, false));
    coreMesh.position.set(L.lanternArmX, L.lanternCenterY, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    for (let c = 0; c < 4; c++) {
      const ang = (c * Math.PI * 0.5) + Math.PI * 0.25;
      const cx = L.lanternArmX + Math.cos(ang) * L.rLantern * 0.96;
      const cz = Math.sin(ang) * L.rLantern * 0.96;
      makeStrutBetween(
        `sign_lantern_cage_${c + 1}`,
        [cx, bowlY + 0.052 * S, cz],
        [cx, lanternRoofY + 0.008 * S, cz],
        0.006 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.34, L.baseFootH, L.baseD * 0.30], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.dirCenterY + L.dirH * 0.5 + 0.03 * S, L.dirZ + L.dirD * 0.5 + 0.01 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([padMesh, tierMesh], {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([postMesh, dirFrameMesh, rearPlaqueMesh], {
    name: 'col_sign_post',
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