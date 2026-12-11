// Asset: cast_iron_pan | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Stylized heavy-gauge cast-iron camp skillet with dual pour spouts, leather-wrapped handle,
// optional sizzling breakfast diorama, and forged tripod trivet over glowing embers.

export const meta = {
  id: 'cast_iron_pan',
  name: 'Cast Iron Skillet Pan',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.38,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cooking_station', 'heat_source', 'customizable_colorway'],
  sceneTags: ['camping', 'cookware', 'iron', 'pan', 'skillet', 'outdoor', 'campfire', 'food'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the skillet cooking surface for food items or steam VFX',
    top_stack: 'Rim-level top anchor for stacking lids or cookware',
    slot_1: 'Handle eyelet hanging anchor for camp hooks or kitchen racks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'seasoned_iron',
      options: ['seasoned_iron', 'copper_clad', 'enamel_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasSizzlingMeal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCampTrivet: {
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
      min: 0.8,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Campfire Cast Iron Skillet',
      values: {
        colorway: 'seasoned_iron',
        accentColor: '',
        panDiameter: 0.34,
        hasSizzlingMeal: true,
        hasCampTrivet: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Bare Mini Skillet',
      values: {
        colorway: 'seasoned_iron',
        accentColor: '',
        panDiameter: 0.28,
        hasSizzlingMeal: false,
        hasCampTrivet: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Copper Camp Feast',
      values: {
        colorway: 'copper_clad',
        accentColor: '',
        panDiameter: 0.44,
        hasSizzlingMeal: true,
        hasCampTrivet: true,
        nightMode: false,
        scale: 1.35
      }
    },
    night_or_state: {
      label: 'Glowing Night Embers',
      values: {
        colorway: 'seasoned_iron',
        accentColor: '#FF7A1A',
        panDiameter: 0.36,
        hasSizzlingMeal: true,
        hasCampTrivet: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Crimson Enamel Hearth Pan',
      values: {
        colorway: 'enamel_crimson',
        accentColor: '',
        panDiameter: 0.38,
        hasSizzlingMeal: false,
        hasCampTrivet: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'camp_cast_iron_kettle',
    'wooden_cutting_board_set',
    'forged_camp_tripod_grill',
    'enamel_camp_mug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['seasoned_iron', 'copper_clad', 'enamel_crimson'], 'seasoned_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panDiameter = clamp(options.panDiameter, 0.28, 0.44, 0.34);
  const hasSizzlingMeal = options.hasSizzlingMeal !== undefined ? Boolean(options.hasSizzlingMeal) : true;
  const hasCampTrivet = options.hasCampTrivet !== undefined ? Boolean(options.hasCampTrivet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, panDiameter, hasSizzlingMeal, hasCampTrivet, nightMode, scale: scaleVal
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
    seasoned_iron: {
      outer: '#2E333B',
      inner: '#20242A',
      hardware: '#D4A24C',
      leather: '#8C4E2B',
      trivet: '#3A414A',
      ember: '#FF9E2C'
    },
    copper_clad: {
      outer: '#B86B43',
      inner: '#2A2F36',
      hardware: '#E2B659',
      leather: '#5A3A22',
      trivet: '#353B44',
      ember: '#FF8A2B'
    },
    enamel_crimson: {
      outer: '#B5303B',
      inner: '#E8DFCE',
      hardware: '#B8C4D0',
      leather: '#9C6B3F',
      trivet: '#323840',
      ember: '#FF6E3A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.seasoned_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rTop = (panDiameter * 0.5) * S;
  const rBottom = rTop * 0.82;
  const wallH = Math.max(0.056 * S, panDiameter * 0.19 * S);
  const wallT = 0.011 * S;
  const floorT = 0.014 * S;
  const rInner = rBottom - wallT - 0.012 * S;
  const trivetH = hasCampTrivet ? 0.088 * S : 0;
  const panBaseY = trivetH;
  const handleLen = Math.max(0.18 * S, panDiameter * 0.58 * S);
  const handleW = 0.044 * S;
  const handleT = 0.012 * S;
  const handleTilt = -0.14;
  const helperHalfW = rTop * 0.28;
  const helperDepth = 0.044 * S;

  const L = strictLayout({
    S, rTop, rBottom, wallH, wallT, floorT, rInner,
    trivetH, panBaseY, handleLen, handleW, handleT, handleTilt,
    helperHalfW, helperDepth
  });

  const isEnamel = colorway === 'enamel_crimson';
  const matOuter = makeMat('mat_pan_outer', 'metal_hardware', {
    color: pal.outer,
    roughness: isEnamel ? 0.22 : 0.44,
    metalness: isEnamel ? 0.14 : 0.54,
    hdrMetalness: isEnamel ? 0.22 : 0.84,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matInner = makeMat('mat_pan_inner', 'primary_surface', {
    color: pal.inner,
    roughness: isEnamel ? 0.30 : 0.28,
    metalness: isEnamel ? 0.06 : 0.36,
    hdrMetalness: isEnamel ? 0.10 : 0.60,
    aoBottom: 0.72,
    aoTop: 1.0
  });
  const matHardware = makeMat('mat_pan_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_pan_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'leather'
  });
  const matTrivet = makeMat('mat_pan_trivet', 'metal_hardware', {
    color: pal.trivet,
    roughness: 0.52,
    metalness: 0.50,
    hdrMetalness: 0.78,
    microKind: 'metal'
  });
  const matCharcoal = makeMat('mat_pan_charcoal', 'stone_mineral', {
    color: '#2A282B',
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matEmber = makeMat('mat_pan_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.42,
    metalness: 0.04,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.36,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.36,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matEggWhite = makeMat('mat_meal_egg_white', 'organic_skin', { color: '#FFF6E5', roughness: 0.22, metalness: 0.02 });
  const matEggYolk = makeMat('mat_meal_egg_yolk', 'organic_skin', { color: '#FFB020', roughness: 0.14, metalness: 0.04 });
  const matBacon = makeMat('mat_meal_bacon', 'organic_skin', { color: '#A63A2B', roughness: 0.34, metalness: 0.04 });
  const matButter = makeMat('mat_meal_butter', 'organic_skin', { color: '#FFE27A', roughness: 0.18, metalness: 0.02 });
  const matTomato = makeMat('mat_meal_tomato', 'organic_skin', { color: '#D93829', roughness: 0.16, metalness: 0.02 });
  const matHerb = makeMat('mat_meal_herb', 'cloth_accent', { color: '#3B8C5A', roughness: 0.68, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.seasoned_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    const enamel = applied.colorway === 'enamel_crimson';
    if (matByName.mat_pan_outer) {
      matByName.mat_pan_outer.color.set(p.outer);
      setBasePbr(matByName.mat_pan_outer, {
        roughness: enamel ? 0.22 : 0.44,
        metalness: enamel ? 0.14 : 0.54,
        hdrMetalness: enamel ? 0.22 : 0.84
      });
    }
    if (matByName.mat_pan_inner) {
      matByName.mat_pan_inner.color.set(p.inner);
      setBasePbr(matByName.mat_pan_inner, {
        roughness: enamel ? 0.30 : 0.28,
        metalness: enamel ? 0.06 : 0.36,
        hdrMetalness: enamel ? 0.10 : 0.60
      });
    }
    if (matByName.mat_pan_hardware) matByName.mat_pan_hardware.color.set(p.hardware);
    if (matByName.mat_pan_leather) matByName.mat_pan_leather.color.set(p.leather);
    if (matByName.mat_pan_trivet) matByName.mat_pan_trivet.color.set(p.trivet);
    if (matByName.mat_pan_ember) {
      matByName.mat_pan_ember.color.set(eHex);
      setDayEmissive(matByName.mat_pan_ember, eHex, 0.36);
      setNightEmissive(matByName.mat_pan_ember, eHex, 1.55);
    }
  });

  // 1. Primary Skillet Basin (Watertight Cast-Iron Lathe Solid)
  const basinProfile = [
    [0, 0],
    [L.rBottom * 0.72, 0],
    [L.rBottom * 0.76, 0.004 * S],
    [L.rBottom * 0.88, 0.004 * S],
    [L.rBottom * 0.91, 0],
    [L.rBottom, 0],
    [L.rBottom + 0.011 * S, 0.007 * S],
    [L.rBottom + 0.020 * S, 0.020 * S],
    [L.rTop - 0.004 * S, L.wallH - 0.008 * S],
    [L.rTop + 0.006 * S, L.wallH - 0.001 * S],
    [L.rTop + 0.005 * S, L.wallH + 0.005 * S],
    [L.rTop - 0.004 * S, L.wallH + 0.006 * S],
    [L.rTop - L.wallT, L.wallH - 0.003 * S],
    [L.rBottom - L.wallT + 0.014 * S, L.floorT + 0.015 * S],
    [L.rBottom - L.wallT, L.floorT + 0.004 * S],
    [L.rBottom - L.wallT - 0.010 * S, L.floorT],
    [0, L.floorT]
  ];
  const basinGeo = makeLatheProfile(basinProfile, lodSeg(36, 20), null, 42);
  const basinMesh = markNamedPart(makeMesh('pan_basin', basinGeo, matOuter));
  basinMesh.position.set(0, L.panBaseY, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Inner seasoned cooking floor liner (stepped 2mm proud of floorT with zero Z-fighting)
  const floorLinerProfile = [
    [0, 0],
    [L.rInner + 0.008 * S, 0],
    [L.rInner + 0.012 * S, 0.003 * S],
    [L.rInner + 0.004 * S, 0.004 * S],
    [0, 0.004 * S]
  ];
  const floorLinerGeo = makeLatheProfile(floorLinerProfile, lodSeg(32, 18));
  const floorLiner = markNamedPart(makeMesh('pan_floor_sear', floorLinerGeo, matInner));
  floorLiner.position.set(0, L.panBaseY + L.floorT - 0.001 * S, 0);
  animGroup.add(floorLiner);
  floorLinerGeo.dispose();

  // Underside heat-ring accent collar
  const heatRingGeo = new THREE.TorusGeometry(L.rBottom * 0.82, 0.0045 * S, 8, lodSeg(32, 16));
  const heatRing = makeMesh('pan_heat_ring_ridge', heatRingGeo, matTrivet);
  heatRing.rotation.x = Math.PI * 0.5;
  heatRing.position.set(0, L.panBaseY + 0.003 * S, 0);
  animGroup.add(heatRing);
  heatRingGeo.dispose();

  // 2. Dual Sculpted Pour Spouts (+X and -X)
  const spoutPts = [
    [-0.032 * S, -0.010 * S],
    [0.032 * S, -0.010 * S],
    [0.022 * S, 0.026 * S],
    [0.0, 0.034 * S],
    [-0.022 * S, 0.026 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, 0.015 * S, 0.004 * S, {
    axis: 'y',
    cornerRadius: 0.006 * S,
    bevelSegments: 2
  }));
  const rimBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.042 * S, 0.005 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const spout = markNamedPart(makeMesh(`pan_spout_${tag}`, spoutGeo, matOuter));
    spout.position.set(sx * (L.rTop - 0.004 * S), L.panBaseY + L.wallH - 0.004 * S, 0);
    spout.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    spout.rotation.z = sx * -0.16;
    animGroup.add(spout);

    const boss = makeMesh(`pan_rim_collar_${tag}`, rimBossGeo, matTrivet);
    boss.position.set(sx * (L.rTop - 0.006 * S), L.panBaseY + L.wallH * 0.62, 0);
    animGroup.add(boss);
  }
  spoutGeo.dispose();
  rimBossGeo.dispose();

  // 3. Long Ergonomic Cast-Iron Handle (+Z) with Hanging Eyelet, Leather Sleeve & Brass Ring
  const hLen = L.handleLen;
  const hW0 = L.handleW * 0.54;
  const hWMid = L.handleW * 0.42;
  const hWEnd = L.handleW * 0.52;
  const handleOutline = [
    [-hW0, -0.014 * S],
    [hW0, -0.014 * S],
    [hWMid, hLen * 0.34],
    [hWEnd, hLen * 0.86],
    [hWEnd * 0.55, hLen],
    [-hWEnd * 0.55, hLen],
    [-hWEnd, hLen * 0.86],
    [-hWMid, hLen * 0.34]
  ];
  const eyeZ = hLen * 0.84;
  const eyeRx = 0.009 * S;
  const eyeRz = 0.016 * S;
  const eyeletHole = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    eyeletHole.push([Math.cos(a) * eyeRx, eyeZ + Math.sin(a) * eyeRz]);
  }
  const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(handleOutline, L.handleT, 0.0035 * S, {
    axis: 'y',
    cornerRadius: 0.008 * S,
    bevelSegments: 2,
    holes: [eyeletHole]
  }));
  const handleStartZ = L.rTop - 0.010 * S;
  const handleStartY = L.panBaseY + L.wallH - 0.006 * S;
  const handleShaft = markNamedPart(makeMesh('pan_handle_shaft', handleGeo, matOuter));
  handleShaft.position.set(0, handleStartY, handleStartZ);
  handleShaft.rotation.x = L.handleTilt;
  animGroup.add(handleShaft);
  handleGeo.dispose();

  // Gusseted neck brace under handle root
  const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleW * 0.88, 0.022 * S, 0.044 * S, 0.006 * S, 2, 2.3));
  const handleNeck = markNamedPart(makeMesh('pan_handle_neck', neckGeo, matOuter));
  handleNeck.position.set(0, handleStartY - 0.011 * S, handleStartZ + 0.014 * S);
  handleNeck.rotation.x = L.handleTilt * 0.6;
  animGroup.add(handleNeck);
  neckGeo.dispose();

  // Raised ergonomic thumb rest on handle shoulder
  const thumbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleW * 0.54, 0.008 * S, 0.032 * S, 0.003 * S, 2, 2.2));
  const thumbRest = makeMesh('pan_thumb_rest', thumbGeo, matTrivet);
  thumbRest.position.set(0, handleStartY + L.handleT * 0.62 + Math.sin(-L.handleTilt) * 0.024 * S, handleStartZ + 0.026 * S);
  thumbRest.rotation.x = L.handleTilt;
  animGroup.add(thumbRest);
  thumbGeo.dispose();

  // Stitched leather heat-guard sleeve wrapped around middle handle section
  const sleeveLen = hLen * 0.44;
  const sleeveZLocal = hLen * 0.46;
  const sleeveGeo = makeRoundedBox(L.handleW * 1.12, L.handleT + 0.012 * S, sleeveLen, 0.008 * S, 2, 2.2);
  const handleSleeve = markNamedPart(makeMesh('pan_handle_sleeve', sleeveGeo, matLeather));
  handleSleeve.position.set(
    0,
    handleStartY + Math.sin(-L.handleTilt) * sleeveZLocal,
    handleStartZ + Math.cos(-L.handleTilt) * sleeveZLocal
  );
  handleSleeve.rotation.x = L.handleTilt;
  animGroup.add(handleSleeve);
  sleeveGeo.dispose();

  // Twin brass rivets pinning the leather sleeve collar
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const [rIdx, rx] of [[1, -L.handleW * 0.28], [2, L.handleW * 0.28]]) {
    const rivetZ = hLen * 0.29;
    const rivet = makeMesh(`pan_handle_rivet_${rIdx}`, rivetGeo, matHardware);
    rivet.position.set(
      rx,
      handleStartY + Math.sin(-L.handleTilt) * rivetZ + (L.handleT * 0.5 + 0.006 * S),
      handleStartZ + Math.cos(-L.handleTilt) * rivetZ
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // Forged brass hanging ring threaded through the handle eyelet
  const ringZWorld = handleStartZ + Math.cos(-L.handleTilt) * (eyeZ + 0.016 * S);
  const ringYWorld = handleStartY + Math.sin(-L.handleTilt) * (eyeZ + 0.016 * S);
  const hangRingGeo = new THREE.TorusGeometry(0.018 * S, 0.004 * S, 8, 18);
  const hangRing = markNamedPart(makeMesh('pan_handle_ring', hangRingGeo, matHardware));
  hangRing.position.set(0, ringYWorld, ringZWorld);
  hangRing.rotation.x = Math.PI * 0.5 + L.handleTilt;
  animGroup.add(hangRing);
  hangRingGeo.dispose();

  // Foundry Stamp Decal on Leather Sleeve Top
  const matFoundryDecal = makeCanvasDecal('mat_pan_foundry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2B18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAST IRON', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('NO. 8', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.08 });
  mountSurfaceDecal('pan_foundry_stamp', handleSleeve, matFoundryDecal, [L.handleW * 0.78, sleeveLen * 0.55], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 4. Opposite Helper Loop Handle (-Z)
  const helperY = L.panBaseY + L.wallH - 0.006 * S;
  const helperCurve = [
    [-L.helperHalfW, helperY, -(L.rTop - 0.008 * S)],
    [-L.helperHalfW * 0.92, helperY + 0.004 * S, -(L.rTop + L.helperDepth * 0.78)],
    [0, helperY + 0.006 * S, -(L.rTop + L.helperDepth)],
    [L.helperHalfW * 0.92, helperY + 0.004 * S, -(L.rTop + L.helperDepth * 0.78)],
    [L.helperHalfW, helperY, -(L.rTop - 0.008 * S)]
  ];
  const helperBarGeo = makeTaperedTube(helperCurve, 0.0085 * S, lodSeg(18, 10), 10, {
    profile: 'round',
    capEnds: true
  });
  const helperBar = markNamedPart(makeMesh('pan_helper_bar', helperBarGeo, matOuter));
  animGroup.add(helperBar);
  helperBarGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `pan_helper_lug_${tag}`,
      [sx * L.helperHalfW, helperY - 0.002 * S, -(L.rTop - 0.012 * S)],
      [sx * L.helperHalfW * 0.95, helperY + 0.002 * S, -(L.rTop + L.helperDepth * 0.45)],
      0.009 * S,
      matOuter,
      { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 5. Optional Sizzling Camp Breakfast Diorama
  if (hasSizzlingMeal) {
    const mealY = L.panBaseY + L.floorT + 0.003 * S;
    const rEgg = Math.min(0.044 * S, L.rInner * 0.38);
    const rYolk = rEgg * 0.44;
    const eggWhiteGeo = makeSmoothBlob(rEgg, {
      wSeg: 14, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.15, scaleY: 0.16, scaleZ: 0.95, seed: 11
    });
    const eggYolkGeo = new THREE.SphereGeometry(rYolk, 14, 10);

    const eggPositions = [
      [1, -L.rInner * 0.34, -L.rInner * 0.24, 0.3],
      [2, L.rInner * 0.32, -L.rInner * 0.14, -0.5]
    ];
    for (const [idx, ex, ez, rotY] of eggPositions) {
      const ew = markNamedPart(makeMesh(`meal_egg_white_${idx}`, eggWhiteGeo, matEggWhite));
      ew.position.set(ex, mealY + 0.003 * S, ez);
      ew.rotation.y = rotY;
      animGroup.add(ew);

      const ey = makeMesh(`meal_egg_yolk_${idx}`, eggYolkGeo, matEggYolk);
      ey.scale.set(1.0, 0.62, 1.0);
      ey.position.set(ex + (idx === 1 ? 0.004 * S : -0.005 * S), mealY + 0.008 * S, ez + 0.003 * S);
      animGroup.add(ey);
    }
    eggWhiteGeo.dispose();
    eggYolkGeo.dispose();

    // Two wavy sizzling bacon strips
    for (let b = 0; b < 2; b++) {
      const bz = L.rInner * (0.28 + b * 0.24);
      const bSpan = L.rInner * 0.64;
      const baconPts = [
        [-bSpan, mealY + 0.005 * S, bz - 0.006 * S],
        [-bSpan * 0.45, mealY + 0.011 * S, bz + 0.008 * S],
        [0, mealY + 0.005 * S, bz - 0.005 * S],
        [bSpan * 0.48, mealY + 0.012 * S, bz + 0.007 * S],
        [bSpan, mealY + 0.006 * S, bz - 0.004 * S]
      ];
      const baconGeo = makeTaperedTube(baconPts, 0.015 * S, 16, 8, {
        profile: 'ribbon',
        aspect: 0.24,
        normalHint: [0, 1, 0],
        capEnds: true
      });
      const bacon = markNamedPart(makeMesh(`meal_bacon_${b + 1}`, baconGeo, matBacon));
      animGroup.add(bacon);
      baconGeo.dispose();
    }

    // Melting butter pat
    const butterGeo = makeRoundedBox(0.028 * S, 0.011 * S, 0.026 * S, 0.0035 * S, 2, 2.2);
    const butter = markNamedPart(makeMesh('meal_butter_pat', butterGeo, matButter));
    butter.position.set(0.005 * S, mealY + 0.006 * S, -L.rInner * 0.02);
    butter.rotation.set(0.04, 0.42, -0.05);
    animGroup.add(butter);
    butterGeo.dispose();

    // Two blistered cherry tomatoes
    const rTom = 0.016 * S;
    const tomGeo = new THREE.SphereGeometry(rTom, 12, 10);
    for (const [tIdx, tx, tz] of [[1, -L.rInner * 0.48, L.rInner * 0.14], [2, -L.rInner * 0.30, L.rInner * 0.04]]) {
      const tom = makeMesh(`meal_tomato_${tIdx}`, tomGeo, matTomato);
      tom.scale.set(1.06, 0.88, 1.0);
      tom.position.set(tx, mealY + rTom * 0.82, tz);
      animGroup.add(tom);
    }
    tomGeo.dispose();

    // Fresh rosemary herb sprig
    const stemPts = [
      [L.rInner * 0.10, mealY + 0.009 * S, -L.rInner * 0.46],
      [L.rInner * 0.28, mealY + 0.013 * S, -L.rInner * 0.36],
      [L.rInner * 0.46, mealY + 0.015 * S, -L.rInner * 0.22]
    ];
    const stemGeo = makeTaperedTube(stemPts, 0.0026 * S, 8, 6, { capEnds: true });
    animGroup.add(makeMesh('meal_herb_stem', stemGeo, matHerb));
    stemGeo.dispose();

    const leafGeo = makeRoundedBox(0.016 * S, 0.003 * S, 0.006 * S, 0.0012 * S, 1, 2.4);
    for (let li = 0; li < 4; li++) {
      const t = 0.2 + li * 0.22;
      const lx = L.rInner * (0.10 + 0.36 * t);
      const lz = L.rInner * (-0.46 + 0.24 * t);
      const leaf = makeMesh(`meal_herb_leaf_${li + 1}`, leafGeo, matHerb);
      leaf.position.set(lx, mealY + 0.012 * S + t * 0.004 * S, lz);
      leaf.rotation.set(0.15, (li % 2 === 0 ? 0.65 : -0.85), 0.12);
      animGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  // 6. Optional Forged Iron Camp Tripod Trivet & Glowing Embers
  if (hasCampTrivet) {
    const rTrivet = L.rBottom * 0.86;
    const ringY = L.trivetH - 0.007 * S;
    const trivetRingGeo = new THREE.TorusGeometry(rTrivet, 0.0095 * S, 10, lodSeg(30, 16));
    const trivetRing = markNamedPart(makeMesh('trivet_ring', trivetRingGeo, matTrivet));
    trivetRing.rotation.x = Math.PI * 0.5;
    trivetRing.position.set(0, ringY, 0);
    animGroup.add(trivetRing);
    trivetRingGeo.dispose();

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.011 * S, 0.032 * S, 0.004 * S, 1, 2.6));
    for (let k = 0; k < 3; k++) {
      const ang = (k / 3) * Math.PI * 2 + Math.PI / 6;
      const c = Math.cos(ang);
      const sn = Math.sin(ang);
      const topX = c * rTrivet;
      const topZ = sn * rTrivet;
      const botX = c * (rTrivet + 0.034 * S);
      const botZ = sn * (rTrivet + 0.034 * S);

      makeStrutBetween(
        `trivet_leg_${k + 1}`,
        [topX, ringY, topZ],
        [botX, 0.008 * S, botZ],
        [0.0085 * S, 0.007 * S],
        matTrivet,
        { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
      );

      const footPad = makeMesh(`trivet_foot_${k + 1}`, footPadGeo, matTrivet);
      footPad.position.set(botX, 0.0055 * S, botZ);
      footPad.rotation.y = -ang;
      animGroup.add(footPad);

      makeStrutBetween(
        `trivet_crossbar_${k + 1}`,
        [topX, ringY - 0.004 * S, topZ],
        [0, ringY - 0.006 * S, 0],
        0.0055 * S,
        matTrivet,
        { embed: 0.005 * S, radialSeg: 6, parent: animGroup }
      );
    }
    footPadGeo.dispose();

    // Matte charcoal ash bed seated on floor under the trivet
    const bedGeo = makeSmoothBlob(rTrivet * 0.62, {
      wSeg: 14, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.08, scaleY: 0.24, scaleZ: 1.02, seed: 23
    });
    const emberBed = markNamedPart(makeMesh('ember_bed', bedGeo, matCharcoal));
    emberBed.position.set(0, 0.014 * S, 0);
    animGroup.add(emberBed);
    bedGeo.dispose();

    // 5 Faceted glowing embers nested into the charcoal mound
    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.022 * S, 0)));
    const coalCoords = [
      [1, 0, 0.022, 0, 1.15],
      [2, -0.044, 0.018, 0.026, 0.92],
      [3, 0.042, 0.019, 0.020, 0.96],
      [4, -0.022, 0.017, -0.042, 0.88],
      [5, 0.032, 0.016, -0.034, 0.85]
    ];
    for (const [ci, cx, cy, cz, cs] of coalCoords) {
      const coal = makeMesh(`ember_coal_${ci}`, coalGeo, matEmber, false);
      coal.position.set(cx * S, cy * S, cz * S);
      coal.scale.set(cs * 1.1, cs * 0.72, cs);
      coal.rotation.set(rand() * 1.4, rand() * 3.1, rand() * 1.2);
      animGroup.add(coal);
    }
    coalGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.panBaseY + L.floorT + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.panBaseY + L.wallH + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, ringYWorld, ringZWorld], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_pan_body',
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