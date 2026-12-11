// Asset: dungeon_grave_slab | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (prismatic_slide) | Pivot: bottom-center

export const meta = {
  id: 'dungeon_grave_slab',
  name: 'Dungeon Grave Slab',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'grave', 'slab', 'crypt', 'tomb', 'sarcophagus', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed stone crypt cavity for relics, scrolls, or loot pickups',
    top_stack: 'Top center of sliding grave slab for placing candles, skulls, or offerings',
    slot_1: 'Front-left plinth corner shelf for vigil lanterns or ritual offerings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_crypt',
      options: ['mossy_crypt', 'obsidian_rune', 'weathered_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    slabLength: {
      type: 'number',
      group: 'proportion',
      default: 1.90,
      min: 1.50,
      max: 2.30,
      step: 0.10
    },
    hasHeadstone: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOfferings: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Mossy Crypt Slab',
      values: { colorway: 'mossy_crypt', accentColor: '', slabLength: 1.90, hasHeadstone: true, hasOfferings: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Bare Floor Tomb',
      values: { colorway: 'weathered_sandstone', accentColor: '', slabLength: 1.50, hasHeadstone: false, hasOfferings: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Open Sarcophagus',
      values: { colorway: 'obsidian_rune', accentColor: '', slabLength: 2.30, hasHeadstone: true, hasOfferings: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Awakened Rune Grave',
      values: { colorway: 'obsidian_rune', accentColor: '#00E5FF', slabLength: 2.00, hasHeadstone: true, hasOfferings: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Unmarked Open Vault',
      values: { colorway: 'weathered_sandstone', accentColor: '#FF9E2C', slabLength: 1.80, hasHeadstone: false, hasOfferings: true, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'crypt_stone_brazier',
    'dungeon_iron_gate',
    'weathered_skull_pile',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeDiamondBlade, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_crypt', 'obsidian_rune', 'weathered_sandstone'], 'mossy_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const slabLength = clamp(options.slabLength, 1.50, 2.30, 1.90);
  const hasHeadstone = options.hasHeadstone !== undefined ? Boolean(options.hasHeadstone) : true;
  const hasOfferings = options.hasOfferings !== undefined ? Boolean(options.hasOfferings) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, slabLength, hasHeadstone, hasOfferings, openAmount, nightMode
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
    mossy_crypt: {
      stone: '#7A828E',
      trim: '#525964',
      iron: '#3A414A',
      brass: '#C49A48',
      velvet: '#4B2834',
      moss: '#4D7C43',
      wax: '#EDE2C8',
      rune: '#38E8B0',
      decalBg: '#5B626E',
      decalInk: '#C4CDD8'
    },
    obsidian_rune: {
      stone: '#424752',
      trim: '#2A2E36',
      iron: '#242930',
      brass: '#B8893D',
      velvet: '#2E1E3B',
      moss: '#3A5A54',
      wax: '#D8D4CC',
      rune: '#00E5FF',
      decalBg: '#2D313A',
      decalInk: '#8BE9FD'
    },
    weathered_sandstone: {
      stone: '#B69A74',
      trim: '#8A7050',
      iron: '#453D36',
      brass: '#D4A24C',
      velvet: '#632B2B',
      moss: '#6A7B46',
      wax: '#F5EBD6',
      rune: '#FF9E2C',
      decalBg: '#947A58',
      decalInk: '#EBD7B5'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_crypt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const plinthH = 0.095;
  const baseW = 0.96;
  const baseD = slabLength;
  const vaultH = 0.30;
  const wallThick = 0.095;
  const innerW = baseW - wallThick * 2;
  const innerD = baseD - wallThick * 2;
  const vaultRecessDepth = vaultH * 0.78;
  const vaultFloorY = plinthH + (vaultH - vaultRecessDepth) - 0.006;
  const slabBaseY = plinthH + vaultH - 0.006;
  const slabW = baseW + 0.05;
  const slabD = baseD + 0.05;
  const slabH = 0.115;
  const maxSlideZ = Math.min(0.88, baseD * 0.44);
  const headstoneW = baseW * 0.86;
  const headstoneH = 0.92;
  const headstoneD = 0.14;
  const headstoneZ = -baseD * 0.5 - 0.11;

  const L = strictLayout({
    plinthH, baseW, baseD, vaultH, wallThick, innerW, innerD,
    vaultRecessDepth, vaultFloorY, slabBaseY, slabW, slabD, slabH,
    maxSlideZ, headstoneW, headstoneH, headstoneD, headstoneZ,
    smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.38),
    hasHeadstone, hasOfferings
  });

  const matStone = makeMat('mat_slab_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_slab_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_slab_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_slab_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matVelvet = makeMat('mat_slab_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.86,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matMoss = makeMat('mat_slab_moss', 'organic_skin', {
    color: pal.moss,
    roughness: 0.90,
    metalness: 0.0
  });
  const matWax = makeMat('mat_slab_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.46,
    metalness: 0.02
  });
  const matRune = makeMat('mat_slab_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matEpitaphDecal = makeCanvasDecal('mat_slab_epitaph', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(36, 36, w - 72, h - 72);

    ctx2d.fillStyle = pal.decalInk;
    for (const [cx, cy] of [[48, 48], [w - 48, 48], [48, h - 48], [w - 48, h - 48]]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.27, 46, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.5, h * 0.38);
    ctx2d.moveTo(w * 0.5 - 32, h * 0.27);
    ctx2d.lineTo(w * 0.5 + 32, h * 0.27);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.decalInk;
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.fillText('REQUIESCAT', w * 0.5, h * 0.66, w - 110);
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.fillText('IN · PACE · XIV', w * 0.5, h * 0.77, w - 120);

    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.84);
    ctx2d.lineTo(w * 0.78, h * 0.84);
    ctx2d.stroke();
  }, {
    width: 512,
    height: 512,
    roughness: 0.78,
    metalness: 0.04,
    alphaTest: 0.25,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.05,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_crypt;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_slab_stone) matByName.mat_slab_stone.color.set(p.stone);
    if (matByName.mat_slab_trim) matByName.mat_slab_trim.color.set(p.trim);
    if (matByName.mat_slab_iron) matByName.mat_slab_iron.color.set(p.iron);
    if (matByName.mat_slab_brass) matByName.mat_slab_brass.color.set(p.brass);
    if (matByName.mat_slab_velvet) matByName.mat_slab_velvet.color.set(p.velvet);
    if (matByName.mat_slab_moss) matByName.mat_slab_moss.color.set(p.moss);
    if (matByName.mat_slab_wax) matByName.mat_slab_wax.color.set(p.wax);
    if (matByName.mat_slab_rune) {
      matByName.mat_slab_rune.color.set(rCol);
      setDayEmissive(matByName.mat_slab_rune, rCol, 0.22);
      setNightEmissive(matByName.mat_slab_rune, rCol, 1.45);
    }
    if (matByName.mat_slab_epitaph) {
      setDayEmissive(matByName.mat_slab_epitaph, rCol, 0.05);
      setNightEmissive(matByName.mat_slab_epitaph, rCol, 0.42);
    }
  });

  const baseGroup = makeGroup('grave_base_group');
  animGroup.add(baseGroup);

  const plinthD = L.hasHeadstone ? L.baseD + 0.34 : L.baseD + 0.18;
  const plinthZ = L.hasHeadstone ? -0.08 : 0;
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.22, L.plinthH, plinthD, 0.022, {
    segments: 2, smoothness: L.smooth, taper: 0.96
  }));
  const plinthMesh = markNamedPart(makeMesh('grave_plinth_lower', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthH * 0.5, plinthZ);
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const vaultGeo = makeRecessedPanel(L.baseW, L.vaultH, L.baseD, L.wallThick, L.vaultRecessDepth, 0.016, {
    upAxis: '+y'
  });
  const vaultMesh = markNamedPart(makeMesh('grave_vault_base', vaultGeo, matStone));
  vaultMesh.position.set(0, L.plinthH + L.vaultH * 0.5 - 0.006, 0);
  baseGroup.add(vaultMesh);
  vaultGeo.dispose();

  const liningH = 0.026;
  const liningGeo = makeRoundedBox(L.innerW - 0.024, liningH, L.innerD - 0.024, 0.008, { segments: 1, smoothness: 2.2 });
  const liningMesh = makeMesh('grave_vault_lining', liningGeo, matVelvet);
  liningMesh.position.set(0, L.vaultFloorY + liningH * 0.5, 0);
  baseGroup.add(liningMesh);
  liningGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, L.vaultH + 0.014, 0.115, 0.014, {
    segments: 2, smoothness: 2.5, taper: 0.95
  }));
  const clampBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132, 0.036, 0.132, 0.008, {
    segments: 1, smoothness: 2.8
  }));
  const rivetGeo = new THREE.SphereGeometry(0.011, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.baseW * 0.5 - 0.038);
      const pz = sz * (L.baseD * 0.5 - 0.038);
      const pilaster = makeMesh(`grave_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matTrim);
      pilaster.position.set(px, L.plinthH + L.vaultH * 0.5 - 0.004, pz);
      baseGroup.add(pilaster);

      const clampBand = makeMesh(`grave_corner_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampBandGeo, matIron);
      clampBand.position.set(px, L.plinthH + L.vaultH * 0.72, pz);
      baseGroup.add(clampBand);

      const rivet = makeMesh(`grave_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(px + sx * 0.064, L.plinthH + L.vaultH * 0.72, pz + sz * 0.032);
      baseGroup.add(rivet);
    }

    const sideDadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, L.vaultH * 0.56, L.baseD - 0.28, 0.008, {
      segments: 1, smoothness: 2.6
    }));
    const sideDado = makeMesh(`grave_side_dado_${sx > 0 ? 'l' : 'r'}`, sideDadoGeo, matTrim);
    sideDado.position.set(sx * (L.baseW * 0.5 + 0.006), L.plinthH + L.vaultH * 0.48, 0);
    baseGroup.add(sideDado);
    sideDadoGeo.dispose();

    for (const [rIdx, rz] of [[-L.baseD * 0.24], [L.baseD * 0.24]].map((v, i) => [i + 1, v[0]])) {
      const mountPlate = makeMesh(
        `grave_ring_plate_${sx > 0 ? 'l' : 'r'}_${rIdx}`,
        bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.072, 0.072, 0.006, 1, 2.8)),
        matIron
      );
      mountPlate.position.set(sx * (L.baseW * 0.5 + 0.016), L.plinthH + L.vaultH * 0.52, rz);
      baseGroup.add(mountPlate);

      const ringMesh = makeMesh(
        `grave_mooring_ring_${sx > 0 ? 'l' : 'r'}_${rIdx}`,
        new THREE.TorusGeometry(0.044, 0.010, 8, 14),
        matIron
      );
      ringMesh.rotation.y = Math.PI * 0.5;
      ringMesh.rotation.z = sx * 0.18;
      ringMesh.position.set(sx * (L.baseW * 0.5 + 0.030), L.plinthH + L.vaultH * 0.44, rz);
      baseGroup.add(ringMesh);
    }
  }
  pilasterGeo.dispose();
  clampBandGeo.dispose();

  const frontEscutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085, 0.055], [0.085, 0.055], [0.068, -0.055], [0, -0.088], [-0.068, -0.055]],
    0.022, 0.006, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  const frontEscutcheon = markNamedPart(makeMesh('grave_front_escutcheon', frontEscutcheonGeo, matIron));
  frontEscutcheon.position.set(0, L.plinthH + L.vaultH * 0.54, L.baseD * 0.5 + 0.008);
  baseGroup.add(frontEscutcheon);
  frontEscutcheonGeo.dispose();

  const frontSealGem = makeMesh('grave_front_seal_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026, 0))), matRune, false);
  frontSealGem.position.set(0, L.plinthH + L.vaultH * 0.54, L.baseD * 0.5 + 0.024);
  baseGroup.add(frontSealGem);

  if (L.hasHeadstone) {
    const hsGroup = makeGroup('grave_headstone_group');
    baseGroup.add(hsGroup);

    const hsBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headstoneW + 0.14, 0.12, L.headstoneD + 0.09, 0.016, {
      segments: 2, smoothness: 2.5, taper: 0.94
    }));
    const hsBase = makeMesh('grave_headstone_plinth', hsBaseGeo, matTrim);
    hsBase.position.set(0, L.plinthH + 0.052, L.headstoneZ);
    hsGroup.add(hsBase);
    hsBaseGeo.dispose();

    const hw = L.headstoneW * 0.5;
    const hh = L.headstoneH;
    const stelePts = [
      [-hw, 0],
      [hw, 0],
      [hw * 0.94, hh * 0.62],
      [hw * 0.68, hh * 0.86],
      [0, hh],
      [-hw * 0.68, hh * 0.86],
      [-hw * 0.94, hh * 0.62]
    ];
    const steleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stelePts, L.headstoneD, 0.022, {
      axis: 'z', cornerRadius: 0.028, bevelSegments: 2
    }));
    const steleMesh = markNamedPart(makeMesh('grave_headstone_stele', steleGeo, matStone));
    steleMesh.position.set(0, L.plinthH + 0.095, L.headstoneZ);
    hsGroup.add(steleMesh);
    steleGeo.dispose();

    const medRing = makeMesh('grave_headstone_medallion', new THREE.TorusGeometry(0.145, 0.022, 8, 18), matTrim);
    medRing.position.set(0, L.plinthH + 0.095 + hh * 0.58, L.headstoneZ + L.headstoneD * 0.5 + 0.008);
    hsGroup.add(medRing);

    const hsGem = makeMesh('grave_headstone_rune_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052, 0))), matRune, false);
    hsGem.scale.set(0.85, 1.35, 0.65);
    hsGem.position.set(0, L.plinthH + 0.095 + hh * 0.58, L.headstoneZ + L.headstoneD * 0.5 + 0.026);
    hsGroup.add(hsGem);

    for (const sx of [-1, 1]) {
      const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, hh * 0.54, 0.085, 0.012, {
        segments: 1, smoothness: 2.5, taper: 0.72
      }));
      const buttress = makeMesh(`grave_headstone_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matTrim);
      buttress.position.set(sx * (hw * 0.56), L.plinthH + 0.095 + hh * 0.26, L.headstoneZ - L.headstoneD * 0.5 - 0.024);
      hsGroup.add(buttress);
      buttressGeo.dispose();
    }

    const backCrossV = makeMesh('grave_headstone_back_brace_v', bakeConvexEdgeHighlight(makeRoundedBox(0.044, hh * 0.44, 0.022, 0.006, 1, 2.8)), matIron);
    backCrossV.position.set(0, L.plinthH + 0.095 + hh * 0.50, L.headstoneZ - L.headstoneD * 0.5 - 0.008);
    hsGroup.add(backCrossV);

    const backCrossH = makeMesh('grave_headstone_back_brace_h', bakeConvexEdgeHighlight(makeRoundedBox(L.headstoneW * 0.52, 0.042, 0.024, 0.006, 1, 2.8)), matIron);
    backCrossH.position.set(0, L.plinthH + 0.095 + hh * 0.56, L.headstoneZ - L.headstoneD * 0.5 - 0.014);
    hsGroup.add(backCrossH);
  }

  if (L.hasOfferings) {
    const relicY = L.vaultFloorY + liningH + 0.024;
    const swordGroup = makeGroup('grave_relic_sword');
    swordGroup.position.set(-0.04, relicY, -0.04);
    swordGroup.rotation.y = 0.08;
    baseGroup.add(swordGroup);

    const bladeLen = Math.min(0.84, L.innerD * 0.56);
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(bladeLen, 0.068, 0.056, 0.024, 0.22));
    const bladeMesh = markNamedPart(makeMesh('grave_relic_blade', bladeGeo, matIron));
    bladeMesh.rotation.x = Math.PI * 0.5;
    bladeMesh.rotation.z = Math.PI * 0.5;
    bladeMesh.position.set(0, 0, 0.04);
    swordGroup.add(bladeMesh);
    bladeGeo.dispose();

    const guardMesh = makeMesh('grave_relic_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.032, 0.042, 0.008, 1, 2.6)), matBrass);
    guardMesh.position.set(0, 0.002, 0.02);
    swordGroup.add(guardMesh);

    const gripGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.021, 0.09], [0.017, 0.18], [0, 0.18]], 10);
    const gripMesh = makeMesh('grave_relic_grip', gripGeo, matVelvet);
    gripMesh.rotation.x = -Math.PI * 0.5;
    gripMesh.position.set(0, 0.002, 0.0);
    swordGroup.add(gripMesh);
    gripGeo.dispose();

    const pommelGem = makeMesh('grave_relic_pommel_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028, 0))), matRune, false);
    pommelGem.position.set(0, 0.002, -0.205);
    swordGroup.add(pommelGem);

    const chaliceGeo = makeLatheProfile([
      [0, 0], [0.048, 0], [0.042, 0.016], [0.016, 0.036], [0.015, 0.088],
      [0.052, 0.115], [0.056, 0.165], [0.046, 0.165], [0.040, 0.120], [0, 0.112]
    ], 14);
    const chalice = makeMesh('grave_relic_chalice', chaliceGeo, matBrass);
    chalice.rotation.z = Math.PI * 0.5;
    chalice.rotation.y = -0.35;
    chalice.position.set(L.innerW * 0.24, L.vaultFloorY + liningH + 0.048, L.innerD * 0.20);
    baseGroup.add(chalice);
    chaliceGeo.dispose();

    const candleSpecs = [
      { id: 'fl_1', x: -L.baseW * 0.5 - 0.035, z: L.baseD * 0.40, h: 0.145, rCandle: 0.028 },
      { id: 'fl_2', x: -L.baseW * 0.5 - 0.052, z: L.baseD * 0.29, h: 0.098, rCandle: 0.024 },
      { id: 'rr_1', x: L.baseW * 0.5 + 0.038, z: -L.baseD * 0.36, h: 0.128, rCandle: 0.027 }
    ];
    for (const c of candleSpecs) {
      const saucerGeo = makeLatheProfile([[0, 0], [c.rCandle * 1.45, 0], [c.rCandle * 1.65, 0.014], [c.rCandle * 1.30, 0.018], [0, 0.012]], 12);
      const saucer = makeMesh(`grave_candle_saucer_${c.id}`, saucerGeo, matBrass);
      saucer.position.set(c.x, L.plinthH - 0.004, c.z);
      baseGroup.add(saucer);
      saucerGeo.dispose();

      const waxGeo = makeLatheProfile([
        [0, 0], [c.rCandle, 0], [c.rCandle * 1.04, c.h * 0.45], [c.rCandle * 0.94, c.h * 0.92],
        [c.rCandle * 0.72, c.h], [0, c.h * 0.94]
      ], 12);
      const wax = makeMesh(`grave_candle_wax_${c.id}`, waxGeo, matWax);
      wax.position.set(c.x, L.plinthH + 0.008, c.z);
      wax.rotation.z = (rand() - 0.5) * 0.06;
      baseGroup.add(wax);
      waxGeo.dispose();

      const flame = makeMesh(`grave_candle_flame_${c.id}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016, 0))), matRune, false);
      flame.scale.set(0.65, 1.55, 0.65);
      flame.position.set(c.x, L.plinthH + 0.008 + c.h + 0.022, c.z);
      baseGroup.add(flame);
    }

    const mossPositions = [
      [-L.baseW * 0.5 - 0.02, L.plinthH + 0.006, -L.baseD * 0.38, 0.095],
      [L.baseW * 0.5 + 0.015, L.plinthH + 0.006, L.baseD * 0.34, 0.088],
      [L.baseW * 0.28, L.plinthH + 0.006, L.baseD * 0.5 + 0.022, 0.078],
      [-L.baseW * 0.32, L.plinthH + 0.006, -L.baseD * 0.5 - 0.02, 0.082]
    ];
    for (const [mIdx, [mx, my, mz, rMoss]] of mossPositions.entries()) {
      const mossGeo = makeSmoothBlob(rMoss, {
        wSeg: 10, hSeg: 7, amp: 0.16, freq: 3.4, scaleX: 1.25, scaleY: 0.42, scaleZ: 1.05, seed: 19 + mIdx * 7
      });
      const mossMesh = makeMesh(`grave_moss_tuft_${mIdx + 1}`, mossGeo, matMoss);
      mossMesh.position.set(mx, my, mz);
      mossMesh.rotation.y = rand() * Math.PI * 2;
      baseGroup.add(mossMesh);
      mossGeo.dispose();
    }
  }

  const slabPivot = markNamedPart(mountPivotAtLocal('drawer_slab_pivot', animGroup, [0, L.slabBaseY, 0], {
    role: 'slab_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, L.maxSlideZ] },
    defaultOpenRatio: openAmount
  }));
  const slabOffset = makeOffsetGroup(slabPivot, 'slab_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.maxSlideZ]
  });

  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slabW, L.slabH, L.slabD, 0.024, {
    segments: 2, smoothness: L.smooth, taper: 0.94
  }));
  const slabMesh = markNamedPart(makeMesh('grave_slab_lid', slabGeo, matStone));
  slabMesh.position.set(0, L.slabH * 0.5, 0);
  slabOffset.add(slabMesh);
  slabGeo.dispose();

  const innerLipGeo = makeRoundedBox(L.innerW - 0.024, 0.024, L.innerD - 0.024, 0.008, {
    segments: 1, smoothness: 2.5
  });
  const innerLip = makeMesh('grave_slab_inner_lip', innerLipGeo, matTrim);
  innerLip.position.set(0, -0.006, 0);
  slabOffset.add(innerLip);
  innerLipGeo.dispose();

  const borderFrameGeo = makeRecessedPanel(L.slabW - 0.10, 0.026, L.slabD - 0.10, 0.058, 0.018, 0.008, {
    upAxis: '+y'
  });
  const borderFrame = markNamedPart(makeMesh('grave_slab_border_frame', borderFrameGeo, matTrim));
  borderFrame.position.set(0, L.slabH + 0.008, 0);
  slabOffset.add(borderFrame);
  borderFrameGeo.dispose();

  mountSurfaceDecal('grave_slab_epitaph_decal', slabMesh, matEpitaphDecal, [L.slabW - 0.26, L.slabD - 0.28], {
    face: '+y',
    surfaceOffset: 0.0045,
    parent: slabOffset
  });

  const crossBarV = makeMesh(
    'grave_slab_relief_v',
    bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.024, L.slabD * 0.34, 0.008, 1, 2.6)),
    matTrim
  );
  crossBarV.position.set(0, L.slabH + 0.014, -L.slabD * 0.18);
  slabOffset.add(crossBarV);

  const crossBarH = makeMesh(
    'grave_slab_relief_h',
    bakeConvexEdgeHighlight(makeRoundedBox(L.slabW * 0.42, 0.018, 0.064, 0.008, 1, 2.6)),
    matTrim
  );
  crossBarH.position.set(0, L.slabH + 0.011, -L.slabD * 0.22);
  slabOffset.add(crossBarH);

  const slabRuneCore = markNamedPart(makeMesh(
    'grave_slab_rune_core',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036, 0))),
    matRune,
    false
  ));
  slabRuneCore.scale.set(1.0, 0.55, 1.25);
  slabRuneCore.position.set(0, L.slabH + 0.030, -L.slabD * 0.22);
  slabOffset.add(slabRuneCore);

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.044, 0.11, 0.010, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = sx * (L.slabW * 0.5 - 0.042);
      const bz = sz * (L.slabD * 0.5 - 0.042);
      const bracket = makeMesh(`grave_slab_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matIron);
      bracket.position.set(bx, L.slabH - 0.014, bz);
      slabOffset.add(bracket);

      const bRivet = makeMesh(`grave_slab_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bRivet.position.set(bx - sx * 0.018, L.slabH + 0.012, bz - sz * 0.018);
      slabOffset.add(bRivet);
    }
  }
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  const pullMount = makeMesh(
    'grave_slab_pull_mount',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.064, 0.028, 0.008, 1, 2.8)),
    matIron
  );
  pullMount.position.set(0, L.slabH * 0.52, L.slabD * 0.5 + 0.006);
  slabOffset.add(pullMount);

  const pullRing = markNamedPart(makeMesh(
    'grave_slab_pull_ring',
    new THREE.TorusGeometry(0.048, 0.011, 8, 16),
    matBrass
  ));
  pullRing.rotation.x = 0.28;
  pullRing.position.set(0, L.slabH * 0.42, L.slabD * 0.5 + 0.036);
  slabOffset.add(pullRing);

  addSocket('interior_socket', animGroup, [0, L.vaultFloorY + liningH + 0.05, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', slabOffset, [0, L.slabH + 0.028, L.slabD * 0.16], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.5 - 0.04, L.plinthH, L.baseD * 0.40], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseGroup, {
    name: 'col_grave_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(slabOffset, {
    name: 'col_grave_slab',
    type: 'box',
    parentNode: slabOffset,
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