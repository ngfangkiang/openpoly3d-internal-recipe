// Asset: wool_yarn_ball | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Cozy hand-wound wool yarn ball with criss-cross plies, craft tag, stitch marker charm, optional bamboo needles & yarn bowl.

export const meta = {
  id: 'wool_yarn_ball',
  name: 'Ball of Wool Yarn',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'craft_material', 'customizable_colorway'],
  sceneTags: ['wool', 'yarn', 'crafting', 'knitting', 'cozy', 'textile', 'resource'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the yarn ball for resting small charms or pins',
    slot_1: 'Upper-side craft tool slot for knitting needles or crochet hooks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_merino',
      options: ['crimson_merino', 'meadow_sage', 'buttercup_cream', 'indigo_nordic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballSize: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.46,
      step: 0.02
    },
    hasKnittingNeedles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasYarnBowl: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cozy Crimson Yarn Ball',
      values: {
        colorway: 'crimson_merino',
        accentColor: '',
        ballSize: 0.34,
        hasKnittingNeedles: true,
        hasYarnBowl: false,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Small Spun Skein',
      values: {
        colorway: 'buttercup_cream',
        accentColor: '',
        ballSize: 0.24,
        hasKnittingNeedles: false,
        hasYarnBowl: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Artisan Yarn Bowl',
      values: {
        colorway: 'meadow_sage',
        accentColor: '',
        ballSize: 0.44,
        hasKnittingNeedles: true,
        hasYarnBowl: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Starlight Knitting Set',
      values: {
        colorway: 'indigo_nordic',
        accentColor: '#00E5FF',
        ballSize: 0.36,
        hasKnittingNeedles: true,
        hasYarnBowl: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Bowl-Cradled Merino Ball',
      values: {
        colorway: 'crimson_merino',
        accentColor: '#FF9E2C',
        ballSize: 0.38,
        hasKnittingNeedles: false,
        hasYarnBowl: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_knitting_basket',
    'vintage_tailor_scissors',
    'fabric_bolt_stack',
    'button_jar_tin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeSmoothBlob,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_merino', 'meadow_sage', 'buttercup_cream', 'indigo_nordic'], 'crimson_merino');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballSize = clamp(options.ballSize, 0.24, 0.46, 0.34);
  const hasKnittingNeedles = options.hasKnittingNeedles !== undefined ? Boolean(options.hasKnittingNeedles) : true;
  const hasYarnBowl = options.hasYarnBowl !== undefined ? Boolean(options.hasYarnBowl) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, ballSize, hasKnittingNeedles, hasYarnBowl, nightMode, scale: scaleVal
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
    crimson_merino:  { wool: '#C93B4B', heather: '#E0606D', wood: '#9C6B3F', bowl: '#7A4E2A', paper: '#F4E7CF', brass: '#D4A24C', gem: '#FF9E2C' },
    meadow_sage:     { wool: '#4E8F64', heather: '#72B086', wood: '#A47548', bowl: '#6E4726', paper: '#F5EAD6', brass: '#D9AA54', gem: '#FFCA3A' },
    buttercup_cream: { wool: '#E8B84B', heather: '#F4D27A', wood: '#8D5B34', bowl: '#5E3B20', paper: '#FFF6E5', brass: '#C9963E', gem: '#FF3B6B' },
    indigo_nordic:   { wool: '#355C9E', heather: '#567EC0', wood: '#B4885B', bowl: '#4E392C', paper: '#EFE6D5', brass: '#D4A24C', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_merino;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rBall = ballSize * 0.5 * S;
  const ballSquashY = 0.90;
  const rStrand = Math.max(0.014 * S, rBall * 0.145);
  const bowlFloorH = hasYarnBowl ? rBall * 0.24 : 0;
  const bowlH = rBall * 1.18;
  const rBowlOuter = rBall * 1.24;
  const rBowlRim = rBall * 1.18;
  const bowlWallT = rBall * 0.11;
  const ballCenterY = hasYarnBowl ? bowlFloorH + rBall * ballSquashY * 0.92 : rBall * ballSquashY;
  const tagW = rBall * 0.62;
  const tagH = rBall * 0.40;
  const tagD = 0.008 * S;
  const needleLen = rBall * 3.15;
  const rNeedle = Math.max(0.008 * S, rBall * 0.052);
  const rBead = rNeedle * 2.35;

  const L = strictLayout({
    S, rBall, ballSquashY, rStrand, bowlFloorH, bowlH, rBowlOuter, rBowlRim, bowlWallT,
    ballCenterY, tagW, tagH, tagD, needleLen, rNeedle, rBead
  });

  const matWoolPrimary = makeMat('mat_wool_primary', 'cloth_accent', {
    color: pal.wool, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.85,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matWoolHeather = makeMat('mat_wool_heather', 'primary_surface', {
    color: pal.heather, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.78,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matPaper = makeMat('mat_paper_tag', 'secondary_trim', {
    color: pal.paper, roughness: 0.78, metalness: 0.0,
    microTexture: true, microKind: 'cork', normalScale: 0.35
  });
  const matWood = makeMat('mat_craft_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.66, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.45
  });
  const matBowlWood = makeMat('mat_bowl_wood', 'wood_natural', {
    color: pal.bowl, roughness: 0.54, metalness: 0.04,
    microTexture: true, microKind: 'wood', normalScale: 0.38
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGem = makeMat('mat_charm_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_merino;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_wool_primary) matByName.mat_wool_primary.color.set(p.wool);
    if (matByName.mat_wool_heather) matByName.mat_wool_heather.color.set(p.heather);
    if (matByName.mat_paper_tag) matByName.mat_paper_tag.color.set(p.paper);
    if (matByName.mat_craft_wood) matByName.mat_craft_wood.color.set(p.wood);
    if (matByName.mat_bowl_wood) matByName.mat_bowl_wood.color.set(p.bowl);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_charm_gem) {
      matByName.mat_charm_gem.color.set(gHex);
      setDayEmissive(matByName.mat_charm_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_charm_gem, gHex, 1.35);
    }
  });

  const ballGroup = makeGroup('yarn_ball_group');
  ballGroup.position.set(0, L.ballCenterY, 0);
  animGroup.add(ballGroup);

  const coreGeo = makeSmoothBlob(L.rBall * 0.96, {
    wSeg: lodSeg(20, 12),
    hSeg: lodSeg(14, 10),
    amp: 0.045,
    freq: 3.4,
    scaleX: 1.03,
    scaleY: L.ballSquashY,
    scaleZ: 1.02,
    seed: 11
  });
  const coreMesh = markNamedPart(makeMesh('yarn_ball_core', coreGeo, matWoolPrimary));
  ballGroup.add(coreMesh);
  coreGeo.dispose();

  const wrapSpecs = [
    { rx: 0.25, ry: 0.10, rz: 0.12, rScale: 0.985, thick: 1.06, mat: matWoolPrimary },
    { rx: 1.12, ry: 0.45, rz: 0.28, rScale: 0.995, thick: 1.00, mat: matWoolHeather },
    { rx: -0.78, ry: 0.95, rz: 0.42, rScale: 1.002, thick: 1.05, mat: matWoolPrimary },
    { rx: 0.58, ry: -0.82, rz: -0.35, rScale: 1.008, thick: 0.96, mat: matWoolHeather },
    { rx: 1.48, ry: -0.25, rz: 0.68, rScale: 1.012, thick: 1.04, mat: matWoolPrimary },
    { rx: -1.18, ry: -0.62, rz: -0.52, rScale: 1.016, thick: 0.94, mat: matWoolHeather },
    { rx: 0.88, ry: 1.24, rz: -0.18, rScale: 1.020, thick: 1.02, mat: matWoolPrimary },
    { rx: -0.42, ry: 1.52, rz: 0.78, rScale: 1.024, thick: 0.92, mat: matWoolHeather },
    { rx: 0.12, ry: -1.36, rz: -0.86, rScale: 1.028, thick: 0.98, mat: matWoolPrimary }
  ];

  const wrapEuler = new THREE.Euler();
  const wrapVec = new THREE.Vector3();
  const loopPtsCount = 20;

  for (let i = 0; i < wrapSpecs.length; i++) {
    const ws = wrapSpecs[i];
    wrapEuler.set(ws.rx + (rand() - 0.5) * 0.06, ws.ry + (rand() - 0.5) * 0.06, ws.rz);
    const pts = [];
    for (let k = 0; k < loopPtsCount; k++) {
      const a = (k / loopPtsCount) * Math.PI * 2;
      const wobble = 1.0 + Math.sin(a * 3 + i * 1.7) * 0.018;
      wrapVec.set(
        Math.cos(a) * L.rBall * ws.rScale * wobble,
        Math.sin(a) * L.rBall * ws.rScale * wobble,
        Math.sin(a * 2 + i) * L.rStrand * 0.25
      );
      wrapVec.applyEuler(wrapEuler);
      wrapVec.y *= L.ballSquashY;
      pts.push([wrapVec.x, wrapVec.y, wrapVec.z]);
    }
    const wrapGeo = makeTaperedTube(pts, L.rStrand * ws.thick, {
      tubularSeg: lodSeg(26, 16),
      radialSeg: lodSeg(7, 6),
      closed: true,
      profile: 'round'
    });
    const wrapMesh = makeMesh(`yarn_wrap_${i + 1}`, wrapGeo, ws.mat);
    ballGroup.add(wrapMesh);
    wrapGeo.dispose();
  }

  for (let c = 0; c < 2; c++) {
    const sgn = c === 0 ? 1 : -1;
    const crownPts = [
      [sgn * L.rBall * 0.34, L.rBall * L.ballSquashY * 0.84, -sgn * L.rBall * 0.24],
      [sgn * L.rBall * 0.14, L.rBall * L.ballSquashY * 1.03, sgn * L.rBall * 0.08],
      [-sgn * L.rBall * 0.18, L.rBall * L.ballSquashY * 0.99, sgn * L.rBall * 0.28],
      [-sgn * L.rBall * 0.38, L.rBall * L.ballSquashY * 0.78, sgn * L.rBall * 0.16]
    ];
    const crownGeo = makeTaperedTube(crownPts, [L.rStrand * 0.78, L.rStrand * 0.94, L.rStrand * 0.90, L.rStrand * 0.72], {
      tubularSeg: lodSeg(16, 10),
      radialSeg: 6,
      capEnds: true
    });
    const crownMesh = makeMesh(`yarn_crown_loop_${c + 1}`, crownGeo, c === 0 ? matWoolHeather : matWoolPrimary);
    ballGroup.add(crownMesh);
    crownGeo.dispose();
  }

  const tailFloorY = L.rStrand * 0.86;
  const tailPts = hasYarnBowl
    ? [
        [L.rBall * 0.24, L.ballCenterY + L.rBall * 0.28, L.rBall * 0.72],
        [L.rBall * 0.14, L.bowlH + L.rStrand * 0.55, L.rBowlRim + L.rStrand * 0.15],
        [L.rBall * 0.26, L.bowlH * 0.52, L.rBowlOuter + L.rStrand * 1.4],
        [L.rBall * 0.52, tailFloorY, L.rBowlOuter + L.rBall * 0.56],
        [L.rBall * 0.96, tailFloorY, L.rBowlOuter + L.rBall * 0.34],
        [L.rBall * 0.78, tailFloorY, L.rBowlOuter + L.rBall * 0.86],
        [L.rBall * 1.18, tailFloorY, L.rBowlOuter + L.rBall * 0.96]
      ]
    : [
        [L.rBall * 0.32, L.ballCenterY - L.rBall * 0.35, L.rBall * 0.68],
        [L.rBall * 0.56, tailFloorY + L.rStrand * 0.35, L.rBall * 0.96],
        [L.rBall * 0.92, tailFloorY, L.rBall * 0.82],
        [L.rBall * 1.12, tailFloorY, L.rBall * 1.18],
        [L.rBall * 0.68, tailFloorY, L.rBall * 1.38],
        [L.rBall * 0.94, tailFloorY, L.rBall * 1.62]
      ];
  const tailRadii = tailPts.map((_, idx) => {
    const t = idx / (tailPts.length - 1);
    return L.rStrand * (0.86 - t * 0.22);
  });
  const tailGeo = makeTaperedTube(tailPts, tailRadii, {
    tubularSeg: lodSeg(26, 16),
    radialSeg: 7,
    capEnds: true
  });
  const tailMesh = markNamedPart(makeMesh('yarn_tail_strand', tailGeo, matWoolPrimary));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const lastPt = tailPts[tailPts.length - 1];
  const prevPt = tailPts[tailPts.length - 2];
  const tailDir = new THREE.Vector3(lastPt[0] - prevPt[0], 0, lastPt[2] - prevPt[2]).normalize();
  const tailTipGeo = makeLatheProfile([
    [0, 0],
    [L.rStrand * 0.62, 0.002 * S],
    [L.rStrand * 0.44, L.rStrand * 1.1],
    [0, L.rStrand * 2.0]
  ], 8);
  const tailTip = makeMesh('yarn_tail_tip', tailTipGeo, matWoolHeather);
  tailTip.position.set(lastPt[0], tailFloorY, lastPt[2]);
  tailTip.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tailDir);
  animGroup.add(tailTip);
  tailTipGeo.dispose();

  const labelGroup = makeGroup('yarn_label_group');
  const labelY = hasYarnBowl ? L.ballCenterY + L.rBall * 0.42 : L.ballCenterY - L.rBall * 0.16;
  const labelZ = L.rBall * 0.88;
  const labelX = -L.rBall * 0.56;
  labelGroup.position.set(labelX, labelY, labelZ);
  labelGroup.rotation.set(-0.22, -0.52, 0.16);
  animGroup.add(labelGroup);

  const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.006 * S, 1, 2.4);
  const tagMesh = markNamedPart(makeMesh('yarn_label_tag', tagGeo, matPaper));
  labelGroup.add(tagMesh);
  tagGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(0.011 * S, 0.0038 * S, 6, 12);
  const grommetMesh = makeMesh('yarn_label_grommet', grommetGeo, matBrass);
  grommetMesh.position.set(L.tagW * 0.34, L.tagH * 0.24, 0);
  labelGroup.add(grommetMesh);
  grommetGeo.dispose();

  const twineGeo = makeTaperedTube([
    [L.tagW * 0.34, L.tagH * 0.24, 0],
    [L.tagW * 0.44, L.tagH * 0.34, -0.024 * S],
    [L.tagW * 0.26, L.tagH * 0.16, -0.068 * S]
  ], 0.0042 * S, { tubularSeg: 10, radialSeg: 6, capEnds: true });
  const twineMesh = makeMesh('yarn_label_twine', twineGeo, matWoolHeather);
  labelGroup.add(twineMesh);
  twineGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_yarn_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4E7CF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#6E4726';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('100% WOOL', w * 0.46, h * 0.46, w - 56);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('MERINO · 50g', w * 0.46, h * 0.76, w - 56);
  }, { width: 256, height: 160, roughness: 0.76, metalness: 0.0 });
  mountSurfaceDecal('yarn_label_decal', tagMesh, matLabelDecal, [L.tagW * 0.86, L.tagH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: labelGroup
  });

  const markerGroup = makeGroup('stitch_marker_group');
  markerGroup.position.set(L.rBall * 0.56, L.ballCenterY + L.rBall * 0.46, L.rBall * 0.64);
  markerGroup.rotation.set(0.32, 0.58, -0.26);
  animGroup.add(markerGroup);

  const markerRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0048 * S, 8, 16);
  const markerRing = markNamedPart(makeMesh('stitch_marker_ring', markerRingGeo, matBrass));
  markerGroup.add(markerRing);
  markerRingGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.020 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const claspMesh = makeMesh('stitch_marker_clasp', claspGeo, matBrass);
  claspMesh.position.set(0, -0.022 * S, 0.004 * S);
  markerGroup.add(claspMesh);
  claspGeo.dispose();

  const markerGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const markerGem = markNamedPart(makeMesh('stitch_marker_gem', markerGemGeo, matGem, false));
  markerGem.position.set(0, -0.044 * S, 0.006 * S);
  markerGem.rotation.set(0.25, 0.45, 0.15);
  markerGroup.add(markerGem);
  markerGemGeo.dispose();

  const buttonGroup = makeGroup('back_button_group');
  buttonGroup.position.set(-L.rBall * 0.46, L.ballCenterY + L.rBall * 0.24, -L.rBall * 0.78);
  buttonGroup.rotation.set(-0.24, Math.PI + 0.46, 0.12);
  animGroup.add(buttonGroup);

  const buttonGeo = makeLatheProfile([
    [0, 0],
    [0.030 * S, 0],
    [0.034 * S, 0.005 * S],
    [0.032 * S, 0.012 * S],
    [0.022 * S, 0.013 * S],
    [0.018 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 14);
  const buttonMesh = markNamedPart(makeMesh('back_wood_button', buttonGeo, matWood));
  buttonMesh.rotation.x = Math.PI * 0.5;
  buttonGroup.add(buttonMesh);
  buttonGeo.dispose();

  const buttonStitchGeo = makeTaperedTube([
    [-0.010 * S, 0.008 * S, 0.008 * S],
    [0, 0.012 * S, 0.015 * S],
    [0.010 * S, -0.008 * S, 0.008 * S]
  ], 0.0038 * S, { tubularSeg: 8, radialSeg: 5, capEnds: true });
  const buttonStitch = makeMesh('back_button_stitch', buttonStitchGeo, matWoolHeather);
  buttonGroup.add(buttonStitch);
  buttonStitchGeo.dispose();

  if (hasKnittingNeedles) {
    const shaftGeo = makeLatheProfile([
      [0, -L.needleLen * 0.42],
      [L.rNeedle * 0.45, -L.needleLen * 0.34],
      [L.rNeedle * 0.94, -L.needleLen * 0.22],
      [L.rNeedle, L.needleLen * 0.46],
      [L.rNeedle * 0.82, L.needleLen * 0.50],
      [0, L.needleLen * 0.50]
    ], lodSeg(12, 8));
    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [L.rNeedle * 1.28, 0],
      [L.rNeedle * 1.32, 0.022 * S],
      [L.rNeedle * 1.15, 0.028 * S],
      [0, 0.028 * S]
    ], 12);
    const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBead, 1)));
    const cuffGeo = new THREE.TorusGeometry(L.rNeedle * 1.55, L.rStrand * 0.42, 7, 14);

    const needleConfigs = [
      { tag: 'l', pos: [-L.rBall * 0.14, L.ballCenterY + L.rBall * 0.28, -L.rBall * 0.08], rot: [0.34, 0.18, 0.52] },
      { tag: 'r', pos: [L.rBall * 0.18, L.ballCenterY + L.rBall * 0.22, L.rBall * 0.10], rot: [-0.28, -0.22, -0.62] }
    ];

    for (const nc of needleConfigs) {
      const nGroup = makeGroup(`knitting_needle_${nc.tag}`);
      nGroup.position.set(nc.pos[0], nc.pos[1], nc.pos[2]);
      nGroup.rotation.set(nc.rot[0], nc.rot[1], nc.rot[2]);
      animGroup.add(nGroup);

      const shaft = markNamedPart(makeMesh(`needle_shaft_${nc.tag}`, shaftGeo, matWood));
      nGroup.add(shaft);

      const ferrule = makeMesh(`needle_ferrule_${nc.tag}`, ferruleGeo, matBrass);
      ferrule.position.set(0, L.needleLen * 0.47, 0);
      nGroup.add(ferrule);

      const bead = markNamedPart(makeMesh(`needle_bead_${nc.tag}`, beadGeo, matGem, false));
      bead.position.set(0, L.needleLen * 0.50 + L.rBead * 0.85, 0);
      nGroup.add(bead);

      const cuff = makeMesh(`needle_yarn_cuff_${nc.tag}`, cuffGeo, nc.tag === 'l' ? matWoolHeather : matWoolPrimary);
      cuff.rotation.x = Math.PI * 0.5;
      cuff.position.set(0, L.rBall * 0.72, 0);
      nGroup.add(cuff);
    }

    shaftGeo.dispose();
    ferruleGeo.dispose();
    beadGeo.dispose();
    cuffGeo.dispose();
  }

  if (hasYarnBowl) {
    const rFoot = L.rBowlOuter * 0.62;
    const bowlPts = [
      [0, 0],
      [rFoot, 0],
      [rFoot * 1.05, L.bowlFloorH * 0.38],
      [L.rBowlOuter * 0.94, L.bowlH * 0.28],
      [L.rBowlOuter, L.bowlH * 0.66],
      [L.rBowlRim, L.bowlH],
      [L.rBowlRim - L.bowlWallT * 0.48, L.bowlH + L.bowlWallT * 0.34],
      [L.rBowlRim - L.bowlWallT, L.bowlH],
      [L.rBowlOuter - L.bowlWallT, L.bowlH * 0.62],
      [rFoot * 0.92, L.bowlFloorH * 1.05],
      [0, L.bowlFloorH]
    ];
    const bowlGeo = makeLatheProfile(bowlPts, lodSeg(28, 18));
    const bowlMesh = markNamedPart(makeMesh('yarn_bowl_body', bowlGeo, matBowlWood));
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const bowlBandGeo = new THREE.TorusGeometry(L.rBowlOuter * 0.992, 0.0085 * S, 8, lodSeg(28, 18));
    const bowlBand = makeMesh('yarn_bowl_brass_band', bowlBandGeo, matBrass);
    bowlBand.rotation.x = Math.PI * 0.5;
    bowlBand.position.set(0, L.bowlH * 0.68, 0);
    animGroup.add(bowlBand);
    bowlBandGeo.dispose();

    const guideEyeletGeo = new THREE.TorusGeometry(L.rStrand * 1.45, 0.0065 * S, 8, 16);
    const guideEyelet = markNamedPart(makeMesh('yarn_bowl_guide_ring', guideEyeletGeo, matBrass));
    guideEyelet.position.set(L.rBall * 0.14, L.bowlH + L.rStrand * 0.38, L.rBowlRim + 0.004 * S);
    guideEyelet.rotation.x = 0.18;
    animGroup.add(guideEyelet);
    guideEyeletGeo.dispose();

    const guideMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.6));
    const guideMount = makeMesh('yarn_bowl_guide_mount', guideMountGeo, matBrass);
    guideMount.position.set(L.rBall * 0.14, L.bowlH - 0.016 * S, L.rBowlRim - 0.004 * S);
    animGroup.add(guideMount);
    guideMountGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.ballCenterY + L.rBall * L.ballSquashY + L.rStrand * 0.9, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rBall * 0.45, L.ballCenterY + L.rBall * 0.45, 0], [0, 0, -0.55], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_wool_yarn_ball',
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