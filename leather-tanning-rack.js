// Asset: leather_tanning_rack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe

export const meta = {
  id: 'leather_tanning_rack',
  name: 'Leather Tanning Rack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'tannery', 'leather', 'medieval', 'survival', 'workshop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front tool ledge for fleshing knives, awls, or tanning supplies',
    top_stack: 'Top timber beam crest for hanging pouches, rags, or small props',
    slot_2: 'Center hide workstation focal point for crafting status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_tannery',
      options: ['oak_tannery', 'nordic_birch', 'dark_hunter']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.98,
      max: 1.58,
      step: 0.06
    },
    hasTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasVatAndLantern: {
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
      label: 'Master Tannery Rack',
      values: { colorway: 'oak_tannery', accentColor: '', rackWidth: 1.28, hasTools: true, hasVatAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Field Camp Rack',
      values: { colorway: 'nordic_birch', accentColor: '', rackWidth: 0.98, hasTools: false, hasVatAndLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Guild Tanner',
      values: { colorway: 'dark_hunter', accentColor: '', rackWidth: 1.58, hasTools: true, hasVatAndLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Tannery',
      values: { colorway: 'oak_tannery', accentColor: '#FF9E2C', rackWidth: 1.34, hasTools: true, hasVatAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Drying Frame',
      values: { colorway: 'nordic_birch', accentColor: '#3FB950', rackWidth: 1.46, hasTools: true, hasVatAndLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'blacksmith_quenching_trough',
    'wooden_workbench_table',
    'rolled_leather_bundle',
    'tannery_drying_barrel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_tannery', 'nordic_birch', 'dark_hunter'], 'oak_tannery');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.98, 1.58, 1.28);
  const hasTools = options.hasTools !== undefined ? Boolean(options.hasTools) : true;
  const hasVatAndLantern = options.hasVatAndLantern !== undefined ? Boolean(options.hasVatAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, hasTools, hasVatAndLantern, nightMode, scale: scaleVal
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
    oak_tannery: {
      wood: '#96653B', woodDark: '#6A4424', hide: '#C88E56', hideRoll: '#8A5630',
      rope: '#C9B182', iron: '#3A414A', brass: '#D4A24C', blade: '#B8C4D0',
      liquid: '#4B2814', flame: '#FF9E2C'
    },
    nordic_birch: {
      wood: '#BA9161', woodDark: '#87623D', hide: '#D6A672', hideRoll: '#9C6D46',
      rope: '#DAC79F', iron: '#454E59', brass: '#C99B4E', blade: '#C2CDD8',
      liquid: '#5A341B', flame: '#FFB347'
    },
    dark_hunter: {
      wood: '#684429', woodDark: '#472D1B', hide: '#A86D3D', hideRoll: '#5C3A22',
      rope: '#B29B72', iron: '#2E343D', brass: '#C6923E', blade: '#AEB9C4',
      liquid: '#361C0E', flame: '#FF8A2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_tannery;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const halfW = rackW * 0.5;
  const skidW = 0.088 * S;
  const skidH = 0.068 * S;
  const skidD = 0.74 * S;
  const legFootZ = skidD * 0.37;
  const topBeamY = 1.46 * S;
  const botBeamY = 0.36 * S;
  const beamThick = 0.072 * S;
  const legThick = 0.068 * S;
  const overhangL = (hasVatAndLantern ? 0.34 : 0.16) * S;
  const overhangR = 0.16 * S;
  const innerHalfW = halfW - 0.078 * S;
  const hideCenterY = (topBeamY + botBeamY) * 0.5;
  const hideW = innerHalfW * 2 * 0.72;
  const hideH = (topBeamY - botBeamY) * 0.74;
  const hideThick = 0.018 * S;
  const rVat = 0.19 * S;
  const vatH = 0.42 * S;
  const vatX = halfW + skidW * 0.5 + rVat + 0.09 * S;
  const vatZ = 0.05 * S;
  const lanternX = -(halfW + overhangL * 0.68);
  const lanternHookY = topBeamY - beamThick * 0.48;
  const shelfY = botBeamY - 0.015 * S;
  const shelfZ = 0.195 * S;
  const shelfD = 0.21 * S;
  const shelfW = Math.min(rackW * 0.68, 0.88 * S);

  const L = strictLayout({
    S, rackW, halfW, skidW, skidH, skidD, legFootZ,
    topBeamY, botBeamY, beamThick, legThick, overhangL, overhangR,
    innerHalfW, hideCenterY, hideW, hideH, hideThick,
    rVat, vatH, vatX, vatZ, lanternX, lanternHookY,
    shelfY, shelfZ, shelfD, shelfW
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.82, metalness: 0.02, weathering: 'subtle'
  });
  const matHide = makeMat('mat_stretched_hide', 'primary_surface', {
    color: pal.hide, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.55, weathering: 'subtle'
  });
  const matHideRoll = makeMat('mat_rolled_hide', 'cloth_accent', {
    color: pal.hideRoll, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.48
  });
  const matRope = makeMat('mat_lashing_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.45
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBlade = makeMat('mat_steel_blade', 'metal_hardware', {
    color: pal.blade, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLiquid = makeMat('mat_tannin_liquid', 'secondary_trim', {
    color: pal.liquid, roughness: 0.12, metalness: 0.08
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.16, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_tannery;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_stretched_hide) matByName.mat_stretched_hide.color.set(p.hide);
    if (matByName.mat_rolled_hide) matByName.mat_rolled_hide.color.set(p.hideRoll);
    if (matByName.mat_lashing_rope) matByName.mat_lashing_rope.color.set(p.rope);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_steel_blade) matByName.mat_steel_blade.color.set(p.blade);
    if (matByName.mat_tannin_liquid) matByName.mat_tannin_liquid.color.set(p.liquid);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.65);
    }
  });

  // 1. Grounded Timber Skids & A-Frame Legs
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.012 * S, 2, smooth, 0.94);
  const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.016 * S, L.skidH * 0.72, 0.072 * S, 0.008 * S, 1, 2.8));
  const legTopY = L.topBeamY + 0.13 * S;
  const legBotY = L.skidH * 0.55;
  const legRise = legTopY - legBotY;
  const legLen = Math.hypot(legRise, L.legFootZ);
  const legLean = Math.atan2(L.legFootZ, legRise);
  const frontLegGeo = makeRoundedBox(L.legThick, legLen, L.legThick, 0.012 * S, 2, smooth);
  const rearLegGeo = makeRoundedBox(L.legThick - 0.010 * S, legLen, L.legThick - 0.010 * S, 0.010 * S, 2, smooth);
  const apexCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legThick + 0.024 * S, 0.11 * S, L.legThick + 0.036 * S, 0.010 * S, 1, 2.8));
  const rRivet = 0.0095 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`rack_skid_${tag}`, skidGeo, matWoodDark));
    skid.position.set(sx * L.halfW, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`skid_iron_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, footCapGeo, matIron);
      cap.position.set(sx * L.halfW, L.skidH * 0.42, sz * (L.skidD * 0.5 - 0.045 * S));
      animGroup.add(cap);
    }

    const frontLeg = markNamedPart(makeMesh(`aframe_leg_${tag}_front`, frontLegGeo, matWood));
    frontLeg.position.set(sx * L.halfW, (legBotY + legTopY) * 0.5, L.legFootZ * 0.5);
    frontLeg.rotation.x = -legLean;
    frontLeg.rotation.z = (rand() - 0.5) * 0.018;
    animGroup.add(frontLeg);

    const rearLeg = markNamedPart(makeMesh(`aframe_leg_${tag}_rear`, rearLegGeo, matWood));
    rearLeg.position.set(sx * L.halfW, (legBotY + legTopY) * 0.5, -L.legFootZ * 0.5);
    rearLeg.rotation.x = legLean;
    rearLeg.rotation.z = (rand() - 0.5) * 0.018;
    animGroup.add(rearLeg);

    const collar = makeMesh(`apex_collar_${tag}`, apexCollarGeo, matIron);
    collar.position.set(sx * L.halfW, L.topBeamY, 0);
    animGroup.add(collar);

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`apex_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * L.halfW, L.topBeamY, sz * (L.legThick * 0.5 + 0.018 * S));
      animGroup.add(riv);
    }

    const fracBot = (L.botBeamY - legBotY) / legRise;
    const zSideBot = L.legFootZ * (1 - fracBot);
    makeStrutBetween(`side_brace_${tag}`, [sx * L.halfW, L.botBeamY, zSideBot], [sx * L.halfW, L.botBeamY, -zSideBot], 0.024 * S, matWoodDark, {
      embed: 0.02 * S, radialSeg: 8, parent: animGroup
    });

    const innerPostGeo = makeRoundedBox(0.056 * S, L.topBeamY - L.botBeamY + 0.04 * S, 0.056 * S, 0.010 * S, 2, smooth);
    const innerPost = markNamedPart(makeMesh(`inner_frame_post_${tag}`, innerPostGeo, matWoodDark));
    innerPost.position.set(sx * L.innerHalfW, L.hideCenterY, 0);
    animGroup.add(innerPost);
    innerPostGeo.dispose();
  }
  skidGeo.dispose(); footCapGeo.dispose(); frontLegGeo.dispose(); rearLegGeo.dispose(); apexCollarGeo.dispose(); rivetGeo.dispose();

  // 2. Horizontal Crossbeams & Rope Lashings
  const topBeamLen = L.rackW + L.overhangL + L.overhangR;
  const topBeamCenterX = (L.overhangR - L.overhangL) * 0.5;
  const topBeamGeo = makeRoundedBox(topBeamLen, L.beamThick, L.beamThick, 0.014 * S, 2, smooth);
  const topBeam = markNamedPart(makeMesh('rack_top_beam', topBeamGeo, matWood));
  topBeam.position.set(topBeamCenterX, L.topBeamY, 0);
  animGroup.add(topBeam);
  topBeamGeo.dispose();

  const botBeamGeo = makeRoundedBox(L.rackW + 0.14 * S, L.beamThick * 0.92, L.beamThick * 0.92, 0.012 * S, 2, smooth);
  const botBeam = markNamedPart(makeMesh('rack_bottom_beam', botBeamGeo, matWood));
  botBeam.position.set(0, L.botBeamY, 0);
  animGroup.add(botBeam);
  botBeamGeo.dispose();

  const rLash = L.beamThick * 0.64;
  for (const [li, lx, ly] of [[1, -L.innerHalfW, L.topBeamY], [2, L.innerHalfW, L.topBeamY], [3, -L.innerHalfW, L.botBeamY], [4, L.innerHalfW, L.botBeamY]]) {
    const loopPts = [];
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      loopPts.push([lx + Math.cos(a) * rLash * 0.72, ly + Math.sin(a) * rLash, Math.cos(a * 2) * 0.012 * S + Math.sin(a) * rLash * 0.78]);
    }
    const lashGeo = makeTaperedTube(loopPts, 0.012 * S, 18, 6, { closed: true, profile: 'strap', aspect: 1.35 });
    const lash = makeMesh(`rope_lashing_${li}`, lashGeo, matRope);
    animGroup.add(lash);
    lashGeo.dispose();
  }

  // 3. Hero Stretched Leather Hide, Brass Grommets, Lacing Cords & Guild Chalk Decal
  const hw = L.hideW * 0.5;
  const hh = L.hideH * 0.5;
  const hidePts = [
    [0, hh * 0.94],
    [hw * 0.34, hh * 0.84],
    [hw * 0.88, hh * 1.00],
    [hw * 1.00, hh * 0.64],
    [hw * 0.76, hh * 0.24],
    [hw * 0.80, -hh * 0.20],
    [hw * 1.00, -hh * 0.68],
    [hw * 0.84, -hh * 1.00],
    [hw * 0.32, -hh * 0.82],
    [0, -hh * 0.96],
    [-hw * 0.32, -hh * 0.82],
    [-hw * 0.84, -hh * 1.00],
    [-hw * 1.00, -hh * 0.68],
    [-hw * 0.80, -hh * 0.20],
    [-hw * 0.76, hh * 0.24],
    [-hw * 1.00, hh * 0.64],
    [-hw * 0.88, hh * 1.00],
    [-hw * 0.34, hh * 0.84]
  ];
  const hideGeo = makeBeveledExtrude(hidePts, L.hideThick, 0.0055 * S, {
    axis: 'z', cornerRadius: 0.036 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
  });
  const hideMesh = markNamedPart(makeMesh('stretched_leather_hide', hideGeo, matHide));
  hideMesh.position.set(0, L.hideCenterY, 0);
  animGroup.add(hideMesh);
  hideGeo.dispose();

  const matHideDecal = makeCanvasDecal('mat_hide_chalk_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(245, 236, 212, 0.78)';
    ctx2d.lineWidth = 4;
    ctx2d.setLineDash([12, 10]);
    ctx2d.beginPath();
    ctx2d.roundRect(28, 28, w - 56, h - 56, 22);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.strokeStyle = 'rgba(72, 42, 20, 0.72)';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.45, 36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(72, 42, 20, 0.80)';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD', w * 0.5, h * 0.45, 62);
    ctx2d.fillStyle = 'rgba(245, 236, 212, 0.72)';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('GRADE A', w * 0.5, h * 0.74, w - 80);
  }, { width: 256, height: 256, roughness: 0.76, metalness: 0.02, transparent: true });

  mountSurfaceDecal('hide_chalk_pattern_decal', hideMesh, matHideDecal, [L.hideW * 0.62, L.hideH * 0.60], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 12 Radial Taut Lacing Cords + Brass Grommets + Wooden Pegs
  const cordAnchors = [
    [[0, hh * 0.88], [0, L.topBeamY - L.hideCenterY]],
    [[hw * 0.78, hh * 0.88], [L.innerHalfW * 0.74, L.topBeamY - L.hideCenterY]],
    [[-hw * 0.78, hh * 0.88], [-L.innerHalfW * 0.74, L.topBeamY - L.hideCenterY]],
    [[hw * 0.90, hh * 0.54], [L.innerHalfW, hh * 0.64]],
    [[-hw * 0.90, hh * 0.54], [-L.innerHalfW, hh * 0.64]],
    [[hw * 0.72, 0], [L.innerHalfW, 0]],
    [[-hw * 0.72, 0], [-L.innerHalfW, 0]],
    [[hw * 0.90, -hh * 0.58], [L.innerHalfW, -hh * 0.66]],
    [[-hw * 0.90, -hh * 0.58], [-L.innerHalfW, -hh * 0.66]],
    [[hw * 0.76, -hh * 0.88], [L.innerHalfW * 0.74, L.botBeamY - L.hideCenterY]],
    [[-hw * 0.76, -hh * 0.88], [-L.innerHalfW * 0.74, L.botBeamY - L.hideCenterY]],
    [[0, -hh * 0.88], [0, L.botBeamY - L.hideCenterY]]
  ];
  const rGrommet = 0.012 * S;
  const grommetGeo = new THREE.TorusGeometry(rGrommet, 0.0042 * S, 6, 10);
  const rPeg = 0.010 * S;
  const pegGeo = makeLatheProfile([[0, 0], [rPeg, 0.004 * S], [rPeg * 0.78, 0.036 * S], [0, 0.042 * S]], 8);

  for (const [ci, [hPt, fPt]] of cordAnchors.entries()) {
    const pHide = [hPt[0], L.hideCenterY + hPt[1], 0];
    const pFrame = [fPt[0], L.hideCenterY + fPt[1], 0];
    makeStrutBetween(`lacing_cord_${ci + 1}`, pHide, pFrame, 0.0055 * S, matRope, {
      embed: 0.012 * S, radialSeg: 6, parent: animGroup
    });

    const grom = makeMesh(`hide_grommet_${ci + 1}`, grommetGeo, matBrass);
    grom.position.set(pHide[0], pHide[1], 0);
    animGroup.add(grom);

    const peg = makeMesh(`frame_peg_${ci + 1}`, pegGeo, matWoodDark);
    peg.position.set(pFrame[0], pFrame[1], 0.022 * S);
    peg.rotation.x = Math.PI * 0.5;
    animGroup.add(peg);
  }
  grommetGeo.dispose();
  pegGeo.dispose();

  // 4. Optional Front Tool Ledge, Curved Fleshing Knife & Rolled Leather Hide
  if (hasTools) {
    const shelfGeo = makeRoundedBox(L.shelfW, 0.036 * S, L.shelfD, 0.008 * S, 2, smooth);
    const shelfMesh = markNamedPart(makeMesh('tool_ledge_plank', shelfGeo, matWoodDark));
    shelfMesh.position.set(0, L.shelfY, L.shelfZ);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    for (const sx of [-1, 1]) {
      const bx = sx * (L.shelfW * 0.36);
      makeStrutBetween(`shelf_bracket_${sx > 0 ? 'l' : 'r'}`, [bx, L.botBeamY - 0.14 * S, 0.01 * S], [bx, L.shelfY - 0.01 * S, L.shelfZ + L.shelfD * 0.28], 0.016 * S, matIron, {
        embed: 0.015 * S, radialSeg: 6, parent: animGroup
      });
    }

    // Two-handled curved fleshing/scraping knife resting on left side of shelf
    const knifeX = -L.shelfW * 0.20;
    const knifeY = L.shelfY + 0.024 * S;
    const knifeZ = L.shelfZ + 0.01 * S;
    const bladeGeo = makeBeveledExtrude(
      [[-0.12 * S, -0.012 * S], [0.12 * S, -0.012 * S], [0.10 * S, 0.022 * S], [0, 0.032 * S], [-0.10 * S, 0.022 * S]],
      0.008 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
    );
    const bladeMesh = markNamedPart(makeMesh('fleshing_knife_blade', bakeConvexEdgeHighlight(bladeGeo), matBlade));
    bladeMesh.position.set(knifeX, knifeY, knifeZ);
    bladeMesh.rotation.y = 0.14;
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const rHandle = 0.013 * S;
    const handleGeo = makeLatheProfile([
      [0, 0], [rHandle * 0.85, 0.008 * S], [rHandle, 0.035 * S], [rHandle * 0.82, 0.072 * S], [0, 0.082 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      const hdl = makeMesh(`fleshing_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matWood);
      hdl.position.set(knifeX + sx * 0.125 * S, knifeY + 0.004 * S, knifeZ - 0.014 * S + sx * 0.016 * S);
      hdl.rotation.x = Math.PI * 0.5;
      hdl.rotation.z = sx * 0.24;
      animGroup.add(hdl);
    }
    handleGeo.dispose();

    // Rolled spare tanned hide resting on right side of shelf
    const rRoll = 0.044 * S;
    const rollLen = 0.24 * S;
    const rollGeo = makeLatheProfile([
      [0, -rollLen * 0.5], [rRoll * 0.94, -rollLen * 0.48], [rRoll, 0], [rRoll * 0.94, rollLen * 0.48], [0, rollLen * 0.5]
    ], 14);
    const rollMesh = markNamedPart(makeMesh('rolled_spare_hide', rollGeo, matHideRoll));
    rollMesh.position.set(L.shelfW * 0.22, L.shelfY + 0.018 * S + rRoll * 0.95, L.shelfZ - 0.005 * S);
    rollMesh.rotation.z = Math.PI * 0.5;
    rollMesh.rotation.y = -0.18;
    animGroup.add(rollMesh);
    rollGeo.dispose();

    const strapRingGeo = new THREE.TorusGeometry(rRoll + 0.003 * S, 0.0055 * S, 6, 14);
    for (const sx of [-1, 1]) {
      const strap = makeMesh(`roll_strap_${sx > 0 ? 'l' : 'r'}`, strapRingGeo, matRope);
      strap.position.set(L.shelfW * 0.22 + sx * 0.068 * S, L.shelfY + 0.018 * S + rRoll * 0.95, L.shelfZ - 0.005 * S - sx * 0.012 * S);
      strap.rotation.y = Math.PI * 0.5 - 0.18;
      animGroup.add(strap);
    }
    strapRingGeo.dispose();
  }

  // 5. Optional Side Tannin Soaking Vat (+X) & Hanging Brass Oil Lantern (-X)
  if (hasVatAndLantern) {
    const vatGeo = makeLatheProfile([
      [0, 0],
      [L.rVat * 0.84, 0],
      [L.rVat * 0.96, L.vatH * 0.52],
      [L.rVat, L.vatH],
      [L.rVat * 0.88, L.vatH],
      [L.rVat * 0.80, L.vatH * 0.14],
      [0, L.vatH * 0.14]
    ], 18);
    const vatMesh = markNamedPart(makeMesh('tannin_soaking_vat', vatGeo, matWoodDark));
    vatMesh.position.set(L.vatX, 0, L.vatZ);
    animGroup.add(vatMesh);
    vatGeo.dispose();

    for (const [hi, hy, hr] of [[1, L.vatH * 0.24, L.rVat * 0.90], [2, L.vatH * 0.78, L.rVat * 0.985]]) {
      const hoopGeo = new THREE.TorusGeometry(hr, 0.010 * S, 8, 18);
      const hoop = makeMesh(`vat_iron_hoop_${hi}`, hoopGeo, matIron);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(L.vatX, hy, L.vatZ);
      animGroup.add(hoop);
      hoopGeo.dispose();
    }

    const liqGeo = makeLatheProfile([
      [0, 0], [L.rVat * 0.85, 0], [L.rVat * 0.85, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const liqMesh = markNamedPart(makeMesh('tannin_vat_liquid', liqGeo, matLiquid));
    liqMesh.position.set(L.vatX, L.vatH * 0.80, L.vatZ);
    animGroup.add(liqMesh);
    liqGeo.dispose();

    makeStrutBetween('vat_stirring_paddle', [L.vatX - 0.03 * S, L.vatH * 0.18, L.vatZ - 0.02 * S], [L.vatX + 0.10 * S, L.vatH + 0.26 * S, L.vatZ + 0.04 * S], [0.016 * S, 0.012 * S], matWood, {
      embed: 0.01 * S, radialSeg: 8, parent: animGroup
    });

    // Forged-iron hook & brass oil lantern on upper-left beam overhang
    const hookPts = [
      [L.lanternX + 0.08 * S, L.topBeamY + 0.02 * S, 0],
      [L.lanternX + 0.04 * S, L.lanternHookY - 0.02 * S, 0],
      [L.lanternX, L.lanternHookY - 0.05 * S, 0],
      [L.lanternX, L.lanternHookY - 0.11 * S, 0]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.009 * S, 12, 6, { profile: 'round' });
    const hookMesh = markNamedPart(makeMesh('lantern_iron_hook', hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const lanternCenterY = L.lanternHookY - 0.23 * S;
    const rLantern = 0.068 * S;
    const lanternCapGeo = makeLatheProfile([
      [0, 0.12 * S], [0.024 * S, 0.10 * S], [rLantern * 1.05, 0.055 * S], [rLantern * 0.86, 0.045 * S], [0, 0.045 * S]
    ], 12);
    const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(L.lanternX, lanternCenterY, 0);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, -0.095 * S], [rLantern * 0.96, -0.095 * S], [rLantern * 1.04, -0.065 * S], [rLantern * 0.82, -0.055 * S], [0, -0.055 * S]
    ], 12);
    const lanternBase = makeMesh('lantern_brass_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(L.lanternX, lanternCenterY, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
      [0, -0.056 * S], [rLantern * 0.78, -0.056 * S], [rLantern * 0.86, 0], [rLantern * 0.76, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const lanternGlass = makeMesh('lantern_glass_globe', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(L.lanternX, lanternCenterY, 0);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, -0.028 * S], [0.022 * S, -0.010 * S], [0.016 * S, 0.018 * S], [0, 0.036 * S]
    ], 10);
    const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
    flameMesh.position.set(L.lanternX, lanternCenterY, 0);
    animGroup.add(flameMesh);
    flameGeo.dispose();

    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = L.lanternX + Math.cos(a) * rLantern * 0.92;
      const cz = Math.sin(a) * rLantern * 0.92;
      makeStrutBetween(`lantern_guard_${k + 1}`, [cx, lanternCenterY - 0.062 * S, cz], [cx, lanternCenterY + 0.052 * S, cz], 0.0045 * S, matIron, {
        embed: 0.008 * S, radialSeg: 5, parent: animGroup
      });
    }
  }

  // 6. Standard Sockets & Colliders
  addSocket('slot_1', animGroup, [0, L.shelfY + 0.024 * S, L.shelfZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.topBeamY + L.beamThick * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, L.hideCenterY, 0.08 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addCollider({
    name: 'col_tanning_rack_frame',
    type: 'box',
    parentNode: animGroup,
    center: [topBeamCenterX * 0.35, (L.topBeamY + 0.12 * S) * 0.5, 0],
    halfExtents: [L.halfW + L.skidW * 0.5, (L.topBeamY + 0.12 * S) * 0.5, L.skidD * 0.5],
    layer: 'prop'
  });

  if (hasVatAndLantern) {
    addCollider({
      name: 'col_tannin_vat',
      type: 'capsule',
      parentNode: animGroup,
      center: [L.vatX, L.vatH * 0.5, L.vatZ],
      radius: L.rVat * 1.02,
      height: L.vatH,
      axis: 'y',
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