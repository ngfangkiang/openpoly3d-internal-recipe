// Asset: cast_iron_radiator | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Vintage 3-column cast-iron radiator with brass globe steam valve, pressure gauge, bleeder vent, rear wall stays & optional artisan top shelf.
// Archetype: ergonomic_furniture | Rig: static_diorama (with articulated rotary valve_wheel_pivot) | Pivot: bottom-center

export const meta = {
  id: 'cast_iron_radiator',
  name: 'Cast Iron Radiator',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'surface_placement', 'rotary_valve', 'customizable_colorway'],
  sceneTags: ['radiator', 'cast_iron', 'heater', 'vintage', 'interior', 'brass', 'steam', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center surface (or artisan shelf top) for placing books, candles, or mugs',
    port_supply: 'Floor-level steam supply pipe inlet on the left (+X) side',
    port_return: 'Floor-level condensate return pipe outlet on the right (-X) side'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_iron',
      options: ['antique_iron', 'cream_enamel', 'sage_foundry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    finCount: {
      type: 'number',
      group: 'proportion',
      default: 7,
      min: 5,
      max: 11,
      step: 2
    },
    hasTopShelf: {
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
      label: 'Antique Iron & Walnut Shelf',
      values: { colorway: 'antique_iron', accentColor: '', finCount: 7, hasTopShelf: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cream Enamel',
      values: { colorway: 'cream_enamel', accentColor: '', finCount: 5, hasTopShelf: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 11-Fin Sage Foundry',
      values: { colorway: 'sage_foundry', accentColor: '', finCount: 11, hasTopShelf: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Glowing Night Hearth',
      values: { colorway: 'antique_iron', accentColor: '#FF9E2C', finCount: 9, hasTopShelf: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare Enamel Bank',
      values: { colorway: 'cream_enamel', accentColor: '#00E5FF', finCount: 9, hasTopShelf: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_brass_thermostat',
    'wooden_window_seat_bench',
    'ceramic_humidifier_pitcher',
    'wall_mounted_coat_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_iron', 'cream_enamel', 'sage_foundry'], 'antique_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const finCountRaw = clampInt(options.finCount, 5, 11, 7);
  const finCount = finCountRaw % 2 === 0 ? finCountRaw + 1 : finCountRaw;
  const hasTopShelf = options.hasTopShelf !== undefined ? Boolean(options.hasTopShelf) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, finCount, hasTopShelf, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    antique_iron: { iron: '#3B414B', shelf: '#8B5E38', brass: '#D4A24C', wheel: '#C93B4B', pipe: '#2E333B', ceramic: '#E8DFD0', glow: '#FF9E2C' },
    cream_enamel: { iron: '#EAE2D3', shelf: '#7A5030', brass: '#D9A94E', wheel: '#B8323F', pipe: '#4A515C', ceramic: '#3B6E8C', glow: '#FFB347' },
    sage_foundry: { iron: '#5B7468', shelf: '#9C6B3F', brass: '#CFA049', wheel: '#C9483B', pipe: '#323A3E', ceramic: '#F2EAD9', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const finPitch = 0.092 * S;
  const finThick = 0.044 * S;
  const finH = 0.62 * S;
  const finD = 0.23 * S;
  const footH = 0.088 * S;
  const bankSpan = (finCount - 1) * finPitch;
  const halfBank = bankSpan * 0.5;
  const lowManifoldY = footH + 0.068 * S;
  const highManifoldY = footH + finH - 0.068 * S;
  const finTopY = footH + finH;
  const shelfThick = 0.036 * S;
  const shelfY = finTopY + 0.056 * S;
  const shelfW = bankSpan + 0.16 * S;
  const shelfD = finD + 0.06 * S;
  const supplyX = halfBank + 0.115 * S;
  const returnX = -(halfBank + 0.095 * S);
  const rManifold = 0.028 * S;
  const rPipe = 0.019 * S;
  const rWheel = 0.048 * S;
  const rGauge = 0.044 * S;

  const L = strictLayout({
    S, finCount, hasTopShelf,
    finPitch, finThick, finH, finD, footH,
    bankSpan, halfBank, lowManifoldY, highManifoldY, finTopY,
    shelfThick, shelfY, shelfW, shelfD,
    supplyX, returnX, rManifold, rPipe, rWheel, rGauge
  });

  const matIron = makeMat('mat_radiator_iron', 'primary_surface', {
    color: pal.iron,
    roughness: colorway === 'cream_enamel' ? 0.42 : 0.56,
    metalness: colorway === 'cream_enamel' ? 0.12 : 0.42,
    hdrMetalness: colorway === 'cream_enamel' ? 0.22 : 0.72,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matShelf = makeMat('mat_radiator_shelf', 'wood_natural', {
    color: pal.shelf,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_radiator_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWheel = makeMat('mat_radiator_wheel', 'cloth_accent', {
    color: pal.wheel,
    roughness: 0.44,
    metalness: 0.06,
    microKind: 'knurled_grip'
  });
  const matPipe = makeMat('mat_radiator_pipe', 'metal_hardware', {
    color: pal.pipe,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matCeramic = makeMat('mat_radiator_ceramic', 'secondary_trim', {
    color: pal.ceramic,
    roughness: 0.26,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_radiator_glass', 'glass_clear', {
    color: '#D8F0FA',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_radiator_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3B3026';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, -Math.PI * 0.18, Math.PI * 0.18);
    ctx2d.stroke();
    for (let i = 0; i <= 10; i++) {
      const ang = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
      const rIn = i % 2 === 0 ? r * 0.64 : r * 0.72;
      ctx2d.strokeStyle = '#2B2622';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx2d.lineTo(cx + Math.cos(ang) * r * 0.84, cy + Math.sin(ang) * r * 0.84);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B2622';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + r * 0.52, r * 1.1);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 12, cy + 10);
    ctx2d.lineTo(cx + r * 0.56, cy - r * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 13, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.32,
    metalness: 0.05,
    dayEmissive: '#FFF5E0',
    dayEmissiveIntensity: 0.05,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_foundry_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A231C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C574';
    ctx2d.font = 'bold 30px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRONWORKS 1924', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 80, roughness: 0.30, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_radiator_iron) {
      matByName.mat_radiator_iron.color.set(p.iron);
      const isEnamel = applied.colorway === 'cream_enamel';
      setBasePbr(matByName.mat_radiator_iron, {
        roughness: isEnamel ? 0.42 : 0.56,
        metalness: isEnamel ? 0.12 : 0.42,
        hdrMetalness: isEnamel ? 0.22 : 0.72
      });
    }
    if (matByName.mat_radiator_shelf) matByName.mat_radiator_shelf.color.set(p.shelf);
    if (matByName.mat_radiator_brass) matByName.mat_radiator_brass.color.set(p.brass);
    if (matByName.mat_radiator_wheel) matByName.mat_radiator_wheel.color.set(p.wheel);
    if (matByName.mat_radiator_pipe) matByName.mat_radiator_pipe.color.set(p.pipe);
    if (matByName.mat_radiator_ceramic) matByName.mat_radiator_ceramic.color.set(p.ceramic);
    if (matByName.mat_radiator_glow) {
      matByName.mat_radiator_glow.color.set(gHex);
      setDayEmissive(matByName.mat_radiator_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_radiator_glow, gHex, 1.45);
    }
    if (matByName.mat_gauge_decal) {
      setDayEmissive(matByName.mat_gauge_decal, '#FFF5E0', 0.05);
      setNightEmissive(matByName.mat_gauge_decal, gHex, 0.55);
    }
  });

  // 1. Primary Mass: Sculpted 3-Column Cast-Iron Fin Bank
  const hd = L.finD * 0.5;
  const finOuterPts = [
    [-hd * 0.86, 0],
    [hd * 0.86, 0],
    [hd, 0.055 * S],
    [hd, L.finH - 0.075 * S],
    [hd * 0.78, L.finH],
    [-hd * 0.78, L.finH],
    [-hd, L.finH - 0.075 * S],
    [-hd, 0.055 * S]
  ];
  const slotBot = 0.115 * S;
  const slotTop = L.finH - 0.115 * S;
  const makeSlotHole = (z0, z1) => [
    [z0 + 0.008 * S, slotBot],
    [z1 - 0.008 * S, slotBot],
    [z1, slotBot + 0.014 * S],
    [z1, slotTop - 0.014 * S],
    [z1 - 0.008 * S, slotTop],
    [z0 + 0.008 * S, slotTop],
    [z0, slotTop - 0.014 * S],
    [z0, slotBot + 0.014 * S]
  ];
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    finOuterPts,
    L.finThick,
    0.010 * S,
    {
      axis: 'x',
      cornerRadius: 0.016 * S,
      cornerSegments: 2,
      bevelSegments: 2,
      holes: [
        makeSlotHole(-0.068 * S, -0.022 * S),
        makeSlotHole(0.022 * S, 0.068 * S)
      ]
    }
  ));

  const collarGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rManifold * 1.18, -0.012 * S],
    [L.rManifold * 1.24, 0],
    [L.rManifold * 1.18, 0.012 * S],
    [0, 0.012 * S]
  ], 12);

  let centerFinMesh = null;
  const centerIdx = Math.floor(L.finCount / 2);
  for (let i = 0; i < L.finCount; i++) {
    const fx = -L.halfBank + i * L.finPitch;
    const finMesh = makeMesh(`radiator_fin_${i + 1}`, finGeo, matIron);
    if (i === 0 || i === centerIdx || i === L.finCount - 1) markNamedPart(finMesh);
    finMesh.position.set(fx, L.footH, 0);
    animGroup.add(finMesh);
    if (i === centerIdx) centerFinMesh = finMesh;

    if (i < L.finCount - 1) {
      const midX = fx + L.finPitch * 0.5;
      for (const [mTag, my] of [['low', L.lowManifoldY], ['high', L.highManifoldY]]) {
        const col = makeMesh(`radiator_collar_${mTag}_${i + 1}`, collarGeo, matIron);
        col.rotation.z = Math.PI * 0.5;
        col.position.set(midX, my, 0);
        animGroup.add(col);
      }
    }
  }
  finGeo.dispose();
  collarGeo.dispose();

  // Horizontal Upper & Lower Cast-Iron Manifolds + Hex End Plugs
  const manifoldLen = L.bankSpan + L.finThick + 0.024 * S;
  const manifoldGeo = makeLatheProfile([
    [0, -manifoldLen * 0.5],
    [L.rManifold, -manifoldLen * 0.5],
    [L.rManifold, manifoldLen * 0.5],
    [0, manifoldLen * 0.5]
  ], 12);
  const lowManifold = markNamedPart(makeMesh('radiator_manifold_low', manifoldGeo, matIron));
  lowManifold.rotation.z = Math.PI * 0.5;
  lowManifold.position.set(0, L.lowManifoldY, 0);
  const highManifold = markNamedPart(makeMesh('radiator_manifold_high', manifoldGeo, matIron));
  highManifold.rotation.z = Math.PI * 0.5;
  highManifold.position.set(0, L.highManifoldY, 0);
  animGroup.add(lowManifold, highManifold);
  manifoldGeo.dispose();

  const hexPlugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rManifold * 1.15, 0],
    [L.rManifold * 1.15, 0.016 * S],
    [L.rManifold * 0.72, 0.018 * S],
    [L.rManifold * 0.72, 0.036 * S],
    [0, 0.036 * S]
  ], 6));
  const plugHighL = makeMesh('radiator_plug_high_l', hexPlugGeo, matBrass);
  plugHighL.rotation.z = -Math.PI * 0.5;
  plugHighL.position.set(L.halfBank + L.finThick * 0.5, L.highManifoldY, 0);
  animGroup.add(plugHighL);
  hexPlugGeo.dispose();

  // Localized Thermal Core Ember Bars (tucked deep inside center manifold channel for nightMode)
  const coreBarGeo = makeRoundedBox(L.bankSpan * 0.72, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  const coreLow = makeMesh('radiator_thermal_core_low', coreBarGeo, matGlow, false);
  coreLow.position.set(0, L.lowManifoldY + 0.044 * S, 0);
  const coreMid = makeMesh('radiator_thermal_core_mid', coreBarGeo, matGlow, false);
  coreMid.position.set(0, L.footH + L.finH * 0.5, 0);
  animGroup.add(coreLow, coreMid);
  coreBarGeo.dispose();

  // 2. Sculpted Cast-Iron Scroll Feet (4 floor-contacting feet on end fins)
  const footPts = [
    [-0.046 * S, 0],
    [0.046 * S, 0],
    [0.038 * S, 0.024 * S],
    [0.026 * S, L.footH + 0.022 * S],
    [-0.026 * S, L.footH + 0.022 * S],
    [-0.038 * S, 0.024 * S]
  ];
  const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footPts, 0.038 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fMesh = makeMesh(`radiator_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      fMesh.position.set(sx * L.halfBank, 0, sz * (L.finD * 0.34));
      animGroup.add(fMesh);
    }
  }
  footGeo.dispose();

  // Front Vintage Foundry Nameplate mounted across lower front center
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.056 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('radiator_foundry_plaque', plaqueFrameGeo, matBrass));
  plaqueFrame.position.set(0, L.lowManifoldY, L.finD * 0.5 + 0.012 * S);
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  mountSurfaceDecal('radiator_plaque_decal', plaqueFrame, matPlaqueDecal, [0.168 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 3. Left (+X) Hero Steam Supply Assembly + Articulated Rotary Valve + Pressure Gauge
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [0.042 * S, 0.012 * S],
    [0.028 * S, 0.024 * S],
    [0.024 * S, 0.034 * S],
    [0, 0.034 * S]
  ], 12);
  const supplyFlange = markNamedPart(makeMesh('radiator_supply_flange', flangeGeo, matPipe));
  supplyFlange.position.set(L.supplyX, 0, 0);
  animGroup.add(supplyFlange);

  makeStrutBetween('radiator_supply_riser', [L.supplyX, 0.012 * S, 0], [L.supplyX, L.lowManifoldY, 0], L.rPipe, matPipe, { parent: animGroup, embed: 0.010 * S });
  makeStrutBetween('radiator_supply_feed', [L.halfBank + L.finThick * 0.35, L.lowManifoldY, 0], [L.supplyX, L.lowManifoldY, 0], L.rPipe * 1.05, matBrass, { parent: animGroup, embed: 0.012 * S });

  const unionNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S],
    [0.030 * S, -0.016 * S],
    [0.030 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 6));
  const supplyUnion = makeMesh('radiator_supply_union', unionNutGeo, matBrass);
  supplyUnion.rotation.z = Math.PI * 0.5;
  supplyUnion.position.set(L.halfBank + L.finThick * 0.5 + 0.022 * S, L.lowManifoldY, 0);
  animGroup.add(supplyUnion);

  const valveBodyGeo = makeLatheProfile([
    [0, -0.032 * S],
    [0.032 * S, -0.028 * S],
    [0.038 * S, 0],
    [0.030 * S, 0.034 * S],
    [0.024 * S, 0.056 * S],
    [0.015 * S, 0.088 * S],
    [0, 0.088 * S]
  ], 12);
  const valveBody = markNamedPart(makeMesh('radiator_valve_body', valveBodyGeo, matBrass));
  valveBody.position.set(L.supplyX, L.lowManifoldY, 0);
  animGroup.add(valveBody);
  valveBodyGeo.dispose();

  const valveWheelY = L.lowManifoldY + 0.094 * S;
  const valveWheelPivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [L.supplyX, valveWheelY, 0], {
    role: 'valve_turn',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const valveWheelOff = makeOffsetGroup(valveWheelPivot, 'valve_wheel_offset', { rot: [0, 0.35, 0] });

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.011 * S, 8, 18);
  const wheelRim = makeMesh('radiator_valve_rim', wheelRimGeo, matWheel);
  wheelRim.rotation.x = Math.PI * 0.5;
  valveWheelOff.add(wheelRim);
  wheelRimGeo.dispose();

  for (let s = 0; s < 5; s++) {
    const ang = (s / 5) * Math.PI * 2;
    makeStrutBetween(
      `radiator_valve_spoke_${s + 1}`,
      [0, 0, 0],
      [Math.cos(ang) * L.rWheel, 0, Math.sin(ang) * L.rWheel],
      0.006 * S,
      matWheel,
      { parent: valveWheelOff, embed: 0.005 * S }
    );
  }
  const wheelCapGeo = makeLatheProfile([[0, -0.010 * S], [0.014 * S, -0.010 * S], [0.012 * S, 0.012 * S], [0, 0.014 * S]], 8);
  const wheelCap = makeMesh('radiator_valve_cap', wheelCapGeo, matBrass);
  valveWheelOff.add(wheelCap);
  wheelCapGeo.dispose();

  // Vintage Brass Steam Pressure Gauge (upper-left side tee, facing +Z)
  const gaugeX = L.halfBank + 0.085 * S;
  const gaugeY = L.highManifoldY + 0.048 * S;
  makeStrutBetween('radiator_gauge_arm', [L.halfBank + L.finThick * 0.35, L.highManifoldY, 0], [gaugeX, L.highManifoldY, 0], 0.010 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
  makeStrutBetween('radiator_gauge_stem', [gaugeX, L.highManifoldY - 0.006 * S, 0], [gaugeX, gaugeY - L.rGauge * 0.72, 0], 0.009 * S, matBrass, { parent: animGroup, embed: 0.008 * S });

  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rGauge * 0.96, -0.016 * S],
    [L.rGauge * 1.06, -0.008 * S],
    [L.rGauge * 1.06, 0.016 * S],
    [L.rGauge * 0.96, 0.020 * S],
    [0, 0.020 * S]
  ], 16);
  const gaugeBody = markNamedPart(makeMesh('radiator_pressure_gauge', gaugeBodyGeo, matBrass));
  gaugeBody.rotation.x = Math.PI * 0.5;
  gaugeBody.position.set(gaugeX, gaugeY, 0);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  mountSurfaceDecal('radiator_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  const gaugeGlassGeo = new THREE.SphereGeometry(L.rGauge * 0.92, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.38);
  const gaugeGlass = makeMesh('radiator_gauge_glass', gaugeGlassGeo, matGlass, false);
  gaugeGlass.rotation.x = Math.PI * 0.5;
  gaugeGlass.position.set(gaugeX, gaugeY, 0.002 * S);
  animGroup.add(gaugeGlass);
  gaugeGlassGeo.dispose();

  // 4. Right (-X) Condensate Return Pipe & Upright Brass Air-Bleeder Vent
  const returnFlange = markNamedPart(makeMesh('radiator_return_flange', flangeGeo, matPipe));
  returnFlange.position.set(L.returnX, 0, 0);
  animGroup.add(returnFlange);
  flangeGeo.dispose();

  makeStrutBetween('radiator_return_riser', [L.returnX, 0.012 * S, 0], [L.returnX, L.lowManifoldY, 0], L.rPipe * 0.95, matPipe, { parent: animGroup, embed: 0.010 * S });
  makeStrutBetween('radiator_return_feed', [-(L.halfBank + L.finThick * 0.35), L.lowManifoldY, 0], [L.returnX, L.lowManifoldY, 0], L.rPipe * 0.95, matBrass, { parent: animGroup, embed: 0.012 * S });

  const returnUnion = makeMesh('radiator_return_union', unionNutGeo, matBrass);
  returnUnion.rotation.z = Math.PI * 0.5;
  returnUnion.position.set(-(L.halfBank + L.finThick * 0.5 + 0.020 * S), L.lowManifoldY, 0);
  animGroup.add(returnUnion);
  unionNutGeo.dispose();

  const bleederX = -(L.halfBank + 0.072 * S);
  makeStrutBetween('radiator_bleeder_elbow', [-(L.halfBank + L.finThick * 0.35), L.highManifoldY, 0], [bleederX, L.highManifoldY, 0], 0.010 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
  const bleederGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.014 * S, -0.012 * S],
    [0.018 * S, 0.016 * S],
    [0.022 * S, 0.048 * S],
    [0.016 * S, 0.078 * S],
    [0.006 * S, 0.092 * S],
    [0, 0.094 * S]
  ], 12);
  const bleederMesh = markNamedPart(makeMesh('radiator_air_bleeder', bleederGeo, matBrass));
  bleederMesh.position.set(bleederX, L.highManifoldY, 0);
  animGroup.add(bleederMesh);
  bleederGeo.dispose();

  // 5. Rear (-Z) Wall-Stay Brackets & Escutcheon Plates (Back-3/4 Mechanical Polish)
  const wallPlateGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.036 * S, 0.010 * S],
    [0.022 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 12);
  const staySpanX = L.halfBank * 0.62;
  for (const sgn of [-1, 1]) {
    const sx = sgn * staySpanX;
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `radiator_wall_stay_${tag}`,
      [sx, L.highManifoldY, -L.rManifold * 0.5],
      [sx, L.highManifoldY, -(L.finD * 0.5 + 0.055 * S)],
      0.010 * S,
      matPipe,
      { parent: animGroup, embed: 0.012 * S }
    );
    const wPlate = makeMesh(`radiator_wall_plate_${tag}`, wallPlateGeo, matPipe);
    wPlate.rotation.x = Math.PI * 0.5;
    wPlate.position.set(sx, L.highManifoldY, -(L.finD * 0.5 + 0.062 * S));
    animGroup.add(wPlate);
  }
  wallPlateGeo.dispose();

  // 6. Optional Artisan Top Shelf & Ceramic Humidifier Dish (hasTopShelf structure knob)
  if (L.hasTopShelf) {
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfThick, L.shelfD, 0.012 * S, 2, 2.4));
    const shelfMesh = markNamedPart(makeMesh('radiator_top_shelf', shelfGeo, matShelf));
    shelfMesh.position.set(0, L.shelfY, 0);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    const brkX = Math.max(L.finPitch, L.halfBank - L.finPitch * 0.5);
    for (const sgn of [-1, 1]) {
      const bx = sgn * brkX;
      const tag = sgn > 0 ? 'l' : 'r';
      const brkPts = [
        [bx, L.highManifoldY, -0.055 * S],
        [bx, L.finTopY + 0.018 * S, -0.072 * S],
        [bx, L.shelfY - L.shelfThick * 0.35, -0.042 * S],
        [bx, L.shelfY - L.shelfThick * 0.35, 0.068 * S]
      ];
      const brkGeo = makeTaperedTube(brkPts, 0.012 * S, 10, 8, { profile: 'strap', aspect: 0.55, normalHint: [1, 0, 0] });
      const brkMesh = makeMesh(`radiator_shelf_bracket_${tag}`, brkGeo, matBrass);
      animGroup.add(brkMesh);
      brkGeo.dispose();
    }

    // Asymmetric Ceramic Humidifier Bowl resting on shelf
    const bowlGeo = makeLatheProfile([
      [0, 0],
      [0.044 * S, 0],
      [0.058 * S, 0.024 * S],
      [0.062 * S, 0.056 * S],
      [0.054 * S, 0.064 * S],
      [0.046 * S, 0.056 * S],
      [0.042 * S, 0.016 * S],
      [0, 0.014 * S]
    ], 14);
    const bowlMesh = markNamedPart(makeMesh('radiator_humidifier_bowl', bowlGeo, matCeramic));
    bowlMesh.position.set(-L.shelfW * 0.24, L.shelfY + L.shelfThick * 0.5 - 0.002 * S, 0.012 * S);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();
  }

  // 7. Sockets & Analytical Physics Collider
  const topSurfaceY = L.hasTopShelf ? L.shelfY + L.shelfThick * 0.5 : L.finTopY;
  addSocket('tabletop_center', animGroup, [0, topSurfaceY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('port_supply', animGroup, [L.supplyX, 0, 0], [0, 0, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_return', animGroup, [L.returnX, 0, 0], [0, 0, 0], {
    accepts: ['pipe_port']
  });
  if (centerFinMesh) {
    addAutoCollider(animGroup, {
      name: 'col_radiator_body',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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