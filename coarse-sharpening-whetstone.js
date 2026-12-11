// Asset: coarse_sharpening_whetstone | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'coarse_sharpening_whetstone',
  name: 'Coarse Sharpening Whetstone',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crafting_station', 'weapon_maintenance', 'customizable_colorway'],
  sceneTags: ['crafting', 'whetstone', 'sharpening', 'blacksmith', 'workshop', 'stone', 'tool'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top abrasive honing face of the coarse whetstone for blade sharpening or tool placement',
    slot_1: 'Side workshop tray slot beside the cradle for a dressing stone, oil vial, or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'silicon_carbide',
      options: ['silicon_carbide', 'crimson_corundum', 'sandstone_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stoneLength: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.02
    },
    hasWaterBasinAndNagura: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAngleGuide: {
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
      label: '220-Grit Bench Whetstone',
      values: {
        colorway: 'silicon_carbide',
        accentColor: '',
        stoneLength: 0.48,
        hasWaterBasinAndNagura: true,
        hasAngleGuide: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Field Pocket Stone',
      values: {
        colorway: 'sandstone_forge',
        accentColor: '',
        stoneLength: 0.36,
        hasWaterBasinAndNagura: false,
        hasAngleGuide: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Master Blacksmith Station',
      values: {
        colorway: 'crimson_corundum',
        accentColor: '',
        stoneLength: 0.62,
        hasWaterBasinAndNagura: true,
        hasAngleGuide: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Forge-Lit Rune Whetstone',
      values: {
        colorway: 'silicon_carbide',
        accentColor: '#FF9E2C',
        stoneLength: 0.50,
        hasWaterBasinAndNagura: true,
        hasAngleGuide: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Bare Honing Block & Guide',
      values: {
        colorway: 'crimson_corundum',
        accentColor: '#00E5FF',
        stoneLength: 0.54,
        hasWaterBasinAndNagura: false,
        hasAngleGuide: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'blacksmith_forging_hammer',
    'quench_oil_trough',
    'leather_strop_block',
    'wrought_iron_tongs'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['silicon_carbide', 'crimson_corundum', 'sandstone_forge'], 'silicon_carbide');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoneLength = clamp(options.stoneLength, 0.36, 0.62, 0.48);
  const hasWaterBasinAndNagura = options.hasWaterBasinAndNagura !== undefined ? Boolean(options.hasWaterBasinAndNagura) : true;
  const hasAngleGuide = options.hasAngleGuide !== undefined ? Boolean(options.hasAngleGuide) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    stoneLength,
    hasWaterBasinAndNagura,
    hasAngleGuide,
    nightMode,
    scale: scaleVal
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
    silicon_carbide: {
      stone: '#6B7480',
      backing: '#454C56',
      nagura: '#D6CCB8',
      wood: '#8E5E36',
      iron: '#3A414A',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      ceramic: '#566C7A',
      water: '#4EA8C8',
      ember: '#FF9E2C',
      gritLabel: '220 GRIT'
    },
    crimson_corundum: {
      stone: '#A84E44',
      backing: '#543A38',
      nagura: '#E2D2BA',
      wood: '#6E4726',
      iron: '#343A42',
      brass: '#DFAD52',
      steel: '#C0CCD8',
      ceramic: '#495866',
      water: '#5BB6D4',
      ember: '#FF3B6B',
      gritLabel: '180 GRIT'
    },
    sandstone_forge: {
      stone: '#C4A87C',
      backing: '#7C674B',
      nagura: '#EFE4CE',
      wood: '#7A4F2B',
      iron: '#40454C',
      brass: '#C99742',
      steel: '#B2BEC9',
      ceramic: '#6E5A4B',
      water: '#4F9BB5',
      ember: '#00E5FF',
      gritLabel: '320 GRIT'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.silicon_carbide;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const stoneLen = stoneLength * S;
  const stoneW = 0.18 * S;
  const backingH = 0.024 * S;
  const coarseH = 0.068 * S;
  const footH = 0.024 * S;
  const cradleW = stoneLen + 0.096 * S;
  const cradleD = stoneW + 0.088 * S;
  const cradleH = 0.078 * S;
  const cradleBorder = 0.032 * S;
  const cradleRecess = 0.034 * S;
  const recessFloorY = footH + cradleH - cradleRecess;
  const rubberH = 0.012 * S;
  const rubberTopY = recessFloorY + rubberH;
  const backingTopY = rubberTopY + backingH - 0.002 * S;
  const stoneTopY = backingTopY + coarseH - 0.003 * S;
  const tieRodY = footH + 0.018 * S;
  const badgeY = footH + 0.054 * S;
  const rBasin = 0.076 * S;
  const basinH = 0.064 * S;
  const basinX = cradleW * 0.5 + 0.032 * S + rBasin + 0.024 * S;
  const basinZ = -0.026 * S;
  const naguraW = 0.084 * S;
  const naguraH = 0.044 * S;
  const naguraD = 0.044 * S;
  const honingX = -cradleW * 0.5 - 0.074 * S;

  const L = strictLayout({
    S,
    stoneLen,
    stoneW,
    backingH,
    coarseH,
    footH,
    cradleW,
    cradleD,
    cradleH,
    cradleBorder,
    cradleRecess,
    recessFloorY,
    rubberH,
    rubberTopY,
    backingTopY,
    stoneTopY,
    tieRodY,
    badgeY,
    rBasin,
    basinH,
    basinX,
    basinZ,
    naguraW,
    naguraH,
    naguraD,
    honingX,
    smoothness: clamp(roleProfile.smoothness, 2.15, 2.65, 2.35),
    hasWaterBasinAndNagura,
    hasAngleGuide
  });

  const matStoneCoarse = makeMat('mat_whetstone_coarse', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneBacking = makeMat('mat_whetstone_backing', 'stone_mineral', {
    color: pal.backing,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });
  const matNagura = makeMat('mat_whetstone_nagura', 'stone_mineral', {
    color: pal.nagura,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matWood = makeMat('mat_whetstone_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_whetstone_rubber', 'secondary_trim', {
    color: '#2B3038',
    roughness: 0.82,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber'
  });
  const matIron = makeMat('mat_whetstone_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_whetstone_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_whetstone_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCeramic = makeMat('mat_whetstone_ceramic', 'primary_surface', {
    color: pal.ceramic,
    roughness: 0.42,
    metalness: 0.05
  });
  const matWater = makeMat('mat_whetstone_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.14
  });
  const matEmber = makeMat('mat_whetstone_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matGritDecal = makeCanvasDecal('mat_whetstone_grit_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.gritLabel, w * 0.5, h * 0.40, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('COARSE STONE', w * 0.5, h * 0.74, w - 32);
  }, {
    width: 256,
    height: 128,
    roughness: 0.34,
    metalness: 0.22
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.silicon_carbide;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_whetstone_coarse) matByName.mat_whetstone_coarse.color.set(p.stone);
    if (matByName.mat_whetstone_backing) matByName.mat_whetstone_backing.color.set(p.backing);
    if (matByName.mat_whetstone_nagura) matByName.mat_whetstone_nagura.color.set(p.nagura);
    if (matByName.mat_whetstone_wood) matByName.mat_whetstone_wood.color.set(p.wood);
    if (matByName.mat_whetstone_iron) matByName.mat_whetstone_iron.color.set(p.iron);
    if (matByName.mat_whetstone_brass) matByName.mat_whetstone_brass.color.set(p.brass);
    if (matByName.mat_whetstone_steel) matByName.mat_whetstone_steel.color.set(p.steel);
    if (matByName.mat_whetstone_ceramic) matByName.mat_whetstone_ceramic.color.set(p.ceramic);
    if (matByName.mat_whetstone_water) matByName.mat_whetstone_water.color.set(p.water);
    if (matByName.mat_whetstone_ember) {
      matByName.mat_whetstone_ember.color.set(eHex);
      setDayEmissive(matByName.mat_whetstone_ember, eHex, 0.16);
      setNightEmissive(matByName.mat_whetstone_ember, eHex, 1.35);
    }
  });

  // 1. Primary Wooden Cradle & Non-Slip Feet
  const cradleGeo = makeRecessedPanel(
    L.cradleW, L.cradleH, L.cradleD,
    L.cradleBorder, L.cradleRecess, 0.010 * S,
    { upAxis: '+y' }
  );
  const cradleMesh = markNamedPart(makeMesh('whetstone_wood_cradle', cradleGeo, matWood));
  cradleMesh.position.set(0, L.footH + L.cradleH * 0.5, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH, 0.064 * S, 0.008 * S, 2, L.smoothness, 0.92));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cradle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.cradleW * 0.5 - 0.042 * S), L.footH * 0.5, sz * (L.cradleD * 0.5 - 0.038 * S));
      animGroup.add(foot);

      const rivet = makeMesh(`cradle_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.cradleW * 0.5 - 0.020 * S), L.footH + L.cradleH + 0.001 * S, sz * (L.cradleD * 0.5 - 0.018 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  rivetGeo.dispose();

  // 2. Non-Slip Liner, Dual-Layer Coarse Whetstone & Wet Slurry Sheen
  const rubberGeo = makeRoundedBox(L.stoneLen + 0.014 * S, L.rubberH, L.stoneW + 0.012 * S, 0.004 * S, 2, 2.4);
  const rubberMesh = markNamedPart(makeMesh('whetstone_rubber_pad', rubberGeo, matRubber));
  rubberMesh.position.set(0, L.recessFloorY + L.rubberH * 0.5, 0);
  animGroup.add(rubberMesh);
  rubberGeo.dispose();

  const backingGeo = makeRoundedBox(L.stoneLen - 0.006 * S, L.backingH, L.stoneW - 0.006 * S, 0.005 * S, 2, 2.5);
  const backingMesh = markNamedPart(makeMesh('whetstone_backing_slab', backingGeo, matStoneBacking));
  backingMesh.position.set(0, L.rubberTopY + L.backingH * 0.5 - 0.002 * S, 0);
  animGroup.add(backingMesh);
  backingGeo.dispose();

  const coarseGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.stoneLen, L.coarseH, L.stoneW, 0.011 * S, 2, L.smoothness)
  );
  const coarseMesh = markNamedPart(makeMesh('whetstone_coarse_block', coarseGeo, matStoneCoarse));
  coarseMesh.position.set(0, L.backingTopY + L.coarseH * 0.5 - 0.003 * S, 0);
  animGroup.add(coarseMesh);
  coarseGeo.dispose();

  const slurryGeo = makeSmoothBlob(0.068 * S, {
    wSeg: 14, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 1.95, scaleY: 0.11, scaleZ: 0.72, seed: 19
  });
  const slurryMesh = markNamedPart(makeMesh('whetstone_slurry_sheen', slurryGeo, matWater, false));
  slurryMesh.position.set(0.025 * S, L.stoneTopY - 0.001 * S, 0.004 * S);
  slurryMesh.rotation.y = (rand() - 0.5) * 0.08;
  animGroup.add(slurryMesh);
  slurryGeo.dispose();

  // 3. Forged End Clamp Jaws, Steel Tension Rods, Brass Wingnuts & Rear Carry Handle
  const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.018 * S, -0.028 * S],
      [0.018 * S, -0.028 * S],
      [0.018 * S, 0.028 * S],
      [0.002 * S, 0.036 * S],
      [-0.018 * S, 0.024 * S]
    ],
    L.stoneW * 0.74, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const jaw = markNamedPart(makeMesh(`clamp_jaw_${sx > 0 ? 'l' : 'r'}`, jawGeo, matIron));
    jaw.position.set(sx * (L.stoneLen * 0.5 + 0.010 * S), L.footH + L.cradleH + 0.014 * S, 0);
    if (sx < 0) jaw.rotation.y = Math.PI;
    animGroup.add(jaw);
  }
  jawGeo.dispose();

  const rRod = 0.0065 * S;
  const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  for (const sz of [-1, 1]) {
    const zRod = sz * (L.cradleD * 0.5 + 0.013 * S);
    makeStrutBetween(
      `tension_rod_${sz > 0 ? 'f' : 'b'}`,
      [-L.cradleW * 0.5 - 0.018 * S, L.tieRodY, zRod],
      [L.cradleW * 0.5 + 0.018 * S, L.tieRodY, zRod],
      rRod, matSteel, { embed: 0.004 * S, radialSeg: 10, parent: animGroup }
    );
    for (const sx of [-1, 1]) {
      const nut = makeMesh(`wingnut_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, wingGeo, matBrass);
      nut.position.set(sx * (L.cradleW * 0.5 + 0.015 * S), L.tieRodY, zRod);
      nut.rotation.x = sx * sz * 0.25;
      animGroup.add(nut);
    }
  }
  wingGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.026 * S, 0.020 * S, 0.004 * S, 1, 2.6));
  const rearBarY = L.footH + L.cradleH * 0.68;
  const rearBarZ = -L.cradleD * 0.5 - 0.018 * S;
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`rear_handle_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matIron);
    lug.position.set(sx * 0.072 * S, rearBarY, -L.cradleD * 0.5 - 0.006 * S);
    animGroup.add(lug);
  }
  makeStrutBetween(
    'rear_carry_bar',
    [-0.076 * S, rearBarY, rearBarZ],
    [0.076 * S, rearBarY, rearBarZ],
    0.0075 * S, matBrass, { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
  );
  lugGeo.dispose();

  // 4. Front Grit Nameplate, Decal & Localized Forge-Ember Indicator
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.156 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const badgeMesh = markNamedPart(makeMesh('grit_badge_plate', badgeGeo, matBrass));
  badgeMesh.position.set(0, L.badgeY, L.cradleD * 0.5 + 0.006 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  mountSurfaceDecal('grit_badge_decal', badgeMesh, matGritDecal, [0.136 * S, 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const gemMesh = markNamedPart(makeMesh('grit_status_ember', gemGeo, matEmber, false));
  gemMesh.position.set(0.098 * S, L.badgeY, L.cradleD * 0.5 + 0.010 * S);
  gemMesh.rotation.set(0.35, 0.65, 0.2);
  animGroup.add(gemMesh);
  gemGeo.dispose();

  // 5. Optional Side Water Dipping Basin, Ladle & Nagura Dressing Stone
  if (L.hasWaterBasinAndNagura) {
    const basinGroup = makeGroup('water_basin_assembly');
    animGroup.add(basinGroup);

    const bowlGeo = makeLatheProfile([
      [0, 0],
      [L.rBasin * 0.68, 0],
      [L.rBasin * 0.94, L.basinH * 0.34],
      [L.rBasin, L.basinH * 0.82],
      [L.rBasin * 0.98, L.basinH],
      [L.rBasin * 0.84, L.basinH],
      [L.rBasin * 0.78, L.basinH * 0.32],
      [L.rBasin * 0.52, L.basinH * 0.16],
      [0, L.basinH * 0.16]
    ], 24, null, 38);
    const bowlMesh = markNamedPart(makeMesh('water_basin_bowl', bowlGeo, matCeramic));
    bowlMesh.position.set(L.basinX, 0, L.basinZ);
    basinGroup.add(bowlMesh);
    bowlGeo.dispose();

    const waterGeo = makeLatheProfile([
      [0, L.basinH * 0.68],
      [L.rBasin * 0.82, L.basinH * 0.68],
      [L.rBasin * 0.82, L.basinH * 0.76],
      [0, L.basinH * 0.76]
    ], 20);
    const waterMesh = markNamedPart(makeMesh('water_basin_liquid', waterGeo, matWater, false));
    waterMesh.position.set(L.basinX, 0, L.basinZ);
    basinGroup.add(waterMesh);
    waterGeo.dispose();

    const collarGeo = new THREE.TorusGeometry(L.rBasin * 0.96, 0.0055 * S, 8, 22);
    const collarMesh = makeMesh('water_basin_brass_band', collarGeo, matBrass);
    collarMesh.rotation.x = Math.PI / 2;
    collarMesh.position.set(L.basinX, L.basinH * 0.56, L.basinZ);
    basinGroup.add(collarMesh);
    collarGeo.dispose();

    makeStrutBetween(
      'water_dipper_handle',
      [L.basinX - L.rBasin * 0.45, L.basinH * 0.74, L.basinZ - 0.010 * S],
      [L.basinX + L.rBasin * 1.08, L.basinH * 1.18, L.basinZ - 0.045 * S],
      [0.0065 * S, 0.005 * S], matWood, { embed: 0.006 * S, radialSeg: 8, parent: basinGroup }
    );
    const cupGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0.003 * S],
      [0.022 * S, 0.018 * S],
      [0.017 * S, 0.018 * S],
      [0.014 * S, 0.006 * S],
      [0, 0.005 * S]
    ], 14);
    const cupMesh = makeMesh('water_dipper_cup', cupGeo, matWood);
    cupMesh.position.set(L.basinX - L.rBasin * 0.48, L.basinH * 0.64, L.basinZ - 0.008 * S);
    basinGroup.add(cupMesh);
    cupGeo.dispose();

    const naguraGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.naguraW, L.naguraH, L.naguraD, 0.007 * S, 2, 2.3));
    const naguraMesh = markNamedPart(makeMesh('nagura_dressing_stone', naguraGeo, matNagura));
    naguraMesh.position.set(L.basinX - 0.008 * S, L.naguraH * 0.5, L.basinZ + L.rBasin + 0.044 * S);
    naguraMesh.rotation.y = 0.22 + (rand() - 0.5) * 0.06;
    basinGroup.add(naguraMesh);
    naguraGeo.dispose();

    const naguraBandGeo = makeRoundedBox(0.018 * S, L.naguraH + 0.004 * S, L.naguraD + 0.004 * S, 0.003 * S, 1, 2.6);
    const naguraBand = makeMesh('nagura_grip_band', naguraBandGeo, matRubber);
    naguraBand.position.copy(naguraMesh.position);
    naguraBand.rotation.copy(naguraMesh.rotation);
    basinGroup.add(naguraBand);
    naguraBandGeo.dispose();
  }

  // 6. Optional Honing Angle Guide & Side Deburring Steel
  if (L.hasAngleGuide) {
    const guideGroup = makeGroup('angle_guide_assembly');
    animGroup.add(guideGroup);

    const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-0.042 * S, 0],
        [0.042 * S, 0],
        [0.042 * S, 0.012 * S],
        [-0.030 * S, 0.036 * S],
        [-0.042 * S, 0.030 * S]
      ],
      0.062 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const wedgeMesh = markNamedPart(makeMesh('honing_angle_guide', wedgeGeo, matIron));
    wedgeMesh.position.set(-L.stoneLen * 0.28, L.stoneTopY - 0.002 * S, 0);
    guideGroup.add(wedgeMesh);
    wedgeGeo.dispose();

    const rRoller = 0.009 * S;
    const rollerGeo = makeLatheProfile([
      [0, -0.028 * S],
      [rRoller, -0.028 * S],
      [rRoller, 0.028 * S],
      [0, 0.028 * S]
    ], 14);
    const rollerMesh = makeMesh('angle_guide_roller', rollerGeo, matBrass);
    rollerMesh.rotation.x = Math.PI / 2;
    rollerMesh.position.set(-L.stoneLen * 0.28 - 0.032 * S, L.stoneTopY + 0.022 * S, 0);
    guideGroup.add(rollerMesh);
    rollerGeo.dispose();

    const restGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.022 * S, 0.004 * S, 1, 2.5);
    for (const [idx, rz] of [[1, -0.072 * S], [2, 0.062 * S]]) {
      const rest = makeMesh(`honing_steel_rest_${idx}`, restGeo, matWood);
      rest.position.set(L.honingX, 0.012 * S, rz);
      guideGroup.add(rest);
    }
    restGeo.dispose();

    const rHandle = 0.016 * S;
    const handleGeo = makeLatheProfile([
      [0, 0],
      [rHandle * 0.72, 0.006 * S],
      [rHandle, 0.038 * S],
      [rHandle * 0.88, 0.088 * S],
      [rHandle * 0.70, 0.098 * S],
      [0, 0.098 * S]
    ], 14);
    const handleMesh = markNamedPart(makeMesh('honing_steel_handle', handleGeo, matWood));
    handleMesh.rotation.x = Math.PI / 2;
    handleMesh.position.set(L.honingX, 0.026 * S, 0.036 * S);
    guideGroup.add(handleMesh);
    handleGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [rHandle * 0.78, 0],
      [rHandle * 0.74, 0.018 * S],
      [0, 0.018 * S]
    ], 14);
    const ferruleMesh = makeMesh('honing_steel_ferrule', ferruleGeo, matBrass);
    ferruleMesh.rotation.x = Math.PI / 2;
    ferruleMesh.position.set(L.honingX, 0.026 * S, 0.020 * S);
    guideGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    makeStrutBetween(
      'honing_steel_rod',
      [L.honingX, 0.026 * S, 0.022 * S],
      [L.honingX, 0.026 * S, -0.145 * S],
      [0.006 * S, 0.0045 * S], matSteel, { embed: 0.006 * S, radialSeg: 10, parent: guideGroup }
    );
  }

  addSocket('top_stack', animGroup, [0, L.stoneTopY, 0], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.basinX, L.footH, L.cradleD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_whetstone_station',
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