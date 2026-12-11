// Asset: jousting_tilt_barrier | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m medieval tournament tilt barrier with seamless X-mating, heraldic drapes, and selectable finials.
export const meta = {
  id: 'jousting_tilt_barrier',
  name: 'Jousting Tilt Barrier',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'tiling_barrier', 'tournament_arena', 'customizable_colorway'],
  sceneTags: ['medieval', 'jousting', 'tournament', 'barrier', 'fence', 'modular', 'heraldry'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left -X 2.0m modular mating anchor for chaining tilt barriers end-to-end',
    snap_right: 'Right +X 2.0m modular mating anchor for chaining tilt barriers end-to-end',
    top_stack: 'Top center of coping rail for placing tournament favors, pennons, or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'azure_lion', 'emerald_stag']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.18,
      max: 1.58,
      step: 0.10
    },
    finialStyle: {
      type: 'select',
      group: 'structure',
      default: 'pennant_lance',
      options: ['pennant_lance', 'iron_lantern', 'brass_orb']
    },
    hasHeraldicDrape: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Crimson Tilt',
      values: { colorway: 'royal_crimson', accentColor: '', barrierHeight: 1.38, finialStyle: 'pennant_lance', hasHeraldicDrape: true, nightMode: false }
    },
    compact_min: {
      label: 'Low Practice Rail',
      values: { colorway: 'emerald_stag', accentColor: '', barrierHeight: 1.18, finialStyle: 'brass_orb', hasHeraldicDrape: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Azure Lists',
      values: { colorway: 'azure_lion', accentColor: '', barrierHeight: 1.58, finialStyle: 'pennant_lance', hasHeraldicDrape: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Torchlight Lists',
      values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', barrierHeight: 1.38, finialStyle: 'iron_lantern', hasHeraldicDrape: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Lantern Guard Barrier',
      values: { colorway: 'azure_lion', accentColor: '#00E5FF', barrierHeight: 1.48, finialStyle: 'iron_lantern', hasHeraldicDrape: false, nightMode: false }
    }
  },
  relatedAssets: [
    'tournament_pavilion_tent',
    'jousting_lance_rack',
    'heraldic_arena_banner_stand',
    'medieval_spectator_bleacher'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'azure_lion', 'emerald_stag'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierHeight = clamp(options.barrierHeight, 1.18, 1.58, 1.38);
  const finialStyle = pick(options.finialStyle, ['pennant_lance', 'iron_lantern', 'brass_orb'], 'pennant_lance');
  const hasHeraldicDrape = options.hasHeraldicDrape !== undefined ? Boolean(options.hasHeraldicDrape) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, barrierHeight, finialStyle, hasHeraldicDrape, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    royal_crimson: {
      wood: '#9C6B3F', darkWood: '#6E4726', cloth: '#C93B4B', clothAlt: '#FFF6E5',
      brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C'
    },
    azure_lion: {
      wood: '#8F643E', darkWood: '#5D3C22', cloth: '#2F6FD6', clothAlt: '#F2D16B',
      brass: '#DFB15B', iron: '#38404B', glow: '#FF9E2C'
    },
    emerald_stag: {
      wood: '#94683D', darkWood: '#5E4024', cloth: '#3B8C5A', clothAlt: '#FFF6E5',
      brass: '#CFA049', iron: '#3D444C', glow: '#FFD166'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plankCourses = 5;
  const skidH = 0.095;
  const sillH = 0.105;
  const topRailH = 0.095;
  const capH = 0.072;
  const plankSpanH = barrierHeight - skidH - sillH - topRailH - capH + 0.03;

  const L = strictLayout({
    barrierW: 2.0,
    barrierH: barrierHeight,
    plankD: 0.088,
    railD: 0.114,
    capD: 0.148,
    skidW: 0.168,
    skidH,
    skidD: 0.68,
    sillH,
    topRailH,
    capH,
    plankCourses,
    plankSpanH,
    postX: 0.80,
    postW: 0.144,
    postH: barrierHeight + 0.055,
    battenW: 0.112,
    battenD: 0.130,
    rRivet: 0.013,
    rRing: 0.044,
    pennantY: barrierHeight + 0.34,
    smooth: Math.min(2.55, Math.max(2.2, roleProfile.smoothness || 2.35))
  });

  const matWood = makeMat('mat_tilt_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.75, metalness: 0.02, aoYRange: [0, L.barrierH]
  });
  const matDarkWood = makeMat('mat_tilt_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, aoYRange: [0, L.barrierH]
  });
  const matCloth = makeMat('mat_tilt_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matClothAlt = makeMat('mat_tilt_cloth_alt', 'cloth_accent', {
    color: pal.clothAlt, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_tilt_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_tilt_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_tilt_glass', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_tilt_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tilt_wood) matByName.mat_tilt_wood.color.set(p.wood);
    if (matByName.mat_tilt_dark_wood) matByName.mat_tilt_dark_wood.color.set(p.darkWood);
    if (matByName.mat_tilt_cloth) matByName.mat_tilt_cloth.color.set(p.cloth);
    if (matByName.mat_tilt_cloth_alt) matByName.mat_tilt_cloth_alt.color.set(p.clothAlt);
    if (matByName.mat_tilt_brass) matByName.mat_tilt_brass.color.set(p.brass);
    if (matByName.mat_tilt_iron) matByName.mat_tilt_iron.color.set(p.iron);
    if (matByName.mat_tilt_glow) {
      matByName.mat_tilt_glow.color.set(g);
      setDayEmissive(matByName.mat_tilt_glow, g, 0.22);
      setNightEmissive(matByName.mat_tilt_glow, g, 1.55);
    }
  });

  const sillY = L.skidH + L.sillH * 0.5 - 0.015;
  const sillGeo = makeRoundedBox(L.barrierW, L.sillH, L.railD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
  const sillMesh = markNamedPart(makeMesh('tilt_bottom_sill', sillGeo, matDarkWood));
  sillMesh.position.set(0, sillY, 0);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const topRailY = L.barrierH - L.capH - L.topRailH * 0.5 + 0.01;
  const topRailGeo = makeRoundedBox(L.barrierW, L.topRailH, L.railD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
  const topRailMesh = markNamedPart(makeMesh('tilt_top_rail', topRailGeo, matDarkWood));
  topRailMesh.position.set(0, topRailY, 0);
  animGroup.add(topRailMesh);
  topRailGeo.dispose();

  const capGeo = makeRoundedBox(L.barrierW, L.capH, L.capD, 0.018, { segments: 2, smoothness: L.smooth, taper: 0.86, flatAxes: ['x'] });
  const capMesh = markNamedPart(makeMesh('tilt_coping_beam', capGeo, matDarkWood));
  capMesh.position.set(0, L.barrierH - L.capH * 0.5, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const plankStartY = sillY + L.sillH * 0.5 - 0.004;
  const plankEndY = topRailY - L.topRailH * 0.5 + 0.004;
  const singlePlankH = (plankEndY - plankStartY) / L.plankCourses;
  for (let i = 0; i < L.plankCourses; i++) {
    const pDepth = L.plankD + (i % 2 === 0 ? 0.003 : -0.003);
    const pGeo = makeRoundedBox(L.barrierW, singlePlankH - 0.004, pDepth, 0.009, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const plank = makeMesh(`tilt_plank_${i + 1}`, pGeo, matWood);
    plank.position.set(0, plankStartY + (i + 0.5) * singlePlankH, 0);
    animGroup.add(plank);
    pGeo.dispose();
  }

  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.battenW, L.barrierH - L.skidH - L.capH + 0.03, L.battenD, 0.012, 1, L.smooth));
  const battenMesh = markNamedPart(makeMesh('tilt_center_batten', battenGeo, matDarkWood));
  battenMesh.position.set(0, L.skidH + (L.barrierH - L.skidH - L.capH) * 0.5, 0);
  animGroup.add(battenMesh);
  battenGeo.dispose();

  const centerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.battenW + 0.018, 0.052, L.capD + 0.018, 0.008, 1, 2.8));
  const centerStrap = makeMesh('tilt_center_cap_strap', centerStrapGeo, matIron);
  centerStrap.position.set(0, L.barrierH - L.capH * 0.48, 0);
  animGroup.add(centerStrap);
  centerStrapGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.016, 2, L.smooth, 0.90));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.018, 2, L.smooth));
  const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026, 0.064, L.postW + 0.026, 0.010, 1, 2.8));
  const postBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018, 0.052, L.postW + 0.018, 0.008, 1, 2.8));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.016, 0.036, 0.12, 0.007, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const skid = markNamedPart(makeMesh(`tilt_skid_${tag}`, skidGeo, matDarkWood));
    skid.position.set(px, L.skidH * 0.5, 0);
    animGroup.add(skid);

    const post = markNamedPart(makeMesh(`tilt_post_${tag}`, postGeo, matDarkWood));
    post.position.set(px, L.postH * 0.5, 0);
    animGroup.add(post);

    const collar = makeMesh(`tilt_post_collar_${tag}`, postCollarGeo, matIron);
    collar.position.set(px, L.postH - 0.042, 0);
    animGroup.add(collar);

    const midBand = makeMesh(`tilt_post_band_${tag}`, postBandGeo, matIron);
    midBand.position.set(px, L.barrierH * 0.42, 0);
    animGroup.add(midBand);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const strut = makeStrutBetween(
        `tilt_brace_${tag}_${zTag}`,
        [px, L.skidH * 0.72, sz * (L.skidD * 0.38)],
        [px, L.barrierH * 0.44, sz * (L.postW * 0.35)],
        [0.032, 0.028],
        matWood,
        { embed: 0.025, radialSeg: 8, parent: animGroup }
      );
      strut.rotation.z += (rand() - 0.5) * 0.025;

      const footBracket = makeMesh(`tilt_foot_bracket_${tag}_${zTag}`, bracketGeo, matIron);
      footBracket.position.set(px, L.skidH + 0.004, sz * (L.skidD * 0.37));
      animGroup.add(footBracket);

      const rivet = makeMesh(`tilt_post_rivet_${tag}_${zTag}`, rivetGeo, matBrass);
      rivet.position.set(px, L.barrierH * 0.42, sz * (L.postW * 0.5 + 0.012));
      animGroup.add(rivet);
    }
  }
  skidGeo.dispose(); postGeo.dispose(); postCollarGeo.dispose();
  postBandGeo.dispose(); bracketGeo.dispose();

  const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024, 0.065], [0.024, 0.065], [0.024, -0.045], [0.072, -0.045], [0.072, 0.015], [0.042, 0.015], [0.042, -0.018], [-0.024, -0.018]],
    0.028, 0.005, { axis: 'x', cornerRadius: 0.005 }
  ));
  const lanceHook = markNamedPart(makeMesh('tilt_lance_rest_hook', hookGeo, matIron));
  lanceHook.position.set(L.postX, L.barrierH * 0.74, L.postW * 0.5 + 0.012);
  animGroup.add(lanceHook);
  hookGeo.dispose();

  const tieRingGeo = new THREE.TorusGeometry(L.rRing, 0.010, 8, 14);
  const tieRing = markNamedPart(makeMesh('tilt_reins_ring', tieRingGeo, matBrass));
  tieRing.position.set(-L.postX, L.barrierH * 0.66, L.postW * 0.5 + 0.020);
  tieRing.rotation.x = 0.25;
  animGroup.add(tieRing);
  tieRingGeo.dispose();

  if (hasHeraldicDrape) {
    const drapeW = 1.42;
    const drapeH = (L.barrierH - L.skidH - L.capH) * 0.68;
    const drapeY = topRailY - L.topRailH * 0.15;

    const drapeGeo = makeSubdividedSheet(drapeW, drapeH, 0.012, {
      segX: 14, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 0.94,
      pleatAmp: 0.012, pleatCount: 6, centered: false
    });
    drapeGeo.rotateX(Math.PI);

    const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(drapeW + 0.02, 0.026, 0.020, 0.006, 1, 2.6));
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.175, 0.21], [0.175, 0.21], [0.165, -0.02], [0.095, -0.15], [0, -0.22], [-0.095, -0.15], [-0.165, -0.02]],
      0.030, 0.008, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }
    ));
    const bossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028, 0)));

    const matHeraldryDecal = makeCanvasDecal('mat_tilt_heraldry_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: pal.cloth,
        primaryColor: pal.brass,
        accentColor: pal.clothAlt,
        transparentBg: false
      });
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = pal.clothAlt;
      ctx2d.font = 'bold 34px serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('LISTS', w * 0.5, h * 0.86, w - 48);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.18 });

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'front' : 'back';
      const drapeZ = sz * (L.plankD * 0.5 + 0.024);

      const drape = markNamedPart(makeMesh(`tilt_heraldic_drape_${fTag}`, drapeGeo, matCloth));
      drape.position.set(0, drapeY, drapeZ);
      drape.receiveShadow = false;
      animGroup.add(drape);

      const trimBar = makeMesh(`tilt_drape_trim_${fTag}`, trimBarGeo, matBrass);
      trimBar.position.set(0, drapeY + 0.006, drapeZ + sz * 0.006);
      animGroup.add(trimBar);

      for (const gx of [-0.62, -0.32, 0.32, 0.62]) {
        const grommet = makeMesh(`tilt_drape_rivet_${fTag}_${gx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(gx) * 10)}`, rivetGeo, matBrass);
        grommet.position.set(gx, drapeY + 0.006, drapeZ + sz * 0.016);
        animGroup.add(grommet);
      }

      const shield = markNamedPart(makeMesh(`tilt_heraldic_shield_${fTag}`, shieldGeo, matClothAlt));
      shield.position.set(0, L.barrierH * 0.56, sz * (L.battenD * 0.5 + 0.024));
      animGroup.add(shield);

      mountSurfaceDecal(`tilt_shield_decal_${fTag}`, shield, matHeraldryDecal, [0.24, 0.28], {
        face: sz > 0 ? '+z' : '-z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
      });

      const boss = makeMesh(`tilt_shield_boss_${fTag}`, bossGeo, matGlow, false);
      boss.position.set(0, L.barrierH * 0.56 + 0.15, sz * (L.battenD * 0.5 + 0.044));
      animGroup.add(boss);
    }
    drapeGeo.dispose(); trimBarGeo.dispose(); shieldGeo.dispose(); bossGeo.dispose();
  }
  rivetGeo.dispose();

  if (finialStyle === 'pennant_lance') {
    const lanceTipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.056, 0], [0.062, 0.032], [0.036, 0.068], [0.044, 0.10],
      [0.024, 0.135], [0.028, 0.32], [0.034, 0.36], [0.018, 0.44], [0, 0.50]
    ], 12));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const px = sx * L.postX;

      const finial = markNamedPart(makeMesh(`tilt_lance_finial_${tag}`, lanceTipGeo, matBrass));
      finial.position.set(px, L.postH - 0.012, 0);
      animGroup.add(finial);

      const flagGeo = makeSubdividedSheet(0.16, 0.36, 0.010, {
        segX: 3, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.18,
        pleatAmp: 0.014, pleatCount: 2, centered: false
      });
      flagGeo.rotateZ(Math.PI * 0.5);
      flagGeo.rotateY(-Math.PI * 0.5);

      const flagRig = bindAutoSkinByAxis(`tilt_pennant_${tag}`, flagGeo, matCloth, {
        boneCount: 3,
        bonePrefix: `flag_${tag}`,
        axis: 'z',
        invert: true,
        pinRoot: true,
        parent: animGroup,
        ignoreGroundAlign: true,
        shadow: true
      });
      flagRig.group.position.set(px, L.pennantY, -0.024);
      flagRig.mesh.receiveShadow = false;
      flagGeo.dispose();
    }
    lanceTipGeo.dispose();
  } else if (finialStyle === 'iron_lantern') {
    const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.042, 0.13, 0.008, 1, 2.8));
    const lanternGlassGeo = makeRoundedBox(0.115, 0.175, 0.115, 0.012, 1, 2.6);
    const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.042, 0));
    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.095, 0], [0.088, 0.026], [0.056, 0.068], [0.024, 0.108], [0, 0.135]
    ], 8));
    const cageBarGeo = makeRoundedBox(0.014, 0.185, 0.014, 0.003, 1, 2.6);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const px = sx * L.postX;
      const baseY = L.postH - 0.008;

      const lBase = markNamedPart(makeMesh(`tilt_lantern_base_${tag}`, lanternBaseGeo, matIron));
      lBase.position.set(px, baseY + 0.021, 0);
      animGroup.add(lBase);

      const lGlass = makeMesh(`tilt_lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
      lGlass.position.set(px, baseY + 0.125, 0);
      animGroup.add(lGlass);

      const lCore = markNamedPart(makeMesh(`tilt_lantern_core_${tag}`, lanternCoreGeo, matGlow, false));
      lCore.position.set(px, baseY + 0.122, 0);
      animGroup.add(lCore);

      const lCap = makeMesh(`tilt_lantern_cap_${tag}`, lanternCapGeo, matIron);
      lCap.position.set(px, baseY + 0.210, 0);
      animGroup.add(lCap);

      for (const cx of [-1, 1]) {
        for (const cz of [-1, 1]) {
          const bar = makeMesh(`tilt_lantern_bar_${tag}_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`, cageBarGeo, matIron);
          bar.position.set(px + cx * 0.058, baseY + 0.125, cz * 0.058);
          animGroup.add(bar);
        }
      }
    }
    lanternBaseGeo.dispose(); lanternGlassGeo.dispose();
    lanternCoreGeo.dispose(); lanternCapGeo.dispose(); cageBarGeo.dispose();
  } else {
    const orbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.056, 0], [0.060, 0.026], [0.036, 0.052], [0.062, 0.095],
      [0.066, 0.132], [0.050, 0.168], [0.022, 0.190], [0, 0.205]
    ], 14));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const orb = markNamedPart(makeMesh(`tilt_brass_finial_${tag}`, orbGeo, matBrass));
      orb.position.set(sx * L.postX, L.postH - 0.010, 0);
      animGroup.add(orb);
    }
    orbGeo.dispose();
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [0, L.barrierH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addAutoCollider(animGroup, {
    name: 'col_tilt_barrier',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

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