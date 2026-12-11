// Asset: tactical_camo_net | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical field camo net canopy with telescopic poles, guy lines, 3D scrim & optional supply cluster.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center (+Z front)

export const meta = {
  id: 'tactical_camo_net',
  name: 'Tactical Camo Net',
  pack: 'rts_base',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.9,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tactical_cover', 'shelter_canopy', 'customizable_colorway'],
  sceneTags: ['military', 'tactical', 'camo', 'net', 'outpost', 'rts', 'shelter', 'base'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Open front entrance under the camo canopy facing +Z',
    roof_mount: 'Top center ridge peak for mounting beacons or recon sensors',
    interior_socket: 'Sheltered center ground area beneath the canopy for equipment or crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'woodland_olive',
      options: ['woodland_olive', 'desert_tan', 'arctic_frost']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canopyWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.6,
      step: 0.2
    },
    hasSupplyCluster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFoliageScrim: {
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
      min: 0.7,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Woodland Field Outpost',
      values: {
        colorway: 'woodland_olive',
        accentColor: '',
        canopyWidth: 2.8,
        hasSupplyCluster: true,
        hasFoliageScrim: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Desert Shade',
      values: {
        colorway: 'desert_tan',
        accentColor: '',
        canopyWidth: 2.2,
        hasSupplyCluster: false,
        hasFoliageScrim: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Heavy Command Canopy',
      values: {
        colorway: 'woodland_olive',
        accentColor: '#FF9E2C',
        canopyWidth: 3.6,
        hasSupplyCluster: true,
        hasFoliageScrim: true,
        nightMode: false,
        scale: 1.2
      }
    },
    night_or_state: {
      label: 'Arctic Night Recon Post',
      values: {
        colorway: 'arctic_frost',
        accentColor: '#00E5FF',
        canopyWidth: 3.0,
        hasSupplyCluster: true,
        hasFoliageScrim: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Scrim Vehicle Bay',
      values: {
        colorway: 'desert_tan',
        accentColor: '#FF9E2C',
        canopyWidth: 3.2,
        hasSupplyCluster: false,
        hasFoliageScrim: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'tactical_sandbag_wall',
    'military_supply_crate',
    'field_comms_antenna',
    'portable_command_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
    makeFlaredRoof, evalFlaredRoofY, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['woodland_olive', 'desert_tan', 'arctic_frost'], 'woodland_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canopyWidth = clamp(options.canopyWidth, 2.2, 3.6, 2.8);
  const hasSupplyCluster = options.hasSupplyCluster !== undefined ? Boolean(options.hasSupplyCluster) : true;
  const hasFoliageScrim = options.hasFoliageScrim !== undefined ? Boolean(options.hasFoliageScrim) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, canopyWidth, hasSupplyCluster, hasFoliageScrim, nightMode, scale: scaleVal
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
    woodland_olive: {
      net: '#4A6340',
      scrim: '#2F472B',
      crate: '#526046',
      sandbag: '#A6906C',
      pole: '#68717A',
      dark: '#333A42',
      brass: '#D4A24C',
      cord: '#6B5A42',
      glow: '#FF9E2C'
    },
    desert_tan: {
      net: '#C2A878',
      scrim: '#8F764E',
      crate: '#9E8B66',
      sandbag: '#D1BC94',
      pole: '#7E7A72',
      dark: '#423D36',
      brass: '#D4A24C',
      cord: '#7A684D',
      glow: '#FF9E2C'
    },
    arctic_frost: {
      net: '#DCE6EE',
      scrim: '#9EB0BF',
      crate: '#6C7D8C',
      sandbag: '#C4CFD9',
      pole: '#7E8D9B',
      dark: '#313B45',
      brass: '#C9A86A',
      cord: '#586775',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.woodland_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const canopyW = canopyWidth * S;
  const canopyD = canopyWidth * 0.78 * S;
  const poleH = 2.02 * S;
  const ridgeH = 0.42 * S;
  const roofSag = 0.11 * S;
  const roofThick = 0.042 * S;
  const poleInsetX = canopyW * 0.42;
  const poleInsetZ = canopyD * 0.42;
  const footH = 0.038 * S;
  const rPoleBot = 0.036 * S;
  const rPoleTop = 0.028 * S;
  const rCollar = 0.052 * S;
  const rCap = 0.095 * S;
  const rCord = 0.008 * S;
  const stakeOutX = poleInsetX + 0.48 * S;
  const stakeOutZ = poleInsetZ + 0.44 * S;
  const valanceDrop = 0.56 * S;
  const crateW = 0.78 * S;
  const crateH = 0.46 * S;
  const crateD = 0.52 * S;

  const L = strictLayout({
    S, canopyW, canopyD, poleH, ridgeH, roofSag, roofThick,
    poleInsetX, poleInsetZ, footH, rPoleBot, rPoleTop, rCollar, rCap, rCord,
    stakeOutX, stakeOutZ, valanceDrop, crateW, crateH, crateD,
    hasSupplyCluster, hasFoliageScrim
  });

  const smooth = roleProfile.smoothness || 2.35;

  const matCamoNet = makeMat('mat_camo_net', 'cloth_accent', {
    color: pal.net, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matCamoScrim = makeMat('mat_camo_scrim', 'cloth_accent', {
    color: pal.scrim, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matPoleMetal = makeMat('mat_pole_metal', 'metal_hardware', {
    color: pal.pole, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matHardwareDark = makeMat('mat_hardware_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.54, metalness: 0.16, microKind: 'rubber'
  });
  const matSandbag = makeMat('mat_sandbag', 'stone_mineral', {
    color: pal.sandbag, roughness: 0.90, metalness: 0.01, microKind: 'woven_basket'
  });
  const matCrateBody = makeMat('mat_crate_body', 'primary_surface', {
    color: pal.crate, roughness: 0.46, metalness: 0.08, microKind: 'panel_lines'
  });
  const matBrass = makeMat('mat_brass_detail', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matParacord = makeMat('mat_paracord', 'secondary_trim', {
    color: pal.cord, roughness: 0.82, metalness: 0.02, microKind: 'cloth'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
  });
  const matGlow = makeMat('mat_beacon_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.woodland_olive;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_camo_net) matByName.mat_camo_net.color.set(p.net);
    if (matByName.mat_camo_scrim) matByName.mat_camo_scrim.color.set(p.scrim);
    if (matByName.mat_crate_body) matByName.mat_crate_body.color.set(p.crate);
    if (matByName.mat_sandbag) matByName.mat_sandbag.color.set(p.sandbag);
    if (matByName.mat_pole_metal) matByName.mat_pole_metal.color.set(p.pole);
    if (matByName.mat_hardware_dark) matByName.mat_hardware_dark.color.set(p.dark);
    if (matByName.mat_brass_detail) matByName.mat_brass_detail.color.set(p.brass);
    if (matByName.mat_paracord) matByName.mat_paracord.color.set(p.cord);
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_beacon_glow, gHex, 1.35);
    }
  });

  const footPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.footH, 0.18 * S, 0.014 * S, 2, smooth));
  const poleBotGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBot * 1.18, 0],
    [L.rPoleBot * 1.18, 0.04 * S],
    [L.rPoleBot, 0.055 * S],
    [L.rPoleBot, L.poleH * 0.56],
    [0, L.poleH * 0.56]
  ], 12);
  const collarGeo = makeLatheProfile([
    [0, -0.045 * S],
    [L.rCollar * 0.88, -0.045 * S],
    [L.rCollar, -0.032 * S],
    [L.rCollar, 0.032 * S],
    [L.rCollar * 0.88, 0.045 * S],
    [0, 0.045 * S]
  ], 12);
  const poleTopGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleTop, 0],
    [L.rPoleTop, L.poleH * 0.46],
    [0, L.poleH * 0.46]
  ], 12);
  const capGeo = makeLatheProfile([
    [0, -0.025 * S],
    [L.rPoleTop * 1.35, -0.025 * S],
    [L.rCap * 0.86, 0.008 * S],
    [L.rCap, 0.026 * S],
    [L.rCap * 0.65, 0.052 * S],
    [0, 0.062 * S]
  ], 14);
  const anchorBagGeo = makeSmoothBlob(0.13 * S, {
    wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.6, scaleX: 1.45, scaleY: 0.55, scaleZ: 0.92, seed: 11
  });
  const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.24 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const stakeHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.034 * S, 0.048 * S, 0.008 * S, 1, 2.6));
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.056 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const grommetGeo = new THREE.TorusGeometry(0.038 * S, 0.011 * S, 8, 14);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * L.poleInsetX;
      const pz = sz * L.poleInsetZ;

      const foot = makeMesh(`pole_foot_${tag}`, footPlateGeo, matHardwareDark);
      foot.position.set(px, L.footH * 0.5, pz);
      animGroup.add(foot);

      const poleBot = markNamedPart(makeMesh(`pole_lower_${tag}`, poleBotGeo, matPoleMetal));
      poleBot.position.set(px, L.footH - 0.01 * S, pz);
      animGroup.add(poleBot);

      const collar = makeMesh(`pole_collar_${tag}`, collarGeo, matHardwareDark);
      collar.position.set(px, L.poleH * 0.56, pz);
      animGroup.add(collar);

      const poleTop = makeMesh(`pole_upper_${tag}`, poleTopGeo, matPoleMetal);
      poleTop.position.set(px, L.poleH * 0.54, pz);
      animGroup.add(poleTop);

      const cap = makeMesh(`pole_spreader_${tag}`, capGeo, matHardwareDark);
      cap.position.set(px, L.poleH - 0.015 * S, pz);
      animGroup.add(cap);

      const anchorBag = makeMesh(`pole_anchor_bag_${tag}`, anchorBagGeo, matSandbag);
      anchorBag.position.set(px - sx * 0.06 * S, 0.072 * S, pz - sz * 0.06 * S);
      anchorBag.rotation.y = Math.atan2(sx, sz) + (rand() - 0.5) * 0.18;
      animGroup.add(anchorBag);

      const stX = sx * L.stakeOutX;
      const stZ = sz * L.stakeOutZ;
      const stakeTilt = 0.24;
      const stake = makeMesh(`guy_stake_${tag}`, stakeGeo, matPoleMetal);
      stake.position.set(stX, 0.115 * S, stZ);
      stake.rotation.set(sz * stakeTilt, 0, -sx * stakeTilt);
      animGroup.add(stake);

      const stakeHead = makeMesh(`guy_stake_head_${tag}`, stakeHeadGeo, matBrass);
      stakeHead.position.set(stX + sx * 0.025 * S, 0.22 * S, stZ + sz * 0.025 * S);
      stakeHead.rotation.set(sz * stakeTilt, 0, -sx * stakeTilt);
      animGroup.add(stakeHead);

      const pTop = [px, L.poleH - 0.04 * S, pz];
      const pBot = [stX + sx * 0.015 * S, 0.17 * S, stZ + sz * 0.015 * S];
      makeStrutBetween(`guy_cord_${tag}`, pTop, pBot, L.rCord, matParacord, {
        embed: 0.015 * S, radialSeg: 6, parent: animGroup
      });

      const cleat = makeMesh(`guy_cleat_${tag}`, cleatGeo, matBrass);
      cleat.position.set(
        pTop[0] * 0.35 + pBot[0] * 0.65,
        pTop[1] * 0.35 + pBot[1] * 0.65,
        pTop[2] * 0.35 + pBot[2] * 0.65
      );
      cleat.lookAt(pTop[0], pTop[1], pTop[2]);
      animGroup.add(cleat);

      const grommet = makeMesh(`canopy_grommet_${tag}`, grommetGeo, matBrass);
      grommet.position.set(px + sx * 0.045 * S, L.poleH - 0.032 * S, pz + sz * 0.045 * S);
      grommet.rotation.x = Math.PI * 0.5;
      animGroup.add(grommet);
    }
  }
  footPlateGeo.dispose();
  poleBotGeo.dispose();
  collarGeo.dispose();
  poleTopGeo.dispose();
  capGeo.dispose();
  anchorBagGeo.dispose();
  stakeGeo.dispose();
  stakeHeadGeo.dispose();
  cleatGeo.dispose();
  grommetGeo.dispose();

  for (const sz of [-1, 1]) {
    makeStrutBetween(
      `eave_bar_x_${sz > 0 ? 'f' : 'b'}`,
      [-L.poleInsetX, L.poleH - 0.055 * S, sz * L.poleInsetZ],
      [L.poleInsetX, L.poleH - 0.055 * S, sz * L.poleInsetZ],
      0.018 * S, matPoleMetal, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `eave_bar_z_${tag}`,
      [sx * L.poleInsetX, L.poleH - 0.095 * S, -L.poleInsetZ],
      [sx * L.poleInsetX, L.poleH - 0.095 * S, L.poleInsetZ],
      0.018 * S, matPoleMetal, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `ridge_kingpost_${tag}`,
      [sx * L.poleInsetX, L.poleH - 0.095 * S, 0],
      [sx * L.poleInsetX, L.poleH + L.ridgeH - 0.06 * S, 0],
      0.020 * S, matPoleMetal, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `gable_rafter_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [sx * L.poleInsetX, L.poleH - 0.06 * S, sz * L.poleInsetZ],
        [sx * L.poleInsetX, L.poleH + L.ridgeH - 0.06 * S, 0],
        0.015 * S, matPoleMetal, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  const ridgeBar = markNamedPart(makeStrutBetween(
    'ridge_beam',
    [-L.poleInsetX, L.poleH + L.ridgeH - 0.06 * S, 0],
    [L.poleInsetX, L.poleH + L.ridgeH - 0.06 * S, 0],
    0.022 * S, matPoleMetal, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  ));

  const mainRoofW = L.canopyW * 1.05;
  const mainRoofD = L.canopyD * 1.08;
  const canopyBaseY = L.poleH - 0.025 * S;
  const canopyGeo = makeFlaredRoof(mainRoofW, L.ridgeH, mainRoofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' });
  const canopyMesh = markNamedPart(makeMesh('camo_canopy_main', canopyGeo, matCamoNet));
  canopyMesh.position.set(0, canopyBaseY, 0);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const overlayGeo = makeFlaredRoof(mainRoofW * 0.90, L.ridgeH * 0.96, mainRoofD * 0.88, 0.024 * S, L.roofSag * 0.95, { ridgeAxis: 'x' });
  const overlayMesh = markNamedPart(makeMesh('camo_canopy_overlay', overlayGeo, matCamoScrim));
  overlayMesh.position.set(0, canopyBaseY + 0.032 * S, 0);
  animGroup.add(overlayMesh);
  overlayGeo.dispose();

  const rearCurtainGeo = makeSubdividedSheet(L.canopyW * 0.96, L.valanceDrop, 0.022 * S, {
    segX: 12, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.94,
    curveZ: -0.06 * S, pleatAmp: 0.032 * S, pleatCount: 6, centered: false
  });
  const rearCurtain = markNamedPart(makeMesh('camo_valance_rear', rearCurtainGeo, matCamoNet));
  rearCurtain.position.set(0, canopyBaseY + 0.01 * S, -mainRoofD * 0.46);
  animGroup.add(rearCurtain);
  rearCurtainGeo.dispose();

  const sideCurtainGeo = makeSubdividedSheet(L.canopyD * 0.88, L.valanceDrop * 0.86, 0.020 * S, {
    segX: 10, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.90,
    curveZ: 0.05 * S, pleatAmp: 0.028 * S, pleatCount: 5, centered: false
  });
  for (const sx of [-1, 1]) {
    const sideCurtain = makeMesh(`camo_valance_${sx > 0 ? 'l' : 'r'}`, sideCurtainGeo, matCamoScrim);
    sideCurtain.position.set(sx * (mainRoofW * 0.47), canopyBaseY + 0.01 * S, 0);
    sideCurtain.rotation.y = sx * Math.PI * 0.5;
    animGroup.add(sideCurtain);
  }
  sideCurtainGeo.dispose();

  if (L.hasFoliageScrim) {
    const scrimTuftGeo = makeSmoothBlob(0.18 * S, {
      wSeg: 10, hSeg: 7, amp: 0.16, freq: 3.4, scaleX: 1.45, scaleY: 0.34, scaleZ: 1.15, seed: 29
    });
    const tuftSpots = [
      [-0.34, -0.26, 1.05, 0],
      [-0.10, -0.32, 0.92, 1],
      [0.24, -0.22, 1.12, 0],
      [0.36, 0.14, 0.95, 1],
      [0.06, 0.28, 1.08, 0],
      [-0.26, 0.24, 0.98, 1],
      [-0.02, -0.02, 1.18, 0],
      [0.28, -0.04, 0.88, 1],
      [-0.32, 0.02, 0.94, 0]
    ];
    for (const [idx, [fx, fz, sc, matToggle]] of tuftSpots.entries()) {
      const tx = fx * mainRoofW;
      const tz = fz * mainRoofD;
      const ty = canopyBaseY + evalFlaredRoofY(tx, tz, mainRoofW, L.ridgeH, mainRoofD, L.roofSag, 'x') + 0.032 * S;
      const tuft = makeMesh(`camo_scrim_tuft_${idx + 1}`, scrimTuftGeo, matToggle === 0 ? matCamoScrim : matCamoNet);
      tuft.position.set(tx, ty, tz);
      tuft.scale.set(sc, sc, sc);
      const slopePitch = fz >= 0 ? 0.26 : -0.26;
      tuft.rotation.set(slopePitch + (rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
      animGroup.add(tuft);
    }
    scrimTuftGeo.dispose();
  }

  const lanternX = 0.22 * S;
  const ridgeTopY = L.poleH + L.ridgeH - 0.06 * S;
  const lanternTopY = ridgeTopY - 0.24 * S;
  makeStrutBetween(
    'lantern_hanger',
    [lanternX, ridgeTopY, 0],
    [lanternX, lanternTopY + 0.04 * S, 0],
    0.008 * S, matBrass, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
  );
  const lanternCapGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.082 * S, 0.028 * S],
    [0.038 * S, 0.052 * S],
    [0, 0.058 * S]
  ], 12);
  const lanternCap = markNamedPart(makeMesh('field_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lanternX, lanternTopY, 0);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0],
    [0.072 * S, 0],
    [0.088 * S, 0.036 * S],
    [0.076 * S, 0.056 * S],
    [0, 0.056 * S]
  ], 12);
  const lanternBase = makeMesh('field_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternX, lanternTopY - 0.18 * S, 0);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.076 * S, 0.065 * S],
    [0.068 * S, 0.13 * S],
    [0, 0.13 * S]
  ], 12);
  const lanternGlass = makeMesh('field_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternTopY - 0.128 * S, 0);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = new THREE.OctahedronGeometry(0.036 * S, 1);
  const lanternCore = markNamedPart(makeMesh('field_lantern_core', lanternCoreGeo, matGlow, false));
  lanternCore.position.set(lanternX, lanternTopY - 0.065 * S, 0);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  if (L.hasSupplyCluster) {
    const crateX = -L.canopyW * 0.21;
    const crateZ = -L.canopyD * 0.12;
    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crateW, L.crateH, L.crateD, 0.022 * S, 2, smooth, 0.97));
    const crateMesh = markNamedPart(makeMesh('tactical_supply_crate', crateGeo, matCrateBody));
    crateMesh.position.set(crateX, L.crateH * 0.5, crateZ);
    animGroup.add(crateMesh);
    crateGeo.dispose();

    const lidRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crateW + 0.028 * S, 0.065 * S, L.crateD + 0.028 * S, 0.016 * S, 2, smooth));
    const lidRim = makeMesh('supply_crate_lid', lidRimGeo, matCrateBody);
    lidRim.position.set(crateX, L.crateH - 0.022 * S, crateZ);
    animGroup.add(lidRim);
    lidRimGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.095 * S, 0.026 * S, 0.008 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const latch = makeMesh(`crate_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matHardwareDark);
      latch.position.set(crateX + sx * (L.crateW * 0.28), L.crateH - 0.045 * S, crateZ + L.crateD * 0.5 + 0.010 * S);
      animGroup.add(latch);
    }
    latchGeo.dispose();

    const matStencil = makeCanvasDecal('mat_crate_stencil', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B3328';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E0B24C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#E0B24C';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('OPS // 04', w * 0.5, h * 0.44, w - 64);
      ctx2d.fillStyle = '#CFD8CC';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('FIELD SUPPLY', w * 0.5, h * 0.72, w - 72);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('crate_front_stencil', crateMesh, matStencil, [L.crateW * 0.62, L.crateH * 0.44], {
      face: '+z',
      offsetUV: [0, -0.04 * S],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    const ammoW = 0.34 * S;
    const ammoH = 0.21 * S;
    const ammoD = 0.20 * S;
    const ammoGeo = bakeConvexEdgeHighlight(makeRoundedBox(ammoW, ammoH, ammoD, 0.014 * S, 2, smooth));
    const ammoMesh = markNamedPart(makeMesh('tactical_ammo_tin', ammoGeo, matHardwareDark));
    ammoMesh.position.set(crateX + 0.10 * S, L.crateH + 0.01 * S + ammoH * 0.5, crateZ - 0.02 * S);
    ammoMesh.rotation.y = 0.22;
    animGroup.add(ammoMesh);
    ammoGeo.dispose();

    const sbBaseX = L.canopyW * 0.22;
    const sbBaseZ = -L.canopyD * 0.06;
    const sbGeo = makeSmoothBlob(0.16 * S, {
      wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.5, scaleX: 1.55, scaleY: 0.52, scaleZ: 0.95, seed: 42
    });
    const bagSlots = [
      [0, 0.075, -0.14, 0.06],
      [0.04, 0.075, 0.14, -0.08],
      [-0.24, 0.075, 0.02, 0.14],
      [-0.08, 0.195, -0.04, -0.10],
      [-0.10, 0.195, 0.16, 0.08]
    ];
    for (const [bIdx, [ox, oy, oz, ry]] of bagSlots.entries()) {
      const bag = makeMesh(`sandbag_stack_${bIdx + 1}`, sbGeo, matSandbag);
      bag.position.set(sbBaseX + ox * S, oy * S, sbBaseZ + oz * S);
      bag.rotation.y = ry;
      animGroup.add(bag);
    }
    sbGeo.dispose();

    const radioW = 0.34 * S;
    const radioH = 0.24 * S;
    const radioD = 0.24 * S;
    const radioY = 0.26 * S + radioH * 0.5;
    const radioGeo = makeRecessedPanel(radioW, radioH, radioD, 0.032 * S, 0.026 * S, 0.012 * S, { upAxis: '+z' });
    const radioMesh = markNamedPart(makeMesh('field_radio_unit', radioGeo, matHardwareDark));
    radioMesh.position.set(sbBaseX - 0.06 * S, radioY, sbBaseZ + 0.04 * S);
    radioMesh.rotation.y = -0.32;
    animGroup.add(radioMesh);
    radioGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    const radioLed = makeMesh('field_radio_led', ledGeo, matGlow, false);
    radioLed.position.set(sbBaseX - 0.01 * S, radioY + 0.04 * S, sbBaseZ + 0.14 * S);
    animGroup.add(radioLed);
    ledGeo.dispose();

    const antBase = [sbBaseX + 0.06 * S, radioY + radioH * 0.45, sbBaseZ + 0.02 * S];
    const antTip = [sbBaseX + 0.14 * S, Math.min(L.poleH - 0.18 * S, radioY + 1.05 * S), sbBaseZ - 0.06 * S];
    makeStrutBetween('field_radio_antenna', antBase, antTip, [0.012 * S, 0.005 * S], matPoleMetal, {
      embed: 0.02 * S, radialSeg: 8, parent: animGroup
    });
  }

  addSocket('front_entry', animGroup, [0, 0, L.canopyD * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, canopyBaseY + L.ridgeH + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, 0, 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_canopy_roof',
    type: 'box',
    parentNode: animGroup,
    center: [0, canopyBaseY + L.ridgeH * 0.5, 0],
    halfExtents: [mainRoofW * 0.5, (L.ridgeH + L.roofThick) * 0.5, mainRoofD * 0.5],
    layer: 'architecture'
  });
  for (const sx of [-1, 1]) {
    addCollider({
      name: `col_side_frame_${sx > 0 ? 'l' : 'r'}`,
      type: 'box',
      parentNode: animGroup,
      center: [sx * L.poleInsetX, L.poleH * 0.5, 0],
      halfExtents: [0.14 * S, L.poleH * 0.5, L.poleInsetZ + 0.12 * S],
      layer: 'architecture'
    });
  }
  if (L.hasSupplyCluster) {
    addCollider({
      name: 'col_supply_crate',
      type: 'box',
      parentNode: animGroup,
      center: [-L.canopyW * 0.21, L.crateH * 0.5, -L.canopyD * 0.12],
      halfExtents: [L.crateW * 0.52, L.crateH * 0.52, L.crateD * 0.52],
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}