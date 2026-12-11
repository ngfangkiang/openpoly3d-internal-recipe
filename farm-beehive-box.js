// Asset: farm_beehive_box | Pack: farm | OpenPoly3D V1.0 Recipe
// 2x2m Farm Apiary Tile with Stacked Langstroth Beehive Box, Hinged Gable Lid, Honeycomb Frames & Harvest Station
export const meta = {
  id: 'farm_beehive_box',
  name: 'Farm Beehive Box',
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
  affordances: ['placeable_floor', 'modular_farm_tile', 'honey_harvest_station', 'customizable_colorway'],
  sceneTags: ['farm', 'beehive', 'apiary', 'honey', 'wooden', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front apiary approach facing the hive landing board for farmer interaction',
    roof_mount: 'Top center of the beehive gable roof for small weathervanes or status VFX',
    tile_center: 'Center anchor of the 2x2m farm apiary tile',
    snap_left: 'Left (+X) tile seam midpoint for snapping adjacent 2m farm tiles',
    snap_right: 'Right (-X) tile seam midpoint for snapping adjacent 2m farm tiles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'meadow_pine',
      options: ['meadow_pine', 'buttercup_cream', 'lavender_cottage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hiveWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.54,
      max: 0.78,
      step: 0.04
    },
    superTiers: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasHarvestAccessories: {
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
      label: 'Meadow Pine Apiary',
      values: { colorway: 'meadow_pine', accentColor: '', hiveWidth: 0.66, superTiers: 3, hasHarvestAccessories: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Starter Two-Box Hive',
      values: { colorway: 'buttercup_cream', accentColor: '', hiveWidth: 0.54, superTiers: 2, hasHarvestAccessories: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Four-Tier Apiary',
      values: { colorway: 'buttercup_cream', accentColor: '', hiveWidth: 0.78, superTiers: 4, hasHarvestAccessories: true, openAmount: 0.45, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern Glow Harvest',
      values: { colorway: 'lavender_cottage', accentColor: '#FF9E2C', hiveWidth: 0.68, superTiers: 3, hasHarvestAccessories: true, openAmount: 0.35, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Bare Field Hive',
      values: { colorway: 'lavender_cottage', accentColor: '#FFD54F', hiveWidth: 0.74, superTiers: 2, hasHarvestAccessories: false, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'farm_wooden_windmill',
    'farm_apple_orchard_plot',
    'farm_timber_barn_shed',
    'farm_honey_market_stall'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['meadow_pine', 'buttercup_cream', 'lavender_cottage'], 'meadow_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hiveWidth = clamp(options.hiveWidth, 0.54, 0.78, 0.66);
  const superTiers = clampInt(options.superTiers, 2, 4, 3);
  const hasHarvestAccessories = options.hasHarvestAccessories !== undefined ? Boolean(options.hasHarvestAccessories) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, hiveWidth, superTiers, hasHarvestAccessories, openAmount, nightMode
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    meadow_pine:      { paint: '#F2E5C6', timber: '#9C6B3F', darkWood: '#6E4726', roof: '#4D7C58', cloth: '#C93B4B', flower: '#FFD54F', glow: '#FF9E2C' },
    buttercup_cream:  { paint: '#F6D776', timber: '#A57242', darkWood: '#6A4423', roof: '#4A6E8A', cloth: '#D95D39', flower: '#FF8A80', glow: '#FFB833' },
    lavender_cottage: { paint: '#DCD4EA', timber: '#8D6545', darkWood: '#5D3F2A', roof: '#6A5B82', cloth: '#3B8C5A', flower: '#B388FF', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.meadow_pine;
  const glowHex = resolveHex(accentColor, pal.glow);
  const honeyHex = '#E89B24';

  const tileW = 2.0;
  const tileD = 2.0;
  const earthH = 0.10;
  const turfH = 0.045;
  const tileTopY = earthH + turfH - 0.005;
  const padH = 0.04;
  const padTopY = tileTopY + padH - 0.008;
  const hiveX = hasHarvestAccessories ? -0.18 : 0.0;
  const hiveZ = -0.06;
  const hiveW = hiveWidth;
  const hiveD = Math.min(0.64, hiveWidth * 0.86);
  const standH = 0.24;
  const bottomBoardH = 0.046;
  const broodH = 0.23;
  const superH = 0.165;
  const stackBaseY = padTopY + standH + bottomBoardH - 0.01;
  const stackTopY = stackBaseY + broodH + (superTiers - 1) * superH;
  const lidRimH = 0.068;
  const roofW = hiveW + 0.14;
  const roofD = hiveD + 0.16;
  const roofPitchH = 0.17;
  const roofSag = 0.035;
  const roofThick = 0.042;
  const lidHingeY = stackTopY;
  const lidHingeZ = hiveZ - hiveD * 0.5;

  const L = strictLayout({
    tileW, tileD, earthH, turfH, tileTopY, padH, padTopY,
    hiveX, hiveZ, hiveW, hiveD, standH, bottomBoardH,
    broodH, superH, superTiers, stackBaseY, stackTopY,
    lidRimH, roofW, roofD, roofPitchH, roofSag, roofThick,
    lidHingeY, lidHingeZ,
    smooth: roleProfile.smoothness || 2.45
  });

  const matEarth = makeMat('mat_apiary_soil', 'stone_mineral', { color: '#6E5239', roughness: 0.90, metalness: 0.02 });
  const matTurf = makeMat('mat_apiary_grass', 'primary_surface', { color: '#56A846', roughness: 0.86, metalness: 0.02 });
  const matStone = makeMat('mat_apiary_stone', 'stone_mineral', { color: '#838B96', roughness: 0.88, metalness: 0.02 });
  const matPaint = makeMat('mat_hive_paint', 'primary_surface', { color: pal.paint, roughness: 0.68, metalness: 0.03, microKind: 'wood' });
  const matTimber = makeMat('mat_hive_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
  const matDarkWood = makeMat('mat_hive_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.02 });
  const matRoof = makeMat('mat_hive_roof', 'primary_surface', { color: pal.roof, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.78, microKind: 'panel_lines' });
  const matBrass = makeMat('mat_hive_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_hive_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
  const matHoney = makeMat('mat_honey_amber', 'emissive_core', {
    color: honeyHex, roughness: 0.14, metalness: 0.08,
    emissive: honeyHex, emissiveIntensity: nightMode ? 0.42 : 0.12,
    dayEmissive: honeyHex, dayEmissiveIntensity: 0.12,
    nightEmissive: honeyHex, nightEmissiveIntensity: 0.42
  });
  const matCloth = makeMat('mat_jar_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
  const matLeather = makeMat('mat_bellows_leather', 'cloth_accent', { color: '#5A3A22', roughness: 0.72, metalness: 0.03, microKind: 'leather' });
  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matFlower = makeMat('mat_flower_petal', 'primary_surface', { color: pal.flower, roughness: 0.56, metalness: 0.02 });
  const matBeeStripe = makeMat('mat_bee_stripe', 'secondary_trim', { color: '#2B2623', roughness: 0.44, metalness: 0.04 });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.meadow_pine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hive_paint) matByName.mat_hive_paint.color.set(p.paint);
    if (matByName.mat_hive_timber) matByName.mat_hive_timber.color.set(p.timber);
    if (matByName.mat_hive_dark_wood) matByName.mat_hive_dark_wood.color.set(p.darkWood);
    if (matByName.mat_hive_roof) matByName.mat_hive_roof.color.set(p.roof);
    if (matByName.mat_jar_cloth) matByName.mat_jar_cloth.color.set(p.cloth);
    if (matByName.mat_flower_petal) matByName.mat_flower_petal.color.set(p.flower);
    if (matByName.mat_honey_amber) {
      setDayEmissive(matByName.mat_honey_amber, honeyHex, 0.12);
      setNightEmissive(matByName.mat_honey_amber, honeyHex, 0.42);
    }
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Exact 2.000 x 2.000 m Farm Tile Plinth & Flagstone Pad
  const earthGeo = makeRoundedBox(L.tileW, L.earthH, L.tileD, 0.022, { segments: 2, smoothness: 2.6, flatY: true });
  const earthMesh = markNamedPart(makeMesh('farm_tile_earth', earthGeo, matEarth));
  earthMesh.position.set(0, L.earthH * 0.5, 0);
  animGroup.add(earthMesh);
  earthGeo.dispose();

  const turfGeo = makeRoundedBox(L.tileW - 0.06, L.turfH, L.tileD - 0.06, 0.02, { segments: 2, smoothness: 2.5, flatY: true });
  const turfMesh = markNamedPart(makeMesh('farm_tile_turf', turfGeo, matTurf));
  turfMesh.position.set(0, L.earthH + L.turfH * 0.5 - 0.005, 0);
  animGroup.add(turfMesh);
  turfGeo.dispose();

  const padW = L.hiveW + 0.24;
  const padD = L.hiveD + 0.26;
  const stonePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(padW, L.padH, padD, 0.014, 2, 2.5, 0.96));
  const stonePad = markNamedPart(makeMesh('apiary_stone_pad', stonePadGeo, matStone));
  stonePad.position.set(L.hiveX, L.tileTopY + L.padH * 0.5 - 0.008, L.hiveZ + 0.03);
  animGroup.add(stonePad);
  stonePadGeo.dispose();

  const stepStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.032, 0.20, 0.012, 2, 2.4));
  const stepStone = makeMesh('apiary_step_stone', stepStoneGeo, matStone);
  stepStone.position.set(L.hiveX + 0.04, L.tileTopY + 0.01, L.hiveZ + padD * 0.5 + 0.16);
  stepStone.rotation.y = 0.06;
  animGroup.add(stepStone);
  stepStoneGeo.dispose();

  // 2. Wooden Hive Stand & Sloped Landing Porch
  const hiveNodes = [];
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.standH + 0.015, 0.068, 0.012, 2, 2.5, 0.88));
  const legOffX = L.hiveW * 0.5 - 0.065;
  const legOffZ = L.hiveD * 0.5 - 0.065;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = makeMesh(`hive_stand_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, legGeo, matDarkWood);
      leg.position.set(L.hiveX + sx * legOffX, L.padTopY + L.standH * 0.5 - 0.006, L.hiveZ + sz * legOffZ);
      animGroup.add(leg);
      hiveNodes.push(leg);
    }
  }
  legGeo.dispose();

  const railXGeo = makeRoundedBox(L.hiveW - 0.08, 0.048, 0.038, 0.008, 1, 2.6);
  const railZGeo = makeRoundedBox(0.038, 0.048, L.hiveD - 0.08, 0.008, 1, 2.6);
  for (const sz of [-1, 1]) {
    const rx = makeMesh(`hive_stand_rail_x_${sz > 0 ? 'f' : 'b'}`, railXGeo, matTimber);
    rx.position.set(L.hiveX, L.padTopY + L.standH * 0.44, L.hiveZ + sz * legOffZ);
    animGroup.add(rx);
  }
  for (const sx of [-1, 1]) {
    const rz = makeMesh(`hive_stand_rail_z_${sx > 0 ? 'l' : 'r'}`, railZGeo, matTimber);
    rz.position.set(L.hiveX + sx * legOffX, L.padTopY + L.standH * 0.58, L.hiveZ);
    animGroup.add(rz);
  }
  railXGeo.dispose();
  railZGeo.dispose();

  const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hiveW + 0.044, L.bottomBoardH, L.hiveD + 0.055, 0.012, 2, 2.5));
  const bottomBoard = markNamedPart(makeMesh('hive_bottom_board', boardGeo, matTimber));
  bottomBoard.position.set(L.hiveX, L.padTopY + L.standH + L.bottomBoardH * 0.5 - 0.012, L.hiveZ + 0.012);
  animGroup.add(bottomBoard);
  hiveNodes.push(bottomBoard);
  boardGeo.dispose();

  const landingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hiveW - 0.04, 0.032, 0.14, 0.009, 2, 2.4));
  const landingBoard = markNamedPart(makeMesh('hive_landing_board', landingGeo, matTimber));
  landingBoard.position.set(L.hiveX, L.padTopY + L.standH + 0.006, L.hiveZ + L.hiveD * 0.5 + 0.072);
  landingBoard.rotation.x = 0.18;
  animGroup.add(landingBoard);
  hiveNodes.push(landingBoard);
  landingGeo.dispose();

  const entranceFrameGeo = makeRecessedPanel(L.hiveW * 0.62, 0.046, 0.055, 0.012, 0.038, 0.005);
  const entranceFrame = markNamedPart(makeMesh('hive_entrance_slot', entranceFrameGeo, matDarkWood));
  entranceFrame.position.set(L.hiveX, L.stackBaseY + 0.022, L.hiveZ + L.hiveD * 0.5 + 0.006);
  animGroup.add(entranceFrame);
  entranceFrameGeo.dispose();

  // 3. Stacked Langstroth Brood & Super Boxes (Top Super is Hollow with Honeycomb Frames)
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.034, 0.028, 0.007, 1, 2.6));
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.072, 0.036, 0.006, 1, 2.8));
  const rRivet = 0.009;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const cornerTrimGeo = makeRoundedBox(0.032, 0.032, 0.032, 0.006, 1, 2.8);

  let curY = L.stackBaseY;
  let broodMesh = null;
  for (let t = 0; t < L.superTiers; t++) {
    const isBrood = t === 0;
    const isTopSuper = t === L.superTiers - 1;
    const tierH = isBrood ? L.broodH : L.superH;
    const tierW = L.hiveW - (t % 2) * 0.008;
    const tierD = L.hiveD - (t % 2) * 0.008;

    let boxGeo;
    if (isTopSuper) {
      boxGeo = makeRecessedPanel(tierW, tierH, tierD, 0.042, tierH * 0.74, 0.012, { upAxis: '+y' });
    } else {
      boxGeo = makeRoundedBox(tierW, tierH, tierD, 0.014, 2, L.smooth);
    }
    const boxMesh = markNamedPart(makeMesh(isBrood ? 'hive_brood_box' : `hive_super_box_${t}`, boxGeo, matPaint));
    boxMesh.position.set(L.hiveX, curY + tierH * 0.5, L.hiveZ);
    animGroup.add(boxMesh);
    hiveNodes.push(boxMesh);
    if (isBrood) broodMesh = boxMesh;
    boxGeo.dispose();

    // Seam trim lip between tiers
    if (t > 0) {
      const seamLipGeo = makeRoundedBox(L.hiveW + 0.018, 0.016, L.hiveD + 0.018, 0.005, 1, 2.6);
      const seamLip = makeMesh(`hive_tier_lip_${t}`, seamLipGeo, matTimber);
      seamLip.position.set(L.hiveX, curY, L.hiveZ);
      animGroup.add(seamLip);
      seamLipGeo.dispose();

      // Side metal box clasps
      for (const sx of [-1, 1]) {
        const clasp = makeMesh(`hive_clasp_${t}_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
        clasp.position.set(L.hiveX + sx * (L.hiveW * 0.5 + 0.008), curY, L.hiveZ + 0.08 * (t % 2 === 0 ? 1 : -1));
        animGroup.add(clasp);
      }
    }

    // Recessed wooden handle cleats on all 4 sides (ensures back_34 & side detail)
    for (const sz of [-1, 1]) {
      const gFrontBack = makeMesh(`hive_grip_${t}_${sz > 0 ? 'f' : 'b'}`, gripGeo, matTimber);
      gFrontBack.position.set(L.hiveX, curY + tierH * 0.64, L.hiveZ + sz * (tierD * 0.5 + 0.008));
      animGroup.add(gFrontBack);
    }
    for (const sx of [-1, 1]) {
      const gSide = makeMesh(`hive_grip_${t}_${sx > 0 ? 'l' : 'r'}`, gripGeo, matTimber);
      gSide.rotation.y = Math.PI * 0.5;
      gSide.position.set(L.hiveX + sx * (tierW * 0.5 + 0.008), curY + tierH * 0.64, L.hiveZ);
      animGroup.add(gSide);
    }

    // Dovetail corner blocks + rivets on brood box
    if (isBrood) {
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const ct = makeMesh(`hive_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTrimGeo, matDarkWood);
          ct.position.set(L.hiveX + sx * (tierW * 0.5 - 0.006), curY + tierH * 0.5, L.hiveZ + sz * (tierD * 0.5 - 0.006));
          animGroup.add(ct);
          const rv = makeMesh(`hive_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
          rv.position.set(L.hiveX + sx * (tierW * 0.5 - 0.004), curY + tierH * 0.82, L.hiveZ + sz * (tierD * 0.5 + 0.006));
          animGroup.add(rv);
        }
      }
    }

    // Interior golden honeycomb frames inside the hollow top super
    if (isTopSuper) {
      const frameCount = 5;
      const innerW = tierW - 0.11;
      const innerD = tierD - 0.11;
      const frameBarGeo = makeRoundedBox(0.024, 0.020, innerD + 0.02, 0.004, 1, 2.6);
      const combGeo = makeRoundedBox(0.018, tierH * 0.58, innerD - 0.02, 0.005, 1, 2.4);
      for (let f = 0; f < frameCount; f++) {
        const fx = L.hiveX - innerW * 0.42 + (f / (frameCount - 1)) * innerW * 0.84;
        const bar = makeMesh(`honeycomb_frame_bar_${f + 1}`, frameBarGeo, matTimber);
        bar.position.set(fx, curY + tierH - 0.018, L.hiveZ);
        const comb = makeMesh(`honeycomb_wax_${f + 1}`, combGeo, matHoney, false);
        comb.position.set(fx, curY + tierH * 0.56, L.hiveZ);
        animGroup.add(bar, comb);
      }
      frameBarGeo.dispose();
      combGeo.dispose();
    }

    curY += tierH;
  }
  gripGeo.dispose();
  claspGeo.dispose();
  rivetGeo.dispose();
  cornerTrimGeo.dispose();

  // Front Apiary Crest Decal on Brood Box
  const matPlaque = makeCanvasDecal('mat_apiary_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5D3B1E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8B84B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    // Golden honeycomb hex emblem
    const cx = w * 0.24;
    const cy = h * 0.50;
    const rHex = 24;
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 6;
      const px = cx + Math.cos(a) * rHex;
      const py = cy + Math.sin(a) * rHex;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APIARY 01', w * 0.39, h * 0.52, w * 0.52);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.14 });

  if (broodMesh) {
    mountSurfaceDecal('hive_front_plaque', broodMesh, matPlaque, [0.24, 0.11], {
      face: '+z',
      offsetUV: [0, -0.022],
      surfaceOffset: 0.005,
      parent: animGroup
    });
  }

  // Cute Sculpted Vinyl Honeybees perched on landing board & front rim
  const rBee = 0.022;
  const beeBodyGeo = makeSmoothBlob(rBee, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.88, scaleY: 0.85, scaleZ: 1.35, seed: 3 });
  const beeStripeGeo = new THREE.TorusGeometry(rBee * 0.82, 0.005, 6, 12);
  const beeWingGeo = makeSmoothBlob(0.015, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.3, scaleY: 0.22, scaleZ: 0.85, seed: 5 });
  for (const [bi, bx, by, bz, ry] of [
    [1, L.hiveX - 0.12, L.padTopY + L.standH + 0.032, L.hiveZ + L.hiveD * 0.5 + 0.078, -0.35],
    [2, L.hiveX + 0.14, L.padTopY + L.standH + 0.028, L.hiveZ + L.hiveD * 0.5 + 0.095, 0.48]
  ]) {
    const beeBody = makeMesh(`apiary_bee_${bi}`, beeBodyGeo, matHoney);
    beeBody.position.set(bx, by, bz);
    beeBody.rotation.y = ry;
    const st = makeMesh(`apiary_bee_stripe_${bi}`, beeStripeGeo, matBeeStripe);
    beeBody.add(st);
    for (const sx of [-1, 1]) {
      const wg = makeMesh(`apiary_bee_wing_${bi}_${sx > 0 ? 'l' : 'r'}`, beeWingGeo, matGlass, false);
      wg.position.set(sx * 0.018, 0.014, -0.002);
      wg.rotation.z = sx * 0.35;
      beeBody.add(wg);
    }
    animGroup.add(beeBody);
  }
  beeBodyGeo.dispose();
  beeStripeGeo.dispose();
  beeWingGeo.dispose();

  // 4. Hinged Telescoping Gable Lid (`lid_pivot` at rear-top rim, zeroed rest pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.hiveX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

  const lidRimGeo = makeRecessedPanel(L.hiveW + 0.056, L.lidRimH, L.hiveD + 0.056, 0.036, L.lidRimH * 0.72, 0.010, { upAxis: '-y' });
  const lidRim = markNamedPart(makeMesh('hive_lid_rim', lidRimGeo, matTimber));
  lidRim.position.set(0, L.lidRimH * 0.5 - 0.012, L.hiveD * 0.5);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const roofBaseY = L.lidRimH - 0.016;
  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('hive_gable_roof', roofGeo, matRoof));
  roofMesh.position.set(0, roofBaseY, L.hiveD * 0.5);
  lidOffset.add(roofMesh);
  roofGeo.dispose();

  const gHalfD = L.hiveD * 0.48;
  const gablePts = [[-gHalfD, -0.01]];
  for (let k = 0; k <= 6; k++) {
    const gz = -gHalfD + (k / 6) * gHalfD * 2;
    const gy = evalFlaredRoofY(L.hiveW * 0.48, gz, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') + 0.018;
    gablePts.push([gz, gy]);
  }
  gablePts.push([gHalfD, -0.01]);
  const gableGeo = makeBeveledExtrude(gablePts, 0.045, 0.008, { axis: 'x', cornerRadius: 0.008 });
  for (const sx of [-1, 1]) {
    const gMesh = makeMesh(`hive_roof_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matPaint);
    gMesh.position.set(sx * (L.hiveW * 0.46), roofBaseY, L.hiveD * 0.5);
    lidOffset.add(gMesh);
  }
  gableGeo.dispose();

  const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.04, 0.046, 0.068, 0.012, 2, 2.5));
  const ridgeCap = makeMesh('hive_roof_ridge', ridgeCapGeo, matBrass);
  ridgeCap.position.set(0, roofBaseY + L.roofPitchH + 0.016, L.hiveD * 0.5);
  lidOffset.add(ridgeCap);
  ridgeCapGeo.dispose();

  // Rear brass strap hinges on back_34 view
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.072, 0.022, 0.005, 1, 2.8));
  for (const sx of [-1, 1]) {
    const hng = makeMesh(`hive_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
    hng.position.set(L.hiveX + sx * (L.hiveW * 0.30), L.lidHingeY - 0.012, L.lidHingeZ - 0.008);
    animGroup.add(hng);
  }
  hingeGeo.dispose();

  // Glossy golden honey drip accent on front-left rim
  const dripGeo = makeSmoothBlob(0.024, { wSeg: 8, hSeg: 8, amp: 0.14, scaleX: 0.9, scaleY: 1.55, scaleZ: 0.65, seed: 11 });
  const honeyDrip = makeMesh('hive_honey_drip', dripGeo, matHoney, false);
  honeyDrip.position.set(L.hiveX + L.hiveW * 0.32, L.stackTopY - 0.032, L.hiveZ + L.hiveD * 0.5 + 0.010);
  animGroup.add(honeyDrip);
  dripGeo.dispose();

  // Spare honeycomb frame leaning neatly against back-left of stone pad (back_34 storytelling)
  const spareFrameGeo = makeRecessedPanel(0.32, 0.17, 0.034, 0.026, 0.014, 0.005);
  const spareFrame = makeMesh('hive_spare_frame', spareFrameGeo, matTimber);
  spareFrame.position.set(L.hiveX - L.hiveW * 0.24, L.padTopY + 0.082, L.hiveZ - L.hiveD * 0.5 - 0.075);
  spareFrame.rotation.set(-0.22, 0.12, 0);
  const spareCombGeo = makeRoundedBox(0.25, 0.11, 0.016, 0.004, 1, 2.4);
  const spareComb = makeMesh('hive_spare_comb', spareCombGeo, matHoney, false);
  spareFrame.add(spareComb);
  animGroup.add(spareFrame);
  spareFrameGeo.dispose();
  spareCombGeo.dispose();

  // 5. Hero Asymmetric Harvest Accessories (Stool + Honey Jar + Bee Smoker + Lantern Post + Wildflowers)
  const accessoryNodes = [];
  if (hasHarvestAccessories) {
    const stoolX = 0.54;
    const stoolZ = 0.22;
    const stoolW = 0.38;
    const stoolD = 0.32;
    const stoolH = 0.30;
    const stoolTopY = L.tileTopY + stoolH;

    const stoolTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(stoolW, 0.044, stoolD, 0.012, 2, 2.4));
    const stoolTop = markNamedPart(makeMesh('harvest_stool_top', stoolTopGeo, matTimber));
    stoolTop.position.set(stoolX, stoolTopY - 0.022, stoolZ);
    stoolTop.rotation.y = -0.14 + (rand() - 0.5) * 0.04;
    animGroup.add(stoolTop);
    accessoryNodes.push(stoolTop);
    stoolTopGeo.dispose();

    const sLegGeo = makeRoundedBox(0.046, stoolH + 0.01, 0.046, 0.008, 1, 2.5, 0.85);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const sl = makeMesh(`harvest_stool_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, sLegGeo, matDarkWood);
        sl.position.set(stoolX + sx * 0.125, L.tileTopY + stoolH * 0.5 - 0.012, stoolZ + sz * 0.095);
        animGroup.add(sl);
      }
    }
    sLegGeo.dispose();

    // Glass Honey Jar with Golden Core & Cloth Lid
    const jarX = stoolX - 0.065;
    const jarZ = stoolZ + 0.015;
    const rJar = 0.068;
    const honeyCoreGeo = makeLatheProfile([
      [0, 0.008], [rJar * 0.78, 0.008], [rJar * 0.88, 0.045], [rJar * 0.86, 0.115], [rJar * 0.68, 0.132], [0, 0.132]
    ], 14);
    const honeyCore = makeMesh('honey_jar_core', honeyCoreGeo, matHoney, false);
    honeyCore.position.set(jarX, stoolTopY - 0.004, jarZ);
    animGroup.add(honeyCore);
    honeyCoreGeo.dispose();

    const jarGlassGeo = makeLatheProfile([
      [0, 0], [rJar * 0.86, 0], [rJar, 0.045], [rJar * 0.98, 0.125], [rJar * 0.76, 0.148], [rJar * 0.82, 0.165], [0, 0.165]
    ], 16);
    const jarGlass = markNamedPart(makeMesh('honey_jar_glass', jarGlassGeo, matGlass, false));
    jarGlass.position.set(jarX, stoolTopY - 0.004, jarZ);
    animGroup.add(jarGlass);
    accessoryNodes.push(jarGlass);
    jarGlassGeo.dispose();

    const jarClothGeo = makeLatheProfile([
      [0, 0.145], [rJar * 1.05, 0.140], [rJar * 0.86, 0.172], [rJar * 0.78, 0.184], [0, 0.186]
    ], 14);
    const jarCloth = makeMesh('honey_jar_cloth_lid', jarClothGeo, matCloth);
    jarCloth.position.set(jarX, stoolTopY - 0.004, jarZ);
    animGroup.add(jarCloth);
    jarClothGeo.dispose();

    // Brass Bee Smoker with Leather Bellows
    const smokerX = stoolX + 0.095;
    const smokerZ = stoolZ - 0.035;
    const rSmoker = 0.052;
    const smokerGeo = makeLatheProfile([
      [0, 0], [rSmoker, 0], [rSmoker, 0.135], [rSmoker * 0.72, 0.185], [rSmoker * 0.28, 0.235], [0, 0.235]
    ], 14);
    const smokerMesh = markNamedPart(makeMesh('bee_smoker_can', smokerGeo, matBrass));
    smokerMesh.position.set(smokerX, stoolTopY - 0.004, smokerZ);
    animGroup.add(smokerMesh);
    accessoryNodes.push(smokerMesh);
    smokerGeo.dispose();

    const bellowsGeo = makeRoundedBox(0.056, 0.11, 0.072, 0.010, 1, 2.4, 0.75);
    const bellowsMesh = makeMesh('bee_smoker_bellows', bellowsGeo, matLeather);
    bellowsMesh.position.set(smokerX + 0.054, stoolTopY + 0.068, smokerZ - 0.015);
    bellowsMesh.rotation.z = -0.24;
    animGroup.add(bellowsMesh);
    bellowsGeo.dispose();

    // Timber Apiary Lantern Post (positioned clear of lid swing arc & inside +-0.90m)
    const postX = 0.62;
    const postZ = -0.52;
    const postH = 1.18;
    const postMesh = markNamedPart(makeMesh('apiary_lantern_post', bakeConvexEdgeHighlight(makeRoundedBox(0.095, postH, 0.095, 0.016, 2, 2.5, 0.88)), matDarkWood));
    postMesh.position.set(postX, L.tileTopY + postH * 0.5 - 0.015, postZ);
    animGroup.add(postMesh);
    accessoryNodes.push(postMesh);

    const postCap = makeMesh('apiary_post_cap', makeRoundedBox(0.13, 0.042, 0.13, 0.010, 1, 2.5), matBrass);
    postCap.position.set(postX, L.tileTopY + postH - 0.005, postZ);
    animGroup.add(postCap);

    const armY = L.tileTopY + postH - 0.12;
    const lanternZ = postZ + 0.28;
    makeStrutBetween('lantern_bracket_arm', [postX, armY, postZ], [postX, armY, lanternZ + 0.04], 0.022, matIron, { parent: animGroup, embed: 0.02 });
    makeStrutBetween('lantern_bracket_brace', [postX, armY - 0.18, postZ], [postX, armY, postZ + 0.18], 0.016, matIron, { parent: animGroup, embed: 0.02 });
    makeStrutBetween('lantern_hang_chain', [postX, armY, lanternZ], [postX, armY - 0.12, lanternZ], 0.010, matIron, { parent: animGroup, embed: 0.015 });

    const lanternY = armY - 0.22;
    const lanternCap = makeMesh('apiary_lantern_cap', makeLatheProfile([[0, 0], [0.095, 0], [0.055, 0.055], [0, 0.075]], 8), matIron);
    lanternCap.position.set(postX, lanternY + 0.068, lanternZ);
    const lanternCore = markNamedPart(makeMesh('apiary_lantern_core', makeRoundedBox(0.105, 0.135, 0.105, 0.016, 2, 2.4), matLanternGlow, false));
    lanternCore.position.set(postX, lanternY, lanternZ);
    const lanternBase = makeMesh('apiary_lantern_base', makeRoundedBox(0.13, 0.032, 0.13, 0.008, 1, 2.6), matIron);
    lanternBase.position.set(postX, lanternY - 0.078, lanternZ);
    animGroup.add(lanternCap, lanternCore, lanternBase);
    accessoryNodes.push(lanternCore);

    // Wildflower & Clover Tufts tucked cleanly around the apiary
    const bushGeo = makeSmoothBlob(0.14, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15, seed: 19 });
    const petalGeo = makeSmoothBlob(0.032, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.1, scaleY: 0.65, scaleZ: 1.1, seed: 23 });
    for (const [fi, fx, fz, sc] of [
      [1, -0.68, 0.44, 1.05],
      [2, 0.56, 0.64, 0.92],
      [3, -0.66, -0.58, 1.12]
    ]) {
      const tuft = makeMesh(`apiary_clover_tuft_${fi}`, bushGeo, matTurf);
      tuft.position.set(fx, L.tileTopY + 0.065 * sc, fz);
      tuft.scale.setScalar(sc);
      animGroup.add(tuft);
      for (let b = 0; b < 3; b++) {
        const ang = (b * Math.PI * 2) / 3 + fi * 0.7;
        const fl = makeMesh(`apiary_blossom_${fi}_${b + 1}`, petalGeo, matFlower);
        fl.position.set(fx + Math.cos(ang) * 0.075 * sc, L.tileTopY + 0.135 * sc, fz + Math.sin(ang) * 0.075 * sc);
        animGroup.add(fl);
      }
    }
    bushGeo.dispose();
    petalGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [L.hiveX, L.padTopY, L.hiveZ + L.hiveD * 0.5 + 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', lidOffset, [0, roofBaseY + L.roofPitchH + 0.05, L.hiveD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('tile_center', animGroup, [0, L.tileTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('snap_left', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(earthMesh, {
    name: 'col_farm_tile_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider(hiveNodes, {
    name: 'col_beehive_stack',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasHarvestAccessories && accessoryNodes.length > 0) {
    addAutoCollider(accessoryNodes, {
      name: 'col_harvest_station',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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