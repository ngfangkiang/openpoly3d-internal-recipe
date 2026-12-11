// Asset: barnacle_encrusted_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'barnacle_encrusted_chest',
  name: 'Barnacle Encrusted Chest',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'chest', 'barnacle', 'sunken', 'pirate', 'treasure', 'maritime', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside chest cavity for loot drops or glowing abyssal relic pickups',
    top_stack: 'Top center of lid for stacking lanterns, sea charts, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunken_oak',
      options: ['sunken_oak', 'abyssal_copper', 'coral_wreck']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.74,
      max: 1.18,
      step: 0.02
    },
    barnacleDensity: {
      type: 'select',
      group: 'structure',
      default: 'heavy',
      options: ['light', 'heavy', 'overgrown']
    },
    hasSunkenHoard: {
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
      label: 'Sunken Oak Coffer',
      values: {
        colorway: 'sunken_oak',
        accentColor: '',
        chestWidth: 0.94,
        barnacleDensity: 'heavy',
        hasSunkenHoard: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Lightly Fouled Lockbox',
      values: {
        colorway: 'abyssal_copper',
        accentColor: '',
        chestWidth: 0.74,
        barnacleDensity: 'light',
        hasSunkenHoard: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Overgrown Reef Treasure',
      values: {
        colorway: 'coral_wreck',
        accentColor: '',
        chestWidth: 1.18,
        barnacleDensity: 'overgrown',
        hasSunkenHoard: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Abyssal Biolume Chest',
      values: {
        colorway: 'abyssal_copper',
        accentColor: '#00E5FF',
        chestWidth: 0.96,
        barnacleDensity: 'heavy',
        hasSunkenHoard: true,
        openAmount: 0.5,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Coral-Crowned Reliquary',
      values: {
        colorway: 'coral_wreck',
        accentColor: '#FF9E2C',
        chestWidth: 1.10,
        barnacleDensity: 'overgrown',
        hasSunkenHoard: false,
        openAmount: 0.3,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'sunken_anchor_lantern',
    'barnacle_iron_key',
    'coral_coin_pouch',
    'waterlogged_ship_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunken_oak', 'abyssal_copper', 'coral_wreck'], 'sunken_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.74, 1.18, 0.94);
  const barnacleDensity = pick(options.barnacleDensity, ['light', 'heavy', 'overgrown'], 'heavy');
  const hasSunkenHoard = options.hasSunkenHoard !== undefined ? Boolean(options.hasSunkenHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, chestWidth, barnacleDensity, hasSunkenHoard, openAmount, nightMode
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
    sunken_oak: {
      wood: '#5E4B3B',
      bronze: '#6F8F7D',
      iron: '#363E47',
      barnacle: '#D8D2C5',
      barnacleCore: '#4B443C',
      kelp: '#2E6B53',
      coral: '#E06D5B',
      velvet: '#223B4A',
      gold: '#EBB844',
      gem: '#00E5FF'
    },
    abyssal_copper: {
      wood: '#3D4852',
      bronze: '#4D9288',
      iron: '#2A3038',
      barnacle: '#C7D0CC',
      barnacleCore: '#333C42',
      kelp: '#1E5954',
      coral: '#C95A82',
      velvet: '#1B283C',
      gold: '#DFAF4B',
      gem: '#33F0C8'
    },
    coral_wreck: {
      wood: '#7A563C',
      bronze: '#C2954E',
      iron: '#453B34',
      barnacle: '#E6DFD0',
      barnacleCore: '#584B40',
      kelp: '#3D7D50',
      coral: '#F07556',
      velvet: '#3E2438',
      gold: '#F5C443',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunken_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = 1.0;
  const baseW = chestWidth * S;
  const baseH = 0.38 * S;
  const baseD = 0.56 * S;
  const footH = 0.042 * S;
  const lidH = 0.145 * S;
  const archH = 0.125 * S;
  const wallThick = 0.058 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const barnacleTier = barnacleDensity === 'overgrown' ? 3 : (barnacleDensity === 'heavy' ? 2 : 1);

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, lidH, archH, wallThick,
    lidHingeY, lidHingeZ, barnacleTier
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matBronze = makeMat('mat_chest_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matBarnacle = makeMat('mat_barnacle_shell', 'stone_mineral', {
    color: pal.barnacle, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matBarnacleCore = makeMat('mat_barnacle_core', 'organic_skin', {
    color: pal.barnacleCore, roughness: 0.74, metalness: 0.02
  });
  const matKelp = makeMat('mat_sea_kelp', 'cloth_accent', {
    color: pal.kelp, roughness: 0.46, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCoral = makeMat('mat_reef_coral', 'organic_skin', {
    color: pal.coral, roughness: 0.56, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone'
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02
  });
  const matGold = makeMat('mat_sunken_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_abyssal_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunken_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_bronze) matByName.mat_chest_bronze.color.set(p.bronze);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_barnacle_shell) matByName.mat_barnacle_shell.color.set(p.barnacle);
    if (matByName.mat_barnacle_core) matByName.mat_barnacle_core.color.set(p.barnacleCore);
    if (matByName.mat_sea_kelp) matByName.mat_sea_kelp.color.set(p.kelp);
    if (matByName.mat_reef_coral) matByName.mat_reef_coral.color.set(p.coral);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_sunken_gold) matByName.mat_sunken_gold.color.set(p.gold);
    if (matByName.mat_abyssal_gem) {
      matByName.mat_abyssal_gem.color.set(gHex);
      setDayEmissive(matByName.mat_abyssal_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_abyssal_gem, gHex, 1.45);
    }
  });

  // ---- Primary Base & Interior Lining ----
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.baseH * 0.74, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const liningGeo = makeRoundedBox(
    L.baseW - L.wallThick * 2.15,
    0.044 * S,
    L.baseD - L.wallThick * 2.15,
    0.012 * S, 2, smoothVal
  );
  const liningMesh = makeMesh('chest_interior_lining', liningGeo, matVelvet);
  liningMesh.position.set(0, L.footH + L.baseH * 0.28, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  // ---- Feet, Corner Posts, Plinth Rails & Side Handles ----
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, L.footH + 0.010 * S, 0.118 * S, 0.014 * S, 2, smoothVal, 0.90));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.012 * S, 0.056 * S, 0.011 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, lodSeg(8, 6), lodSeg(6, 5));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chest_foot_${sTag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), (L.footH + 0.010 * S) * 0.5, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${sTag}`, cornerPostGeo, matBronze);
      post.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(post);

      for (const [ri, ryFrac] of [[1, 0.22], [2, 0.52], [3, 0.82]]) {
        const rivet = makeMesh(`chest_rivet_${sTag}_${ri}`, rivetGeo, matBronze);
        rivet.position.set(
          sx * (L.baseW * 0.5 - 0.012 * S),
          L.footH + L.baseH * ryFrac,
          sz * (L.baseD * 0.5 + 0.014 * S)
        );
        animGroup.add(rivet);
      }
    }

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.105 * S, 0.115 * S, 0.008 * S, 1, smoothVal));
    const sidePlate = makeMesh(`chest_handle_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matBronze);
    sidePlate.position.set(sx * (L.baseW * 0.5 + 0.005 * S), L.footH + L.baseH * 0.55, 0);
    animGroup.add(sidePlate);
    plateGeo.dispose();

    const rHandle = 0.056 * S;
    const handleRing = markNamedPart(makeMesh(
      `chest_handle_${sx > 0 ? 'l' : 'r'}`,
      new THREE.TorusGeometry(rHandle, 0.012 * S, lodSeg(8, 6), lodSeg(16, 10)),
      matIron
    ));
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.rotation.z = sx * 0.12;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(handleRing);
  }
  footGeo.dispose();
  cornerPostGeo.dispose();

  // Horizontal bronze belly bands (front, back, and lower rim)
  const frontBackRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.08 * S, 0.036 * S, 0.022 * S, 0.007 * S, 1, smoothVal));
  for (const [si, sz] of [[1, 1], [2, -1]]) {
    const botRail = makeMesh(`chest_lower_rail_${si}`, frontBackRailGeo, matIron);
    botRail.position.set(0, L.footH + 0.032 * S, sz * (L.baseD * 0.5 + 0.004 * S));
    animGroup.add(botRail);
  }
  frontBackRailGeo.dispose();

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, L.baseD - 0.08 * S, 0.007 * S, 1, smoothVal));
  for (const [si, sx] of [[1, 1], [2, -1]]) {
    const sRail = makeMesh(`chest_side_rail_${si}`, sideRailGeo, matIron);
    sRail.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + 0.032 * S, 0);
    animGroup.add(sRail);
  }
  sideRailGeo.dispose();

  // Rear vertical strap hinges for back_34 richness
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.baseH * 0.72, 0.020 * S, 0.006 * S, 1, smoothVal));
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.082 * S, lodSeg(10, 8));
  for (const [hi, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const strap = makeMesh(`chest_rear_strap_${hi}`, rearStrapGeo, matIron);
    strap.position.set(hx, L.lidHingeY - L.baseH * 0.36, L.lidHingeZ - 0.006 * S);
    animGroup.add(strap);

    const barrel = markNamedPart(makeMesh(`chest_rear_hinge_${hi}`, hingeBarrelGeo, matBronze));
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(barrel);
  }
  rearStrapGeo.dispose();
  hingeBarrelGeo.dispose();

  // ---- Front Maritime Lock Plate, Glowing Sea-Gem & Anchor Crest Decal ----
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.076 * S, 0.058 * S],
      [0.076 * S, 0.058 * S],
      [0.062 * S, -0.062 * S],
      [0, -0.102 * S],
      [-0.062 * S, -0.062 * S]
    ],
    0.024 * S, 0.007 * S,
    { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matBronze));
  lockPlate.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGem = markNamedPart(makeMesh(
    'chest_lock_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))),
    matGem,
    false
  ));
  lockGem.position.set(0, L.lidHingeY - 0.046 * S, L.baseD * 0.5 + 0.025 * S);
  animGroup.add(lockGem);

  const matCrestDecal = makeCanvasDecal('mat_chest_maritime_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      bgColor: '#2B3A3F',
      primaryColor: '#C2954E',
      accentColor: '#76B5A4',
      transparentBg: false
    });
    ctx2d.strokeStyle = '#D8C9A3';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.20 });

  mountSurfaceDecal('chest_front_crest', baseMesh, matCrestDecal, [0.22 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.102 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- Interior Sunken Treasure Hoard ----
  if (hasSunkenHoard) {
    const moundGeo = makeSmoothBlob(L.baseW * 0.28, {
      wSeg: lodSeg(14, 10), hSeg: lodSeg(9, 6), amp: 0.09, freq: 3.2,
      scaleX: 1.32, scaleY: 0.40, scaleZ: 0.74, seed: 19
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, L.footH + L.baseH * 0.62, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const chaliceGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.032 * S, 0.012 * S],
      [0.012 * S, 0.026 * S],
      [0.014 * S, 0.068 * S],
      [0.046 * S, 0.088 * S],
      [0.052 * S, 0.132 * S],
      [0.042 * S, 0.132 * S],
      [0.032 * S, 0.094 * S],
      [0, 0.088 * S]
    ], lodSeg(12, 8));
    const chalice = markNamedPart(makeMesh('chest_sunken_chalice', chaliceGeo, matGold));
    chalice.position.set(-L.baseW * 0.18, L.footH + L.baseH * 0.72, 0.03 * S);
    chalice.rotation.set(0.55, 0.40, -0.68);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const rPearl = 0.038 * S;
    const pearl = markNamedPart(makeMesh(
      'chest_abyssal_pearl',
      new THREE.SphereGeometry(rPearl, lodSeg(14, 10), lodSeg(10, 8)),
      matGem,
      false
    ));
    pearl.position.set(L.baseW * 0.14, L.footH + L.baseH * 0.76, -0.02 * S);
    animGroup.add(pearl);

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const gemCoords = [
      [1, -0.04, 0.06, 0.06],
      [2, 0.05, 0.07, -0.07],
      [3, -0.11, 0.05, -0.06]
    ];
    for (const [gi, gx, gy, gz] of gemCoords) {
      const gMesh = makeMesh(`chest_hoard_gem_${gi}`, gemGeo, matGem, false);
      gMesh.position.set(gx * S, L.footH + L.baseH * 0.70 + gy * S, gz * S);
      gMesh.rotation.set(0.35 * gi, 0.72 * gi, 0.24 * gi);
      animGroup.add(gMesh);
    }
    gemGeo.dispose();
  }

  // ---- Zeroed Hinge Pivot & Hollow Vaulted Lid ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.02, L.lidH, L.baseD, L.baseD * 1.02, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068 * S, 0.072 * S, L.lidH + 0.016 * S,
    L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.015 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bi, bx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const band = makeMesh(`chest_lid_band_${bi}`, bandGeo, matBronze);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const endRimGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * S, 0.046 * S, L.lidH + 0.012 * S,
    L.baseD + 0.018 * S, L.baseD + 0.022 * S, L.archH + 0.010 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const [ei, sx] of [[1, -1], [2, 1]]) {
    const rim = makeMesh(`chest_lid_rim_${ei}`, endRimGeo, matIron);
    rim.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(rim);
  }
  endRimGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.102 * S, 0.026 * S, 0.008 * S, 2, smoothVal));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matBronze));
  hasp.position.set(0, -0.012 * S, L.baseD + 0.016 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // ---- Sculpted Volcanic-Cone Barnacle Encrustations ----
  const barnShellGeo = makeLatheProfile([
    [0, 0],
    [1.0, 0],
    [0.92, 0.36],
    [0.68, 0.84],
    [0.52, 1.0],
    [0.34, 0.72],
    [0, 0.64]
  ], lodSeg(8, 6));
  const barnCoreGeo = new THREE.SphereGeometry(0.32, lodSeg(7, 5), lodSeg(5, 4));

  const spawnBarnacle = (idx, parentNode, pos, rot, rBarn, hBarn) => {
    const shell = makeMesh(`barnacle_shell_${idx}`, barnShellGeo, matBarnacle);
    shell.position.set(pos[0], pos[1], pos[2]);
    shell.rotation.set(rot[0], rot[1], rot[2]);
    shell.scale.set(rBarn, hBarn, rBarn);
    parentNode.add(shell);

    const core = makeMesh(`barnacle_core_${idx}`, barnCoreGeo, matBarnacleCore, false);
    core.position.set(pos[0], pos[1], pos[2]);
    core.rotation.set(rot[0], rot[1], rot[2]);
    const localUp = new THREE.Vector3(0, hBarn * 0.66, 0).applyEuler(shell.rotation);
    core.position.add(localUp);
    core.scale.set(rBarn * 0.95, hBarn * 0.42, rBarn * 0.95);
    parentNode.add(core);
  };

  let barnIdx = 1;
  const hw = L.baseW * 0.5;
  const hd = L.baseD * 0.5;

  // Tier 1 (always present: signature asymmetric barnacle clusters on base & lid)
  const baseBarnaclesT1 = [
    // Front-left lower corner cluster (+Z)
    [-hw * 0.76, L.footH + 0.11 * S, hd - 0.008 * S, [Math.PI * 0.48, 0, 0.14], 0.044 * S, 0.042 * S],
    [-hw * 0.63, L.footH + 0.07 * S, hd - 0.008 * S, [Math.PI * 0.50, 0, -0.10], 0.032 * S, 0.030 * S],
    [-hw * 0.84, L.footH + 0.18 * S, hd - 0.010 * S, [Math.PI * 0.45, 0, 0.22], 0.026 * S, 0.025 * S],
    // Right flank cluster (+X)
    [hw - 0.008 * S, L.footH + 0.14 * S, hd * 0.46, [0, 0, -Math.PI * 0.48], 0.042 * S, 0.038 * S],
    [hw - 0.008 * S, L.footH + 0.08 * S, hd * 0.28, [0.12, 0, -Math.PI * 0.50], 0.030 * S, 0.028 * S],
    // Rear-right cluster (-Z for back_34)
    [hw * 0.62, L.footH + 0.16 * S, -hd + 0.008 * S, [-Math.PI * 0.48, 0, -0.12], 0.045 * S, 0.040 * S],
    [hw * 0.48, L.footH + 0.10 * S, -hd + 0.008 * S, [-Math.PI * 0.50, 0, 0.14], 0.031 * S, 0.029 * S]
  ];
  const lidBarnaclesT1 = [
    // Lid top-right crown
    [hw * 0.52, L.lidH + L.archH * 0.86, hd * 0.86, [0.18, 0, -0.15], 0.048 * S, 0.046 * S],
    [hw * 0.66, L.lidH + L.archH * 0.72, hd * 0.72, [0.24, 0, -0.22], 0.034 * S, 0.033 * S],
    [hw * 0.40, L.lidH + L.archH * 0.92, hd * 0.98, [0.12, 0, -0.08], 0.028 * S, 0.028 * S],
    // Lid rear-left slope
    [-hw * 0.56, L.lidH + L.archH * 0.64, hd * 0.36, [-0.52, 0, 0.12], 0.042 * S, 0.038 * S],
    [-hw * 0.44, L.lidH + L.archH * 0.78, hd * 0.50, [-0.36, 0, 0.08], 0.030 * S, 0.028 * S]
  ];

  // Tier 2 (heavy density additions)
  const baseBarnaclesT2 = [
    [hw * 0.70, L.footH + 0.25 * S, hd - 0.008 * S, [Math.PI * 0.48, 0, -0.12], 0.038 * S, 0.036 * S],
    [hw * 0.58, L.footH + 0.29 * S, hd - 0.008 * S, [Math.PI * 0.46, 0, 0.08], 0.026 * S, 0.026 * S],
    [-hw + 0.008 * S, L.footH + 0.24 * S, -hd * 0.38, [0.14, 0, Math.PI * 0.48], 0.040 * S, 0.038 * S],
    [-hw + 0.008 * S, L.footH + 0.16 * S, -hd * 0.52, [-0.10, 0, Math.PI * 0.50], 0.029 * S, 0.027 * S],
    [-hw * 0.32, L.footH + 0.22 * S, -hd + 0.008 * S, [-Math.PI * 0.48, 0, 0.10], 0.038 * S, 0.035 * S],
    [-hw * 0.18, L.footH + 0.15 * S, -hd + 0.008 * S, [-Math.PI * 0.50, 0, -0.08], 0.028 * S, 0.026 * S]
  ];
  const lidBarnaclesT2 = [
    [-hw * 0.68, L.lidH + L.archH * 0.56, hd * 1.48, [0.58, 0, 0.16], 0.040 * S, 0.038 * S],
    [-hw * 0.54, L.lidH + L.archH * 0.70, hd * 1.36, [0.44, 0, 0.10], 0.031 * S, 0.029 * S],
    [hw * 0.14, L.lidH + L.archH * 0.94, hd * 0.88, [0.08, 0, -0.05], 0.036 * S, 0.034 * S],
    [hw * 0.24, L.lidH + L.archH * 0.88, hd * 0.68, [-0.16, 0, -0.08], 0.026 * S, 0.026 * S],
    [hw * 0.72, L.lidH + L.archH * 0.46, hd * 1.56, [0.68, 0, -0.18], 0.033 * S, 0.031 * S],
    [-hw * 0.16, L.lidH + L.archH * 0.76, hd * 0.46, [-0.42, 0, 0.06], 0.032 * S, 0.030 * S]
  ];

  // Tier 3 (overgrown additions)
  const baseBarnaclesT3 = [
    [-hw * 0.42, L.footH + 0.08 * S, hd - 0.008 * S, [Math.PI * 0.50, 0, 0.06], 0.034 * S, 0.032 * S],
    [hw * 0.44, L.footH + 0.09 * S, hd - 0.008 * S, [Math.PI * 0.50, 0, -0.08], 0.033 * S, 0.031 * S],
    [hw - 0.008 * S, L.footH + 0.28 * S, -hd * 0.34, [-0.12, 0, -Math.PI * 0.48], 0.038 * S, 0.036 * S],
    [-hw + 0.008 * S, L.footH + 0.10 * S, hd * 0.44, [0.10, 0, Math.PI * 0.50], 0.035 * S, 0.032 * S],
    [hw * 0.12, L.footH + 0.26 * S, -hd + 0.008 * S, [-Math.PI * 0.48, 0, -0.06], 0.035 * S, 0.033 * S],
    [-hw * 0.68, L.footH + 0.28 * S, -hd + 0.008 * S, [-Math.PI * 0.48, 0, 0.14], 0.032 * S, 0.030 * S]
  ];
  const lidBarnaclesT3 = [
    [-hw * 0.26, L.lidH + L.archH * 0.94, hd * 1.04, [0.10, 0, 0.06], 0.042 * S, 0.040 * S],
    [-hw * 0.36, L.lidH + L.archH * 0.88, hd * 1.18, [0.24, 0, 0.08], 0.030 * S, 0.028 * S],
    [hw * 0.78, L.lidH + L.archH * 0.54, hd * 0.42, [-0.56, 0, -0.18], 0.036 * S, 0.034 * S],
    [hw * 0.02, L.lidH + L.archH * 0.96, hd * 0.96, [0.04, 0, 0.02], 0.029 * S, 0.029 * S],
    [-hw * 0.74, L.lidH + L.archH * 0.44, hd * 0.86, [0.06, 0, 0.28], 0.034 * S, 0.032 * S],
    [hw * 0.48, L.lidH + L.archH * 0.56, hd * 1.54, [0.62, 0, -0.10], 0.032 * S, 0.030 * S]
  ];

  const activeBaseBarnacles = [
    ...baseBarnaclesT1,
    ...(L.barnacleTier >= 2 ? baseBarnaclesT2 : []),
    ...(L.barnacleTier >= 3 ? baseBarnaclesT3 : [])
  ];
  const activeLidBarnacles = [
    ...lidBarnaclesT1,
    ...(L.barnacleTier >= 2 ? lidBarnaclesT2 : []),
    ...(L.barnacleTier >= 3 ? lidBarnaclesT3 : [])
  ];

  for (const [bx, by, bz, brot, rB, hB] of activeBaseBarnacles) {
    const jitter = (rand() - 0.5) * 0.08;
    spawnBarnacle(barnIdx++, animGroup, [bx, by, bz], [brot[0] + jitter, brot[1], brot[2] + jitter], rB, hB);
  }
  for (const [bx, by, bz, brot, rB, hB] of activeLidBarnacles) {
    const jitter = (rand() - 0.5) * 0.08;
    spawnBarnacle(barnIdx++, lidOffset, [bx, by, bz], [brot[0] + jitter, brot[1], brot[2] + jitter], rB, hB);
  }
  barnShellGeo.dispose();
  barnCoreGeo.dispose();
  rivetGeo.dispose();

  // ---- Draping Wet Sea-Kelp Ribbons ----
  const kelpFrond1Geo = makeTaperedTube(
    [
      [-hw * 0.34, L.lidH + L.archH * 0.86, hd * 0.88],
      [-hw * 0.42, L.lidH + L.archH * 0.76, hd * 1.24],
      [-hw * 0.48, L.lidH + 0.05 * S, hd * 1.72],
      [-hw * 0.45, L.lidH - 0.06 * S, hd * 1.98]
    ],
    [0.018 * S, 0.034 * S, 0.028 * S, 0.008 * S],
    lodSeg(12, 8), lodSeg(6, 4),
    { profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0] }
  );
  const kelp1 = markNamedPart(makeMesh('chest_kelp_front_drape', kelpFrond1Geo, matKelp));
  lidOffset.add(kelp1);
  kelpFrond1Geo.dispose();

  if (L.barnacleTier >= 2) {
    const kelpFrond2Geo = makeTaperedTube(
      [
        [hw * 0.38, L.lidH + L.archH * 0.82, hd * 0.72],
        [hw * 0.44, L.lidH + L.archH * 0.62, hd * 0.30],
        [hw * 0.48, L.lidH + 0.04 * S, 0.01 * S],
        [hw * 0.44, L.lidH - 0.08 * S, -0.02 * S]
      ],
      [0.016 * S, 0.032 * S, 0.026 * S, 0.008 * S],
      lodSeg(12, 8), lodSeg(6, 4),
      { profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0] }
    );
    const kelp2 = makeMesh('chest_kelp_rear_drape', kelpFrond2Geo, matKelp);
    lidOffset.add(kelp2);
    kelpFrond2Geo.dispose();

    const kelpBaseGeo = makeTaperedTube(
      [
        [hw * 0.76, L.footH + 0.22 * S, hd - 0.006 * S],
        [hw * 0.82, L.footH + 0.14 * S, hd + 0.020 * S],
        [hw * 0.78, L.footH + 0.04 * S, hd + 0.026 * S]
      ],
      [0.016 * S, 0.026 * S, 0.008 * S],
      lodSeg(10, 6), lodSeg(5, 4),
      { profile: 'ribbon', aspect: 0.30, normalHint: [0, 0, 1] }
    );
    const kelpBase = makeMesh('chest_kelp_corner', kelpBaseGeo, matKelp);
    animGroup.add(kelpBase);
    kelpBaseGeo.dispose();
  }

  // ---- Stylized 5-Arm Reef Starfish (heavy & overgrown) ----
  if (L.barnacleTier >= 2) {
    const starPts = [];
    const rOuter = 0.092 * S;
    const rInner = 0.038 * S;
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
      const rCur = i % 2 === 0 ? rOuter : rInner;
      starPts.push([Math.cos(ang) * rCur, Math.sin(ang) * rCur]);
    }
    const starGeo = makeBeveledExtrude(starPts, 0.022 * S, 0.008 * S, {
      axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
    });
    const starfish = markNamedPart(makeMesh('chest_reef_starfish', starGeo, matCoral));
    starfish.position.set(hw * 0.56, L.lidH + L.archH * 0.72, hd * 1.32);
    starfish.rotation.set(0.46, 0.32, -0.22);
    lidOffset.add(starfish);
    starGeo.dispose();
  }

  // ---- Branching Reef Coral Cluster (overgrown silhouette upgrade) ----
  if (L.barnacleTier >= 3) {
    const coralBranches = [
      [
        [-hw * 0.64, L.lidH + L.archH * 0.70, hd * 0.68],
        [-hw * 0.70, L.lidH + L.archH + 0.06 * S, hd * 0.62],
        [-hw * 0.78, L.lidH + L.archH + 0.14 * S, hd * 0.54]
      ],
      [
        [-hw * 0.64, L.lidH + L.archH * 0.72, hd * 0.68],
        [-hw * 0.58, L.lidH + L.archH + 0.08 * S, hd * 0.74],
        [-hw * 0.52, L.lidH + L.archH + 0.16 * S, hd * 0.78]
      ],
      [
        [-hw * 0.66, L.lidH + L.archH * 0.74, hd * 0.66],
        [-hw * 0.68, L.lidH + L.archH + 0.05 * S, hd * 0.80],
        [-hw * 0.72, L.lidH + L.archH + 0.11 * S, hd * 0.88]
      ]
    ];
    for (const [ci, pts] of coralBranches.entries()) {
      const cGeo = makeTaperedTube(
        pts,
        [0.024 * S, 0.018 * S, 0.012 * S],
        lodSeg(8, 6), lodSeg(7, 5),
        { profile: 'round' }
      );
      const cMesh = makeMesh(`chest_coral_branch_${ci + 1}`, cGeo, matCoral);
      lidOffset.add(cMesh);
      cGeo.dispose();
    }
  }

  // ---- Standard Hardware Sockets & Analytical Collider ----
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_chest_body',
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