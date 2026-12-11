// Asset: ramen_shop_noren | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Wall-mounted Japanese ramen shopfront noren curtain with cedar lintel, bamboo pole, split cloth panels & chochin lantern.
// Zeroed rest pivots for breeze sway & lantern swing, day/night emissive pairing, 512px calligraphy decals.

export const meta = {
  id: 'ramen_shop_noren',
  name: 'Ramen Shop Noren',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'shop_signage', 'breeze_animated', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['ramen', 'noren', 'japanese', 'shopfront', 'signage', 'curtain', 'lantern', 'street_food'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear center wall mounting anchor facing outward along +Z',
    slot_1: 'Right-side bracket hook for hanging lanterns, wind chimes, or seasonal charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'indigo_classic',
      options: ['indigo_classic', 'crimson_yatai', 'matcha_kyoto']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    norenWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.6,
      min: 1.2,
      max: 2.2,
      step: 0.1
    },
    panelCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    breezeAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: 0.0,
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
      label: 'Classic Indigo Ramen Noren',
      values: { colorway: 'indigo_classic', accentColor: '', norenWidth: 1.6, panelCount: 4, hasLantern: true, breezeAmount: 0.15, nightMode: false }
    },
    compact_min: {
      label: 'Compact Alleyway Noren',
      values: { colorway: 'matcha_kyoto', accentColor: '', norenWidth: 1.2, panelCount: 3, hasLantern: false, breezeAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Yatai Five-Panel Noren',
      values: { colorway: 'crimson_yatai', accentColor: '', norenWidth: 2.2, panelCount: 5, hasLantern: true, breezeAmount: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Izakaya Noren',
      values: { colorway: 'crimson_yatai', accentColor: '#FF9E2C', norenWidth: 1.7, panelCount: 4, hasLantern: true, breezeAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Tea-House Noren',
      values: { colorway: 'matcha_kyoto', accentColor: '#D4A24C', norenWidth: 1.9, panelCount: 3, hasLantern: false, breezeAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'paper_chochin_lantern',
    'wooden_menu_aframe_board',
    'steaming_ramen_bowl_sign',
    'izakaya_beer_crate_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeSubdividedSheet,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['indigo_classic', 'crimson_yatai', 'matcha_kyoto'], 'indigo_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const norenWidth = clamp(options.norenWidth, 1.2, 2.2, 1.6);
  const panelCount = clampInt(options.panelCount, 3, 5, 4);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const breezeAmount = clamp(options.breezeAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, norenWidth, panelCount, hasLantern, breezeAmount, nightMode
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
    indigo_classic: {
      cloth: '#223A5E',
      clothHem: '#1B2E4B',
      wood: '#6E4726',
      woodCap: '#52341B',
      bamboo: '#C9A96A',
      iron: '#363C45',
      brass: '#D4A24C',
      twine: '#C2A378',
      lantern: '#E04338',
      glow: '#FF9E2C',
      ink: '#FFF6E5'
    },
    crimson_yatai: {
      cloth: '#A82E34',
      clothHem: '#822026',
      wood: '#5A3820',
      woodCap: '#422816',
      bamboo: '#BA9658',
      iron: '#2F343D',
      brass: '#E2B24C',
      twine: '#B89668',
      lantern: '#F2E5C8',
      glow: '#FFB347',
      ink: '#FFF6E5'
    },
    matcha_kyoto: {
      cloth: '#3D5E46',
      clothHem: '#2D4734',
      wood: '#855A34',
      woodCap: '#634124',
      bamboo: '#D4B878',
      iron: '#3E444D',
      brass: '#C99B49',
      twine: '#CBB28A',
      lantern: '#D94B38',
      glow: '#FFA43A',
      ink: '#F8F2DF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.indigo_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const headerW = norenWidth + 0.18;
  const headerH = 0.125;
  const headerD = 0.088;
  const headerY = 0.98;
  const headerZ = headerD * 0.5;
  const capW = headerW + 0.06;
  const capH = 0.042;
  const capD = headerD + 0.042;
  const capY = headerY + headerH * 0.5 + capH * 0.5;
  const capZ = capD * 0.5;
  const rodY = 0.89;
  const rodZ = headerD + 0.084;
  const rRod = 0.020;
  const rodLen = norenWidth + 0.24;
  const panelGap = 0.024;
  const panelW = (norenWidth - panelGap * (panelCount - 1)) / panelCount;
  const panelH = 0.66;
  const panelThick = 0.012;
  const loopDrop = 0.048;
  const bracketX = norenWidth * 0.5 + 0.042;
  const lanternX = headerW * 0.5 + 0.14;
  const lanternY = headerY - 0.02;
  const lanternZ = rodZ + 0.04;
  const lanternH = 0.34;
  const rLantern = 0.105;

  const L = strictLayout({
    norenWidth, panelCount, hasLantern, breezeAmount,
    headerW, headerH, headerD, headerY, headerZ,
    capW, capH, capD, capY, capZ,
    rodY, rodZ, rRod, rodLen,
    panelGap, panelW, panelH, panelThick, loopDrop,
    bracketX, lanternX, lanternY, lanternZ, lanternH, rLantern
  });

  const matCloth = makeMat('mat_noren_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matClothHem = makeMat('mat_noren_hem', 'cloth_accent', {
    color: pal.clothHem, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_noren_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodCap = makeMat('mat_noren_wood_cap', 'wood_natural', {
    color: pal.woodCap, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matBamboo = makeMat('mat_noren_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.56, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_noren_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_noren_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTwine = makeMat('mat_noren_twine', 'secondary_trim', {
    color: pal.twine, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matLanternPaper = makeMat('mat_lantern_paper', 'emissive_core', {
    color: pal.lantern, roughness: 0.62, metalness: 0.0,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matSignLacquer = makeMat('mat_sign_lacquer', 'primary_surface', {
    color: '#2B1B12', roughness: 0.38, metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.indigo_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_noren_cloth) matByName.mat_noren_cloth.color.set(p.cloth);
    if (matByName.mat_noren_hem) matByName.mat_noren_hem.color.set(p.clothHem);
    if (matByName.mat_noren_wood) matByName.mat_noren_wood.color.set(p.wood);
    if (matByName.mat_noren_wood_cap) matByName.mat_noren_wood_cap.color.set(p.woodCap);
    if (matByName.mat_noren_bamboo) matByName.mat_noren_bamboo.color.set(p.bamboo);
    if (matByName.mat_noren_iron) matByName.mat_noren_iron.color.set(p.iron);
    if (matByName.mat_noren_brass) matByName.mat_noren_brass.color.set(p.brass);
    if (matByName.mat_noren_twine) matByName.mat_noren_twine.color.set(p.twine);
    if (matByName.mat_lantern_paper) {
      matByName.mat_lantern_paper.color.set(p.lantern);
      setDayEmissive(matByName.mat_lantern_paper, gHex, 0.08);
      setNightEmissive(matByName.mat_lantern_paper, gHex, 1.45);
    }
  });

  // 1. Cedar Header Lintel Beam, Rain-Drip Cap & Rear Wall Plates
  const headerGeo = makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.014, 2, 2.4);
  const headerMesh = markNamedPart(makeMesh('noren_header_beam', headerGeo, matWood));
  headerMesh.position.set(0, L.headerY, L.headerZ);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.010, 2, 2.6, 0.94));
  const capMesh = markNamedPart(makeMesh('noren_eave_cap', capGeo, matWoodCap));
  capMesh.position.set(0, L.capY, L.capZ);
  animGroup.add(capMesh);
  capGeo.dispose();

  const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, L.headerH + 0.036, 0.014, 0.004, 1, 2.8));
  const cornerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.headerH + 0.014, L.headerD + 0.014, 0.008, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`wall_mount_plate_${tag}`, wallPlateGeo, matIron);
    plate.position.set(sx * (L.headerW * 0.36), L.headerY, 0.007);
    animGroup.add(plate);

    const strap = makeMesh(`header_end_strap_${tag}`, cornerStrapGeo, matBrass);
    strap.position.set(sx * (L.headerW * 0.5 - 0.036), L.headerY, L.headerZ);
    animGroup.add(strap);

    for (const sy of [-1, 1]) {
      const rv = makeMesh(`header_rivet_${tag}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.headerW * 0.5 - 0.036), L.headerY + sy * (L.headerH * 0.28), L.headerD + 0.008);
      animGroup.add(rv);
    }
  }
  wallPlateGeo.dispose();
  cornerStrapGeo.dispose();
  rivetGeo.dispose();

  // 2. Carved Wooden Ramen Shop Signboard Plaque above Header
  const plaqueW = Math.min(0.68, L.norenWidth * 0.44);
  const plaqueH = 0.145;
  const plaqueD = 0.028;
  const plaqueY = L.capY + L.capH * 0.5 + plaqueH * 0.5 - 0.012;
  const plaqueZ = L.headerZ + 0.016;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.009, 2, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('ramen_sign_plaque', plaqueGeo, matSignLacquer));
  plaqueMesh.position.set(0, plaqueY, plaqueZ);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const plaqueStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.068, 0.036, 0.004, 1, 2.8));
  for (const sx of [-1, 1]) {
    const ps = makeMesh(`plaque_strap_${sx > 0 ? 'l' : 'r'}`, plaqueStrapGeo, matBrass);
    ps.position.set(sx * (plaqueW * 0.36), L.capY + L.capH * 0.45, plaqueZ);
    animGroup.add(ps);
  }
  plaqueStrapGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_sign_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24160E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('麺屋 · RAMEN', w * 0.5, h * 0.52, w - 48);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('sign_plaque_front_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.76], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 3. Wrought-Iron Rod Brackets & Segmented Bamboo Pole
  const armLen = L.rodZ - (L.headerD - 0.018);
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.028, armLen, 0.006, 1, 2.6));
  const collarGeo = new THREE.TorusGeometry(L.rRod + 0.008, 0.008, 8, 16);
  const twineGeo = new THREE.TorusGeometry(L.rRod + 0.005, 0.006, 6, 14);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * L.bracketX;
    const arm = markNamedPart(makeMesh(`rod_bracket_arm_${tag}`, armGeo, matIron));
    arm.position.set(bx, L.rodY, L.headerD - 0.018 + armLen * 0.5);
    animGroup.add(arm);

    const brace = makeStrutBetween(
      `rod_bracket_brace_${tag}`,
      [bx, L.headerY - L.headerH * 0.32, L.headerD - 0.012],
      [bx, L.rodY - 0.008, L.rodZ - 0.026],
      [0.009, 0.008],
      matIron,
      { embed: 0.010, radialSeg: 8, parent: animGroup }
    );
    brace.castShadow = true;

    const collar = makeMesh(`rod_bracket_collar_${tag}`, collarGeo, matIron);
    collar.rotation.y = Math.PI * 0.5;
    collar.position.set(bx, L.rodY, L.rodZ);
    animGroup.add(collar);

    const twine = makeMesh(`rod_twine_wrap_${tag}`, twineGeo, matTwine);
    twine.rotation.y = Math.PI * 0.5;
    twine.position.set(bx - sx * 0.024, L.rodY, L.rodZ);
    animGroup.add(twine);
  }
  armGeo.dispose();
  collarGeo.dispose();
  twineGeo.dispose();

  const halfRod = L.rodLen * 0.5;
  const rodPts = [[0, -halfRod], [L.rRod * 0.92, -halfRod]];
  const segCount = 6;
  for (let s = 1; s < segCount; s++) {
    const yNode = -halfRod + (L.rodLen * s) / segCount;
    rodPts.push([L.rRod * 0.96, yNode - 0.014]);
    rodPts.push([L.rRod * 1.18, yNode]);
    rodPts.push([L.rRod * 0.96, yNode + 0.014]);
  }
  rodPts.push([L.rRod * 0.92, halfRod], [0, halfRod]);
  const rodGeo = makeLatheProfile(rodPts, 14);
  const rodMesh = markNamedPart(makeMesh('noren_bamboo_rod', rodGeo, matBamboo));
  rodMesh.rotation.z = -Math.PI * 0.5;
  rodMesh.position.set(0, L.rodY, L.rodZ);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, -0.012],
    [L.rRod * 1.12, -0.012],
    [L.rRod * 1.22, 0.006],
    [L.rRod * 0.92, 0.024],
    [0, 0.032]
  ], 12);
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`rod_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    fin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    fin.position.set(sx * halfRod, L.rodY, L.rodZ);
    animGroup.add(fin);
  }
  finialGeo.dispose();

  // 4. Split Cloth Noren Panels with Zeroed Sway Pivots & Traditional Decals
  const KANJI_SETS = {
    3: ['拉', '麺', '堂'],
    4: ['名', '代', '拉', '麺'],
    5: ['元', '祖', '拉', '麺', '屋']
  };
  const glyphs = KANJI_SETS[L.panelCount] || KANJI_SETS[4];

  const loopGeo = makeBeveledExtrude(
    [
      [-0.016, L.rRod + 0.010],
      [0.016, L.rRod + 0.010],
      [0.016, -L.loopDrop - 0.010],
      [-0.016, -L.loopDrop - 0.010]
    ],
    L.rRod * 2.35,
    0.003,
    { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  );
  const topHemGeo = makeRoundedBox(L.panelW + 0.004, 0.028, L.panelThick + 0.007, 0.004, 1, 2.4);
  const botHemGeo = makeRoundedBox(L.panelW + 0.004, 0.022, L.panelThick + 0.006, 0.004, 1, 2.4);

  const startX = -L.norenWidth * 0.5 + L.panelW * 0.5;
  for (let i = 0; i < L.panelCount; i++) {
    const idx = i + 1;
    const px = startX + i * (L.panelW + L.panelGap);
    const panelPivot = markNamedPart(mountPivotAtLocal(`noren_panel_${idx}_pivot`, animGroup, [px, L.rodY, L.rodZ], {
      role: 'cloth_flap',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-48, 22] },
      idleMotion: { swayAmpDeg: 5.5 + (i % 2) * 1.4, swayHz: 0.42 + i * 0.04 }
    }));

    const swayRad = -L.breezeAmount * (0.26 + 0.09 * Math.sin(i * 1.6 + 0.4));
    const panelOffset = makeOffsetGroup(panelPivot, `noren_panel_${idx}_offset`, { rot: [swayRad, 0, 0] });

    for (const lx of [-L.panelW * 0.28, L.panelW * 0.28]) {
      const lp = makeMesh(`noren_loop_${idx}_${lx > 0 ? 'l' : 'r'}`, loopGeo, matClothHem);
      lp.position.set(lx, 0, 0);
      panelOffset.add(lp);
    }

    const topHem = makeMesh(`noren_top_hem_${idx}`, topHemGeo, matClothHem);
    topHem.position.set(0, -L.loopDrop - 0.010, 0);
    panelOffset.add(topHem);

    const curveZ = 0.014 + L.breezeAmount * 0.036;
    const sheetGeo = makeSubdividedSheet(L.panelW, L.panelH, L.panelThick, {
      segX: 6,
      segY: 8,
      topWidthRatio: 1.0,
      bottomWidthRatio: 1.015,
      curveZ,
      pleatAmp: 0.004,
      pleatCount: 2,
      centered: false
    });
    const panelMesh = markNamedPart(makeMesh(`noren_panel_${idx}`, sheetGeo, matCloth));
    panelMesh.position.set(0, -L.loopDrop, 0);
    panelOffset.add(panelMesh);
    sheetGeo.dispose();

    const botHem = makeMesh(`noren_bot_hem_${idx}`, botHemGeo, matClothHem);
    botHem.position.set(0, -L.loopDrop - L.panelH + 0.011, curveZ * 0.85);
    panelOffset.add(botHem);

    const ch = glyphs[i] || '麺';
    const isCenterPanel = i === Math.floor(L.panelCount * 0.5);
    const panelDecalMat = makeCanvasDecal(`mat_noren_glyph_${idx}`, (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(255, 246, 229, 0.92)';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.44, w * 0.36, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 118px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(ch, w * 0.5, h * 0.45, w * 0.62);

      // Subtle traditional wave bar near bottom
      ctx2d.strokeStyle = 'rgba(255, 246, 229, 0.78)';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.16, h * 0.84);
      ctx2d.lineTo(w * 0.84, h * 0.84);
      ctx2d.stroke();

      if (isCenterPanel) {
        ctx2d.fillStyle = '#D93B30';
        ctx2d.fillRect(w * 0.64, h * 0.62, w * 0.16, w * 0.16);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 24px serif';
        ctx2d.fillText('旨', w * 0.72, h * 0.62 + w * 0.08, w * 0.14);
      }
    }, { width: 256, height: 384, roughness: 0.86, metalness: 0.0 });

    mountSurfaceDecal(`noren_panel_decal_${idx}`, panelMesh, panelDecalMat, [L.panelW * 0.80, L.panelH * 0.72], {
      face: '+z',
      surfaceOffset: 0.0045,
      conformToSurface: 'auto',
      parent: panelOffset
    });
  }
  loopGeo.dispose();
  topHemGeo.dispose();
  botHemGeo.dispose();

  // 5. Asymmetric Hanging Chochin Paper Lantern (Structure Toggle)
  const hookPos = [L.lanternX, L.lanternY, L.lanternZ];
  if (L.hasLantern) {
    const scrollArmGeo = makeTaperedTube(
      [
        [L.headerW * 0.5 - 0.025, L.headerY, L.headerZ],
        [L.headerW * 0.5 + 0.06, L.headerY + 0.015, L.headerZ + 0.04],
        [L.lanternX, L.lanternY + 0.022, L.lanternZ],
        [L.lanternX, L.lanternY - 0.008, L.lanternZ]
      ],
      [0.012, 0.010, 0.009, 0.008],
      14,
      8
    );
    const scrollArm = markNamedPart(makeMesh('lantern_bracket_arm', scrollArmGeo, matIron));
    animGroup.add(scrollArm);
    scrollArmGeo.dispose();

    makeStrutBetween(
      'lantern_bracket_brace',
      [L.headerW * 0.5 - 0.015, L.headerY - L.headerH * 0.38, L.headerZ + 0.01],
      [L.lanternX - 0.055, L.lanternY + 0.006, L.lanternZ - 0.02],
      [0.008, 0.007],
      matIron,
      { embed: 0.010, radialSeg: 8, parent: animGroup }
    );

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, hookPos, {
      role: 'lantern_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-22, 22], z: [-22, 22] },
      idleMotion: { swayAmpDeg: 4.5, swayHz: 0.55 }
    }));
    const lanternOffset = makeOffsetGroup(lanternPivot, 'lantern_swing_offset', {
      rot: [-L.breezeAmount * 0.14, 0, L.breezeAmount * 0.10]
    });

    const ringMesh = makeMesh('lantern_hang_ring', new THREE.TorusGeometry(0.016, 0.004, 6, 12), matBrass);
    ringMesh.position.set(0, -0.014, 0);
    lanternOffset.add(ringMesh);

    const bodyTopY = -0.044;
    const bodyBotY = bodyTopY - L.lanternH;
    const bodyMidY = (bodyTopY + bodyBotY) * 0.5;
    const chochinPts = [[0, bodyBotY]];
    const ribSteps = 14;
    for (let r = 0; r <= ribSteps; r++) {
      const t = r / ribSteps;
      const y = bodyBotY + t * L.lanternH;
      const env = Math.sin(t * Math.PI);
      const rib = 1.0 + 0.045 * Math.sin(t * Math.PI * 10);
      const rad = Math.max(0.036, L.rLantern * Math.pow(env, 0.52) * rib);
      chochinPts.push([rad, y]);
    }
    chochinPts.push([0, bodyTopY]);
    const chochinGeo = makeLatheProfile(chochinPts, 18);
    const lanternBody = markNamedPart(makeMesh('chochin_lantern_body', chochinGeo, matLanternPaper));
    lanternOffset.add(lanternBody);
    chochinGeo.dispose();

    const capCollarGeo = makeLatheProfile([
      [0, -0.016], [0.056, -0.016], [0.062, 0], [0.052, 0.016], [0, 0.016]
    ], 14);
    const topCollar = makeMesh('lantern_collar_top', capCollarGeo, matWoodCap);
    topCollar.position.set(0, bodyTopY + 0.006, 0);
    lanternOffset.add(topCollar);

    const botCollar = makeMesh('lantern_collar_bot', capCollarGeo, matWoodCap);
    botCollar.position.set(0, bodyBotY - 0.006, 0);
    lanternOffset.add(botCollar);
    capCollarGeo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, -0.078], [0.018, -0.072], [0.012, -0.022], [0.006, 0], [0, 0]
    ], 10);
    const tassel = makeMesh('lantern_tassel', tasselGeo, matTwine);
    tassel.position.set(0, bodyBotY - 0.018, 0);
    lanternOffset.add(tassel);
    tasselGeo.dispose();

    const matLanternDecal = makeCanvasDecal('mat_lantern_kanji', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#1B1410';
      ctx2d.font = 'bold 88px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('拉', w * 0.5, h * 0.34, w * 0.76);
      ctx2d.fillText('麺', w * 0.5, h * 0.68, w * 0.76);
    }, { width: 192, height: 256, roughness: 0.68, metalness: 0.0 });
    mountSurfaceDecal('lantern_front_kanji', lanternBody, matLanternDecal, [0.105, 0.19], {
      face: '+z',
      offsetUV: [0, bodyMidY - (bodyTopY + bodyBotY) * 0.5],
      surfaceOffset: 0.0045,
      conformToSurface: 'auto',
      parent: lanternOffset
    });
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('wall_mount', animGroup, [0, L.headerY, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('slot_1', animGroup, hookPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_noren_bounds',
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