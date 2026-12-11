// Asset: swinging_jungle_vine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (lever_pivot pendulum + skinned vine_tip_1..3_bone)
// Vinyl-Chibi Jungle Traversal Prop with Day/Night Bioluminescent Orchids & Bamboo Grip Affordance

export const meta = {
  id: 'swinging_jungle_vine',
  name: 'Swinging Jungle Vine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['hangable_ceiling', 'swingable_pendulum', 'traversal_trigger', 'customizable_colorway'],
  sceneTags: ['jungle', 'vine', 'swing', 'platformer', 'tropical', 'traversal', 'interactive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Lower bamboo crossbar or braided vine loop where characters grab and swing',
    top_stack: 'Top center of the mossy canopy bough for perched birds, lanterns, or firefly VFX',
    interior_socket: 'Mid-vine attachment node for trailing spore VFX, glowing dew, or hanging fruit'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_rainforest',
      options: ['emerald_rainforest', 'temple_moss', 'bioluminescent_night']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vineLength: {
      type: 'number',
      group: 'proportion',
      default: 2.6,
      min: 1.8,
      max: 3.4,
      step: 0.2
    },
    hasOrchidClusters: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBambooGrip: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Emerald Rainforest Vine',
      values: {
        colorway: 'emerald_rainforest',
        accentColor: '',
        vineLength: 2.6,
        hasOrchidClusters: true,
        hasBambooGrip: true,
        swingAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Short Wild Liana Loop',
      values: {
        colorway: 'temple_moss',
        accentColor: '',
        vineLength: 1.8,
        hasOrchidClusters: false,
        hasBambooGrip: false,
        swingAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Canopy Swing',
      values: {
        colorway: 'emerald_rainforest',
        accentColor: '#FF9E2C',
        vineLength: 3.4,
        hasOrchidClusters: true,
        hasBambooGrip: true,
        swingAmount: 0.4,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Bioluminescent Night Vine',
      values: {
        colorway: 'bioluminescent_night',
        accentColor: '#00E5FF',
        vineLength: 2.8,
        hasOrchidClusters: true,
        hasBambooGrip: true,
        swingAmount: 0.5,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Temple Orchid Loop',
      values: {
        colorway: 'temple_moss',
        accentColor: '#FF3B6B',
        vineLength: 2.2,
        hasOrchidClusters: true,
        hasBambooGrip: false,
        swingAmount: -0.3,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'ancient_vine_anchor_totem',
    'jungle_pressure_plate',
    'bamboo_rope_bridge',
    'glowing_jungle_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    makeSkinnedTube,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_rainforest', 'temple_moss', 'bioluminescent_night'], 'emerald_rainforest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vineLength = clamp(options.vineLength, 1.8, 3.4, 2.6);
  const hasOrchidClusters = options.hasOrchidClusters !== undefined ? Boolean(options.hasOrchidClusters) : true;
  const hasBambooGrip = options.hasBambooGrip !== undefined ? Boolean(options.hasBambooGrip) : true;
  const swingAmount = clamp(options.swingAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, vineLength, hasOrchidClusters, hasBambooGrip, swingAmount, nightMode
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
    emerald_rainforest: {
      bough: '#6E4726',
      vine: '#3D6B35',
      vineTwin: '#568B3E',
      moss: '#4E8C3A',
      leaf: '#3FA34D',
      leafYoung: '#76C947',
      bamboo: '#C9A25B',
      leather: '#6B4226',
      brass: '#D4A24C',
      petal: '#FF6B8B',
      glow: '#FF9E2C',
      stone: '#7A828E'
    },
    temple_moss: {
      bough: '#5A4634',
      vine: '#4A6338',
      vineTwin: '#687C44',
      moss: '#5C7A42',
      leaf: '#4D8B48',
      leafYoung: '#8AB052',
      bamboo: '#B59254',
      leather: '#5A3A22',
      brass: '#C9963E',
      petal: '#FF8A5B',
      glow: '#FF3B6B',
      stone: '#6D767E'
    },
    bioluminescent_night: {
      bough: '#3E3342',
      vine: '#265359',
      vineTwin: '#35737A',
      moss: '#2D6B62',
      leaf: '#247A6F',
      leafYoung: '#3CB8A6',
      bamboo: '#8E7B62',
      leather: '#45323E',
      brass: '#B89B5E',
      petal: '#A36BFF',
      glow: '#00E5FF',
      stone: '#525964'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_rainforest;
  const glowHex = resolveHex(accentColor, pal.glow);

  const tipTailLen = 0.42;
  const gripY = tipTailLen + 0.14;
  const anchorY = gripY + vineLength;
  const pivotY = anchorY - 0.088;
  const boughHalfSpan = 0.70;
  const rBoughBase = 0.115;
  const rVineMain = 0.042;
  const rVineTwin = 0.022;
  const rGrip = 0.032;
  const gripHalfW = 0.24;
  const leafCount = Math.round(vineLength * 3.4);
  const L = strictLayout({
    vineLength,
    tipTailLen,
    gripY,
    anchorY,
    pivotY,
    boughHalfSpan,
    rBoughBase,
    rVineMain,
    rVineTwin,
    rGrip,
    gripHalfW,
    leafCount,
    hasOrchidClusters,
    hasBambooGrip
  });

  const matBough = makeMat('mat_bough_wood', 'wood_natural', {
    color: pal.bough, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matVine = makeMat('mat_vine_bark', 'wood_natural', {
    color: pal.vine, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'bark'
  });
  const matVineTwin = makeMat('mat_vine_twin', 'secondary_trim', {
    color: pal.vineTwin, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'bark'
  });
  const matMoss = makeMat('mat_moss_pad', 'organic_skin', {
    color: pal.moss, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  });
  const matLeaf = makeMat('mat_leaf_primary', 'primary_surface', {
    color: pal.leaf, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'cloth'
  });
  const matLeafYoung = makeMat('mat_leaf_young', 'secondary_trim', {
    color: pal.leafYoung, roughness: 0.40, metalness: 0.04, microTexture: true, microKind: 'cloth'
  });
  const matBamboo = makeMat('mat_bamboo_grip', 'wood_natural', {
    color: pal.bamboo, roughness: 0.54, metalness: 0.04, microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_leather_wrap', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
  });
  const matStone = makeMat('mat_temple_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matPetal = makeMat('mat_orchid_petal', 'cloth_accent', {
    color: pal.petal, roughness: 0.42, metalness: 0.04
  });
  const matGlow = makeMat('mat_glow_nectar', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_rainforest;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bough_wood) matByName.mat_bough_wood.color.set(p.bough);
    if (matByName.mat_vine_bark) matByName.mat_vine_bark.color.set(p.vine);
    if (matByName.mat_vine_twin) matByName.mat_vine_twin.color.set(p.vineTwin);
    if (matByName.mat_moss_pad) matByName.mat_moss_pad.color.set(p.moss);
    if (matByName.mat_leaf_primary) matByName.mat_leaf_primary.color.set(p.leaf);
    if (matByName.mat_leaf_young) matByName.mat_leaf_young.color.set(p.leafYoung);
    if (matByName.mat_bamboo_grip) matByName.mat_bamboo_grip.color.set(p.bamboo);
    if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_temple_stone) matByName.mat_temple_stone.color.set(p.stone);
    if (matByName.mat_orchid_petal) matByName.mat_orchid_petal.color.set(p.petal);
    if (matByName.mat_glow_nectar) {
      matByName.mat_glow_nectar.color.set(gHex);
      setDayEmissive(matByName.mat_glow_nectar, gHex, 0.24);
      setNightEmissive(matByName.mat_glow_nectar, gHex, 1.45);
    }
  });

  // 1. Overhead Canopy Anchor Bough & Mossy Hitch (Static on animGroup)
  const boughPts = [
    [-L.boughHalfSpan, L.anchorY + 0.06, -0.05],
    [-L.boughHalfSpan * 0.42, L.anchorY + 0.02, 0.02],
    [0.0, L.anchorY, 0.0],
    [L.boughHalfSpan * 0.45, L.anchorY + 0.03, -0.02],
    [L.boughHalfSpan * 0.96, L.anchorY + 0.11, 0.04]
  ];
  const boughGeo = makeTaperedTube(
    boughPts,
    [L.rBoughBase, L.rBoughBase * 0.90, L.rBoughBase * 0.84, L.rBoughBase * 0.74, L.rBoughBase * 0.56],
    20, 10, { capEnds: true }
  );
  const boughMesh = markNamedPart(makeMesh('canopy_bough_main', boughGeo, matBough));
  animGroup.add(boughMesh);
  boughGeo.dispose();

  const forkPts = [
    [-L.boughHalfSpan * 0.48, L.anchorY + 0.04, -0.01],
    [-L.boughHalfSpan * 0.76, L.anchorY + 0.18, -0.14],
    [-L.boughHalfSpan * 1.02, L.anchorY + 0.28, -0.22]
  ];
  const forkGeo = makeTaperedTube(forkPts, [0.062, 0.046, 0.028], 12, 8, { capEnds: true });
  const forkMesh = markNamedPart(makeMesh('canopy_bough_fork', forkGeo, matBough));
  animGroup.add(forkMesh);
  forkGeo.dispose();

  const mossSpecs = [
    [-0.36, L.anchorY + 0.085, 0.01, 0.12, 1.55, 0.45, 0.88, 11],
    [0.28, L.anchorY + 0.075, -0.01, 0.10, 1.40, 0.42, 0.84, 23],
    [-0.58, L.anchorY + 0.22, -0.15, 0.075, 1.25, 0.50, 0.80, 37]
  ];
  for (const [idx, [mx, my, mz, mr, sx, sy, sz, mSeed]] of mossSpecs.entries()) {
    const mossGeo = makeSmoothBlob(mr, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: mSeed });
    const mossMesh = makeMesh(`canopy_moss_pad_${idx + 1}`, mossGeo, matMoss);
    mossMesh.position.set(mx, my, mz);
    animGroup.add(mossMesh);
    mossGeo.dispose();
  }

  const hitchCoilPts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const ang = t * Math.PI * 6;
    const xPos = (t - 0.5) * 0.22;
    const rCoil = L.rBoughBase * 0.88;
    hitchCoilPts.push([xPos, L.anchorY + Math.cos(ang) * rCoil, Math.sin(ang) * rCoil]);
  }
  const hitchGeo = makeTaperedTube(hitchCoilPts, 0.024, 28, 7, { capEnds: true });
  const hitchMesh = markNamedPart(makeMesh('canopy_hitch_coil', hitchGeo, matVine));
  animGroup.add(hitchMesh);
  hitchGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.068, 0.016, 8, 16);
  const shackleMesh = markNamedPart(makeMesh('canopy_brass_shackle', shackleGeo, matBrass));
  shackleMesh.position.set(0, L.pivotY + 0.015, 0);
  shackleMesh.rotation.y = Math.PI * 0.5;
  animGroup.add(shackleMesh);
  shackleGeo.dispose();

  const stonePlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.14, 0.055, 0.018, 2, 2.4));
  const stonePlaque = markNamedPart(makeMesh('canopy_totem_plaque', stonePlaqueGeo, matStone));
  stonePlaque.position.set(0, L.anchorY + 0.01, L.rBoughBase * 0.86);
  animGroup.add(stonePlaque);
  stonePlaqueGeo.dispose();

  const matGlyphDecal = makeCanvasDecal('mat_jungle_glyph_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E474F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#76C947';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, 30, 0, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E6D6B8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SWING', w * 0.5, h - 22, w - 36);
  }, { width: 256, height: 192, roughness: 0.48, metalness: 0.14 });
  mountSurfaceDecal('canopy_totem_glyph', stonePlaque, matGlyphDecal, [0.13, 0.098], {
    face: '+z',
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Shared sculpted tropical broadleaf & orchid petal geometries
  const leafPts2D = [
    [0.0, 0.0],
    [0.055, 0.04],
    [0.095, 0.12],
    [0.082, 0.22],
    [0.036, 0.30],
    [0.0, 0.34],
    [-0.036, 0.30],
    [-0.082, 0.22],
    [-0.095, 0.12],
    [-0.055, 0.04]
  ];
  const leafBaseGeo = makeBeveledExtrude(leafPts2D, 0.012, 0.005, {
    axis: 'z', cornerRadius: 0.012, cornerSegments: 2, bevelSegments: 2
  });

  const petalPts2D = [
    [0.0, 0.0],
    [0.026, 0.024],
    [0.032, 0.068],
    [0.014, 0.095],
    [0.0, 0.105],
    [-0.014, 0.095],
    [-0.032, 0.068],
    [-0.026, 0.024]
  ];
  const petalBaseGeo = makeBeveledExtrude(petalPts2D, 0.007, 0.003, {
    axis: 'z', cornerRadius: 0.006, cornerSegments: 2, bevelSegments: 1
  });

  const budGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020, 0)));

  const mountOrchidCluster = (prefix, parentNode, pos, rotY, scaleFactor) => {
    const cluster = new THREE.Group();
    cluster.name = `${prefix}_cluster`;
    cluster.position.set(pos[0], pos[1], pos[2]);
    cluster.rotation.set(0.35, rotY, 0.12);
    for (let p = 0; p < 5; p++) {
      const pAng = (p / 5) * Math.PI * 2;
      const petal = makeMesh(`${prefix}_petal_${p + 1}`, petalBaseGeo, matPetal);
      petal.rotation.set(0.55, 0, pAng);
      petal.scale.setScalar(scaleFactor);
      cluster.add(petal);
    }
    const core = makeMesh(`${prefix}_nectar`, budGeo, matGlow, false);
    core.position.set(0, 0, 0.014 * scaleFactor);
    core.scale.setScalar(scaleFactor * 1.15);
    cluster.add(core);
    parentNode.add(cluster);
  };

  // Canopy branch foliage tufts
  const canopyLeafAnchors = [
    [-0.58, L.anchorY + 0.06, 0.04, 0.6, 0.9, 0.4, 0.92],
    [-0.68, L.anchorY + 0.26, -0.20, 0.4, -2.4, -0.3, 0.88],
    [-0.44, L.anchorY + 0.07, -0.06, 0.7, 2.5, 0.2, 0.78],
    [0.54, L.anchorY + 0.08, 0.04, 0.65, -0.7, -0.35, 0.95],
    [0.62, L.anchorY + 0.11, -0.04, 0.55, -2.2, 0.25, 0.85],
    [0.24, L.anchorY + 0.06, -0.05, 0.8, 2.9, -0.2, 0.72]
  ];
  for (const [ci, [lx, ly, lz, rx, ry, rz, ls]] of canopyLeafAnchors.entries()) {
    const lf = makeMesh(`canopy_leaf_${ci + 1}`, leafBaseGeo, ci % 2 === 0 ? matLeaf : matLeafYoung);
    lf.position.set(lx, ly, lz);
    lf.rotation.set(rx + (rand() - 0.5) * 0.14, ry, rz + (rand() - 0.5) * 0.14);
    lf.scale.setScalar(ls);
    animGroup.add(lf);
  }

  if (L.hasOrchidClusters) {
    mountOrchidCluster('canopy_orchid_l', animGroup, [-0.32, L.anchorY + 0.06, 0.085], -0.35, 1.05);
    mountOrchidCluster('canopy_orchid_r', animGroup, [0.36, L.anchorY + 0.05, -0.08], 2.75, 0.92);
  }

  // 2. Swinging Pendulum Pivot (Zeroed Rest Pose + Offset Group)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.pivotY, 0], {
    role: 'vine_pendulum_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-65, 65], z: [-45, 45] },
    defaultOpenRatio: swingAmount,
    idleMotion: { swayAmpDeg: 14, swayHz: 0.42 }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_swing_offset', { rot: [-swingAmount * 0.78, 0, 0] });

  // 3. Main Braided Liana Stems (inside leverOffset, y = 0 down to -L.vineLength)
  const mainPts = [];
  const mainRadii = [];
  const twinPts = [];
  const twinRadii = [];
  const tendrilPts = [];
  const segSamples = 18;
  for (let i = 0; i <= segSamples; i++) {
    const t = i / segSamples;
    const yPos = 0.025 - t * (L.vineLength + 0.025);
    const waveAng = t * Math.PI * 2.4;
    const amp = 0.024 * Math.sin(t * Math.PI);
    const cx = Math.sin(waveAng) * amp;
    const cz = Math.cos(waveAng) * amp * 0.85;
    mainPts.push([cx, yPos, cz]);
    mainRadii.push(L.rVineMain * (1.06 - t * 0.24));

    const braidAng = t * Math.PI * 7.0 + 0.8;
    const braidR = L.rVineMain * (1.02 - t * 0.22);
    twinPts.push([cx + Math.cos(braidAng) * braidR, yPos, cz + Math.sin(braidAng) * braidR]);
    twinRadii.push(L.rVineTwin * (1.05 - t * 0.28));

    if (i >= 2 && i <= segSamples - 3) {
      const tLocal = (i - 2) / (segSamples - 5);
      const tAng = tLocal * Math.PI * 5.2 + 2.4;
      const tRad = braidR + 0.022 + Math.sin(tLocal * Math.PI) * 0.018;
      tendrilPts.push([cx + Math.cos(tAng) * tRad, yPos, cz + Math.sin(tAng) * tRad]);
    }
  }

  const mainVineGeo = makeTaperedTube(mainPts, mainRadii, 28, 9, { capEnds: true });
  const mainVineMesh = markNamedPart(makeMesh('vine_stem_primary', mainVineGeo, matVine));
  leverOffset.add(mainVineMesh);
  mainVineGeo.dispose();

  const twinVineGeo = makeTaperedTube(twinPts, twinRadii, 32, 7, { capEnds: true });
  const twinVineMesh = markNamedPart(makeMesh('vine_stem_twin', twinVineGeo, matVineTwin));
  leverOffset.add(twinVineMesh);
  twinVineGeo.dispose();

  const tendrilGeo = makeTaperedTube(tendrilPts, [0.009, 0.011, 0.008, 0.005], 24, 6, { capEnds: true });
  const tendrilMesh = makeMesh('vine_tendril_spiral', tendrilGeo, matLeafYoung);
  leverOffset.add(tendrilMesh);
  tendrilGeo.dispose();

  // Top knot collar wrapping the shackle transition
  const topKnotGeo = makeSmoothBlob(0.064, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05, seed: 41 });
  const topKnotMesh = markNamedPart(makeMesh('vine_top_knot', topKnotGeo, matVine));
  topKnotMesh.position.set(0, -0.02, 0);
  leverOffset.add(topKnotMesh);
  topKnotGeo.dispose();

  // Spiraling broadleaves along the vine stem
  for (let i = 0; i < L.leafCount; i++) {
    const t = 0.08 + (i / Math.max(1, L.leafCount - 1)) * 0.78;
    const yPos = -t * L.vineLength;
    const az = i * 2.39996;
    const stemX = Math.sin(t * Math.PI * 2.4) * 0.024 * Math.sin(t * Math.PI);
    const stemZ = Math.cos(t * Math.PI * 2.4) * 0.024 * 0.85 * Math.sin(t * Math.PI);
    const embedR = 0.016;
    const leafScale = 0.72 + (1 - Math.abs(t - 0.45)) * 0.36;
    const leafMesh = makeMesh(`vine_leaf_${i + 1}`, leafBaseGeo, i % 3 === 0 ? matLeafYoung : matLeaf);
    leafMesh.position.set(stemX + Math.cos(az) * embedR, yPos, stemZ + Math.sin(az) * embedR);
    leafMesh.rotation.set(1.05 + (rand() - 0.5) * 0.22, -az + Math.PI * 0.5, (rand() - 0.5) * 0.18);
    leafMesh.scale.setScalar(leafScale);
    leverOffset.add(leafMesh);
  }

  // Optional bioluminescent orchid clusters along the vine
  if (L.hasOrchidClusters) {
    const orchidFracs = [0.24, 0.52, 0.78];
    for (const [oi, frac] of orchidFracs.entries()) {
      const yPos = -frac * L.vineLength;
      const az = oi * 2.15 + 0.4;
      const rOff = L.rVineMain * 0.85;
      mountOrchidCluster(
        `vine_orchid_${oi + 1}`,
        leverOffset,
        [Math.cos(az) * rOff, yPos, Math.sin(az) * rOff],
        -az + Math.PI * 0.5,
        0.88 - oi * 0.06
      );
    }
  }

  // 4. Interactive Grab Zone (Bamboo Crossbar Grip OR Wild Braided Loop)
  const gripKnotGeo = makeSmoothBlob(0.062, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleX: 1.15, scaleY: 0.90, scaleZ: 1.05, seed: 53 });
  const gripKnotMesh = markNamedPart(makeMesh('vine_grip_knot', gripKnotGeo, matVine));
  gripKnotMesh.position.set(0, -L.vineLength, 0);
  leverOffset.add(gripKnotMesh);
  gripKnotGeo.dispose();

  if (L.hasBambooGrip) {
    const bambooProfile = [
      [0, -L.gripHalfW],
      [L.rGrip * 0.94, -L.gripHalfW],
      [L.rGrip * 1.12, -L.gripHalfW * 0.92],
      [L.rGrip * 0.96, -L.gripHalfW * 0.82],
      [L.rGrip * 0.98, -L.gripHalfW * 0.35],
      [L.rGrip * 1.10, -L.gripHalfW * 0.28],
      [L.rGrip * 0.96, -L.gripHalfW * 0.20],
      [L.rGrip * 0.96, L.gripHalfW * 0.20],
      [L.rGrip * 1.10, L.gripHalfW * 0.28],
      [L.rGrip * 0.98, L.gripHalfW * 0.35],
      [L.rGrip * 0.96, L.gripHalfW * 0.82],
      [L.rGrip * 1.12, L.gripHalfW * 0.92],
      [L.rGrip * 0.94, L.gripHalfW],
      [0, L.gripHalfW]
    ];
    const bambooGeo = makeLatheProfile(bambooProfile, 14);
    const bambooBar = markNamedPart(makeMesh('vine_bamboo_bar', bambooGeo, matBamboo));
    bambooBar.position.set(0, -L.vineLength - 0.036, 0);
    bambooBar.rotation.z = -Math.PI * 0.5;
    leverOffset.add(bambooBar);
    bambooGeo.dispose();

    const wrapGeo = makeRoundedBox(0.095, L.rGrip * 2.28, L.rGrip * 2.28, 0.018, 2, 2.2);
    const ferruleGeo = new THREE.TorusGeometry(L.rGrip * 1.04, 0.010, 8, 14);
    const rivetGeo = new THREE.SphereGeometry(0.0085, 6, 5);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const wrapMesh = makeMesh(`vine_grip_wrap_${sideTag}`, wrapGeo, matLeather);
      wrapMesh.position.set(sx * L.gripHalfW * 0.56, -L.vineLength - 0.036, 0);
      leverOffset.add(wrapMesh);

      const ferrule = makeMesh(`vine_grip_ferrule_${sideTag}`, ferruleGeo, matBrass);
      ferrule.position.set(sx * (L.gripHalfW - 0.022), -L.vineLength - 0.036, 0);
      ferrule.rotation.y = Math.PI * 0.5;
      leverOffset.add(ferrule);

      const rivet = makeMesh(`vine_grip_rivet_${sideTag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.gripHalfW - 0.022), -L.vineLength - 0.036, L.rGrip * 1.16);
      leverOffset.add(rivet);
    }
    wrapGeo.dispose();
    ferruleGeo.dispose();
    rivetGeo.dispose();

    const glowRingGeo = new THREE.TorusGeometry(L.rGrip * 1.08, 0.009, 8, 16);
    const glowRing = markNamedPart(makeMesh('vine_grip_glow_band', glowRingGeo, matGlow, false));
    glowRing.position.set(0, -L.vineLength - 0.036, 0);
    glowRing.rotation.y = Math.PI * 0.5;
    leverOffset.add(glowRing);
    glowRingGeo.dispose();
  } else {
    const loopPts = [];
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      loopPts.push([Math.sin(ang) * 0.095, -L.vineLength - 0.12 + Math.cos(ang) * 0.125, 0]);
    }
    const loopGeo = makeTaperedTube(loopPts, 0.024, 24, 8, { closed: true });
    const loopMesh = markNamedPart(makeMesh('vine_wild_loop', loopGeo, matVineTwin));
    leverOffset.add(loopMesh);
    loopGeo.dispose();

    const loopGlow = markNamedPart(makeMesh('vine_loop_glow_bud', budGeo, matGlow, false));
    loopGlow.position.set(0, -L.vineLength - 0.015, 0.052);
    loopGlow.scale.setScalar(1.15);
    leverOffset.add(loopGlow);
  }

  // 5. Skinned Lower Trailing Vine Whip (vine_tip_1..3_bone)
  const tipStartY = L.hasBambooGrip ? -L.vineLength - 0.04 : -L.vineLength - 0.22;
  const tipPts = [
    [0.0, tipStartY, 0.0],
    [0.038, tipStartY - L.tipTailLen * 0.34, 0.032],
    [-0.022, tipStartY - L.tipTailLen * 0.70, 0.048],
    [0.026, tipStartY - L.tipTailLen, 0.018]
  ];
  const tipRig = makeSkinnedTube('vine_tail_whip', tipPts, [0.022, 0.017, 0.012, 0.007], matVine, {
    boneCount: 3,
    bonePrefix: 'vine_tip',
    parent: leverOffset,
    tubularSeg: 14,
    radialSeg: 7
  });
  markNamedPart(tipRig.mesh);

  const tipLeafL = makeMesh('vine_tip_leaf_l', leafBaseGeo, matLeafYoung);
  tipLeafL.position.set(tipRig.tipLocalPos[0], tipRig.tipLocalPos[1] + 0.02, tipRig.tipLocalPos[2]);
  tipLeafL.rotation.set(2.35, 0.65, 0.25);
  tipLeafL.scale.setScalar(0.62);
  tipRig.tipBone.add(tipLeafL);

  const tipLeafR = makeMesh('vine_tip_leaf_r', leafBaseGeo, matLeaf);
  tipLeafR.position.set(tipRig.tipLocalPos[0], tipRig.tipLocalPos[1] + 0.02, tipRig.tipLocalPos[2]);
  tipLeafR.rotation.set(2.42, -0.75, -0.25);
  tipLeafR.scale.setScalar(0.56);
  tipRig.tipBone.add(tipLeafR);

  const tipBud = makeMesh('vine_tip_glow_bud', budGeo, matGlow, false);
  tipBud.position.set(tipRig.tipLocalPos[0], tipRig.tipLocalPos[1], tipRig.tipLocalPos[2]);
  tipBud.scale.setScalar(0.95);
  tipRig.tipBone.add(tipBud);

  leafBaseGeo.dispose();
  petalBaseGeo.dispose();
  budGeo.dispose();

  // 6. Standard Hardware Sockets & Analytical Colliders
  const seatY = L.hasBambooGrip ? -L.vineLength - 0.036 : -L.vineLength - 0.14;
  addSocket('seat_point', leverOffset, [0, seatY, 0], [0, 0, 0], {
    accepts: ['character_rider', 'pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.anchorY + 0.12, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', leverOffset, [0, -L.vineLength * 0.5, 0.06], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup', 'prop_small']
  });

  addAutoCollider([boughMesh, forkMesh, hitchMesh], {
    name: 'col_canopy_bough',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mainVineMesh, gripKnotMesh], {
    name: 'col_vine_swing',
    type: 'capsule',
    axis: 'y',
    parentNode: leverOffset,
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