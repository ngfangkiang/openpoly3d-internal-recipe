// Asset: crystal_decanter | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Faceted cut-crystal luxury decanter with articulated liftable stopper, gilded brass collar, and optional walnut presentation tray + tasting tumbler.

export const meta = {
  id: 'crystal_decanter',
  name: 'Crystal Decanter',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'customizable_colorway'],
  sceneTags: ['decanter', 'crystal', 'luxury', 'glassware', 'ecommerce', 'showcase', 'whisky'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Showcase callout anchor centered above the crystal stopper finial'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'amber_whisky',
      options: ['amber_whisky', 'ruby_vintage', 'emerald_absinthe']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.03
    },
    hasPresentationTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    stopperOpen: {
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
      min: 0.85,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Amber Reserve Set',
      values: {
        colorway: 'amber_whisky',
        accentColor: '',
        bodyWidth: 0.44,
        hasPresentationTray: true,
        stopperOpen: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Solo Slim Decanter',
      values: {
        colorway: 'emerald_absinthe',
        accentColor: '',
        bodyWidth: 0.36,
        hasPresentationTray: false,
        stopperOpen: 0.0,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Sovereign Set',
      values: {
        colorway: 'ruby_vintage',
        accentColor: '',
        bodyWidth: 0.54,
        hasPresentationTray: true,
        stopperOpen: 0.3,
        nightMode: false,
        scale: 1.2
      }
    },
    night_or_state: {
      label: 'Backlit Cellar Showcase',
      values: {
        colorway: 'amber_whisky',
        accentColor: '#FF9E2C',
        bodyWidth: 0.47,
        hasPresentationTray: true,
        stopperOpen: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Uncorked Ruby Carafe',
      values: {
        colorway: 'ruby_vintage',
        accentColor: '#FF3B6B',
        bodyWidth: 0.5,
        hasPresentationTray: false,
        stopperOpen: 0.7,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'crystal_whisky_tumbler',
    'walnut_bar_cart',
    'brass_ice_bucket',
    'vintage_wine_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['amber_whisky', 'ruby_vintage', 'emerald_absinthe'], 'amber_whisky');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.36, 0.54, 0.44);
  const hasPresentationTray = options.hasPresentationTray !== undefined ? Boolean(options.hasPresentationTray) : true;
  const stopperOpen = clamp(options.stopperOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    bodyWidth,
    hasPresentationTray,
    stopperOpen,
    nightMode,
    scale: scaleVal
  });

  const PALETTES = {
    amber_whisky: {
      wood: '#5A3822',
      velvet: '#2A1D24',
      brass: '#D4A24C',
      crystal: '#E6F4FA',
      liquor: '#C46818',
      glow: '#FF9E2C',
      slate: '#2A2F38',
      cork: '#B08558'
    },
    ruby_vintage: {
      wood: '#462822',
      velvet: '#241822',
      brass: '#DFB15B',
      crystal: '#F2ECF8',
      liquor: '#9E1B32',
      glow: '#FF3B6B',
      slate: '#26242E',
      cork: '#A87D52'
    },
    emerald_absinthe: {
      wood: '#3E3328',
      velvet: '#192622',
      brass: '#C8B064',
      crystal: '#E4F7F0',
      liquor: '#2E8B57',
      glow: '#3FB950',
      slate: '#222D2B',
      cork: '#AD865C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.amber_whisky;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const S = scaleVal;
  const rBody = bodyWidth * 0.5 * S;
  const rBase = rBody * 0.84;
  const rNeck = 0.072 * S;
  const rCoaster = rBody * 1.1;
  const rTumbler = 0.095 * S;
  const trayFootH = 0.026 * S;
  const trayH = 0.092 * S;
  const trayRecessDepth = 0.026 * S;
  const trayW = Math.max(0.98 * S, rCoaster * 2.0 + rTumbler * 2.0 + 0.32 * S);
  const trayD = Math.max(0.64 * S, rCoaster * 2.0 + 0.16 * S);
  const trayTopY = trayFootH + trayH - 0.008 * S;
  const trayDeckY = trayTopY - trayRecessDepth;
  const coasterH = 0.046 * S;
  const coasterBotY = hasPresentationTray ? trayDeckY + 0.008 * S : 0.012 * S;
  const coasterTopY = coasterBotY + coasterH;
  const decanterX = hasPresentationTray ? -(rTumbler + 0.045 * S) : 0;
  const tumblerX = hasPresentationTray ? rCoaster + 0.032 * S : 0;
  const tumblerZ = 0.04 * S;
  const decanterBaseY = coasterTopY - 0.005 * S;
  const neckTopY = decanterBaseY + 0.778 * S;
  const stopperLift = stopperOpen * 0.14 * S;

  const L = strictLayout({
    S,
    rBody,
    rBase,
    rNeck,
    rCoaster,
    rTumbler,
    trayFootH,
    trayH,
    trayRecessDepth,
    trayW,
    trayD,
    trayTopY,
    trayDeckY,
    coasterH,
    coasterBotY,
    coasterTopY,
    decanterX,
    tumblerX,
    tumblerZ,
    decanterBaseY,
    neckTopY,
    stopperLift
  });

  const matWood = makeMat('mat_decanter_walnut', 'wood_natural', {
    color: pal.wood,
    roughness: 0.68,
    metalness: 0.03
  });
  const matVelvet = makeMat('mat_decanter_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_decanter_rubber', 'secondary_trim', {
    color: pal.slate,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matCork = makeMat('mat_decanter_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'cork'
  });
  const matBrass = makeMat('mat_decanter_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matCrystal = makeMat('mat_decanter_crystal', 'glass_clear', {
    color: pal.crystal,
    roughness: 0.08,
    metalness: 0.14,
    transparent: true,
    opacity: 0.42,
    side: THREE.FrontSide,
    depthWrite: false,
    hdrClearcoat: 1.0,
    hdrClearcoatRoughness: 0.06,
    renderOrder: 4
  });
  const matIce = makeMat('mat_decanter_ice', 'glass_clear', {
    color: '#EEF8FF',
    roughness: 0.14,
    metalness: 0.08,
    transparent: true,
    opacity: 0.58,
    side: THREE.FrontSide,
    depthWrite: false,
    renderOrder: 3
  });
  const matLiquor = makeMat('mat_decanter_liquor', 'primary_surface', {
    color: pal.liquor,
    roughness: 0.14,
    metalness: 0.08,
    emissive: pal.liquor,
    emissiveIntensity: nightMode ? 0.42 : 0.06,
    dayEmissive: pal.liquor,
    dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.45,
    nightUseAccent: true,
    renderOrder: 2
  });
  const matGlowCore = makeMat('mat_decanter_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.1,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.amber_whisky;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_decanter_walnut) matByName.mat_decanter_walnut.color.set(p.wood);
    if (matByName.mat_decanter_velvet) matByName.mat_decanter_velvet.color.set(p.velvet);
    if (matByName.mat_decanter_rubber) matByName.mat_decanter_rubber.color.set(p.slate);
    if (matByName.mat_decanter_brass) matByName.mat_decanter_brass.color.set(p.brass);
    if (matByName.mat_decanter_crystal) matByName.mat_decanter_crystal.color.set(p.crystal);
    if (matByName.mat_decanter_liquor) {
      matByName.mat_decanter_liquor.color.set(p.liquor);
      setDayEmissive(matByName.mat_decanter_liquor, p.liquor, 0.06);
      setNightEmissive(matByName.mat_decanter_liquor, gHex, 0.45);
    }
    if (matByName.mat_decanter_glow) {
      matByName.mat_decanter_glow.color.set(gHex);
      setDayEmissive(matByName.mat_decanter_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_decanter_glow, gHex, 1.45);
    }
  });

  if (hasPresentationTray) {
    const trayGeo = makeRecessedPanel(
      L.trayW,
      L.trayH,
      L.trayD,
      0.048 * S,
      L.trayRecessDepth,
      0.014 * S,
      { upAxis: '+y' }
    );
    const trayMesh = markNamedPart(makeMesh('presentation_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.trayFootH + L.trayH * 0.5 - 0.008 * S, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const velvetGeo = makeRoundedBox(
      L.trayW - 0.108 * S,
      0.014 * S,
      L.trayD - 0.108 * S,
      0.004 * S,
      1,
      roleProfile.smoothness
    );
    const velvetMesh = markNamedPart(makeMesh('tray_velvet_liner', velvetGeo, matVelvet));
    velvetMesh.position.set(0, L.trayDeckY + 0.006 * S, 0);
    animGroup.add(velvetMesh);
    velvetGeo.dispose();

    const trayFootGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.088 * S, L.trayFootH, 0.088 * S, 0.01 * S, 2, 2.5)
    );
    const cornerBracketGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.056 * S, L.trayH + 0.01 * S, 0.056 * S, 0.009 * S, 1, 2.6)
    );
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, trayFootGeo, matBrass);
        foot.position.set(sx * (L.trayW * 0.5 - 0.068 * S), L.trayFootH * 0.5, sz * (L.trayD * 0.5 - 0.068 * S));
        animGroup.add(foot);

        const bracket = makeMesh(`tray_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matBrass);
        bracket.position.set(
          sx * (L.trayW * 0.5 - 0.014 * S),
          L.trayFootH + L.trayH * 0.5 - 0.008 * S,
          sz * (L.trayD * 0.5 - 0.014 * S)
        );
        animGroup.add(bracket);
      }

      const handleArchGeo = makeTaperedTube(
        [
          [sx * (L.trayW * 0.5 - 0.012 * S), L.trayTopY - 0.036 * S, -0.11 * S],
          [sx * (L.trayW * 0.5 + 0.044 * S), L.trayTopY - 0.022 * S, -0.075 * S],
          [sx * (L.trayW * 0.5 + 0.052 * S), L.trayTopY - 0.018 * S, 0],
          [sx * (L.trayW * 0.5 + 0.044 * S), L.trayTopY - 0.022 * S, 0.075 * S],
          [sx * (L.trayW * 0.5 - 0.012 * S), L.trayTopY - 0.036 * S, 0.11 * S]
        ],
        0.012 * S,
        14,
        8,
        { profile: 'strap', aspect: 1.5, widthHint: [0, 1, 0] }
      );
      animGroup.add(makeMesh(`tray_handle_${sx > 0 ? 'l' : 'r'}`, handleArchGeo, matBrass));
      handleArchGeo.dispose();
    }
    trayFootGeo.dispose();
    cornerBracketGeo.dispose();

    const plaqueBezelGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.30 * S, 0.068 * S, 0.028 * S, 0.008 * S, 2, 2.6)
    );
    const plaqueBezel = markNamedPart(makeMesh('tray_spec_plaque_bezel', plaqueBezelGeo, matBrass));
    mountOnBounds(plaqueBezel, trayMesh, '+z', 0.01 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_decanter_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181412';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#F6E6C2';
      ctx2d.font = 'bold 42px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CRYSTAL RESERVE', w * 0.5, h * 0.38, w - 56);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = '600 24px sans-serif';
      ctx2d.fillText('HAND-CUT LEAD CRYSTAL · NO. 18', w * 0.5, h * 0.72, w - 64);
    }, {
      width: 512,
      height: 160,
      roughness: 0.32,
      metalness: 0.25,
      transparent: false
    });
    mountSurfaceDecal('tray_spec_plaque_face', plaqueBezel, matPlaqueDecal, [0.26 * S, 0.048 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const rearPlateGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.24 * S, 0.052 * S, 0.02 * S, 0.006 * S, 1, 2.5)
    );
    const rearPlate = makeMesh('tray_rear_hallmark', rearPlateGeo, matBrass);
    mountOnBounds(rearPlate, trayMesh, '-z', 0.008 * S, [0, 0, 0], animGroup);
    rearPlateGeo.dispose();

    const tumblerCoasterGeo = makeLatheProfile(
      [
        [0, 0],
        [L.rTumbler * 1.18, 0],
        [L.rTumbler * 1.22, 0.012 * S],
        [L.rTumbler * 1.14, 0.022 * S],
        [0, 0.022 * S]
      ],
      16
    );
    const tumblerCoaster = makeMesh('tumbler_coaster', tumblerCoasterGeo, matBrass);
    tumblerCoaster.position.set(L.tumblerX, L.trayDeckY + 0.008 * S, L.tumblerZ);
    animGroup.add(tumblerCoaster);
    tumblerCoasterGeo.dispose();

    const tumblerY0 = L.trayDeckY + 0.026 * S;
    const tumblerBaseGeo = bakeConvexEdgeHighlight(
      makeFaceted(
        makeLatheProfile(
          [
            [0, 0],
            [L.rTumbler * 0.84, 0],
            [L.rTumbler * 0.92, 0.036 * S],
            [0, 0.036 * S]
          ],
          8
        )
      )
    );
    const tumblerBase = makeMesh('tumbler_crystal_base', tumblerBaseGeo, matCrystal, false);
    tumblerBase.position.set(L.tumblerX, tumblerY0, L.tumblerZ);
    animGroup.add(tumblerBase);
    tumblerBaseGeo.dispose();

    const tumblerGlassGeo = bakeConvexEdgeHighlight(
      makeFaceted(
        makeLatheProfile(
          [
            [0, 0.03 * S],
            [L.rTumbler * 0.92, 0.03 * S],
            [L.rTumbler * 1.0, 0.135 * S],
            [L.rTumbler * 1.04, 0.215 * S],
            [L.rTumbler * 0.92, 0.215 * S],
            [L.rTumbler * 0.84, 0.048 * S],
            [0, 0.048 * S]
          ],
          8
        )
      )
    );
    const tumblerGlass = markNamedPart(makeMesh('tumbler_crystal_glass', tumblerGlassGeo, matCrystal, false));
    tumblerGlass.position.set(L.tumblerX, tumblerY0, L.tumblerZ);
    animGroup.add(tumblerGlass);
    tumblerGlassGeo.dispose();

    const tumblerPourGeo = makeLatheProfile(
      [
        [0, 0.052 * S],
        [L.rTumbler * 0.78, 0.052 * S],
        [L.rTumbler * 0.83, 0.125 * S],
        [0, 0.128 * S]
      ],
      16
    );
    const tumblerPour = makeMesh('tumbler_liquor_pour', tumblerPourGeo, matLiquor);
    tumblerPour.position.set(L.tumblerX, tumblerY0, L.tumblerZ);
    animGroup.add(tumblerPour);
    tumblerPourGeo.dispose();

    const iceGeo = makeRoundedBox(0.054 * S, 0.054 * S, 0.054 * S, 0.011 * S, 2, 2.4);
    for (const [idx, ix, iy, iz] of [
      [1, -0.022, 0.118, -0.012],
      [2, 0.024, 0.124, 0.018]
    ]) {
      const ice = makeMesh(`tumbler_ice_cube_${idx}`, iceGeo, matIce, false);
      ice.position.set(L.tumblerX + ix * S, tumblerY0 + iy * S, L.tumblerZ + iz * S);
      ice.rotation.set(0.22 * idx + (rand() - 0.5) * 0.12, 0.55 * idx, -0.18 * idx);
      animGroup.add(ice);
    }
    iceGeo.dispose();
  } else {
    const coasterFootGeo = makeRoundedBox(0.056 * S, 0.018 * S, 0.056 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
      const ang = (i + 0.5) * (Math.PI * 0.5);
      const foot = makeMesh(`decanter_coaster_foot_${i + 1}`, coasterFootGeo, matRubber);
      foot.position.set(
        L.decanterX + Math.cos(ang) * L.rCoaster * 0.72,
        0.009 * S,
        Math.sin(ang) * L.rCoaster * 0.72
      );
      animGroup.add(foot);
    }
    coasterFootGeo.dispose();
  }

  const coasterBaseGeo = makeLatheProfile(
    [
      [0, 0],
      [L.rCoaster * 0.96, 0],
      [L.rCoaster, L.coasterH * 0.35],
      [L.rCoaster * 0.98, L.coasterH],
      [0, L.coasterH]
    ],
    20
  );
  const coasterBase = markNamedPart(makeMesh('decanter_coaster_base', coasterBaseGeo, matRubber));
  coasterBase.position.set(L.decanterX, L.coasterBotY, 0);
  animGroup.add(coasterBase);
  coasterBaseGeo.dispose();

  const coasterRimGeo = new THREE.TorusGeometry(L.rCoaster * 0.99, 0.012 * S, 8, 24);
  const coasterRim = makeMesh('decanter_coaster_rim', coasterRimGeo, matBrass);
  coasterRim.rotation.x = Math.PI * 0.5;
  coasterRim.position.set(L.decanterX, L.coasterTopY - 0.008 * S, 0);
  animGroup.add(coasterRim);
  coasterRimGeo.dispose();

  const coasterPadGeo = makeLatheProfile(
    [
      [0, 0],
      [L.rCoaster * 0.88, 0],
      [L.rCoaster * 0.86, 0.008 * S],
      [0, 0.008 * S]
    ],
    18
  );
  const coasterPad = makeMesh('decanter_coaster_pad', coasterPadGeo, matVelvet);
  coasterPad.position.set(L.decanterX, L.coasterTopY - 0.003 * S, 0);
  animGroup.add(coasterPad);
  coasterPadGeo.dispose();

  const uplightGeo = new THREE.TorusGeometry(L.rBase * 0.94, 0.008 * S, 8, 24);
  const uplightRing = markNamedPart(makeMesh('decanter_coaster_uplight', uplightGeo, matGlowCore, false));
  uplightRing.rotation.x = Math.PI * 0.5;
  uplightRing.position.set(L.decanterX, L.coasterTopY + 0.002 * S, 0);
  animGroup.add(uplightRing);
  uplightGeo.dispose();

  const puntGeo = bakeConvexEdgeHighlight(
    makeFaceted(
      makeLatheProfile(
        [
          [0, 0],
          [L.rBase * 0.94, 0],
          [L.rBase, 0.024 * S],
          [L.rBody * 0.94, 0.095 * S],
          [0, 0.095 * S]
        ],
        8
      )
    )
  );
  const puntMesh = markNamedPart(makeMesh('decanter_crystal_base', puntGeo, matCrystal, false));
  puntMesh.position.set(L.decanterX, L.decanterBaseY, 0);
  animGroup.add(puntMesh);
  puntGeo.dispose();

  const bodyGeo = bakeConvexEdgeHighlight(
    makeFaceted(
      makeLatheProfile(
        [
          [0, 0.08 * S],
          [L.rBody * 0.93, 0.08 * S],
          [L.rBody * 0.98, 0.18 * S],
          [L.rBody * 0.94, 0.28 * S],
          [L.rBody * 1.0, 0.41 * S],
          [L.rBody * 0.72, 0.505 * S],
          [L.rNeck * 1.12, 0.56 * S],
          [0, 0.56 * S]
        ],
        8
      )
    )
  );
  const bodyMesh = markNamedPart(makeMesh('decanter_crystal_body', bodyGeo, matCrystal, false));
  bodyMesh.position.set(L.decanterX, L.decanterBaseY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const liquorGeo = makeLatheProfile(
    [
      [0, 0.108 * S],
      [L.rBody * 0.78, 0.108 * S],
      [L.rBody * 0.83, 0.185 * S],
      [L.rBody * 0.79, 0.28 * S],
      [L.rBody * 0.84, 0.39 * S],
      [0, 0.39 * S]
    ],
    16
  );
  const liquorMesh = markNamedPart(makeMesh('decanter_liquor_core', liquorGeo, matLiquor));
  liquorMesh.position.set(L.decanterX, L.decanterBaseY, 0);
  animGroup.add(liquorMesh);
  liquorGeo.dispose();

  const meniscusGeo = new THREE.TorusGeometry(L.rBody * 0.815, 0.008 * S, 8, 20);
  const meniscusMesh = makeMesh('decanter_liquor_meniscus', meniscusGeo, matLiquor);
  meniscusMesh.rotation.x = Math.PI * 0.5;
  meniscusMesh.position.set(L.decanterX, L.decanterBaseY + 0.392 * S, 0);
  animGroup.add(meniscusMesh);
  meniscusGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(
    makeFaceted(
      makeBeveledExtrude(
        [
          [-0.015 * S, -0.155 * S],
          [0.015 * S, -0.155 * S],
          [0.022 * S, 0.0],
          [0.014 * S, 0.155 * S],
          [-0.014 * S, 0.155 * S],
          [-0.022 * S, 0.0]
        ],
        0.022 * S,
        0.006 * S,
        { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
      )
    )
  );
  for (let i = 0; i < 8; i++) {
    const phi = (i * Math.PI) / 4;
    const rib = makeMesh(`decanter_facet_rib_${i + 1}`, ribGeo, matCrystal, false);
    rib.position.set(
      L.decanterX + Math.sin(phi) * (L.rBody * 0.945),
      L.decanterBaseY + 0.275 * S,
      Math.cos(phi) * (L.rBody * 0.945)
    );
    rib.rotation.y = phi;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const neckGeo = bakeConvexEdgeHighlight(
    makeFaceted(
      makeLatheProfile(
        [
          [0, 0.545 * S],
          [L.rNeck * 1.15, 0.545 * S],
          [L.rNeck, 0.62 * S],
          [L.rNeck * 1.02, 0.742 * S],
          [0, 0.742 * S]
        ],
        12
      )
    )
  );
  const neckMesh = markNamedPart(makeMesh('decanter_crystal_neck', neckGeo, matCrystal, false));
  neckMesh.position.set(L.decanterX, L.decanterBaseY, 0);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const lipGeo = makeLatheProfile(
    [
      [0, 0.735 * S],
      [L.rNeck * 1.04, 0.735 * S],
      [L.rNeck * 1.32, 0.758 * S],
      [L.rNeck * 1.24, 0.778 * S],
      [L.rNeck * 0.84, 0.778 * S],
      [0, 0.758 * S]
    ],
    18
  );
  const lipMesh = markNamedPart(makeMesh('decanter_crystal_lip', lipGeo, matCrystal, false));
  lipMesh.position.set(L.decanterX, L.decanterBaseY, 0);
  animGroup.add(lipMesh);
  lipGeo.dispose();

  const collarGeo = makeLatheProfile(
    [
      [0, 0.608 * S],
      [L.rNeck * 1.16, 0.608 * S],
      [L.rNeck * 1.24, 0.622 * S],
      [L.rNeck * 1.2, 0.674 * S],
      [L.rNeck * 1.24, 0.688 * S],
      [L.rNeck * 1.14, 0.696 * S],
      [0, 0.696 * S]
    ],
    20
  );
  const collarMesh = markNamedPart(makeMesh('decanter_brass_collar', collarGeo, matBrass));
  collarMesh.position.set(L.decanterX, L.decanterBaseY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const phi = (i * Math.PI) / 3;
    const rivet = makeMesh(`decanter_collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(
      L.decanterX + Math.sin(phi) * (L.rNeck * 1.23),
      L.decanterBaseY + 0.65 * S,
      Math.cos(phi) * (L.rNeck * 1.23)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const rearHallmarkGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.056 * S, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.5)
  );
  const rearHallmark = makeMesh('decanter_rear_hallmark', rearHallmarkGeo, matBrass);
  rearHallmark.position.set(L.decanterX, L.decanterBaseY + 0.65 * S, -(L.rNeck * 1.21));
  animGroup.add(rearHallmark);
  rearHallmarkGeo.dispose();

  const tagY = L.decanterBaseY + 0.485 * S;
  const tagZ = L.rBody * 0.9;
  const tagGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(
      [
        [-0.068 * S, 0.042 * S],
        [0.068 * S, 0.042 * S],
        [0.078 * S, 0],
        [0.056 * S, -0.042 * S],
        [-0.056 * S, -0.042 * S],
        [-0.078 * S, 0]
      ],
      0.014 * S,
      0.004 * S,
      { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    )
  );
  const neckTag = markNamedPart(makeMesh('decanter_neck_tag', tagGeo, matBrass));
  neckTag.position.set(L.decanterX, tagY, tagZ);
  neckTag.rotation.x = -0.34;
  animGroup.add(neckTag);
  tagGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `decanter_tag_chain_${sx > 0 ? 'l' : 'r'}`,
      [L.decanterX + sx * 0.048 * S, L.decanterBaseY + 0.635 * S, L.rNeck * 1.08],
      [L.decanterX + sx * 0.054 * S, tagY + 0.032 * S, tagZ - 0.012 * S],
      0.0045 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
  }

  const matTagDecal = makeCanvasDecal('mat_decanter_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241910';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF3D1';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AGED 25Y', w * 0.5, h * 0.52, w - 34);
  }, {
    width: 256,
    height: 128,
    roughness: 0.3,
    metalness: 0.25,
    transparent: false
  });
  mountSurfaceDecal('decanter_neck_tag_face', neckTag, matTagDecal, [0.106 * S, 0.054 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const stopperPivot = markNamedPart(
    mountPivotAtLocal('stopper_pivot', animGroup, [L.decanterX, L.neckTopY, 0], {
      role: 'stopper_lift',
      kind: 'prismatic_slide',
      order: 'XYZ',
      axes: ['y'],
      rotationMode: 'linear',
      slideAxis: [0, 1, 0],
      limitsMeters: { y: [0, 0.16 * S] },
      defaultOpenRatio: stopperOpen
    })
  );
  const stopperOffset = makeOffsetGroup(stopperPivot, 'stopper_lift_offset', {
    rot: [0, 0, 0],
    pos: [0, L.stopperLift, 0]
  });

  const corkGeo = makeLatheProfile(
    [
      [0, -0.095 * S],
      [0.044 * S, -0.095 * S],
      [0.056 * S, 0.008 * S],
      [0, 0.008 * S]
    ],
    14
  );
  stopperOffset.add(markNamedPart(makeMesh('stopper_cork_plug', corkGeo, matCork)));
  corkGeo.dispose();

  const ferruleGeo = makeLatheProfile(
    [
      [0, -0.004 * S],
      [0.068 * S, -0.004 * S],
      [0.074 * S, 0.014 * S],
      [0.062 * S, 0.032 * S],
      [0, 0.032 * S]
    ],
    18
  );
  stopperOffset.add(markNamedPart(makeMesh('stopper_brass_ferrule', ferruleGeo, matBrass)));
  ferruleGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(
    makeFaceted(
      makeLatheProfile(
        [
          [0, 0.024 * S],
          [0.058 * S, 0.024 * S],
          [0.098 * S, 0.088 * S],
          [0.092 * S, 0.146 * S],
          [0.048 * S, 0.186 * S],
          [0, 0.186 * S]
        ],
        8
      )
    )
  );
  stopperOffset.add(markNamedPart(makeMesh('stopper_crystal_crown', crownGeo, matCrystal, false)));
  crownGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(
    makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))
  );
  const finialMesh = makeMesh('stopper_top_finial', finialGeo, matBrass);
  finialMesh.position.set(0, 0.198 * S, 0);
  stopperOffset.add(finialMesh);
  finialGeo.dispose();

  const corePivot = markNamedPart(
    mountPivotAtLocal('core_pivot', stopperOffset, [0, 0.106 * S, 0], {
      role: 'energy_core',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.003 * S, bobHz: 0.6 }
    })
  );
  const corePrismGeo = bakeConvexEdgeHighlight(
    makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))
  );
  corePivot.add(makeMesh('stopper_core_prism', corePrismGeo, matGlowCore, false));
  corePrismGeo.dispose();

  addSocket('label_anchor', animGroup, [L.decanterX, L.neckTopY + L.stopperLift + 0.30 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_crystal_decanter',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}