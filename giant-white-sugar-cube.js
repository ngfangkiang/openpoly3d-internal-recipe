// Asset: giant_white_sugar_cube | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama | Pivot: bottom-center
// Sculpted pressed-crystal giant white sugar cube with glaze crown, rock-candy cluster & brass scoop.

export const meta = {
  id: 'giant_white_sugar_cube',
  name: 'Giant White Sugar Cube',
  pack: 'candy_fairytale',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_top', 'customizable_colorway', 'night_glow'],
  sceneTags: ['candy', 'sugar', 'cube', 'dessert', 'fairytale', 'crystal', 'scatter', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front plinth landing spot for companion candy props or miniature figures',
    roof_mount: 'Top center of the giant sugar cube for stacking candles, toppers, or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pure_white',
      options: ['pure_white', 'vanilla_cream', 'frosted_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cubeSize: {
      type: 'number',
      group: 'proportion',
      default: 1.60,
      min: 1.10,
      max: 2.20,
      step: 0.10
    },
    hasCrystalsAndScatter: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGlazeDrip: {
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
      label: 'Pure White Sugar Cube',
      values: { colorway: 'pure_white', accentColor: '', cubeSize: 1.60, hasCrystalsAndScatter: true, hasGlazeDrip: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Sugar Block',
      values: { colorway: 'pure_white', accentColor: '', cubeSize: 1.10, hasCrystalsAndScatter: false, hasGlazeDrip: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Vanilla Sugar Monolith',
      values: { colorway: 'vanilla_cream', accentColor: '', cubeSize: 2.20, hasCrystalsAndScatter: true, hasGlazeDrip: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Starlit Frosted Crystal Cube',
      values: { colorway: 'frosted_mint', accentColor: '#00E5FF', cubeSize: 1.65, hasCrystalsAndScatter: true, hasGlazeDrip: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Glazed Cream Sugar Block',
      values: { colorway: 'vanilla_cream', accentColor: '#FF9E2C', cubeSize: 1.80, hasCrystalsAndScatter: false, hasGlazeDrip: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'candy_cane_lamppost',
    'gingerbread_wafer_bridge',
    'giant_swirl_lollipop',
    'pastel_macaron_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pure_white', 'vanilla_cream', 'frosted_mint'], 'pure_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cubeSize = clamp(options.cubeSize, 1.10, 2.20, 1.60);
  const hasCrystalsAndScatter = options.hasCrystalsAndScatter !== undefined ? Boolean(options.hasCrystalsAndScatter) : true;
  const hasGlazeDrip = options.hasGlazeDrip !== undefined ? Boolean(options.hasGlazeDrip) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cubeSize, hasCrystalsAndScatter, hasGlazeDrip, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    pure_white:    { sugar: '#F8FAFD', sugarMid: '#E9EFF7', crystal: '#FFFFFF', glaze: '#FFF7EE', plinth: '#E6D3B8', brass: '#D4A24C', glow: '#7CE8FF', stampBg: '#E6EDF6', stampInk: '#7E8FA6' },
    vanilla_cream: { sugar: '#FFFBF2', sugarMid: '#F3E8D4', crystal: '#FFFDF8', glaze: '#FFE9C7', plinth: '#D9BC96', brass: '#D4A24C', glow: '#FFBE55', stampBg: '#EFE3CE', stampInk: '#8C7250' },
    frosted_mint:  { sugar: '#F2FBF9', sugarMid: '#DCF1EC', crystal: '#F7FFFD', glaze: '#D9F7F0', plinth: '#CFE0DC', brass: '#B8C4D0', glow: '#00E5FF', stampBg: '#D8ECE7', stampInk: '#53827A' }
  };
  const pal = PALETTES[colorway] || PALETTES.pure_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cubeW = cubeSize * S;
  const cubeH = cubeSize * 0.96 * S;
  const cubeD = cubeSize * S;
  const cubeBevel = Math.min(0.11 * S, cubeW * 0.075);
  const plinthW = cubeW * 1.46;
  const plinthH = 0.16 * S;
  const plinthD = cubeD * 1.46;
  const cubeBotY = plinthH - 0.025 * S;
  const cubeCenterY = cubeBotY + cubeH * 0.5;
  const cubeTopY = cubeBotY + cubeH;

  const L = strictLayout({
    S, cubeW, cubeH, cubeD, cubeBevel,
    plinthW, plinthH, plinthD,
    cubeBotY, cubeCenterY, cubeTopY,
    hasCrystalsAndScatter, hasGlazeDrip
  });

  const matSugar = makeMat('mat_sugar_body', 'primary_surface', {
    color: pal.sugar,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'stone',
    normalScale: 0.32,
    aoMode: 'warm',
    aoBottom: 0.78,
    aoTop: 1.0,
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
  });
  const matSugarMid = makeMat('mat_sugar_pressed', 'secondary_trim', {
    color: pal.sugarMid,
    roughness: 0.76,
    metalness: 0.03,
    microKind: 'stone',
    normalScale: 0.28,
    aoMode: 'warm',
    aoBottom: 0.80,
    aoTop: 1.0
  });
  const matCrystal = makeMat('mat_sugar_crystal', 'glass_clear', {
    color: pal.crystal,
    roughness: 0.16,
    metalness: 0.14,
    hdrClearcoat: 0.85,
    hdrClearcoatRoughness: 0.12
  });
  const matGlaze = makeMat('mat_sugar_glaze', 'cloth_accent', {
    color: pal.glaze,
    roughness: 0.18,
    metalness: 0.06,
    hdrClearcoat: 0.90,
    hdrClearcoatRoughness: 0.10
  });
  const matPlinth = makeMat('mat_sugar_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.88,
    metalness: 0.02,
    aoMode: 'warm',
    aoBottom: 0.68,
    aoTop: 1.0
  });
  const matBrass = makeMat('mat_sugar_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_sugar_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pure_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sugar_body) matByName.mat_sugar_body.color.set(p.sugar);
    if (matByName.mat_sugar_pressed) matByName.mat_sugar_pressed.color.set(p.sugarMid);
    if (matByName.mat_sugar_crystal) matByName.mat_sugar_crystal.color.set(p.crystal);
    if (matByName.mat_sugar_glaze) matByName.mat_sugar_glaze.color.set(p.glaze);
    if (matByName.mat_sugar_plinth) matByName.mat_sugar_plinth.color.set(p.plinth);
    if (matByName.mat_sugar_brass) matByName.mat_sugar_brass.color.set(p.brass);
    if (matByName.mat_sugar_glow) {
      matByName.mat_sugar_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sugar_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_sugar_glow, gHex, 1.35);
    }
  });

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.065 * S, 2, 2.35, 0.94);
  const plinthMesh = markNamedPart(makeMesh('sugar_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const dustMoundGeo = makeSmoothBlob(L.cubeW * 0.58, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.4, scaleX: 1.12, scaleY: 0.14, scaleZ: 1.12, seed: 11
  });
  const dustMound = markNamedPart(makeMesh('sugar_dust_bed', dustMoundGeo, matSugarMid));
  dustMound.position.set(0, L.plinthH + 0.015 * S, 0);
  animGroup.add(dustMound);
  dustMoundGeo.dispose();

  const cubeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cubeW, L.cubeH, L.cubeD, L.cubeBevel, 3, 2.35, 0.96), 0.14);
  const cubeMesh = markNamedPart(makeMesh('sugar_cube_core', cubeGeo, matSugar));
  cubeMesh.position.set(0, L.cubeCenterY, 0);
  animGroup.add(cubeMesh);
  cubeGeo.dispose();

  const padW = L.cubeW * 0.68;
  const padH = L.cubeH * 0.68;
  const padThick = 0.036 * S;
  const sidePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(padW, padH, padThick, 0.014 * S, 2, 2.45), 0.10);
  const faceSlope = Math.atan2(L.cubeW * 0.5 * 0.04, L.cubeH);
  const midHalfW = L.cubeW * 0.5 * 0.98;
  const midHalfD = L.cubeD * 0.5 * 0.98;

  const frontPad = markNamedPart(makeMesh('sugar_face_pad_front', sidePadGeo, matSugar));
  frontPad.position.set(0, L.cubeCenterY, midHalfD + 0.002 * S);
  frontPad.rotation.x = -faceSlope;
  animGroup.add(frontPad);

  const backPad = makeMesh('sugar_face_pad_back', sidePadGeo, matSugar);
  backPad.position.set(0, L.cubeCenterY, -(midHalfD + 0.002 * S));
  backPad.rotation.set(faceSlope, Math.PI, 0);
  animGroup.add(backPad);

  const leftPad = makeMesh('sugar_face_pad_left', sidePadGeo, matSugar);
  leftPad.position.set(midHalfW + 0.002 * S, L.cubeCenterY, 0);
  leftPad.rotation.set(0, Math.PI * 0.5, 0);
  leftPad.rotateX(-faceSlope);
  animGroup.add(leftPad);

  const rightPad = makeMesh('sugar_face_pad_right', sidePadGeo, matSugar);
  rightPad.position.set(-(midHalfW + 0.002 * S), L.cubeCenterY, 0);
  rightPad.rotation.set(0, -Math.PI * 0.5, 0);
  rightPad.rotateX(-faceSlope);
  animGroup.add(rightPad);
  sidePadGeo.dispose();

  const topPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cubeW * 0.72, 0.038 * S, L.cubeD * 0.72, 0.016 * S, 2, 2.4), 0.12);
  const topPad = markNamedPart(makeMesh('sugar_face_pad_top', topPadGeo, matSugarMid));
  topPad.position.set(0, L.cubeTopY - 0.002 * S, 0);
  animGroup.add(topPad);
  topPadGeo.dispose();

  const grainGeoA = bakeConvexEdgeHighlight(makeFaceted(new THREE.BoxGeometry(0.11 * S, 0.10 * S, 0.11 * S)), 0.18);
  const grainGeoB = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)), 0.22);
  const grainSpecs = [
    [1,  0.42,  0.34,  0.45, 0.18, 0.42, 0.12, true],
    [2, -0.40,  0.38,  0.44, 0.35, 0.18, 0.28, false],
    [3,  0.43, -0.28,  0.45, 0.22, 0.65, 0.15, false],
    [4, -0.44, -0.32,  0.44, 0.41, 0.24, 0.32, true],
    [5,  0.38,  0.36, -0.44, 0.28, 0.52, 0.19, true],
    [6, -0.41,  0.30, -0.45, 0.16, 0.71, 0.25, false],
    [7,  0.40, -0.30, -0.45, 0.33, 0.38, 0.14, false],
    [8, -0.36, -0.34, -0.44, 0.25, 0.49, 0.31, true],
    [9,  0.45,  0.10,  0.14, 0.30, 0.20, 0.44, false],
    [10, -0.45, 0.14, -0.16, 0.24, 0.58, 0.18, true],
    [11,  0.22,  0.48,  0.24, 0.15, 0.36, 0.22, true],
    [12, -0.26,  0.48, -0.22, 0.40, 0.28, 0.16, false]
  ];
  for (const [gi, nx, ny, nz, rx, ry, rz, isFacet] of grainSpecs) {
    const gm = makeMesh(`sugar_grain_${gi}`, isFacet ? grainGeoB : grainGeoA, isFacet ? matCrystal : matSugarMid);
    gm.position.set(nx * L.cubeW, L.cubeCenterY + ny * L.cubeH, nz * L.cubeD);
    gm.rotation.set(rx + (rand() - 0.5) * 0.12, ry + (rand() - 0.5) * 0.12, rz);
    animGroup.add(gm);
  }
  grainGeoA.dispose();
  grainGeoB.dispose();

  const matStampDecal = makeCanvasDecal('mat_sugar_stamp_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stampBg;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.stampInk;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.70, h * 0.38);
    ctx2d.lineTo(w * 0.5, h * 0.58);
    ctx2d.lineTo(w * 0.30, h * 0.38);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = pal.stampInk;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PURE SUGAR', w * 0.5, h * 0.72, w * 0.64);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.72, metalness: 0.04 });
  mountSurfaceDecal('sugar_front_stamp', frontPad, matStampDecal, [L.cubeW * 0.34, L.cubeW * 0.34], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  if (L.hasGlazeDrip) {
    const glazeCapGeo = makeSmoothBlob(L.cubeW * 0.46, {
      wSeg: 16, hSeg: 10, amp: 0.07, freq: 3.2, scaleX: 1.04, scaleY: 0.19, scaleZ: 1.04, seed: 23
    });
    const glazeCap = markNamedPart(makeMesh('sugar_glaze_crown', glazeCapGeo, matGlaze));
    glazeCap.position.set(0, L.cubeTopY + 0.025 * S, 0);
    animGroup.add(glazeCap);
    glazeCapGeo.dispose();

    const dripSpecs = [
      [1,  0.26,  0.49, 0.34, 0.055],
      [2, -0.30,  0.49, 0.24, 0.048],
      [3,  0.49,  0.14, 0.30, 0.052],
      [4, -0.49, -0.18, 0.28, 0.050],
      [5,  0.16, -0.49, 0.32, 0.054],
      [6, -0.24, -0.49, 0.22, 0.045]
    ];
    const rBulbBase = 0.052 * S;
    const bulbGeo = makeSmoothBlob(rBulbBase, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: 31 });
    for (const [di, fx, fz, dropRatio, rFrac] of dripSpecs) {
      const xPos = fx * L.cubeW * 0.96;
      const zPos = fz * L.cubeD * 0.96;
      const yTop = L.cubeTopY + 0.02 * S;
      const yBot = L.cubeTopY - dropRatio * L.cubeH;
      const rDrip = rFrac * L.cubeW;
      const dripGeo = makeTaperedTube(
        [[xPos * 0.92, yTop, zPos * 0.92], [xPos, yTop - 0.04 * S, zPos], [xPos * 1.01, yBot, zPos * 1.01]],
        [rDrip * 1.15, rDrip * 0.85, rDrip * 0.95],
        8, 8
      );
      const drip = makeMesh(`sugar_glaze_drip_${di}`, dripGeo, matGlaze);
      animGroup.add(drip);
      dripGeo.dispose();

      const bulb = makeMesh(`sugar_glaze_drop_${di}`, bulbGeo, matGlaze);
      bulb.position.set(xPos * 1.01, yBot, zPos * 1.01);
      animGroup.add(bulb);
    }
    bulbGeo.dispose();
  }

  if (L.hasCrystalsAndScatter) {
    const spireSpecs = [
      [1, -0.34, 0.05, -0.30, 0.42, 0.13,  0.18,  0.22, -0.28, false],
      [2, -0.24, 0.04, -0.36, 0.30, 0.095, -0.16,  0.48, -0.14, true],
      [3, -0.39, 0.02, -0.20, 0.25, 0.088,  0.24, -0.35, -0.38, false],
      [4,  0.34, 0.02,  0.32, 0.22, 0.082,  0.22,  0.40,  0.24, true]
    ];
    for (const [ci, nx, ny, nz, hFrac, rFrac, rx, ry, rz, isGlowing] of spireSpecs) {
      const rCrystal = rFrac * L.cubeW;
      const hCrystal = hFrac * L.cubeH;
      const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(rCrystal * 0.18, rCrystal, hCrystal, 6, 1)), 0.24);
      const spire = markNamedPart(makeMesh(`sugar_crystal_spire_${ci}`, spireGeo, isGlowing ? matGlow : matCrystal, !isGlowing));
      spire.position.set(nx * L.cubeW, L.cubeTopY + ny * L.cubeH + hCrystal * 0.28, nz * L.cubeD);
      spire.rotation.set(rx, ry, rz);
      animGroup.add(spire);
      spireGeo.dispose();
    }

    const miniSize = 0.22 * S;
    const miniGeo = bakeConvexEdgeHighlight(makeRoundedBox(miniSize, miniSize, miniSize, 0.024 * S, 2, 2.35), 0.12);
    const maxOffset = L.plinthW * 0.5 - miniSize * 0.72;
    const miniSpecs = [
      [1, -0.58,  0.56, 0.42,  0.04],
      [2, -0.44,  0.62, 1.05, -0.05],
      [3,  0.56, -0.56, 0.78,  0.03],
      [4,  0.48,  0.58, 0.25, -0.04]
    ];
    for (const [mi, fx, fz, yaw, tilt] of miniSpecs) {
      const mx = Math.max(-maxOffset, Math.min(maxOffset, fx * L.cubeW));
      const mz = Math.max(-maxOffset, Math.min(maxOffset, fz * L.cubeD));
      const liftY = miniSize * 0.5 * Math.sin(Math.abs(tilt));
      const mini = makeMesh(`mini_sugar_cube_${mi}`, miniGeo, mi % 2 === 0 ? matSugarMid : matSugar);
      mini.position.set(mx, L.plinthH + miniSize * 0.48 + liftY, mz);
      mini.rotation.set(tilt, yaw, -tilt * 0.6);
      animGroup.add(mini);
    }
    miniGeo.dispose();

    const scoopBase = [L.cubeW * 0.58, L.plinthH + 0.04 * S, L.cubeD * 0.26];
    const scoopTop = [L.cubeW * 0.47, L.cubeBotY + L.cubeH * 0.74, L.cubeD * 0.14];
    makeStrutBetween('brass_sugar_scoop_handle', scoopBase, scoopTop, [0.024 * S, 0.020 * S], matBrass, {
      parent: animGroup, embed: 0.018 * S, radialSeg: 10
    });
    const bowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.09 * S, 0.24 * S, 0.032 * S, 2, 2.2), 0.16);
    const scoopBowl = markNamedPart(makeMesh('brass_sugar_scoop_bowl', bowlGeo, matBrass));
    scoopBowl.position.set(scoopBase[0] + 0.03 * S, L.plinthH + 0.055 * S, scoopBase[2] + 0.06 * S);
    scoopBowl.rotation.set(0.18, 0.35, -0.22);
    animGroup.add(scoopBowl);
    bowlGeo.dispose();

    const pommelGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
    const scoopPommel = makeMesh('brass_sugar_scoop_pommel', pommelGeo, matBrass);
    scoopPommel.position.set(scoopTop[0], scoopTop[1], scoopTop[2]);
    animGroup.add(scoopPommel);
    pommelGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, L.plinthH, L.cubeD * 0.5 + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.cubeTopY + (L.hasGlazeDrip ? 0.08 * S : 0.02 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_sugar_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider(cubeMesh, {
    name: 'col_sugar_cube_core',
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