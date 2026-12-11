// Asset: mantlet_mobile_shield | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wheeled medieval siege mantlet with open embrasure, twin hinged storm shutters,
// rear archer carriage, brass lantern, heraldic crest, and toggleable iron spike apron.

export const meta = {
  id: 'mantlet_mobile_shield',
  name: 'Mantlet Mobile Shield',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'deployable_cover', 'openable_shutter', 'mobile_wheeled', 'customizable_colorway'],
  sceneTags: ['medieval', 'siege', 'mantlet', 'shield', 'barricade', 'dungeon', 'prop', 'cover'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Rear archer ammo shelf behind embrasure for bolts, quivers, or small supplies',
    top_stack: 'Top timber crest eave for mounting pennants, torches, or small props',
    slot_1: 'Right rear carriage hook for hanging siege tools or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_siege',
      options: ['royal_siege', 'iron_vanguard', 'timber_militia']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shieldWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.00,
      max: 1.65,
      step: 0.05
    },
    hasSpikeApron: {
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
      label: 'Royal Siege Mantlet',
      values: { colorway: 'royal_siege', accentColor: '', shieldWidth: 1.28, hasSpikeApron: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Militia Screen',
      values: { colorway: 'timber_militia', accentColor: '', shieldWidth: 1.00, hasSpikeApron: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Vanguard Pavise',
      values: { colorway: 'iron_vanguard', accentColor: '', shieldWidth: 1.65, hasSpikeApron: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Embrasure',
      values: { colorway: 'iron_vanguard', accentColor: '#FF9E2C', shieldWidth: 1.30, hasSpikeApron: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Field Barricade',
      values: { colorway: 'timber_militia', accentColor: '#C93B4B', shieldWidth: 1.50, hasSpikeApron: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'medieval_battering_ram',
    'siege_ballista_turret',
    'wooden_palisade_barricade',
    'iron_brazier_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_siege', 'iron_vanguard', 'timber_militia'], 'royal_siege');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shieldWidth = clamp(options.shieldWidth, 1.00, 1.65, 1.28);
  const hasSpikeApron = options.hasSpikeApron !== undefined ? Boolean(options.hasSpikeApron) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shieldWidth, hasSpikeApron, openAmount, nightMode, scale: scaleVal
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
    royal_siege:    { wood: '#8B5A32', woodDark: '#5E3B1E', iron: '#3A414A', brass: '#D4A24C', leather: '#5A3A22', banner: '#C93B4B', flame: '#FF9E2C' },
    iron_vanguard:  { wood: '#6B4E37', woodDark: '#473324', iron: '#2F3640', brass: '#B8C4D0', leather: '#3F2A1D', banner: '#2F6FD6', flame: '#FF9E2C' },
    timber_militia: { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#484F59', brass: '#C89B46', leather: '#6B4426', banner: '#3B8C5A', flame: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_siege;
  const flameHex = resolveHex(accentColor, pal.flame);
  const bannerHex = resolveHex(accentColor, pal.banner);

  const S = scaleVal;
  const shieldW = shieldWidth * S;
  const shieldH = 1.62 * S;
  const shieldThick = 0.084 * S;
  const shieldTilt = 0.24;
  const shieldPivotY = 0.14 * S;
  const shieldPivotZ = 0.24 * S;
  const emW = Math.min(0.40 * S, shieldW * 0.34);
  const emH = 0.24 * S;
  const emBotY = 0.94 * S;
  const emTopY = emBotY + emH;
  const emCenterY = emBotY + emH * 0.5;
  const rWheel = 0.34 * S;
  const wheelThick = 0.076 * S;
  const wheelX = shieldW * 0.5 + 0.078 * S;
  const wheelZ = -0.18 * S;
  const railX = shieldW * 0.34;
  const shelfY = shieldPivotY + emBotY * Math.cos(shieldTilt) - 0.12 * S;
  const shelfZ = shieldPivotZ - emBotY * Math.sin(shieldTilt) - 0.15 * S;

  const L = strictLayout({
    S, shieldW, shieldH, shieldThick, shieldTilt, shieldPivotY, shieldPivotZ,
    emW, emH, emBotY, emTopY, emCenterY,
    rWheel, wheelThick, wheelX, wheelZ, railX, shelfY, shelfZ,
    hasSpikeApron: hasSpikeApron ? 1 : 0
  });

  const toWorld = (lx, ly, lz) => [
    lx,
    L.shieldPivotY + ly * Math.cos(L.shieldTilt) + lz * Math.sin(L.shieldTilt),
    L.shieldPivotZ - ly * Math.sin(L.shieldTilt) + lz * Math.cos(L.shieldTilt)
  ];

  const smoothVal = roleProfile.smoothness || 2.4;
  const matWood = makeMat('mat_mantlet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_mantlet_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_mantlet_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matWheelIron = makeMat('mat_mantlet_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.55, hdrMetalness: 0.86,
    aoAxis: 'radial_x'
  });
  const matWheelWood = makeMat('mat_mantlet_wheel_wood', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', aoAxis: 'radial_x'
  });
  const matBrass = makeMat('mat_mantlet_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_mantlet_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matFletch = makeMat('mat_mantlet_fletch', 'cloth_accent', {
    color: bannerHex, roughness: 0.68, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_mantlet_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matFlame = makeMat('mat_mantlet_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_siege;
    const fHex = rHex(applied.accentColor, p.flame);
    const bHex = rHex(applied.accentColor, p.banner);
    if (matByName.mat_mantlet_wood) matByName.mat_mantlet_wood.color.set(p.wood);
    if (matByName.mat_mantlet_wood_dark) matByName.mat_mantlet_wood_dark.color.set(p.woodDark);
    if (matByName.mat_mantlet_wheel_wood) matByName.mat_mantlet_wheel_wood.color.set(p.woodDark);
    if (matByName.mat_mantlet_iron) matByName.mat_mantlet_iron.color.set(p.iron);
    if (matByName.mat_mantlet_wheel_iron) matByName.mat_mantlet_wheel_iron.color.set(p.iron);
    if (matByName.mat_mantlet_brass) matByName.mat_mantlet_brass.color.set(p.brass);
    if (matByName.mat_mantlet_leather) matByName.mat_mantlet_leather.color.set(p.leather);
    if (matByName.mat_mantlet_fletch) matByName.mat_mantlet_fletch.color.set(bHex);
    if (matByName.mat_mantlet_flame) {
      matByName.mat_mantlet_flame.color.set(fHex);
      setDayEmissive(matByName.mat_mantlet_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_mantlet_flame, fHex, 1.65);
    }
  });

  const shieldFrame = markNamedPart(makeGroup('mantlet_shield_frame'));
  shieldFrame.position.set(0, L.shieldPivotY, L.shieldPivotZ);
  shieldFrame.rotation.x = -L.shieldTilt;
  animGroup.add(shieldFrame);

  const lowerWallGeo = makeRoundedBox(L.shieldW, L.emBotY, L.shieldThick, 0.016 * S, 2, smoothVal);
  const lowerWall = markNamedPart(makeMesh('mantlet_lower_wall', lowerWallGeo, matWood));
  lowerWall.position.set(0, L.emBotY * 0.5, 0);
  shieldFrame.add(lowerWall);
  lowerWallGeo.dispose();

  const upperWallH = L.shieldH - L.emTopY;
  const upperWallGeo = makeRoundedBox(L.shieldW, upperWallH, L.shieldThick, 0.016 * S, 2, smoothVal);
  const upperWall = markNamedPart(makeMesh('mantlet_upper_wall', upperWallGeo, matWood));
  upperWall.position.set(0, L.emTopY + upperWallH * 0.5, 0);
  shieldFrame.add(upperWall);
  upperWallGeo.dispose();

  const cheekW = (L.shieldW - L.emW) * 0.5;
  const cheekGeo = makeRoundedBox(cheekW, L.emH + 0.016 * S, L.shieldThick - 0.008 * S, 0.012 * S, 2, smoothVal);
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`mantlet_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood);
    cheek.position.set(sx * (L.emW * 0.5 + cheekW * 0.5), L.emCenterY, 0);
    shieldFrame.add(cheek);
  }
  cheekGeo.dispose();

  const plankCount = Math.max(4, Math.round(shieldWidth / 0.24));
  const plankStep = (L.shieldW - 0.14 * S) / (plankCount - 1);
  const plankStripGeo = makeRoundedBox(0.022 * S, L.emBotY - 0.04 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < plankCount; i++) {
    const px = -L.shieldW * 0.5 + 0.07 * S + i * plankStep;
    if (Math.abs(px) < 0.24 * S) continue;
    const strip = makeMesh(`mantlet_plank_seam_${i + 1}`, plankStripGeo, matWoodDark);
    strip.position.set(px, L.emBotY * 0.5, L.shieldThick * 0.5 + 0.003 * S);
    shieldFrame.add(strip);
  }
  plankStripGeo.dispose();

  const topEaveGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-L.shieldThick * 0.65, -0.02 * S], [L.shieldThick * 0.95, 0.018 * S], [L.shieldThick * 0.85, 0.078 * S], [-L.shieldThick * 0.72, 0.068 * S]],
    L.shieldW + 0.06 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const topEave = markNamedPart(makeMesh('mantlet_top_eave', topEaveGeo, matWoodDark));
  topEave.position.set(0, L.shieldH + 0.018 * S, 0.01 * S);
  shieldFrame.add(topEave);
  topEaveGeo.dispose();

  const bandYs = [0.16 * S, 0.82 * S, 1.38 * S];
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW + 0.024 * S, 0.064 * S, 0.022 * S, 0.006 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const [bIdx, by] of bandYs.entries()) {
    const band = markNamedPart(makeMesh(`mantlet_iron_band_${bIdx + 1}`, bandGeo, matIron));
    band.position.set(0, by, L.shieldThick * 0.5 + 0.009 * S);
    shieldFrame.add(band);

    const rXs = [-L.shieldW * 0.44, -L.shieldW * 0.26, 0, L.shieldW * 0.26, L.shieldW * 0.44];
    for (const [rIdx, rx] of rXs.entries()) {
      const riv = makeMesh(`mantlet_band_${bIdx + 1}_rivet_${rIdx + 1}`, rivetGeo, matBrass);
      riv.position.set(rx, by, L.shieldThick * 0.5 + 0.021 * S);
      shieldFrame.add(riv);
    }
  }
  bandGeo.dispose();

  const jambHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.emW + 0.072 * S, 0.036 * S, L.shieldThick + 0.024 * S, 0.006 * S, 1, 3.0));
  const jambVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.emH + 0.016 * S, L.shieldThick + 0.024 * S, 0.006 * S, 1, 3.0));
  const jambTop = makeMesh('mantlet_embrasure_top', jambHGeo, matIron);
  jambTop.position.set(0, L.emTopY + 0.014 * S, 0);
  shieldFrame.add(jambTop);
  const jambBot = makeMesh('mantlet_embrasure_bot', jambHGeo, matIron);
  jambBot.position.set(0, L.emBotY - 0.014 * S, 0);
  shieldFrame.add(jambBot);
  for (const sx of [-1, 1]) {
    const jambSide = makeMesh(`mantlet_embrasure_${sx > 0 ? 'l' : 'r'}`, jambVGeo, matIron);
    jambSide.position.set(sx * (L.emW * 0.5 + 0.016 * S), L.emCenterY, 0);
    shieldFrame.add(jambSide);
  }
  jambHGeo.dispose(); jambVGeo.dispose();

  const escutcheonW = 0.42 * S;
  const escutcheonH = 0.46 * S;
  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-escutcheonW * 0.5, escutcheonH * 0.5], [escutcheonW * 0.5, escutcheonH * 0.5], [escutcheonW * 0.46, -escutcheonH * 0.14], [0, -escutcheonH * 0.5], [-escutcheonW * 0.46, -escutcheonH * 0.14]],
    0.022 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }
  ));
  const escutcheon = markNamedPart(makeMesh('mantlet_heraldry_plate', escutcheonGeo, matIron));
  escutcheon.position.set(0, 0.49 * S, L.shieldThick * 0.5 + 0.012 * S);
  shieldFrame.add(escutcheon);
  escutcheonGeo.dispose();

  const matHeraldryDecal = makeCanvasDecal('mat_mantlet_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2E2219',
      primaryColor: bannerHex,
      accentColor: pal.brass,
      transparentBg: false
    });
  }, { width: 256, height: 256, roughness: 0.46, metalness: 0.18 });
  mountSurfaceDecal('mantlet_heraldry_crest', escutcheon, matHeraldryDecal, [escutcheonW * 0.72, escutcheonH * 0.68], {
    face: '+z',
    offsetUV: [0, 0.03 * S],
    surfaceOffset: 0.0045 * S,
    parent: shieldFrame
  });

  const shutterW = L.emW * 0.5 - 0.005 * S;
  const shutterH = L.emH - 0.012 * S;
  const shutterThick = 0.026 * S;
  const shutterLeafGeo = makeRoundedBox(shutterW, shutterH, shutterThick, 0.006 * S, 1, 2.8);
  const shutterStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(shutterW * 0.86, 0.032 * S, 0.012 * S, 0.004 * S, 1, 3.0));
  const pintleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.056 * S, 8);
  const openAng = openAmount * 1.78;

  for (const sx of [1, -1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, shieldFrame, [sx * (L.emW * 0.5 + 0.008 * S), L.emCenterY, L.shieldThick * 0.5 + 0.016 * S], {
      role: 'shutter_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sx > 0 ? { y: [0, 115] } : { y: [-115, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, sx * openAng, 0] });

    const leaf = makeMesh(`mantlet_shutter_${tag}`, shutterLeafGeo, matWoodDark);
    leaf.position.set(-sx * (shutterW * 0.5 + 0.003 * S), 0, shutterThick * 0.5);
    doorOffset.add(leaf);

    for (const [hIdx, hy] of [[-0.062 * S], [0.062 * S]].entries()) {
      const strap = makeMesh(`mantlet_shutter_${tag}_strap_${hIdx + 1}`, shutterStrapGeo, matIron);
      strap.position.set(-sx * (shutterW * 0.45), hy[0], shutterThick + 0.005 * S);
      doorOffset.add(strap);
    }
    const latchKnob = makeMesh(`mantlet_shutter_${tag}_latch`, rivetGeo, matBrass);
    latchKnob.position.set(-sx * (shutterW - 0.028 * S), 0, shutterThick + 0.010 * S);
    doorOffset.add(latchKnob);

    const pintle = makeMesh(`mantlet_shutter_${tag}_pintle`, pintleGeo, matIron);
    pintle.position.set(sx * (L.emW * 0.5 + 0.008 * S), L.emCenterY, L.shieldThick * 0.5 + 0.014 * S);
    shieldFrame.add(pintle);
  }
  shutterLeafGeo.dispose(); shutterStrapGeo.dispose(); pintleGeo.dispose();

  if (hasSpikeApron) {
    const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW + 0.02 * S, 0.11 * S, 0.028 * S, 0.007 * S, 1, 3.0));
    const apron = markNamedPart(makeMesh('mantlet_spike_apron', apronGeo, matIron));
    apron.position.set(0, -0.028 * S, L.shieldThick * 0.5 + 0.008 * S);
    shieldFrame.add(apron);
    apronGeo.dispose();

    const spikeCount = Math.max(5, Math.round(shieldWidth * 4.5));
    const spikeSpan = L.shieldW - 0.16 * S;
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.028 * S, 0.19 * S, 5)));
    for (let i = 0; i < spikeCount; i++) {
      const t = spikeCount > 1 ? i / (spikeCount - 1) : 0.5;
      const sxPos = -spikeSpan * 0.5 + t * spikeSpan;
      const spike = makeMesh(`mantlet_prow_spike_${i + 1}`, spikeGeo, matIron);
      spike.position.set(sxPos, -0.032 * S, L.shieldThick * 0.5 + 0.105 * S);
      spike.rotation.x = Math.PI * 0.5 + 0.14;
      shieldFrame.add(spike);
    }
    spikeGeo.dispose();

    const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.shieldH * 0.86, 0.14 * S, 0.006 * S, 1, 3.0));
    for (const sx of [-1, 1]) {
      const wing = markNamedPart(makeMesh(`mantlet_side_winglet_${sx > 0 ? 'l' : 'r'}`, wingGeo, matIron));
      wing.position.set(sx * (L.shieldW * 0.5 + 0.024 * S), L.shieldH * 0.48, -0.045 * S);
      wing.rotation.y = sx * 0.36;
      shieldFrame.add(wing);
    }
    wingGeo.dispose();
  }

  const arrowShaftGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.38 * S, 6);
  const arrowFletchGeo = makeRoundedBox(0.006 * S, 0.085 * S, 0.032 * S, 0.002 * S, 1, 2.2);
  const arrowSpecs = [
    [1, -L.shieldW * 0.30, 1.32 * S, 0.16, -0.22],
    [2, L.shieldW * 0.34, 1.44 * S, -0.10, 0.18]
  ];
  for (const [ai, ax, ay, rx, ry] of arrowSpecs) {
    const arrowGrp = makeGroup(`mantlet_stuck_arrow_${ai}`);
    arrowGrp.position.set(ax, ay, L.shieldThick * 0.5 - 0.018 * S);
    arrowGrp.rotation.set(Math.PI * 0.5 + rx, ry, (rand() - 0.5) * 0.14);
    const shaft = makeMesh(`mantlet_arrow_shaft_${ai}`, arrowShaftGeo, matWoodDark);
    shaft.position.set(0, 0.16 * S, 0);
    arrowGrp.add(shaft);
    for (const fa of [0, Math.PI * 0.5]) {
      const fl = makeMesh(`mantlet_arrow_fletch_${ai}_${fa > 0 ? 'b' : 'a'}`, arrowFletchGeo, matFletch, false);
      fl.position.set(0, 0.30 * S, 0);
      fl.rotation.y = fa;
      arrowGrp.add(fl);
    }
    shieldFrame.add(arrowGrp);
  }
  arrowShaftGeo.dispose(); arrowFletchGeo.dispose();

  const rearBeamGeo = makeRoundedBox(L.shieldW - 0.08 * S, 0.072 * S, 0.068 * S, 0.010 * S, 1, 2.8);
  for (const [rbi, rby] of [[1, 0.22 * S], [2, 0.84 * S], [3, 1.38 * S]]) {
    const beam = makeMesh(`mantlet_rear_crossbeam_${rbi}`, rearBeamGeo, matWoodDark);
    beam.position.set(0, rby, -L.shieldThick * 0.5 - 0.026 * S);
    shieldFrame.add(beam);
  }
  rearBeamGeo.dispose();

  const carriageGroup = markNamedPart(makeGroup('mantlet_carriage'));
  animGroup.add(carriageGroup);

  const axleBeamGeo = makeRoundedBox(L.wheelX * 2 - 0.04 * S, 0.092 * S, 0.096 * S, 0.014 * S, 1, 2.8);
  const axleBeam = markNamedPart(makeMesh('mantlet_axle_beam', axleBeamGeo, matWoodDark));
  axleBeam.position.set(0, L.rWheel, L.wheelZ);
  carriageGroup.add(axleBeam);
  axleBeamGeo.dispose();

  makeStrutBetween('mantlet_axle_spindle', [-L.wheelX - 0.04 * S, L.rWheel, L.wheelZ], [L.wheelX + 0.04 * S, L.rWheel, L.wheelZ], 0.028 * S, matIron, {
    embed: 0.02 * S, radialSeg: 10, parent: carriageGroup
  });

  const handleGripGeo = makeLatheProfile(
    [[0, -0.09 * S], [0.026 * S, -0.088 * S], [0.032 * S, -0.04 * S], [0.032 * S, 0.04 * S], [0.026 * S, 0.088 * S], [0, 0.09 * S]],
    10
  );
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.044 * S, 0.13 * S, 0.008 * S, 1, 3.0));
  const upperAnchorY = toWorld(0, 1.38 * S, -L.shieldThick * 0.5 - 0.026 * S)[1];
  const upperAnchorZ = toWorld(0, 1.38 * S, -L.shieldThick * 0.5 - 0.026 * S)[2];
  const lowerAnchorY = toWorld(0, 0.22 * S, -L.shieldThick * 0.5 - 0.026 * S)[1];
  const lowerAnchorZ = toWorld(0, 0.22 * S, -L.shieldThick * 0.5 - 0.026 * S)[2];

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rx = sx * L.railX;
    makeStrutBetween(`mantlet_lower_rail_${tag}`, [rx, L.rWheel, L.wheelZ], [rx, lowerAnchorY, lowerAnchorZ], [0.034 * S, 0.032 * S], matWoodDark, {
      embed: 0.03 * S, radialSeg: 8, parent: carriageGroup
    });
    makeStrutBetween(`mantlet_upper_brace_${tag}`, [rx, L.rWheel, L.wheelZ], [rx, upperAnchorY, upperAnchorZ], [0.032 * S, 0.028 * S], matWoodDark, {
      embed: 0.03 * S, radialSeg: 8, parent: carriageGroup
    });
    makeStrutBetween(`mantlet_push_bar_${tag}`, [rx, L.rWheel, L.wheelZ], [rx, 0.86 * S, -0.92 * S], [0.030 * S, 0.024 * S], matWood, {
      embed: 0.025 * S, radialSeg: 8, parent: carriageGroup
    });
    makeStrutBetween(`mantlet_kickstand_${tag}`, [rx, 0.62 * S, -0.58 * S], [rx, 0.028 * S, -0.78 * S], [0.026 * S, 0.024 * S], matWoodDark, {
      embed: 0.025 * S, radialSeg: 8, parent: carriageGroup
    });

    const grip = makeMesh(`mantlet_push_grip_${tag}`, handleGripGeo, matLeather);
    grip.position.set(rx, 0.86 * S, -0.92 * S);
    grip.rotation.x = Math.PI * 0.5 + 0.52;
    carriageGroup.add(grip);

    const pad = makeMesh(`mantlet_foot_pad_${tag}`, footPadGeo, matIron);
    pad.position.set(rx, 0.022 * S, -0.78 * S);
    carriageGroup.add(pad);
  }
  handleGripGeo.dispose(); footPadGeo.dispose();

  makeStrutBetween('mantlet_rear_crossbar', [-L.railX, 0.62 * S, -0.58 * S], [L.railX, 0.62 * S, -0.58 * S], 0.024 * S, matWoodDark, {
    embed: 0.02 * S, radialSeg: 8, parent: carriageGroup
  });

  const shelfGeo = makeRoundedBox(L.railX * 2 + 0.06 * S, 0.036 * S, 0.24 * S, 0.008 * S, 1, 2.8);
  const shelf = markNamedPart(makeMesh('mantlet_ammo_shelf', shelfGeo, matWood));
  shelf.position.set(0, L.shelfY, L.shelfZ);
  carriageGroup.add(shelf);
  shelfGeo.dispose();

  const shelfBackZ = toWorld(0, 0.84 * S, -L.shieldThick * 0.5 - 0.026 * S)[2];
  for (const sx of [-1, 1]) {
    makeStrutBetween(`mantlet_shelf_bracket_${sx > 0 ? 'l' : 'r'}`, [sx * (L.railX * 0.85), L.shelfY - 0.01 * S, L.shelfZ - 0.06 * S], [sx * (L.railX * 0.85), L.shelfY - 0.14 * S, shelfBackZ], 0.016 * S, matIron, {
      embed: 0.02 * S, radialSeg: 6, parent: carriageGroup
    });
  }

  const quiverGeo = makeLatheProfile(
    [[0, 0], [0.044 * S, 0.005 * S], [0.056 * S, 0.24 * S], [0.064 * S, 0.27 * S], [0.050 * S, 0.275 * S], [0.042 * S, 0.22 * S], [0, 0.22 * S]],
    10
  );
  const quiver = markNamedPart(makeMesh('mantlet_bolt_quiver', quiverGeo, matLeather));
  quiver.position.set(-L.railX * 0.58, L.shelfY + 0.012 * S, L.shelfZ - 0.01 * S);
  quiver.rotation.z = 0.12;
  carriageGroup.add(quiver);
  quiverGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.22 * S, 6);
  for (const [bi, bx, bz] of [[1, -0.014, 0.012], [2, 0.015, 0.008], [3, 0.0, -0.016]]) {
    const bolt = makeMesh(`mantlet_quiver_bolt_${bi}`, boltGeo, matWoodDark);
    bolt.position.set(-L.railX * 0.58 + bx * S - 0.022 * S, L.shelfY + 0.24 * S, L.shelfZ - 0.01 * S + bz * S);
    bolt.rotation.z = 0.12 + (bi - 2) * 0.06;
    carriageGroup.add(bolt);
  }
  boltGeo.dispose();

  const lanternAnchor = [L.railX + 0.02 * S, upperAnchorY - 0.12 * S, upperAnchorZ - 0.14 * S];
  makeStrutBetween('mantlet_lantern_hook', [L.railX, upperAnchorY - 0.06 * S, upperAnchorZ], [lanternAnchor[0], lanternAnchor[1] + 0.12 * S, lanternAnchor[2]], 0.011 * S, matIron, {
    embed: 0.02 * S, radialSeg: 6, parent: carriageGroup
  });

  const lanternGroup = markNamedPart(makeGroup('mantlet_siege_lantern'));
  lanternGroup.position.set(lanternAnchor[0], lanternAnchor[1], lanternAnchor[2]);
  carriageGroup.add(lanternGroup);

  const lCapGeo = makeLatheProfile(
    [[0, 0], [0.062 * S, 0.004 * S], [0.048 * S, 0.036 * S], [0.018 * S, 0.056 * S], [0, 0.060 * S]],
    8
  );
  const lCap = makeMesh('mantlet_lantern_cap', lCapGeo, matBrass);
  lCap.position.set(0, 0.052 * S, 0);
  lanternGroup.add(lCap);
  const lBase = makeMesh('mantlet_lantern_base', makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.008 * S, 1, 2.8), matBrass);
  lBase.position.set(0, -0.064 * S, 0);
  lanternGroup.add(lBase);
  const lGlass = makeMesh('mantlet_lantern_glass', new THREE.CylinderGeometry(0.044 * S, 0.040 * S, 0.11 * S, 8), matGlass, false);
  lGlass.position.set(0, -0.004 * S, 0);
  lanternGroup.add(lGlass);
  const lFlame = makeMesh('mantlet_lantern_flame', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matFlame, false);
  lFlame.position.set(0, -0.012 * S, 0);
  lFlame.scale.set(0.8, 1.35, 0.8);
  lanternGroup.add(lFlame);
  lCapGeo.dispose();

  const mkCirclePts = (rad, segs, reverse) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2 * (reverse ? -1 : 1);
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };
  const wheelFelloeGeo = makeBeveledExtrude(mkCirclePts(L.rWheel - 0.014 * S, 16, false), L.wheelThick, 0.008 * S, {
    axis: 'x', holes: [mkCirclePts(L.rWheel * 0.74, 16, true)], bevelSegments: 1
  });
  const wheelTireGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mkCirclePts(L.rWheel, 16, false), L.wheelThick + 0.008 * S, 0.006 * S, {
    axis: 'x', holes: [mkCirclePts(L.rWheel - 0.020 * S, 16, true)], bevelSegments: 1
  }));
  const wheelHubGeo = makeLatheProfile(
    [[0, -0.068 * S], [0.062 * S, -0.065 * S], [0.078 * S, -0.036 * S], [0.078 * S, 0.036 * S], [0.062 * S, 0.065 * S], [0, 0.068 * S]],
    12
  );
  const spokeGeo = makeRoundedBox(0.030 * S, L.rWheel * 0.78, 0.036 * S, 0.006 * S, 1, 2.5);
  const linchCapGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.026 * S, 0.032 * S, 0.036 * S, 8));

  for (const sx of [1, -1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sx * L.wheelX, L.rWheel, L.wheelZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    wheelPivot.add(makeMesh(`mantlet_wheel_felloe_${tag}`, wheelFelloeGeo, matWheelWood));
    wheelPivot.add(makeMesh(`mantlet_wheel_tire_${tag}`, wheelTireGeo, matWheelIron));

    const hub = makeMesh(`mantlet_wheel_hub_${tag}`, wheelHubGeo, matWheelWood);
    hub.rotation.z = Math.PI * 0.5;
    wheelPivot.add(hub);

    const cap = makeMesh(`mantlet_wheel_cap_${tag}`, linchCapGeo, matBrass);
    cap.rotation.z = -sx * Math.PI * 0.5;
    cap.position.set(sx * 0.066 * S, 0, 0);
    wheelPivot.add(cap);

    for (let si = 0; si < 6; si++) {
      const ang = (si / 6) * Math.PI * 2;
      const spoke = makeMesh(`mantlet_wheel_${tag}_spoke_${si + 1}`, spokeGeo, matWheelWood);
      spoke.position.set(0, Math.sin(ang) * L.rWheel * 0.42, Math.cos(ang) * L.rWheel * 0.42);
      spoke.rotation.x = ang + Math.PI * 0.5;
      wheelPivot.add(spoke);
    }
  }
  wheelFelloeGeo.dispose(); wheelTireGeo.dispose(); wheelHubGeo.dispose(); spokeGeo.dispose(); linchCapGeo.dispose();
  rivetGeo.dispose();

  const topWorld = toWorld(0, L.shieldH + 0.08 * S, 0.01 * S);
  addSocket('interior_socket', animGroup, [0.12 * S, L.shelfY + 0.02 * S, L.shelfZ], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, topWorld, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.railX - 0.02 * S, upperAnchorY - 0.10 * S, upperAnchorZ - 0.10 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(shieldFrame, {
    name: 'col_mantlet_shield',
    type: 'box',
    parentNode: shieldFrame,
    layer: 'prop'
  });
  addAutoCollider(carriageGroup, {
    name: 'col_mantlet_carriage',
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