// Asset: threaded_hex_bolt_pile | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Threaded hex bolt pile with machined V-grooves, hollow hex nuts, washers, canvas lot tag, and optional magnetic parts tray.

export const meta = {
  id: 'threaded_hex_bolt_pile',
  name: 'Pile of Threaded Hex Bolts',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_table', 'crafting_resource', 'customizable_colorway'],
  sceneTags: ['crafting', 'bolts', 'hardware', 'workshop', 'metal', 'industrial', 'resource', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top apex of the bolt pile for attaching a small wrench, tag, or pickup highlight',
    slot_1: 'Front-left tray or pile edge slot for placing a loose nut, washer, or caliper'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'zinc_steel',
      options: ['zinc_steel', 'black_oxide', 'marine_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pileSpread: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.74,
      step: 0.04
    },
    boltDensity: {
      type: 'select',
      group: 'structure',
      default: 'standard',
      options: ['compact', 'standard', 'heaping']
    },
    hasMagneticTray: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Zinc Steel Tray Pile',
      values: {
        colorway: 'zinc_steel',
        accentColor: '',
        pileSpread: 0.56,
        boltDensity: 'standard',
        hasMagneticTray: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Oxide Floor Pile',
      values: {
        colorway: 'black_oxide',
        accentColor: '',
        pileSpread: 0.42,
        boltDensity: 'compact',
        hasMagneticTray: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Heaping Brass Workshop Tray',
      values: {
        colorway: 'marine_brass',
        accentColor: '',
        pileSpread: 0.74,
        boltDensity: 'heaping',
        hasMagneticTray: true,
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Night Shift Oxide Tray',
      values: {
        colorway: 'black_oxide',
        accentColor: '#00E5FF',
        pileSpread: 0.60,
        boltDensity: 'standard',
        hasMagneticTray: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Loose Heaping Brass Mound',
      values: {
        colorway: 'marine_brass',
        accentColor: '#FF9E2C',
        pileSpread: 0.66,
        boltDensity: 'heaping',
        hasMagneticTray: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'brass_hex_nut_jar',
    'workshop_parts_tray',
    'forged_box_wrench',
    'copper_wire_spool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['zinc_steel', 'black_oxide', 'marine_brass'], 'zinc_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileSpread = clamp(options.pileSpread, 0.42, 0.74, 0.56);
  const boltDensity = pick(options.boltDensity, ['compact', 'standard', 'heaping'], 'standard');
  const hasMagneticTray = options.hasMagneticTray !== undefined ? Boolean(options.hasMagneticTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pileSpread, boltDensity, hasMagneticTray, nightMode, scale: scaleVal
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
    zinc_steel: {
      bolt: '#BCC8D4',
      shankDark: '#7C8794',
      brass: '#D9A74A',
      tray: '#3B4858',
      rubber: '#2B3038',
      tag: '#E8DEC8',
      cord: '#6E4B2E',
      glow: '#FF9E2C'
    },
    black_oxide: {
      bolt: '#4B5360',
      shankDark: '#333942',
      brass: '#C9963E',
      tray: '#583A32',
      rubber: '#242830',
      tag: '#DDD5C2',
      cord: '#563923',
      glow: '#00E5FF'
    },
    marine_brass: {
      bolt: '#D8A94E',
      shankDark: '#9A7230',
      brass: '#B8C4D0',
      tray: '#2F4E56',
      rubber: '#282E34',
      tag: '#EFE6D2',
      cord: '#744D2B',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.zinc_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const spreadX = pileSpread * S;
  const spreadZ = pileSpread * 0.78 * S;
  const rubberBaseH = 0.018 * S;
  const trayH = 0.072 * S;
  const trayRim = 0.036 * S;
  const trayRecess = 0.052 * S;
  const trayFloorY = hasMagneticTray ? (rubberBaseH + trayH - trayRecess) : 0;

  const rHead = 0.036 * S;
  const headH = 0.026 * S;
  const rFlange = 0.038 * S;
  const rShank = 0.020 * S;
  const rThreadOuter = 0.0225 * S;
  const rThreadRoot = 0.0165 * S;
  const shankLen = 0.145 * S;
  const rNutOuter = 0.035 * S;
  const rNutInner = 0.018 * S;
  const nutH = 0.024 * S;
  const rWasherOuter = 0.041 * S;
  const rWasherInner = 0.021 * S;
  const washerH = 0.008 * S;

  const densityTier = boltDensity === 'compact' ? 0 : (boltDensity === 'heaping' ? 2 : 1);
  const apexY = trayFloorY + rHead * (densityTier === 2 ? 4.35 : (densityTier === 1 ? 3.55 : 2.55));
  const slot1Y = hasMagneticTray ? (rubberBaseH + trayH) : (washerH * 1.1);

  const L = strictLayout({
    S, spreadX, spreadZ, rubberBaseH, trayH, trayRim, trayRecess, trayFloorY,
    rHead, headH, rFlange, rShank, rThreadOuter, rThreadRoot, shankLen,
    rNutOuter, rNutInner, nutH, rWasherOuter, rWasherInner, washerH,
    densityTier, apexY, slot1Y
  });

  const matBolt = makeMat('mat_bolt_steel', 'metal_hardware', {
    color: pal.bolt,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matShank = makeMat('mat_bolt_shank', 'secondary_trim', {
    color: pal.shankDark,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.85,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_bolt_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matTray = makeMat('mat_bolt_tray', 'primary_surface', {
    color: pal.tray,
    roughness: 0.44,
    metalness: 0.36,
    hdrMetalness: 0.70,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_bolt_rubber', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matTag = makeMat('mat_bolt_tag', 'cloth_accent', {
    color: pal.tag,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matCord = makeMat('mat_bolt_cord', 'wood_natural', {
    color: pal.cord,
    roughness: 0.76,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matGlow = makeMat('mat_bolt_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.zinc_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bolt_steel) matByName.mat_bolt_steel.color.set(p.bolt);
    if (matByName.mat_bolt_shank) matByName.mat_bolt_shank.color.set(p.shankDark);
    if (matByName.mat_bolt_brass) matByName.mat_bolt_brass.color.set(p.brass);
    if (matByName.mat_bolt_tray) matByName.mat_bolt_tray.color.set(p.tray);
    if (matByName.mat_bolt_rubber) matByName.mat_bolt_rubber.color.set(p.rubber);
    if (matByName.mat_bolt_tag) matByName.mat_bolt_tag.color.set(p.tag);
    if (matByName.mat_bolt_cord) matByName.mat_bolt_cord.color.set(p.cord);
    if (matByName.mat_bolt_glow) {
      matByName.mat_bolt_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bolt_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_bolt_glow, gHex, 1.35);
    }
  });

  const makeRegularPoly = (sides, radius, phase = 0) => {
    const pts = [];
    for (let i = 0; i < sides; i++) {
      const a = phase + (i / sides) * Math.PI * 2;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const makeThreadedShankGeo = (lenMul = 1.0) => {
    const len = L.shankLen * lenMul;
    const gripLen = len * 0.24;
    const threadStart = gripLen;
    const threadEnd = len * 0.91;
    const threadCount = lenMul > 1.1 ? 8 : (lenMul < 0.85 ? 5 : 7);
    const pitch = (threadEnd - threadStart) / threadCount;
    const pts = [
      [0, 0],
      [L.rFlange, 0],
      [L.rFlange, 0.006 * S],
      [L.rShank, 0.009 * S],
      [L.rShank, threadStart]
    ];
    for (let i = 0; i < threadCount; i++) {
      const y0 = threadStart + i * pitch;
      pts.push([L.rThreadRoot, y0 + pitch * 0.18]);
      pts.push([L.rThreadOuter, y0 + pitch * 0.52]);
      pts.push([L.rThreadOuter, y0 + pitch * 0.66]);
      pts.push([L.rThreadRoot, y0 + pitch * 0.96]);
    }
    pts.push([L.rThreadRoot * 0.82, len * 0.96]);
    pts.push([L.rThreadRoot * 0.45, len]);
    pts.push([0, len]);
    return bakeConvexEdgeHighlight(makeLatheProfile(pts, lodSeg(10, 8), null, 38), 0.14);
  };

  const hexHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeRegularPoly(6, L.rHead, Math.PI / 6),
    L.headH,
    0.0045 * S,
    { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ), 0.16);

  const shankMedGeo = makeThreadedShankGeo(1.0);
  const shankLongGeo = makeThreadedShankGeo(1.22);
  const shankShortGeo = makeThreadedShankGeo(0.78);

  const hexNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeRegularPoly(6, L.rNutOuter, Math.PI / 6),
    L.nutH,
    0.004 * S,
    {
      axis: 'y',
      cornerRadius: 0.0035 * S,
      bevelSegments: 1,
      holes: [makeRegularPoly(10, L.rNutInner, 0).reverse()]
    }
  ), 0.16);

  const washerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeRegularPoly(12, L.rWasherOuter, 0),
    L.washerH,
    0.0018 * S,
    {
      axis: 'y',
      bevelSegments: 1,
      holes: [makeRegularPoly(10, L.rWasherInner, 0).reverse()]
    }
  ), 0.14);

  if (hasMagneticTray) {
    const rubberGeo = makeRoundedBox(
      L.spreadX * 0.94, L.rubberBaseH, L.spreadZ * 0.94,
      0.016 * S, { segments: 2, smoothness: 2.35, flatAxes: ['y'] }
    );
    const rubberBase = markNamedPart(makeMesh('magnetic_tray_base', rubberGeo, matRubber));
    rubberBase.position.set(0, L.rubberBaseH * 0.5, 0);
    animGroup.add(rubberBase);
    rubberGeo.dispose();

    const trayGeo = makeRecessedPanel(
      L.spreadX, L.trayH, L.spreadZ,
      L.trayRim, L.trayRecess, 0.012 * S,
      { upAxis: '+y' }
    );
    const trayMesh = markNamedPart(makeMesh('magnetic_parts_tray', trayGeo, matTray));
    trayMesh.position.set(0, L.rubberBaseH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH * 0.86, 0.036 * S, 0.008 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bumper = makeMesh(`tray_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
        bumper.position.set(
          sx * (L.spreadX * 0.5 - 0.014 * S),
          L.rubberBaseH + L.trayH * 0.48,
          sz * (L.spreadZ * 0.5 - 0.014 * S)
        );
        animGroup.add(bumper);
      }
    }
    bumperGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.5));
    const frontPlate = markNamedPart(makeMesh('tray_spec_plate', plateGeo, matShank));
    frontPlate.position.set(0, L.rubberBaseH + L.trayH * 0.52, L.spreadZ * 0.5 + 0.005 * S);
    animGroup.add(frontPlate);

    const rearPlate = makeMesh('tray_rear_badge', plateGeo, matShank);
    rearPlate.position.set(0, L.rubberBaseH + L.trayH * 0.52, -L.spreadZ * 0.5 - 0.005 * S);
    animGroup.add(rearPlate);
    plateGeo.dispose();

    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const ear = makeMesh(`tray_rear_grip_${sx > 0 ? 'l' : 'r'}`, earGeo, matBolt);
      ear.position.set(sx * (L.spreadX * 0.28), L.rubberBaseH + L.trayH * 0.68, -L.spreadZ * 0.5 - 0.008 * S);
      animGroup.add(ear);
    }
    earGeo.dispose();

    const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.4));
    const ledHousing = makeMesh('tray_magnet_led_housing', ledHousingGeo, matRubber);
    ledHousing.position.set(L.spreadX * 0.32, L.rubberBaseH + L.trayH * 0.62, L.spreadZ * 0.5 + 0.004 * S);
    animGroup.add(ledHousing);
    ledHousingGeo.dispose();

    const ledGeo = makeRoundedBox(0.022 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4);
    const ledMesh = markNamedPart(makeMesh('tray_magnet_indicator', ledGeo, matGlow, false));
    ledMesh.position.set(L.spreadX * 0.32, L.rubberBaseH + L.trayH * 0.62, L.spreadZ * 0.5 + 0.013 * S);
    animGroup.add(ledMesh);
    ledGeo.dispose();

    const matSpecDecal = makeCanvasDecal('mat_tray_spec_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#262D36';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#E0A63A';
      ctx2d.fillRect(0, 0, 22, h);
      ctx2d.fillRect(w - 22, 0, 22, h);
      ctx2d.strokeStyle = '#9BA7B4';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F2F5F8';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('M12 HEX 8.8', w * 0.5, h * 0.52, w - 60);
    }, { width: 256, height: 96, roughness: 0.38, metalness: 0.18 });

    mountSurfaceDecal('tray_front_label', frontPlate, matSpecDecal, [0.16 * S, 0.036 * S], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });
  }

  const spawnBolt = (idx, spec) => {
    const grp = makeGroup(`hex_bolt_${idx}`);
    const lenMul = spec.len || 1.0;
    const shankGeo = lenMul > 1.1 ? shankLongGeo : (lenMul < 0.85 ? shankShortGeo : shankMedGeo);
    const shankL = L.shankLen * lenMul;
    const halfTotal = (L.headH + shankL) * 0.5;
    const headMat = spec.brass ? matBrass : matBolt;
    const shankMat = spec.brass ? matBrass : (spec.darkShank ? matShank : matBolt);

    const head = makeMesh(`bolt_head_${idx}`, hexHeadGeo, headMat);
    head.position.set(0, -halfTotal + L.headH * 0.5, 0);
    grp.add(head);

    const shank = makeMesh(`bolt_shank_${idx}`, shankGeo, shankMat);
    shank.position.set(0, -halfTotal + L.headH - 0.002 * S, 0);
    grp.add(shank);

    if (spec.withWasher) {
      const wMesh = makeMesh(`bolt_washer_${idx}`, washerGeo, spec.brass ? matBolt : matBrass);
      wMesh.position.set(0, -halfTotal + L.headH + L.washerH * 0.55, 0);
      grp.add(wMesh);
    }
    if (spec.withNut) {
      const nMesh = makeMesh(`bolt_threaded_nut_${idx}`, hexNutGeo, spec.brass ? matBolt : matBrass);
      nMesh.position.set(0, -halfTotal + L.headH + shankL * (spec.nutFrac || 0.62), 0);
      nMesh.rotation.y = 0.42;
      grp.add(nMesh);
    }

    grp.position.set(spec.x, spec.y, spec.z);
    grp.rotation.set(spec.rx, spec.ry, spec.rz);
    animGroup.add(grp);
    return grp;
  };

  const fY = L.trayFloorY;
  const rFlat = L.rHead * 0.866;
  const rX = (L.spreadX * 0.5 - L.trayRim - 0.065 * S);
  const rZ = (L.spreadZ * 0.5 - L.trayRim - 0.055 * S);

  const baseLayer = [
    { x: -rX * 0.52, y: fY + rFlat, z:  rZ * 0.36, rx: 0.04, ry:  0.32, rz:  Math.PI * 0.5, len: 1.0, darkShank: false },
    { x:  rX * 0.48, y: fY + rFlat, z:  rZ * 0.42, rx: -0.04, ry: -0.52, rz: -Math.PI * 0.5, len: 1.0, darkShank: true },
    { x: -rX * 0.46, y: fY + rFlat, z: -rZ * 0.34, rx: -0.05, ry: -0.28, rz:  Math.PI * 0.5, len: 1.22, darkShank: false },
    { x:  rX * 0.44, y: fY + rFlat, z: -rZ * 0.38, rx: 0.05, ry:  0.64, rz: -Math.PI * 0.5, len: 0.78, brass: true },
    { x:  0.00 * S,  y: fY + rFlat, z:  rZ * 0.14, rx: 0.03, ry:  1.18, rz:  Math.PI * 0.5, len: 1.0, darkShank: true },
    { x: -rX * 0.06, y: fY + rFlat, z: -rZ * 0.16, rx: -0.03, ry: -1.36, rz: -Math.PI * 0.5, len: 1.22, darkShank: false },
    { x: -rX * 0.72, y: fY + rFlat, z:  0.02 * S,  rx: 0.02, ry:  1.52, rz:  Math.PI * 0.5, len: 0.78, darkShank: true }
  ];

  const midLayer = [
    { x: -rX * 0.24, y: fY + rFlat * 1.92, z:  rZ * 0.22, rx:  0.18, ry:  0.76, rz:  Math.PI * 0.5 - 0.16, len: 1.0, withWasher: true },
    { x:  rX * 0.26, y: fY + rFlat * 1.94, z:  rZ * 0.16, rx: -0.16, ry: -0.84, rz: -Math.PI * 0.5 + 0.18, len: 1.22, darkShank: true },
    { x: -rX * 0.22, y: fY + rFlat * 1.96, z: -rZ * 0.20, rx: -0.14, ry: -0.44, rz:  Math.PI * 0.5 + 0.14, len: 1.0, brass: true },
    { x:  rX * 0.22, y: fY + rFlat * 1.90, z: -rZ * 0.22, rx:  0.15, ry:  0.48, rz: -Math.PI * 0.5 - 0.12, len: 0.78, darkShank: false },
    { x:  0.02 * S,  y: fY + rFlat * 2.15, z: -rZ * 0.02, rx:  0.12, ry:  1.42, rz:  Math.PI * 0.5 - 0.22, len: 1.22, darkShank: true }
  ];

  const crownLayer = [
    { x: -rX * 0.10, y: fY + rFlat * 2.86, z:  rZ * 0.08, rx:  0.24, ry:  0.54, rz:  Math.PI * 0.5 - 0.34, len: 1.22, withWasher: true, withNut: true, nutFrac: 0.64 },
    { x:  rX * 0.12, y: fY + rFlat * 2.80, z: -rZ * 0.08, rx: -0.20, ry: -0.68, rz: -Math.PI * 0.5 + 0.28, len: 1.0, brass: true, withNut: true, nutFrac: 0.58 },
    { x: -rX * 0.02, y: fY + rFlat * 3.18, z:  rZ * 0.02, rx:  0.14, ry: -0.24, rz:  Math.PI * 0.5 - 0.42, len: 1.0, darkShank: false }
  ];

  const heapingLayer = [
    { x:  rX * 0.58, y: fY + rFlat * 1.55, z:  0.04 * S,  rx:  0.22, ry:  1.38, rz: -Math.PI * 0.5 + 0.24, len: 0.78, darkShank: true },
    { x: -rX * 0.44, y: fY + rFlat * 1.88, z:  rZ * 0.04, rx: -0.18, ry: -1.12, rz:  Math.PI * 0.5 - 0.20, len: 1.0, darkShank: false },
    { x:  rX * 0.04, y: fY + rFlat * 3.68, z: -rZ * 0.04, rx: -0.26, ry:  0.94, rz:  Math.PI * 0.5 - 0.48, len: 1.22, withWasher: true, withNut: true, nutFrac: 0.70 },
    { x: -rX * 0.18, y: fY + rFlat * 2.95, z: -rZ * 0.14, rx:  0.18, ry: -0.36, rz: -Math.PI * 0.5 + 0.32, len: 0.78, brass: true },
    { x:  rX * 0.24, y: fY + rFlat * 2.75, z:  rZ * 0.18, rx: -0.22, ry:  0.42, rz:  Math.PI * 0.5 - 0.28, len: 1.0, darkShank: true },
    { x:  0.00 * S,  y: fY + rFlat * 4.02, z:  rZ * 0.06, rx:  0.30, ry: -0.78, rz: -Math.PI * 0.5 + 0.52, len: 1.0, darkShank: false }
  ];

  const activeBolts = [
    ...baseLayer,
    ...(L.densityTier >= 1 ? midLayer : midLayer.slice(0, 2)),
    ...(L.densityTier >= 1 ? crownLayer : []),
    ...(L.densityTier >= 2 ? heapingLayer : [])
  ];

  let heroBoltGrp = null;
  activeBolts.forEach((b, idx) => {
    const grp = spawnBolt(idx + 1, b);
    if (idx === (L.densityTier >= 1 ? 12 : 7)) heroBoltGrp = grp;
  });
  if (heroBoltGrp) markNamedPart(heroBoltGrp);

  const looseNuts = [
    { x: -rX * 0.76, y: fY + L.nutH * 0.5, z:  rZ * 0.62, rx: 0, ry: 0.35, rz: 0, brass: true },
    { x:  rX * 0.74, y: fY + L.nutH * 0.5, z: -rZ * 0.54, rx: 0, ry: 0.85, rz: 0, brass: false },
    { x:  rX * 0.14, y: fY + L.nutH * 0.5, z:  rZ * 0.76, rx: 0, ry: 0.18, rz: 0, brass: true },
    { x: -rX * 0.36, y: fY + L.nutH * 0.5, z: -rZ * 0.72, rx: 0, ry: 0.62, rz: 0, brass: false },
    { x:  rX * 0.66, y: fY + L.nutH * 1.48, z:  rZ * 0.52, rx: 0.22, ry: 0.44, rz: 0.18, brass: true },
    { x: -rX * 0.62, y: fY + L.nutH * 1.42, z: -rZ * 0.46, rx: -0.18, ry: 0.92, rz: -0.16, brass: false }
  ];
  const nutCount = L.densityTier === 0 ? 3 : (L.densityTier === 1 ? 5 : 6);
  for (let i = 0; i < nutCount; i++) {
    const n = looseNuts[i];
    const nutMesh = makeMesh(`loose_hex_nut_${i + 1}`, hexNutGeo, n.brass ? matBrass : matBolt);
    nutMesh.position.set(n.x, n.y, n.z);
    nutMesh.rotation.set(n.rx, n.ry, n.rz);
    animGroup.add(nutMesh);
  }

  const looseWashers = [
    { x: -rX * 0.58, y: fY + L.washerH * 0.5, z:  rZ * 0.74, ry: 0.2, dark: true },
    { x:  rX * 0.68, y: fY + L.washerH * 0.5, z:  rZ * 0.66, ry: 0.6, dark: false },
    { x:  rX * 0.24, y: fY + L.washerH * 0.5, z: -rZ * 0.74, ry: 0.4, dark: true },
    { x: -rX * 0.78, y: fY + L.washerH * 0.5, z: -rZ * 0.24, ry: 0.9, dark: false },
    { x:  rX * 0.76, y: fY + L.washerH * 0.5, z:  0.04 * S,   ry: 0.1, dark: true }
  ];
  const washerCount = L.densityTier === 0 ? 3 : (L.densityTier === 1 ? 4 : 5);
  for (let i = 0; i < washerCount; i++) {
    const wSpec = looseWashers[i];
    const wMesh = makeMesh(`loose_washer_${i + 1}`, washerGeo, wSpec.dark ? matShank : matBrass);
    wMesh.position.set(wSpec.x, wSpec.y, wSpec.z);
    wMesh.rotation.y = wSpec.ry;
    animGroup.add(wMesh);
  }

  const tagW = 0.115 * S;
  const tagD = 0.062 * S;
  const tagH = 0.008 * S;
  const tagPts = [
    [-tagW * 0.5, -tagD * 0.5],
    [ tagW * 0.34, -tagD * 0.5],
    [ tagW * 0.5, -tagD * 0.22],
    [ tagW * 0.5,  tagD * 0.22],
    [ tagW * 0.34,  tagD * 0.5],
    [-tagW * 0.5,  tagD * 0.5]
  ];
  const tagGeo = makeBeveledExtrude(tagPts, tagH, 0.002 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const tagGrp = markNamedPart(makeGroup('parts_inspection_tag'));
  const tagMesh = makeMesh('parts_tag_card', tagGeo, matTag);
  tagGrp.add(tagMesh);
  tagGeo.dispose();

  const eyeletGeo = makeBeveledExtrude(
    makeRegularPoly(10, 0.0095 * S, 0),
    tagH + 0.003 * S,
    0.0012 * S,
    { axis: 'y', bevelSegments: 1, holes: [makeRegularPoly(8, 0.005 * S, 0).reverse()] }
  );
  const eyelet = makeMesh('parts_tag_eyelet', eyeletGeo, matBrass);
  eyelet.position.set(tagW * 0.34, 0, 0);
  tagGrp.add(eyelet);
  eyeletGeo.dispose();

  const cordGeo = makeTaperedTube(
    [
      [tagW * 0.36, 0.002 * S, 0],
      [tagW * 0.58, 0.008 * S, -0.018 * S],
      [tagW * 0.82, 0.014 * S, -0.044 * S]
    ],
    [0.0042 * S, 0.0040 * S, 0.0038 * S],
    8, 6, { capEnds: true }
  );
  const cord = makeMesh('parts_tag_cord', cordGeo, matCord);
  tagGrp.add(cord);
  cordGeo.dispose();

  if (hasMagneticTray) {
    tagGrp.position.set(-L.spreadX * 0.5 - 0.045 * S, tagH * 0.55, L.spreadZ * 0.28);
    tagGrp.rotation.set(0, -0.46, 0);
  } else {
    tagGrp.position.set(-rX * 0.72, tagH * 0.55, rZ * 0.78);
    tagGrp.rotation.set(0, 0.38, 0);
  }
  animGroup.add(tagGrp);

  const matTagDecal = makeCanvasDecal('mat_bolt_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE6D2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4B2E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOT #88', 20, h * 0.36, w - 56);
    ctx2d.fillStyle = '#A84B2A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('HEX M12', 20, h * 0.68, w - 56);
  }, { width: 192, height: 96, roughness: 0.78, metalness: 0.02 });

  mountSurfaceDecal('parts_tag_label', tagMesh, matTagDecal, [tagW * 0.76, tagD * 0.78], {
    face: '+y',
    offsetUV: [-tagW * 0.08, 0],
    surfaceOffset: 0.0025 * S,
    parent: tagGrp
  });

  if (!hasMagneticTray) {
    const badgeGeo = makeRoundedBox(0.024 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.4);
    const badge = markNamedPart(makeMesh('pile_status_marker', badgeGeo, matGlow, false));
    badge.position.set(rX * 0.66, 0.006 * S, rZ * 0.72);
    animGroup.add(badge);
    badgeGeo.dispose();
  }

  hexHeadGeo.dispose();
  shankMedGeo.dispose();
  shankLongGeo.dispose();
  shankShortGeo.dispose();
  hexNutGeo.dispose();
  washerGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.apexY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [-L.spreadX * 0.34, L.slot1Y, L.spreadZ * 0.34], [0, 0.4, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_bolt_pile',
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