// Asset: ships_brass_bell | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Maritime deck-mounted brass ship's bell in a teak & iron belfry stand with swinging yoke, clapper, braided lanyard, and optional lantern finial.
export const meta = {
  id: 'ships_brass_bell',
  name: "Ship's Brass Bell",
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ringable_bell', 'hinged_mechanism', 'customizable_colorway', 'night_lantern'],
  sceneTags: ['maritime', 'nautical', 'ship', 'bell', 'brass', 'harbor', 'deck', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow bell cavity for chime VFX or status glow',
    top_stack: 'Top crown of belfry crossbeam for mounting flags, birds, or small props',
    slot_1: 'Front-left teak plinth deck ledge for placing a mug, spyglass, or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'polished_brass',
      options: ['polished_brass', 'weathered_bronze', 'naval_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    hasLanternFinial: {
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
      label: 'Polished Brass Belfry',
      values: { colorway: 'polished_brass', accentColor: '', bellRadius: 0.24, hasLanternFinial: true, swingAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deck Bell',
      values: { colorway: 'weathered_bronze', accentColor: '', bellRadius: 0.18, hasLanternFinial: false, swingAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Admiral Belfry',
      values: { colorway: 'naval_gilded', accentColor: '', bellRadius: 0.30, hasLanternFinial: true, swingAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Fog Bell',
      values: { colorway: 'polished_brass', accentColor: '#FF9E2C', bellRadius: 0.26, hasLanternFinial: true, swingAmount: -0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Anchor-Crowned Bronze Bell',
      values: { colorway: 'weathered_bronze', accentColor: '#00E5FF', bellRadius: 0.28, hasLanternFinial: false, swingAmount: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ships_wooden_helm_wheel',
    'harbor_mooring_bollard',
    'brass_binnacle_compass',
    'deck_rope_coil_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['polished_brass', 'weathered_bronze', 'naval_gilded'], 'polished_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellRadius = clamp(options.bellRadius, 0.18, 0.32, 0.24);
  const hasLanternFinial = options.hasLanternFinial !== undefined ? Boolean(options.hasLanternFinial) : true;
  const swingAmount = clamp(options.swingAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellRadius, hasLanternFinial, swingAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    polished_brass:   { wood: '#8B5A32', woodDark: '#5E3A1E', brass: '#D9A744', brassHi: '#EFC662', iron: '#383F48', rope: '#D8C39E', glow: '#FF9E2C' },
    weathered_bronze: { wood: '#6A4C36', woodDark: '#473223', brass: '#9E7B48', brassHi: '#B89458', iron: '#2F353C', rope: '#BFA986', glow: '#4DE8C2' },
    naval_gilded:     { wood: '#6E3B26', woodDark: '#452316', brass: '#E6B94C', brassHi: '#F7D36E', iron: '#253244', rope: '#E2D3B5', glow: '#FFB838' }
  };
  const pal = PALETTES[colorway] || PALETTES.polished_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rMouth = bellRadius * S;
  const rCrown = rMouth * 0.44;
  const rWaist = rMouth * 0.56;
  const bellH = rMouth * 1.48;
  const yokeDrop = 0.055 * S;
  const bellDrop = yokeDrop + bellH;
  const rClapper = rMouth * 0.165;
  const ropeLen = 0.28 * S;
  const plinthFootH = 0.032 * S;
  const plinthH = 0.125 * S;
  const plinthTopY = plinthFootH + plinthH;
  const postX = rMouth + 0.115 * S;
  const postW = 0.088 * S;
  const postD = 0.125 * S;
  const plinthW = (postX + postW * 0.5) * 2 + 0.18 * S;
  const plinthD = Math.max(rMouth * 2.15, 0.52 * S);
  const trunnionY = plinthTopY + bellDrop + ropeLen + 0.16 * S;
  const yokeArchH = 0.095 * S;
  const crossbeamH = 0.082 * S;
  const crossbeamY = trunnionY + yokeArchH + 0.125 * S;
  const postTopY = crossbeamY + crossbeamH * 0.45;
  const lanternBaseY = crossbeamY + crossbeamH * 0.5;
  const topSocketY = hasLanternFinial ? lanternBaseY + 0.275 * S : lanternBaseY + 0.19 * S;
  const swingRad = swingAmount * 0.68;
  const clapperLocalY = -(yokeDrop + bellH * 0.12);
  const clapperShaftLen = bellH * 0.78;

  const L = strictLayout({
    S, rMouth, rCrown, rWaist, bellH, yokeDrop, bellDrop, rClapper, ropeLen,
    plinthFootH, plinthH, plinthTopY, postX, postW, postD, plinthW, plinthD,
    trunnionY, yokeArchH, crossbeamH, crossbeamY, postTopY, lanternBaseY, topSocketY,
    swingRad, clapperLocalY, clapperShaftLen, hasLanternFinial
  });

  const matWood = makeMat('mat_bell_wood', 'wood_natural', {
    color: pal.wood, roughness: roleProfile.roughnessLadder.fabricOrWood || 0.74, metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_bell_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matBrass = makeMat('mat_bell_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
    aoMode: 'warm'
  });
  const matBrassHi = makeMat('mat_bell_brass_hi', 'metal_hardware', {
    color: pal.brassHi, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94,
    aoMode: 'warm'
  });
  const matIron = makeMat('mat_bell_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.85
  });
  const matRope = makeMat('mat_bell_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_bell_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_bell_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.polished_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bell_wood) matByName.mat_bell_wood.color.set(p.wood);
    if (matByName.mat_bell_wood_dark) matByName.mat_bell_wood_dark.color.set(p.woodDark);
    if (matByName.mat_bell_brass) matByName.mat_bell_brass.color.set(p.brass);
    if (matByName.mat_bell_brass_hi) matByName.mat_bell_brass_hi.color.set(p.brassHi);
    if (matByName.mat_bell_iron) matByName.mat_bell_iron.color.set(p.iron);
    if (matByName.mat_bell_rope) matByName.mat_bell_rope.color.set(p.rope);
    if (matByName.mat_bell_glow) {
      matByName.mat_bell_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bell_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bell_glow, gHex, 1.45);
    }
  });

  // 1. Primary Structure: Stepped Teak Deck Plinth & Corner Iron Shoes
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, 2.35, 0.96);
  const plinthMesh = markNamedPart(makeMesh('belfry_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.plinthFootH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCapGeo = makeRoundedBox(L.plinthW - 0.045 * S, 0.026 * S, L.plinthD - 0.045 * S, 0.008 * S, 2, 2.4);
  const plinthCap = makeMesh('belfry_plinth_cap', plinthCapGeo, matWoodDark);
  plinthCap.position.set(0, L.plinthTopY + 0.004 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.plinthFootH + 0.012 * S, 0.115 * S, 0.012 * S, 1, 3.0));
  const cornerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.plinthH * 0.78, 0.052 * S, 0.008 * S, 1, 3.0));
  const boltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthW * 0.5 - 0.068 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.068 * S);
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(fx, L.plinthFootH * 0.5 + 0.004 * S, fz);
      animGroup.add(foot);

      const strap = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerStrapGeo, matBrass);
      strap.position.set(sx * (L.plinthW * 0.5 - 0.018 * S), L.plinthFootH + L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.018 * S));
      animGroup.add(strap);

      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrassHi);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.014 * S), L.plinthTopY + 0.002 * S, sz * (L.plinthD * 0.5 - 0.014 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose(); cornerStrapGeo.dispose();

  // Front Engraved Brass Nameplate & Maritime Plaque Decal
  const plaqueW = Math.min(L.plinthW * 0.54, 0.42 * S);
  const plaqueH = L.plinthH * 0.58;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.006 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('belfry_nameplate', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.plinthFootH + L.plinthH * 0.5, L.plinthD * 0.5 + 0.004 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_bell_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8BE5A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7D97E';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('S.S. MARINER', w * 0.5, h * 0.42, w - 36);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('EST. 1884', w * 0.5, h * 0.74, w - 48);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('belfry_nameplate_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.78], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 2. Twin Sculpted Teak Belfry Uprights, Fore-Aft Knee Braces & Top Arch Crossbeam
  const postH = L.postTopY - L.plinthTopY + 0.025 * S;
  const postProfile = [
    [-L.postW * 0.62, 0],
    [L.postW * 0.62, 0],
    [L.postW * 0.52, postH * 0.28],
    [L.postW * 0.46, postH * 0.86],
    [L.postW * 0.32, postH],
    [-L.postW * 0.32, postH],
    [-L.postW * 0.46, postH * 0.86],
    [-L.postW * 0.52, postH * 0.28]
  ];
  const postGeo = makeBeveledExtrude(postProfile, L.postD, 0.012 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 });
  const braceH = postH * 0.34;
  const braceD = L.plinthD * 0.36;
  const braceProfile = [
    [0, 0], [braceD, 0], [braceD * 0.88, 0.036 * S],
    [0.048 * S, braceH * 0.72], [0.038 * S, braceH], [0, braceH]
  ];
  const braceGeo = makeBeveledExtrude(braceProfile, L.postW * 0.62, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 });
  const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.092 * S, 0.092 * S, 0.014 * S, 2, 2.5));
  const bearingPinGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.075 * S, lodSeg(12, 8));
  bearingPinGeo.rotateZ(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`belfry_post_${tag}`, postGeo, matWood));
    post.position.set(sx * L.postX, L.plinthTopY - 0.018 * S, 0);
    animGroup.add(post);

    const braceF = makeMesh(`belfry_brace_${tag}_f`, braceGeo, matWoodDark);
    braceF.position.set(sx * L.postX, L.plinthTopY - 0.010 * S, L.postD * 0.34);
    animGroup.add(braceF);

    const braceB = makeMesh(`belfry_brace_${tag}_b`, braceGeo, matWoodDark);
    braceB.rotation.y = Math.PI;
    braceB.position.set(sx * L.postX, L.plinthTopY - 0.010 * S, -L.postD * 0.34);
    animGroup.add(braceB);

    const bearing = markNamedPart(makeMesh(`trunnion_bearing_${tag}`, bearingGeo, matIron));
    bearing.position.set(sx * (L.postX - L.postW * 0.44), L.trunnionY, 0);
    animGroup.add(bearing);

    const pin = makeMesh(`trunnion_pin_${tag}`, bearingPinGeo, matBrass);
    pin.position.set(sx * (L.postX - L.postW * 0.20), L.trunnionY, 0);
    animGroup.add(pin);

    for (const sz of [-1, 1]) {
      const capBolt = makeMesh(`post_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrassHi);
      capBolt.position.set(sx * L.postX, L.crossbeamY, sz * (L.postD * 0.5 + 0.010 * S));
      animGroup.add(capBolt);
    }
  }
  postGeo.dispose(); braceGeo.dispose(); bearingGeo.dispose(); bearingPinGeo.dispose();

  // Arched Top Crossbeam & Decorative Brass End-Caps
  const beamSpan = L.postX * 2 + L.postW * 1.45;
  const beamProfile = [
    [-beamSpan * 0.5, -L.crossbeamH * 0.42],
    [beamSpan * 0.5, -L.crossbeamH * 0.42],
    [beamSpan * 0.46, L.crossbeamH * 0.38],
    [beamSpan * 0.16, L.crossbeamH * 0.62],
    [-beamSpan * 0.16, L.crossbeamH * 0.62],
    [-beamSpan * 0.46, L.crossbeamH * 0.38]
  ];
  const beamGeo = makeBeveledExtrude(beamProfile, L.postD * 1.08, 0.012 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 });
  const beamMesh = markNamedPart(makeMesh('belfry_crossbeam', beamGeo, matWoodDark));
  beamMesh.position.set(0, L.crossbeamY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.crossbeamH * 1.18, L.postD * 1.16, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const band = makeMesh(`crossbeam_band_${sx > 0 ? 'l' : 'r'}`, bandGeo, matBrass);
    band.position.set(sx * L.postX, L.crossbeamY + 0.004 * S, 0);
    animGroup.add(band);
  }
  bandGeo.dispose();

  // Asymmetric Hero Detail: Right Upright Horn Cleat & Coiled Spare Deck Line
  const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.095 * S, 0.044 * S, 0.007 * S, 1, 2.8));
  const cleatBase = markNamedPart(makeMesh('deck_cleat_r', cleatBaseGeo, matBrass));
  cleatBase.position.set(-L.postX - L.postW * 0.48, L.plinthTopY + postH * 0.34, 0);
  animGroup.add(cleatBase);
  cleatBaseGeo.dispose();

  const cleatHornPts = [
    [-L.postX - L.postW * 0.66, L.plinthTopY + postH * 0.34 - 0.072 * S, 0],
    [-L.postX - L.postW * 0.74, L.plinthTopY + postH * 0.34, 0],
    [-L.postX - L.postW * 0.66, L.plinthTopY + postH * 0.34 + 0.072 * S, 0]
  ];
  const cleatHornGeo = makeTaperedTube(cleatHornPts, [0.008 * S, 0.015 * S, 0.008 * S], 10, 8);
  animGroup.add(makeMesh('deck_cleat_horns_r', cleatHornGeo, matBrassHi));
  cleatHornGeo.dispose();

  const coilGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, lodSeg(18, 12));
  coilGeo.rotateY(Math.PI * 0.5);
  const coilMesh = makeMesh('coiled_rope_r', coilGeo, matRope);
  coilMesh.position.set(-L.postX - L.postW * 0.62, L.plinthTopY + postH * 0.25, 0.012 * S);
  coilMesh.rotation.z = 0.14;
  animGroup.add(coilMesh);
  coilGeo.dispose();

  // 3. Structure Knob: Maritime Brass Lantern Finial OR Cast-Brass Anchor Crown
  if (L.hasLanternFinial) {
    const lBaseGeo = makeLatheProfile([
      [0, 0], [0.076 * S, 0], [0.082 * S, 0.018 * S], [0.064 * S, 0.042 * S], [0, 0.042 * S]
    ], lodSeg(16, 10));
    const lBase = markNamedPart(makeMesh('lantern_base', lBaseGeo, matBrass));
    lBase.position.set(0, L.lanternBaseY - 0.006 * S, 0);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const lCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const lCore = markNamedPart(makeMesh('lantern_core', lCoreGeo, matGlow, false));
    lCore.position.set(0, L.lanternBaseY + 0.105 * S, 0);
    animGroup.add(lCore);
    lCoreGeo.dispose();

    const lGlassGeo = new THREE.CylinderGeometry(0.054 * S, 0.048 * S, 0.125 * S, lodSeg(14, 10));
    const lGlass = makeMesh('lantern_glass', lGlassGeo, matGlass, false);
    lGlass.position.set(0, L.lanternBaseY + 0.105 * S, 0);
    animGroup.add(lGlass);
    lGlassGeo.dispose();

    const lCapGeo = makeLatheProfile([
      [0, 0], [0.084 * S, 0], [0.088 * S, 0.014 * S], [0.052 * S, 0.052 * S],
      [0.022 * S, 0.082 * S], [0.026 * S, 0.098 * S], [0, 0.108 * S]
    ], lodSeg(16, 10));
    const lCap = markNamedPart(makeMesh('lantern_cap', lCapGeo, matBrass));
    lCap.position.set(0, L.lanternBaseY + 0.164 * S, 0);
    animGroup.add(lCap);
    lCapGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
      const rx = Math.cos(ang) * 0.062 * S;
      const rz = Math.sin(ang) * 0.062 * S;
      makeStrutBetween(
        `lantern_cage_${ci + 1}`,
        [rx, L.lanternBaseY + 0.028 * S, rz],
        [rx, L.lanternBaseY + 0.172 * S, rz],
        0.007 * S, matIron, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }
  } else {
    const pedestalGeo = makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.062 * S, 0.028 * S], [0.036 * S, 0.052 * S], [0, 0.052 * S]
    ], lodSeg(14, 10));
    const pedestal = markNamedPart(makeMesh('finial_pedestal', pedestalGeo, matBrass));
    pedestal.position.set(0, L.lanternBaseY - 0.006 * S, 0);
    animGroup.add(pedestal);
    pedestalGeo.dispose();

    const anchorShaftGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.125 * S, 10);
    const anchorShaft = markNamedPart(makeMesh('finial_anchor_shaft', anchorShaftGeo, matBrassHi));
    anchorShaft.position.set(0, L.lanternBaseY + 0.102 * S, 0);
    animGroup.add(anchorShaft);
    anchorShaftGeo.dispose();

    const flukePts = [
      [-0.076 * S, L.lanternBaseY + 0.095 * S, 0],
      [-0.045 * S, L.lanternBaseY + 0.056 * S, 0],
      [0, L.lanternBaseY + 0.048 * S, 0],
      [0.045 * S, L.lanternBaseY + 0.056 * S, 0],
      [0.076 * S, L.lanternBaseY + 0.095 * S, 0]
    ];
    const flukeGeo = makeTaperedTube(flukePts, [0.008 * S, 0.015 * S, 0.018 * S, 0.015 * S, 0.008 * S], 14, 8);
    animGroup.add(makeMesh('finial_anchor_flukes', flukeGeo, matBrassHi));
    flukeGeo.dispose();

    const stockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.8));
    const stock = makeMesh('finial_anchor_stock', stockGeo, matIron);
    stock.position.set(0, L.lanternBaseY + 0.132 * S, 0);
    animGroup.add(stock);
    stockGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 14);
    const ring = makeMesh('finial_anchor_ring', ringGeo, matGlow, false);
    ring.position.set(0, L.lanternBaseY + 0.172 * S, 0);
    animGroup.add(ring);
    ringGeo.dispose();
  }

  // 4. Primary Articulated Assembly: Swinging Yoke & Hollow Cast-Brass Bell (`bell_pivot`)
  const bellPivot = markNamedPart(mountPivotAtLocal('bell_pivot', animGroup, [0, L.trunnionY, 0], {
    role: 'bell_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] },
    defaultOpenRatio: swingAmount
  }));
  const bellSwingOffset = makeOffsetGroup(bellPivot, 'bell_swing_offset', { rot: [L.swingRad, 0, 0] });

  const axleSpan = (L.postX - L.postW * 0.34) * 2;
  const axleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, axleSpan, lodSeg(12, 8));
  axleGeo.rotateZ(Math.PI * 0.5);
  bellSwingOffset.add(makeMesh('bell_trunnion_axle', axleGeo, matIron));
  axleGeo.dispose();

  const yokeHalfW = L.postX - L.postW * 0.56;
  const yokeProfile = [
    [-yokeHalfW, -0.022 * S],
    [-yokeHalfW * 0.52, -0.026 * S],
    [-yokeHalfW * 0.24, -L.yokeDrop - 0.012 * S],
    [yokeHalfW * 0.24, -L.yokeDrop - 0.012 * S],
    [yokeHalfW * 0.52, -0.026 * S],
    [yokeHalfW, -0.022 * S],
    [yokeHalfW * 0.92, 0.032 * S],
    [yokeHalfW * 0.34, L.yokeArchH],
    [-yokeHalfW * 0.34, L.yokeArchH],
    [-yokeHalfW * 0.92, 0.032 * S]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeProfile, 0.056 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const yokeMesh = markNamedPart(makeMesh('bell_yoke', yokeGeo, matIron));
  bellSwingOffset.add(yokeMesh);
  yokeGeo.dispose();

  for (const sx of [-1, 1]) {
    const strap = makeMesh(`yoke_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrassHi);
    strap.position.set(sx * 0.048 * S, L.yokeArchH + 0.004 * S, 0);
    bellSwingOffset.add(strap);
  }
  boltGeo.dispose();

  // Watertight Hollow Double-Walled Cast-Brass Bell (inner cavity -> lip -> outer flared waist -> crown)
  const bellPairs = [
    [0, -L.bellH * 0.08],
    [L.rCrown * 0.44, -L.bellH * 0.09],
    [L.rCrown * 0.80, -L.bellH * 0.19],
    [L.rWaist * 0.82, -L.bellH * 0.48],
    [L.rMouth * 0.86, -L.bellH * 0.90],
    [L.rMouth * 0.905, -L.bellH],
    [L.rMouth * 0.985, -L.bellH],
    [L.rMouth, -L.bellH * 0.955],
    [L.rMouth * 0.955, -L.bellH * 0.89],
    [L.rMouth * 0.77, -L.bellH * 0.72],
    [L.rWaist, -L.bellH * 0.44],
    [L.rCrown * 1.18, -L.bellH * 0.16],
    [L.rCrown, -0.022 * S],
    [L.rCrown * 0.56, -0.004 * S],
    [0, 0]
  ];
  const bellGeo = makeLatheProfile(bellPairs, lodSeg(28, 18), null, 38);
  const bellMesh = markNamedPart(makeMesh('bell_body', bellGeo, matBrass));
  bellMesh.position.set(0, -L.yokeDrop, 0);
  bellSwingOffset.add(bellMesh);
  bellGeo.dispose();

  // Molded Decorative Sound-Bow & Shoulder Relief Rings
  for (const [ri, rRing, yRing, tubeR] of [
    [1, L.rCrown * 1.14, -L.yokeDrop - L.bellH * 0.17, 0.009 * S],
    [2, L.rMouth * 0.79, -L.yokeDrop - L.bellH * 0.74, 0.011 * S],
    [3, L.rMouth * 0.955, -L.yokeDrop - L.bellH * 0.89, 0.012 * S]
  ]) {
    const ringGeo = new THREE.TorusGeometry(rRing, tubeR, 8, lodSeg(24, 16));
    ringGeo.rotateX(Math.PI * 0.5);
    const ringMesh = makeMesh(`bell_relief_ring_${ri}`, ringGeo, matBrassHi);
    ringMesh.position.set(0, yRing, 0);
    bellSwingOffset.add(ringMesh);
    ringGeo.dispose();
  }

  // Front Engraved Maritime Anchor Crest Decal on Bell Waist
  const matBellCrest = makeCanvasDecal('mat_bell_anchor_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A2F10';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.24, 14, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.34);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.moveTo(w * 0.30, h * 0.44);
    ctx2d.lineTo(w * 0.70, h * 0.44);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.58, 34, 0.25 * Math.PI, 0.75 * Math.PI);
    ctx2d.stroke();
  }, { width: 128, height: 128, roughness: 0.32, metalness: 0.42 });
  mountSurfaceDecal('bell_front_crest', bellMesh, matBellCrest, [L.rMouth * 0.46, L.rMouth * 0.46], {
    face: '+z', offsetUV: [0, L.bellH * 0.04], surfaceOffset: 0.004 * S, conformToSurface: 'auto', parent: bellSwingOffset
  });

  // 5. Secondary Articulated Assembly: Swinging Clapper & Braided Rope Lanyard (`clapper_pivot`)
  const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', bellSwingOffset, [0, L.clapperLocalY, 0], {
    role: 'clapper_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-32, 32] }
  }));
  const clapperOffset = makeOffsetGroup(clapperPivot, 'clapper_offset', { rot: [-L.swingRad * 0.55, 0, 0] });

  const shaftGeo = new THREE.CylinderGeometry(0.011 * S, 0.014 * S, L.clapperShaftLen, 10);
  const shaftMesh = makeMesh('clapper_shaft', shaftGeo, matIron);
  shaftMesh.position.set(0, -L.clapperShaftLen * 0.5, 0);
  clapperOffset.add(shaftMesh);
  shaftGeo.dispose();

  const ballGeo = new THREE.SphereGeometry(L.rClapper, lodSeg(14, 10), lodSeg(10, 8));
  const ballMesh = markNamedPart(makeMesh('clapper_ball', ballGeo, matBrassHi));
  ballMesh.position.set(0, -L.clapperShaftLen, 0);
  clapperOffset.add(ballMesh);
  ballGeo.dispose();

  const eyeGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12);
  const eyeMesh = makeMesh('clapper_eye', eyeGeo, matBrass);
  eyeMesh.position.set(0, -L.clapperShaftLen - L.rClapper - 0.014 * S, 0);
  clapperOffset.add(eyeMesh);
  eyeGeo.dispose();

  const ropeTopY = -L.clapperShaftLen - L.rClapper - 0.024 * S;
  const ropePts = [
    [0, ropeTopY, 0],
    [0.006 * S, ropeTopY - L.ropeLen * 0.35, 0.012 * S],
    [-0.005 * S, ropeTopY - L.ropeLen * 0.72, -0.006 * S],
    [0, ropeTopY - L.ropeLen, 0.008 * S]
  ];
  const ropeGeo = makeTaperedTube(ropePts, [0.013 * S, 0.015 * S, 0.014 * S, 0.012 * S], 14, 8);
  const ropeMesh = markNamedPart(makeMesh('bell_rope_lanyard', ropeGeo, matRope));
  clapperOffset.add(ropeMesh);
  ropeGeo.dispose();

  const knotGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
  knotGeo.scale(1.0, 0.88, 1.0);
  const knotMesh = markNamedPart(makeMesh('rope_monkey_fist', knotGeo, matRope));
  knotMesh.position.set(0, ropeTopY - L.ropeLen - 0.012 * S, 0.008 * S);
  clapperOffset.add(knotMesh);
  knotGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0.004 * S], [0.018 * S, 0.048 * S], [0, 0.056 * S]
  ], 10);
  const tasselMesh = makeMesh('rope_tassel', tasselGeo, matRope);
  tasselMesh.position.set(0, ropeTopY - L.ropeLen - 0.072 * S, 0.008 * S);
  clapperOffset.add(tasselMesh);
  tasselGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', bellSwingOffset, [0, -L.yokeDrop - L.bellH * 0.58, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.34, L.plinthTopY + 0.016 * S, L.plinthD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_belfry_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bellSwingOffset, {
    name: 'col_bell_body',
    type: 'capsule',
    parentNode: bellSwingOffset,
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