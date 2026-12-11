// Asset: gothic_heavy_drape | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted gothic velvet drape with wrought-iron rod, spearhead finials, carved pelmet, and skinned cloth panels.
export const meta = {
  id: 'gothic_heavy_drape',
  name: 'Gothic Heavy Drape',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'drawable_curtain', 'customizable_colorway', 'gothic_decor'],
  sceneTags: ['gothic', 'drape', 'curtain', 'velvet', 'dungeon', 'castle', 'manor', 'wall_prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the gothic pelmet or iron rail for candles, crests, or gargoyle figurines',
    slot_1: 'Center archway focal point in front of the drapes for hanging lanterns or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_velvet',
      options: ['crimson_velvet', 'obsidian_crypt', 'emerald_manor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drapeWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.90,
      min: 1.40,
      max: 2.50,
      step: 0.10
    },
    hasGothicValance: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Crimson Manor Drape',
      values: { colorway: 'crimson_velvet', accentColor: '', drapeWidth: 1.90, hasGothicValance: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Narrow Crypt Curtain',
      values: { colorway: 'obsidian_crypt', accentColor: '', drapeWidth: 1.40, hasGothicValance: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cathedral Drapes',
      values: { colorway: 'crimson_velvet', accentColor: '', drapeWidth: 2.50, hasGothicValance: true, openAmount: 0.70, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Crypt Alcove',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', drapeWidth: 2.00, hasGothicValance: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Conservatory',
      values: { colorway: 'emerald_manor', accentColor: '#FF3B6B', drapeWidth: 2.20, hasGothicValance: false, openAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_wall_sconce',
    'carved_stone_archway',
    'wrought_iron_chandelier',
    'velvet_heraldic_banner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_velvet', 'obsidian_crypt', 'emerald_manor'], 'crimson_velvet');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drapeWidth = clamp(options.drapeWidth, 1.40, 2.50, 1.90);
  const hasGothicValance = options.hasGothicValance !== undefined ? Boolean(options.hasGothicValance) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, drapeWidth, hasGothicValance, openAmount, nightMode, scale: scaleVal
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
    crimson_velvet: { velvet: '#7C1D2C', lining: '#4D111C', brass: '#D4A24C', iron: '#343A44', stone: '#69707C', gem: '#FF9E2C' },
    obsidian_crypt: { velvet: '#2D2342', lining: '#1A1429', brass: '#98A4B3', iron: '#262B34', stone: '#545B68', gem: '#00E5FF' },
    emerald_manor:  { velvet: '#1E4D3B', lining: '#123026', brass: '#DFB14B', iron: '#3D3632', stone: '#666E68', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_velvet;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const spanW = drapeWidth * S;
  const drapeH = 2.42 * S;
  const rodY = drapeH - 0.14 * S;
  const rodZ = 0.155 * S;
  const rRod = 0.024 * S;
  const backplateD = 0.038 * S;
  const rodHalfSpan = spanW * 0.5 + 0.15 * S;
  const panelFullW = spanW * 0.475;
  const panelW = panelFullW * (1.0 - openAmount * 0.38);
  const panelH = rodY - rRod * 1.15;
  const basePanelCenterX = spanW * 0.245;
  const slideMax = spanW * 0.205;
  const slideDist = openAmount * slideMax;
  const pelmetH = 0.21 * S;
  const pelmetD = rodZ + 0.095 * S;
  const pelmetBotY = rodY + 0.015 * S;
  const pelmetTopY = hasGothicValance ? pelmetBotY + pelmetH + 0.055 * S : rodY + 0.085 * S;
  const tiebackY = drapeH * 0.40;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, spanW, drapeH, rodY, rodZ, rRod, backplateD, rodHalfSpan,
    panelFullW, panelW, panelH, basePanelCenterX, slideMax, slideDist,
    pelmetH, pelmetD, pelmetBotY, pelmetTopY, tiebackY, smoothVal,
    hasGothicValance
  });

  const matVelvet = makeMat('mat_drape_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.55,
    side: THREE.DoubleSide, weathering: 'subtle'
  });
  const matLining = makeMat('mat_drape_lining', 'secondary_trim', {
    color: pal.lining, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth', normalScale: 0.35
  });
  const matStone = makeMat('mat_drape_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.45, weathering: 'subtle'
  });
  const matIron = makeMat('mat_drape_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', normalScale: 0.22
  });
  const matBrass = makeMat('mat_drape_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal', normalScale: 0.16
  });
  const matGem = makeMat('mat_drape_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_velvet;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_drape_velvet) matByName.mat_drape_velvet.color.set(p.velvet);
    if (matByName.mat_drape_lining) matByName.mat_drape_lining.color.set(p.lining);
    if (matByName.mat_drape_stone) matByName.mat_drape_stone.color.set(p.stone);
    if (matByName.mat_drape_iron) matByName.mat_drape_iron.color.set(p.iron);
    if (matByName.mat_drape_brass) matByName.mat_drape_brass.color.set(p.brass);
    if (matByName.mat_drape_gem) {
      matByName.mat_drape_gem.color.set(gHex);
      setDayEmissive(matByName.mat_drape_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_drape_gem, gHex, 1.40);
    }
  });

  const wallRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW + 0.16 * S, 0.14 * S, L.backplateD, 0.012 * S, 2, L.smoothVal));
  const wallRail = markNamedPart(makeMesh('drape_wall_rail', wallRailGeo, matStone));
  wallRail.position.set(0, L.rodY, L.backplateD * 0.5);
  animGroup.add(wallRail);
  wallRailGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.022 * S, 0.008 * S, 1, 2.5));
  for (const [ci, cx] of [[-L.spanW * 0.34, 'l'], [L.spanW * 0.34, 'r']].entries()) {
    const cleat = makeMesh(`drape_wall_cleat_${cx[1]}`, cleatGeo, matIron);
    cleat.position.set(cx[0], L.rodY + 0.056 * S, L.backplateD * 0.5);
    animGroup.add(cleat);
    void ci;
  }
  cleatGeo.dispose();

  const rodPts = [
    [0, -L.rodHalfSpan],
    [L.rRod * 1.18, -L.rodHalfSpan],
    [L.rRod * 1.18, -L.rodHalfSpan + 0.032 * S],
    [L.rRod, -L.rodHalfSpan + 0.038 * S],
    [L.rRod, -L.spanW * 0.04],
    [L.rRod * 1.24, -L.spanW * 0.025],
    [L.rRod * 1.24, L.spanW * 0.025],
    [L.rRod, L.spanW * 0.04],
    [L.rRod, L.rodHalfSpan - 0.038 * S],
    [L.rRod * 1.18, L.rodHalfSpan - 0.032 * S],
    [L.rRod * 1.18, L.rodHalfSpan],
    [0, L.rodHalfSpan]
  ];
  const rodGeo = makeLatheProfile(rodPts, 16, null, 38);
  const rodMesh = markNamedPart(makeMesh('drape_iron_rod', rodGeo, matIron));
  rodMesh.rotation.z = -Math.PI * 0.5;
  rodMesh.position.set(0, L.rodY, L.rodZ);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  const rosettePts = [
    [-0.046 * S, 0.024 * S], [-0.024 * S, 0.052 * S], [0.024 * S, 0.052 * S], [0.046 * S, 0.024 * S],
    [0.046 * S, -0.024 * S], [0.024 * S, -0.052 * S], [-0.024 * S, -0.052 * S], [-0.046 * S, -0.024 * S]
  ];
  const rosetteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rosettePts, 0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const collarGeo = makeLatheProfile([
    [0, -0.026 * S], [L.rRod * 1.55, -0.026 * S], [L.rRod * 1.65, -0.012 * S],
    [L.rRod * 1.65, 0.012 * S], [L.rRod * 1.55, 0.026 * S], [0, 0.026 * S]
  ], 14, null, 35);
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  const bracketSpecs = [
    { tag: 'l', x: -L.spanW * 0.455 },
    { tag: 'c', x: 0 },
    { tag: 'r', x: L.spanW * 0.455 }
  ];
  for (const br of bracketSpecs) {
    const ros = makeMesh(`drape_bracket_rosette_${br.tag}`, rosetteGeo, matIron);
    ros.position.set(br.x, L.rodY - 0.015 * S, L.backplateD - 0.004 * S);
    animGroup.add(ros);

    const armGeo = makeTaperedTube([
      [br.x, L.rodY - 0.052 * S, L.backplateD * 0.72],
      [br.x, L.rodY - 0.045 * S, L.rodZ * 0.58],
      [br.x, L.rodY - 0.012 * S, L.rodZ * 0.92],
      [br.x, L.rodY, L.rodZ]
    ], [0.016 * S, 0.014 * S, 0.013 * S, 0.015 * S], 12, 8, { profile: 'strap', aspect: 0.65 });
    const arm = makeMesh(`drape_bracket_arm_${br.tag}`, armGeo, matIron);
    animGroup.add(arm);
    armGeo.dispose();

    const col = makeMesh(`drape_bracket_collar_${br.tag}`, collarGeo, matBrass);
    col.rotation.z = -Math.PI * 0.5;
    col.position.set(br.x, L.rodY, L.rodZ);
    animGroup.add(col);

    for (const sy of [-1, 1]) {
      const rv = makeMesh(`drape_bracket_rivet_${br.tag}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(br.x, L.rodY - 0.015 * S + sy * 0.032 * S, L.backplateD + 0.012 * S);
      animGroup.add(rv);
    }
  }
  rosetteGeo.dispose(); collarGeo.dispose(); rivetGeo.dispose();

  const finialCollarGeo = makeLatheProfile([
    [0, 0], [L.rRod * 1.45, 0], [L.rRod * 1.82, 0.022 * S], [L.rRod * 1.20, 0.046 * S],
    [L.rRod * 1.50, 0.068 * S], [L.rRod * 0.85, 0.090 * S], [0, 0.095 * S]
  ], 14, null, 34);
  const finialBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -0.022 * S], [0.062 * S, 0.015 * S], [0.048 * S, 0.046 * S],
    [0.105 * S, 0.024 * S], [0.165 * S, 0], [0.105 * S, -0.024 * S],
    [0.048 * S, -0.046 * S], [0.062 * S, -0.015 * S]
  ], 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const fCol = markNamedPart(makeMesh(`drape_finial_collar_${tag}`, finialCollarGeo, matBrass));
    fCol.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    fCol.position.set(sx * (L.rodHalfSpan - 0.010 * S), L.rodY, L.rodZ);
    animGroup.add(fCol);

    const fBlade = markNamedPart(makeMesh(`drape_finial_lance_${tag}`, finialBladeGeo, matBrass));
    fBlade.rotation.y = sx > 0 ? 0 : Math.PI;
    fBlade.position.set(sx * (L.rodHalfSpan + 0.055 * S), L.rodY, L.rodZ);
    animGroup.add(fBlade);

    const fGem = makeMesh(`drape_finial_gem_${tag}`, finialGemGeo, matGem, false);
    fGem.position.set(sx * (L.rodHalfSpan + 0.098 * S), L.rodY, L.rodZ + 0.016 * S);
    animGroup.add(fGem);
  }
  finialCollarGeo.dispose(); finialBladeGeo.dispose(); finialGemGeo.dispose();

  const rRing = L.rRod * 1.48;
  const ringGeo = new THREE.TorusGeometry(rRing, 0.0075 * S, 6, 12);
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const hemBeadGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  const panelOffsets = {};
  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const pivotLimits = sx < 0 ? { x: [-L.slideMax, 0] } : { x: [0, L.slideMax] };
    const drapePivot = markNamedPart(mountPivotAtLocal(`flag_${tag}_pivot`, animGroup, [sx * L.basePanelCenterX, L.rodY - L.rRod * 0.55, L.rodZ], {
      role: 'curtain_slide',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: pivotLimits,
      defaultOpenRatio: openAmount
    }));
    const drapeOffset = makeOffsetGroup(drapePivot, `flag_${tag}_offset`, {
      rot: [0, 0, 0],
      pos: [sx * L.slideDist, 0, 0]
    });
    panelOffsets[tag] = drapeOffset;

    const ringCount = 4;
    for (let ri = 0; ri < ringCount; ri++) {
      const frac = -0.42 + (0.84 * ri) / (ringCount - 1);
      const rx = frac * L.panelW;
      const ring = makeMesh(`drape_ring_${tag}_${ri + 1}`, ringGeo, matIron);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(rx, L.rRod * 0.55, 0);
      drapeOffset.add(ring);

      const clip = makeMesh(`drape_clip_${tag}_${ri + 1}`, clipGeo, matBrass);
      clip.position.set(rx, -0.006 * S, 0);
      drapeOffset.add(clip);
    }

    const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW * 0.96, 0.052 * S, 0.042 * S, 0.010 * S, 2, 2.4));
    const headerCuff = makeMesh(`drape_header_${tag}`, headerGeo, matLining);
    headerCuff.position.set(0, -0.028 * S, 0.004 * S);
    drapeOffset.add(headerCuff);
    headerGeo.dispose();

    const panelGeo = makeSubdividedSheet(L.panelW, L.panelH, 0.018 * S, {
      segX: 14,
      segY: 12,
      topWidthRatio: 0.94,
      bottomWidthRatio: 1.07,
      curveZ: 0.045 * S,
      slopeZ: 0.018 * S,
      wrapCurvX: 0.48,
      pleatAmp: 0.036 * S,
      pleatCount: 5,
      centered: false
    });
    const panelRes = bindAutoSkinByAxis(`drape_panel_${tag}`, panelGeo, matVelvet, {
      boneCount: 4,
      bonePrefix: `flag_${tag}`,
      axis: 'y',
      invert: true,
      pinRoot: true,
      parent: drapeOffset,
      shadow: true
    });
    panelGeo.dispose();
    if (panelRes && panelRes.mesh) {
      markNamedPart(panelRes.mesh);
      panelRes.mesh.receiveShadow = false;
    }
    if (panelRes && panelRes.bones && panelRes.bones.length >= 3) {
      registerJoint(panelRes.bones[1], {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-12, 16], z: [-10, 10] }
      });
      registerJoint(panelRes.bones[2], {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-16, 20], z: [-12, 12] }
      });
    }

    if (panelRes && panelRes.tipBone) {
      const hemW = L.panelW * 1.04;
      const hemGeo = bakeConvexEdgeHighlight(makeRoundedBox(hemW, 0.042 * S, 0.036 * S, 0.009 * S, 1, 2.5));
      const hemBar = makeMesh(`drape_hem_trim_${tag}`, hemGeo, matBrass);
      hemBar.position.set(0, panelRes.tipLocalPos[1] + 0.022 * S, panelRes.tipLocalPos[2]);
      panelRes.tipBone.add(hemBar);
      hemGeo.dispose();

      for (const hb of [-0.36, 0, 0.36]) {
        const bead = makeMesh(`drape_hem_bead_${tag}_${hb < 0 ? 'a' : hb > 0 ? 'c' : 'b'}`, hemBeadGeo, matBrass);
        bead.position.set(hb * hemW, panelRes.tipLocalPos[1] + 0.008 * S, panelRes.tipLocalPos[2] + 0.016 * S);
        panelRes.tipBone.add(bead);
      }
    }

    addAutoCollider(drapeOffset, {
      name: `col_drape_${tag}`,
      type: 'box',
      parentNode: drapeOffset,
      layer: 'prop'
    });
  }
  ringGeo.dispose(); clipGeo.dispose(); hemBeadGeo.dispose();

  if (L.hasGothicValance) {
    const pelmetBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW + 0.14 * S, L.pelmetH, L.pelmetD, 0.016 * S, 2, L.smoothVal));
    const pelmetBody = markNamedPart(makeMesh('drape_gothic_pelmet', pelmetBodyGeo, matStone));
    pelmetBody.position.set(0, L.pelmetBotY + L.pelmetH * 0.5, L.pelmetD * 0.5);
    animGroup.add(pelmetBody);
    pelmetBodyGeo.dispose();

    const corniceCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW + 0.22 * S, 0.052 * S, L.pelmetD + 0.044 * S, 0.012 * S, 2, 2.5));
    const corniceCap = markNamedPart(makeMesh('drape_pelmet_cornice', corniceCapGeo, matStone));
    corniceCap.position.set(0, L.pelmetBotY + L.pelmetH + 0.024 * S, (L.pelmetD + 0.036 * S) * 0.5);
    animGroup.add(corniceCap);
    corniceCapGeo.dispose();

    const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW + 0.16 * S, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.5));
    const trimBand = makeMesh('drape_pelmet_brass_band', trimBandGeo, matBrass);
    trimBand.position.set(0, L.pelmetBotY + 0.022 * S, L.pelmetD + 0.006 * S);
    animGroup.add(trimBand);
    trimBandGeo.dispose();

    const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.24 * S, 0], [-0.14 * S, 0.14 * S], [0, 0.24 * S], [0.14 * S, 0.14 * S], [0.24 * S, 0]
    ], 0.068 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    const gableMesh = markNamedPart(makeMesh('drape_pelmet_gable', gableGeo, matStone));
    gableMesh.position.set(0, L.pelmetBotY + L.pelmetH + 0.035 * S, L.pelmetD - 0.042 * S);
    animGroup.add(gableMesh);
    gableGeo.dispose();

    const crestPlateGeo = makeLatheProfile([
      [0, -0.018 * S], [0.088 * S, -0.018 * S], [0.096 * S, 0], [0.084 * S, 0.018 * S], [0, 0.018 * S]
    ], 16, null, 32);
    const crestPlate = markNamedPart(makeMesh('drape_crest_medallion', crestPlateGeo, matBrass));
    crestPlate.rotation.x = Math.PI * 0.5;
    crestPlate.position.set(0, L.pelmetBotY + L.pelmetH * 0.54, L.pelmetD + 0.014 * S);
    animGroup.add(crestPlate);
    crestPlateGeo.dispose();

    const matCrestDecal = makeCanvasDecal('mat_gothic_crest_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: '#2B141C',
        primaryColor: '#D4A24C',
        accentColor: '#F5D076'
      });
    }, { size: 256, roughness: 0.36, metalness: 0.24, clipCircle: true });
    mountSurfaceDecal('drape_crest_decal', crestPlate, matCrestDecal, [0.145 * S, 0.145 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const crestGem = makeMesh('drape_crest_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0))), matGem, false);
    crestGem.position.set(0, L.pelmetBotY + L.pelmetH + 0.135 * S, L.pelmetD + 0.004 * S);
    animGroup.add(crestGem);

    const swagCount = 3;
    const swagSpan = L.spanW / swagCount;
    const tasselGeo = makeLatheProfile([
      [0, -0.145 * S], [0.022 * S, -0.142 * S], [0.028 * S, -0.090 * S],
      [0.016 * S, -0.048 * S], [0.024 * S, -0.028 * S], [0.014 * S, -0.008 * S], [0, 0]
    ], 12, null, 36);

    for (let si = 0; si < swagCount; si++) {
      const sxCenter = -L.spanW * 0.5 + swagSpan * (si + 0.5);
      const swagGeo = makeSubdividedSheet(swagSpan * 0.96, 0.22 * S, 0.014 * S, {
        segX: 10, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.78,
        curveZ: 0.035 * S, slopeZ: 0.012 * S, wrapCurvX: 0.75,
        pleatAmp: 0.016 * S, pleatCount: 3, centered: false
      });
      const swag = makeMesh(`drape_valance_swag_${si + 1}`, swagGeo, matVelvet);
      swag.receiveShadow = false;
      swag.position.set(sxCenter, L.pelmetBotY + 0.018 * S, L.pelmetD - 0.020 * S);
      animGroup.add(swag);
      swagGeo.dispose();
    }

    for (let ti = 0; ti <= swagCount; ti++) {
      const tx = -L.spanW * 0.5 + swagSpan * ti;
      const tassel = makeMesh(`drape_valance_tassel_${ti + 1}`, tasselGeo, matBrass);
      tassel.position.set(tx, L.pelmetBotY + 0.012 * S, L.pelmetD - 0.010 * S);
      animGroup.add(tassel);
    }

    const hookBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.095 * S, 0.026 * S, 0.008 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const tag = sx < 0 ? 'l' : 'r';
      const hx = sx * (L.spanW * 0.5 + 0.045 * S);
      const hookBase = makeMesh(`drape_tieback_plate_${tag}`, hookBaseGeo, matIron);
      hookBase.position.set(hx, L.tiebackY, 0.013 * S);
      animGroup.add(hookBase);

      const hookArmGeo = makeTaperedTube([
        [hx, L.tiebackY, 0.016 * S],
        [hx, L.tiebackY - 0.012 * S, L.rodZ * 0.78],
        [hx - sx * 0.025 * S, L.tiebackY + 0.016 * S, L.rodZ * 1.04]
      ], [0.012 * S, 0.010 * S, 0.014 * S], 10, 8);
      const hookArm = makeMesh(`drape_tieback_hook_${tag}`, hookArmGeo, matBrass);
      animGroup.add(hookArm);
      hookArmGeo.dispose();

      const outerDrapeX = sx * (L.basePanelCenterX + L.slideDist + L.panelW * 0.42);
      const cordGeo = makeTaperedTube([
        [hx - sx * 0.018 * S, L.tiebackY + 0.012 * S, L.rodZ * 0.96],
        [outerDrapeX, L.tiebackY - 0.048 * S, L.rodZ + 0.072 * S],
        [sx * (L.basePanelCenterX + L.slideDist - L.panelW * 0.24), L.tiebackY - 0.026 * S, L.rodZ + 0.078 * S],
        [hx - sx * 0.012 * S, L.tiebackY - 0.010 * S, L.rodZ * 0.55]
      ], 0.013 * S, 14, 8);
      const cord = markNamedPart(makeMesh(`drape_tieback_cord_${tag}`, cordGeo, matBrass));
      animGroup.add(cord);
      cordGeo.dispose();

      const tieTassel = makeMesh(`drape_tieback_tassel_${tag}`, tasselGeo, matBrass);
      tieTassel.position.set(outerDrapeX, L.tiebackY - 0.042 * S, L.rodZ + 0.068 * S);
      animGroup.add(tieTassel);
    }
    hookBaseGeo.dispose(); tasselGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.pelmetTopY, L.rodZ * 0.55], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.drapeH * 0.52, L.rodZ + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(wallRail, {
    name: 'col_drape_frame',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}