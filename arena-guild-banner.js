// Asset: arena_guild_banner | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'arena_guild_banner',
  name: 'Arena Guild Banner',
  pack: 'signage_billboard',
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
  affordances: ['placeable_floor', 'landmark_signifier', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['arena', 'guild', 'banner', 'flag', 'standard', 'medieval', 'tournament', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ground approach anchor in front of the banner plinth',
    top_stack: 'Crown apex above the arena spearhead finial for floating status VFX',
    slot_1: 'Left plinth offering ledge for small trophies, candles, or pickups',
    slot_2: 'Right plinth offering ledge for small trophies, candles, or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_valor',
      options: ['crimson_valor', 'cobalt_aegis', 'emerald_warden']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.4,
      max: 4.0,
      step: 0.2
    },
    hasLanterns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTwinPennants: {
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
      label: 'Crimson Valor Standard',
      values: {
        colorway: 'crimson_valor',
        accentColor: '',
        bannerHeight: 3.2,
        hasLanterns: true,
        hasTwinPennants: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Field Banner',
      values: {
        colorway: 'cobalt_aegis',
        accentColor: '',
        bannerHeight: 2.4,
        hasLanterns: false,
        hasTwinPennants: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Champion Standard',
      values: {
        colorway: 'emerald_warden',
        accentColor: '',
        bannerHeight: 4.0,
        hasLanterns: true,
        hasTwinPennants: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Tournament Beacon',
      values: {
        colorway: 'cobalt_aegis',
        accentColor: '#00E5FF',
        bannerHeight: 3.4,
        hasLanterns: true,
        hasTwinPennants: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Daylight Pennant Standard',
      values: {
        colorway: 'crimson_valor',
        accentColor: '#FF9E2C',
        bannerHeight: 3.0,
        hasLanterns: false,
        hasTwinPennants: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'arena_trophy_pedestal',
    'tournament_weapon_rack',
    'guild_notice_board',
    'colosseum_brazier_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeBonePivot, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeDiamondBlade, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_valor', 'cobalt_aegis', 'emerald_warden'], 'crimson_valor');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 2.4, 4.0, 3.2);
  const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
  const hasTwinPennants = options.hasTwinPennants !== undefined ? Boolean(options.hasTwinPennants) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bannerHeight, hasLanterns, hasTwinPennants, nightMode, scale: scaleVal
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
    crimson_valor: {
      cloth: '#B82E3D',
      clothTrim: '#E2B44F',
      stone: '#7A818C',
      wood: '#7C502D',
      iron: '#363D47',
      brass: '#D4A24C',
      glow: '#FF9E2C',
      crestBg: '#5C1822'
    },
    cobalt_aegis: {
      cloth: '#295AB8',
      clothTrim: '#D9E4F5',
      stone: '#878E99',
      wood: '#6A472C',
      iron: '#3E4856',
      brass: '#C9D3E0',
      glow: '#00E5FF',
      crestBg: '#1A346B'
    },
    emerald_warden: {
      cloth: '#2B7A4B',
      clothTrim: '#DFB354',
      stone: '#6D7678',
      wood: '#6E4627',
      iron: '#343B3A',
      brass: '#CFA04A',
      glow: '#3FB950',
      crestBg: '#194A2D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_valor;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = bannerHeight * S;
  const plinthLowerW = 0.86 * S;
  const plinthLowerH = 0.14 * S;
  const plinthLowerD = 0.86 * S;
  const plinthUpperW = 0.62 * S;
  const plinthUpperH = 0.24 * S;
  const plinthUpperD = 0.62 * S;
  const plinthTopY = plinthLowerH + plinthUpperH - 0.014 * S;
  const rPole = 0.044 * S;
  const finialH = 0.42 * S;
  const poleTopY = totalH - finialH;
  const crossbarY = poleTopY - 0.12 * S;
  const rCrossbar = 0.028 * S;
  const bannerW = 0.78 * S;
  const bannerH = clamp(crossbarY - plinthTopY - 0.46 * S, 1.05 * S, 2.35 * S, 1.65 * S);
  const bannerZ = rPole + 0.032 * S;
  const crossHalfW = bannerW * 0.5 + (hasLanterns ? 0.36 * S : 0.20 * S);
  const lanternX = crossHalfW - 0.09 * S;
  const lanternChainLen = 0.18 * S;
  const lanternH = 0.24 * S;
  const rLantern = 0.072 * S;
  const pennantX = bannerW * 0.5 + 0.16 * S;
  const pennantY = crossbarY - 0.56 * S;
  const pennantW = 0.16 * S;
  const pennantH = Math.min(bannerH * 0.56, 0.92 * S);

  const L = strictLayout({
    S, totalH,
    plinthLowerW, plinthLowerH, plinthLowerD,
    plinthUpperW, plinthUpperH, plinthUpperD, plinthTopY,
    rPole, finialH, poleTopY, crossbarY, rCrossbar,
    bannerW, bannerH, bannerZ, crossHalfW,
    lanternX, lanternChainLen, lanternH, rLantern,
    pennantX, pennantY, pennantW, pennantH,
    hasLanterns, hasTwinPennants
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
    weathering: 'subtle'
  });
  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matClothTrim = makeMat('mat_banner_cloth_trim', 'secondary_trim', {
    color: pal.clothTrim,
    roughness: 0.62,
    metalness: 0.12,
    microTexture: true,
    microKind: 'cloth'
  });
  const matIron = makeMat('mat_banner_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_banner_glass', 'glass_clear', {
    color: '#D8F0FF',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.40,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_banner_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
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
      primaryColor: pal.clothTrim,
      accentColor: glowHex,
      transparentBg: false
    });
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARENA', w * 0.5, h * 0.86, w - 48);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.20 });

  const matPlinthDecal = makeCanvasDecal('mat_banner_plinth_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.crestBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.clothTrim;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD IV', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_valor;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_banner_stone) matByName.mat_banner_stone.color.set(p.stone);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_banner_cloth_trim) matByName.mat_banner_cloth_trim.color.set(p.clothTrim);
    if (matByName.mat_banner_iron) matByName.mat_banner_iron.color.set(p.iron);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.brass);
    if (matByName.mat_banner_glow) {
      matByName.mat_banner_glow.color.set(gHex);
      setDayEmissive(matByName.mat_banner_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_banner_glow, gHex, 1.55);
    }
  });

  // 1. Stepped Stone Plinth & Iron Corner Claws
  const plinthLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthLowerW, L.plinthLowerH, L.plinthLowerD, 0.024 * S,
    { segments: 2, smoothness: 2.4, taper: 0.94 }
  ));
  const plinthLowMesh = markNamedPart(makeMesh('banner_plinth_base', plinthLowGeo, matStone));
  plinthLowMesh.position.set(0, L.plinthLowerH * 0.5, 0);
  animGroup.add(plinthLowMesh);
  plinthLowGeo.dispose();

  const plinthUpGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthUpperW, L.plinthUpperH, L.plinthUpperD, 0.022 * S,
    { segments: 2, smoothness: 2.45, taper: 0.86 }
  ));
  const plinthUpMesh = markNamedPart(makeMesh('banner_plinth_pedestal', plinthUpGeo, matStone));
  plinthUpMesh.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5 - 0.014 * S, 0);
  animGroup.add(plinthUpMesh);
  plinthUpGeo.dispose();

  const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.16 * S, 0.085 * S, 0.014 * S, { segments: 1, smoothness: 2.6, taper: 0.82 }));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const claw = makeMesh(`plinth_claw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clawGeo, matIron);
      claw.position.set(sx * (L.plinthUpperW * 0.5 - 0.024 * S), L.plinthLowerH + 0.068 * S, sz * (L.plinthUpperD * 0.5 - 0.024 * S));
      animGroup.add(claw);

      const rivet = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.plinthUpperW * 0.5 - 0.012 * S), L.plinthLowerH + 0.11 * S, sz * (L.plinthUpperD * 0.5 + 0.016 * S));
      animGroup.add(rivet);
    }
  }
  clawGeo.dispose();

  // Front & Back Plinth Plaque Frames + Decals
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.12 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  for (const [sideTag, sz, faceName] of [['front', 1, '+z'], ['back', -1, '-z']]) {
    const plaque = markNamedPart(makeMesh(`plinth_plaque_${sideTag}`, plaqueGeo, matBrass));
    plaque.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.52, sz * (L.plinthUpperD * 0.465 + 0.010 * S));
    animGroup.add(plaque);
    mountSurfaceDecal(`plinth_decal_${sideTag}`, plaque, matPlinthDecal, [0.27 * S, 0.095 * S], {
      face: faceName,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  plaqueGeo.dispose();

  // 2. Cast-Iron Pole Socket Collar, Buttress Gussets & Main Timber Pole
  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.14 * S, 0],
    [0.135 * S, 0.045 * S],
    [0.092 * S, 0.10 * S],
    [0.072 * S, 0.22 * S],
    [0.082 * S, 0.25 * S],
    [0.062 * S, 0.27 * S],
    [0, 0.27 * S]
  ], 14);
  const collarMesh = markNamedPart(makeMesh('pole_socket_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.plinthTopY - 0.02 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  for (const [gIdx, gx, gz] of [[1, 1, 0], [2, -1, 0], [3, 0, 1], [4, 0, -1]]) {
    makeStrutBetween(
      `collar_gusset_${gIdx}`,
      [gx * 0.17 * S, L.plinthTopY - 0.01 * S, gz * 0.17 * S],
      [gx * 0.055 * S, L.plinthTopY + 0.20 * S, gz * 0.055 * S],
      [0.022 * S, 0.015 * S],
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const poleGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.03 * S],
    [L.rPole * 1.12, L.plinthTopY - 0.03 * S],
    [L.rPole * 1.04, L.plinthTopY + 0.35 * S],
    [L.rPole * 0.96, L.crossbarY],
    [L.rPole * 0.90, L.poleTopY + 0.02 * S],
    [0, L.poleTopY + 0.02 * S]
  ], 14);
  const poleMesh = markNamedPart(makeMesh('banner_main_pole', poleGeo, matWood));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const bandGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rPole * 1.24, -0.028 * S],
    [L.rPole * 1.32, 0],
    [L.rPole * 1.24, 0.028 * S],
    [0, 0.028 * S]
  ], 12);
  for (const [bIdx, frac] of [[1, 0.28], [2, 0.56], [3, 0.80]]) {
    const bandY = L.plinthTopY + 0.24 * S + (L.crossbarY - L.plinthTopY - 0.45 * S) * frac;
    const band = makeMesh(`pole_iron_band_${bIdx}`, bandGeo, matIron);
    band.position.set(0, bandY, 0);
    animGroup.add(band);
  }
  bandGeo.dispose();

  // Asymmetric Trophy Horn on Right (-X) Mid-Lower Pole Collar
  const hornGeo = makeTaperedTube([
    [-L.rPole * 0.95, L.plinthTopY + 0.52 * S, 0.01 * S],
    [-0.14 * S, L.plinthTopY + 0.44 * S, 0.03 * S],
    [-0.22 * S, L.plinthTopY + 0.51 * S, 0.06 * S],
    [-0.24 * S, L.plinthTopY + 0.62 * S, 0.05 * S]
  ], [0.016 * S, 0.026 * S, 0.042 * S, 0.056 * S], 12, 10, { capEnds: true });
  const trophyHorn = markNamedPart(makeMesh('arena_trophy_horn', hornGeo, matBrass));
  animGroup.add(trophyHorn);
  hornGeo.dispose();

  // Rear Anchor Ring (Back-3/4 visual detail)
  const rearRing = makeMesh('pole_rear_tie_ring', new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 14), matIron);
  rearRing.position.set(0, L.plinthTopY + 0.62 * S, -(L.rPole + 0.042 * S));
  animGroup.add(rearRing);

  // 3. Crossbar Junction, Crossbar Beam, End Finials & Scroll Braces
  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.17 * S, 0.14 * S, 0.018 * S, 2, 2.5));
  const junctionMesh = markNamedPart(makeMesh('crossbar_junction_hub', junctionGeo, matIron));
  junctionMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(junctionMesh);
  junctionGeo.dispose();

  const crossbarGeo = makeLatheProfile([
    [0, -L.crossHalfW],
    [L.rCrossbar * 0.86, -L.crossHalfW],
    [L.rCrossbar, -L.crossHalfW * 0.72],
    [L.rCrossbar * 1.12, 0],
    [L.rCrossbar, L.crossHalfW * 0.72],
    [L.rCrossbar * 0.86, L.crossHalfW],
    [0, L.crossHalfW]
  ], 12);
  const crossbarMesh = markNamedPart(makeMesh('banner_crossbar', crossbarGeo, matWood));
  crossbarMesh.rotation.z = -Math.PI * 0.5;
  crossbarMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const endCapGeo = makeLatheProfile([
    [0, -0.02 * S],
    [L.rCrossbar * 1.38, -0.02 * S],
    [L.rCrossbar * 1.56, 0.025 * S],
    [L.rCrossbar * 1.05, 0.085 * S],
    [L.rCrossbar * 1.32, 0.115 * S],
    [L.rCrossbar * 0.45, 0.175 * S],
    [0, 0.205 * S]
  ], 12);
  for (const [sideTag, sx, rotZ] of [['l', 1, -Math.PI * 0.5], ['r', -1, Math.PI * 0.5]]) {
    const endCap = makeMesh(`crossbar_finial_${sideTag}`, endCapGeo, matBrass);
    endCap.rotation.z = rotZ;
    endCap.position.set(sx * (L.crossHalfW - 0.012 * S), L.crossbarY, 0);
    animGroup.add(endCap);

    const scrollGeo = makeTaperedTube([
      [sx * (L.rPole * 0.75), L.crossbarY - 0.28 * S, 0],
      [sx * (L.crossHalfW * 0.22), L.crossbarY - 0.20 * S, 0],
      [sx * (L.crossHalfW * 0.36), L.crossbarY - 0.11 * S, 0],
      [sx * (L.crossHalfW * 0.48), L.crossbarY - 0.008 * S, 0]
    ], [0.018 * S, 0.016 * S, 0.015 * S, 0.018 * S], 12, 8, { capEnds: true });
    const scrollBrace = makeMesh(`crossbar_scroll_${sideTag}`, scrollGeo, matIron);
    animGroup.add(scrollBrace);
    scrollGeo.dispose();
  }
  endCapGeo.dispose();

  // Front & Back Heraldic Crest Boss on Crossbar Junction
  const crestShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.14 * S, 0.14 * S],
    [0.14 * S, 0.14 * S],
    [0.13 * S, -0.04 * S],
    [0, -0.17 * S],
    [-0.13 * S, -0.04 * S]
  ], 0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }));
  const frontCrest = markNamedPart(makeMesh('crossbar_crest_front', crestShieldGeo, matBrass));
  frontCrest.position.set(0, L.crossbarY, 0.072 * S);
  animGroup.add(frontCrest);
  mountSurfaceDecal('crossbar_crest_decal_front', frontCrest, matCrestDecal, [0.21 * S, 0.21 * S], {
    face: '+z',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backCrest = markNamedPart(makeMesh('crossbar_crest_back', crestShieldGeo, matIron));
  backCrest.position.set(0, L.crossbarY, -0.072 * S);
  animGroup.add(backCrest);
  mountSurfaceDecal('crossbar_crest_decal_back', backCrest, matCrestDecal, [0.21 * S, 0.21 * S], {
    face: '-z',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  crestShieldGeo.dispose();

  // 4. Hero Arena Spearhead Crown Finial & Glowing Rune Core
  const finialBaseGeo = makeLatheProfile([
    [0, -0.02 * S],
    [0.068 * S, -0.02 * S],
    [0.088 * S, 0.03 * S],
    [0.056 * S, 0.08 * S],
    [0.074 * S, 0.115 * S],
    [0.038 * S, 0.145 * S],
    [0, 0.145 * S]
  ], 14);
  const finialBase = markNamedPart(makeMesh('finial_crown_collar', finialBaseGeo, matBrass));
  finialBase.position.set(0, L.poleTopY, 0);
  animGroup.add(finialBase);
  finialBaseGeo.dispose();

  const spearGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.finialH - 0.10 * S, 0.052 * S, 0.095 * S, 0.032 * S, 0.34));
  const spearMesh = markNamedPart(makeMesh('finial_spear_blade', spearGeo, matBrass));
  spearMesh.position.set(0, L.poleTopY + 0.115 * S, 0);
  animGroup.add(spearMesh);
  spearGeo.dispose();

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const crescentGeo = makeTaperedTube([
      [sx * 0.035 * S, L.poleTopY + 0.075 * S, 0],
      [sx * 0.135 * S, L.poleTopY + 0.135 * S, 0],
      [sx * 0.165 * S, L.poleTopY + 0.235 * S, 0],
      [sx * 0.115 * S, L.poleTopY + 0.305 * S, 0]
    ], [0.018 * S, 0.020 * S, 0.014 * S, 0.006 * S], 12, 8, { capEnds: true });
    const crescent = makeMesh(`finial_crescent_${sideTag}`, crescentGeo, matBrass);
    animGroup.add(crescent);
    crescentGeo.dispose();
  }

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  const coreGem = markNamedPart(makeMesh('finial_rune_crystal', coreGemGeo, matGlow, false));
  coreGem.position.set(0, L.poleTopY + 0.19 * S, 0.024 * S);
  animGroup.add(coreGem);
  const coreGemBack = makeMesh('finial_rune_crystal_back', coreGemGeo, matGlow, false);
  coreGemBack.position.set(0, L.poleTopY + 0.19 * S, -0.024 * S);
  animGroup.add(coreGemBack);
  coreGemGeo.dispose();

  // 5. Skinned Hanging Guild Tapestry (flag_pivot -> flag_1..4_bone)
  const flagPivot = markNamedPart(makeBonePivot('flag_pivot', animGroup, [0, L.crossbarY - 0.042 * S, L.bannerZ], {
    role: 'cloth_banner',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-22, 22], z: [-10, 10] },
    idleMotion: { swayAmpDeg: 5.5, swayHz: 0.65 }
  }));

  const tapestryGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.018 * S, {
    segX: 10,
    segY: 14,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.84,
    curveZ: 0.032 * S,
    pleatAmp: 0.016 * S,
    pleatCount: 3,
    centered: false
  });
  const flagRig = bindAutoSkinByAxis('guild_tapestry_cloth', tapestryGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag_',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot,
    ignoreGroundAlign: true,
    shadow: true
  });
  tapestryGeo.dispose();

  // Suspension Rings bridging Crossbar to Tapestry Top Hem
  const ringGeo = new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 12);
  for (let i = 0; i < 5; i++) {
    const u = i / 4;
    const rx = (u - 0.5) * (L.bannerW - 0.12 * S);
    const sRing = makeMesh(`banner_hang_ring_${i + 1}`, ringGeo, matIron);
    sRing.rotation.y = Math.PI * 0.5;
    sRing.position.set(rx, L.crossbarY - 0.018 * S, L.bannerZ * 0.55);
    animGroup.add(sRing);
  }
  ringGeo.dispose();

  // Pinned Upper Gold Trim Header & Weighted Bottom Brass Hem Bar + Tassel
  const topTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bannerW + 0.018 * S, 0.068 * S, 0.030 * S, 0.008 * S, 1, 2.8));
  const topTrim = markNamedPart(makeMesh('banner_header_trim', topTrimGeo, matClothTrim));
  topTrim.position.set(0, -0.022 * S, 0.002 * S);
  flagRig.bones[0].add(topTrim);
  topTrimGeo.dispose();

  const botHemW = L.bannerW * 0.84;
  const botHemGeo = bakeConvexEdgeHighlight(makeRoundedBox(botHemW + 0.016 * S, 0.056 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const botHem = markNamedPart(makeMesh('banner_bottom_hem_bar', botHemGeo, matBrass));
  botHem.position.set(flagRig.tipLocalPos[0], flagRig.tipLocalPos[1], flagRig.tipLocalPos[2]);
  flagRig.tipBone.add(botHem);
  botHemGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.034 * S, -0.045 * S],
    [0.022 * S, -0.085 * S],
    [0.042 * S, -0.155 * S],
    [0.028 * S, -0.185 * S],
    [0, -0.195 * S]
  ], 10);
  const centerTassel = makeMesh('banner_center_tassel', tasselGeo, matClothTrim);
  centerTassel.position.set(flagRig.tipLocalPos[0], flagRig.tipLocalPos[1] - 0.018 * S, flagRig.tipLocalPos[2]);
  flagRig.tipBone.add(centerTassel);
  tasselGeo.dispose();

  // 6. Structural Option A: Twin Chained Arena Lanterns
  if (L.hasLanterns) {
    const capGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.24, 0],
      [L.rLantern * 0.96, 0.045 * S],
      [L.rLantern * 0.42, 0.088 * S],
      [0.022 * S, 0.105 * S],
      [0, 0.112 * S]
    ], 8);
    const cupGeo = makeLatheProfile([
      [0, -0.055 * S],
      [0.032 * S, -0.042 * S],
      [L.rLantern * 0.92, -0.012 * S],
      [L.rLantern * 1.12, 0.015 * S],
      [0, 0.015 * S]
    ], 8);
    const glassGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.84, 0],
      [L.rLantern * 0.94, L.lanternH * 0.52],
      [L.rLantern * 0.84, L.lanternH],
      [0, L.lanternH]
    ], 8);
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.44, 0)));

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const lx = sx * L.lanternX;
      const topHookY = L.crossbarY - L.rCrossbar * 0.6;
      const lanternTopY = topHookY - L.lanternChainLen;
      const lanternBotY = lanternTopY - L.lanternH;
      const microTilt = (rand() - 0.5) * 0.05;

      makeStrutBetween(
        `lantern_chain_${sideTag}`,
        [lx, topHookY, 0],
        [lx + microTilt * 0.25 * S, lanternTopY + 0.085 * S, 0],
        0.010 * S,
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );

      const cap = markNamedPart(makeMesh(`lantern_cap_${sideTag}`, capGeo, matIron));
      cap.position.set(lx, lanternTopY, 0);
      animGroup.add(cap);

      const cup = makeMesh(`lantern_cup_${sideTag}`, cupGeo, matIron);
      cup.position.set(lx, lanternBotY, 0);
      animGroup.add(cup);

      const glass = makeMesh(`lantern_glass_${sideTag}`, glassGeo, matGlass, false);
      glass.position.set(lx, lanternBotY, 0);
      animGroup.add(glass);

      const flame = makeMesh(`lantern_core_${sideTag}`, flameGeo, matGlow, false);
      flame.position.set(lx, lanternBotY + L.lanternH * 0.48, 0);
      flame.scale.set(0.85, 1.35, 0.85);
      animGroup.add(flame);

      for (let b = 0; b < 4; b++) {
        const ang = (b * Math.PI * 0.5) + Math.PI * 0.25;
        const bx = lx + Math.cos(ang) * L.rLantern * 1.04;
        const bz = Math.sin(ang) * L.rLantern * 1.04;
        makeStrutBetween(
          `lantern_bar_${sideTag}_${b + 1}`,
          [bx, lanternBotY, bz],
          [bx, lanternTopY + 0.012 * S, bz],
          0.008 * S,
          matIron,
          { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
    capGeo.dispose(); cupGeo.dispose(); glassGeo.dispose(); flameGeo.dispose();
  }

  // 7. Structural Option B: Twin Flanking Guild Pennant Streamers
  if (L.hasTwinPennants) {
    const pennantGeo = makeSubdividedSheet(L.pennantW, L.pennantH, 0.012 * S, {
      segX: 4,
      segY: 8,
      topWidthRatio: 1.0,
      bottomWidthRatio: 0.36,
      curveZ: 0.022 * S,
      pleatAmp: 0.008 * S,
      pleatCount: 2,
      centered: false
    });
    const beadGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const armEndX = sx * (L.pennantX + L.pennantW * 0.52);
      makeStrutBetween(
        `pennant_arm_${sideTag}`,
        [0, L.pennantY, -0.010 * S],
        [armEndX, L.pennantY, -0.010 * S],
        [0.014 * S, 0.012 * S],
        matIron,
        { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `pennant_brace_${sideTag}`,
        [0, L.pennantY - 0.18 * S, -0.010 * S],
        [sx * (L.pennantX - 0.02 * S), L.pennantY, -0.010 * S],
        0.010 * S,
        matIron,
        { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
      );

      const endBead = makeMesh(`pennant_bead_${sideTag}`, beadGeo, matBrass);
      endBead.position.set(armEndX, L.pennantY, -0.010 * S);
      animGroup.add(endBead);

      const pennantMesh = markNamedPart(makeMesh(`guild_side_pennant_${sideTag}`, pennantGeo, matClothTrim));
      pennantMesh.position.set(sx * L.pennantX, L.pennantY - 0.012 * S, -0.010 * S);
      animGroup.add(pennantMesh);
    }
    pennantGeo.dispose();
    beadGeo.dispose();
  }
  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.plinthLowerD * 0.5 + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0.30 * S, L.plinthLowerH, 0.28 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-0.30 * S, L.plinthLowerH, 0.28 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY * 0.5, 0],
    halfExtents: [L.plinthLowerW * 0.52, L.plinthTopY * 0.5, L.plinthLowerD * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_banner_standard',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY + (L.totalH - L.plinthTopY) * 0.5, 0],
    halfExtents: [L.crossHalfW * 0.96, (L.totalH - L.plinthTopY) * 0.5, 0.18 * S],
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