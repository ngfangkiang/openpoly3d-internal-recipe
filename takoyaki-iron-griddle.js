// Asset: takoyaki_iron_griddle | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Portable Japanese cast-iron takoyaki griddle with 12 hemispherical wells,
// gas burner stove chassis, brass heat dial, hinoki side handles, and sizzling takoyaki batch.

export const meta = {
  id: 'takoyaki_iron_griddle',
  name: 'Takoyaki Iron Griddle',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_prop', 'cooking_griddle', 'customizable_colorway'],
  sceneTags: ['takoyaki', 'griddle', 'iron', 'japanese', 'street_food', 'culinary', 'food', 'vinyl_chibi'],
  region: ['japan'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for carrying or inspecting the takoyaki griddle',
    top_stack: 'Top center of the cast-iron plate for steam VFX or garnish props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'osaka_yatai',
      options: ['osaka_yatai', 'kyoto_hinoki', 'copper_festival']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.58,
      step: 0.05
    },
    hasTakoyakiBatch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideHandlesAndTray: {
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
      label: 'Osaka Yatai Griddle',
      values: {
        colorway: 'osaka_yatai',
        accentColor: '',
        plateWidth: 0.48,
        hasTakoyakiBatch: true,
        hasSideHandlesAndTray: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Empty Cast Pan',
      values: {
        colorway: 'kyoto_hinoki',
        accentColor: '',
        plateWidth: 0.38,
        hasTakoyakiBatch: false,
        hasSideHandlesAndTray: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Festival Grand Griddle',
      values: {
        colorway: 'copper_festival',
        accentColor: '',
        plateWidth: 0.58,
        hasTakoyakiBatch: true,
        hasSideHandlesAndTray: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Night Market Sizzle',
      values: {
        colorway: 'osaka_yatai',
        accentColor: '#FF6B1A',
        plateWidth: 0.50,
        hasTakoyakiBatch: true,
        hasSideHandlesAndTray: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Bare Seasoned Griddle',
      values: {
        colorway: 'kyoto_hinoki',
        accentColor: '#FF9E2C',
        plateWidth: 0.52,
        hasTakoyakiBatch: false,
        hasSideHandlesAndTray: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'wooden_takoyaki_boat',
    'japanese_ramen_bowl',
    'brass_oil_brusher_pot',
    'festival_yakitori_skewer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['osaka_yatai', 'kyoto_hinoki', 'copper_festival'], 'osaka_yatai');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateWidth = clamp(options.plateWidth, 0.38, 0.58, 0.48);
  const hasTakoyakiBatch = options.hasTakoyakiBatch !== undefined ? Boolean(options.hasTakoyakiBatch) : true;
  const hasSideHandlesAndTray = options.hasSideHandlesAndTray !== undefined ? Boolean(options.hasSideHandlesAndTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    plateWidth,
    hasTakoyakiBatch,
    hasSideHandlesAndTray,
    nightMode,
    scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: 'rare'
  });

  const PALETTES = {
    osaka_yatai: {
      chassis: '#B8332A',
      iron: '#30353D',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      wood: '#A67546',
      ember: '#FF8A24'
    },
    kyoto_hinoki: {
      chassis: '#4C5663',
      iron: '#2B3038',
      steel: '#C4CCD4',
      brass: '#C89B4B',
      wood: '#C29560',
      ember: '#FF9E2C'
    },
    copper_festival: {
      chassis: '#A95532',
      iron: '#363A42',
      steel: '#D8C5B0',
      brass: '#E2B24E',
      wood: '#7D4E2B',
      ember: '#FF6B1A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.osaka_yatai;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const pW = plateWidth * S;
  const pD = plateWidth * 0.74 * S;
  const footH = 0.022 * S;
  const bodyW = pW * 0.92;
  const bodyH = 0.096 * S;
  const bodyD = pD * 0.90;
  const gapH = 0.012 * S;
  const plateH = 0.044 * S;
  const rimW = 0.024 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const plateBaseY = footH + bodyH + gapH;
  const plateCenterY = plateBaseY + plateH * 0.5;
  const deckY = plateBaseY + plateH * 0.58;
  const cols = 4;
  const rows = 3;
  const innerW = pW - rimW * 2.2;
  const innerD = pD - rimW * 2.2;
  const cellW = innerW / cols;
  const cellD = innerD / rows;
  const rWell = Math.min(cellW, cellD) * 0.43;
  const rBall = rWell * 0.86;
  const rFoot = 0.024 * S;
  const rDial = 0.022 * S;
  const rHandle = 0.018 * S;
  const dialX = -bodyW * 0.24;
  const dialY = bodyCenterY;
  const dialZ = bodyD * 0.5 + 0.026 * S;

  const L = strictLayout({
    S,
    pW,
    pD,
    footH,
    bodyW,
    bodyH,
    bodyD,
    gapH,
    plateH,
    rimW,
    bodyCenterY,
    plateBaseY,
    plateCenterY,
    deckY,
    cols,
    rows,
    innerW,
    innerD,
    cellW,
    cellD,
    rWell,
    rBall,
    rFoot,
    rDial,
    rHandle,
    dialX,
    dialY,
    dialZ
  });

  const matChassis = makeMat('mat_griddle_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.44,
    metalness: 0.14
  });
  const matIron = makeMat('mat_cast_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.50,
    metalness: 0.48,
    hdrMetalness: 0.80,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_griddle_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_griddle_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_griddle_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matRubber = makeMat('mat_griddle_rubber', 'secondary_trim', {
    color: '#262A30',
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matBatter = makeMat('mat_takoyaki_batter', 'organic_skin', {
    color: '#D99346',
    roughness: 0.76,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matBatterLight = makeMat('mat_takoyaki_pale', 'organic_skin', {
    color: '#F3D19C',
    roughness: 0.72,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matSauce = makeMat('mat_takoyaki_sauce', 'primary_surface', {
    color: '#3D190C',
    roughness: 0.14,
    metalness: 0.04
  });
  const matMayo = makeMat('mat_takoyaki_mayo', 'cloth_accent', {
    color: '#FFF4D4',
    roughness: 0.24,
    metalness: 0.02
  });
  const matAonori = makeMat('mat_takoyaki_aonori', 'secondary_trim', {
    color: '#346B38',
    roughness: 0.78,
    metalness: 0.02
  });
  const matGinger = makeMat('mat_takoyaki_ginger', 'cloth_accent', {
    color: '#D64550',
    roughness: 0.42,
    metalness: 0.02
  });
  const matEmber = makeMat('mat_griddle_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.18,
    metalness: 0.06,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.osaka_yatai;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_griddle_chassis) matByName.mat_griddle_chassis.color.set(p.chassis);
    if (matByName.mat_cast_iron) matByName.mat_cast_iron.color.set(p.iron);
    if (matByName.mat_griddle_steel) matByName.mat_griddle_steel.color.set(p.steel);
    if (matByName.mat_griddle_brass) matByName.mat_griddle_brass.color.set(p.brass);
    if (matByName.mat_griddle_wood) matByName.mat_griddle_wood.color.set(p.wood);
    if (matByName.mat_griddle_ember) {
      matByName.mat_griddle_ember.color.set(eHex);
      setDayEmissive(matByName.mat_griddle_ember, eHex, 0.28);
      setNightEmissive(matByName.mat_griddle_ember, eHex, 1.55);
    }
  });

  // 1. Rubberized feet & stove burner chassis
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.78, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`griddle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.042 * S), 0, sz * (L.bodyD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.020 * S, {
    segments: 2,
    smoothness: 2.4,
    taper: 0.96
  });
  const bodyMesh = markNamedPart(makeMesh('griddle_stove_body', bodyGeo, matChassis));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const baseSkirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW + 0.012 * S,
    0.016 * S,
    L.bodyD + 0.012 * S,
    0.006 * S,
    1,
    2.8
  ));
  const baseSkirt = makeMesh('griddle_base_skirt', baseSkirtGeo, matSteel);
  baseSkirt.position.set(0, L.footH + 0.009 * S, 0);
  animGroup.add(baseSkirt);
  baseSkirtGeo.dispose();

  // Internal burner ember tray visible in the shadow gap under the cast-iron plate
  const emberBarGeo = makeRoundedBox(L.bodyW * 0.72, 0.014 * S, L.bodyD * 0.66, 0.005 * S, 1, 2.4);
  const emberBar = markNamedPart(makeMesh('griddle_burner_glow', emberBarGeo, matEmber, false));
  emberBar.position.set(0, L.footH + L.bodyH + 0.004 * S, 0);
  animGroup.add(emberBar);
  emberBarGeo.dispose();

  // Four cast-iron riser lugs supporting the heavy plate above the burner gap
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.gapH + 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`griddle_riser_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matIron);
      lug.position.set(
        sx * (L.bodyW * 0.5 - 0.044 * S),
        L.footH + L.bodyH + L.gapH * 0.5,
        sz * (L.bodyD * 0.5 - 0.044 * S)
      );
      animGroup.add(lug);
    }
  }
  lugGeo.dispose();

  // Side heat-vent slats on left & right walls
  const ventFrameGeo = makeRoundedBox(0.016 * S, L.bodyH * 0.44, L.bodyD * 0.54, 0.004 * S, 1, 2.8);
  const ventGlowGeo = makeRoundedBox(0.012 * S, L.bodyH * 0.22, L.bodyD * 0.42, 0.003 * S, 1, 2.4);
  const ventSlatGeo = makeRoundedBox(0.014 * S, 0.007 * S, L.bodyD * 0.46, 0.002 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const vf = makeMesh(`griddle_vent_frame_${tag}`, ventFrameGeo, matIron);
    vf.position.set(sx * (L.bodyW * 0.5 + 0.003 * S), L.bodyCenterY + 0.004 * S, 0);
    animGroup.add(vf);

    const vg = makeMesh(`griddle_vent_glow_${tag}`, ventGlowGeo, matEmber, false);
    vg.position.set(sx * (L.bodyW * 0.5 + 0.007 * S), L.bodyCenterY + 0.004 * S, 0);
    animGroup.add(vg);

    for (const [si, sy] of [[1, -0.010 * S], [2, 0.010 * S]]) {
      const sl = makeMesh(`griddle_vent_slat_${tag}_${si}`, ventSlatGeo, matSteel);
      sl.position.set(sx * (L.bodyW * 0.5 + 0.010 * S), L.bodyCenterY + 0.004 * S + sy, 0);
      animGroup.add(sl);
    }
  }
  ventFrameGeo.dispose();
  ventGlowGeo.dispose();
  ventSlatGeo.dispose();

  // Front stainless control bezel & decals
  const frontBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.bodyW * 0.78,
    L.bodyH * 0.64,
    0.022 * S,
    0.011 * S,
    0.008 * S,
    0.004 * S,
    { upAxis: '+z' }
  ));
  const frontBezel = markNamedPart(makeMesh('griddle_front_bezel', frontBezelGeo, matSteel));
  frontBezel.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + 0.012 * S);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  // Dial circular escutcheon + rotary heat dial pivot
  const escGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 1.38, 0],
    [L.rDial * 1.38, 0.007 * S],
    [L.rDial * 1.24, 0.010 * S],
    [0, 0.010 * S]
  ], 18);
  const dialEscutcheon = makeMesh('griddle_dial_escutcheon', escGeo, matIron);
  dialEscutcheon.rotation.x = Math.PI * 0.5;
  dialEscutcheon.position.set(L.dialX, L.dialY, L.bodyD * 0.5 + 0.018 * S);
  animGroup.add(dialEscutcheon);
  escGeo.dispose();

  const matDialScale = makeCanvasDecal('mat_dial_scale_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#232830';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    for (let i = 0; i < 9; i++) {
      const a = (-135 + i * 33.75) * (Math.PI / 180) - Math.PI * 0.5;
      ctx2d.strokeStyle = i >= 6 ? '#FF6B1A' : '#E8DCC4';
      ctx2d.lineWidth = i % 2 === 0 ? 4 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.34, cy + Math.sin(a) * h * 0.34);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.44, cy + Math.sin(a) * h * 0.44);
      ctx2d.stroke();
    }
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.35, metalness: 0.15 });
  mountSurfaceDecal('griddle_dial_ticks', dialEscutcheon, matDialScale, [L.rDial * 2.4, L.rDial * 2.4], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [L.dialX, L.dialY, L.dialZ], {
    role: 'heat_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const dialOffset = makeOffsetGroup(dialPivot, 'dial_turn_offset', {
    rot: [0, 0, nightMode ? -0.95 : -0.35]
  });

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDial * 0.96, 0],
    [L.rDial * 0.96, 0.016 * S],
    [L.rDial * 0.80, 0.022 * S],
    [0, 0.022 * S]
  ], 14));
  const knobMesh = makeMesh('griddle_heat_knob', knobGeo, matBrass);
  knobMesh.rotation.x = Math.PI * 0.5;
  dialOffset.add(knobMesh);
  knobGeo.dispose();

  const pointerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, L.rDial * 1.45, 0.010 * S, 0.002 * S, 1, 2.8));
  const pointerMesh = makeMesh('griddle_knob_pointer', pointerGeo, matRubber);
  pointerMesh.position.set(0, 0.002 * S, 0.022 * S);
  dialOffset.add(pointerMesh);
  pointerGeo.dispose();

  // Pilot indicator jewel & front yatai nameplate decal
  const pilotRingGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.011 * S, 0.006 * S],
    [0, 0.006 * S]
  ], 12);
  const pilotRing = makeMesh('griddle_pilot_bezel', pilotRingGeo, matBrass);
  pilotRing.rotation.x = Math.PI * 0.5;
  pilotRing.position.set(-L.bodyW * 0.05, L.bodyCenterY, L.bodyD * 0.5 + 0.018 * S);
  animGroup.add(pilotRing);
  pilotRingGeo.dispose();

  const pilotLamp = makeMesh('griddle_pilot_lamp', new THREE.SphereGeometry(0.0075 * S, 10, 8), matEmber, false);
  pilotLamp.position.set(-L.bodyW * 0.05, L.bodyCenterY, L.bodyD * 0.5 + 0.023 * S);
  animGroup.add(pilotLamp);

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.34, L.bodyH * 0.42, 0.010 * S, 0.003 * S, 1, 2.8));
  const badgePlate = makeMesh('griddle_front_badge', badgePlateGeo, matIron);
  badgePlate.position.set(L.bodyW * 0.16, L.bodyCenterY, L.bodyD * 0.5 + 0.020 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_takoyaki_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241B17';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B24E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF4D4';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TAKOYAKI', w * 0.5, h * 0.40, w - 34);
    ctx2d.fillStyle = '#E2B24E';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('OSAKA IRON', w * 0.5, h * 0.72, w - 34);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('griddle_brand_label', badgePlate, matBrandDecal, [L.bodyW * 0.31, L.bodyH * 0.36], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Back-3/4 craftsmanship: rear gas inlet nozzle, brass collar & rear spec plate
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.62, L.bodyH * 0.52, 0.012 * S, 0.004 * S, 1, 2.8));
  const rearPlate = makeMesh('griddle_rear_panel', rearPlateGeo, matSteel);
  rearPlate.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.016 * S, 0.012 * S],
    [0.010 * S, 0.014 * S],
    [0.010 * S, 0.036 * S],
    [0.013 * S, 0.038 * S],
    [0.010 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 12));
  const gasNozzle = markNamedPart(makeMesh('griddle_gas_inlet', nozzleGeo, matBrass));
  gasNozzle.rotation.x = -Math.PI * 0.5;
  gasNozzle.position.set(-L.bodyW * 0.18, L.bodyCenterY - 0.006 * S, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(gasNozzle);
  nozzleGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAST IRON 12-WELL', w * 0.5, h * 0.36, w - 30);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HOT SURFACE', w * 0.5, h * 0.70, w - 30);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.20 });
  mountSurfaceDecal('griddle_rear_spec', rearPlate, matRearDecal, [L.bodyW * 0.28, L.bodyH * 0.36], {
    face: '-z',
    offsetUV: [L.bodyW * 0.12, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Heavy cast-iron takoyaki plate + 12 concave hemispherical cooking wells
  const ironPlateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.pW,
    L.plateH,
    L.pD,
    L.rimW,
    L.plateH * 0.42,
    0.009 * S,
    { upAxis: '+y' }
  ));
  const ironPlate = markNamedPart(makeMesh('griddle_iron_plate', ironPlateGeo, matIron));
  ironPlate.position.set(0, L.plateCenterY, 0);
  animGroup.add(ironPlate);
  ironPlateGeo.dispose();

  // Corner brass rivets on the cast-iron plate rim
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`griddle_rim_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.pW * 0.5 - L.rimW * 0.5), L.plateBaseY + L.plateH + 0.002 * S, sz * (L.pD * 0.5 - L.rimW * 0.5));
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // 12 sculpted cast-iron hemispherical well bowls
  const wellGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rWell * 1.06, -0.004 * S],
    [L.rWell * 1.06, 0.015 * S],
    [L.rWell * 0.94, 0.017 * S],
    [L.rWell * 0.80, 0.008 * S],
    [L.rWell * 0.46, 0.001 * S],
    [0, 0]
  ], 12);

  // Shared geometries for takoyaki batch
  const ballGeo = hasTakoyakiBatch
    ? makeSmoothBlob(L.rBall, { wSeg: 10, hSeg: 8, amp: 0.045, freq: 3.2, scaleX: 1.0, scaleY: 0.96, scaleZ: 1.0, seed: 11 })
    : null;
  const sauceGeo = hasTakoyakiBatch
    ? makeLatheProfile([
      [0, L.rBall * 0.42],
      [L.rBall * 0.84, L.rBall * 0.46],
      [L.rBall * 0.76, L.rBall * 0.74],
      [L.rBall * 0.44, L.rBall * 0.96],
      [0, L.rBall * 1.03]
    ], 10)
    : null;
  const flakeGeo = hasTakoyakiBatch
    ? makeFaceted(makeRoundedBox(0.010 * S, 0.003 * S, 0.008 * S, 0.001 * S, 1, 2.4))
    : null;

  let wellIdx = 0;
  for (let r = 0; r < L.rows; r++) {
    for (let c = 0; c < L.cols; c++) {
      wellIdx++;
      const wx = -L.innerW * 0.5 + (c + 0.5) * L.cellW;
      const wz = -L.innerD * 0.5 + (r + 0.5) * L.cellD;

      const well = makeMesh(`griddle_well_${wellIdx}`, wellGeo, matIron);
      well.position.set(wx, L.deckY, wz);
      animGroup.add(well);

      if (hasTakoyakiBatch) {
        const isHalfTurned = (wellIdx === 4 || wellIdx === 9);
        const ballY = L.deckY + L.rBall * 0.84;
        const ball = makeMesh(
          `takoyaki_ball_${wellIdx}`,
          ballGeo,
          isHalfTurned ? matBatterLight : matBatter
        );
        ball.position.set(wx, ballY, wz);
        ball.rotation.set((rand() - 0.5) * 0.24, rand() * Math.PI * 2, (rand() - 0.5) * 0.24);
        animGroup.add(ball);

        if (!isHalfTurned) {
          const sauce = makeMesh(`takoyaki_sauce_${wellIdx}`, sauceGeo, matSauce);
          sauce.position.set(wx, ballY + 0.002 * S, wz);
          sauce.rotation.y = rand() * Math.PI * 2;
          animGroup.add(sauce);

          // Sinuous mayo drizzle on alternating hero balls
          if (wellIdx % 2 === 1) {
            const mR = L.rBall * 0.58;
            const mY = ballY + L.rBall * 1.02;
            const mayoPts = [
              [wx - mR * 0.72, mY - 0.004 * S, wz - mR * 0.35],
              [wx - mR * 0.22, mY + 0.002 * S, wz + mR * 0.36],
              [wx + mR * 0.24, mY + 0.002 * S, wz - mR * 0.34],
              [wx + mR * 0.72, mY - 0.004 * S, wz + mR * 0.32]
            ];
            const mayoGeo = makeTaperedTube(mayoPts, 0.0032 * S, 8, 5, { profile: 'round' });
            animGroup.add(makeMesh(`takoyaki_mayo_${wellIdx}`, mayoGeo, matMayo));
            mayoGeo.dispose();
          }

          // Aonori seaweed & pickled ginger garnish flecks
          const f1 = makeMesh(`takoyaki_aonori_${wellIdx}`, flakeGeo, matAonori);
          f1.position.set(wx + (rand() - 0.5) * L.rBall * 0.45, ballY + L.rBall * 1.03, wz + (rand() - 0.5) * L.rBall * 0.45);
          f1.rotation.set(0.15, rand() * Math.PI, -0.12);
          animGroup.add(f1);

          if (wellIdx % 3 === 0) {
            const f2 = makeMesh(`takoyaki_ginger_${wellIdx}`, flakeGeo, matGinger);
            f2.position.set(wx - 0.008 * S, ballY + L.rBall * 1.01, wz + 0.008 * S);
            f2.rotation.set(-0.2, rand() * Math.PI, 0.18);
            animGroup.add(f2);
          }
        }
      }
    }
  }
  wellGeo.dispose();
  if (ballGeo) ballGeo.dispose();
  if (sauceGeo) sauceGeo.dispose();
  if (flakeGeo) flakeGeo.dispose();

  // 3. Optional sculpted hinoki wood side handles & stainless tool tray + takoyaki pick
  if (hasSideHandlesAndTray) {
    const handleLen = L.pD * 0.46;
    const handleGeo = makeLatheProfile([
      [0, -handleLen * 0.5],
      [L.rHandle * 0.78, -handleLen * 0.5],
      [L.rHandle * 1.04, -handleLen * 0.25],
      [L.rHandle * 1.08, 0],
      [L.rHandle * 1.04, handleLen * 0.25],
      [L.rHandle * 0.78, handleLen * 0.5],
      [0, handleLen * 0.5]
    ], 12);
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rHandle * 0.90, 0],
      [L.rHandle * 0.90, 0.014 * S],
      [0, 0.014 * S]
    ], 10));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const hx = sx * (L.pW * 0.5 + 0.042 * S);
      const hy = L.plateCenterY + 0.004 * S;

      const grip = markNamedPart(makeMesh(`griddle_handle_${tag}`, handleGeo, matWood));
      grip.rotation.x = Math.PI * 0.5;
      grip.position.set(hx, hy, 0);
      animGroup.add(grip);

      for (const sz of [-1, 1]) {
        const zOff = sz * (handleLen * 0.36);
        makeStrutBetween(
          `griddle_handle_arm_${tag}_${sz > 0 ? 'f' : 'b'}`,
          [sx * (L.pW * 0.5 - 0.012 * S), L.plateCenterY, zOff],
          [hx, hy, zOff],
          0.008 * S,
          matIron,
          { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
        );

        const ferr = makeMesh(`griddle_handle_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, ferruleGeo, matBrass);
        ferr.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        ferr.position.set(hx, hy, sz * (handleLen * 0.5 - 0.006 * S));
        animGroup.add(ferr);
      }
    }
    handleGeo.dispose();
    ferruleGeo.dispose();

    // Right-front stainless tool rest & takoyaki turning pick (asymmetric focal accent)
    const trayW = 0.068 * S;
    const trayD = L.bodyD * 0.58;
    const trayX = L.bodyW * 0.5 + trayW * 0.5 - 0.006 * S;
    const trayY = L.footH + 0.036 * S;
    const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      trayW,
      0.018 * S,
      trayD,
      0.009 * S,
      0.008 * S,
      0.003 * S,
      { upAxis: '+y' }
    ));
    const toolTray = markNamedPart(makeMesh('griddle_tool_tray', trayGeo, matSteel));
    toolTray.position.set(trayX, trayY, 0.02 * S);
    animGroup.add(toolTray);
    trayGeo.dispose();

    // Support brackets connecting tool tray firmly to stove body
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `griddle_tray_brace_${sz > 0 ? 'f' : 'b'}`,
        [L.bodyW * 0.5 - 0.012 * S, L.footH + 0.018 * S, 0.02 * S + sz * trayD * 0.30],
        [trayX + 0.008 * S, trayY - 0.004 * S, 0.02 * S + sz * trayD * 0.30],
        0.006 * S,
        matIron,
        { embed: 0.005 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Takoyaki turning pick (kushi) resting inside the side tray
    const pickHandleGeo = makeLatheProfile([
      [0, 0],
      [0.008 * S, 0],
      [0.010 * S, 0.045 * S],
      [0.007 * S, 0.090 * S],
      [0, 0.090 * S]
    ], 10);
    const pickHandle = markNamedPart(makeMesh('takoyaki_pick_handle', pickHandleGeo, matWood));
    pickHandle.rotation.x = Math.PI * 0.5;
    pickHandle.position.set(trayX, trayY + 0.012 * S, 0.01 * S);
    animGroup.add(pickHandle);
    pickHandleGeo.dispose();

    const pickNeedleGeo = makeLatheProfile([
      [0, 0],
      [0.0035 * S, 0],
      [0.0022 * S, 0.075 * S],
      [0, 0.095 * S]
    ], 8);
    const pickNeedle = makeMesh('takoyaki_pick_needle', pickNeedleGeo, matSteel);
    pickNeedle.rotation.x = -Math.PI * 0.5;
    pickNeedle.position.set(trayX, trayY + 0.012 * S, 0.012 * S);
    animGroup.add(pickNeedle);
    pickNeedleGeo.dispose();
  }

  // 4. Sockets & analytical collider
  addSocket('pickup_center', animGroup, [0, L.plateBaseY * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.plateBaseY + L.plateH, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_takoyaki_griddle',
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