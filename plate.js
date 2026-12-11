// Asset: plate | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan glazed ceramic dinner plate with unglazed stoneware foot, rim relief, and optional linen napkin + cutlery.
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'plate',
  name: 'Artisan Ceramic Plate',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'stackable_tableware', 'customizable_colorway'],
  sceneTags: ['plate', 'ceramic', 'tableware', 'dining', 'kitchen', 'food', 'culinary', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab point for carrying or picking up the plate',
    top_stack: 'Center of the recessed plate well for placing meals or stacking another plate'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'porcelain_cobalt',
      options: ['porcelain_cobalt', 'terracotta_hearth', 'celadon_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasCutleryAndNapkin: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRimOrnaments: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Cobalt Dinner Plate',
      values: {
        colorway: 'porcelain_cobalt',
        accentColor: '',
        plateDiameter: 0.34,
        hasCutleryAndNapkin: true,
        hasRimOrnaments: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Side Saucer',
      values: {
        colorway: 'terracotta_hearth',
        accentColor: '',
        plateDiameter: 0.26,
        hasCutleryAndNapkin: false,
        hasRimOrnaments: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Banquet Charger',
      values: {
        colorway: 'celadon_jade',
        accentColor: '',
        plateDiameter: 0.44,
        hasCutleryAndNapkin: true,
        hasRimOrnaments: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Moonlit Glaze Platter',
      values: {
        colorway: 'porcelain_cobalt',
        accentColor: '#00E5FF',
        plateDiameter: 0.36,
        hasCutleryAndNapkin: true,
        hasRimOrnaments: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Artisan Hearth Platter',
      values: {
        colorway: 'terracotta_hearth',
        accentColor: '#FF9E2C',
        plateDiameter: 0.40,
        hasCutleryAndNapkin: false,
        hasRimOrnaments: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'ceramic_soup_bowl',
    'glazed_teacup_saucer',
    'wooden_serving_tray',
    'hearth_roast_meal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['porcelain_cobalt', 'terracotta_hearth', 'celadon_jade'], 'porcelain_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateDiameter = clamp(options.plateDiameter, 0.26, 0.44, 0.34);
  const hasCutleryAndNapkin = options.hasCutleryAndNapkin !== undefined ? Boolean(options.hasCutleryAndNapkin) : true;
  const hasRimOrnaments = options.hasRimOrnaments !== undefined ? Boolean(options.hasRimOrnaments) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    plateDiameter,
    hasCutleryAndNapkin,
    hasRimOrnaments,
    nightMode,
    scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    porcelain_cobalt: {
      body: '#F7F3EA',
      trim: '#2F5FA8',
      foot: '#D6C7B2',
      metal: '#D4A24C',
      napkin: '#3B6496',
      glow: '#00E5FF',
      motifBg: '#F7F3EA',
      motifInk: '#244C8C'
    },
    terracotta_hearth: {
      body: '#EFE2CE',
      trim: '#B85A3A',
      foot: '#A87654',
      metal: '#C89246',
      napkin: '#8C4332',
      glow: '#FF9E2C',
      motifBg: '#EFE2CE',
      motifInk: '#9E4528'
    },
    celadon_jade: {
      body: '#DCECE2',
      trim: '#3D7E66',
      foot: '#B8AE9E',
      metal: '#D9B25A',
      napkin: '#4F7A65',
      glow: '#52F2B8',
      motifBg: '#DCECE2',
      motifInk: '#2D6652'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.porcelain_cobalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rOuter = plateDiameter * 0.5 * S;
  const rWell = rOuter * 0.62;
  const rCavetto = rOuter * 0.72;
  const rMidRim = rOuter * 0.86;
  const rFootIn = rOuter * 0.48;
  const rFootOut = rOuter * 0.57;
  const footH = 0.008 * S;
  const underY = footH * 0.65;
  const wellTopY = 0.017 * S;
  const rimInnerY = 0.025 * S;
  const rimOuterY = 0.036 * S;
  const napkinW = 0.088 * S;
  const napkinD = Math.min(rOuter * 1.42, 0.22 * S);
  const napkinH = 0.014 * S;
  const napkinX = rOuter + napkinW * 0.5 + 0.016 * S;

  const L = strictLayout({
    S,
    rOuter,
    rWell,
    rCavetto,
    rMidRim,
    rFootIn,
    rFootOut,
    footH,
    underY,
    wellTopY,
    rimInnerY,
    rimOuterY,
    napkinW,
    napkinD,
    napkinH,
    napkinX,
    hasCutleryAndNapkin,
    hasRimOrnaments
  });

  const matBody = makeMat('mat_plate_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.16,
    metalness: 0.04,
    clearcoat: 0.55,
    clearcoatRoughness: 0.12,
    aoMode: 'warm',
    aoAxis: 'y'
  });
  const matTrim = makeMat('mat_plate_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.34,
    metalness: 0.08,
    aoMode: 'warm'
  });
  const matFoot = makeMat('mat_plate_foot', 'stone_mineral', {
    color: pal.foot,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'none'
  });
  const matMetal = makeMat('mat_plate_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matNapkin = makeMat('mat_plate_napkin', 'cloth_accent', {
    color: pal.napkin,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_plate_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.25 : 0.06,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.porcelain_cobalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plate_body) matByName.mat_plate_body.color.set(p.body);
    if (matByName.mat_plate_trim) matByName.mat_plate_trim.color.set(p.trim);
    if (matByName.mat_plate_foot) matByName.mat_plate_foot.color.set(p.foot);
    if (matByName.mat_plate_metal) matByName.mat_plate_metal.color.set(p.metal);
    if (matByName.mat_plate_napkin) matByName.mat_plate_napkin.color.set(p.napkin);
    if (matByName.mat_plate_glow) {
      matByName.mat_plate_glow.color.set(gHex);
      setDayEmissive(matByName.mat_plate_glow, gHex, 0.06);
      setNightEmissive(matByName.mat_plate_glow, gHex, 1.25);
    }
  });

  const segMain = lodSeg(32, 18);
  const segRing = lodSeg(28, 16);

  const bodyProfile = [
    [0, L.underY],
    [L.rFootIn, L.underY],
    [L.rFootOut, L.footH * 0.92],
    [L.rCavetto * 0.96, L.footH * 1.35],
    [L.rOuter * 0.94, L.rimOuterY - 0.011 * S],
    [L.rOuter, L.rimOuterY - 0.004 * S],
    [L.rOuter * 0.992, L.rimOuterY],
    [L.rMidRim, (L.rimInnerY + L.rimOuterY) * 0.52],
    [L.rCavetto, L.rimInnerY],
    [L.rWell, L.wellTopY],
    [0, L.wellTopY]
  ];
  const plateBodyGeo = makeLatheProfile(bodyProfile, segMain, null, 38);
  const plateBodyMesh = markNamedPart(makeMesh('plate_ceramic_body', plateBodyGeo, matBody));
  animGroup.add(plateBodyMesh);
  plateBodyGeo.dispose();

  const footGeo = makeLatheProfile([
    [L.rFootIn, 0],
    [L.rFootOut, 0],
    [L.rFootOut * 1.015, L.footH * 0.65],
    [L.rFootOut * 0.98, L.footH * 1.25],
    [L.rFootIn * 1.02, L.footH * 1.25],
    [L.rFootIn * 0.985, L.footH * 0.65],
    [L.rFootIn, 0]
  ], segRing, null, 35);
  animGroup.add(markNamedPart(makeMesh('plate_unglazed_foot_ring', footGeo, matFoot)));
  footGeo.dispose();

  const wellRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rWell - 0.005 * S, L.wellTopY - 0.0015 * S],
    [L.rWell + 0.006 * S, L.wellTopY - 0.0015 * S],
    [L.rWell + 0.005 * S, L.wellTopY + 0.0022 * S],
    [L.rWell - 0.004 * S, L.wellTopY + 0.0022 * S],
    [L.rWell - 0.005 * S, L.wellTopY - 0.0015 * S]
  ], segRing, null, 30));
  animGroup.add(markNamedPart(makeMesh('plate_inner_well_ring', wellRingGeo, matTrim)));
  wellRingGeo.dispose();

  const lipBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rOuter * 0.968, L.rimOuterY - 0.002 * S],
    [L.rOuter + 0.0028 * S, L.rimOuterY - 0.003 * S],
    [L.rOuter + 0.0028 * S, L.rimOuterY + 0.0024 * S],
    [L.rOuter * 0.972, L.rimOuterY + 0.0022 * S],
    [L.rOuter * 0.968, L.rimOuterY - 0.002 * S]
  ], segMain, null, 30));
  animGroup.add(markNamedPart(makeMesh('plate_outer_lip_band', lipBandGeo, matMetal)));
  lipBandGeo.dispose();

  const glowInlayGeo = makeLatheProfile([
    [L.rCavetto - 0.003 * S, L.rimInnerY - 0.0005 * S],
    [L.rCavetto + 0.004 * S, L.rimInnerY + 0.0006 * S],
    [L.rCavetto + 0.003 * S, L.rimInnerY + 0.0026 * S],
    [L.rCavetto - 0.0025 * S, L.rimInnerY + 0.0018 * S],
    [L.rCavetto - 0.003 * S, L.rimInnerY - 0.0005 * S]
  ], segRing, null, 25);
  animGroup.add(markNamedPart(makeMesh('plate_glow_inlay', glowInlayGeo, matGlow, false)));
  glowInlayGeo.dispose();

  const underSealGeo = makeLatheProfile([
    [0, L.underY - 0.0022 * S],
    [L.rFootIn * 0.34, L.underY - 0.0022 * S],
    [L.rFootIn * 0.38, L.underY + 0.0012 * S],
    [0, L.underY + 0.0012 * S]
  ], 14, null, 30);
  animGroup.add(makeMesh('plate_underside_seal', underSealGeo, matFoot));
  underSealGeo.dispose();

  const evalRimTopY = (rVal) => {
    const t = Math.max(0, Math.min(1, (rVal - L.rCavetto) / Math.max(0.001, L.rOuter - L.rCavetto)));
    return L.rimInnerY + (L.rimOuterY - L.rimInnerY) * t;
  };
  const rimSlopeRad = Math.atan2(L.rimOuterY - L.rimInnerY, L.rOuter - L.rCavetto);

  const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.006 * S, (L.rOuter - L.rCavetto) * 0.62, 0.0028 * S, 1, 2.3));
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    const rFlute = (L.rCavetto + L.rOuter) * 0.50;
    const yFlute = L.footH * 1.35 + (L.rimOuterY - 0.011 * S - L.footH * 1.35) * 0.50;
    const flute = makeMesh(`plate_rim_flute_${i + 1}`, fluteGeo, matTrim);
    flute.position.set(Math.sin(ang) * rFlute, yFlute, Math.cos(ang) * rFlute);
    flute.rotation.order = 'YXZ';
    flute.rotation.set(-rimSlopeRad * 1.15, ang, 0);
    animGroup.add(flute);
  }
  fluteGeo.dispose();

  const matMedallion = makeCanvasDecal('mat_plate_medallion', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.motifInk;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(a);
      ctx2d.fillStyle = pal.motifInk;
      ctx2d.beginPath();
      ctx2d.moveTo(0, -r * 0.18);
      ctx2d.quadraticCurveTo(r * 0.14, -r * 0.44, 0, -r * 0.66);
      ctx2d.quadraticCurveTo(-r * 0.14, -r * 0.44, 0, -r * 0.18);
      ctx2d.fill();
      ctx2d.restore();
    }

    ctx2d.fillStyle = pal.metal;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    roughness: 0.22,
    metalness: 0.08,
    clipCircle: true
  });

  const decalDiam = L.rWell * 1.62;
  mountSurfaceDecal('plate_center_medallion_decal', plateBodyMesh, matMedallion, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0022 * S,
    parent: animGroup
  });

  if (L.hasRimOrnaments) {
    const rBead = 0.0052 * S;
    const beadGeo = new THREE.SphereGeometry(rBead, 8, 6);
    for (let i = 0; i < 8; i++) {
      const ang = ((i + 0.5) * Math.PI) / 4;
      const rPos = L.rMidRim + 0.004 * S;
      const bead = makeMesh(`plate_rim_pearl_${i + 1}`, beadGeo, matMetal);
      bead.position.set(Math.sin(ang) * rPos, evalRimTopY(rPos) + rBead * 0.35, Math.cos(ang) * rPos);
      bead.scale.set(1.0, 0.68, 1.0);
      animGroup.add(bead);
    }
    beadGeo.dispose();

    const cartoucheGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.0045 * S, 0.014 * S, 0.0022 * S, 1, 2.3));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2;
      const rPos = L.rMidRim;
      const plaque = makeMesh(`plate_rim_cartouche_${i + 1}`, cartoucheGeo, matTrim);
      plaque.position.set(Math.sin(ang) * rPos, evalRimTopY(rPos) + 0.0012 * S, Math.cos(ang) * rPos);
      plaque.rotation.order = 'YXZ';
      plaque.rotation.set(-rimSlopeRad, ang, 0);
      animGroup.add(plaque);
    }
    cartoucheGeo.dispose();
  }

  if (L.hasCutleryAndNapkin) {
    const napkinGeo = makeRoundedBox(L.napkinW, L.napkinH, L.napkinD, 0.0045 * S, 2, 2.35);
    const napkinMesh = markNamedPart(makeMesh('plate_linen_napkin', napkinGeo, matNapkin));
    napkinMesh.position.set(L.napkinX, L.napkinH * 0.5, 0);
    animGroup.add(napkinMesh);
    napkinGeo.dispose();

    const napkinFoldGeo = makeRoundedBox(L.napkinW * 0.96, 0.004 * S, L.napkinD * 0.92, 0.0018 * S, 1, 2.4);
    const napkinFold = makeMesh('plate_napkin_fold_layer', napkinFoldGeo, matNapkin);
    napkinFold.position.set(L.napkinX + 0.002 * S, L.napkinH + 0.001 * S, -0.003 * S);
    animGroup.add(napkinFold);
    napkinFoldGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.napkinW + 0.006 * S, L.napkinH + 0.005 * S, 0.022 * S, 0.004 * S, 1, 2.5));
    const napkinBand = makeMesh('plate_napkin_ring', bandGeo, matMetal);
    napkinBand.position.set(L.napkinX, L.napkinH * 0.52, L.napkinD * 0.14);
    animGroup.add(napkinBand);
    bandGeo.dispose();

    const cutleryBaseY = L.napkinH + 0.0045 * S;
    const forkX = L.napkinX - L.napkinW * 0.20;
    const spoonX = L.napkinX + L.napkinW * 0.20;
    const forkYaw = (rand() - 0.5) * 0.05;
    const spoonYaw = (rand() - 0.5) * 0.05;

    const forkGroup = new THREE.Group();
    forkGroup.name = 'plate_fork_group';
    forkGroup.position.set(forkX, cutleryBaseY, -0.006 * S);
    forkGroup.rotation.y = forkYaw;
    animGroup.add(forkGroup);

    const handlePts = [
      [0, 0.002 * S, 0.072 * S],
      [0, 0.003 * S, 0.022 * S],
      [0, 0.0025 * S, -0.024 * S]
    ];
    const forkHandleGeo = makeTaperedTube(handlePts, [0.0052 * S, 0.0036 * S, 0.0030 * S], 8, 8, { profile: 'strap', aspect: 0.45 });
    forkGroup.add(markNamedPart(makeMesh('plate_fork_handle', forkHandleGeo, matMetal)));
    forkHandleGeo.dispose();

    const forkHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.003 * S, -0.020 * S],
      [0.003 * S, -0.020 * S],
      [0.011 * S, -0.042 * S],
      [-0.011 * S, -0.042 * S]
    ], 0.0036 * S, 0.0012 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }));
    const forkHead = makeMesh('plate_fork_shoulder', forkHeadGeo, matMetal);
    forkHead.position.set(0, 0.0022 * S, 0);
    forkGroup.add(forkHead);
    forkHeadGeo.dispose();

    const tineGeo = makeRoundedBox(0.0026 * S, 0.0028 * S, 0.032 * S, 0.001 * S, 1, 2.4);
    for (const [ti, tx] of [[1, -0.0075 * S], [2, 0], [3, 0.0075 * S]]) {
      const tine = makeMesh(`plate_fork_tine_${ti}`, tineGeo, matMetal);
      tine.position.set(tx, 0.0024 * S, -0.056 * S);
      forkGroup.add(tine);
    }
    tineGeo.dispose();

    const spoonGroup = new THREE.Group();
    spoonGroup.name = 'plate_spoon_group';
    spoonGroup.position.set(spoonX, cutleryBaseY, 0.004 * S);
    spoonGroup.rotation.y = spoonYaw;
    animGroup.add(spoonGroup);

    const spoonHandleGeo = makeTaperedTube(handlePts, [0.0054 * S, 0.0036 * S, 0.0030 * S], 8, 8, { profile: 'strap', aspect: 0.45 });
    spoonGroup.add(markNamedPart(makeMesh('plate_spoon_handle', spoonHandleGeo, matMetal)));
    spoonHandleGeo.dispose();

    const spoonBowlGeo = makeLatheProfile([
      [0, 0],
      [0.011 * S, 0.0012 * S],
      [0.0145 * S, 0.0055 * S],
      [0.012 * S, 0.0062 * S],
      [0, 0.0022 * S]
    ], 14, [0.85, 1.0, 1.38], 35);
    const spoonBowl = markNamedPart(makeMesh('plate_spoon_bowl', spoonBowlGeo, matMetal));
    spoonBowl.position.set(0, 0.0005 * S, -0.044 * S);
    spoonGroup.add(spoonBowl);
    spoonBowlGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.rimOuterY * 0.55, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.wellTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_plate_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}