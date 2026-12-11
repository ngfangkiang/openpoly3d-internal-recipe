// Asset: butcher_hanging_carcass | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized butcher gallows rack with swinging dressed carcass, iron trolley, hoist lever & sliding drip tray.

export const meta = {
  id: 'butcher_hanging_carcass',
  name: 'Butcher Hanging Carcass',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['butcher', 'meat', 'carcass', 'rack', 'tavern', 'larder', 'crafting', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the under-rack drip tray for placing salt bowls, herbs, or buckets',
    top_stack: 'Top center of the overhead crossbeam for stacking jars, lanterns, or small props',
    slot_1: 'Side post tool rest for hanging a cleaver, knife roll, or spice bundle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'smokehouse_oak',
      options: ['smokehouse_oak', 'abattoir_iron', 'tavern_larder']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.75,
      max: 2.55,
      step: 0.1
    },
    hasSideRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.1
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
      label: 'Smokehouse Oak Rack',
      values: { colorway: 'smokehouse_oak', accentColor: '', frameHeight: 2.15, hasSideRack: true, swingAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Abattoir Frame',
      values: { colorway: 'abattoir_iron', accentColor: '', frameHeight: 1.75, hasSideRack: false, swingAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Tavern Larder',
      values: { colorway: 'tavern_larder', accentColor: '', frameHeight: 2.55, hasSideRack: true, swingAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Larder',
      values: { colorway: 'abattoir_iron', accentColor: '#FF9E2C', frameHeight: 2.25, hasSideRack: true, swingAmount: -0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Butcher Gallows',
      values: { colorway: 'tavern_larder', accentColor: '#C93B4B', frameHeight: 2.05, hasSideRack: false, swingAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'butcher_chopping_block',
    'wooden_salt_barrel',
    'hanging_sausage_rack',
    'tavern_meat_cleaver'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['smokehouse_oak', 'abattoir_iron', 'tavern_larder'], 'smokehouse_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameHeight = clamp(options.frameHeight, 1.75, 2.55, 2.15);
  const hasSideRack = options.hasSideRack !== undefined ? Boolean(options.hasSideRack) : true;
  const swingAmount = clamp(options.swingAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameHeight, hasSideRack, swingAmount, nightMode, scale: scaleVal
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
    smokehouse_oak: {
      wood: '#8A5A36', woodDark: '#5E3B22', iron: '#3A414A', brass: '#D4A24C',
      meat: '#B84A44', fat: '#F3E5D0', bone: '#EDE4D3', twine: '#C9B18A',
      sausage: '#9E3E33', grip: '#C93B4B', glow: '#FF9E2C'
    },
    abattoir_iron: {
      wood: '#5E4B3C', woodDark: '#3E3229', iron: '#2E343D', brass: '#B8955A',
      meat: '#A83F3C', fat: '#EFE2CE', bone: '#E6DEC8', twine: '#B59E7A',
      sausage: '#8C352C', grip: '#D9534F', glow: '#FFB347'
    },
    tavern_larder: {
      wood: '#9C6B3F', woodDark: '#6E4726', iron: '#434A54', brass: '#DFAF52',
      meat: '#C4554C', fat: '#FFF1DC', bone: '#F2E9D8', twine: '#D8C39E',
      sausage: '#A84738', grip: '#3B8C5A', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.smokehouse_oak;
  const glowHex = resolveHex(accentColor, pal.glow);
  const gripHex = resolveHex(accentColor, pal.grip);

  const S = scaleVal;
  const sm = roleProfile.smoothness || 2.35;
  const frameH = frameHeight * S;
  const frameW = 1.18 * S;
  const postW = 0.11 * S;
  const postX = frameW * 0.5 - postW * 0.5;
  const skidL = 0.78 * S;
  const skidH = 0.085 * S;
  const skidW = 0.135 * S;
  const beamH = 0.125 * S;
  const beamD = 0.14 * S;
  const beamW = frameW + 0.34 * S;
  const beamY = frameH - beamH * 0.5;
  const railY = beamY - beamH * 0.5 - 0.095 * S;
  const railSpan = frameW - postW * 1.15;
  const rRail = 0.018 * S;
  const hookPivotY = railY - 0.068 * S;
  const hookLen = 0.16 * S;
  const gambrelY = -hookLen;
  const gambrelHalfW = 0.165 * S;
  const carcassTopY = gambrelY - 0.045 * S;
  const carcassLen = Math.min(1.02 * S, Math.max(0.72 * S, (hookPivotY - 0.52 * S) * 0.86));
  const trayW = frameW - postW * 2.25;
  const trayH = 0.11 * S;
  const trayD = 0.54 * S;
  const trayY = skidH + trayH * 0.5 + 0.012 * S;
  const leverY = Math.min(1.18 * S, frameH * 0.54);
  const slideDist = Math.abs(swingAmount) * 0.24 * S;
  const swingRad = swingAmount * 0.26;
  const rRivet = 0.010 * S;

  const L = strictLayout({
    S, sm, frameH, frameW, postW, postX, skidL, skidH, skidW,
    beamH, beamD, beamW, beamY, railY, railSpan, rRail, hookPivotY,
    hookLen, gambrelY, gambrelHalfW, carcassTopY, carcassLen,
    trayW, trayH, trayD, trayY, leverY, slideDist, swingRad, rRivet, hasSideRack
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_cleaver_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matMeat = makeMat('mat_carcass_meat', 'organic_skin', {
    color: pal.meat, roughness: 0.46, metalness: 0.02, microTexture: true, microKind: 'hide_wrinkle', normalScale: 0.22
  });
  const matFat = makeMat('mat_carcass_fat', 'primary_surface', {
    color: pal.fat, roughness: 0.52, metalness: 0.02
  });
  const matBone = makeMat('mat_carcass_bone', 'secondary_trim', {
    color: pal.bone, roughness: 0.62, metalness: 0.02, microTexture: true, microKind: 'horn_bone', normalScale: 0.25
  });
  const matTwine = makeMat('mat_butcher_twine', 'cloth_accent', {
    color: pal.twine, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket', normalScale: 0.35
  });
  const matSausage = makeMat('mat_sausage_skin', 'organic_skin', {
    color: pal.sausage, roughness: 0.44, metalness: 0.02
  });
  const matGrip = makeMat('mat_lever_grip', 'cloth_accent', {
    color: gripHex, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather', normalScale: 0.25
  });
  const matSalt = makeMat('mat_tray_salt', 'stone_mineral', {
    color: '#EAE3D6', roughness: 0.90, metalness: 0.0
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF2CC', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matTagDecal = makeCanvasDecal('mat_butcher_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2E5C8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#A83232';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.30, 26, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A+', w * 0.5, h * 0.30, 40);
    ctx2d.fillStyle = '#3E2A1A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('PRIME', w * 0.5, h * 0.62, w - 44);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('LARDER #04', w * 0.5, h * 0.80, w - 44);
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.smokehouse_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    const lHex = rHex(applied.accentColor, p.grip);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_carcass_meat) matByName.mat_carcass_meat.color.set(p.meat);
    if (matByName.mat_carcass_fat) matByName.mat_carcass_fat.color.set(p.fat);
    if (matByName.mat_carcass_bone) matByName.mat_carcass_bone.color.set(p.bone);
    if (matByName.mat_butcher_twine) matByName.mat_butcher_twine.color.set(p.twine);
    if (matByName.mat_sausage_skin) matByName.mat_sausage_skin.color.set(p.sausage);
    if (matByName.mat_lever_grip) matByName.mat_lever_grip.color.set(lHex);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Timber Gallows Frame (Primary Structure)
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidL, 0.014 * S, 2, L.sm, 0.94);
  const postH = L.frameH - L.beamH * 0.55 - L.skidH * 0.5;
  const postGeo = makeRoundedBox(L.postW, postH, L.postW, 0.014 * S, 2, L.sm, 0.96);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.08 * S, L.postW + 0.022 * S, 0.008 * S, 1, 2.8));
  const topStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, L.beamH + 0.024 * S, L.beamD + 0.022 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const skid = markNamedPart(makeMesh(`rack_skid_${tag}`, skidGeo, matWoodDark));
    skid.position.set(px, L.skidH * 0.5, 0);
    animGroup.add(skid);

    const post = markNamedPart(makeMesh(`rack_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.skidH * 0.5 + postH * 0.5, 0);
    animGroup.add(post);

    const shoe = makeMesh(`rack_post_shoe_${tag}`, shoeGeo, matIron);
    shoe.position.set(px, L.skidH + 0.032 * S, 0);
    animGroup.add(shoe);

    const topStrap = makeMesh(`rack_top_strap_${tag}`, topStrapGeo, matIron);
    topStrap.position.set(px, L.beamY, 0);
    animGroup.add(topStrap);

    for (const sz of [-1, 1]) {
      const footBrace = makeStrutBetween(
        `rack_foot_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [px, L.skidH * 0.72, sz * (L.skidL * 0.36)],
        [px, L.skidH + 0.34 * S, sz * (L.postW * 0.28)],
        0.026 * S, matWoodDark, { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );
      footBrace.castShadow = true;

      const rBolt = makeMesh(`rack_top_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rBolt.position.set(px, L.beamY, sz * (L.beamD * 0.5 + 0.015 * S));
      animGroup.add(rBolt);
    }

    makeStrutBetween(
      `rack_upper_gusset_${tag}`,
      [px - sx * (L.postW * 0.25), L.beamY - 0.28 * S, 0],
      [px - sx * 0.28 * S, L.beamY - L.beamH * 0.25, 0],
      0.028 * S, matWoodDark, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }
  skidGeo.dispose(); postGeo.dispose(); shoeGeo.dispose(); topStrapGeo.dispose();

  const rearBarGeo = makeRoundedBox(L.frameW - L.postW * 0.5, 0.075 * S, 0.068 * S, 0.010 * S, 2, L.sm);
  const rearBar = markNamedPart(makeMesh('rack_rear_stretcher', rearBarGeo, matWoodDark));
  rearBar.position.set(0, L.skidH + 0.065 * S, -L.skidL * 0.34);
  animGroup.add(rearBar);
  rearBarGeo.dispose();

  const runnerGeo = makeRoundedBox(L.frameW - L.postW * 0.6, 0.032 * S, 0.044 * S, 0.006 * S, 1, 2.6);
  for (const [rIdx, rz] of [-0.18 * S, 0.18 * S].entries()) {
    const runner = makeMesh(`tray_runner_${rIdx + 1}`, runnerGeo, matWoodDark);
    runner.position.set(0, L.skidH * 0.92, rz);
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  const beamGeo = makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.016 * S, 2, L.sm, 0.96);
  const topBeam = markNamedPart(makeMesh('rack_top_beam', beamGeo, matWood));
  topBeam.position.set(0, L.beamY, 0);
  animGroup.add(topBeam);
  beamGeo.dispose();

  const capPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.018 * S, L.beamD + 0.016 * S, 0.005 * S, 1, 2.6));
  const capPlate = makeMesh('rack_beam_center_cap', capPlateGeo, matIron);
  capPlate.position.set(0, L.beamY + L.beamH * 0.5 + 0.007 * S, 0);
  animGroup.add(capPlate);
  capPlateGeo.dispose();

  // 2. Overhead Iron Trolley Rail & Rolling Carriage
  const railGeo = makeRoundedBox(L.railSpan, L.rRail * 2.1, L.rRail * 1.4, 0.006 * S, 1, 2.6);
  const ironRail = markNamedPart(makeMesh('trolley_iron_rail', railGeo, matIron));
  ironRail.position.set(0, L.railY, 0);
  animGroup.add(ironRail);
  railGeo.dispose();

  const hangerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.beamY - L.railY, 0.042 * S, 0.006 * S, 1, 2.6));
  for (const [hIdx, hx] of [-L.railSpan * 0.36, L.railSpan * 0.36].entries()) {
    const hanger = makeMesh(`rail_hanger_${hIdx + 1}`, hangerGeo, matIron);
    hanger.position.set(hx, (L.beamY + L.railY) * 0.5, 0);
    animGroup.add(hanger);
  }
  hangerGeo.dispose();

  const trolleyBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.088 * S, 0.064 * S, 0.010 * S, 2, 2.6));
  const trolleyBody = markNamedPart(makeMesh('trolley_carriage', trolleyBodyGeo, matIron));
  trolleyBody.position.set(0, L.railY + 0.012 * S, 0);
  animGroup.add(trolleyBody);
  trolleyBodyGeo.dispose();

  const wheelGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.024 * S, 12);
  wheelGeo.rotateX(Math.PI / 2);
  for (const [wIdx, wx] of [-0.032 * S, 0.032 * S].entries()) {
    const wheel = makeMesh(`trolley_wheel_${wIdx + 1}`, wheelGeo, matBrass);
    wheel.position.set(wx, L.railY + 0.034 * S, 0);
    animGroup.add(wheel);
  }
  wheelGeo.dispose();

  const clevisGeo = new THREE.TorusGeometry(0.022 * S, 0.008 * S, 8, 14);
  const clevis = makeMesh('trolley_clevis_eye', clevisGeo, matIron);
  clevis.position.set(0, L.hookPivotY + 0.016 * S, 0);
  animGroup.add(clevis);
  clevisGeo.dispose();

  // 3. Swinging Carcass Sub-Assembly (Zeroed Rest Pose Pivot -> Offset Group)
  const carcassSwingPivot = markNamedPart(mountPivotAtLocal('carcass_swing_pivot', animGroup, [0, L.hookPivotY, 0], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-22, 22] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.45 }
  }));
  const carcassOffset = makeOffsetGroup(carcassSwingPivot, 'carcass_swing_offset', { rot: [0, 0, L.swingRad] });

  const hookPts = [
    [0, 0.018 * S, 0],
    [0.018 * S, -0.008 * S, 0],
    [0.002 * S, -L.hookLen * 0.42, 0],
    [-0.018 * S, -L.hookLen * 0.78, 0],
    [0, -L.hookLen - 0.006 * S, 0],
    [0.024 * S, -L.hookLen + 0.018 * S, 0]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.011 * S, 16, 8);
  const meatHook = markNamedPart(makeMesh('butcher_meat_hook', hookGeo, matIron));
  carcassOffset.add(meatHook);
  hookGeo.dispose();

  const gambrelPts = [
    [-L.gambrelHalfW, L.gambrelY - 0.045 * S, 0],
    [-L.gambrelHalfW * 0.58, L.gambrelY - 0.008 * S, 0],
    [0, L.gambrelY + 0.012 * S, 0],
    [L.gambrelHalfW * 0.58, L.gambrelY - 0.008 * S, 0],
    [L.gambrelHalfW, L.gambrelY - 0.045 * S, 0]
  ];
  const gambrelGeo = makeTaperedTube(gambrelPts, [0.012 * S, 0.018 * S, 0.022 * S, 0.018 * S, 0.012 * S], 18, 10);
  const gambrelBar = markNamedPart(makeMesh('gambrel_spreader_bar', gambrelGeo, matWoodDark));
  carcassOffset.add(gambrelBar);
  gambrelGeo.dispose();

  const gambrelRing = makeMesh('gambrel_center_ring', new THREE.TorusGeometry(0.024 * S, 0.008 * S, 8, 14), matBrass);
  gambrelRing.position.set(0, L.gambrelY + 0.016 * S, 0);
  carcassOffset.add(gambrelRing);

  // Sculpted Carcass Torso (Organic Loft)
  const cTop = L.carcassTopY;
  const cLen = L.carcassLen;
  const carcassPath = [
    [0, cTop, 0],
    [0, cTop - cLen * 0.16, 0.008 * S],
    [0, cTop - cLen * 0.42, 0.014 * S],
    [0, cTop - cLen * 0.72, 0.006 * S],
    [0, cTop - cLen, -0.008 * S]
  ];
  const carcassStations = [
    { t: 0.0, profile: 'circle', scaleX: 0.045 * S, scaleY: 0.035 * S },
    { t: 0.12, profile: 'circle', scaleX: 0.175 * S, scaleY: 0.125 * S },
    { t: 0.35, profile: 'circle', scaleX: 0.215 * S, scaleY: 0.155 * S },
    { t: 0.62, profile: 'circle', scaleX: 0.195 * S, scaleY: 0.145 * S },
    { t: 0.85, profile: 'circle', scaleX: 0.135 * S, scaleY: 0.105 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.032 * S, scaleY: 0.028 * S }
  ];
  const carcassGeo = makeLoftSurface(carcassPath, carcassStations, {
    tubularSeg: 20, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const carcassBody = markNamedPart(makeMesh('carcass_body', carcassGeo, matMeat));
  carcassOffset.add(carcassBody);
  carcassGeo.dispose();

  // Back Fat Cap (gives rich contrast & detail on back_34 view)
  const fatCapGeo = makeLoftSurface(
    [
      [0, cTop - cLen * 0.08, -0.045 * S],
      [0, cTop - cLen * 0.44, -0.058 * S],
      [0, cTop - cLen * 0.82, -0.042 * S]
    ],
    [
      { t: 0.0, profile: 'circle', scaleX: 0.115 * S, scaleY: 0.065 * S },
      { t: 0.5, profile: 'circle', scaleX: 0.175 * S, scaleY: 0.105 * S },
      { t: 1.0, profile: 'circle', scaleX: 0.095 * S, scaleY: 0.058 * S }
    ],
    { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );
  const fatCap = makeMesh('carcass_back_fat_cap', fatCapGeo, matFat);
  carcassOffset.add(fatCap);
  fatCapGeo.dispose();

  // Front Dressed Rib Cavity Fascia & Sculpted Ribs (unmistakable silhouette from front_34)
  const ribCoreGeo = makeRoundedBox(0.14 * S, cLen * 0.52, 0.052 * S, 0.020 * S, 2, 2.2, 0.88);
  const ribCore = makeMesh('carcass_rib_fascia', ribCoreGeo, matFat);
  ribCore.position.set(0, cTop - cLen * 0.48, 0.128 * S);
  carcassOffset.add(ribCore);
  ribCoreGeo.dispose();

  for (let ri = 0; ri < 4; ri++) {
    const ry = cTop - cLen * (0.28 + ri * 0.115);
    const rw = (0.145 - Math.abs(ri - 1.5) * 0.014) * S;
    const ribPts = [
      [-rw, ry + 0.012 * S, 0.082 * S],
      [-rw * 0.48, ry, 0.148 * S],
      [0, ry - 0.008 * S, 0.156 * S],
      [rw * 0.48, ry, 0.148 * S],
      [rw, ry + 0.012 * S, 0.082 * S]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.009 * S, 0.014 * S, 0.015 * S, 0.014 * S, 0.009 * S], 12, 8);
    const ribMesh = makeMesh(`carcass_rib_${ri + 1}`, ribGeo, matBone);
    carcassOffset.add(ribMesh);
    ribGeo.dispose();
  }

  // Twin Upper Hind-Leg Haunches + Exposed Hock Bones hooked to Gambrel
  const hockBoneGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0.006 * S], [0.020 * S, 0.032 * S],
    [0.016 * S, 0.095 * S], [0.024 * S, 0.125 * S], [0, 0.138 * S]
  ], 10);
  const haunchGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0.04 * S], [0.098 * S, 0.13 * S],
    [0.068 * S, 0.22 * S], [0.034 * S, 0.27 * S], [0, 0.28 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const haunch = makeMesh(`carcass_haunch_${tag}`, haunchGeo, matMeat);
    haunch.position.set(sx * 0.095 * S, cTop - 0.19 * S, -0.005 * S);
    haunch.rotation.z = -sx * 0.24;
    carcassOffset.add(haunch);

    const hockBone = makeMesh(`carcass_hock_bone_${tag}`, hockBoneGeo, matBone);
    hockBone.position.set(sx * (L.gambrelHalfW - 0.018 * S), L.gambrelY - 0.12 * S, 0);
    hockBone.rotation.z = -sx * 0.16;
    carcassOffset.add(hockBone);
  }
  hockBoneGeo.dispose(); haunchGeo.dispose();

  // Lower Exposed Shank Bone
  const shankGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0.012 * S], [0.018 * S, 0.048 * S],
    [0.022 * S, 0.12 * S], [0.028 * S, 0.15 * S], [0, 0.16 * S]
  ], 10);
  const shankBone = makeMesh('carcass_lower_shank_bone', shankGeo, matBone);
  shankBone.position.set(0, cTop - cLen - 0.095 * S, -0.008 * S);
  carcassOffset.add(shankBone);
  shankGeo.dispose();

  // Butcher's Hemp Twine Bindings (Circumferential Closed Straps)
  const twineSpecs = [
    { frac: 0.24, rx: 0.208 * S, rz: 0.152 * S, cz: 0.010 * S },
    { frac: 0.50, rx: 0.212 * S, rz: 0.158 * S, cz: 0.012 * S },
    { frac: 0.74, rx: 0.172 * S, rz: 0.132 * S, cz: 0.004 * S }
  ];
  for (const [ti, ts] of twineSpecs.entries()) {
    const ty = cTop - cLen * ts.frac;
    const loopPts = [];
    const segs = 16;
    for (let k = 0; k < segs; k++) {
      const a = (k / segs) * Math.PI * 2;
      loopPts.push([Math.cos(a) * ts.rx, ty, ts.cz + Math.sin(a) * ts.rz]);
    }
    const twineGeo = makeTaperedTube(loopPts, 0.008 * S, 20, 6, { closed: true, profile: 'strap', aspect: 1.5 });
    const twine = makeMesh(`carcass_twine_${ti + 1}`, twineGeo, matTwine);
    carcassOffset.add(twine);
    twineGeo.dispose();
  }

  // Hanging Butcher Grade Tag with 256px Decal
  const tagW = 0.105 * S;
  const tagH = 0.125 * S;
  const tagGeo = makeRoundedBox(tagW, tagH, 0.012 * S, 0.004 * S, 1, 2.6);
  const gradeTag = markNamedPart(makeMesh('butcher_grade_tag', tagGeo, matWood));
  gradeTag.position.set(L.gambrelHalfW * 0.72, L.gambrelY - 0.115 * S, 0.092 * S);
  gradeTag.rotation.set(0.06, 0.18, -0.08);
  carcassOffset.add(gradeTag);
  tagGeo.dispose();

  makeStrutBetween(
    'grade_tag_cord',
    [L.gambrelHalfW * 0.72, L.gambrelY - 0.025 * S, 0.010 * S],
    [L.gambrelHalfW * 0.72, L.gambrelY - 0.058 * S, 0.092 * S],
    0.004 * S, matTwine, { embed: 0.006 * S, radialSeg: 6, parent: carcassOffset }
  );

  mountSurfaceDecal('grade_tag_stamp', gradeTag, matTagDecal, [tagW * 0.88, tagH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: carcassOffset
  });

  // 4. Sliding Drip & Salt Tray (Mandatory Prismatic Joint)
  const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.trayY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.34 * S] },
    defaultOpenRatio: Math.abs(swingAmount) * 0.7
  }));
  const trayOffset = makeOffsetGroup(trayPivot, 'drawer_tray_offset', { rot: [0, 0, 0], pos: [0, 0, L.slideDist] });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.036 * S, L.trayH * 0.68, 0.010 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('drip_tray_basin', trayGeo, matWoodDark));
  trayOffset.add(trayMesh);
  trayGeo.dispose();

  const saltGeo = makeRoundedBox(L.trayW - 0.092 * S, 0.024 * S, L.trayD - 0.092 * S, 0.006 * S, 1, 2.4);
  const saltBed = makeMesh('drip_tray_salt_bed', saltGeo, matSalt);
  saltBed.position.set(0, -L.trayH * 0.14, 0);
  trayOffset.add(saltBed);
  saltGeo.dispose();

  const trayCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.010 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tc = makeMesh(`tray_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, trayCornerGeo, matIron);
      tc.position.set(sx * (L.trayW * 0.5 - 0.010 * S), 0, sz * (L.trayD * 0.5 - 0.010 * S));
      trayOffset.add(tc);
    }
  }
  trayCornerGeo.dispose();

  const handlePts = [
    [-0.085 * S, 0, L.trayD * 0.5 - 0.008 * S],
    [-0.075 * S, 0, L.trayD * 0.5 + 0.042 * S],
    [0.075 * S, 0, L.trayD * 0.5 + 0.042 * S],
    [0.085 * S, 0, L.trayD * 0.5 - 0.008 * S]
  ];
  const trayHandleGeo = makeTaperedTube(handlePts, 0.011 * S, 14, 8);
  const trayHandle = makeMesh('drip_tray_handle', trayHandleGeo, matBrass);
  trayOffset.add(trayHandle);
  trayHandleGeo.dispose();

  // 5. Hoist Ratchet & Release Lever (Mandatory Hinge Joint on Right Post)
  const hoistX = -L.postX - L.postW * 0.5 - 0.016 * S;
  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.16 * S, 0.12 * S, 0.008 * S, 1, 2.6));
  const hoistHousing = markNamedPart(makeMesh('hoist_ratchet_housing', housingGeo, matIron));
  hoistHousing.position.set(hoistX, L.leverY, 0);
  animGroup.add(hoistHousing);
  housingGeo.dispose();

  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, 0.056 * S, 0.040 * S, 0.45), 0.024 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }));
  const ratchetCog = makeMesh('hoist_ratchet_cog', cogGeo, matBrass);
  ratchetCog.position.set(hoistX - 0.022 * S, L.leverY, 0);
  animGroup.add(ratchetCog);
  cogGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [hoistX - 0.036 * S, L.leverY, 0], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 35] },
    defaultOpenRatio: Math.max(0, swingAmount)
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-swingAmount * 0.35, 0, 0] });

  makeStrutBetween(
    'hoist_lever_arm',
    [0, 0, 0],
    [-0.022 * S, 0.24 * S, 0.12 * S],
    [0.013 * S, 0.010 * S], matIron, { embed: 0.010 * S, radialSeg: 8, parent: leverOffset }
  );
  const knobGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0.008 * S], [0.026 * S, 0.038 * S],
    [0.024 * S, 0.072 * S], [0.014 * S, 0.092 * S], [0, 0.098 * S]
  ], 12);
  const leverKnob = markNamedPart(makeMesh('hoist_lever_grip', knobGeo, matGrip));
  leverKnob.position.set(-0.022 * S, 0.23 * S, 0.115 * S);
  leverKnob.rotation.x = 0.42;
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // 6. Hanging Butcher Lantern (Right Beam Overhang — Night Emissive Focal Point)
  const lantX = -L.postX - 0.145 * S;
  const lantTopY = L.beamY - L.beamH * 0.5;
  const lantY = lantTopY - 0.24 * S;

  makeStrutBetween(
    'lantern_chain_link',
    [lantX, lantTopY + 0.015 * S, 0],
    [lantX, lantY + 0.095 * S, 0],
    0.007 * S, matIron, { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
  );

  const lantCapGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0.006 * S], [0.056 * S, 0.032 * S],
    [0.026 * S, 0.058 * S], [0.018 * S, 0.076 * S], [0, 0.082 * S]
  ], 10);
  const lantCap = markNamedPart(makeMesh('butcher_lantern_cap', lantCapGeo, matBrass));
  lantCap.position.set(lantX, lantY + 0.058 * S, 0);
  animGroup.add(lantCap);
  lantCapGeo.dispose();

  const lantBaseGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0.006 * S], [0.062 * S, 0.022 * S], [0.056 * S, 0.036 * S], [0, 0.038 * S]
  ], 10);
  const lantBase = makeMesh('butcher_lantern_base', lantBaseGeo, matIron);
  lantBase.position.set(lantX, lantY - 0.088 * S, 0);
  animGroup.add(lantBase);
  lantBaseGeo.dispose();

  const lantGlassGeo = new THREE.CylinderGeometry(0.052 * S, 0.046 * S, 0.115 * S, 10);
  const lantGlass = makeMesh('butcher_lantern_glass', lantGlassGeo, matGlass, false);
  lantGlass.position.set(lantX, lantY, 0);
  animGroup.add(lantGlass);
  lantGlassGeo.dispose();

  const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
  const lantFlame = markNamedPart(makeMesh('butcher_lantern_flame', flameGeo, matLanternGlow, false));
  lantFlame.position.set(lantX, lantY - 0.006 * S, 0);
  lantFlame.scale.set(0.85, 1.45, 0.85);
  animGroup.add(lantFlame);
  flameGeo.dispose();

  // 7. Optional Side Cleaver & Hanging Sausage Rack (`hasSideRack` Structure Knob)
  if (L.hasSideRack) {
    const sideX = L.postX + L.postW * 0.5;
    const rackBarY = Math.min(1.48 * S, L.frameH * 0.68);
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.034 * S, 0.034 * S, 0.006 * S, 1, 2.6));
    const sideBar = markNamedPart(makeMesh('side_tool_bar', barGeo, matIron));
    sideBar.position.set(sideX + 0.11 * S, rackBarY, 0);
    animGroup.add(sideBar);
    barGeo.dispose();

    makeStrutBetween(
      'side_bar_brace',
      [sideX - 0.015 * S, rackBarY - 0.16 * S, 0],
      [sideX + 0.16 * S, rackBarY - 0.010 * S, 0],
      0.012 * S, matIron, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );

    // Stylized Hanging Butcher Cleaver
    const clvX = sideX + 0.095 * S;
    const clvTopY = rackBarY - 0.03 * S;
    const bladePts = [
      [-0.055 * S, 0], [0.055 * S, 0], [0.062 * S, -0.19 * S], [-0.048 * S, -0.205 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    const cleaverBlade = markNamedPart(makeMesh('hanging_cleaver_blade', bladeGeo, matSteel));
    cleaverBlade.position.set(clvX, clvTopY - 0.12 * S, 0.018 * S);
    cleaverBlade.rotation.z = (rand() - 0.5) * 0.05;
    animGroup.add(cleaverBlade);
    bladeGeo.dispose();

    const clvHandleGeo = makeRoundedBox(0.032 * S, 0.125 * S, 0.024 * S, 0.008 * S, 1, 2.4);
    const cleaverHandle = makeMesh('hanging_cleaver_handle', clvHandleGeo, matWoodDark);
    cleaverHandle.position.set(clvX - 0.022 * S, clvTopY - 0.065 * S, 0.018 * S);
    animGroup.add(cleaverHandle);
    clvHandleGeo.dispose();

    const clvHook = makeMesh('cleaver_hang_ring', new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12), matBrass);
    clvHook.position.set(clvX - 0.022 * S, rackBarY - 0.014 * S, 0.018 * S);
    animGroup.add(clvHook);

    // Hanging Sausage Links
    const sausX = sideX + 0.195 * S;
    const linkGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0.012 * S], [0.028 * S, 0.045 * S],
      [0.028 * S, 0.095 * S], [0.014 * S, 0.128 * S], [0, 0.14 * S]
    ], 10);
    for (let si = 0; si < 3; si++) {
      const link = makeMesh(`hanging_sausage_${si + 1}`, linkGeo, matSausage);
      link.position.set(sausX + (si % 2 === 0 ? -0.008 : 0.008) * S, rackBarY - 0.165 * S - si * 0.132 * S, 0);
      link.rotation.z = (si % 2 === 0 ? 0.14 : -0.14) + (rand() - 0.5) * 0.04;
      animGroup.add(link);
    }
    linkGeo.dispose();
  }

  rivetGeo.dispose();

  // 8. Standard Sockets & Colliders
  addSocket('interior_socket', trayOffset, [0, 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.beamY + L.beamH * 0.5 + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.postX + L.postW * 0.5 + 0.10 * S, Math.min(1.48 * S, L.frameH * 0.68), 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_butcher_rack_main',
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