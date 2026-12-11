// Asset: siege_war_banner | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Standing medieval siege war banner with stepped octagonal stone plinth, iron claws,
// skinned cloth standard, heraldic yoke shields, spearhead finial, and optional war braziers.

export const meta = {
  id: 'siege_war_banner',
  name: 'Siege War Banner',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_signifier', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'siege', 'banner', 'medieval', 'war', 'standard', 'prop', 'fortress'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Spearhead finial tip for status aura or elemental flame VFX',
    slot_1: 'Front stone plinth step for small battlefield offerings or lanterns',
    slot_2: 'Front crossbar yoke anchor for mounting faction shields or emblems'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_legion',
      options: ['crimson_legion', 'iron_vanguard', 'royal_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.1,
      min: 2.4,
      max: 4.0,
      step: 0.1
    },
    bannerStyle: {
      type: 'select',
      group: 'structure',
      default: 'swallowtail',
      options: ['swallowtail', 'standard', 'tattered_twin']
    },
    hasWarBraziers: {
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
      label: 'Crimson Siege Standard',
      values: { colorway: 'crimson_legion', accentColor: '', bannerHeight: 3.1, bannerStyle: 'swallowtail', hasWarBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Outpost Iron Pennant',
      values: { colorway: 'iron_vanguard', accentColor: '', bannerHeight: 2.4, bannerStyle: 'standard', hasWarBraziers: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Sovereign War Banner',
      values: { colorway: 'royal_gold', accentColor: '', bannerHeight: 4.0, bannerStyle: 'tattered_twin', hasWarBraziers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Siege Beacon',
      values: { colorway: 'iron_vanguard', accentColor: '#FF6B2B', bannerHeight: 3.3, bannerStyle: 'swallowtail', hasWarBraziers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin-Pennant Garrison Flag',
      values: { colorway: 'royal_gold', accentColor: '#00E5FF', bannerHeight: 3.5, bannerStyle: 'tattered_twin', hasWarBraziers: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'siege_iron_brazier',
    'fortress_barricade_spikes',
    'wooden_dungeon_crate',
    'medieval_weapon_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    makeBonePivot, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSubdividedSheet,
    makeDiamondBlade, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    wrapRibbonOnSurface, bindAutoSkinByAxis, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_legion', 'iron_vanguard', 'royal_gold'], 'crimson_legion');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 2.4, 4.0, 3.1);
  const bannerStyle = pick(options.bannerStyle, ['swallowtail', 'standard', 'tattered_twin'], 'swallowtail');
  const hasWarBraziers = options.hasWarBraziers !== undefined ? Boolean(options.hasWarBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bannerHeight, bannerStyle, hasWarBraziers, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    crimson_legion: {
      cloth: '#B82E3A',
      clothTrim: '#D8A848',
      wood: '#7A4F2B',
      stone: '#6E7580',
      iron: '#3A414A',
      brass: '#D4A24C',
      leather: '#52341E',
      ember: '#FF9E2C'
    },
    iron_vanguard: {
      cloth: '#2F486E',
      clothTrim: '#C2CCD8',
      wood: '#5E422C',
      stone: '#5E6570',
      iron: '#323842',
      brass: '#AEB9C6',
      leather: '#3E2A1C',
      ember: '#FF7B29'
    },
    royal_gold: {
      cloth: '#2D6248',
      clothTrim: '#E6B84C',
      wood: '#8A5B32',
      stone: '#7C828C',
      iron: '#424752',
      brass: '#E2B24E',
      leather: '#5B3921',
      ember: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_legion;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalH = bannerHeight * S;
  const plinthH1 = 0.16 * S;
  const plinthH2 = 0.14 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const rPlinth1 = 0.44 * S;
  const rPlinth2 = 0.31 * S;
  const collarH = 0.22 * S;
  const rPoleBot = 0.068 * S;
  const rPoleTop = 0.048 * S;
  const poleTopY = totalH - 0.36 * S;
  const crossbarY = poleTopY - 0.18 * S;
  const crossHalfW = (bannerStyle === 'tattered_twin' ? 0.78 : 0.62) * S;
  const rCrossbar = 0.036 * S;
  const bannerW = (bannerStyle === 'standard' ? 0.92 : 0.84) * S;
  const bannerH = clamp(totalH * 0.52, 1.15 * S, 2.05 * S, 1.55 * S);
  const bannerTopY = crossbarY - rCrossbar * 1.45;
  const bannerZ = rPoleBot + 0.045 * S;
  const yokeW = 0.24 * S;
  const yokeH = 0.22 * S;
  const yokeD = 0.18 * S;
  const finialTopY = totalH;
  const brazierX = crossHalfW - 0.06 * S;
  const brazierChainLen = 0.34 * S;
  const brazierY = crossbarY - brazierChainLen - 0.12 * S;
  const rBrazier = 0.115 * S;

  const L = strictLayout({
    S, totalH, plinthH1, plinthH2, plinthTopY, rPlinth1, rPlinth2, collarH,
    rPoleBot, rPoleTop, poleTopY, crossbarY, crossHalfW, rCrossbar,
    bannerW, bannerH, bannerTopY, bannerZ, yokeW, yokeH, yokeD,
    finialTopY, brazierX, brazierChainLen, brazierY, rBrazier
  });

  const matStone = makeMat('mat_banner_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_banner_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_banner_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.70,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.82,
    metalness: 0.02,
    side: THREE.DoubleSide,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matClothTrim = makeMat('mat_banner_cloth_trim', 'cloth_accent', {
    color: pal.clothTrim,
    roughness: 0.72,
    metalness: 0.08,
    side: THREE.DoubleSide,
    microTexture: true,
    microKind: 'cloth'
  });
  const matIron = makeMat('mat_banner_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matEmber = makeMat('mat_banner_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matHeraldryDecal = makeCanvasDecal('mat_siege_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.cloth,
      primaryColor: pal.brass,
      accentColor: pal.iron
    });
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = Math.max(6, Math.round(w * 0.032));
    ctx2d.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
    ctx2d.fillStyle = pal.clothTrim;
    ctx2d.font = `bold ${Math.round(h * 0.14)}px serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LEGIO', w * 0.5, h * 0.82, w * 0.68);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_legion;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_banner_cloth_trim) matByName.mat_banner_cloth_trim.color.set(p.clothTrim);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_stone) matByName.mat_banner_stone.color.set(p.stone);
    if (matByName.mat_banner_iron) matByName.mat_banner_iron.color.set(p.iron);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.brass);
    if (matByName.mat_banner_leather) matByName.mat_banner_leather.color.set(p.leather);
    if (matByName.mat_banner_ember) {
      matByName.mat_banner_ember.color.set(eHex);
      setDayEmissive(matByName.mat_banner_ember, eHex, 0.24);
      setNightEmissive(matByName.mat_banner_ember, eHex, 1.55);
    }
  });

  // 1. Stepped octagonal stone plinth & forged-iron base claws
  const plinth1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth1, 0],
    [L.rPlinth1 * 0.96, L.plinthH1 * 0.78],
    [L.rPlinth1 * 0.88, L.plinthH1],
    [0, L.plinthH1]
  ], 8)));
  const plinth1 = markNamedPart(makeMesh('plinth_tier_lower', plinth1Geo, matStone));
  animGroup.add(plinth1);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH1 - 0.015 * S],
    [L.rPlinth2, L.plinthH1 - 0.015 * S],
    [L.rPlinth2 * 0.92, L.plinthTopY - 0.025 * S],
    [L.rPlinth2 * 0.82, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8)));
  const plinth2 = markNamedPart(makeMesh('plinth_tier_upper', plinth2Geo, matStone));
  animGroup.add(plinth2);
  plinth2Geo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthTopY - 0.02 * S],
    [L.rPoleBot * 2.15, L.plinthTopY - 0.02 * S],
    [L.rPoleBot * 1.92, L.plinthTopY + L.collarH * 0.35],
    [L.rPoleBot * 1.45, L.plinthTopY + L.collarH * 0.78],
    [L.rPoleBot * 1.32, L.plinthTopY + L.collarH],
    [0, L.plinthTopY + L.collarH]
  ], lodSeg(12, 8)));
  const collarMesh = markNamedPart(makeMesh('mast_base_collar', collarGeo, matIron));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.048 * S, 0.115 * S, 0.012 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const pFoot = [ca * L.rPlinth1 * 0.74, L.plinthH1 * 0.86, sa * L.rPlinth1 * 0.74];
    const pTop = [ca * L.rPoleBot * 1.15, L.plinthTopY + L.collarH * 0.82, sa * L.rPoleBot * 1.15];
    const claw = makeStrutBetween(`base_iron_claw_${i + 1}`, pFoot, pTop, [0.028 * S, 0.020 * S], matIron, {
      embed: 0.022 * S,
      radialSeg: 6,
      parent: animGroup
    });
    claw.castShadow = true;

    const pad = makeMesh(`base_claw_pad_${i + 1}`, footPadGeo, matIron);
    pad.position.set(ca * L.rPlinth1 * 0.76, L.plinthH1 + 0.012 * S, sa * L.rPlinth1 * 0.76);
    pad.rotation.y = -ang + Math.PI / 2;
    animGroup.add(pad);

    const bolt = makeMesh(`base_claw_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(ca * L.rPlinth1 * 0.76, L.plinthH1 + 0.036 * S, sa * L.rPlinth1 * 0.76);
    animGroup.add(bolt);
  }
  footPadGeo.dispose();

  // Rear plinth iron cleat & coiled rope for back-3/4 silhouette interest
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.045 * S, 0.008 * S, 1, 2.4));
  const rearCleat = makeMesh('plinth_rear_cleat', cleatGeo, matIron);
  rearCleat.position.set(0, L.plinthH1 + L.plinthH2 * 0.52, -L.rPlinth2 * 0.86);
  animGroup.add(rearCleat);
  cleatGeo.dispose();

  const ropeCoilGeo = new THREE.TorusGeometry(0.062 * S, 0.018 * S, 8, 14);
  const rearRope = makeMesh('plinth_rear_rope_coil', ropeCoilGeo, matLeather);
  rearRope.position.set(0.14 * S, L.plinthH1 + 0.024 * S, -L.rPlinth1 * 0.56);
  rearRope.rotation.set(Math.PI / 2 + (rand() - 0.5) * 0.08, 0, (rand() - 0.5) * 0.12);
  animGroup.add(rearRope);
  ropeCoilGeo.dispose();

  // 2. Reinforced war-timber mast, iron bands, and leather grip wrap
  const mastGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.02 * S],
    [L.rPoleBot, L.plinthTopY - 0.02 * S],
    [L.rPoleBot * 0.92, L.totalH * 0.48],
    [L.rPoleTop * 1.06, L.crossbarY],
    [L.rPoleTop, L.poleTopY],
    [0, L.poleTopY]
  ], lodSeg(12, 8));
  const mastMesh = markNamedPart(makeMesh('war_banner_mast', mastGeo, matWood));
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const gripY0 = L.plinthTopY + L.collarH + 0.12 * S;
  const gripY1 = gripY0 + 0.34 * S;
  const gripGeo = wrapRibbonOnSurface(
    (y) => {
      const t = (y - L.plinthTopY) / Math.max(0.01, L.poleTopY - L.plinthTopY);
      return L.rPoleBot * (1 - t) + L.rPoleTop * t + 0.005 * S;
    },
    gripY0,
    gripY1,
    { turns: 6.5, samples: 48, thickness: 0.009 * S, width: 0.036 * S, embed: 0.002 * S, profile: 'strap' }
  );
  const gripMesh = markNamedPart(makeMesh('mast_leather_wrap', gripGeo, matLeather));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const bandFracs = [0.34, 0.56, 0.76];
  const rRivet = 0.012 * S;
  const bandRivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (let bi = 0; bi < bandFracs.length; bi++) {
    const by = L.plinthTopY + (L.crossbarY - L.plinthTopY) * bandFracs[bi];
    const t = (by - L.plinthTopY) / Math.max(0.01, L.poleTopY - L.plinthTopY);
    const rMastHere = L.rPoleBot * (1 - t) + L.rPoleTop * t;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.032 * S],
      [rMastHere + 0.014 * S, -0.032 * S],
      [rMastHere + 0.018 * S, 0],
      [rMastHere + 0.014 * S, 0.032 * S],
      [0, 0.032 * S]
    ], lodSeg(12, 8)));
    const band = makeMesh(`mast_iron_band_${bi + 1}`, bandGeo, matIron);
    band.position.set(0, by, 0);
    animGroup.add(band);
    bandGeo.dispose();

    for (let ri = 0; ri < 4; ri++) {
      const rAng = (ri * Math.PI) / 2;
      const rv = makeMesh(`mast_band_${bi + 1}_rivet_${ri + 1}`, bandRivetGeo, matBrass);
      rv.position.set(
        Math.cos(rAng) * (rMastHere + 0.019 * S),
        by,
        Math.sin(rAng) * (rMastHere + 0.019 * S)
      );
      animGroup.add(rv);
    }
  }
  bandRivetGeo.dispose();
  boltGeo.dispose();

  // 3. Crossbar, yoke housing, diagonal braces, and front/back heraldic shields
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW, L.yokeH, L.yokeD, 0.018 * S, 2, 2.5));
  const yokeMesh = markNamedPart(makeMesh('crossbar_yoke', yokeGeo, matIron));
  yokeMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const crossGeo = makeLatheProfile([
    [0, -L.crossHalfW],
    [L.rCrossbar * 0.88, -L.crossHalfW],
    [L.rCrossbar, -L.crossHalfW * 0.72],
    [L.rCrossbar * 1.06, 0],
    [L.rCrossbar, L.crossHalfW * 0.72],
    [L.rCrossbar * 0.88, L.crossHalfW],
    [0, L.crossHalfW]
  ], lodSeg(12, 8));
  const crossbarMesh = markNamedPart(makeMesh('war_banner_crossbar', crossGeo, matWood));
  crossbarMesh.rotation.z = -Math.PI / 2;
  crossbarMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbarMesh);
  crossGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCrossbar * 1.32, 0],
    [L.rCrossbar * 1.48, 0.032 * S],
    [L.rCrossbar * 0.92, 0.072 * S],
    [L.rCrossbar * 1.15, 0.11 * S],
    [0, 0.195 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`crossbar_finial_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
    cap.position.set(sx * (L.crossHalfW - 0.015 * S), L.crossbarY, 0);
    cap.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    animGroup.add(cap);

    makeStrutBetween(
      `crossbar_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.rPoleTop * 0.85, L.crossbarY - 0.28 * S, 0],
      [sx * L.crossHalfW * 0.44, L.crossbarY - 0.01 * S, 0],
      [0.018 * S, 0.016 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
    );
  }
  endCapGeo.dispose();

  const shieldPts = [
    [-0.125 * S, 0.115 * S],
    [0.125 * S, 0.115 * S],
    [0.112 * S, -0.035 * S],
    [0, -0.155 * S],
    [-0.112 * S, -0.035 * S]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.036 * S, 0.008 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 2
  }));
  const frontShield = markNamedPart(makeMesh('yoke_heraldic_shield_front', shieldGeo, matBrass));
  frontShield.position.set(0, L.crossbarY, L.yokeD * 0.5 + 0.014 * S);
  animGroup.add(frontShield);

  const rearShield = makeMesh('yoke_heraldic_shield_rear', shieldGeo, matIron);
  rearShield.position.set(0, L.crossbarY, -(L.yokeD * 0.5 + 0.014 * S));
  animGroup.add(rearShield);
  shieldGeo.dispose();

  mountSurfaceDecal('yoke_front_crest_decal', frontShield, matHeraldryDecal, [0.165 * S, 0.175 * S], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('yoke_rear_crest_decal', rearShield, matHeraldryDecal, [0.155 * S, 0.165 * S], {
    face: '-z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Hero spearhead crown finial with crescent wings & glowing war-gem
  const finialCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.poleTopY - 0.03 * S],
    [L.rPoleTop * 1.48, L.poleTopY - 0.03 * S],
    [L.rPoleTop * 1.65, L.poleTopY + 0.035 * S],
    [L.rPoleTop * 1.05, L.poleTopY + 0.085 * S],
    [0, L.poleTopY + 0.085 * S]
  ], 10));
  const finialCollar = markNamedPart(makeMesh('finial_base_collar', finialCollarGeo, matBrass));
  animGroup.add(finialCollar);
  finialCollarGeo.dispose();

  const spearLen = Math.max(0.24 * S, L.finialTopY - (L.poleTopY + 0.065 * S));
  const spearGeo = bakeConvexEdgeHighlight(makeDiamondBlade(spearLen, 0.056 * S, 0.095 * S, 0.028 * S, 0.34));
  const spearMesh = markNamedPart(makeMesh('finial_spearhead', spearGeo, matBrass));
  spearMesh.position.set(0, L.poleTopY + 0.065 * S, 0);
  animGroup.add(spearMesh);
  spearGeo.dispose();

  const wingBladePts = [
    [0.02 * S, 0.02 * S],
    [0.145 * S, 0.075 * S],
    [0.185 * S, 0.155 * S],
    [0.115 * S, 0.125 * S],
    [0.03 * S, 0.085 * S]
  ];
  const wingBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingBladePts, 0.020 * S, 0.005 * S, {
    axis: 'z',
    cornerRadius: 0.006 * S,
    bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const wing = makeMesh(`finial_crescent_${sx > 0 ? 'l' : 'r'}`, wingBladeGeo, matIron);
    wing.position.set(0, L.poleTopY + 0.05 * S, 0);
    if (sx < 0) wing.rotation.y = Math.PI;
    animGroup.add(wing);
  }
  wingBladeGeo.dispose();

  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
  const finialGem = markNamedPart(makeMesh('finial_war_gem', finialGemGeo, matEmber, false));
  finialGem.position.set(0, L.poleTopY + 0.13 * S, 0.022 * S);
  animGroup.add(finialGem);
  const finialGemRear = makeMesh('finial_war_gem_rear', finialGemGeo, matEmber, false);
  finialGemRear.position.set(0, L.poleTopY + 0.13 * S, -0.022 * S);
  animGroup.add(finialGemRear);
  finialGemGeo.dispose();

  // 5. Skinned war banner cloth & suspension rings
  const ringGeo = new THREE.TorusGeometry(L.rCrossbar * 1.42, 0.011 * S, 8, 14);
  const ringCount = 5;
  for (let i = 0; i < ringCount; i++) {
    const u = i / (ringCount - 1) - 0.5;
    const rx = u * L.bannerW * 0.88;
    const ring = makeMesh(`banner_hang_ring_${i + 1}`, ringGeo, matIron);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(rx, L.crossbarY - 0.008 * S, 0.018 * S);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  const headerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bannerW * 1.03, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.4));
  const headerBar = makeMesh('banner_header_trim', headerBarGeo, matBrass);
  headerBar.position.set(0, L.bannerTopY + 0.012 * S, L.bannerZ);
  animGroup.add(headerBar);
  headerBarGeo.dispose();

  const flagPivot = markNamedPart(makeBonePivot('flag_pivot', animGroup, [0, L.bannerTopY, L.bannerZ], {
    role: 'cloth_chain',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-24, 34], y: [-20, 20], z: [-14, 14] }
  }));

  const botWidthRatio = bannerStyle === 'swallowtail' ? 0.76 : bannerStyle === 'standard' ? 0.94 : 0.82;
  const mainClothGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.016 * S, {
    segX: 8,
    segY: 12,
    topWidthRatio: 1.0,
    bottomWidthRatio: botWidthRatio,
    curveZ: 0.085 * S,
    slopeZ: 0.045 * S,
    wrapCurvX: 0.42,
    pleatAmp: 0.022 * S,
    pleatCount: 3,
    centered: false
  });
  const flagRig = bindAutoSkinByAxis('flag_main_cloth', mainClothGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot,
    shadow: true
  });
  flagRig.mesh.receiveShadow = false;
  mainClothGeo.dispose();

  // Gold center vertical stripe & lower hem tassels bound to flag bones
  const stripeGeo = makeSubdividedSheet(L.bannerW * 0.16, L.bannerH * 0.88, 0.024 * S, {
    segX: 2,
    segY: 10,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.88,
    curveZ: 0.085 * S,
    slopeZ: 0.045 * S,
    pleatAmp: 0.020 * S,
    pleatCount: 1,
    centered: false
  });
  const stripeRig = bindAutoSkinByAxis('flag_center_stripe', stripeGeo, matClothTrim, {
    boneCount: 4,
    bonePrefix: 'flag_stripe',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot,
    shadow: false
  });
  stripeRig.mesh.receiveShadow = false;
  stripeGeo.dispose();

  const tasselGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.14 * S],
    [0.026 * S, -0.11 * S],
    [0.016 * S, -0.03 * S],
    [0.022 * S, 0],
    [0, 0]
  ], 8));
  const hemOffsets = bannerStyle === 'swallowtail'
    ? [-L.bannerW * 0.34, L.bannerW * 0.34]
    : [-L.bannerW * 0.40, 0, L.bannerW * 0.40];
  for (let ti = 0; ti < hemOffsets.length; ti++) {
    const tassel = makeMesh(`flag_hem_tassel_${ti + 1}`, tasselGeo, matBrass);
    tassel.position.set(hemOffsets[ti], flagRig.tipLocalPos[1] + 0.02 * S, flagRig.tipLocalPos[2]);
    flagRig.tipBone.add(tassel);
  }
  tasselGeo.dispose();

  // Optional twin flanking side pennants for 'tattered_twin' structure variant
  if (bannerStyle === 'tattered_twin') {
    const sidePennantW = 0.16 * S;
    const sidePennantH = L.bannerH * 0.68;
    const sideGeo = makeSubdividedSheet(sidePennantW, sidePennantH, 0.012 * S, {
      segX: 4,
      segY: 8,
      topWidthRatio: 1.0,
      bottomWidthRatio: 0.38,
      curveZ: 0.06 * S,
      slopeZ: 0.03 * S,
      pleatAmp: 0.014 * S,
      pleatCount: 2,
      centered: false
    });
    for (const sx of [-1, 1]) {
      const pSide = makeBonePivot(`flag_side_${sx > 0 ? 'l' : 'r'}_pivot`, animGroup, [
        sx * (L.bannerW * 0.5 + 0.14 * S),
        L.bannerTopY + 0.01 * S,
        L.bannerZ * 0.72
      ], {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-26, 36], y: [-22, 22], z: [-16, 16] }
      });
      const sideRig = bindAutoSkinByAxis(`flag_side_pennant_${sx > 0 ? 'l' : 'r'}`, sideGeo, matClothTrim, {
        boneCount: 3,
        bonePrefix: `flag_side_${sx > 0 ? 'l' : 'r'}`,
        axis: 'y',
        invert: true,
        pinRoot: true,
        parent: pSide,
        shadow: true
      });
      sideRig.mesh.receiveShadow = false;
    }
    sideGeo.dispose();
  }

  // 6. Optional twin forged-iron hanging war braziers with chains & ember cores
  if (hasWarBraziers) {
    const bowlGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.095 * S],
      [L.rBrazier * 0.34, -0.062 * S],
      [L.rBrazier * 0.76, -0.015 * S],
      [L.rBrazier, 0.085 * S],
      [L.rBrazier * 1.12, 0.115 * S],
      [L.rBrazier * 0.88, 0.115 * S],
      [L.rBrazier * 0.64, 0.025 * S],
      [0, 0.015 * S]
    ], 8)));
    const emberGeo = makeSmoothBlob(L.rBrazier * 0.62, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0, seed: 19
    });
    const hookRingGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 6, 12);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const bx = sx * L.brazierX;
      const topHook = makeMesh(`brazier_hook_${sideTag}`, hookRingGeo, matIron);
      topHook.position.set(bx, L.crossbarY - L.rCrossbar * 1.05, 0);
      animGroup.add(topHook);

      const bowl = markNamedPart(makeMesh(`war_brazier_${sideTag}`, bowlGeo, matIron));
      bowl.position.set(bx, L.brazierY, 0);
      animGroup.add(bowl);

      const ember = makeMesh(`war_brazier_ember_${sideTag}`, emberGeo, matEmber, false);
      ember.position.set(bx, L.brazierY + 0.068 * S, 0);
      animGroup.add(ember);

      for (let ci = 0; ci < 3; ci++) {
        const cAng = (ci * Math.PI * 2) / 3 + (sx > 0 ? 0.3 : -0.3);
        makeStrutBetween(
          `brazier_chain_${sideTag}_${ci + 1}`,
          [bx, L.crossbarY - L.rCrossbar * 1.15, 0],
          [
            bx + Math.cos(cAng) * L.rBrazier * 0.94,
            L.brazierY + 0.105 * S,
            Math.sin(cAng) * L.rBrazier * 0.94
          ],
          [0.009 * S, 0.009 * S],
          matIron,
          { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
    bowlGeo.dispose();
    emberGeo.dispose();
    hookRingGeo.dispose();
  }

  // 7. Standard sockets & analytical colliders
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY, L.rPlinth2 * 0.62], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, L.crossbarY, L.yokeD * 0.5 + 0.055 * S], [0, 0, 0], {
    accepts: ['shield', 'prop_small']
  });

  addCollider({
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY * 0.5, 0],
    halfExtents: [L.rPlinth1, L.plinthTopY * 0.5, L.rPlinth1],
    layer: 'prop'
  });
  addCollider({
    name: 'col_banner_mast_crossbar',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY + (L.finialTopY - L.plinthTopY) * 0.5, L.bannerZ * 0.45],
    halfExtents: [L.crossHalfW + (hasWarBraziers ? L.rBrazier * 0.5 : 0), (L.finialTopY - L.plinthTopY) * 0.5, Math.max(L.yokeD, L.bannerZ + 0.12 * S)],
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