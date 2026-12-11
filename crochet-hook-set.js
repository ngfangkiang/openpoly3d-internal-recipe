// Asset: crochet_hook_set | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Hinged artisan crochet hook organizer with graduated ergonomic hooks, yarn skein, snips, tape reel & stitch markers.

export const meta = {
  id: 'crochet_hook_set',
  name: 'Crochet Hook Set',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'crafting_toolset', 'customizable_colorway'],
  sceneTags: ['crafting', 'crochet', 'sewing', 'artisan', 'cozy', 'prop', 'toolbox'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside organizer tray cavity for extra yarn skeins, notions, or crafting pickups',
    top_stack: 'Top center of the hinged lid for stacking pattern books, pincushions, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_walnut',
      options: ['artisan_walnut', 'pastel_macaron', 'indigo_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hookCount: {
      type: 'number',
      group: 'structure',
      default: 7,
      min: 5,
      max: 9,
      step: 2
    },
    hasAccessories: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Artisan Walnut Studio Set',
      values: { colorway: 'artisan_walnut', accentColor: '', hookCount: 7, hasAccessories: true, openAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Travel Kit',
      values: { colorway: 'pastel_macaron', accentColor: '', hookCount: 5, hasAccessories: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Master 9-Hook Studio Box',
      values: { colorway: 'indigo_studio', accentColor: '', hookCount: 9, hasAccessories: true, openAmount: 0.9, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Craft Lamp Mode',
      values: { colorway: 'indigo_studio', accentColor: '#FF9E2C', hookCount: 7, hasAccessories: true, openAmount: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Pastel Hooks-Only Tray',
      values: { colorway: 'pastel_macaron', accentColor: '#00E5FF', hookCount: 9, hasAccessories: false, openAmount: 0.55, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'yarn_basket_bundle',
    'wooden_sewing_box',
    'tailor_pincushion_stand',
    'knitting_needle_roll'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_walnut', 'pastel_macaron', 'indigo_studio'], 'artisan_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rawHookCount = clampInt(options.hookCount, 5, 9, 7);
  const hookCount = rawHookCount % 2 === 0 ? rawHookCount + 1 : rawHookCount;
  const hasAccessories = options.hasAccessories !== undefined ? Boolean(options.hasAccessories) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hookCount, hasAccessories, openAmount, nightMode, scale: scaleVal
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
    artisan_walnut: {
      wood: '#8C5B36',
      woodDark: '#633D22',
      lining: '#E9DFCE',
      brass: '#D4A24C',
      steel: '#C4CED8',
      yarn: '#D96B52',
      gem: '#FF9E2C',
      grips: ['#C94B5A', '#E08A3C', '#D8B24C', '#569E68', '#4A89B8', '#7B68AE', '#B85C8A', '#3E8E8E', '#8F6A4A']
    },
    pastel_macaron: {
      wood: '#E8D2BE',
      woodDark: '#C49E7E',
      lining: '#FFF6EB',
      brass: '#E2B86B',
      steel: '#D0D8E2',
      yarn: '#F08CA8',
      gem: '#00E5FF',
      grips: ['#F28B94', '#F7B27A', '#F3D77E', '#8CD3A4', '#86C5E8', '#B19CE3', '#F09DC8', '#7AD1CC', '#D4A88C']
    },
    indigo_studio: {
      wood: '#3A465C',
      woodDark: '#263042',
      lining: '#DCE3EC',
      brass: '#D8AB56',
      steel: '#BCC7D4',
      yarn: '#3B9E8C',
      gem: '#FF9E2C',
      grips: ['#D65666', '#E59445', '#D6B84E', '#48A376', '#3B82C4', '#8368C4', '#C45B95', '#34999E', '#A87C56']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_walnut;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = 0.66 * S;
  const baseH = 0.115 * S;
  const baseD = 0.42 * S;
  const footH = 0.018 * S;
  const wallT = 0.024 * S;
  const cavityDepth = baseH * 0.76;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const lidH = 0.048 * S;
  const archH = 0.036 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = lidHingeY - cavityDepth;
  const liningThick = 0.008 * S;
  const liningTopY = cavityFloorY + liningThick;
  const dividerX = 0.105 * S;
  const dividerThick = 0.014 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, cavityDepth, innerW, innerD,
    lidH, archH, lidHingeY, lidHingeZ, cavityFloorY, liningThick, liningTopY,
    dividerX, dividerThick, hookCount, hasAccessories, smoothness
  });

  const matWood = makeMat('mat_case_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_case_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02
  });
  const matLining = makeMat('mat_case_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_case_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_hook_aluminum', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matYarn = makeMat('mat_yarn_skein', 'cloth_accent', {
    color: pal.yarn, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matGem = makeMat('mat_clasp_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.12,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matTaskLed = makeMat('mat_task_led', 'emissive_core', {
    color: '#FFF4DC', roughness: 0.18, metalness: 0.05,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.06,
    dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.06,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const gripMats = [];
  for (let i = 0; i < 9; i++) {
    gripMats.push(makeMat(`mat_hook_grip_${i + 1}`, 'primary_surface', {
      color: pal.grips[i % pal.grips.length],
      roughness: 0.44,
      metalness: 0.04,
      microTexture: true,
      microKind: 'rubber'
    }));
  }

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_walnut;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_case_wood) matByName.mat_case_wood.color.set(p.wood);
    if (matByName.mat_case_wood_dark) matByName.mat_case_wood_dark.color.set(p.woodDark);
    if (matByName.mat_case_lining) matByName.mat_case_lining.color.set(p.lining);
    if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.brass);
    if (matByName.mat_hook_aluminum) matByName.mat_hook_aluminum.color.set(p.steel);
    if (matByName.mat_yarn_skein) matByName.mat_yarn_skein.color.set(p.yarn);
    for (let i = 0; i < 9; i++) {
      const m = matByName[`mat_hook_grip_${i + 1}`];
      if (m) m.color.set(p.grips[i % p.grips.length]);
    }
    if (matByName.mat_clasp_gem) {
      matByName.mat_clasp_gem.color.set(gHex);
      setDayEmissive(matByName.mat_clasp_gem, gHex, 0.12);
      setNightEmissive(matByName.mat_clasp_gem, gHex, 1.25);
    }
    if (matByName.mat_task_led) {
      setDayEmissive(matByName.mat_task_led, '#FFF4DC', 0.06);
      setNightEmissive(matByName.mat_task_led, gHex, 1.45);
    }
  });

  // ---- Primary Case Base & Recessed Velvet Tray ----
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.011 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('organizer_case_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const liningGeo = makeRoundedBox(L.innerW - 0.008 * S, L.liningThick, L.innerD - 0.008 * S, 0.003 * S, 1, 2.4);
  const liningMesh = markNamedPart(makeMesh('tray_felt_lining', liningGeo, matLining));
  liningMesh.position.set(0, L.cavityFloorY + L.liningThick * 0.5, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH, 0.056 * S, 0.008 * S, 1, 2.5));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.baseH + 0.008 * S, 0.032 * S, 0.007 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWoodDark);
      foot.position.set(sx * (L.baseW * 0.5 - 0.038 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.038 * S));
      animGroup.add(foot);

      const corner = makeMesh(`case_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.008 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`case_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.78, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Rear brass barrel hinges & maker plaque (back_34 detail)
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.032 * S, 0.012 * S, 0.003 * S, 1, 2.5));
  const hingeBarrelGeo = makeLatheProfile([[0, -0.032 * S], [0.0085 * S, -0.032 * S], [0.0085 * S, 0.032 * S], [0, 0.032 * S]], 10);
  for (const [idx, hx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const leaf = makeMesh(`rear_hinge_leaf_${idx + 1}`, hingeLeafGeo, matBrass);
    leaf.position.set(hx, L.lidHingeY - 0.018 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(leaf);

    const barrel = makeMesh(`rear_hinge_barrel_${idx + 1}`, hingeBarrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(barrel);
  }
  hingeLeafGeo.dispose();
  hingeBarrelGeo.dispose();

  const matBackPlateDecal = makeCanvasDecal('mat_rear_maker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6E6C2';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER HOOKS · EST. 24', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('case_rear_maker_plate', baseMesh, matBackPlateDecal, [0.18 * S, 0.044 * S], {
    face: '-z',
    offsetUV: [0, -0.005 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front clasp escutcheon & glowing yarn-ball gem affordance
  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.022 * S], [0.042 * S, 0.022 * S], [0.036 * S, -0.028 * S], [0, -0.042 * S], [-0.036 * S, -0.028 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('case_clasp_plate', claspPlateGeo, matBrass));
  claspPlate.position.set(0, L.lidHingeY - 0.030 * S, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspGem = makeMesh('case_clasp_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0))), matGem, false);
  claspGem.position.set(0, L.lidHingeY - 0.032 * S, L.baseD * 0.5 + 0.016 * S);
  animGroup.add(claspGem);

  const matFrontBadgeDecal = makeCanvasDecal('mat_front_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A311E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B86B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF4DC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CROCHET SET', w * 0.5, h * 0.5, w - 34);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('case_front_badge', baseMesh, matFrontBadgeDecal, [0.16 * S, 0.038 * S], {
    face: '+z',
    offsetUV: [-0.155 * S, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- Interior Divider & Graduated Ergonomic Crochet Hooks ----
  const hookBayMinX = -L.innerW * 0.5 + 0.022 * S;
  const hookBayMaxX = L.hasAccessories ? (L.dividerX - L.dividerThick * 0.5 - 0.018 * S) : (L.innerW * 0.5 - 0.022 * S);
  const hookBayCenterX = (hookBayMinX + hookBayMaxX) * 0.5;
  const hookBayW = hookBayMaxX - hookBayMinX;

  if (L.hasAccessories) {
    const divGeo = makeRoundedBox(L.dividerThick, L.cavityDepth * 0.72, L.innerD - 0.014 * S, 0.003 * S, 1, 2.4);
    const divMesh = markNamedPart(makeMesh('tray_compartment_divider', divGeo, matWoodDark));
    divMesh.position.set(L.dividerX, L.liningTopY + L.cavityDepth * 0.34, 0);
    animGroup.add(divMesh);
    divGeo.dispose();
  }

  // Sculpted front and rear wooden cradle rails holding the crochet hooks
  const railH = 0.018 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(hookBayW + 0.012 * S, railH, 0.020 * S, 0.004 * S, 1, 2.4));
  const frontRail = markNamedPart(makeMesh('hook_cradle_front', railGeo, matWoodDark));
  frontRail.position.set(hookBayCenterX, L.liningTopY + railH * 0.5 - 0.002 * S, 0.088 * S);
  animGroup.add(frontRail);

  const rearRail = markNamedPart(makeMesh('hook_cradle_rear', railGeo, matWoodDark));
  rearRail.position.set(hookBayCenterX, L.liningTopY + railH * 0.5 - 0.002 * S, -0.078 * S);
  animGroup.add(rearRail);
  railGeo.dispose();

  const hookStepX = L.hookCount > 1 ? (hookBayW - 0.028 * S) / (L.hookCount - 1) : 0;
  const hookStartX = hookBayCenterX - hookStepX * (L.hookCount - 1) * 0.5;
  const hookCenterY = L.liningTopY + railH + 0.008 * S;

  for (let i = 0; i < L.hookCount; i++) {
    const frac = L.hookCount > 1 ? i / (L.hookCount - 1) : 0.5;
    const hx = hookStartX + i * hookStepX;
    const rHandle = (0.0078 + frac * 0.0044) * S;
    const rShaft = (0.0024 + frac * 0.0032) * S;
    const handleLen = 0.168 * S;
    const shaftLen = 0.118 * S;
    const gripMat = gripMats[i % gripMats.length];

    // Ergonomic soft-grip handle (watertight lathe oriented along +Z, butt at +Z, ferrule at center)
    const handleGeo = makeLatheProfile([
      [0, -handleLen * 0.5],
      [rHandle * 0.56, -handleLen * 0.5],
      [rHandle * 0.78, -handleLen * 0.42],
      [rHandle * 0.68, -handleLen * 0.24],
      [rHandle * 1.04, -handleLen * 0.04],
      [rHandle * 1.08, handleLen * 0.18],
      [rHandle * 0.94, handleLen * 0.42],
      [rHandle * 0.55, handleLen * 0.49],
      [0, handleLen * 0.5]
    ], 12);
    const handleMesh = makeMesh(`crochet_hook_handle_${i + 1}`, handleGeo, gripMat);
    handleMesh.rotation.x = Math.PI * 0.5;
    handleMesh.position.set(hx, hookCenterY, 0.068 * S);
    animGroup.add(handleMesh);
    handleGeo.dispose();

    // Brass ferrule collar bridging handle and aluminum shaft
    const ferruleGeo = makeLatheProfile([
      [0, -0.008 * S],
      [rHandle * 0.66, -0.008 * S],
      [rHandle * 0.72, 0],
      [rShaft * 1.38, 0.008 * S],
      [0, 0.008 * S]
    ], 10);
    const ferruleMesh = makeMesh(`crochet_hook_ferrule_${i + 1}`, ferruleGeo, matBrass);
    ferruleMesh.rotation.x = -Math.PI * 0.5;
    ferruleMesh.position.set(hx, hookCenterY, -0.018 * S);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    // Aluminum tapered shaft curving into authentic crochet hook throat & beak at -Z
    const zShaftStart = -0.014 * S;
    const zThroat = zShaftStart - shaftLen * 0.86;
    const zTip = zShaftStart - shaftLen;
    const beakLift = rShaft * 2.15;
    const shaftGeo = makeTaperedTube(
      [
        [hx, hookCenterY, zShaftStart],
        [hx, hookCenterY, zShaftStart - shaftLen * 0.48],
        [hx, hookCenterY, zThroat],
        [hx, hookCenterY + beakLift * 0.55, zTip - rShaft * 0.55],
        [hx, hookCenterY + beakLift, zTip + rShaft * 0.55],
        [hx, hookCenterY + beakLift * 0.58, zTip + rShaft * 1.65]
      ],
      [rShaft * 1.06, rShaft * 0.98, rShaft * 0.72, rShaft * 0.92, rShaft * 0.78, rShaft * 0.42],
      14, 8, { capEnds: true }
    );
    const shaftMesh = makeMesh(`crochet_hook_shaft_${i + 1}`, shaftGeo, matSteel);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();
  }

  // ---- Companion Crafting Accessories Bay ----
  if (L.hasAccessories) {
    const accCenterX = (L.dividerX + L.dividerThick * 0.5 + L.innerW * 0.5) * 0.5;

    // 1. Cozy Amigurumi Yarn Ball + Wrapped Strands + Paper Band
    const rYarn = 0.054 * S;
    const yarnZ = -0.094 * S;
    const yarnY = L.liningTopY + rYarn * 0.84;
    const yarnGeo = makeSmoothBlob(rYarn, {
      wSeg: 14, hSeg: 10, amp: 0.045, freq: 3.6, scaleX: 1.04, scaleY: 0.88, scaleZ: 1.02, seed: 19
    });
    const yarnMesh = markNamedPart(makeMesh('mini_yarn_ball', yarnGeo, matYarn));
    yarnMesh.position.set(accCenterX, yarnY, yarnZ);
    animGroup.add(yarnMesh);
    yarnGeo.dispose();

    const yarnWrapGeo = wrapRibbonOnSurface(
      (y) => {
        const u = Math.max(-0.92, Math.min(0.92, y / (rYarn * 0.88)));
        return rYarn * Math.sqrt(Math.max(0.08, 1 - u * u)) + 0.002 * S;
      },
      -rYarn * 0.62, rYarn * 0.62,
      { turns: 2.5, samples: 36, thickness: 0.0045 * S, width: 0.006 * S, profile: 'round' }
    );
    const yarnWrap = makeMesh('mini_yarn_strands', yarnWrapGeo, matYarn);
    yarnWrap.position.set(accCenterX, yarnY, yarnZ);
    yarnWrap.rotation.set(0.55, 0.4, 0.35);
    animGroup.add(yarnWrap);
    yarnWrapGeo.dispose();

    const yarnBandGeo = makeLatheProfile([
      [rYarn * 1.04, -0.015 * S],
      [rYarn * 1.05, 0],
      [rYarn * 1.04, 0.015 * S]
    ], 16);
    const yarnBand = makeMesh('mini_yarn_band', yarnBandGeo, matLining);
    yarnBand.position.set(accCenterX, yarnY, yarnZ);
    yarnBand.rotation.set(0.22, 0.3, -0.35);
    animGroup.add(yarnBand);
    yarnBandGeo.dispose();

    // 2. Brass Embroidery Snip Scissors (mid-right bay, zero overlap)
    const snipY = L.liningTopY + 0.007 * S;
    const snipZ = 0.012 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.048 * S, 0.005 * S], [0.014 * S, 0.008 * S], [0.022 * S, 0], [0.014 * S, -0.006 * S], [-0.048 * S, -0.002 * S]],
      0.004 * S, 0.0012 * S, { axis: 'y', cornerRadius: 0.0015 * S, bevelSegments: 1 }
    ));
    const loopGeo = new THREE.TorusGeometry(0.013 * S, 0.0032 * S, 8, 14);
    for (const [bIdx, sgn] of [-1, 1].entries()) {
      const blade = makeMesh(`snip_blade_${bIdx + 1}`, bladeGeo, matSteel);
      blade.position.set(accCenterX - 0.012 * S, snipY + bIdx * 0.0045 * S, snipZ + sgn * 0.003 * S);
      blade.rotation.y = sgn * 0.14;
      animGroup.add(blade);

      const loop = makeMesh(`snip_handle_loop_${bIdx + 1}`, loopGeo, matBrass);
      loop.rotation.x = Math.PI * 0.5;
      loop.position.set(accCenterX + 0.036 * S, snipY + 0.002 * S, snipZ + sgn * 0.014 * S);
      animGroup.add(loop);
    }
    bladeGeo.dispose();
    loopGeo.dispose();

    const snipPivotRivet = makeMesh('snip_pivot_rivet', new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.011 * S, 8), matBrass);
    snipPivotRivet.position.set(accCenterX + 0.004 * S, snipY + 0.003 * S, snipZ);
    animGroup.add(snipPivotRivet);

    // 3. Round Measuring Tape Reel with Circular Dial Decal (front-left of accessory bay)
    const rTape = 0.034 * S;
    const tapeH = 0.024 * S;
    const tapeX = accCenterX - 0.036 * S;
    const tapeZ = 0.102 * S;
    const tapeGeo = makeLatheProfile([
      [0, -tapeH * 0.5],
      [rTape * 0.90, -tapeH * 0.5],
      [rTape, -tapeH * 0.34],
      [rTape, tapeH * 0.34],
      [rTape * 0.90, tapeH * 0.5],
      [0, tapeH * 0.5]
    ], 18);
    const tapeMesh = markNamedPart(makeMesh('measuring_tape_reel', tapeGeo, matBrass));
    tapeMesh.position.set(tapeX, L.liningTopY + tapeH * 0.5 - 0.001 * S, tapeZ);
    animGroup.add(tapeMesh);
    tapeGeo.dispose();

    const matTapeDialDecal = makeCanvasDecal('mat_tape_dial_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF7E8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#633D22';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx2d.stroke();
      for (let t = 0; t < 12; t++) {
        const a = (t / 12) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.32, h * 0.5 + Math.sin(a) * h * 0.32);
        ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.42, h * 0.5 + Math.sin(a) * h * 0.42);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#633D22';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('150cm', w * 0.5, h * 0.5, w * 0.56);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.32, metalness: 0.08 });
    mountSurfaceDecal('tape_reel_dial', tapeMesh, matTapeDialDecal, [rTape * 1.62, rTape * 1.62], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    // 4. Mini Stitch Marker Dish + 3 Color-Coded Locking Stitch Markers (front-right of accessory bay)
    const rDish = 0.028 * S;
    const dishH = 0.016 * S;
    const dishX = accCenterX + 0.040 * S;
    const dishZ = 0.104 * S;
    const dishGeo = makeLatheProfile([
      [0, 0],
      [rDish * 0.85, 0],
      [rDish, dishH],
      [rDish * 0.86, dishH],
      [rDish * 0.74, dishH * 0.32],
      [0, dishH * 0.32]
    ], 16);
    const dishMesh = markNamedPart(makeMesh('stitch_marker_dish', dishGeo, matWoodDark));
    dishMesh.position.set(dishX, L.liningTopY - 0.001 * S, dishZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const markerGeo = new THREE.TorusGeometry(0.0085 * S, 0.0024 * S, 8, 12);
    for (const [mIdx, mx, mz] of [[0, -0.008, -0.005], [1, 0.009, -0.003], [2, 0.0, 0.008]]) {
      const marker = makeMesh(`stitch_marker_${mIdx + 1}`, markerGeo, gripMats[(mIdx * 2 + 1) % gripMats.length]);
      marker.position.set(dishX + mx * S, L.liningTopY + dishH * 0.52 + mIdx * 0.002 * S, dishZ + mz * S);
      marker.rotation.set(Math.PI * 0.45 + (rand() - 0.5) * 0.25, rand() * 0.8, (rand() - 0.5) * 0.25);
      animGroup.add(marker);
    }
    markerGeo.dispose();
  }

  // ---- Articulated Hinged Hollow Lid (`lid_pivot` Zeroed Rest Pose) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.01, L.lidH, L.baseD, L.baseD * 1.01, L.archH, {
    hollow: true, wallThickness: 0.018 * S
  });
  const lidMesh = markNamedPart(makeMesh('organizer_case_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.032 * S, 0.034 * S, L.lidH + 0.008 * S, L.baseD + 0.014 * S, L.baseD + 0.016 * S, L.archH + 0.008 * S,
    { hollow: true, wallThickness: 0.014 * S }
  ));
  for (const [bIdx, bx] of [-L.baseW * 0.32, L.baseW * 0.32].entries()) {
    const band = makeMesh(`lid_brass_band_${bIdx + 1}`, bandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.046 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const hasp = makeMesh('lid_clasp_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.006 * S, L.baseD + 0.009 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Top-of-lid decorative artisan gauge medallion (top_down polish)
  const matTopLidDecal = makeCanvasDecal('mat_lid_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#53351F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B86B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CROCHET STUDIO', w * 0.5, h * 0.38, w - 48);
    ctx2d.fillStyle = '#E2B86B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('2.0mm · 3.5mm · 5.0mm · 6.5mm', w * 0.5, h * 0.68, w - 48);
  }, { width: 512, height: 160, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('lid_top_plaque', lidMesh, matTopLidDecal, [0.26 * S, 0.082 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // Compact craft task-LED bar tucked along inner front lid lip (night_or_state affordance)
  const ledHousingGeo = makeRoundedBox(L.baseW * 0.42, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const ledHousing = makeMesh('lid_task_led_housing', ledHousingGeo, matBrass);
  ledHousing.position.set(0, L.lidH * 0.35, L.baseD - 0.028 * S);
  lidOffset.add(ledHousing);
  ledHousingGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.baseW * 0.38, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const ledStrip = makeMesh('lid_task_led_strip', ledStripGeo, matTaskLed, false);
  ledStrip.position.set(0, L.lidH * 0.25, L.baseD - 0.028 * S);
  lidOffset.add(ledStrip);
  ledStripGeo.dispose();

  // ---- Sockets & Analytical Collider ----
  addSocket('interior_socket', animGroup, [0, L.liningTopY + 0.032 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_crochet_case',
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