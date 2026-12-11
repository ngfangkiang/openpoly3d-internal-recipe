// Asset: ballerina_music_box | Pack: holiday | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'ballerina_music_box',
  name: 'Ballerina Music Box',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'rotary_turntable', 'customizable_colorway'],
  sceneTags: ['holiday', 'music_box', 'ballerina', 'keepsake', 'jewelry_box', 'prop', 'gift'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside velvet jewelry compartment for rings, gems, or small keepsake pickups',
    top_stack: 'Top center of lid for stacking ribbons, cards, or small decorative props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rose_ivory',
      options: ['rose_ivory', 'royal_walnut', 'midnight_starlight']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.44,
      max: 0.68,
      step: 0.04
    },
    hasDrawer: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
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
      label: 'Rose Ivory Ballerina Box',
      values: { colorway: 'rose_ivory', accentColor: '', boxWidth: 0.54, hasDrawer: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Keepsake Casket',
      values: { colorway: 'royal_walnut', accentColor: '', boxWidth: 0.44, hasDrawer: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Heirloom Jewelry Box',
      values: { colorway: 'royal_walnut', accentColor: '', boxWidth: 0.68, hasDrawer: true, openAmount: 0.95, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Starlight Lullaby Glow',
      values: { colorway: 'midnight_starlight', accentColor: '#00E5FF', boxWidth: 0.58, hasDrawer: true, openAmount: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Slim Music Case',
      values: { colorway: 'rose_ivory', accentColor: '#FF9E2C', boxWidth: 0.64, hasDrawer: false, openAmount: 0.70, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'holiday_snow_globe',
    'vintage_pocket_watch',
    'velvet_ring_casket',
    'brass_windup_carousel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeVinylHead, makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rose_ivory', 'royal_walnut', 'midnight_starlight'], 'rose_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.44, 0.68, 0.54);
  const hasDrawer = options.hasDrawer !== undefined ? Boolean(options.hasDrawer) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasDrawer, openAmount, nightMode, scale: scaleVal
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
    rose_ivory: {
      body: '#E8C5C8',
      plinth: '#CFA2A8',
      velvet: '#8E2942',
      brass: '#D8A94E',
      steel: '#C4CDD6',
      tutu: '#F7D6E0',
      bodice: '#D95D82',
      hair: '#5A3A28',
      skin: '#F6CDB4',
      gem: '#FF4F8B',
      decalBg: '#D8A8AE',
      decalInk: '#FFF5E8'
    },
    royal_walnut: {
      body: '#7A4C2C',
      plinth: '#59351E',
      velvet: '#6E1E2B',
      brass: '#E2B454',
      steel: '#BFC8D2',
      tutu: '#FFF2DC',
      bodice: '#C93B4B',
      hair: '#3E271C',
      skin: '#F4C6A8',
      gem: '#FF9E2C',
      decalBg: '#5C371E',
      decalInk: '#F4D28A'
    },
    midnight_starlight: {
      body: '#2C3A5C',
      plinth: '#1E2842',
      velvet: '#3A2458',
      brass: '#D9B866',
      steel: '#C6D4E4',
      tutu: '#DCEBFF',
      bodice: '#4A6FD6',
      hair: '#242A44',
      skin: '#F5CCB4',
      gem: '#00E5FF',
      decalBg: '#222E4B',
      decalInk: '#C4E4FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rose_ivory;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseD = Math.max(0.34 * S, boxWidth * 0.72 * S);
  const footH = 0.036 * S;
  const plinthH = 0.026 * S;
  const drawerBayH = hasDrawer ? 0.072 * S : 0.0;
  const upperBoxH = 0.190 * S;
  const baseH = upperBoxH;
  const lowerStartY = footH + plinthH;
  const upperStartY = lowerStartY + drawerBayH;
  const lidHingeY = upperStartY + upperBoxH;
  const lidHingeZ = -baseD * 0.5;
  const lidH = 0.058 * S;
  const archH = 0.048 * S;
  const wallT = 0.032 * S;
  const recessDepth = upperBoxH * 0.78;
  const floorY = upperStartY + (upperBoxH - recessDepth);
  const innerW = baseW - wallT * 2.0;
  const innerD = baseD - wallT * 2.0;
  const stageZ = -innerD * 0.08;
  const rStage = Math.min(innerW * 0.21, innerD * 0.34);
  const stageTopY = floorY + 0.016 * S;
  const keyY = upperStartY + upperBoxH * 0.48;
  const drawerSlideMax = baseD * 0.36;

  const L = strictLayout({
    S, baseW, baseD, footH, plinthH, drawerBayH, upperBoxH, baseH,
    lowerStartY, upperStartY, lidHingeY, lidHingeZ, lidH, archH,
    wallT, recessDepth, floorY, innerW, innerD, stageZ, rStage, stageTopY,
    keyY, drawerSlideMax, hasDrawer
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_box_body', 'wood_natural', {
    color: pal.body, roughness: 0.64, metalness: 0.03, weathering: 'none'
  });
  const matPlinth = makeMat('mat_box_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.70, metalness: 0.03, weathering: 'none'
  });
  const matVelvet = makeMat('mat_box_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_box_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_box_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matMirror = makeMat('mat_box_mirror', 'glass_clear', {
    color: '#DDE8F2', roughness: 0.08, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGlass = makeMat('mat_box_glass', 'glass_clear', {
    color: '#B8E4F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matSkin = makeMat('mat_ballerina_skin', 'organic_skin', {
    color: pal.skin, roughness: 0.44, metalness: 0.02
  });
  const matTutu = makeMat('mat_ballerina_tutu', 'cloth_accent', {
    color: pal.tutu, roughness: 0.58, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matBodice = makeMat('mat_ballerina_bodice', 'cloth_accent', {
    color: pal.bodice, roughness: 0.48, metalness: 0.06
  });
  const matHair = makeMat('mat_ballerina_hair', 'secondary_trim', {
    color: pal.hair, roughness: 0.50, metalness: 0.04
  });
  const matPearl = makeMat('mat_box_pearl', 'secondary_trim', {
    color: '#FFF9F0', roughness: 0.18, metalness: 0.14
  });
  const matGem = makeMat('mat_box_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rose_ivory;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_box_body) matByName.mat_box_body.color.set(p.body);
    if (matByName.mat_box_plinth) matByName.mat_box_plinth.color.set(p.plinth);
    if (matByName.mat_box_velvet) matByName.mat_box_velvet.color.set(p.velvet);
    if (matByName.mat_box_brass) matByName.mat_box_brass.color.set(p.brass);
    if (matByName.mat_box_steel) matByName.mat_box_steel.color.set(p.steel);
    if (matByName.mat_ballerina_tutu) matByName.mat_ballerina_tutu.color.set(p.tutu);
    if (matByName.mat_ballerina_bodice) matByName.mat_ballerina_bodice.color.set(p.bodice);
    if (matByName.mat_ballerina_hair) matByName.mat_ballerina_hair.color.set(p.hair);
    if (matByName.mat_ballerina_skin) matByName.mat_ballerina_skin.color.set(p.skin);
    if (matByName.mat_box_gem) {
      matByName.mat_box_gem.color.set(gHex);
      setDayEmissive(matByName.mat_box_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_box_gem, gHex, 1.45);
    }
  });

  // 1. Turned Bun Feet & Molded Base Plinth
  const rFoot = 0.028 * S;
  const footGeo = makeLatheProfile([
    [0, 0],
    [rFoot * 0.56, 0],
    [rFoot * 0.96, L.footH * 0.36],
    [rFoot * 0.88, L.footH * 0.72],
    [rFoot * 0.62, L.footH * 0.92],
    [rFoot * 0.72, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`box_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), 0, sz * (L.baseD * 0.5 - 0.044 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW + 0.026 * S, L.plinthH, L.baseD + 0.026 * S, 0.010 * S, 2, smoothVal
  ));
  const plinthMesh = markNamedPart(makeMesh('box_base_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Optional Lower Keepsake Drawer Housing & Sliding Drawer
  if (L.hasDrawer) {
    const housingGeo = makeRecessedPanel(
      L.baseW, L.drawerBayH, L.baseD, 0.024 * S, L.baseD * 0.82, 0.008 * S, { face: '+z' }
    );
    const housingMesh = markNamedPart(makeMesh('box_drawer_housing', housingGeo, matBody));
    housingMesh.position.set(0, L.lowerStartY + L.drawerBayH * 0.5, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    const dividerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.baseW + 0.014 * S, 0.012 * S, L.baseD + 0.014 * S, 0.004 * S, 1, 2.4
    ));
    const dividerTrim = makeMesh('box_drawer_divider_trim', dividerTrimGeo, matBrass);
    dividerTrim.position.set(0, L.upperStartY, 0);
    animGroup.add(dividerTrim);
    dividerTrimGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_pivot', animGroup, [0, L.lowerStartY + L.drawerBayH * 0.5, 0], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      order: 'XYZ',
      axes: ['z'],
      slideAxis: [0, 0, 1],
      limitsMeters: { z: [0, L.drawerSlideMax] },
      defaultOpenRatio: openAmount * 0.35
    }));
    const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', {
      rot: [0, 0, 0],
      pos: [0, 0, openAmount * 0.35 * L.drawerSlideMax]
    });

    const dW = L.baseW - 0.056 * S;
    const dH = L.drawerBayH - 0.016 * S;
    const dD = L.baseD * 0.78;
    const drawerTrayGeo = makeRecessedPanel(dW, dH, dD, 0.014 * S, dH * 0.72, 0.005 * S, { upAxis: '+y' });
    const drawerTray = markNamedPart(makeMesh('keepsake_drawer_tray', drawerTrayGeo, matPlinth));
    drawerTray.position.set(0, 0, L.baseD * 0.5 - dD * 0.5 - 0.012 * S);
    drawerOffset.add(drawerTray);
    drawerTrayGeo.dispose();

    const drawerVelvetGeo = makeRoundedBox(dW - 0.032 * S, 0.008 * S, dD - 0.032 * S, 0.003 * S, 1, 2.2);
    const drawerVelvet = makeMesh('keepsake_drawer_velvet', drawerVelvetGeo, matVelvet);
    drawerVelvet.position.set(0, -dH * 0.24, L.baseD * 0.5 - dD * 0.5 - 0.012 * S);
    drawerOffset.add(drawerVelvet);
    drawerVelvetGeo.dispose();

    const faceW = L.baseW - 0.044 * S;
    const faceH = L.drawerBayH - 0.012 * S;
    const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(faceW, faceH, 0.020 * S, 0.006 * S, 2, smoothVal));
    const drawerFace = makeMesh('keepsake_drawer_front', drawerFaceGeo, matBody);
    drawerFace.position.set(0, 0, L.baseD * 0.5 - 0.004 * S);
    drawerOffset.add(drawerFace);
    drawerFaceGeo.dispose();

    const pullPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.036 * S, 0.014 * S], [0.036 * S, 0.014 * S],
      [0.028 * S, -0.014 * S], [-0.028 * S, -0.014 * S]
    ], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
    const pullPlate = makeMesh('drawer_pull_plate', pullPlateGeo, matBrass);
    pullPlate.position.set(0, 0, L.baseD * 0.5 + 0.008 * S);
    drawerOffset.add(pullPlate);
    pullPlateGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0], [0.006 * S, 0], [0.005 * S, 0.010 * S],
      [0.013 * S, 0.016 * S], [0.012 * S, 0.024 * S], [0, 0.026 * S]
    ], 12);
    const drawerKnob = makeMesh('drawer_pull_knob', knobGeo, matBrass);
    drawerKnob.rotation.x = Math.PI * 0.5;
    drawerKnob.position.set(0, 0, L.baseD * 0.5 + 0.009 * S);
    drawerOffset.add(drawerKnob);
    knobGeo.dispose();
  }

  // 3. Upper Hollow Music Box Body & Corner Filigree
  const bodyGeo = makeRecessedPanel(
    L.baseW, L.upperBoxH, L.baseD, L.wallT, L.recessDepth, 0.012 * S, { upAxis: '+y' }
  );
  const bodyMesh = markNamedPart(makeMesh('music_box_base', bodyGeo, matBody));
  bodyMesh.position.set(0, L.upperStartY + L.upperBoxH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.030 * S, L.upperBoxH + 0.006 * S, 0.030 * S, 0.008 * S, 1, 2.8
  ));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`box_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.upperStartY + L.upperBoxH * 0.5, sz * (L.baseD * 0.5 - 0.008 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`box_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.upperStartY + L.upperBoxH * 0.80, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Front Sculpted Clasp Escutcheon & Glowing Gem Affordance
  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.044 * S, 0.028 * S], [0.044 * S, 0.028 * S],
    [0.034 * S, -0.024 * S], [0, -0.046 * S], [-0.034 * S, -0.024 * S]
  ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const escutcheon = markNamedPart(makeMesh('box_front_clasp_plate', escGeo, matBrass));
  escutcheon.position.set(0, L.lidHingeY - 0.036 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(escutcheon);
  escGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const claspGem = markNamedPart(makeMesh('box_clasp_gem', claspGemGeo, matGem, false));
  claspGem.position.set(0, L.lidHingeY - 0.034 * S, L.baseD * 0.5 + 0.018 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  // 4. Interior Velvet Lining, Compartments, Musical Movement & Ring Rolls
  const velvetFloorGeo = makeRoundedBox(L.innerW - 0.006 * S, 0.012 * S, L.innerD - 0.006 * S, 0.004 * S, 1, 2.2);
  const velvetFloor = makeMesh('interior_velvet_floor', velvetFloorGeo, matVelvet);
  velvetFloor.position.set(0, L.floorY + 0.005 * S, 0);
  animGroup.add(velvetFloor);
  velvetFloorGeo.dispose();

  const divX = L.rStage + 0.026 * S;
  const divH = L.recessDepth * 0.58;
  const divGeo = makeRoundedBox(0.012 * S, divH, L.innerD - 0.010 * S, 0.004 * S, 1, 2.2);
  for (const [dTag, dx] of [['l', divX], ['r', -divX]]) {
    const divMesh = makeMesh(`interior_divider_${dTag}`, divGeo, matVelvet);
    divMesh.position.set(dx, L.floorY + divH * 0.5, 0);
    animGroup.add(divMesh);
  }
  divGeo.dispose();

  // Center Gilded Turntable Stage Ring
  const stageRimGeo = makeLatheProfile([
    [0, 0],
    [L.rStage + 0.010 * S, 0],
    [L.rStage + 0.012 * S, 0.014 * S],
    [L.rStage * 0.94, 0.018 * S],
    [L.rStage * 0.88, 0.014 * S],
    [0, 0.014 * S]
  ], 24);
  const stageRim = markNamedPart(makeMesh('turntable_stage_rim', stageRimGeo, matBrass));
  stageRim.position.set(0, L.floorY + 0.006 * S, L.stageZ);
  animGroup.add(stageRim);
  stageRimGeo.dispose();

  // Left Bay (+X): Visible Brass Musical Movement (Pinned Drum + Comb + Cog + Glass Cover)
  const leftBayCenterX = (divX + L.innerW * 0.5) * 0.5;
  const bayW = Math.max(0.075 * S, L.innerW * 0.5 - divX - 0.014 * S);
  const mechBaseY = L.floorY + 0.016 * S;

  const mechPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(bayW * 0.88, 0.012 * S, L.innerD * 0.78, 0.004 * S, 1, 2.4));
  const mechPlate = markNamedPart(makeMesh('music_movement_plate', mechPlateGeo, matBrass));
  mechPlate.position.set(leftBayCenterX, mechBaseY, 0);
  animGroup.add(mechPlate);
  mechPlateGeo.dispose();

  const rDrum = Math.min(0.024 * S, bayW * 0.26);
  const drumLen = L.innerD * 0.44;
  const drumGeo = makeLatheProfile([
    [0, -drumLen * 0.5],
    [rDrum, -drumLen * 0.5],
    [rDrum, drumLen * 0.5],
    [0, drumLen * 0.5]
  ], 18);
  const drumMesh = markNamedPart(makeMesh('music_pinned_drum', drumGeo, matBrass));
  drumMesh.rotation.x = Math.PI * 0.5;
  drumMesh.position.set(leftBayCenterX - bayW * 0.14, mechBaseY + rDrum + 0.008 * S, -L.innerD * 0.06);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const combBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(bayW * 0.26, 0.016 * S, drumLen * 0.96, 0.003 * S, 1, 2.6));
  const combBase = makeMesh('music_steel_comb', combBaseGeo, matSteel);
  combBase.position.set(leftBayCenterX + bayW * 0.22, mechBaseY + 0.016 * S, -L.innerD * 0.06);
  animGroup.add(combBase);
  combBaseGeo.dispose();

  const toothGeo = makeRoundedBox(bayW * 0.24, 0.004 * S, 0.007 * S, 0.0015 * S, 1, 2.2);
  for (let ti = 0; ti < 7; ti++) {
    const tz = -drumLen * 0.36 + (ti / 6) * (drumLen * 0.72);
    const tooth = makeMesh(`music_comb_tooth_${ti + 1}`, toothGeo, matSteel);
    tooth.position.set(leftBayCenterX + bayW * 0.08, mechBaseY + 0.022 * S, -L.innerD * 0.06 + tz);
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  const cogPts = makeCogPoints(10, Math.min(0.022 * S, bayW * 0.24), Math.min(0.015 * S, bayW * 0.16), 0.45);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.008 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }));
  const cogMesh = makeMesh('music_governor_gear', cogGeo, matBrass);
  cogMesh.position.set(leftBayCenterX, mechBaseY + 0.016 * S, L.innerD * 0.24);
  animGroup.add(cogMesh);
  cogGeo.dispose();

  const glassCoverGeo = makeRoundedBox(bayW * 0.94, 0.006 * S, L.innerD * 0.86, 0.002 * S, 1, 2.2);
  const glassCover = makeMesh('music_movement_glass', glassCoverGeo, matGlass, false);
  glassCover.position.set(leftBayCenterX, L.floorY + divH * 0.86, 0);
  animGroup.add(glassCover);
  glassCoverGeo.dispose();

  // Right Bay (-X): Velvet Ring Rolls & Keepsake Ring
  const rightBayCenterX = -(divX + L.innerW * 0.5) * 0.5;
  const rollGeo = makeRoundedBox(bayW * 0.86, 0.028 * S, L.innerD * 0.24, 0.011 * S, 2, 2.15);
  for (let ri = 0; ri < 3; ri++) {
    const rz = -L.innerD * 0.26 + ri * (L.innerD * 0.26);
    const roll = makeMesh(`velvet_ring_roll_${ri + 1}`, rollGeo, matVelvet);
    roll.position.set(rightBayCenterX, L.floorY + 0.022 * S, rz);
    animGroup.add(roll);
  }
  rollGeo.dispose();

  const keepsakeRing = makeMesh('keepsake_gold_ring', new THREE.TorusGeometry(0.015 * S, 0.0038 * S, 8, 16), matBrass);
  keepsakeRing.position.set(rightBayCenterX, L.floorY + 0.044 * S, -L.innerD * 0.13);
  keepsakeRing.rotation.y = 0.25;
  animGroup.add(keepsakeRing);

  const keepsakePearl = makeMesh('keepsake_pearl_stud', new THREE.SphereGeometry(0.009 * S, 10, 8), matPearl);
  keepsakePearl.position.set(rightBayCenterX + bayW * 0.14, L.floorY + 0.040 * S, L.innerD * 0.13);
  animGroup.add(keepsakePearl);

  // 5. Rotating Ballerina Figurine (`ballerina_pivot`)
  const ballerinaPivot = markNamedPart(mountPivotAtLocal('ballerina_pivot', animGroup, [0, L.stageTopY, L.stageZ], {
    role: 'turntable_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y' }
  }));

  const figH = 0.185 * S;
  const pedGeo = makeLatheProfile([
    [0, 0],
    [L.rStage * 0.72, 0],
    [L.rStage * 0.70, 0.008 * S],
    [L.rStage * 0.52, 0.014 * S],
    [0, 0.014 * S]
  ], 18);
  const pedMesh = makeMesh('ballerina_pedestal', pedGeo, matPearl);
  ballerinaPivot.add(pedMesh);
  pedGeo.dispose();

  // Standing En-Pointe Leg & Raised Passé Leg
  const standLegGeo = makeTaperedTube([
    [0.002 * S, 0.010 * S, 0],
    [0.004 * S, figH * 0.24, 0.002 * S],
    [0.007 * S, figH * 0.45, 0]
  ], [0.0048 * S, 0.0068 * S, 0.0092 * S], 10, 8);
  const standLeg = makeMesh('ballerina_leg_stand', standLegGeo, matSkin);
  ballerinaPivot.add(standLeg);
  standLegGeo.dispose();

  const bentLegGeo = makeTaperedTube([
    [-0.007 * S, figH * 0.44, 0],
    [-0.024 * S, figH * 0.30, 0.014 * S],
    [-0.004 * S, figH * 0.20, 0.004 * S]
  ], [0.0088 * S, 0.0068 * S, 0.0046 * S], 10, 8);
  const bentLeg = makeMesh('ballerina_leg_pose', bentLegGeo, matSkin);
  ballerinaPivot.add(bentLeg);
  bentLegGeo.dispose();

  const shoeGeo = makeSmoothBlob(0.007 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.85, scaleY: 1.3, scaleZ: 1.25, seed: 3 });
  const shoeStand = makeMesh('ballerina_shoe_l', shoeGeo, matBodice);
  shoeStand.position.set(0.002 * S, 0.014 * S, 0.002 * S);
  ballerinaPivot.add(shoeStand);
  const shoePose = makeMesh('ballerina_shoe_r', shoeGeo, matBodice);
  shoePose.position.set(-0.004 * S, figH * 0.195, 0.005 * S);
  ballerinaPivot.add(shoePose);
  shoeGeo.dispose();

  // Layered Bell Tutu Skirt
  const tutuY = figH * 0.45;
  const tutuMainGeo = makeLatheProfile([
    [0, tutuY - 0.008 * S],
    [0.048 * S, tutuY - 0.012 * S],
    [0.044 * S, tutuY + 0.002 * S],
    [0.014 * S, tutuY + 0.016 * S],
    [0, tutuY + 0.016 * S]
  ], 20);
  const tutuMain = markNamedPart(makeMesh('ballerina_tutu_skirt', tutuMainGeo, matTutu));
  ballerinaPivot.add(tutuMain);
  tutuMainGeo.dispose();

  const tutuTopGeo = makeLatheProfile([
    [0, tutuY + 0.004 * S],
    [0.036 * S, tutuY + 0.004 * S],
    [0.032 * S, tutuY + 0.012 * S],
    [0.014 * S, tutuY + 0.022 * S],
    [0, tutuY + 0.022 * S]
  ], 16);
  const tutuTop = makeMesh('ballerina_tutu_ruffle', tutuTopGeo, matPearl);
  ballerinaPivot.add(tutuTop);
  tutuTopGeo.dispose();

  // Sculpted Bodice Torso & Neck
  const bodiceGeo = makeLatheProfile([
    [0, tutuY + 0.010 * S],
    [0.012 * S, tutuY + 0.014 * S],
    [0.016 * S, tutuY + 0.036 * S],
    [0.013 * S, tutuY + 0.052 * S],
    [0.006 * S, tutuY + 0.058 * S],
    [0, tutuY + 0.058 * S]
  ], 14);
  const bodice = markNamedPart(makeMesh('ballerina_bodice', bodiceGeo, matBodice));
  ballerinaPivot.add(bodice);
  bodiceGeo.dispose();

  // Graceful Fifth-Position Raised Arms
  const shoulderY = tutuY + 0.046 * S;
  for (const sx of [-1, 1]) {
    const armGeo = makeTaperedTube([
      [sx * 0.012 * S, shoulderY, 0],
      [sx * 0.032 * S, shoulderY + 0.026 * S, 0.006 * S],
      [sx * 0.024 * S, shoulderY + 0.058 * S, 0.010 * S],
      [sx * 0.005 * S, shoulderY + 0.072 * S, 0.008 * S]
    ], [0.0055 * S, 0.0046 * S, 0.0040 * S, 0.0032 * S], 12, 8);
    const armMesh = makeMesh(`ballerina_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matSkin);
    ballerinaPivot.add(armMesh);
    armGeo.dispose();
  }

  // Vinyl Chibi Head, Hair Bun & Golden Tiara
  const rHead = 0.032 * S;
  const headCenterY = tutuY + 0.072 * S;
  const headGeo = makeVinylHead(rHead, 16);
  const headMesh = markNamedPart(makeMesh('ballerina_head', headGeo, matSkin));
  headMesh.position.set(0, headCenterY, 0.002 * S);
  ballerinaPivot.add(headMesh);
  headGeo.dispose();

  const hairCapGeo = makeSmoothBlob(rHead * 0.56, { wSeg: 12, hSeg: 8, amp: 0.03, scaleX: 1.02, scaleY: 0.94, scaleZ: 1.04, seed: 5 });
  const hairCap = makeMesh('ballerina_hair_cap', hairCapGeo, matHair);
  hairCap.position.set(0, headCenterY + rHead * 0.14, -rHead * 0.10);
  ballerinaPivot.add(hairCap);
  hairCapGeo.dispose();

  const bunGeo = makeSmoothBlob(rHead * 0.30, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 9 });
  const hairBun = makeMesh('ballerina_hair_bun', bunGeo, matHair);
  hairBun.position.set(0, headCenterY + rHead * 0.44, -rHead * 0.24);
  ballerinaPivot.add(hairBun);
  bunGeo.dispose();

  const tiaraRing = makeMesh('ballerina_tiara', new THREE.TorusGeometry(rHead * 0.34, 0.0028 * S, 6, 14, Math.PI), matBrass);
  tiaraRing.position.set(0, headCenterY + rHead * 0.36, rHead * 0.18);
  tiaraRing.rotation.x = -0.35;
  ballerinaPivot.add(tiaraRing);

  const tiaraGem = makeMesh('ballerina_tiara_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0055 * S, 0))), matGem, false);
  tiaraGem.position.set(0, headCenterY + rHead * 0.50, rHead * 0.26);
  ballerinaPivot.add(tiaraGem);

  // 6. Rear Brass Hinges, Maker's Plaque & Rotary Wind-Up Key (`windup_key_pivot`)
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.024 * S], [0.009 * S, -0.024 * S], [0.009 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  for (const [hTag, hx] of [['l', L.baseW * 0.28], ['r', -L.baseW * 0.28]]) {
    const barrel = makeMesh(`rear_hinge_barrel_${hTag}`, hingeBarrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();

  const windupPivot = markNamedPart(mountPivotAtLocal('windup_key_pivot', animGroup, [0, L.keyY, L.lidHingeZ], {
    role: 'windup_key',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'z' }
  }));

  const keyShaftGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.009 * S, -0.022 * S],
    [0.009 * S, 0.026 * S],
    [0.015 * S, 0.032 * S],
    [0, 0.034 * S]
  ], 10);
  const keyShaft = makeMesh('windup_key_shaft', keyShaftGeo, matBrass);
  keyShaft.rotation.x = -Math.PI * 0.5;
  windupPivot.add(keyShaft);
  keyShaftGeo.dispose();

  const keyBowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.008 * S], [0.034 * S, 0.028 * S], [0.044 * S, 0.006 * S],
    [0.034 * S, -0.024 * S], [0, -0.008 * S],
    [-0.034 * S, -0.024 * S], [-0.044 * S, 0.006 * S], [-0.034 * S, 0.028 * S]
  ], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }));
  const keyBow = markNamedPart(makeMesh('windup_key_bow', keyBowGeo, matBrass));
  keyBow.position.set(0, 0, -0.034 * S);
  windupPivot.add(keyBow);
  keyBowGeo.dispose();

  // Rear Maker's Plaque Decal
  const matPlaqueDecal = makeCanvasDecal('mat_box_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B454';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7E0A3';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NOCTURNE OP.9', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('box_rear_plaque', bodyMesh, matPlaqueDecal, [0.16 * S, 0.056 * S], {
    face: '-z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Hinged Hollow Vaulted Lid, Inner Vanity Mirror & Top Inlay Decal (`lid_pivot`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.52, 0, 0]
  });

  const lidGeo = makeVaultedChestBox(
    L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.96, L.archH,
    { hollow: true, wallThickness: 0.022 * S }
  );
  const lidMesh = markNamedPart(makeMesh('music_box_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.032 * S, 0.034 * S, L.lidH + 0.010 * S, L.baseD + 0.016 * S, L.baseD * 0.98 + 0.016 * S, L.archH + 0.008 * S,
    { hollow: true, wallThickness: 0.016 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.34], [2, L.baseW * 0.34]]) {
    const band = makeMesh(`lid_filigree_band_${bIdx}`, bandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const lidClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.048 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const lidClasp = makeMesh('lid_front_clasp', lidClaspGeo, matBrass);
  lidClasp.position.set(0, -0.006 * S, L.baseD + 0.010 * S);
  lidOffset.add(lidClasp);
  lidClaspGeo.dispose();

  // Inner Vanity Mirror (Seated Flush Inside Hollow Lid Ceiling)
  const mirrorW = L.baseW * 0.56;
  const mirrorD = L.baseD * 0.54;
  const mirrorY = L.lidH + L.archH * 0.42;
  const mirrorFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(mirrorW + 0.024 * S, 0.014 * S, mirrorD + 0.024 * S, 0.006 * S, 2, 2.4));
  const mirrorFrame = markNamedPart(makeMesh('lid_mirror_frame', mirrorFrameGeo, matBrass));
  mirrorFrame.position.set(0, mirrorY, L.baseD * 0.5);
  lidOffset.add(mirrorFrame);
  mirrorFrameGeo.dispose();

  const mirrorGlassGeo = makeRoundedBox(mirrorW, 0.008 * S, mirrorD, 0.004 * S, 1, 2.2);
  const mirrorGlass = markNamedPart(makeMesh('lid_vanity_mirror', mirrorGlassGeo, matMirror, false));
  mirrorGlass.position.set(0, mirrorY - 0.007 * S, L.baseD * 0.5);
  lidOffset.add(mirrorGlass);
  mirrorGlassGeo.dispose();

  // Top Lid Floral Star Inlay Decal
  const matLidDecal = makeCanvasDecal('mat_lid_inlay_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B454';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#F7E0A3';
    ctx2d.beginPath();
    const cx = w * 0.5;
    const cy = h * 0.5;
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? Math.min(w, h) * 0.28 : Math.min(w, h) * 0.11;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 192, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('lid_top_inlay', lidMesh, matLidDecal, [L.baseW * 0.44, L.baseD * 0.46], {
    face: '+y',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 8. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [rightBayCenterX, L.floorY + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  const bodyColGroup = makeGroup('col_body_bounds');
  addAutoCollider([plinthMesh, bodyMesh], {
    name: 'col_music_box_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_music_box_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'prop'
  });
  void bodyColGroup;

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