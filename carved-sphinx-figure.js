// Asset: carved_sphinx_figure | Pack: ancient_egypt | OpenPoly3D V1.0 Recipe
// Sculpted recumbent sandstone sphinx figure on a stepped hieroglyphic plinth with Nemes headdress, Dream Stele, and night-lit braziers.

export const meta = {
  id: 'carved_sphinx_figure',
  name: 'Carved Sphinx Figure',
  pack: 'ancient_egypt',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_statue', 'night_braziers', 'customizable_colorway'],
  sceneTags: ['egypt', 'sphinx', 'statue', 'carved', 'sandstone', 'ancient', 'diorama', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ceremonial approach point aligned to the stepped plinth',
    roof_mount: 'Crown apex above the Nemes headdress for status VFX or sun-disc ornaments',
    top_stack: 'Offering ledge in front of the Dream Stele for small relics or scrolls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunlit_sandstone',
      options: ['sunlit_sandstone', 'royal_alabaster', 'obsidian_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.22,
      max: 0.52,
      step: 0.05
    },
    hasCeremonialAccents: {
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
      label: 'Sunlit Sandstone Sphinx',
      values: { colorway: 'sunlit_sandstone', accentColor: '', plinthHeight: 0.34, hasCeremonialAccents: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desert Relic',
      values: { colorway: 'sunlit_sandstone', accentColor: '', plinthHeight: 0.22, hasCeremonialAccents: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Alabaster Guardian',
      values: { colorway: 'royal_alabaster', accentColor: '', plinthHeight: 0.52, hasCeremonialAccents: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Obsidian Sanctum Night',
      values: { colorway: 'obsidian_gilded', accentColor: '#00E5FF', plinthHeight: 0.38, hasCeremonialAccents: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Alabaster Monolith Bare',
      values: { colorway: 'royal_alabaster', accentColor: '#FF9E2C', plinthHeight: 0.44, hasCeremonialAccents: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'egyptian_sandstone_obelisk',
    'golden_scarab_pedestal',
    'temple_papyrus_column',
    'desert_sandstone_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
    createCreatureTorsoSpec, makeConformedSaddlePad, makeSculptedPawOrHoof,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunlit_sandstone', 'royal_alabaster', 'obsidian_gilded'], 'sunlit_sandstone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.22, 0.52, 0.34);
  const hasCeremonialAccents = options.hasCeremonialAccents !== undefined ? Boolean(options.hasCeremonialAccents) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasCeremonialAccents, nightMode, scale: S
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
    sunlit_sandstone: {
      stone: '#DFBD86',
      plinth: '#B89462',
      trimStone: '#C9A46E',
      lapis: '#214E8A',
      gold: '#D9A744',
      bronze: '#6D5236',
      obsidian: '#262A34',
      glow: '#FF9E2C'
    },
    royal_alabaster: {
      stone: '#EFE8D8',
      plinth: '#C9BFA8',
      trimStone: '#DDD3BE',
      lapis: '#1F6F78',
      gold: '#E4B84A',
      bronze: '#705A40',
      obsidian: '#2A303A',
      glow: '#FFB347'
    },
    obsidian_gilded: {
      stone: '#3D424E',
      plinth: '#2A2E38',
      trimStone: '#4B5260',
      lapis: '#1E4A7A',
      gold: '#E6B94C',
      bronze: '#5A4A36',
      obsidian: '#181C24',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunlit_sandstone;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthTotalH = plinthHeight * S;
  const plinthLowH = plinthTotalH * 0.56;
  const plinthTopH = plinthTotalH * 0.44;
  const plinthW = 1.48 * S;
  const plinthD = 2.32 * S;
  const plinthTopW = plinthW - 0.18 * S;
  const plinthTopD = plinthD - 0.22 * S;
  const baseY = plinthLowH + plinthTopH;

  const bodyLen = 1.18 * S;
  const chestRx = 0.30 * S;
  const chestRy = 0.27 * S;
  const torsoY = baseY + chestRy * 0.78;
  const torsoZ = -0.14 * S;

  const headH = 0.44 * S;
  const neckBaseY = torsoY + chestRy * 0.62;
  const neckZ = torsoZ + bodyLen * 0.36;
  const headCenterY = neckBaseY + 0.34 * S;
  const headZ = neckZ + 0.05 * S;

  const foreLegX = 0.22 * S;
  const foreLegZStart = torsoZ + bodyLen * 0.34;
  const foreLegZEnd = baseY > 0 ? 0.72 * S : 0.72 * S;
  const steleZ = 0.62 * S;

  const L = strictLayout({
    S,
    smoothness: roleProfile.smoothness || 2.45,
    plinthTotalH,
    plinthLowH,
    plinthTopH,
    plinthW,
    plinthD,
    plinthTopW,
    plinthTopD,
    baseY,
    bodyLen,
    chestRx,
    chestRy,
    torsoY,
    torsoZ,
    headH,
    neckBaseY,
    neckZ,
    headCenterY,
    headZ,
    foreLegX,
    foreLegZStart,
    foreLegZEnd,
    steleZ,
    rBrazier: 0.13 * S,
    rUrn: 0.095 * S,
    rEye: 0.028 * S
  });

  const matStone = makeMat('mat_sphinx_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matPlinth = makeMat('mat_sphinx_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matTrimStone = makeMat('mat_sphinx_trim_stone', 'secondary_trim', {
    color: pal.trimStone,
    roughness: 0.80,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone'
  });
  const matLapis = makeMat('mat_sphinx_lapis', 'cloth_accent', {
    color: pal.lapis,
    roughness: 0.44,
    metalness: 0.08
  });
  const matGold = makeMat('mat_sphinx_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBronze = makeMat('mat_sphinx_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matObsidian = makeMat('mat_sphinx_obsidian', 'primary_surface', {
    color: pal.obsidian,
    roughness: 0.14,
    metalness: 0.20
  });
  const matEmissive = makeMat('mat_sphinx_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunlit_sandstone;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sphinx_stone) matByName.mat_sphinx_stone.color.set(p.stone);
    if (matByName.mat_sphinx_plinth) matByName.mat_sphinx_plinth.color.set(p.plinth);
    if (matByName.mat_sphinx_trim_stone) matByName.mat_sphinx_trim_stone.color.set(p.trimStone);
    if (matByName.mat_sphinx_lapis) matByName.mat_sphinx_lapis.color.set(p.lapis);
    if (matByName.mat_sphinx_gold) matByName.mat_sphinx_gold.color.set(p.gold);
    if (matByName.mat_sphinx_bronze) matByName.mat_sphinx_bronze.color.set(p.bronze);
    if (matByName.mat_sphinx_obsidian) matByName.mat_sphinx_obsidian.color.set(p.obsidian);
    if (matByName.mat_sphinx_glow) {
      matByName.mat_sphinx_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sphinx_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_sphinx_glow, gHex, 1.55);
    }
  });

  // 1. Stepped Ceremonial Plinth & Hieroglyphic Cartouches
  const plinthLowGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW, L.plinthLowH, L.plinthD, 0.042 * S, 2, L.smoothness, 0.96)
  );
  const plinthLow = markNamedPart(makeMesh('sphinx_plinth_lower', plinthLowGeo, matPlinth));
  plinthLow.position.set(0, L.plinthLowH * 0.5, 0);
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthTopW, L.plinthTopH + 0.012 * S, L.plinthTopD, 0.034 * S, 2, L.smoothness, 0.97)
  );
  const plinthTop = markNamedPart(makeMesh('sphinx_plinth_upper', plinthTopGeo, matTrimStone));
  plinthTop.position.set(0, L.plinthLowH + L.plinthTopH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const corniceLipGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthTopW + 0.044 * S, 0.032 * S, L.plinthTopD + 0.044 * S, 0.010 * S, 1, 2.5)
  );
  const corniceLip = makeMesh('sphinx_plinth_cornice', corniceLipGeo, matGold);
  corniceLip.position.set(0, L.baseY - 0.014 * S, 0);
  animGroup.add(corniceLip);
  corniceLipGeo.dispose();

  const frontPlaqueGeo = makeRecessedPanel(0.58 * S, L.plinthLowH * 0.72, 0.055 * S, 0.036 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' });
  const frontPlaque = markNamedPart(makeMesh('sphinx_front_plaque', frontPlaqueGeo, matTrimStone));
  frontPlaque.position.set(0, L.plinthLowH * 0.52, L.plinthD * 0.5 + 0.006 * S);
  animGroup.add(frontPlaque);

  const rearPlaque = makeMesh('sphinx_rear_plaque', frontPlaqueGeo, matTrimStone);
  rearPlaque.position.set(0, L.plinthLowH * 0.52, -(L.plinthD * 0.5 + 0.006 * S));
  rearPlaque.rotation.y = Math.PI;
  animGroup.add(rearPlaque);
  frontPlaqueGeo.dispose();

  const matHieroglyphDecal = makeCanvasDecal('mat_sphinx_hieroglyph_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
      bgColor: pal.plinth,
      primaryColor: pal.gold,
      accentColor: pal.lapis
    });
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.14 });

  mountSurfaceDecal('sphinx_front_hieroglyphs', frontPlaque, matHieroglyphDecal, [0.46 * S, L.plinthLowH * 0.52], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.024 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('sphinx_rear_hieroglyphs', rearPlaque, matHieroglyphDecal, [0.46 * S, L.plinthLowH * 0.52], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.024 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matSunburstDecal = makeCanvasDecal('mat_sphinx_sunburst_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: pal.plinth,
      primaryColor: pal.gold,
      accentColor: pal.lapis
    });
  }, { width: 256, height: 256, roughness: 0.56, metalness: 0.18, clipCircle: true });

  const sideMedallionSize = Math.min(L.plinthLowH * 0.72, 0.24 * S);
  mountSurfaceDecal('sphinx_side_sunburst_l', plinthLow, matSunburstDecal, [sideMedallionSize, sideMedallionSize], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('sphinx_side_sunburst_r', plinthLow, matSunburstDecal, [sideMedallionSize, sideMedallionSize], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 2. Recumbent Lion Body, Sculpted Haunches, Paws & Asymmetric Curled Tail
  const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.78, 0.90, 0.035 * S, {
    proportionMode: 'heroic_steed',
    dorsalRidge: 0.028 * S,
    sternalKeel: 0.024 * S,
    bellyFlat: 0.28,
    muscleProfile: { pectoralBulge: 0.025 * S, flankTuck: 0.02 * S, haunchFlare: 0.03 * S }
  });
  const torsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14, capStart: true, capEnd: true, smoothCapNormals: true });
  const torsoMesh = markNamedPart(makeMesh('sphinx_lion_torso', torsoGeo, matStone));
  torsoMesh.position.set(0, L.torsoY, L.torsoZ);
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  // Carved royal back mantle draped over the lion's spine (back_34 & top_down focal detail)
  const mantleGeo = makeConformedSaddlePad(torsoSpec, -L.bodyLen * 0.34, L.bodyLen * 0.22, {
    segZ: 14,
    segA: 14,
    spanAngleDeg: 118,
    thickness: 0.024 * S,
    clearance: 0.008 * S
  });
  const mantleMesh = markNamedPart(makeMesh('sphinx_royal_mantle', mantleGeo, matLapis));
  mantleMesh.position.set(0, L.torsoY, L.torsoZ);
  animGroup.add(mantleMesh);
  mantleGeo.dispose();

  const mantleTrimGeo = makeConformedSaddlePad(torsoSpec, -L.bodyLen * 0.36, L.bodyLen * 0.24, {
    segZ: 12,
    segA: 12,
    spanAngleDeg: 124,
    thickness: 0.014 * S,
    clearance: 0.002 * S
  });
  const mantleTrim = makeMesh('sphinx_mantle_trim', mantleTrimGeo, matGold);
  mantleTrim.position.set(0, L.torsoY, L.torsoZ);
  animGroup.add(mantleTrim);
  mantleTrimGeo.dispose();

  // Proud carved chest pectoral & tiered Usekh collar
  const chestPectoralGeo = makeSmoothBlob(0.24 * S, {
    wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.18, scaleY: 0.96, scaleZ: 0.78, seed: 11
  });
  const chestPectoral = makeMesh('sphinx_chest_pectoral', chestPectoralGeo, matStone);
  chestPectoral.position.set(0, L.torsoY + 0.06 * S, L.torsoZ + L.bodyLen * 0.42);
  animGroup.add(chestPectoral);
  chestPectoralGeo.dispose();

  for (const [ci, cyOff, cRad, cTube, cMat] of [
    [1, 0.14 * S, 0.225 * S, 0.024 * S, matGold],
    [2, 0.095 * S, 0.245 * S, 0.022 * S, matLapis],
    [3, 0.052 * S, 0.262 * S, 0.020 * S, matGold]
  ]) {
    const collarArcPts = [];
    for (let k = 0; k <= 10; k++) {
      const ang = -Math.PI * 0.44 + (k / 10) * Math.PI * 0.88;
      collarArcPts.push([
        Math.sin(ang) * cRad,
        L.torsoY + cyOff - Math.cos(ang) * 0.045 * S,
        L.torsoZ + L.bodyLen * 0.33 + Math.cos(ang) * cRad * 0.95
      ]);
    }
    const collarGeo = makeTaperedTube(collarArcPts, [cTube * 0.75, cTube, cTube * 0.75], 12, 8, { profile: 'd_trim' });
    const collarBand = makeMesh(`sphinx_usekh_collar_${ci}`, collarGeo, cMat);
    animGroup.add(collarBand);
    collarGeo.dispose();
  }

  // Outstretched Front Forearms + Sculpted Lion Paws
  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const shoulderGeo = makeSmoothBlob(0.17 * S, {
      wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, scaleX: 0.86, scaleY: 1.15, scaleZ: 1.05, seed: sgn > 0 ? 17 : 19
    });
    const shoulder = makeMesh(`sphinx_shoulder_${side}`, shoulderGeo, matStone);
    shoulder.position.set(sgn * (L.chestRx * 0.82), L.torsoY + 0.04 * S, L.torsoZ + L.bodyLen * 0.34);
    animGroup.add(shoulder);
    shoulderGeo.dispose();

    const armPts = [
      [sgn * (L.foreLegX + 0.02 * S), L.torsoY - 0.02 * S, L.foreLegZStart],
      [sgn * L.foreLegX, L.baseY + 0.115 * S, L.foreLegZStart + 0.24 * S],
      [sgn * L.foreLegX, L.baseY + 0.095 * S, L.foreLegZEnd]
    ];
    const armGeo = makeTaperedTube(armPts, [0.118 * S, 0.095 * S, 0.082 * S], 12, 10, { profile: 'round' });
    const forearm = markNamedPart(makeMesh(`sphinx_forearm_${side}`, armGeo, matStone));
    animGroup.add(forearm);
    armGeo.dispose();

    const wristCuffGeo = makeRoundedBox(0.185 * S, 0.068 * S, 0.072 * S, 0.016 * S, 1, 2.5);
    const wristCuff = makeMesh(`sphinx_wrist_band_${side}`, wristCuffGeo, matGold);
    wristCuff.position.set(sgn * L.foreLegX, L.baseY + 0.088 * S, L.foreLegZEnd - 0.05 * S);
    animGroup.add(wristCuff);
    wristCuffGeo.dispose();

    const paw = makeSculptedPawOrHoof(`sphinx_front_paw_${side}`, 'feline_paw', {
      primary: matStone,
      claw: matTrimStone,
      pad: matPlinth
    }, { scale: 1.32 * S });
    paw.position.set(sgn * L.foreLegX, L.baseY - 0.008 * S, L.foreLegZEnd + 0.075 * S);
    animGroup.add(paw);
  }

  // Folded Hind Haunches, Lower Legs & Rear Paws
  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const haunchGeo = makeSmoothBlob(0.21 * S, {
      wSeg: 12, hSeg: 10, amp: 0.05, freq: 2.0, scaleX: 0.72, scaleY: 1.04, scaleZ: 1.24, seed: sgn > 0 ? 23 : 29
    });
    const haunch = markNamedPart(makeMesh(`sphinx_haunch_${side}`, haunchGeo, matStone));
    haunch.position.set(sgn * (L.chestRx * 0.88), L.baseY + 0.19 * S, L.torsoZ - L.bodyLen * 0.30);
    animGroup.add(haunch);
    haunchGeo.dispose();

    const hindPts = [
      [sgn * (L.chestRx * 0.96), L.baseY + 0.11 * S, L.torsoZ - L.bodyLen * 0.44],
      [sgn * (L.chestRx * 1.06), L.baseY + 0.072 * S, L.torsoZ - L.bodyLen * 0.18],
      [sgn * (L.chestRx * 1.04), L.baseY + 0.068 * S, L.torsoZ + L.bodyLen * 0.04]
    ];
    const hindGeo = makeTaperedTube(hindPts, [0.092 * S, 0.074 * S, 0.064 * S], 10, 8, { profile: 'round' });
    const hindLeg = makeMesh(`sphinx_hind_leg_${side}`, hindGeo, matStone);
    animGroup.add(hindLeg);
    hindGeo.dispose();

    const rearPaw = makeSculptedPawOrHoof(`sphinx_rear_paw_${side}`, 'feline_paw', {
      primary: matStone,
      claw: matTrimStone,
      pad: matPlinth
    }, { scale: 1.05 * S });
    rearPaw.position.set(sgn * (L.chestRx * 1.04), L.baseY - 0.008 * S, L.torsoZ + L.bodyLen * 0.10);
    animGroup.add(rearPaw);
  }

  // Asymmetric Curled Lion Tail wrapping around the right haunch (-X)
  const tailPts = [
    [0, L.torsoY + 0.02 * S, L.torsoZ - L.bodyLen * 0.46],
    [-0.18 * S, L.baseY + 0.12 * S, L.torsoZ - L.bodyLen * 0.56],
    [-0.36 * S, L.baseY + 0.075 * S, L.torsoZ - L.bodyLen * 0.44],
    [-0.41 * S, L.baseY + 0.072 * S, L.torsoZ - L.bodyLen * 0.16],
    [-0.37 * S, L.baseY + 0.125 * S, L.torsoZ + L.bodyLen * 0.02]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.056 * S, 0.042 * S, 0.036 * S, 0.032 * S, 0.028 * S], 16, 8, { profile: 'round' });
  const tailMesh = markNamedPart(makeMesh('sphinx_curled_tail', tailGeo, matStone));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const tuftGeo = makeLatheProfile([
    [0, -0.055 * S], [0.034 * S, -0.03 * S], [0.048 * S, 0.01 * S], [0.030 * S, 0.055 * S], [0, 0.09 * S]
  ], 10);
  const tailTuft = makeMesh('sphinx_tail_tuft', tuftGeo, matTrimStone);
  tailTuft.position.set(-0.365 * S, L.baseY + 0.145 * S, L.torsoZ + L.bodyLen * 0.055);
  tailTuft.rotation.set(Math.PI * 0.36, 0.18, 0);
  animGroup.add(tailTuft);
  tuftGeo.dispose();

  // 3. Dream Stele (Iconic Arched Hieroglyphic Tablet between the Front Paws)
  const steleW = 0.24 * S;
  const steleH = 0.36 * S;
  const stelePts = [
    [-steleW * 0.5, 0],
    [steleW * 0.5, 0],
    [steleW * 0.48, steleH * 0.68]
  ];
  for (let k = 1; k <= 7; k++) {
    const ang = (k / 8) * Math.PI;
    stelePts.push([Math.cos(ang) * steleW * 0.48, steleH * 0.68 + Math.sin(ang) * steleW * 0.48]);
  }
  stelePts.push([-steleW * 0.48, steleH * 0.68]);
  const steleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stelePts, 0.056 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const dreamStele = markNamedPart(makeMesh('sphinx_dream_stele', steleGeo, matPlinth));
  dreamStele.position.set(0, L.baseY - 0.012 * S, L.steleZ);
  animGroup.add(dreamStele);
  steleGeo.dispose();

  mountSurfaceDecal('sphinx_stele_inscription', dreamStele, matHieroglyphDecal, [steleW * 0.72, steleH * 0.56], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const steleScarabGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const steleScarab = makeMesh('sphinx_stele_scarab', steleScarabGeo, matEmissive, false);
  steleScarab.scale.set(1.15, 0.85, 0.55);
  steleScarab.position.set(0, L.baseY + steleH * 0.78, L.steleZ + 0.036 * S);
  animGroup.add(steleScarab);
  steleScarabGeo.dispose();

  // 4. Sculpted Pharaoh Head, Facial Features, Nemes Headdress & Uraeus Cobra
  const neckGeo = makeLatheProfile([
    [0, 0], [0.165 * S, 0], [0.145 * S, 0.11 * S], [0.132 * S, 0.24 * S], [0.125 * S, 0.30 * S], [0, 0.30 * S]
  ], 14);
  const neckMesh = markNamedPart(makeMesh('sphinx_neck', neckGeo, matStone));
  neckMesh.position.set(0, L.neckBaseY - 0.05 * S, L.neckZ);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const headGeo = makeVinylHead(L.headH, 16);
  const headMesh = markNamedPart(makeMesh('sphinx_pharaoh_head', headGeo, matStone));
  headMesh.position.set(0, L.headCenterY, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Stylized Pharaoh Face: Nose bridge, lips, kohl-lined almond eyes & brows
  const nosePos = evalVinylHeadPoint(L.headH, 0, -4, 0.014 * S);
  const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.095 * S, 0.048 * S, 0.010 * S, 1, 2.6, 0.72));
  const noseMesh = makeMesh('sphinx_nose', noseGeo, matStone);
  noseMesh.position.set(nosePos[0], L.headCenterY + nosePos[1], L.headZ + nosePos[2]);
  noseMesh.rotation.x = -0.14;
  animGroup.add(noseMesh);
  noseGeo.dispose();

  const lipPos = evalVinylHeadPoint(L.headH, 0, -24, 0.008 * S);
  const lipGeo = makeTaperedTube([
    [-0.048 * S, 0.004 * S, -0.010 * S],
    [0, -0.002 * S, 0.006 * S],
    [0.048 * S, 0.004 * S, -0.010 * S]
  ], [0.009 * S, 0.014 * S, 0.009 * S], 10, 6, { profile: 'round' });
  const lipMesh = makeMesh('sphinx_lips', lipGeo, matTrimStone);
  lipMesh.position.set(lipPos[0], L.headCenterY + lipPos[1], L.headZ + lipPos[2]);
  animGroup.add(lipMesh);
  lipGeo.dispose();

  const eyeCoreGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const ePos = evalVinylHeadPoint(L.headH, sgn * 25, 6, 0.004 * S);
    const eyeOrb = makeMesh(`sphinx_eye_${side}`, eyeCoreGeo, matObsidian);
    eyeOrb.scale.set(1.22, 0.72, 0.52);
    eyeOrb.position.set(ePos[0], L.headCenterY + ePos[1], L.headZ + ePos[2]);
    eyeOrb.rotation.y = sgn * 0.34;
    animGroup.add(eyeOrb);

    const kohlPts = [
      evalVinylHeadPoint(L.headH, sgn * 15, 9, 0.008 * S),
      evalVinylHeadPoint(L.headH, sgn * 26, 12, 0.009 * S),
      evalVinylHeadPoint(L.headH, sgn * 41, 8, 0.008 * S)
    ];
    const kohlGeo = makeTaperedTube(kohlPts, [0.007 * S, 0.010 * S, 0.005 * S], 8, 6, { profile: 'd_trim' });
    const kohlLine = makeMesh(`sphinx_kohl_brow_${side}`, kohlGeo, matLapis);
    kohlLine.position.set(0, L.headCenterY, L.headZ);
    animGroup.add(kohlLine);
    kohlGeo.dispose();
  }
  eyeCoreGeo.dispose();

  // Iconic Nemes Headdress: Crown dome + flared trapezoidal side wings + gold stripes + front lappets + rear queue
  const nemesCapGeo = makeHelmetShell(L.headH, {
    style: 'dome_helm',
    expand: 0.032 * S,
    crownExpand: 0.048 * S,
    sideExpand: 0.042 * S,
    backExpand: 0.056 * S,
    wallThick: 0.024 * S,
    frontCutRatio: 0.24,
    sideCutRatio: -0.02,
    backCutRatio: -0.34
  });
  const nemesCap = markNamedPart(makeMesh('sphinx_nemes_crown', nemesCapGeo, matLapis));
  nemesCap.position.set(0, L.headCenterY, L.headZ);
  animGroup.add(nemesCap);
  nemesCapGeo.dispose();

  const diademPts = [];
  for (let k = 0; k <= 12; k++) {
    const az = -66 + (k / 12) * 132;
    diademPts.push(evalVinylHeadPoint(L.headH, az, 28, 0.036 * S));
  }
  const diademGeo = makeTaperedTube(diademPts, 0.018 * S, 14, 8, { profile: 'd_trim' });
  const diademBand = makeMesh('sphinx_nemes_diadem', diademGeo, matGold);
  diademBand.position.set(0, L.headCenterY, L.headZ);
  animGroup.add(diademBand);
  diademGeo.dispose();

  const wingPts = [
    [0, 0.16 * S],
    [0.24 * S, 0.11 * S],
    [0.28 * S, -0.15 * S],
    [0.14 * S, -0.24 * S],
    [0, -0.18 * S]
  ];
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.095 * S, 0.016 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const stripeGeo = makeRoundedBox(0.24 * S, 0.024 * S, 0.112 * S, 0.006 * S, 1, 2.5);
  const lappetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.34 * S, 0.068 * S, 0.016 * S, 2, 2.45, 0.84));
  const lappetBandGeo = makeRoundedBox(0.124 * S, 0.022 * S, 0.078 * S, 0.005 * S, 1, 2.4);

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const nemesWing = markNamedPart(makeMesh(`sphinx_nemes_wing_${side}`, wingGeo, matLapis));
    nemesWing.position.set(sgn * 0.14 * S, L.headCenterY + 0.02 * S, L.headZ - 0.02 * S);
    if (sgn < 0) nemesWing.rotation.y = Math.PI;
    nemesWing.rotation.y += sgn * (-0.28);
    animGroup.add(nemesWing);

    for (const [si, sy] of [[1, 0.09 * S], [2, 0.01 * S], [3, -0.07 * S], [4, -0.15 * S]]) {
      const stripe = makeMesh(`sphinx_nemes_stripe_${side}_${si}`, stripeGeo, matGold);
      stripe.position.set(sgn * 0.255 * S, L.headCenterY + sy, L.headZ - 0.032 * S);
      stripe.rotation.y = sgn * (-0.28);
      stripe.rotation.z = sgn * (-0.12);
      animGroup.add(stripe);
    }

    const lappet = markNamedPart(makeMesh(`sphinx_nemes_lappet_${side}`, lappetGeo, matLapis));
    lappet.position.set(sgn * 0.155 * S, L.headCenterY - 0.24 * S, L.headZ + 0.095 * S);
    lappet.rotation.x = -0.18;
    animGroup.add(lappet);

    for (const [bi, by] of [[1, -0.16 * S], [2, -0.24 * S], [3, -0.32 * S]]) {
      const lBand = makeMesh(`sphinx_lappet_band_${side}_${bi}`, lappetBandGeo, matGold);
      lBand.position.set(sgn * 0.155 * S, L.headCenterY + by, L.headZ + 0.098 * S + (by + 0.24 * S) * 0.18);
      lBand.rotation.x = -0.18;
      animGroup.add(lBand);
    }
  }
  wingGeo.dispose(); stripeGeo.dispose(); lappetGeo.dispose(); lappetBandGeo.dispose();

  // Rear Nemes Queue (essential back_34 sculptural anchor)
  const queuePts = [
    [0, L.headCenterY - 0.02 * S, L.headZ - 0.21 * S],
    [0, L.headCenterY - 0.16 * S, L.headZ - 0.24 * S],
    [0, L.headCenterY - 0.34 * S, L.headZ - 0.20 * S]
  ];
  const queueGeo = makeTaperedTube(queuePts, [0.074 * S, 0.052 * S, 0.036 * S], 10, 8, { profile: 'round' });
  const nemesQueue = markNamedPart(makeMesh('sphinx_nemes_queue', queueGeo, matLapis));
  animGroup.add(nemesQueue);
  queueGeo.dispose();

  const queueClaspGeo = makeRoundedBox(0.088 * S, 0.034 * S, 0.088 * S, 0.010 * S, 1, 2.5);
  const queueClasp = makeMesh('sphinx_queue_clasp', queueClaspGeo, matGold);
  queueClasp.position.set(0, L.headCenterY - 0.28 * S, L.headZ - 0.215 * S);
  animGroup.add(queueClasp);
  queueClaspGeo.dispose();

  // Royal Uraeus Cobra at the forehead center
  const uraeusBase = evalVinylHeadPoint(L.headH, 0, 32, 0.044 * S);
  const uraeusPts = [
    [0, L.headCenterY + uraeusBase[1] - 0.02 * S, L.headZ + uraeusBase[2] - 0.01 * S],
    [0, L.headCenterY + uraeusBase[1] + 0.04 * S, L.headZ + uraeusBase[2] + 0.024 * S],
    [0, L.headCenterY + uraeusBase[1] + 0.11 * S, L.headZ + uraeusBase[2] + 0.016 * S],
    [0, L.headCenterY + uraeusBase[1] + 0.125 * S, L.headZ + uraeusBase[2] + 0.046 * S]
  ];
  const uraeusGeo = makeTaperedTube(uraeusPts, [0.020 * S, 0.024 * S, 0.022 * S, 0.015 * S], 10, 8, { profile: 'round' });
  const uraeusMesh = markNamedPart(makeMesh('sphinx_uraeus_cobra', uraeusGeo, matGold));
  animGroup.add(uraeusMesh);
  uraeusGeo.dispose();

  const uraeusHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.036 * S, -0.02 * S], [0.036 * S, -0.02 * S], [0.028 * S, 0.042 * S], [0, 0.056 * S], [-0.028 * S, 0.042 * S]
  ], 0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const uraeusHood = makeMesh('sphinx_uraeus_hood', uraeusHoodGeo, matGold);
  uraeusHood.position.set(0, L.headCenterY + uraeusBase[1] + 0.068 * S, L.headZ + uraeusBase[2] + 0.018 * S);
  animGroup.add(uraeusHood);
  uraeusHoodGeo.dispose();

  const uraeusGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const uraeusGem = makeMesh('sphinx_uraeus_gem', uraeusGemGeo, matEmissive, false);
  uraeusGem.position.set(0, L.headCenterY + uraeusBase[1] + 0.072 * S, L.headZ + uraeusBase[2] + 0.034 * S);
  animGroup.add(uraeusGem);
  uraeusGemGeo.dispose();

  // 5. Ceremonial Accents (Structure Knob): Royal Beard, Corner Braziers & Asymmetric Offering Urn
  if (hasCeremonialAccents) {
    const chinPos = evalVinylHeadPoint(L.headH, 0, -48, 0.006 * S);
    const beardPts = [
      [0, L.headCenterY + chinPos[1] + 0.01 * S, L.headZ + chinPos[2]],
      [0, L.headCenterY + chinPos[1] - 0.11 * S, L.headZ + chinPos[2] + 0.014 * S],
      [0, L.headCenterY + chinPos[1] - 0.19 * S, L.headZ + chinPos[2] + 0.042 * S]
    ];
    const beardGeo = makeTaperedTube(beardPts, [0.032 * S, 0.028 * S, 0.024 * S], 10, 8, { profile: 'rect', squareness: 0.65 });
    const beardMesh = markNamedPart(makeMesh('sphinx_royal_beard', beardGeo, matLapis));
    animGroup.add(beardMesh);
    beardGeo.dispose();

    const beardBandGeo = makeRoundedBox(0.064 * S, 0.018 * S, 0.064 * S, 0.005 * S, 1, 2.4);
    for (const [bi, byOff] of [[1, -0.055 * S], [2, -0.125 * S]]) {
      const bBand = makeMesh(`sphinx_beard_band_${bi}`, beardBandGeo, matGold);
      bBand.position.set(0, L.headCenterY + chinPos[1] + byOff, L.headZ + chinPos[2] + 0.012 * S);
      animGroup.add(bBand);
    }
    beardBandGeo.dispose();

    // Twin Lotus Braziers clamped strictly inside lower plinth front corners
    const brazierPedGeo = makeLatheProfile([
      [0, 0], [L.rBrazier * 0.92, 0], [L.rBrazier * 0.72, 0.04 * S],
      [L.rBrazier * 0.44, 0.16 * S], [L.rBrazier * 0.56, 0.24 * S],
      [L.rBrazier, 0.30 * S], [L.rBrazier * 0.86, 0.33 * S], [0, 0.28 * S]
    ], 14);
    const emberGeo = makeSmoothBlob(L.rBrazier * 0.68, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.0, scaleX: 1.0, scaleY: 0.76, scaleZ: 1.0, seed: 41
    });
    const brazierX = L.plinthW * 0.5 - L.rBrazier - 0.04 * S;
    const brazierZ = L.plinthD * 0.5 - L.rBrazier - 0.04 * S;

    for (const sgn of [-1, 1]) {
      const side = sgn > 0 ? 'l' : 'r';
      const brazier = markNamedPart(makeMesh(`sphinx_brazier_${side}`, brazierPedGeo, matBronze));
      brazier.position.set(sgn * brazierX, L.plinthLowH - 0.012 * S, brazierZ);
      animGroup.add(brazier);

      const ember = makeMesh(`sphinx_brazier_ember_${side}`, emberGeo, matEmissive, false);
      ember.position.set(sgn * brazierX, L.plinthLowH + 0.30 * S, brazierZ);
      animGroup.add(ember);
    }
    brazierPedGeo.dispose();
    emberGeo.dispose();

    // Asymmetric Carved Canopic Offering Urn on the rear-left plinth ledge (+X, balancing right-curled tail)
    const urnGeo = makeLatheProfile([
      [0, 0], [L.rUrn * 0.78, 0], [L.rUrn * 0.66, 0.03 * S],
      [L.rUrn, 0.15 * S], [L.rUrn * 0.88, 0.24 * S],
      [L.rUrn * 0.56, 0.28 * S], [L.rUrn * 0.68, 0.31 * S], [0, 0.32 * S]
    ], 12);
    const urnX = L.plinthTopW * 0.5 - L.rUrn - 0.03 * S;
    const urnZ = -(L.plinthTopD * 0.5 - L.rUrn - 0.05 * S);
    const urn = markNamedPart(makeMesh('sphinx_canopic_urn', urnGeo, matTrimStone));
    urn.position.set(urnX, L.baseY - 0.008 * S, urnZ);
    urn.rotation.y = (rand() - 0.5) * 0.3;
    animGroup.add(urn);
    urnGeo.dispose();

    const urnLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rUrn * 1.1, 0.06 * S, L.rUrn * 1.1, 0.016 * S, 1, 2.5));
    const urnLid = makeMesh('sphinx_canopic_lid', urnLidGeo, matGold);
    urnLid.position.set(urnX, L.baseY + 0.325 * S, urnZ);
    animGroup.add(urnLid);
    urnLidGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  const crownTopY = L.headCenterY + L.headH * 0.56;
  addSocket('front_entry', animGroup, [0, L.plinthLowH, L.plinthD * 0.5 + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, crownTopY, L.headZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.baseY + 0.01 * S, L.steleZ + 0.20 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_sphinx_main',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}