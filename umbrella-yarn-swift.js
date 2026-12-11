// Asset: umbrella_yarn_swift | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Tabletop wooden C-clamp umbrella yarn swift with expanding scissor-lattice cage, brass hardware, yarn skein & clip-on craft light.
export const meta = {
  id: 'umbrella_yarn_swift',
  name: 'Umbrella Yarn Swift',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_craft_tool', 'expandable_lattice', 'customizable_colorway'],
  sceneTags: ['crafting', 'yarn', 'knitting', 'wood', 'artisan', 'swift', 'prop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Brass pigtail yarn-guide eyelet on the clamp arm for feeding yarn to a ball winder',
    interior_socket: 'Center of the rotating umbrella trellis for mounting a yarn skein or charm',
    top_stack: 'Top of the turned wooden spindle finial for small lightweight toppers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'birch_meadow',
      options: ['birch_meadow', 'walnut_berry', 'bamboo_ocean']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    slatCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 2
    },
    hasYarnSkein: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    expandAmount: {
      type: 'number',
      group: 'state',
      default: 0.72,
      min: 0.15,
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
      label: 'Artisan Birch Swift',
      values: { colorway: 'birch_meadow', accentColor: '', slatCount: 8, hasYarnSkein: true, expandAmount: 0.72, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Collapsed Travel Swift',
      values: { colorway: 'bamboo_ocean', accentColor: '', slatCount: 6, hasYarnSkein: false, expandAmount: 0.15, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Studio Walnut Swift',
      values: { colorway: 'walnut_berry', accentColor: '', slatCount: 10, hasYarnSkein: true, expandAmount: 0.95, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Knitting Lamp',
      values: { colorway: 'walnut_berry', accentColor: '#FF9E2C', slatCount: 8, hasYarnSkein: true, expandAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Bamboo Lattice',
      values: { colorway: 'bamboo_ocean', accentColor: '#00E5FF', slatCount: 10, hasYarnSkein: false, expandAmount: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tabletop_yarn_winder',
    'carved_wooden_yarn_bowl',
    'knitters_basket_of_skeins',
    'brass_craft_shears'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['birch_meadow', 'walnut_berry', 'bamboo_ocean'], 'birch_meadow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const slatCount = clampInt(options.slatCount, 6, 10, 8);
  const effectiveSlats = slatCount % 2 === 0 ? slatCount : slatCount - 1;
  const hasYarnSkein = options.hasYarnSkein !== undefined ? Boolean(options.hasYarnSkein) : true;
  const expandAmount = clamp(options.expandAmount, 0.15, 1.0, 0.72);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, slatCount: effectiveSlats, hasYarnSkein, expandAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    birch_meadow: { wood: '#C89B65', woodDark: '#7C512D', brass: '#D6A44A', steel: '#9AA8B6', cork: '#B8956A', yarn: '#D65A58', yarnTie: '#FFF3DC', lamp: '#FF9E2C' },
    walnut_berry: { wood: '#6E4528', woodDark: '#472B18', brass: '#D2A048', steel: '#7D8794', cork: '#9E7C54', yarn: '#9C3D6B', yarnTie: '#F7DFC4', lamp: '#FFB347' },
    bamboo_ocean: { wood: '#D8B36A', woodDark: '#8A6736', brass: '#C7A252', steel: '#B6C4D2', cork: '#C4A578', yarn: '#2D8A9E', yarnTie: '#F4F8FB', lamp: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.birch_meadow;
  const yarnHex = resolveHex(accentColor, pal.yarn);
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const baseFootH = 0.014 * S;
  const clampW = 0.145 * S;
  const clampD = 0.165 * S;
  const clampLowerH = 0.036 * S;
  const clampGapH = 0.048 * S;
  const clampUpperH = 0.044 * S;
  const clampSpineD = 0.056 * S;
  const clampTopY = baseFootH + clampLowerH + clampGapH + clampUpperH;
  const spindleBaseY = clampTopY + 0.022 * S;
  const spindleTopY = 0.635 * S;
  const finialTopY = 0.688 * S;
  const rSpindle = 0.0155 * S;
  const rHub = 0.032 * S;
  const rCage = (0.105 + 0.165 * expandAmount) * S;
  const yUpperHub = 0.545 * S;
  const yMid = (0.390 + 0.028 * expandAmount) * S;
  const cageHalfH = (0.132 - 0.024 * expandAmount) * S;
  const yTopTip = yMid + cageHalfH;
  const yBotTip = yMid - cageHalfH;
  const yLowerHub = (0.208 + 0.088 * expandAmount) * S;
  const clampScrewY = baseFootH + clampLowerH * 0.5;
  const clampScrewZ = 0.034 * S;

  const L = strictLayout({
    S, baseFootH, clampW, clampD, clampLowerH, clampGapH, clampUpperH, clampSpineD,
    clampTopY, spindleBaseY, spindleTopY, finialTopY, rSpindle, rHub, rCage,
    yUpperHub, yMid, cageHalfH, yTopTip, yBotTip, yLowerHub, clampScrewY, clampScrewZ
  });

  const smooth = roleProfile.smoothness || 2.35;
  const wPreset = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_swift_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: wPreset
  });
  const matWoodDark = makeMat('mat_swift_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: wPreset
  });
  const matBrass = makeMat('mat_swift_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: wPreset
  });
  const matSteel = makeMat('mat_swift_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matCork = makeMat('mat_swift_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matYarn = makeMat('mat_swift_yarn', 'cloth_accent', {
    color: yarnHex, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matYarnTie = makeMat('mat_swift_yarn_tie', 'cloth_accent', {
    color: pal.yarnTie, roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matLampGlow = makeMat('mat_swift_lamp_glow', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.birch_meadow;
    const yHex = rHex(applied.accentColor, p.yarn);
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_swift_wood) matByName.mat_swift_wood.color.set(p.wood);
    if (matByName.mat_swift_wood_dark) matByName.mat_swift_wood_dark.color.set(p.woodDark);
    if (matByName.mat_swift_brass) matByName.mat_swift_brass.color.set(p.brass);
    if (matByName.mat_swift_steel) matByName.mat_swift_steel.color.set(p.steel);
    if (matByName.mat_swift_cork) matByName.mat_swift_cork.color.set(p.cork);
    if (matByName.mat_swift_yarn) matByName.mat_swift_yarn.color.set(yHex);
    if (matByName.mat_swift_yarn_tie) matByName.mat_swift_yarn_tie.color.set(p.yarnTie);
    if (matByName.mat_swift_lamp_glow) {
      matByName.mat_swift_lamp_glow.color.set(lHex);
      setDayEmissive(matByName.mat_swift_lamp_glow, lHex, 0.16);
      setNightEmissive(matByName.mat_swift_lamp_glow, lHex, 1.45);
    }
  });

  // ---- 1. Weighted Table-Edge C-Clamp Base ----
  const padGeo = makeRoundedBox(L.clampW * 0.94, L.baseFootH, L.clampD * 0.94, 0.005 * S, 2, smooth);
  const basePad = markNamedPart(makeMesh('clamp_base_pad', padGeo, matCork));
  basePad.position.set(0, L.baseFootH * 0.5, 0);
  animGroup.add(basePad);
  padGeo.dispose();

  const lowerJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampW, L.clampLowerH, L.clampD, 0.010 * S, 2, smooth));
  const lowerJaw = markNamedPart(makeMesh('clamp_lower_jaw', lowerJawGeo, matWoodDark));
  lowerJaw.position.set(0, L.baseFootH + L.clampLowerH * 0.5 - 0.003 * S, 0);
  animGroup.add(lowerJaw);
  lowerJawGeo.dispose();

  const spineH = L.clampLowerH + L.clampGapH + L.clampUpperH;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampW * 0.96, spineH, L.clampSpineD, 0.011 * S, 2, smooth));
  const clampSpine = markNamedPart(makeMesh('clamp_rear_spine', spineGeo, matWoodDark));
  clampSpine.position.set(0, L.baseFootH + spineH * 0.5 - 0.002 * S, -L.clampD * 0.5 + L.clampSpineD * 0.5);
  animGroup.add(clampSpine);
  spineGeo.dispose();

  const upperJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampW, L.clampUpperH, L.clampD, 0.011 * S, 2, smooth));
  const upperJaw = markNamedPart(makeMesh('clamp_upper_jaw', upperJawGeo, matWood));
  upperJaw.position.set(0, L.clampTopY - L.clampUpperH * 0.5, 0);
  animGroup.add(upperJaw);
  upperJawGeo.dispose();

  const upperCorkGeo = makeRoundedBox(L.clampW * 0.72, 0.008 * S, L.clampD * 0.52, 0.003 * S, 1, smooth);
  const upperCork = makeMesh('clamp_upper_cork', upperCorkGeo, matCork);
  upperCork.position.set(0, L.clampTopY - L.clampUpperH - 0.002 * S, 0.022 * S);
  animGroup.add(upperCork);
  upperCorkGeo.dispose();

  const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, spineH * 0.86, 0.032 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const brace = makeMesh(`clamp_side_strap_${sx > 0 ? 'l' : 'r'}`, braceGeo, matBrass);
    brace.position.set(sx * (L.clampW * 0.5 - 0.002 * S), L.baseFootH + spineH * 0.5, -L.clampD * 0.5 + L.clampSpineD * 0.56);
    animGroup.add(brace);
  }
  braceGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_swift_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2F18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D6A44A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F7E3B5';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARTISAN SWIFT', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('clamp_front_plaque', upperJaw, matPlaqueDecal, [L.clampW * 0.76, L.clampUpperH * 0.68], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 2. Articulated C-Clamp Thumbscrew ----
  const clampScrewPivot = markNamedPart(mountPivotAtLocal('clamp_screw_pivot', animGroup, [0, L.clampScrewY, L.clampScrewZ], {
    role: 'clamp_screw',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const screwStemGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.011 * S, -0.008 * S],
    [0.011 * S, 0.056 * S],
    [0.022 * S, 0.060 * S],
    [0.022 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 14);
  const screwStem = makeMesh('clamp_screw_stem', screwStemGeo, matBrass);
  clampScrewPivot.add(screwStem);
  screwStemGeo.dispose();

  const screwPadGeo = makeLatheProfile([
    [0, 0.066 * S],
    [0.021 * S, 0.066 * S],
    [0.021 * S, 0.072 * S],
    [0, 0.072 * S]
  ], 14);
  const screwPad = makeMesh('clamp_screw_pad', screwPadGeo, matCork);
  clampScrewPivot.add(screwPad);
  screwPadGeo.dispose();

  const tHandleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.046 * S, -0.011 * S],
    [0.046 * S, -0.011 * S],
    [0.046 * S, 0.011 * S],
    [-0.046 * S, 0.011 * S]
  ], 0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2 }));
  const clampHandle = markNamedPart(makeMesh('clamp_screw_handle', tHandleGeo, matWood));
  clampHandle.position.set(0, 0.024 * S, 0.054 * S);
  clampScrewPivot.add(clampHandle);
  tHandleGeo.dispose();

  makeStrutBetween('clamp_screw_bar', [0, 0.024 * S, 0.006 * S], [0, 0.024 * S, 0.056 * S], [0.009 * S, 0.009 * S], matBrass, {
    embed: 0.008 * S, radialSeg: 10, parent: clampScrewPivot
  });

  // ---- 3. Asymmetric Side Attachments (Below Rotor Sweep Clearance) ----
  const guideArmPts = [
    [L.clampW * 0.44, L.clampTopY - 0.016 * S, 0.010 * S],
    [L.clampW * 0.5 + 0.036 * S, L.clampTopY + 0.004 * S, 0.022 * S],
    [L.clampW * 0.5 + 0.068 * S, L.clampTopY + 0.026 * S, 0.030 * S]
  ];
  const guideArmGeo = makeTaperedTube(guideArmPts, [0.007 * S, 0.0055 * S, 0.0045 * S], 12, 8, { capEnds: true });
  const guideArm = markNamedPart(makeMesh('yarn_guide_arm', guideArmGeo, matBrass));
  animGroup.add(guideArm);
  guideArmGeo.dispose();

  const guideEyeletGeo = new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 8, 16);
  const guideEyelet = makeMesh('yarn_guide_eyelet', guideEyeletGeo, matBrass);
  guideEyelet.position.set(L.clampW * 0.5 + 0.074 * S, L.clampTopY + 0.038 * S, 0.030 * S);
  guideEyelet.rotation.y = Math.PI * 0.15;
  animGroup.add(guideEyelet);
  guideEyeletGeo.dispose();

  const lampNeckPts = [
    [-L.clampW * 0.44, L.clampTopY - 0.018 * S, -0.012 * S],
    [-L.clampW * 0.5 - 0.044 * S, L.clampTopY + 0.012 * S, 0.004 * S],
    [-L.clampW * 0.5 - 0.056 * S, L.clampTopY + 0.052 * S, 0.020 * S],
    [-L.clampW * 0.5 - 0.032 * S, L.clampTopY + 0.062 * S, 0.030 * S]
  ];
  const lampNeckGeo = makeTaperedTube(lampNeckPts, [0.008 * S, 0.006 * S, 0.0055 * S, 0.005 * S], 14, 8, { capEnds: true });
  const lampNeck = markNamedPart(makeMesh('craft_lamp_gooseneck', lampNeckGeo, matBrass));
  animGroup.add(lampNeck);
  lampNeckGeo.dispose();

  const lampShadeGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.012 * S, -0.014 * S],
    [0.024 * S, 0.010 * S],
    [0.026 * S, 0.022 * S],
    [0.022 * S, 0.022 * S],
    [0, 0.014 * S]
  ], 14);
  const lampShade = makeMesh('craft_lamp_shade', lampShadeGeo, matBrass);
  lampShade.position.set(-L.clampW * 0.5 - 0.026 * S, L.clampTopY + 0.060 * S, 0.032 * S);
  lampShade.rotation.set(0.28, 0, -0.82);
  animGroup.add(lampShade);
  lampShadeGeo.dispose();

  const lampLensGeo = new THREE.SphereGeometry(0.016 * S, 12, 8);
  const lampLens = markNamedPart(makeMesh('craft_lamp_lens', lampLensGeo, matLampGlow, false));
  lampLens.position.set(-L.clampW * 0.5 - 0.014 * S, L.clampTopY + 0.056 * S, 0.036 * S);
  animGroup.add(lampLens);
  lampLensGeo.dispose();

  // ---- 4. Central Turned Wooden Spindle & Bearing ----
  const bearingGeo = makeLatheProfile([
    [0, L.clampTopY - 0.008 * S],
    [0.036 * S, L.clampTopY - 0.008 * S],
    [0.038 * S, L.clampTopY + 0.006 * S],
    [0.028 * S, L.clampTopY + 0.014 * S],
    [0.024 * S, L.spindleBaseY + 0.006 * S],
    [0, L.spindleBaseY + 0.006 * S]
  ], 18);
  const baseBearing = markNamedPart(makeMesh('spindle_base_bearing', bearingGeo, matBrass));
  animGroup.add(baseBearing);
  bearingGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, L.spindleBaseY - 0.012 * S],
    [L.rSpindle * 1.12, L.spindleBaseY - 0.012 * S],
    [L.rSpindle * 1.18, L.spindleBaseY + 0.012 * S],
    [L.rSpindle, L.spindleBaseY + 0.026 * S],
    [L.rSpindle, L.spindleTopY - 0.032 * S],
    [L.rSpindle * 1.32, L.spindleTopY - 0.018 * S],
    [L.rSpindle * 0.92, L.spindleTopY],
    [L.rSpindle * 1.65, L.spindleTopY + 0.016 * S],
    [L.rSpindle * 1.82, L.spindleTopY + 0.032 * S],
    [L.rSpindle * 1.15, L.finialTopY - 0.010 * S],
    [0, L.finialTopY]
  ], 18);
  const spindleMesh = markNamedPart(makeMesh('central_spindle', spindleGeo, matWood));
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  const finialRingGeo = new THREE.TorusGeometry(L.rSpindle * 1.18, 0.004 * S, 8, 18);
  const finialRing = makeMesh('finial_brass_ring', finialRingGeo, matBrass);
  finialRing.rotation.x = Math.PI / 2;
  finialRing.position.set(0, L.spindleTopY + 0.002 * S, 0);
  animGroup.add(finialRing);
  finialRingGeo.dispose();

  const finialGemGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
  const finialGem = makeMesh('finial_amber_inlay', finialGemGeo, matLampGlow, false);
  finialGem.position.set(0, L.finialTopY - 0.002 * S, 0);
  animGroup.add(finialGem);
  finialGemGeo.dispose();

  // ---- 5. Spinning Umbrella Trellis Rotor (`rotor_pivot`) ----
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.spindleBaseY, 0], {
    role: 'rotor_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y' }
  }));

  const localUpperY = L.yUpperHub - L.spindleBaseY;
  const localMidY = L.yMid - L.spindleBaseY;
  const localTopTipY = L.yTopTip - L.spindleBaseY;
  const localBotTipY = L.yBotTip - L.spindleBaseY;
  const localLowerY = L.yLowerHub - L.spindleBaseY;

  const upperHubGeo = makeLatheProfile([
    [0, localUpperY - 0.018 * S],
    [L.rHub * 0.92, localUpperY - 0.018 * S],
    [L.rHub * 1.06, localUpperY - 0.008 * S],
    [L.rHub * 1.06, localUpperY + 0.008 * S],
    [L.rHub * 0.92, localUpperY + 0.018 * S],
    [0, localUpperY + 0.018 * S]
  ], 18);
  const upperHub = markNamedPart(makeMesh('upper_hub_collar', upperHubGeo, matWoodDark));
  rotorPivot.add(upperHub);
  upperHubGeo.dispose();

  const upperBandGeo = new THREE.TorusGeometry(L.rHub * 1.04, 0.0038 * S, 8, 18);
  const upperBand = makeMesh('upper_hub_brass_band', upperBandGeo, matBrass);
  upperBand.rotation.x = Math.PI / 2;
  upperBand.position.set(0, localUpperY, 0);
  rotorPivot.add(upperBand);
  upperBandGeo.dispose();

  // Sliding Lower Collar (`collar_slide_pivot` -> `collar_offset`)
  const collarPivot = markNamedPart(mountPivotAtLocal('collar_slide_pivot', rotorPivot, [0, localLowerY, 0], {
    role: 'collar_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.045 * S, 0.085 * S] },
    defaultOpenRatio: expandAmount
  }));
  const collarOffset = makeOffsetGroup(collarPivot, 'collar_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

  const lowerHubGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rHub * 0.98, -0.022 * S],
    [L.rHub * 1.14, -0.008 * S],
    [L.rHub * 1.14, 0.010 * S],
    [L.rHub * 0.96, 0.022 * S],
    [0, 0.022 * S]
  ], 18);
  const lowerHub = markNamedPart(makeMesh('lower_sliding_collar', lowerHubGeo, matWoodDark));
  collarOffset.add(lowerHub);
  lowerHubGeo.dispose();

  const lowerBandGeo = new THREE.TorusGeometry(L.rHub * 1.12, 0.004 * S, 8, 18);
  const lowerBand = makeMesh('lower_collar_brass_band', lowerBandGeo, matBrass);
  lowerBand.rotation.x = Math.PI / 2;
  collarOffset.add(lowerBand);
  lowerBandGeo.dispose();

  makeStrutBetween('collar_lock_stem', [0, 0, L.rHub * 0.85], [0, 0, L.rHub + 0.030 * S], [0.0055 * S, 0.0055 * S], matBrass, {
    embed: 0.006 * S, radialSeg: 8, parent: collarOffset
  });
  const lockKnobGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.015 * S, -0.008 * S],
    [0.017 * S, 0],
    [0.015 * S, 0.008 * S],
    [0, 0.010 * S]
  ], 12);
  const lockKnob = markNamedPart(makeMesh('collar_lock_knob', lockKnobGeo, matBrass));
  lockKnob.rotation.x = Math.PI / 2;
  lockKnob.position.set(0, 0, L.rHub + 0.032 * S);
  collarOffset.add(lockKnob);
  lockKnobGeo.dispose();

  // ---- 6. Expanding Wooden Scissor-Lattice Trellis & Brass Rivets ----
  const rivetGeo = new THREE.SphereGeometry(0.0072 * S, 8, 6);
  const tipCapGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, smooth);
  const rInnerSlat = L.rCage - 0.0055 * S;
  const rOuterSlat = L.rCage + 0.0055 * S;
  const rSpoke = 0.0068 * S;
  const rSlat = 0.0062 * S;

  for (let i = 0; i < effectiveSlats; i++) {
    const a0 = (i / effectiveSlats) * Math.PI * 2;
    const a1 = ((i + 1) / effectiveSlats) * Math.PI * 2;
    const aMid = ((i + 0.5) / effectiveSlats) * Math.PI * 2;
    const c0 = Math.cos(a0);
    const s0 = Math.sin(a0);
    const c1 = Math.cos(a1);
    const s1 = Math.sin(a1);
    const cM = Math.cos(aMid);
    const sM = Math.sin(aMid);
    const microTilt = (rand() - 0.5) * 0.003 * S;

    const pUpperHub = [L.rHub * 0.92 * c0, localUpperY, L.rHub * 0.92 * s0];
    const pLowerHub = [L.rHub * 0.98 * c0, localLowerY, L.rHub * 0.98 * s0];
    const pMidJoint = [L.rCage * c0, localMidY + microTilt, L.rCage * s0];

    makeStrutBetween(`upper_spoke_${i + 1}`, pUpperHub, pMidJoint, [rSpoke, rSpoke * 0.92], matWood, {
      embed: 0.010 * S, radialSeg: 6, parent: rotorPivot
    });
    makeStrutBetween(`lower_strut_${i + 1}`, pLowerHub, pMidJoint, [rSpoke, rSpoke * 0.92], matWood, {
      embed: 0.010 * S, radialSeg: 6, parent: rotorPivot
    });

    const pBotInner = [rInnerSlat * c0, localBotTipY, rInnerSlat * s0];
    const pTopInner = [rInnerSlat * c1, localTopTipY, rInnerSlat * s1];
    makeStrutBetween(`trellis_cw_${i + 1}`, pBotInner, pTopInner, [rSlat, rSlat], matWood, {
      embed: 0.008 * S, radialSeg: 6, parent: rotorPivot
    });

    const pBotOuter = [rOuterSlat * c1, localBotTipY, rOuterSlat * s1];
    const pTopOuter = [rOuterSlat * c0, localTopTipY, rOuterSlat * s0];
    makeStrutBetween(`trellis_ccw_${i + 1}`, pBotOuter, pTopOuter, [rSlat, rSlat], matWoodDark, {
      embed: 0.008 * S, radialSeg: 6, parent: rotorPivot
    });

    const midPin = makeMesh(`trellis_mid_rivet_${i + 1}`, rivetGeo, matBrass);
    midPin.position.set(L.rCage * c0, localMidY + microTilt, L.rCage * s0);
    rotorPivot.add(midPin);

    const crossPin = makeMesh(`trellis_cross_rivet_${i + 1}`, rivetGeo, matSteel);
    crossPin.position.set((L.rCage + 0.002 * S) * cM, localMidY, (L.rCage + 0.002 * S) * sM);
    rotorPivot.add(crossPin);

    const topCap = makeMesh(`trellis_top_cap_${i + 1}`, tipCapGeo, matBrass);
    topCap.position.set(L.rCage * c0, localTopTipY, L.rCage * s0);
    topCap.rotation.y = -a0;
    rotorPivot.add(topCap);

    const botCap = makeMesh(`trellis_bot_cap_${i + 1}`, tipCapGeo, matBrass);
    botCap.position.set(L.rCage * c0, localBotTipY, L.rCage * s0);
    botCap.rotation.y = -a0;
    rotorPivot.add(botCap);
  }
  rivetGeo.dispose();
  tipCapGeo.dispose();

  // ---- 7. Optional Mounted Wool Yarn Skein & Trailing Feed Thread ----
  if (hasYarnSkein) {
    const skeinBands = [
      { dy: -0.026 * S, dr: 0.015 * S, rTube: 0.0135 * S, phase: 0.0 },
      { dy: -0.008 * S, dr: 0.018 * S, rTube: 0.0145 * S, phase: 1.3 },
      { dy: 0.010 * S, dr: 0.017 * S, rTube: 0.0140 * S, phase: 2.7 },
      { dy: 0.027 * S, dr: 0.014 * S, rTube: 0.0128 * S, phase: 4.1 }
    ];
    const sampleCount = 28;
    for (const [bIdx, band] of skeinBands.entries()) {
      const loopPts = [];
      const rLoop = L.rCage + band.dr;
      for (let k = 0; k < sampleCount; k++) {
        const ang = (k / sampleCount) * Math.PI * 2;
        const wobbleY = Math.sin(ang * 3 + band.phase) * 0.0045 * S;
        const wobbleR = Math.cos(ang * 2 + band.phase) * 0.003 * S;
        loopPts.push([
          (rLoop + wobbleR) * Math.cos(ang),
          localMidY + band.dy + wobbleY,
          (rLoop + wobbleR) * Math.sin(ang)
        ]);
      }
      const loopGeo = makeTaperedTube(loopPts, band.rTube, 36, 8, { closed: true, profile: 'round' });
      const loopMesh = markNamedPart(makeMesh(`yarn_skein_strand_${bIdx + 1}`, loopGeo, matYarn));
      rotorPivot.add(loopMesh);
      loopGeo.dispose();
    }

    const tieAngles = [Math.PI * 0.25, Math.PI * 1.25];
    const tieGeo = new THREE.TorusGeometry(0.036 * S, 0.0055 * S, 8, 16);
    for (const [tIdx, tAng] of tieAngles.entries()) {
      const tie = makeMesh(`yarn_skein_tie_${tIdx + 1}`, tieGeo, matYarnTie);
      tie.position.set((L.rCage + 0.016 * S) * Math.cos(tAng), localMidY, (L.rCage + 0.016 * S) * Math.sin(tAng));
      tie.rotation.y = -tAng;
      rotorPivot.add(tie);
    }
    tieGeo.dispose();

    const feedPts = [
      [L.rCage + 0.020 * S, L.yMid - 0.010 * S, 0.018 * S],
      [L.rCage + 0.036 * S, L.yMid - 0.088 * S, 0.036 * S],
      [L.clampW * 0.5 + 0.074 * S, L.clampTopY + 0.038 * S, 0.030 * S],
      [L.clampW * 0.5 + 0.115 * S, L.clampTopY - 0.012 * S, 0.048 * S]
    ];
    const feedGeo = makeTaperedTube(feedPts, [0.0042 * S, 0.0038 * S, 0.0036 * S, 0.0034 * S], 18, 6, { capEnds: true });
    const feedStrand = markNamedPart(makeMesh('yarn_trailing_lead', feedGeo, matYarn));
    animGroup.add(feedStrand);
    feedGeo.dispose();
  }

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('port_a', animGroup, [L.clampW * 0.5 + 0.074 * S, L.clampTopY + 0.038 * S, 0.030 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('interior_socket', rotorPivot, [0, localMidY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([basePad, lowerJaw, clampSpine, upperJaw, clampHandle], {
    name: 'col_clamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_swift_cage',
    type: 'capsule',
    parentNode: rotorPivot,
    axis: 'y',
    layer: 'mechanism'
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