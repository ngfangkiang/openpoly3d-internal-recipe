// Asset: library_reading_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'library_reading_lamp',
  name: 'Library Reading Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'light_source', 'articulated_shade', 'customizable_colorway'],
  sceneTags: ['library', 'lamp', 'banker_lamp', 'reading', 'desk', 'lighting', 'study', 'vintage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    bulb_fx: 'Center of the Edison bulb filament inside the glass shade for dynamic light or glow VFX',
    tray_slot: 'Front desk base apron for small stationery or pickup props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_brass',
      options: ['emerald_brass', 'amber_bronze', 'cobalt_nickel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.56,
      step: 0.02
    },
    shadeTiltDeg: {
      type: 'number',
      group: 'state',
      default: 12,
      min: -25,
      max: 35,
      step: 5
    },
    hasPullChainAndPenTray: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Emerald Banker Lamp',
      values: {
        colorway: 'emerald_brass',
        accentColor: '',
        lampHeight: 0.44,
        shadeTiltDeg: 12,
        hasPullChainAndPenTray: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Study Lamp',
      values: {
        colorway: 'cobalt_nickel',
        accentColor: '',
        lampHeight: 0.36,
        shadeTiltDeg: 0,
        hasPullChainAndPenTray: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Archive Lamp',
      values: {
        colorway: 'amber_bronze',
        accentColor: '',
        lampHeight: 0.54,
        shadeTiltDeg: 20,
        hasPullChainAndPenTray: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Midnight Reading Glow',
      values: {
        colorway: 'emerald_brass',
        accentColor: '#FF9E2C',
        lampHeight: 0.46,
        shadeTiltDeg: 18,
        hasPullChainAndPenTray: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Tall Minimalist Lamp',
      values: {
        colorway: 'cobalt_nickel',
        accentColor: '#00E5FF',
        lampHeight: 0.52,
        shadeTiltDeg: -15,
        hasPullChainAndPenTray: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'antique_desk_globe',
    'stack_of_leather_books',
    'brass_inkwell_set',
    'reading_table_clock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_brass', 'amber_bronze', 'cobalt_nickel'], 'emerald_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 0.36, 0.56, 0.44);
  const shadeTiltDeg = clamp(options.shadeTiltDeg, -25, 35, 12);
  const hasPullChainAndPenTray = options.hasPullChainAndPenTray !== undefined
    ? Boolean(options.hasPullChainAndPenTray)
    : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, shadeTiltDeg, hasPullChainAndPenTray, nightMode, scale: scaleVal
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
    emerald_brass: {
      shade: '#1F7A4C',
      shadeNight: '#28A866',
      lining: '#FFF6E5',
      metal: '#D4A24C',
      metalDark: '#5C4426',
      wood: '#7A4528',
      felt: '#274C38',
      cord: '#3D2E24',
      bulb: '#FFAE42'
    },
    amber_bronze: {
      shade: '#C87828',
      shadeNight: '#E89B3C',
      lining: '#FFF3DA',
      metal: '#A67848',
      metalDark: '#473426',
      wood: '#5E3822',
      felt: '#4C2E22',
      cord: '#2F2520',
      bulb: '#FF9E2C'
    },
    cobalt_nickel: {
      shade: '#285CA8',
      shadeNight: '#3A7EE0',
      lining: '#F2F7FF',
      metal: '#B8C4D0',
      metalDark: '#434C58',
      wood: '#3A3E48',
      felt: '#26344C',
      cord: '#2D333D',
      bulb: '#FFE29A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_brass;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const baseW = 0.23 * S;
  const baseD = 0.175 * S;
  const feltH = 0.006 * S;
  const plinthH = 0.026 * S;
  const woodDeckH = 0.014 * S;
  const deckTopY = feltH + plinthH + woodDeckH - 0.004 * S;
  const stemZ = -baseD * 0.14;
  const shadeW = 0.29 * S;
  const shadeHalfW = shadeW * 0.5;
  const rShadeOut = 0.068 * S;
  const rShadeIn = 0.058 * S;
  const shadeDrop = 0.022 * S;
  const shadePivotY = totalH - rShadeOut - 0.014 * S;
  const shadePivotZ = 0.016 * S;
  const yokeBaseY = shadePivotY - 0.072 * S;
  const shadeTiltRad = (shadeTiltDeg * Math.PI) / 180;
  const rCord = 0.0055 * S;
  const rPen = 0.0055 * S;
  const rBead = 0.0045 * S;
  const rBulb = 0.024 * S;

  const L = strictLayout({
    S, totalH, baseW, baseD, feltH, plinthH, woodDeckH, deckTopY, stemZ,
    shadeW, shadeHalfW, rShadeOut, rShadeIn, shadeDrop,
    shadePivotY, shadePivotZ, yokeBaseY, shadeTiltRad,
    rCord, rPen, rBead, rBulb, hasPullChainAndPenTray
  });

  const matShadeOuter = makeMat('mat_lamp_shade_outer', 'primary_surface', {
    color: pal.shade,
    roughness: 0.14,
    metalness: 0.08,
    clearcoat: 0.72,
    clearcoatRoughness: 0.10,
    emissive: pal.shadeNight,
    emissiveIntensity: nightMode ? 0.26 : 0.0,
    dayEmissive: pal.shadeNight,
    dayEmissiveIntensity: 0.0,
    nightEmissive: pal.shadeNight,
    nightEmissiveIntensity: 0.26
  });
  const matShadeInner = makeMat('mat_lamp_shade_inner', 'secondary_trim', {
    color: pal.lining,
    roughness: 0.22,
    metalness: 0.04,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 0.55 : 0.04,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.04,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  const matMetal = makeMat('mat_lamp_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matMetalDark = makeMat('mat_lamp_metal_dark', 'secondary_trim', {
    color: pal.metalDark,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matFelt = makeMat('mat_lamp_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.90,
    metalness: 0.0,
    microKind: 'cloth'
  });
  const matCord = makeMat('mat_lamp_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matBulbGlass = makeMat('mat_lamp_bulb_glass', 'glass_clear', {
    color: '#FFF9EE',
    roughness: 0.09,
    metalness: 0.10,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 4
  });
  const matBulbCore = makeMat('mat_lamp_bulb_core', 'emissive_core', {
    color: bulbHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_lamp_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2A16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6BD68';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#A87D36';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#F5D68E';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCHIVE LIB. 1924', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.42 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_brass;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_lamp_shade_outer) {
      matByName.mat_lamp_shade_outer.color.set(p.shade);
      setDayEmissive(matByName.mat_lamp_shade_outer, p.shadeNight, 0.0);
      setNightEmissive(matByName.mat_lamp_shade_outer, p.shadeNight, 0.26);
    }
    if (matByName.mat_lamp_shade_inner) {
      matByName.mat_lamp_shade_inner.color.set(p.lining);
      setDayEmissive(matByName.mat_lamp_shade_inner, bHex, 0.04);
      setNightEmissive(matByName.mat_lamp_shade_inner, bHex, 0.55);
    }
    if (matByName.mat_lamp_metal) matByName.mat_lamp_metal.color.set(p.metal);
    if (matByName.mat_lamp_metal_dark) matByName.mat_lamp_metal_dark.color.set(p.metalDark);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_felt) matByName.mat_lamp_felt.color.set(p.felt);
    if (matByName.mat_lamp_cord) matByName.mat_lamp_cord.color.set(p.cord);
    if (matByName.mat_lamp_bulb_core) {
      matByName.mat_lamp_bulb_core.color.set(bHex);
      setDayEmissive(matByName.mat_lamp_bulb_core, bHex, 0.22);
      setNightEmissive(matByName.mat_lamp_bulb_core, bHex, 1.85);
    }
  });

  // ---- 1. Stepped Base Plinth, Wood Deck, Plaque, Dimmer & Rear Cord ----
  const feltGeo = makeRoundedBox(L.baseW * 0.96, L.feltH, L.baseD * 0.96, 0.004 * S, 1, 2.5);
  const feltMesh = makeMesh('lamp_felt_pad', feltGeo, matFelt);
  feltMesh.position.set(0, L.feltH * 0.5, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.012 * S, 2, 2.35, 0.93)
  );
  const plinthMesh = markNamedPart(makeMesh('lamp_base_plinth', plinthGeo, matMetal));
  plinthMesh.position.set(0, L.feltH + L.plinthH * 0.5 - 0.002 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const woodDeckGeo = makeRoundedBox(
    L.baseW * 0.85, L.woodDeckH, L.baseD * 0.80, 0.008 * S, 2, 2.4, 0.94
  );
  const woodDeckMesh = markNamedPart(makeMesh('lamp_base_wood_deck', woodDeckGeo, matWood));
  woodDeckMesh.position.set(0, L.feltH + L.plinthH + L.woodDeckH * 0.5 - 0.004 * S, 0);
  animGroup.add(woodDeckMesh);
  woodDeckGeo.dispose();

  const plaquePlateGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.088 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.8)
  );
  const plaquePlate = markNamedPart(makeMesh('lamp_front_plaque', plaquePlateGeo, matMetalDark));
  plaquePlate.position.set(0, L.feltH + L.plinthH * 0.48, L.baseD * 0.485);
  animGroup.add(plaquePlate);
  plaquePlateGeo.dispose();

  mountSurfaceDecal('lamp_plaque_decal', plaquePlate, matPlaqueDecal, [0.076 * S, 0.013 * S], {
    face: '+z',
    surfaceOffset: 0.0038 * S,
    parent: animGroup
  });

  // Asymmetric vintage rotary dimmer switch + pilot indicator jewel on right deck
  const dimmerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.016 * S, 0.006 * S],
    [0.011 * S, 0.009 * S],
    [0.013 * S, 0.017 * S],
    [0.011 * S, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(14, 10)));
  const dimmerKnob = markNamedPart(makeMesh('lamp_dimmer_knob', dimmerGeo, matMetalDark));
  dimmerKnob.position.set(-L.baseW * 0.30, L.deckTopY - 0.003 * S, L.stemZ + 0.022 * S);
  animGroup.add(dimmerKnob);
  dimmerGeo.dispose();

  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0065 * S, 0)));
  const pilotJewel = makeMesh('lamp_pilot_jewel', jewelGeo, matBulbCore, false);
  pilotJewel.position.set(-L.baseW * 0.30, L.deckTopY + 0.004 * S, L.stemZ + 0.044 * S);
  animGroup.add(pilotJewel);
  jewelGeo.dispose();

  // Rear brass strain-relief grommet + braided textile power cord (back-3/4 polish)
  const grommetGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.011 * S, 0.007 * S],
    [0.0075 * S, 0.014 * S],
    [0.0065 * S, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(10, 8));
  const grommetMesh = makeMesh('lamp_cord_grommet', grommetGeo, matMetalDark);
  grommetMesh.rotation.x = -Math.PI * 0.5;
  grommetMesh.position.set(0, L.feltH + L.plinthH * 0.45, -L.baseD * 0.48);
  animGroup.add(grommetMesh);
  grommetGeo.dispose();

  const cordY = L.rCord + 0.001 * S;
  const cordGeo = makeTaperedTube([
    [0, L.feltH + L.plinthH * 0.45, -L.baseD * 0.49],
    [0, cordY + 0.006 * S, -L.baseD * 0.62],
    [0.028 * S, cordY, -L.baseD * 0.78],
    [0.072 * S, cordY, -L.baseD * 0.86],
    [0.105 * S, cordY, -L.baseD * 0.76]
  ], L.rCord, lodSeg(16, 10), lodSeg(8, 6));
  const cordMesh = markNamedPart(makeMesh('lamp_power_cord', cordGeo, matCord));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // Optional front recessed pen tray + brass-and-wood fountain pen
  if (L.hasPullChainAndPenTray) {
    const trayW = L.baseW * 0.62;
    const trayH = 0.016 * S;
    const trayD = 0.040 * S;
    const trayZ = L.baseD * 0.22;
    const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.006 * S, 0.009 * S, 0.0025 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('lamp_pen_tray', trayGeo, matMetal));
    trayMesh.position.set(0, L.deckTopY + trayH * 0.5 - 0.004 * S, trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const linerGeo = makeRoundedBox(trayW - 0.016 * S, 0.003 * S, trayD - 0.016 * S, 0.001 * S, 1, 2.5);
    const linerMesh = makeMesh('lamp_pen_tray_liner', linerGeo, matFelt);
    linerMesh.position.set(0, L.deckTopY + 0.005 * S, trayZ);
    animGroup.add(linerMesh);
    linerGeo.dispose();

    const penY = L.deckTopY + 0.007 * S + L.rPen;
    const penBodyGeo = makeLatheProfile([
      [0, -0.048 * S],
      [L.rPen * 0.72, -0.044 * S],
      [L.rPen, -0.022 * S],
      [L.rPen * 0.96, 0.024 * S],
      [L.rPen * 0.78, 0.036 * S],
      [0, 0.036 * S]
    ], lodSeg(10, 8));
    const penBody = markNamedPart(makeMesh('lamp_fountain_pen', penBodyGeo, matWood));
    penBody.rotation.z = -Math.PI * 0.5;
    penBody.rotation.y = 0.05;
    penBody.position.set(-0.004 * S, penY, trayZ);
    animGroup.add(penBody);
    penBodyGeo.dispose();

    const penBandGeo = makeLatheProfile([
      [0, -0.005 * S],
      [L.rPen * 1.12, -0.005 * S],
      [L.rPen * 1.12, 0.005 * S],
      [0, 0.005 * S]
    ], lodSeg(10, 8));
    const penBand = makeMesh('lamp_fountain_pen_band', penBandGeo, matMetal);
    penBand.rotation.z = -Math.PI * 0.5;
    penBand.rotation.y = 0.05;
    penBand.position.set(0.016 * S, penY, trayZ - 0.001 * S);
    animGroup.add(penBand);
    penBandGeo.dispose();

    const penNibGeo = makeLatheProfile([
      [0, 0],
      [L.rPen * 0.74, 0],
      [L.rPen * 0.42, 0.012 * S],
      [0, 0.020 * S]
    ], lodSeg(8, 6));
    const penNib = makeMesh('lamp_fountain_pen_nib', penNibGeo, matMetal);
    penNib.rotation.z = -Math.PI * 0.5;
    penNib.rotation.y = 0.05;
    penNib.position.set(0.031 * S, penY, trayZ - 0.002 * S);
    animGroup.add(penNib);
    penNibGeo.dispose();
  }

  // ---- 2. Turned Brass Pedestal Column & Twin Swan-Neck Yoke Arms ----
  const colBotY = L.deckTopY - 0.006 * S;
  const colSpan = Math.max(0.12 * S, L.yokeBaseY - colBotY);
  const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.034 * S, 0],
    [0.034 * S, 0.010 * S],
    [0.026 * S, 0.018 * S],
    [0.020 * S, 0.028 * S],
    [0.015 * S, colSpan * 0.16],
    [0.019 * S, colSpan * 0.36],
    [0.014 * S, colSpan * 0.50],
    [0.022 * S, colSpan * 0.56],
    [0.014 * S, colSpan * 0.62],
    [0.012 * S, colSpan * 0.86],
    [0.018 * S, colSpan * 0.94],
    [0.016 * S, colSpan + 0.008 * S],
    [0, colSpan + 0.008 * S]
  ], lodSeg(16, 12)));
  const colMesh = markNamedPart(makeMesh('lamp_pedestal_column', colGeo, matMetal));
  colMesh.position.set(0, colBotY, L.stemZ);
  animGroup.add(colMesh);
  colGeo.dispose();

  const yokeHubGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.046 * S, 0.030 * S, 0.038 * S, 0.008 * S, 2, 2.4)
  );
  const yokeHub = markNamedPart(makeMesh('lamp_yoke_hub', yokeHubGeo, matMetalDark));
  yokeHub.position.set(0, L.yokeBaseY, L.stemZ);
  animGroup.add(yokeHub);
  yokeHubGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.008 * S, 0.008 * S],
    [0.014 * S, 0.018 * S],
    [0.007 * S, 0.028 * S],
    [0, 0.034 * S]
  ], lodSeg(12, 8)));
  const yokeFinial = makeMesh('lamp_yoke_finial', finialGeo, matMetal);
  yokeFinial.position.set(0, L.yokeBaseY + 0.012 * S, L.stemZ);
  animGroup.add(yokeFinial);
  finialGeo.dispose();

  const trunnionKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.010 * S, 0.008 * S],
    [0.016 * S, 0.012 * S],
    [0.016 * S, 0.020 * S],
    [0.011 * S, 0.024 * S],
    [0, 0.025 * S]
  ], lodSeg(14, 10)));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armX = sx * (L.shadeHalfW + 0.014 * S);
    const armGeo = makeTaperedTube([
      [sx * 0.012 * S, L.yokeBaseY, L.stemZ],
      [sx * (L.shadeHalfW * 0.56), L.yokeBaseY - 0.006 * S, L.stemZ + 0.008 * S],
      [armX + sx * 0.006 * S, L.yokeBaseY + 0.024 * S, L.shadePivotZ - 0.010 * S],
      [armX, L.shadePivotY, L.shadePivotZ]
    ], [0.009 * S, 0.008 * S, 0.0075 * S, 0.0085 * S], lodSeg(16, 10), lodSeg(10, 8));
    const armMesh = markNamedPart(makeMesh(`lamp_yoke_arm_${tag}`, armGeo, matMetal));
    animGroup.add(armMesh);
    armGeo.dispose();

    const knobMesh = markNamedPart(makeMesh(`lamp_trunnion_knob_${tag}`, trunnionKnobGeo, matMetal));
    knobMesh.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knobMesh.position.set(sx * (L.shadeHalfW + 0.006 * S), L.shadePivotY, L.shadePivotZ);
    animGroup.add(knobMesh);
  }
  trunnionKnobGeo.dispose();

  // ---- 3. Articulated Cased-Glass Banker Shade & Core Bulb ----
  const shadePivot = markNamedPart(mountPivotAtLocal('shade_pivot', animGroup, [0, L.shadePivotY, L.shadePivotZ], {
    role: 'shade_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 40] }
  }));
  const shadeTiltOffset = makeOffsetGroup(shadePivot, 'shade_tilt_offset', { rot: [L.shadeTiltRad, 0, 0] });

  // Build watertight hollow C-arch cross-section for outer cased glass shade
  const arcSegs = lodSeg(14, 10);
  const startAng = -0.22;
  const endAng = Math.PI + 0.22;
  const outerArchPts = [];
  for (let i = 0; i <= arcSegs; i++) {
    const a = startAng + (endAng - startAng) * (i / arcSegs);
    outerArchPts.push([Math.cos(a) * L.rShadeOut, Math.sin(a) * L.rShadeOut]);
  }
  for (let i = arcSegs; i >= 0; i--) {
    const a = startAng + (endAng - startAng) * (i / arcSegs);
    outerArchPts.push([Math.cos(a) * L.rShadeIn, Math.sin(a) * L.rShadeIn]);
  }

  const shadeOuterGeo = makeBeveledExtrude(outerArchPts, L.shadeW, 0.004 * S, {
    axis: 'x',
    cornerRadius: 0.002 * S,
    bevelSegments: 2
  });
  const shadeOuterMesh = markNamedPart(makeMesh('lamp_glass_shade', shadeOuterGeo, matShadeOuter));
  shadeOuterMesh.position.set(0, 0, 0);
  shadeTiltOffset.add(shadeOuterMesh);
  shadeOuterGeo.dispose();

  // Inner white milk-glass reflector lining (inset cleanly by 0.004*S to guarantee zero Z-fighting)
  const rLiningOut = L.rShadeIn - 0.003 * S;
  const rLiningIn = L.rShadeIn - 0.007 * S;
  const liningPts = [];
  for (let i = 0; i <= arcSegs; i++) {
    const a = startAng + 0.04 + (endAng - startAng - 0.08) * (i / arcSegs);
    liningPts.push([Math.cos(a) * rLiningOut, Math.sin(a) * rLiningOut]);
  }
  for (let i = arcSegs; i >= 0; i--) {
    const a = startAng + 0.04 + (endAng - startAng - 0.08) * (i / arcSegs);
    liningPts.push([Math.cos(a) * rLiningIn, Math.sin(a) * rLiningIn]);
  }
  const shadeLiningGeo = makeBeveledExtrude(liningPts, L.shadeW - 0.016 * S, 0.0015 * S, {
    axis: 'x',
    bevelSegments: 1
  });
  const shadeLiningMesh = makeMesh('lamp_shade_lining', shadeLiningGeo, matShadeInner, false);
  shadeTiltOffset.add(shadeLiningMesh);
  shadeLiningGeo.dispose();

  // Solid sculpted glass end caps + brass rosette mounting collars
  const capPts = [];
  for (let i = 0; i <= arcSegs; i++) {
    const a = startAng + (endAng - startAng) * (i / arcSegs);
    capPts.push([Math.cos(a) * (L.rShadeOut - 0.002 * S), Math.sin(a) * (L.rShadeOut - 0.002 * S)]);
  }
  const shadeCapGeo = makeBeveledExtrude(capPts, 0.010 * S, 0.003 * S, {
    axis: 'x',
    bevelSegments: 1
  });
  const rosetteGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.005 * S],
    [0.013 * S, 0.009 * S],
    [0, 0.009 * S]
  ], lodSeg(12, 8));

  const shadeCapMeshes = [];
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const capMesh = makeMesh(`lamp_shade_cap_${tag}`, shadeCapGeo, matShadeOuter);
    capMesh.position.set(sx * (L.shadeHalfW - 0.002 * S), 0, 0);
    shadeTiltOffset.add(capMesh);
    shadeCapMeshes.push(capMesh);

    const rosette = makeMesh(`lamp_shade_rosette_${tag}`, rosetteGeo, matMetal);
    rosette.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    rosette.position.set(sx * (L.shadeHalfW + 0.002 * S), 0, 0);
    shadeTiltOffset.add(rosette);
  }
  shadeCapGeo.dispose();
  rosetteGeo.dispose();

  // Top crown brass heat-vent rib + 3 decorative louvers (top-down view detail)
  const ventRibGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.shadeW * 0.56, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.6)
  );
  const ventRib = markNamedPart(makeMesh('lamp_shade_vent_rib', ventRibGeo, matMetal));
  ventRib.position.set(0, L.rShadeOut + 0.003 * S, 0);
  shadeTiltOffset.add(ventRib);
  ventRibGeo.dispose();

  const louverGeo = makeRoundedBox(0.028 * S, 0.005 * S, 0.014 * S, 0.0015 * S, 1, 2.5);
  for (const [idx, lx] of [[-0.044 * S], [0], [0.044 * S]].map((arr, i) => [i + 1, arr[0]])) {
    const louver = makeMesh(`lamp_shade_louver_${idx}`, louverGeo, matMetalDark);
    louver.position.set(lx, L.rShadeOut + 0.0085 * S, 0);
    shadeTiltOffset.add(louver);
  }
  louverGeo.dispose();

  // Interior brass socket bracket + Edison bulb socket + standard core_pivot
  const socketX = -0.055 * S;
  const socketY = 0.014 * S;
  makeStrutBetween(
    'lamp_socket_bridge',
    [-L.shadeHalfW + 0.004 * S, 0, 0],
    [socketX, socketY, 0],
    0.0055 * S,
    matMetalDark,
    { embed: 0.008 * S, parent: shadeTiltOffset }
  );

  const socketCupGeo = makeLatheProfile([
    [0, -0.016 * S],
    [0.016 * S, -0.016 * S],
    [0.018 * S, 0.004 * S],
    [0.015 * S, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(12, 8));
  const socketCup = markNamedPart(makeMesh('lamp_bulb_socket', socketCupGeo, matMetal));
  socketCup.rotation.z = -Math.PI * 0.5;
  socketCup.position.set(socketX, socketY, 0);
  shadeTiltOffset.add(socketCup);
  socketCupGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', shadeTiltOffset, [0.004 * S, socketY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y']
  }));

  const filamentGeo = makeTaperedTube([
    [-0.022 * S, 0, -0.004 * S],
    [0.010 * S, 0.006 * S, -0.004 * S],
    [0.016 * S, 0, 0],
    [0.010 * S, -0.006 * S, 0.004 * S],
    [-0.022 * S, 0, 0.004 * S]
  ], 0.0032 * S, lodSeg(12, 8), lodSeg(6, 5));
  const filamentMesh = markNamedPart(makeMesh('lamp_bulb_filament', filamentGeo, matBulbCore, false));
  corePivot.add(filamentMesh);
  filamentGeo.dispose();

  const bulbCoreGlowGeo = makeSmoothBlob(0.009 * S, {
    wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.5, scaleY: 0.85, scaleZ: 0.85, seed: 3
  });
  const bulbCoreGlow = makeMesh('lamp_bulb_glow_core', bulbCoreGlowGeo, matBulbCore, false);
  corePivot.add(bulbCoreGlow);
  bulbCoreGlowGeo.dispose();

  const bulbGlassGeo = makeLatheProfile([
    [0, -0.034 * S],
    [0.013 * S, -0.032 * S],
    [0.015 * S, -0.014 * S],
    [L.rBulb, 0.006 * S],
    [L.rBulb * 0.92, 0.024 * S],
    [L.rBulb * 0.52, 0.038 * S],
    [0, 0.042 * S]
  ], lodSeg(14, 10));
  const bulbGlassMesh = markNamedPart(makeMesh('lamp_bulb_glass', bulbGlassGeo, matBulbGlass, false));
  bulbGlassMesh.rotation.z = -Math.PI * 0.5;
  bulbGlassMesh.position.set(0.006 * S, 0, 0);
  corePivot.add(bulbGlassMesh);
  bulbGlassGeo.dispose();

  // ---- 4. Optional Dangling Brass Beaded Pull-Chain ----
  if (L.hasPullChainAndPenTray) {
    const pullChainPivot = markNamedPart(mountPivotAtLocal(
      'pull_chain_pivot',
      shadeTiltOffset,
      [socketX - 0.004 * S, socketY - 0.014 * S, 0.006 * S],
      {
        role: 'pull_chain_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-20, 20], z: [-20, 20] }
      }
    ));
    // Counter-rotate preview tilt so chain hangs vertically with gravity
    const chainHangOffset = makeOffsetGroup(pullChainPivot, 'pull_chain_hang_offset', { rot: [-L.shadeTiltRad, 0, 0] });

    const chainLen = Math.min(0.115 * S, Math.max(0.072 * S, (L.shadePivotY - L.deckTopY) * 0.34));
    makeStrutBetween(
      'lamp_chain_wire',
      [0, 0.004 * S, 0],
      [0, -chainLen, 0],
      0.0018 * S,
      matMetalDark,
      { embed: 0.004 * S, parent: chainHangOffset }
    );

    const beadGeo = new THREE.SphereGeometry(L.rBead, 8, 6);
    const beadCount = 6;
    for (let bi = 1; bi <= beadCount; bi++) {
      const bead = makeMesh(`lamp_chain_bead_${bi}`, beadGeo, matMetal);
      bead.position.set(0, -chainLen * (bi / (beadCount + 1)), 0);
      chainHangOffset.add(bead);
    }
    beadGeo.dispose();

    const acornGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.0055 * S, 0],
      [0.0085 * S, -0.006 * S],
      [0.009 * S, -0.014 * S],
      [0.0055 * S, -0.022 * S],
      [0, -0.027 * S]
    ], lodSeg(10, 8)));
    const acornMesh = markNamedPart(makeMesh('lamp_chain_acorn', acornGeo, matMetal));
    acornMesh.position.set(0, -chainLen, 0);
    chainHangOffset.add(acornMesh);
    acornGeo.dispose();
  }

  // ---- 5. Sockets & Analytical Colliders ----
  addSocket('bulb_fx', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('tray_slot', animGroup, [0, L.deckTopY + 0.012 * S, L.baseD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, woodDeckMesh, colMesh], {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shadeOuterMesh, ...shadeCapMeshes], {
    name: 'col_lamp_shade',
    type: 'box',
    parentNode: shadeTiltOffset,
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