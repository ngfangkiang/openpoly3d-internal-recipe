// Asset: field_scarecrow_post | Pack: farm | OpenPoly3D V1.0 Recipe
// 2x2m grid-locked vinyl_chibi farm diorama tile with sculpted scarecrow post, tilted straw hat, lantern & harvest accents.

export const meta = {
  id: 'field_scarecrow_post',
  name: 'Field Scarecrow Post',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'farm_prop', 'night_lantern', 'equippable_sockets', 'customizable_colorway'],
  sceneTags: ['farm', 'scarecrow', 'field', 'harvest', 'post', 'crop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front edge of the 2m farm tile facing +Z for tile snapping or farmer interaction',
    tile_center: 'Center soil anchor at the base of the scarecrow post',
    roof_mount: 'Crown of the straw hat for perched birds or farm status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'autumn_harvest',
      options: ['autumn_harvest', 'sunlit_meadow', 'midnight_pumpkin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.75,
      max: 2.55,
      step: 0.1
    },
    armSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.00,
      max: 1.56,
      step: 0.08
    },
    hasLanternAndHarvest: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Autumn Harvest Scarecrow',
      values: { colorway: 'autumn_harvest', accentColor: '', postHeight: 2.15, armSpan: 1.28, hasLanternAndHarvest: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Meadow Post',
      values: { colorway: 'sunlit_meadow', accentColor: '', postHeight: 1.75, armSpan: 1.00, hasLanternAndHarvest: false, nightMode: false }
    },
    grand_max: {
      label: 'Tall Harvest Guardian',
      values: { colorway: 'autumn_harvest', accentColor: '', postHeight: 2.55, armSpan: 1.56, hasLanternAndHarvest: true, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern Lit Night Field',
      values: { colorway: 'midnight_pumpkin', accentColor: '#FF9E2C', postHeight: 2.25, armSpan: 1.36, hasLanternAndHarvest: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Slender Bare Field Post',
      values: { colorway: 'sunlit_meadow', accentColor: '#FF9E2C', postHeight: 2.35, armSpan: 1.16, hasLanternAndHarvest: false, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_farm_fence_post',
    'harvest_pumpkin_patch',
    'farm_hay_bale_stack',
    'rustic_barn_windmill'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['autumn_harvest', 'sunlit_meadow', 'midnight_pumpkin'], 'autumn_harvest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 1.75, 2.55, 2.15);
  const armSpan = clamp(options.armSpan, 1.00, 1.56, 1.28);
  const hasLanternAndHarvest = options.hasLanternAndHarvest !== undefined ? Boolean(options.hasLanternAndHarvest) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, postHeight, armSpan, hasLanternAndHarvest, nightMode });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    autumn_harvest: {
      soil: '#6A4A33', wood: '#8B5E38', woodDark: '#5E3D22', cloth: '#C79B63',
      tunic: '#3D6B52', bandana: '#C93B4B', straw: '#E5BA58', pumpkin: '#E3742B',
      grass: '#739E42', glow: '#FF9E2C'
    },
    sunlit_meadow: {
      soil: '#78553A', wood: '#9C6B3F', woodDark: '#6B4526', cloth: '#D9B67E',
      tunic: '#2F6FD6', bandana: '#E05A3A', straw: '#F0CA67', pumpkin: '#EA8434',
      grass: '#56A846', glow: '#FFBE42'
    },
    midnight_pumpkin: {
      soil: '#4B3930', wood: '#63442C', woodDark: '#3F2B1D', cloth: '#A6835B',
      tunic: '#4A3B63', bandana: '#D95B38', straw: '#C99E49', pumpkin: '#D9621E',
      grass: '#456E3E', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.autumn_harvest;
  const glowHex = resolveHex(accentColor, pal.glow);

  const tileW = 2.0;
  const tileD = 2.0;
  const tileH = 0.14;
  const rPostBot = 0.072;
  const rPostTop = 0.054;
  const rArm = 0.042;
  const crossbarY = tileH + postHeight * 0.64;
  const waistY = crossbarY - 0.34;
  const hemY = waistY - 0.24;
  const rHead = 0.195;
  const headCenterY = crossbarY + 0.28;
  const hatBaseY = headCenterY + rHead * 0.68;
  const hatTopY = hatBaseY + 0.34;
  const armHalf = armSpan * 0.5;
  const L = strictLayout({
    tileW, tileD, tileH, postHeight, armSpan, armHalf,
    rPostBot, rPostTop, rArm, crossbarY, waistY, hemY,
    rHead, headCenterY, hatBaseY, hatTopY
  });

  const matSoil = makeMat('mat_farm_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.02, aoBottom: 0.58, weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_post_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_post_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood'
  });
  const matCloth = makeMat('mat_scarecrow_burlap', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTunic = makeMat('mat_scarecrow_tunic', 'primary_surface', {
    color: pal.tunic, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBandana = makeMat('mat_scarecrow_bandana', 'secondary_trim', {
    color: pal.bandana, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matStraw = makeMat('mat_scarecrow_straw', 'primary_surface', {
    color: pal.straw, roughness: 0.80, metalness: 0.02, microKind: 'woven_basket'
  });
  const matGrass = makeMat('mat_farm_grass', 'primary_surface', {
    color: pal.grass, roughness: 0.84, metalness: 0.02
  });
  const matPumpkin = makeMat('mat_harvest_pumpkin', 'organic_skin', {
    color: pal.pumpkin, roughness: 0.46, metalness: 0.04
  });
  const matStone = makeMat('mat_farm_stone', 'stone_mineral', {
    color: '#7A828E', roughness: 0.88, metalness: 0.02
  });
  const matCrow = makeMat('mat_crow_feather', 'primary_surface', {
    color: '#2B303A', roughness: 0.40, metalness: 0.08
  });
  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_farm_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D6F0FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_flame', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.autumn_harvest;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_farm_soil) matByName.mat_farm_soil.color.set(p.soil);
    if (matByName.mat_post_wood) matByName.mat_post_wood.color.set(p.wood);
    if (matByName.mat_post_wood_dark) matByName.mat_post_wood_dark.color.set(p.woodDark);
    if (matByName.mat_scarecrow_burlap) matByName.mat_scarecrow_burlap.color.set(p.cloth);
    if (matByName.mat_scarecrow_tunic) matByName.mat_scarecrow_tunic.color.set(p.tunic);
    if (matByName.mat_scarecrow_bandana) matByName.mat_scarecrow_bandana.color.set(p.bandana);
    if (matByName.mat_scarecrow_straw) matByName.mat_scarecrow_straw.color.set(p.straw);
    if (matByName.mat_farm_grass) matByName.mat_farm_grass.color.set(p.grass);
    if (matByName.mat_harvest_pumpkin) matByName.mat_harvest_pumpkin.color.set(p.pumpkin);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_flame, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_flame, gHex, 1.50);
    }
  });

  // 1. Exact 2.000 x 2.000 m Farm Soil Tile Plinth & Tilled Furrows
  const tileGeo = makeRoundedBox(L.tileW, L.tileH, L.tileD, 0.028, { segments: 2, smoothness: 2.45, flatAxes: ['x', 'z'] });
  const tileMesh = markNamedPart(makeMesh('farm_soil_tile', tileGeo, matSoil));
  tileMesh.position.set(0, L.tileH * 0.5, 0);
  animGroup.add(tileMesh);
  tileGeo.dispose();

  const furrowGeo = makeRoundedBox(0.24, 0.085, 1.66, 0.036, 2, 2.3);
  for (const [fi, fx] of [-0.72, -0.36, 0.36, 0.72].entries()) {
    const furrow = makeMesh(`soil_furrow_${fi + 1}`, furrowGeo, matSoil);
    furrow.position.set(fx, L.tileH + 0.015, 0);
    furrow.rotation.y = (rand() - 0.5) * 0.03;
    animGroup.add(furrow);
  }
  furrowGeo.dispose();

  const moundGeo = makeSmoothBlob(0.24, { wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.12, seed: 3 });
  const centerMound = makeMesh('post_earth_mound', moundGeo, matSoil);
  centerMound.position.set(0, L.tileH + 0.03, 0);
  animGroup.add(centerMound);
  moundGeo.dispose();

  const stoneGeo = makeSmoothBlob(0.085, { wSeg: 10, hSeg: 7, amp: 0.10, freq: 2.8, scaleX: 1.18, scaleY: 0.62, scaleZ: 0.96, seed: 19 });
  for (const [si, ang] of [0.4, 1.8, 3.3, 4.9].entries()) {
    const st = makeMesh(`base_cobble_${si + 1}`, stoneGeo, matStone);
    st.position.set(Math.cos(ang) * 0.18, L.tileH + 0.035, Math.sin(ang) * 0.18);
    st.rotation.set(0, ang, (rand() - 0.5) * 0.12);
    animGroup.add(st);
  }
  stoneGeo.dispose();

  // 2. Sculpted Timber Upright Post, Crossbar, Braces & Rope Lashing
  const postProfile = [
    [0, 0],
    [L.rPostBot * 1.12, 0],
    [L.rPostBot, 0.14],
    [L.rPostBot * 0.92, L.postHeight * 0.48],
    [L.rPostTop * 1.05, L.postHeight * 0.78],
    [L.rPostTop, L.postHeight - 0.03],
    [L.rPostTop * 0.82, L.postHeight],
    [0, L.postHeight]
  ];
  const postMesh = markNamedPart(makeMesh('scarecrow_main_post', makeLatheProfile(postProfile, 12), matWood));
  postMesh.position.set(0, L.tileH - 0.04, 0);
  animGroup.add(postMesh);

  const armProfile = [
    [0, -L.armHalf],
    [L.rArm * 0.82, -L.armHalf],
    [L.rArm * 0.90, -L.armHalf + 0.04],
    [L.rArm * 1.04, 0],
    [L.rArm * 0.90, L.armHalf - 0.04],
    [L.rArm * 0.82, L.armHalf],
    [0, L.armHalf]
  ];
  const crossbarMesh = markNamedPart(makeMesh('scarecrow_crossbar', makeLatheProfile(armProfile, 10), matWood));
  crossbarMesh.position.set(0, L.crossbarY, 0);
  crossbarMesh.rotation.z = -Math.PI * 0.5 + 0.035;
  animGroup.add(crossbarMesh);

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `crossbar_brace_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * 0.03, L.crossbarY - 0.24, 0],
      [sgn * 0.26, L.crossbarY + sgn * 0.01, 0],
      0.024,
      matWoodDark,
      { parent: animGroup, embed: 0.025 }
    );
  }

  for (const [li, rotZ] of [0.68, -0.68].entries()) {
    const lash = makeMesh(`cross_lashing_${li + 1}`, new THREE.TorusGeometry(0.088, 0.016, 8, 16), matStraw);
    lash.position.set(0, L.crossbarY, 0);
    lash.rotation.set(0.22, 0, rotZ);
    animGroup.add(lash);
  }

  // Lower post wooden field plaque + mounted 256px canvas decal
  const signPlaque = markNamedPart(makeMesh(
    'field_sign_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.18, 0.036, 0.010, 1, 2.6)),
    matWoodDark
  ));
  signPlaque.position.set(0, L.tileH + 0.44, L.rPostBot + 0.014);
  signPlaque.rotation.z = -0.04;
  animGroup.add(signPlaque);

  const matSignDecal = makeCanvasDecal('mat_field_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#6E4726';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5BA58';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARVEST', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.64, metalness: 0.04 });
  mountSurfaceDecal('field_sign_label', signPlaque, matSignDecal, [0.31, 0.135], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 3. Stuffed Tunic, Sleeves, Rope Belt, Back Patch & Bursting Straw Tufts
  const tunicProfile = [
    [0, L.hemY],
    [0.24, L.hemY],
    [0.25, L.hemY + 0.05],
    [0.165, L.waistY],
    [0.205, L.crossbarY - 0.12],
    [0.185, L.crossbarY + 0.04],
    [0.095, L.crossbarY + 0.09],
    [0, L.crossbarY + 0.09]
  ];
  const tunicMesh = markNamedPart(makeMesh('scarecrow_tunic', makeLatheProfile(tunicProfile, 16, [1.08, 1.0, 0.86]), matTunic));
  animGroup.add(tunicMesh);

  const sleeveLen = L.armHalf - 0.24;
  const sleeveProfile = [
    [0, 0],
    [0.105, 0],
    [0.096, sleeveLen * 0.55],
    [0.072, sleeveLen * 0.88],
    [0.088, sleeveLen],
    [0, sleeveLen]
  ];
  const sleeveGeo = makeLatheProfile(sleeveProfile, 12);
  for (const sgn of [-1, 1]) {
    const slv = makeMesh(`scarecrow_sleeve_${sgn > 0 ? 'l' : 'r'}`, sleeveGeo, matTunic);
    slv.position.set(sgn * 0.12, L.crossbarY + sgn * 0.004, 0);
    slv.rotation.z = sgn > 0 ? -Math.PI * 0.5 + 0.035 : Math.PI * 0.5 + 0.035;
    animGroup.add(slv);

    const cuffTie = makeMesh(`sleeve_cuff_rope_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.076, 0.015, 8, 14), matStraw);
    cuffTie.position.set(sgn * (0.12 + sleeveLen * 0.86), L.crossbarY + sgn * (0.12 + sleeveLen * 0.86) * 0.035, 0);
    cuffTie.rotation.y = Math.PI * 0.5;
    animGroup.add(cuffTie);

    // Bursting straw tufts at each sleeve cuff
    for (const [ti, dy, dz] of [[1, 0.035, 0.02], [2, -0.028, 0.03], [3, 0.012, -0.035], [4, -0.032, -0.02]]) {
      const sx0 = sgn * (0.12 + sleeveLen * 0.88);
      const sy0 = L.crossbarY + sx0 * 0.035;
      const sx1 = sx0 + sgn * 0.13;
      const tuft = makeMesh(
        `cuff_straw_${sgn > 0 ? 'l' : 'r'}_${ti}`,
        makeTaperedTube([[sx0, sy0, 0], [sx0 + sgn * 0.07, sy0 + dy * 0.6, dz * 0.6], [sx1, sy0 + dy * 1.4, dz * 1.3]], [0.016, 0.012, 0.005], 6, 6),
        matStraw
      );
      animGroup.add(tuft);
    }
  }
  sleeveGeo.dispose();

  // Waist rope belt + asymmetric dangling knot tails
  const beltMesh = markNamedPart(makeMesh('scarecrow_rope_belt', new THREE.TorusGeometry(0.172, 0.022, 8, 20), matStraw));
  beltMesh.position.set(0, L.waistY, 0);
  beltMesh.rotation.x = Math.PI * 0.5;
  beltMesh.scale.set(1.08, 0.88, 1.0);
  animGroup.add(beltMesh);

  for (const [ki, dx, len] of [[1, 0.11, 0.20], [2, 0.15, 0.16]]) {
    const tail = makeMesh(
      `belt_rope_tail_${ki}`,
      makeTaperedTube([[dx, L.waistY, 0.14], [dx + 0.025, L.waistY - len * 0.5, 0.17], [dx + 0.015, L.waistY - len, 0.15]], [0.016, 0.014, 0.009], 8, 6),
      matStraw
    );
    animGroup.add(tail);
  }

  // Front & back sewn fabric patches (360-degree visual polish)
  const frontPatch = makeMesh('tunic_front_patch', makeRoundedBox(0.11, 0.10, 0.022, 0.008, 1, 2.5), matBandana);
  frontPatch.position.set(-0.085, L.waistY + 0.15, 0.158);
  frontPatch.rotation.set(-0.06, -0.38, 0.08);
  animGroup.add(frontPatch);

  const backPatch = makeMesh('tunic_back_patch', makeRoundedBox(0.13, 0.11, 0.022, 0.008, 1, 2.5), matCloth);
  backPatch.position.set(0.06, L.waistY + 0.14, -0.158);
  backPatch.rotation.set(0.05, Math.PI + 0.28, -0.09);
  animGroup.add(backPatch);

  // Hem straw skirt tufts around tunic bottom
  for (let hi = 0; hi < 8; hi++) {
    const ang = (hi / 8) * Math.PI * 2 + 0.2;
    const rx = Math.cos(ang) * 0.21;
    const rz = Math.sin(ang) * 0.175;
    const hTuft = makeMesh(
      `hem_straw_${hi + 1}`,
      makeTaperedTube([[rx * 0.82, L.hemY + 0.04, rz * 0.82], [rx * 1.05, L.hemY - 0.05, rz * 1.05], [rx * 1.18, L.hemY - 0.13, rz * 1.18]], [0.018, 0.013, 0.006], 6, 6),
      matStraw
    );
    animGroup.add(hTuft);
  }

  // Neckerchief bandana collar + front triangle drape
  const neckCollar = makeMesh('scarecrow_neck_bandana', new THREE.TorusGeometry(0.115, 0.032, 8, 16), matBandana);
  neckCollar.position.set(0, L.crossbarY + 0.105, 0);
  neckCollar.rotation.x = Math.PI * 0.5;
  animGroup.add(neckCollar);

  const drapeGeo = makeBeveledExtrude([[-0.105, 0.02], [0.105, 0.02], [0, -0.17]], 0.024, 0.008, { axis: 'z', cornerRadius: 0.015 });
  const bandanaDrape = makeMesh('bandana_front_drape', drapeGeo, matBandana);
  bandanaDrape.position.set(0, L.crossbarY + 0.085, 0.135);
  bandanaDrape.rotation.x = -0.26;
  animGroup.add(bandanaDrape);
  drapeGeo.dispose();

  // 4. Sculpted Burlap Sack Head, Button Eyes, Stitched Grin & Jaunty Tilted Straw Hat
  const headMesh = markNamedPart(makeMesh(
    'scarecrow_sack_head',
    makeSmoothBlob(L.rHead, { wSeg: 14, hSeg: 10, amp: 0.045, freq: 2.2, scaleX: 1.0, scaleY: 1.06, scaleZ: 0.96, seed: 11 }),
    matCloth
  ));
  headMesh.position.set(0, L.headCenterY, 0);
  animGroup.add(headMesh);

  // Asymmetric chunky button eyes (left brass, right dark iron)
  const eyeL = makeMesh('scarecrow_eye_l', new THREE.CylinderGeometry(0.036, 0.036, 0.018, 12), matBrass);
  eyeL.position.set(0.072, L.headCenterY + 0.028, L.rHead * 0.88);
  eyeL.rotation.set(Math.PI * 0.5, 0, -0.22);
  const eyeR = makeMesh('scarecrow_eye_r', new THREE.CylinderGeometry(0.030, 0.030, 0.018, 12), matIron);
  eyeR.position.set(-0.072, L.headCenterY + 0.024, L.rHead * 0.88);
  eyeR.rotation.set(Math.PI * 0.5, 0, 0.22);
  animGroup.add(eyeL, eyeR);

  // Sculpted patch nose
  const noseGeo = makeLatheProfile([[0, 0], [0.028, 0], [0.016, 0.045], [0, 0.075]], 8);
  const noseMesh = makeMesh('scarecrow_nose', noseGeo, matPumpkin);
  noseMesh.position.set(0, L.headCenterY - 0.012, L.rHead * 0.86);
  noseMesh.rotation.x = Math.PI * 0.5 + 0.12;
  animGroup.add(noseMesh);
  noseGeo.dispose();

  // Stitched smile arc
  const smilePts = [
    [-0.082, L.headCenterY - 0.058, L.rHead * 0.86],
    [-0.042, L.headCenterY - 0.086, L.rHead * 0.93],
    [0, L.headCenterY - 0.094, L.rHead * 0.95],
    [0.042, L.headCenterY - 0.086, L.rHead * 0.93],
    [0.082, L.headCenterY - 0.058, L.rHead * 0.86]
  ];
  const smileMesh = makeMesh('scarecrow_stitched_smile', makeTaperedTube(smilePts, 0.009, 12, 6), matIron);
  animGroup.add(smileMesh);

  // Jaunty tilted straw hat group (macro asymmetry)
  const hatGroup = new THREE.Group();
  hatGroup.name = 'scarecrow_hat_group';
  hatGroup.position.set(0.015, L.hatBaseY, -0.01);
  hatGroup.rotation.set(0.06, -0.10, 0.14);
  animGroup.add(hatGroup);

  const brimProfile = [
    [0, 0.02],
    [0.16, 0.02],
    [0.34, -0.015],
    [0.42, 0.012],
    [0.43, 0.036],
    [0.33, 0.022],
    [0.18, 0.055],
    [0, 0.055]
  ];
  const hatBrim = markNamedPart(makeMesh('straw_hat_brim', makeLatheProfile(brimProfile, 20), matStraw));
  hatGroup.add(hatBrim);

  const crownProfile = [
    [0, 0.03],
    [0.19, 0.03],
    [0.175, 0.16],
    [0.125, 0.27],
    [0.045, 0.33],
    [0, 0.34]
  ];
  const hatCrown = markNamedPart(makeMesh('straw_hat_crown', makeLatheProfile(crownProfile, 16), matStraw));
  hatGroup.add(hatCrown);

  const hatBand = makeMesh('straw_hat_band', new THREE.TorusGeometry(0.182, 0.022, 8, 20), matBandana);
  hatBand.position.set(0, 0.068, 0);
  hatBand.rotation.x = Math.PI * 0.5;
  hatGroup.add(hatBand);

  // Asymmetric sunflower blossom tucked on left brim (+X)
  const flowerCenter = makeMesh('hat_sunflower_center', new THREE.CylinderGeometry(0.038, 0.038, 0.022, 10), matWoodDark);
  flowerCenter.position.set(0.20, 0.095, 0.08);
  flowerCenter.rotation.set(0.45, 0.3, -0.45);
  hatGroup.add(flowerCenter);
  const petalGeo = makeSmoothBlob(0.028, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.45, scaleY: 0.35, scaleZ: 0.72, seed: 5 });
  for (let pi = 0; pi < 6; pi++) {
    const pa = (pi / 6) * Math.PI * 2;
    const pet = makeMesh(`hat_sunflower_petal_${pi + 1}`, petalGeo, matBrass);
    pet.position.set(0.20 + Math.cos(pa) * 0.042, 0.098 + Math.sin(pa) * 0.022, 0.08 + Math.sin(pa) * 0.032);
    pet.rotation.set(0.45, pa, -0.35);
    hatGroup.add(pet);
  }
  petalGeo.dispose();

  // 5. Grounded Golden Wheat Stalk Clumps (within +-0.86m)
  for (const [wi, wx, wz] of [[1, 0.68, -0.58], [2, -0.68, 0.52], [3, 0.64, 0.06]]) {
    for (let bi = 0; bi < 3; bi++) {
      const a = bi * 2.1 + wi;
      const dx = Math.cos(a) * 0.09;
      const dz = Math.sin(a) * 0.09;
      const stalk = makeMesh(
        `wheat_stalk_${wi}_${bi + 1}`,
        makeTaperedTube([[wx, L.tileH - 0.01, wz], [wx + dx * 0.5, L.tileH + 0.18, wz + dz * 0.5], [wx + dx, L.tileH + 0.34, wz + dz]], [0.016, 0.013, 0.008], 6, 6),
        bi === 0 ? matStraw : matGrass
      );
      animGroup.add(stalk);
    }
  }

  // 6. Optional Structure Toggle: Hanging Brass Lantern + Perched Crow + Harvest Pumpkin & Hay Bale
  if (hasLanternAndHarvest) {
    // Hanging Brass Farm Lantern on right arm (-X)
    const lx = -(L.armHalf - 0.12);
    const lyArm = L.crossbarY + lx * 0.035;
    const lanternTopY = lyArm - 0.16;

    makeStrutBetween('lantern_hook_chain', [lx, lyArm, 0], [lx, lanternTopY + 0.02, 0], 0.011, matIron, { parent: animGroup, embed: 0.018 });

    const capProfile = [[0, 0], [0.095, 0], [0.072, 0.055], [0.026, 0.095], [0, 0.105]];
    const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', makeLatheProfile(capProfile, 12), matBrass));
    lanternCap.position.set(lx, lanternTopY - 0.09, 0);
    animGroup.add(lanternCap);

    const baseProfile = [[0, 0], [0.088, 0], [0.096, 0.025], [0.078, 0.048], [0, 0.048]];
    const lanternBase = makeMesh('lantern_brass_base', makeLatheProfile(baseProfile, 12), matBrass);
    lanternBase.position.set(lx, lanternTopY - 0.27, 0);
    animGroup.add(lanternBase);

    const flameMesh = markNamedPart(makeMesh('lantern_flame_core', makeSmoothBlob(0.034, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 9 }), matGlow, false));
    flameMesh.position.set(lx, lanternTopY - 0.175, 0);
    animGroup.add(flameMesh);

    const glassMesh = makeMesh('lantern_glass_globe', new THREE.CylinderGeometry(0.062, 0.056, 0.135, 12), matGlass, false);
    glassMesh.position.set(lx, lanternTopY - 0.16, 0);
    animGroup.add(glassMesh);

    for (let gi = 0; gi < 4; gi++) {
      const ga = (gi / 4) * Math.PI * 2 + Math.PI * 0.25;
      const gx = lx + Math.cos(ga) * 0.076;
      const gz = Math.sin(ga) * 0.076;
      makeStrutBetween(`lantern_guard_${gi + 1}`, [gx, lanternTopY - 0.23, gz], [gx, lanternTopY - 0.085, gz], 0.008, matIron, { parent: animGroup, embed: 0.012 });
    }

    // Perched Stylized Farm Crow on left arm (+X)
    const cx = L.armHalf - 0.14;
    const cyArm = L.crossbarY + cx * 0.035;
    const crowBody = markNamedPart(makeMesh('perched_crow_body', makeSmoothBlob(0.082, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.86, scaleY: 0.92, scaleZ: 1.32, seed: 13 }), matCrow));
    crowBody.position.set(cx, cyArm + 0.095, 0.01);
    crowBody.rotation.set(-0.22, -0.35, 0);
    animGroup.add(crowBody);

    const crowHead = makeMesh('perched_crow_head', makeSmoothBlob(0.052, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.95, scaleY: 0.98, scaleZ: 1.05, seed: 14 }), matCrow);
    crowHead.position.set(cx - 0.025, cyArm + 0.175, 0.085);
    animGroup.add(crowHead);

    const crowBeak = makeMesh('perched_crow_beak', makeLatheProfile([[0, 0], [0.020, 0], [0.008, 0.045], [0, 0.068]], 8), matBrass);
    crowBeak.position.set(cx - 0.042, cyArm + 0.172, 0.128);
    crowBeak.rotation.set(Math.PI * 0.5 + 0.18, 0, 0.35);
    animGroup.add(crowBeak);

    const crowTailGeo = makeBeveledExtrude([[-0.035, 0], [0.035, 0], [0.055, -0.11], [-0.055, -0.11]], 0.016, 0.004, { axis: 'z', cornerRadius: 0.006 });
    const crowTail = makeMesh('perched_crow_tail', crowTailGeo, matCrow);
    crowTail.position.set(cx + 0.025, cyArm + 0.065, -0.075);
    crowTail.rotation.set(0.95, -0.35, 0);
    animGroup.add(crowTail);
    crowTailGeo.dispose();

    for (const sgn of [-1, 1]) {
      makeStrutBetween(`crow_leg_${sgn > 0 ? 'l' : 'r'}`, [cx + sgn * 0.024, cyArm + 0.045, 0.015], [cx + sgn * 0.026, cyArm + 0.012, 0.018], 0.008, matIron, { parent: animGroup, embed: 0.014 });
    }

    // Plump Harvest Pumpkin on front-left soil plot (strictly inside +-0.86m)
    const px = 0.48;
    const pz = 0.42;
    const py = L.tileH + 0.135;
    const lobeGeo = makeSmoothBlob(0.145, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.72, scaleY: 0.88, scaleZ: 1.05, seed: 21 });
    for (let pbi = 0; pbi < 4; pbi++) {
      const lobe = makeMesh(`harvest_pumpkin_lobe_${pbi + 1}`, lobeGeo, matPumpkin);
      lobe.position.set(px, py, pz);
      lobe.rotation.y = (pbi / 4) * Math.PI;
      if (pbi === 0) markNamedPart(lobe);
      animGroup.add(lobe);
    }
    lobeGeo.dispose();

    const pStem = makeMesh(
      'harvest_pumpkin_stem',
      makeTaperedTube([[px, py + 0.11, pz], [px + 0.015, py + 0.18, pz - 0.01], [px + 0.05, py + 0.21, pz - 0.025]], [0.024, 0.018, 0.012], 8, 6),
      matGrass
    );
    animGroup.add(pStem);

    // Bound Mini Hay Bale on back-right soil plot (adds back-3/4 depth)
    const hx = -0.46;
    const hz = -0.38;
    const hy = L.tileH + 0.145;
    const hayBale = markNamedPart(makeMesh('farm_hay_bale', makeRoundedBox(0.50, 0.29, 0.34, 0.042, 2, 2.35), matStraw));
    hayBale.position.set(hx, hy, hz);
    hayBale.rotation.y = 0.24;
    animGroup.add(hayBale);

    const twineGeo = makeRoundedBox(0.026, 0.308, 0.358, 0.008, 1, 2.5);
    for (const [ti, offset] of [-0.14, 0.14].entries()) {
      const tw = makeMesh(`hay_bale_twine_${ti + 1}`, twineGeo, matWoodDark);
      tw.position.set(hx + Math.cos(0.24) * offset, hy, hz - Math.sin(0.24) * offset);
      tw.rotation.y = 0.24;
      animGroup.add(tw);
    }
    twineGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.tileH, 0.92], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('tile_center', animGroup, [0, L.tileH, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.hatTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_farm_tile_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.tileH * 0.5, 0],
    halfExtents: [L.tileW * 0.5, L.tileH * 0.5, L.tileD * 0.5],
    layer: 'terrain'
  });
  addCollider({
    name: 'col_scarecrow_post',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.tileH + L.postHeight * 0.5, 0],
    radius: 0.32,
    height: L.postHeight,
    axis: 'y',
    layer: 'prop'
  });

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