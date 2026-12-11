// Asset: royal_standard_banner | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Ceremonial heraldic royal standard with stepped stone plinth, turned oak shaft,
// gilded crown-spear finial, skinned flowing tapestry, heraldic shield crest, and optional lantern sconces.

export const meta = {
  id: 'royal_standard_banner',
  name: 'Royal Standard Banner',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'landmark_signifier',
    'wind_sway_cloth',
    'night_illuminated',
    'customizable_colorway'
  ],
  sceneTags: ['royal', 'banner', 'standard', 'heraldry', 'medieval', 'castle', 'prop', 'flag'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    finial_top: 'Apex of the crown-spear finial for status signifiers or floating aura VFX',
    plinth_front: 'Front plinth step for ceremonial offerings, scrolls, or small props',
    sconce_l: 'Left crossbar mount for auxiliary lanterns or hanging charms',
    sconce_r: 'Right crossbar mount for auxiliary lanterns or hanging charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_crown',
      options: ['crimson_crown', 'sapphire_sovereign', 'emerald_warden', 'obsidian_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.95,
      min: 2.20,
      max: 3.60,
      step: 0.10
    },
    bannerStyle: {
      type: 'select',
      group: 'structure',
      default: 'swallowtail',
      options: ['swallowtail', 'pointed_pennant', 'twin_streamers']
    },
    hasLanternSconces: {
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
      label: 'Crimson Crown Standard',
      values: {
        colorway: 'crimson_crown',
        accentColor: '',
        bannerHeight: 2.95,
        bannerStyle: 'swallowtail',
        hasLanternSconces: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Hall Pennant',
      values: {
        colorway: 'emerald_warden',
        accentColor: '',
        bannerHeight: 2.20,
        bannerStyle: 'pointed_pennant',
        hasLanternSconces: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Sovereign Standard',
      values: {
        colorway: 'sapphire_sovereign',
        accentColor: '',
        bannerHeight: 3.60,
        bannerStyle: 'twin_streamers',
        hasLanternSconces: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Vigil Standard',
      values: {
        colorway: 'obsidian_gilded',
        accentColor: '#FF9E2C',
        bannerHeight: 3.05,
        bannerStyle: 'swallowtail',
        hasLanternSconces: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Twin-Streamer War Banner',
      values: {
        colorway: 'crimson_crown',
        accentColor: '#00E5FF',
        bannerHeight: 2.75,
        bannerStyle: 'twin_streamers',
        hasLanternSconces: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'royal_throne_brazier',
    'heraldic_wall_shield',
    'stylized_treasure_chest',
    'ceremonial_halberd_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeDiamondBlade, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, makeSkinnedTube,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['crimson_crown', 'sapphire_sovereign', 'emerald_warden', 'obsidian_gilded'],
    'crimson_crown'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 2.20, 3.60, 2.95);
  const bannerStyle = pick(
    options.bannerStyle,
    ['swallowtail', 'pointed_pennant', 'twin_streamers'],
    'swallowtail'
  );
  const hasLanternSconces = options.hasLanternSconces !== undefined ? Boolean(options.hasLanternSconces) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    bannerHeight,
    bannerStyle,
    hasLanternSconces,
    nightMode,
    scale: scaleVal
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
    crimson_crown: {
      cloth: '#A82638',
      trimCloth: '#E6C26B',
      wood: '#7C4F2B',
      stone: '#7E858F',
      brass: '#D9A84E',
      iron: '#39404A',
      emissive: '#FF9E2C',
      crestBg: '#7A1B2A'
    },
    sapphire_sovereign: {
      cloth: '#2658B8',
      trimCloth: '#EAD595',
      wood: '#6E4627',
      stone: '#8B929E',
      brass: '#E0B55A',
      iron: '#343C47',
      emissive: '#4CC9FF',
      crestBg: '#1B3F87'
    },
    emerald_warden: {
      cloth: '#29724B',
      trimCloth: '#DFC47B',
      wood: '#8A5C35',
      stone: '#768084',
      brass: '#CFA049',
      iron: '#3A4240',
      emissive: '#67E89E',
      crestBg: '#1D5236'
    },
    obsidian_gilded: {
      cloth: '#2B2F3B',
      trimCloth: '#E4B752',
      wood: '#4B3424',
      stone: '#58606B',
      brass: '#E2B44F',
      iron: '#262B33',
      emissive: '#FF9E2C',
      crestBg: '#1E222B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_crown;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const totalH = bannerHeight * S;
  const plinthBaseW = 0.72 * S;
  const plinthBaseH = 0.14 * S;
  const plinthTopW = 0.50 * S;
  const plinthTopH = 0.12 * S;
  const plinthH = plinthBaseH + plinthTopH;
  const rPoleBase = 0.044 * S;
  const rPoleTop = 0.030 * S;
  const finialH = 0.42 * S;
  const poleTopY = totalH - finialH;
  const crossbarY = poleTopY - 0.14 * S;
  const crossHalfW = (bannerStyle === 'pointed_pennant' ? 0.46 : bannerStyle === 'twin_streamers' ? 0.62 : 0.54) * S;
  const clothW = (bannerStyle === 'pointed_pennant' ? 0.62 : bannerStyle === 'twin_streamers' ? 0.74 : 0.78) * S;
  const clothH = clamp(totalH * 0.54, 1.08 * S, 1.92 * S, 1.56 * S);
  const clothTopY = crossbarY - 0.046 * S;
  const clothZ = 0.036 * S;
  const finialGemY = poleTopY + 0.145 * S;
  const sconceX = crossHalfW - 0.075 * S;
  const sconceDropY = 0.24 * S;

  const L = strictLayout({
    S,
    totalH,
    plinthBaseW,
    plinthBaseH,
    plinthTopW,
    plinthTopH,
    plinthH,
    rPoleBase,
    rPoleTop,
    finialH,
    poleTopY,
    crossbarY,
    crossHalfW,
    clothW,
    clothH,
    clothTopY,
    clothZ,
    finialGemY,
    sconceX,
    sconceDropY
  });

  const matStone = makeMat('mat_banner_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_banner_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.82,
    metalness: 0.02,
    side: THREE.DoubleSide,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matTrimCloth = makeMat('mat_banner_trim_cloth', 'secondary_trim', {
    color: pal.trimCloth,
    roughness: 0.74,
    metalness: 0.06,
    side: THREE.DoubleSide,
    microTexture: true,
    microKind: 'cloth'
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matIron = makeMat('mat_banner_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matGlass = makeMat('mat_banner_glass', 'glass_clear', {
    color: '#DDF2FF',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matCore = makeMat('mat_banner_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_banner_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.crestBg,
      primaryColor: pal.brass,
      accentColor: pal.trimCloth
    });
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = pal.trimCloth;
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('REX', w * 0.5, h * 0.82, w * 0.68);
  }, {
    width: 256,
    height: 320,
    roughness: 0.42,
    metalness: 0.22,
    transparent: false
  });

  const matPlaqueDecal = makeCanvasDecal('mat_banner_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.trimCloth;
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL STANDARD', w * 0.5, h * 0.5, w - 44);
  }, {
    width: 256,
    height: 96,
    roughness: 0.34,
    metalness: 0.35,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_crown;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_banner_trim_cloth) matByName.mat_banner_trim_cloth.color.set(p.trimCloth);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_stone) matByName.mat_banner_stone.color.set(p.stone);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.brass);
    if (matByName.mat_banner_iron) matByName.mat_banner_iron.color.set(p.iron);
    if (matByName.mat_banner_core) {
      matByName.mat_banner_core.color.set(gHex);
      setDayEmissive(matByName.mat_banner_core, gHex, 0.22);
      setNightEmissive(matByName.mat_banner_core, gHex, 1.55);
    }
  });

  // 1. Stepped Stone Plinth & Forged Iron Corner Claws
  const plinthBaseGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthBaseW, L.plinthBaseH, L.plinthBaseW, 0.024 * S, 2, 2.35, 0.94)
  );
  const plinthBase = markNamedPart(makeMesh('banner_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopW, 0.020 * S, 2, 2.35, 0.90)
  );
  const plinthTop = markNamedPart(makeMesh('banner_plinth_upper', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthBaseH + L.plinthTopH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const clawPts = [
    [-0.048 * S, 0],
    [0.052 * S, 0],
    [0.036 * S, 0.075 * S],
    [0.008 * S, 0.145 * S],
    [-0.048 * S, 0.145 * S]
  ];
  const clawGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(clawPts, 0.046 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 })
  );
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const rDist = L.plinthBaseW * 0.44;
    const claw = makeMesh(`plinth_bracket_${i + 1}`, clawGeo, matIron);
    claw.position.set(Math.cos(ang) * rDist, 0.010 * S, Math.sin(ang) * rDist);
    claw.rotation.y = -ang;
    animGroup.add(claw);

    const rv = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(ang) * (rDist + 0.022 * S), 0.095 * S, Math.sin(ang) * (rDist + 0.022 * S));
    animGroup.add(rv);
  }
  clawGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.26 * S, 0.088 * S, 0.022 * S, 0.008 * S, 1, 2.6)
  );
  const frontPlaque = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matBrass));
  frontPlaque.position.set(0, L.plinthBaseH + L.plinthTopH * 0.46, L.plinthTopW * 0.48);
  animGroup.add(frontPlaque);

  const backPlaque = makeMesh('plinth_back_plaque', plaqueGeo, matBrass);
  backPlaque.position.set(0, L.plinthBaseH + L.plinthTopH * 0.46, -L.plinthTopW * 0.48);
  animGroup.add(backPlaque);
  plaqueGeo.dispose();

  mountSurfaceDecal('plinth_plaque_decal', frontPlaque, matPlaqueDecal, [0.22 * S, 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Socket Collar, Turned Pole & Grip Wrap
  const socketCollarGeo = makeLatheProfile([
    [0, 0],
    [0.135 * S, 0],
    [0.140 * S, 0.026 * S],
    [0.110 * S, 0.048 * S],
    [0.082 * S, 0.085 * S],
    [0.070 * S, 0.145 * S],
    [0.078 * S, 0.165 * S],
    [0.058 * S, 0.185 * S],
    [0, 0.185 * S]
  ], 16);
  const socketCollar = markNamedPart(makeMesh('pole_base_collar', socketCollarGeo, matBrass));
  socketCollar.position.set(0, L.plinthH - 0.016 * S, 0);
  animGroup.add(socketCollar);
  socketCollarGeo.dispose();

  const poleH = L.poleTopY - (L.plinthH - 0.04 * S);
  const poleGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBase, 0],
    [L.rPoleBase * 0.96, poleH * 0.25],
    [L.rPoleBase * 0.88, poleH * 0.55],
    [L.rPoleTop * 1.05, poleH * 0.85],
    [L.rPoleTop, poleH],
    [0, poleH]
  ], 14);
  const poleMesh = markNamedPart(makeMesh('banner_main_pole', poleGeo, matWood));
  poleMesh.position.set(0, L.plinthH - 0.04 * S, 0);
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const ringGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rPoleBase * 1.18, -0.022 * S],
    [L.rPoleBase * 1.32, 0],
    [L.rPoleBase * 1.18, 0.022 * S],
    [0, 0.022 * S]
  ], 14);
  for (const [idx, frac] of [[1, 0.34], [2, 0.62], [3, 0.84]]) {
    const rMesh = makeMesh(`pole_band_ring_${idx}`, ringGeo, matBrass);
    rMesh.position.set(0, L.plinthH + poleH * frac, 0);
    animGroup.add(rMesh);
  }
  ringGeo.dispose();

  const gripY0 = L.plinthH + poleH * 0.36;
  const gripY1 = L.plinthH + poleH * 0.58;
  const wrapGeo = wrapRibbonOnSurface(
    (y) => {
      const t = (y - L.plinthH) / Math.max(0.1, poleH);
      return L.rPoleBase * (1 - 0.25 * t) + 0.002 * S;
    },
    gripY0,
    gripY1,
    { turns: 5.5, samples: 48, thickness: 0.007 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap' }
  );
  const gripWrap = makeMesh('pole_grip_wrap', wrapGeo, matIron);
  animGroup.add(gripWrap);
  wrapGeo.dispose();

  // 3. Crossbar Hub, Beam & Finial Endcaps
  const hubGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.135 * S, 0.135 * S, 0.125 * S, 0.022 * S, 2, 2.4)
  );
  const crossHub = markNamedPart(makeMesh('crossbar_center_hub', hubGeo, matBrass));
  crossHub.position.set(0, L.crossbarY, 0);
  animGroup.add(crossHub);
  hubGeo.dispose();

  const backSealGeo = bakeConvexEdgeHighlight(
    makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.062 * S, 0.012 * S],
      [0.044 * S, 0.024 * S],
      [0, 0.028 * S]
    ], 12)
  );
  const backSeal = makeMesh('crossbar_back_seal', backSealGeo, matIron);
  backSeal.rotation.x = -Math.PI * 0.5;
  backSeal.position.set(0, L.crossbarY, -0.058 * S);
  animGroup.add(backSeal);
  backSealGeo.dispose();

  const crossLen = L.crossHalfW * 2;
  const crossBeamGeo = makeLatheProfile([
    [0, -L.crossHalfW],
    [0.022 * S, -L.crossHalfW],
    [0.028 * S, -L.crossHalfW * 0.35],
    [0.028 * S, L.crossHalfW * 0.35],
    [0.022 * S, L.crossHalfW],
    [0, L.crossHalfW]
  ], 12);
  const crossBeam = markNamedPart(makeMesh('banner_crossbar', crossBeamGeo, matWood));
  crossBeam.rotation.z = -Math.PI * 0.5;
  crossBeam.position.set(0, L.crossbarY, 0);
  animGroup.add(crossBeam);
  crossBeamGeo.dispose();

  const endcapGeo = makeLatheProfile([
    [0, 0],
    [0.030 * S, 0],
    [0.042 * S, 0.022 * S],
    [0.028 * S, 0.044 * S],
    [0.048 * S, 0.072 * S],
    [0.032 * S, 0.115 * S],
    [0.010 * S, 0.148 * S],
    [0, 0.162 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`crossbar_endcap_${sx > 0 ? 'l' : 'r'}`, endcapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.crossHalfW - 0.012 * S), L.crossbarY, 0);
    animGroup.add(cap);
  }
  endcapGeo.dispose();

  // 4. Royal Crown & Spear Finial with Energy Core Pivot
  const finialBaseGeo = makeLatheProfile([
    [0, 0],
    [0.054 * S, 0],
    [0.068 * S, 0.028 * S],
    [0.048 * S, 0.056 * S],
    [0.080 * S, 0.095 * S],
    [0.076 * S, 0.135 * S],
    [0.046 * S, 0.165 * S],
    [0, 0.172 * S]
  ], 16);
  const finialBase = markNamedPart(makeMesh('finial_crown_pedestal', finialBaseGeo, matBrass));
  finialBase.position.set(0, L.poleTopY - 0.015 * S, 0);
  animGroup.add(finialBase);
  finialBaseGeo.dispose();

  const crownSpikePts = [
    [-0.022 * S, 0],
    [0.022 * S, 0],
    [0.014 * S, 0.055 * S],
    [0, 0.092 * S],
    [-0.014 * S, 0.055 * S]
  ];
  const crownSpikeGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(crownSpikePts, 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 })
  );
  for (let ci = 0; ci < 4; ci++) {
    const ang = ci * (Math.PI * 0.5);
    const spike = makeMesh(`finial_crown_prong_${ci + 1}`, crownSpikeGeo, matBrass);
    spike.position.set(Math.sin(ang) * 0.058 * S, L.poleTopY + 0.095 * S, Math.cos(ang) * 0.058 * S);
    spike.rotation.y = ang;
    animGroup.add(spike);
  }
  crownSpikeGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.finialGemY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.8 }
  }));
  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  const finialGem = markNamedPart(makeMesh('finial_royal_gem', finialGemGeo, matCore, false));
  finialGem.scale.set(0.86, 1.25, 0.86);
  corePivot.add(finialGem);
  finialGemGeo.dispose();

  const spearGeo = bakeConvexEdgeHighlight(
    makeDiamondBlade(0.24 * S, 0.042 * S, 0.064 * S, 0.022 * S, 0.34)
  );
  const spearFinial = markNamedPart(makeMesh('finial_spear_blade', spearGeo, matBrass));
  spearFinial.position.set(0, L.poleTopY + 0.165 * S, 0);
  animGroup.add(spearFinial);
  spearGeo.dispose();

  // 5. Braided Gold Cord & Hanging Tassels
  const tasselGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.024 * S, 0.024 * S],
    [0.014 * S, 0.072 * S],
    [0.022 * S, 0.092 * S],
    [0.012 * S, 0.115 * S],
    [0, 0.122 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const cordPts = [
      [sx * 0.045 * S, L.crossbarY + 0.012 * S, 0.026 * S],
      [sx * L.crossHalfW * 0.48, L.crossbarY - 0.078 * S, 0.034 * S],
      [sx * (L.crossHalfW - 0.045 * S), L.crossbarY - 0.008 * S, 0.020 * S],
      [sx * (L.crossHalfW - 0.032 * S), L.crossbarY - 0.115 * S, 0.018 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.009 * S, 16, 6);
    const cord = makeMesh(`banner_cord_${sx > 0 ? 'l' : 'r'}`, cordGeo, matTrimCloth);
    animGroup.add(cord);
    cordGeo.dispose();

    const tassel = makeMesh(`banner_tassel_${sx > 0 ? 'l' : 'r'}`, tasselGeo, matTrimCloth);
    tassel.position.set(sx * (L.crossHalfW - 0.032 * S), L.crossbarY - 0.228 * S, 0.018 * S);
    animGroup.add(tassel);
  }
  tasselGeo.dispose();

  // 6. Brass Suspension Rings & Skinned Flowing Banner Tapestry
  const loopGeo = new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 14);
  for (let ri = 0; ri < 5; ri++) {
    const u = -0.5 + ri / 4;
    const rx = u * (L.clothW * 0.88);
    const loop = makeMesh(`banner_hang_ring_${ri + 1}`, loopGeo, matBrass);
    loop.rotation.y = Math.PI * 0.5;
    loop.position.set(rx, L.crossbarY - 0.010 * S, 0.010 * S);
    animGroup.add(loop);
  }
  loopGeo.dispose();

  const headerBarGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.clothW + 0.032 * S, 0.036 * S, 0.030 * S, 0.008 * S, 1, 2.6)
  );
  const headerBar = makeMesh('banner_cloth_header', headerBarGeo, matBrass);
  headerBar.position.set(0, L.clothTopY + 0.006 * S, L.clothZ);
  animGroup.add(headerBar);
  headerBarGeo.dispose();

  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0, L.clothTopY, L.clothZ], {
    role: 'cloth_anchor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 22], z: [-10, 10] }
  }));

  const botRatio = bannerStyle === 'pointed_pennant' ? 0.24 : bannerStyle === 'twin_streamers' ? 0.86 : 0.94;
  const clothGeo = makeSubdividedSheet(L.clothW, L.clothH, 0.014 * S, {
    segX: 10,
    segY: 16,
    topWidthRatio: 1.0,
    bottomWidthRatio: botRatio,
    curveZ: 0.052 * S,
    slopeZ: 0.028 * S,
    wrapCurvX: 0.22,
    pleatAmp: 0.015 * S,
    pleatCount: 3,
    centered: false
  });
  const flagRig = bindAutoSkinByAxis('banner_cloth_tapestry', clothGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot,
    ignoreGroundAlign: true,
    shadow: true
  });
  clothGeo.dispose();
  flagRig.mesh.receiveShadow = false;
  markNamedPart(flagRig.mesh);

  for (let bi = 1; bi < flagRig.bones.length; bi++) {
    registerJoint(flagRig.bones[bi], {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'y', 'z'],
      limitsDeg: { x: [-20, 24], y: [-14, 14], z: [-14, 14] }
    });
  }

  // Sculpted Gold Hem Weight / Swallowtail Frame attached to tip bone
  const tipBone = flagRig.tipBone;
  if (bannerStyle === 'swallowtail') {
    const tailPts = [
      [-L.clothW * 0.46, 0.03 * S],
      [L.clothW * 0.46, 0.03 * S],
      [L.clothW * 0.44, -0.22 * S],
      [L.clothW * 0.20, -0.26 * S],
      [0, -0.06 * S],
      [-L.clothW * 0.20, -0.26 * S],
      [-L.clothW * 0.44, -0.22 * S]
    ];
    const swallowGeo = bakeConvexEdgeHighlight(
      makeBeveledExtrude(tailPts, 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 })
    );
    const swallowTail = makeMesh('banner_swallowtail_trim', swallowGeo, matTrimCloth);
    swallowTail.position.set(0, flagRig.tipLocalPos[1] + 0.02 * S, 0.026 * S);
    tipBone.add(swallowTail);
    swallowGeo.dispose();
  } else if (bannerStyle === 'pointed_pennant') {
    const tipWeightGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.036 * S, 0.045 * S],
      [0.022 * S, 0.095 * S],
      [0.032 * S, 0.125 * S],
      [0, 0.145 * S]
    ], 12);
    const tipWeight = makeMesh('banner_pennant_weight', tipWeightGeo, matBrass);
    tipWeight.position.set(0, flagRig.tipLocalPos[1] - 0.115 * S, 0.025 * S);
    tipBone.add(tipWeight);
    tipWeightGeo.dispose();
  } else {
    const hemBarGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.clothW * 0.86, 0.032 * S, 0.024 * S, 0.007 * S, 1, 2.6)
    );
    const hemBar = makeMesh('banner_hem_trim_bar', hemBarGeo, matBrass);
    hemBar.position.set(0, flagRig.tipLocalPos[1] + 0.010 * S, 0.025 * S);
    tipBone.add(hemBar);
    hemBarGeo.dispose();

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const sPivot = mountPivotAtLocal(
        `streamer_${sideTag}_pivot`,
        animGroup,
        [sx * (L.clothW * 0.56 + 0.04 * S), L.crossbarY - 0.030 * S, L.clothZ * 0.7],
        {
          role: 'cloth_anchor',
          kind: 'rigid_pivot',
          order: 'XYZ',
          axes: ['x', 'z'],
          limitsDeg: { x: [-25, 25], z: [-18, 18] }
        }
      );
      const sPts = [
        [0, 0, 0],
        [sx * 0.025 * S, -L.clothH * 0.34, 0.032 * S],
        [sx * 0.055 * S, -L.clothH * 0.68, 0.068 * S],
        [sx * 0.035 * S, -L.clothH * 0.96, 0.042 * S]
      ];
      const sRig = makeSkinnedTube(`banner_streamer_${sideTag}`, sPts, [0.026 * S, 0.022 * S, 0.018 * S, 0.007 * S], matTrimCloth, {
        boneCount: 3,
        bonePrefix: `streamer_${sideTag}`,
        parent: sPivot,
        pinRoot: true,
        ignoreGroundAlign: true,
        profile: 'ribbon',
        aspect: 2.8,
        normalHint: [0, 0, 1]
      });
      sRig.mesh.receiveShadow = false;
      for (let bi = 1; bi < sRig.bones.length; bi++) {
        registerJoint(sRig.bones[bi], {
          role: 'cloth_chain',
          kind: 'skinned_bone',
          order: 'XYZ',
          axes: ['x', 'y', 'z'],
          limitsDeg: { x: [-24, 24], y: [-16, 16], z: [-16, 16] }
        });
      }
    }
  }

  // 7. Suspended Sculpted Heraldic Shield Crest (Front +Z Focal Centerpiece)
  const shieldY = L.clothTopY - L.clothH * 0.30;
  const shieldZ = L.clothZ + 0.054 * S;
  const shieldPts = [
    [-0.17 * S, 0.19 * S],
    [0.17 * S, 0.19 * S],
    [0.16 * S, -0.04 * S],
    [0.095 * S, -0.17 * S],
    [0, -0.24 * S],
    [-0.095 * S, -0.17 * S],
    [-0.16 * S, -0.04 * S]
  ];
  const shieldFrameGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(shieldPts, 0.030 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 })
  );
  const shieldMesh = markNamedPart(makeMesh('heraldic_crest_shield', shieldFrameGeo, matBrass));
  shieldMesh.position.set(0, shieldY, shieldZ);
  animGroup.add(shieldMesh);
  shieldFrameGeo.dispose();

  for (const sx of [-1, 1]) {
    const chainStrut = makeStrutBetween(
      `shield_chain_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.12 * S, L.crossbarY - 0.015 * S, 0.018 * S],
      [sx * 0.12 * S, shieldY + 0.165 * S, shieldZ],
      0.009 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    chainStrut.castShadow = true;

    const sRivet = makeMesh(`shield_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
    sRivet.position.set(sx * 0.125 * S, shieldY + 0.145 * S, shieldZ + 0.020 * S);
    animGroup.add(sRivet);
  }
  rivetGeo.dispose();

  mountSurfaceDecal('heraldic_shield_decal', shieldMesh, matCrestDecal, [0.25 * S, 0.31 * S], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 8. Optional Twin Heraldic Lantern Sconces (Structure Toggle)
  if (hasLanternSconces) {
    const capGeo = makeLatheProfile([
      [0, 0],
      [0.088 * S, 0],
      [0.072 * S, 0.036 * S],
      [0.038 * S, 0.068 * S],
      [0.016 * S, 0.095 * S],
      [0, 0.105 * S]
    ], 10);
    const panGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.076 * S, 0.028 * S],
      [0.084 * S, 0.044 * S],
      [0, 0.044 * S]
    ], 10);
    const glassGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.062 * S, 0.075 * S],
      [0.056 * S, 0.150 * S],
      [0, 0.150 * S]
    ], 12);
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const lx = sx * L.sconceX;
      const lyTop = L.crossbarY - L.sconceDropY;
      const lyBot = lyTop - 0.195 * S;

      makeStrutBetween(
        `lantern_chain_${side}`,
        [lx, L.crossbarY - 0.012 * S, 0],
        [lx, lyTop + 0.090 * S, 0],
        0.008 * S,
        matIron,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );

      const lCap = markNamedPart(makeMesh(`lantern_cap_${side}`, capGeo, matIron));
      lCap.position.set(lx, lyTop, 0);
      animGroup.add(lCap);

      const lPan = makeMesh(`lantern_pan_${side}`, panGeo, matIron);
      lPan.position.set(lx, lyBot, 0);
      animGroup.add(lPan);

      const lGlass = makeMesh(`lantern_glass_${side}`, glassGeo, matGlass, false);
      lGlass.position.set(lx, lyBot + 0.042 * S, 0);
      animGroup.add(lGlass);

      const lCore = makeMesh(`lantern_flame_${side}`, flameGeo, matCore, false);
      lCore.scale.set(0.82, 1.35, 0.82);
      lCore.position.set(lx, lyBot + 0.115 * S, 0);
      animGroup.add(lCore);

      for (let bi = 0; bi < 4; bi++) {
        const ba = bi * (Math.PI * 0.5) + Math.PI * 0.25;
        const bx = lx + Math.cos(ba) * 0.068 * S;
        const bz = Math.sin(ba) * 0.068 * S;
        makeStrutBetween(
          `lantern_bar_${side}_${bi + 1}`,
          [bx, lyBot + 0.036 * S, bz],
          [bx, lyTop + 0.008 * S, bz],
          0.006 * S,
          matBrass,
          { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
    capGeo.dispose();
    panGeo.dispose();
    glassGeo.dispose();
    flameGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('finial_top', animGroup, [0, L.totalH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('plinth_front', animGroup, [0, L.plinthBaseH, L.plinthBaseW * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('sconce_l', animGroup, [L.sconceX, L.crossbarY - 0.025 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('sconce_r', animGroup, [-L.sconceX, L.crossbarY - 0.025 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthH * 0.5, 0],
    halfExtents: [L.plinthBaseW * 0.52, L.plinthH * 0.52, L.plinthBaseW * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_banner_shaft',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.plinthH + (L.totalH - L.plinthH) * 0.5, 0],
    radius: 0.12 * S,
    height: Math.max(0.4 * S, L.totalH - L.plinthH),
    axis: 'y',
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