// Asset: wooden_gangplank | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Deployable timber ship-to-dock boarding gangplank with rear anchor sill, hinged ramp, cleats, rope stanchions & dock lantern.

export const meta = {
  id: 'wooden_gangplank',
  name: 'Wooden Gangplank',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'deployable_ramp', 'maritime_boarding', 'customizable_colorway'],
  sceneTags: ['gangplank', 'dock', 'pirate', 'harbor', 'maritime', 'wood', 'bridge', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Mid-deck walkway surface on the gangplank for crates, barrels, or boarding props',
    slot_1: 'Ship-side anchor sill deck mount for mooring gear or harbor props',
    slot_2: 'Pier-side boarding lip anchor for dock props or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'dark_galley', 'sunbleached_pier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plankLength: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 1.8,
      max: 3.2,
      step: 0.2
    },
    hasRopeRails: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    cleatCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 9,
      step: 1
    },
    openAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Weathered Oak Gangplank',
      values: { colorway: 'weathered_oak', accentColor: '', plankLength: 2.4, hasRopeRails: true, cleatCount: 6, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Bare Boarding Plank',
      values: { colorway: 'sunbleached_pier', accentColor: '', plankLength: 1.8, hasRopeRails: false, cleatCount: 4, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Galley Boarding Bridge',
      values: { colorway: 'dark_galley', accentColor: '#D4A24C', plankLength: 3.2, hasRopeRails: true, cleatCount: 9, openAmount: 0.15, nightMode: false }
    },
    night_or_state: {
      label: 'Raised Night Harbor Plank',
      values: { colorway: 'dark_galley', accentColor: '#FF9E2C', plankLength: 2.4, hasRopeRails: true, cleatCount: 7, openAmount: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Long Unrailed Pier Ramp',
      values: { colorway: 'sunbleached_pier', accentColor: '#00E5FF', plankLength: 2.8, hasRopeRails: false, cleatCount: 8, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_dock_bollard',
    'coiled_ship_rope',
    'harbor_pier_lantern',
    'wooden_cargo_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'dark_galley', 'sunbleached_pier'], 'weathered_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plankLength = clamp(options.plankLength, 1.8, 3.2, 2.4);
  const hasRopeRails = options.hasRopeRails !== undefined ? Boolean(options.hasRopeRails) : true;
  const cleatCount = clampInt(options.cleatCount, 4, 9, 6);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, plankLength, hasRopeRails, cleatCount, openAmount, nightMode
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
    weathered_oak: {
      wood: '#9C6B3F', woodAlt: '#8A5C34', timber: '#634022',
      rope: '#D7BC8A', iron: '#3A414A', brass: '#D4A24C',
      lamp: '#FF9E2C', glass: '#B7E2F4'
    },
    dark_galley: {
      wood: '#6E4726', woodAlt: '#5C3A1E', timber: '#412815',
      rope: '#C4A676', iron: '#2E343D', brass: '#DFAA46',
      lamp: '#FF8A2B', glass: '#A4D3E8'
    },
    sunbleached_pier: {
      wood: '#B7936B', woodAlt: '#A4805A', timber: '#7A5D41',
      rope: '#E2CCA0', iron: '#4B535E', brass: '#CFA052',
      lamp: '#FFB347', glass: '#C7ECFA'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const plankW = 0.98;
  const chockH = 0.044;
  const sillH = 0.126;
  const sillD = 0.28;
  const sillW = plankW + 0.44;
  const sillZ = -plankLength * 0.5 + sillD * 0.5;
  const hingeY = chockH + sillH;
  const hingeZ = sillZ + sillD * 0.5 - 0.022;
  const rampLen = plankLength - sillD + 0.022;
  const plankThick = 0.056;
  const stringerH = 0.072;
  const stringerW = 0.068;
  const cleatH = 0.026;
  const cleatD = 0.052;
  const postH = 0.78;
  const postThick = 0.062;
  const restSlopeRad = Math.asin(Math.min(0.22, (hingeY - plankThick * 0.5 - 0.008) / rampLen));

  const L = strictLayout({
    plankLength, plankW, chockH, sillH, sillD, sillW, sillZ,
    hingeY, hingeZ, rampLen, plankThick, stringerH, stringerW,
    cleatH, cleatD, postH, postThick, restSlopeRad,
    hasRopeRails, cleatCount
  });

  const smooth = roleProfile.smoothness || 2.35;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_plank_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: weather
  });
  const matWoodAlt = makeMat('mat_plank_wood_alt', 'wood_natural', {
    color: pal.woodAlt, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: weather
  });
  const matTimber = makeMat('mat_timber_dark', 'wood_natural', {
    color: pal.timber, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: weather
  });
  const matRope = makeMat('mat_rope_hemp', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_iron_forged', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: weather
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.22,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matStencil = makeCanvasDecal('mat_deck_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(46, 31, 18, 0.72)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.save();
    ctx2d.translate(18, 16);
    ctx2d.scale(0.36, 0.75);
    drawCivilizationMotif(ctx2d, 256, 128, 'maritime_anchor', {
      primaryColor: '#2E1F12',
      accentColor: '#D4A24C',
      transparentBg: true
    });
    ctx2d.restore();
    ctx2d.fillStyle = 'rgba(46, 31, 18, 0.82)';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BERTH 04', w * 0.65, h * 0.52, w * 0.52);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_plank_wood) matByName.mat_plank_wood.color.set(p.wood);
    if (matByName.mat_plank_wood_alt) matByName.mat_plank_wood_alt.color.set(p.woodAlt);
    if (matByName.mat_timber_dark) matByName.mat_timber_dark.color.set(p.timber);
    if (matByName.mat_rope_hemp) matByName.mat_rope_hemp.color.set(p.rope);
    if (matByName.mat_iron_forged) matByName.mat_iron_forged.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(lHex);
      setDayEmissive(matByName.mat_lantern_core, lHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, lHex, 1.45);
    }
  });

  // --- Stationary Ship-Side Timber Anchor Sill (animGroup) ---
  const chockGeo = makeRoundedBox(0.24, L.chockH, L.sillD + 0.04, 0.012, 2, smooth);
  for (const sx of [-1, 1]) {
    const chock = makeMesh(`sill_chock_${sx > 0 ? 'l' : 'r'}`, chockGeo, matTimber);
    chock.position.set(sx * (L.sillW * 0.36), L.chockH * 0.5, L.sillZ);
    animGroup.add(chock);
  }
  chockGeo.dispose();

  const sillGeo = makeRoundedBox(L.sillW, L.sillH, L.sillD, 0.018, 2, smooth);
  const sillMesh = markNamedPart(makeMesh('gangplank_anchor_sill', sillGeo, matTimber));
  sillMesh.position.set(0, L.chockH + L.sillH * 0.5, L.sillZ);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const sillStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058, L.sillH + 0.016, L.sillD + 0.018, 0.008, 1, 2.8));
  const ringGeo = new THREE.TorusGeometry(0.044, 0.011, 8, 14);
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.046, 0.072, 0.010, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.011, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xStrap = sx * (L.plankW * 0.33);
    const strap = makeMesh(`sill_iron_strap_${tag}`, sillStrapGeo, matIron);
    strap.position.set(xStrap, L.chockH + L.sillH * 0.5, L.sillZ);
    animGroup.add(strap);

    const ring = makeMesh(`sill_mooring_ring_${tag}`, ringGeo, matIron);
    ring.position.set(xStrap, L.chockH + L.sillH * 0.52, L.sillZ - L.sillD * 0.5 - 0.022);
    ring.rotation.x = 0.25;
    animGroup.add(ring);

    const knuckle = makeMesh(`hinge_knuckle_${tag}`, knuckleGeo, matIron);
    knuckle.position.set(xStrap, L.hingeY, L.hingeZ - 0.012);
    animGroup.add(knuckle);

    const rev = makeMesh(`sill_strap_rivet_${tag}`, rivetGeo, matBrass);
    rev.position.set(xStrap, L.chockH + L.sillH + 0.008, L.sillZ - 0.05);
    animGroup.add(rev);
  }
  sillStrapGeo.dispose();
  ringGeo.dispose();
  knuckleGeo.dispose();

  // Asymmetric Left Wing (+X): Mooring Bollard, Coiled Rope & Brass Dock Lantern
  const wingX = L.sillW * 0.43;
  const bollardGeo = makeLatheProfile([
    [0, 0], [0.068, 0], [0.064, 0.03], [0.050, 0.05], [0.046, 0.17],
    [0.064, 0.20], [0.066, 0.235], [0.048, 0.255], [0, 0.26]
  ], 14);
  const bollardMesh = markNamedPart(makeMesh('sill_mooring_bollard', bollardGeo, matTimber));
  bollardMesh.position.set(wingX, L.chockH + L.sillH - 0.012, L.sillZ - 0.015);
  animGroup.add(bollardMesh);
  bollardGeo.dispose();

  const bollardCapGeo = makeLatheProfile([
    [0, 0], [0.068, 0], [0.064, 0.018], [0.042, 0.030], [0, 0.034]
  ], 14);
  const bollardCap = makeMesh('bollard_brass_cap', bollardCapGeo, matBrass);
  bollardCap.position.set(wingX, L.chockH + L.sillH + 0.228, L.sillZ - 0.015);
  animGroup.add(bollardCap);
  bollardCapGeo.dispose();

  const coilPts = [];
  for (let i = 0; i <= 28; i++) {
    const t = i / 28;
    const ang = t * Math.PI * 5.0;
    const rCoil = 0.064 + t * 0.022;
    coilPts.push([wingX + Math.cos(ang) * rCoil, L.chockH + L.sillH + 0.016 + t * 0.075, L.sillZ - 0.015 + Math.sin(ang) * rCoil]);
  }
  const coilGeo = makeTaperedTube(coilPts, 0.015, 28, 8, { closed: false });
  const coilMesh = markNamedPart(makeMesh('bollard_rope_coil', coilGeo, matRope));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  // Dockside Brass Lantern on Curved Iron Post (+X rear corner, clear of ramp sweep)
  const lPostX = L.sillW * 0.455;
  const lPostZ = L.sillZ - L.sillD * 0.34;
  const lBaseY = L.chockH + L.sillH - 0.01;
  const lanternPostGeo = makeTaperedTube([
    [lPostX, lBaseY, lPostZ],
    [lPostX, lBaseY + 0.42, lPostZ],
    [lPostX, lBaseY + 0.62, lPostZ + 0.03],
    [lPostX + 0.04, lBaseY + 0.70, lPostZ + 0.10],
    [lPostX + 0.06, lBaseY + 0.66, lPostZ + 0.14]
  ], [0.018, 0.015, 0.014, 0.012, 0.011], 18, 8);
  const lanternPost = markNamedPart(makeMesh('dock_lantern_post', lanternPostGeo, matIron));
  animGroup.add(lanternPost);
  lanternPostGeo.dispose();

  const lanternX = lPostX + 0.06;
  const lanternY = lBaseY + 0.56;
  const lanternZ = lPostZ + 0.14;
  const hoodGeo = makeLatheProfile([
    [0, 0], [0.072, 0], [0.068, 0.016], [0.036, 0.056], [0.018, 0.078], [0, 0.088]
  ], 12);
  const lanternHood = markNamedPart(makeMesh('dock_lantern_hood', hoodGeo, matBrass));
  lanternHood.position.set(lanternX, lanternY + 0.045, lanternZ);
  animGroup.add(lanternHood);
  hoodGeo.dispose();

  const lBaseGeo = makeLatheProfile([
    [0, 0], [0.052, 0], [0.064, 0.018], [0.056, 0.032], [0, 0.032]
  ], 12);
  const lanternBase = makeMesh('dock_lantern_base', lBaseGeo, matBrass);
  lanternBase.position.set(lanternX, lanternY - 0.082, lanternZ);
  animGroup.add(lanternBase);
  lBaseGeo.dispose();

  const lCoreGeo = new THREE.CylinderGeometry(0.026, 0.024, 0.076, 10);
  const lanternCore = makeMesh('dock_lantern_core', lCoreGeo, matLanternCore, false);
  lanternCore.position.set(lanternX, lanternY - 0.010, lanternZ);
  animGroup.add(lanternCore);
  lCoreGeo.dispose();

  const lGlassGeo = new THREE.CylinderGeometry(0.050, 0.044, 0.098, 12);
  const lanternGlass = makeMesh('dock_lantern_glass', lGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternY - 0.008, lanternZ);
  animGroup.add(lanternGlass);
  lGlassGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const rx = Math.cos(a) * 0.054;
    const rz = Math.sin(a) * 0.054;
    const rib = makeStrutBetween(
      `dock_lantern_rib_${i + 1}`,
      [lanternX + rx, lanternY - 0.058, lanternZ + rz],
      [lanternX + rx, lanternY + 0.052, lanternZ + rz],
      0.006, matIron, { embed: 0.006, radialSeg: 6, parent: animGroup }
    );
    rib.castShadow = false;
  }

  // Asymmetric Right Wing (-X): Forged Iron Dock Tie-Down Cleat
  const tieX = -L.sillW * 0.42;
  const tieBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.024, 0.13, 0.006, 1, 2.8));
  const tieBase = makeMesh('sill_tie_cleat_base', tieBaseGeo, matIron);
  tieBase.position.set(tieX, L.chockH + L.sillH + 0.006, L.sillZ);
  animGroup.add(tieBase);
  tieBaseGeo.dispose();

  const tieHornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.10, 0.025], [0.10, 0.025], [0.068, 0.0], [0.028, -0.022],
    [-0.028, -0.022], [-0.068, 0.0]
  ], 0.028, 0.005, { axis: 'x', cornerRadius: 0.006, bevelSegments: 1 }));
  const tieHorn = markNamedPart(makeMesh('sill_tie_cleat_horn', tieHornGeo, matIron));
  tieHorn.position.set(tieX, L.chockH + L.sillH + 0.044, L.sillZ);
  animGroup.add(tieHorn);
  tieHornGeo.dispose();

  // --- Hinged Gangplank Ramp Assembly (lid_pivot -> lid_open_offset) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'gangplank_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [L.restSlopeRad - openAmount * 1.15, 0, 0]
  });

  // Continuous Forged Iron Hinge Pin along X at local z = 0
  const pinGeo = new THREE.CylinderGeometry(0.017, 0.017, L.plankW * 0.80, 10);
  const hingePin = markNamedPart(makeMesh('gangplank_hinge_pin', pinGeo, matBrass));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, 0, 0);
  lidOffset.add(hingePin);
  pinGeo.dispose();

  // 3 Sculpted Tapered Longitudinal Under-Stringers (clear of floor at front lip)
  const stringerEndZ = L.rampLen - 0.16;
  const stringerGeo = makeBeveledExtrude([
    [0.02, -L.plankThick * 0.42],
    [stringerEndZ, -L.plankThick * 0.42],
    [stringerEndZ - 0.14, -L.plankThick * 0.5 - L.stringerH],
    [0.14, -L.plankThick * 0.5 - L.stringerH]
  ], L.stringerW, 0.008, { axis: 'x', cornerRadius: 0.010, bevelSegments: 1 });
  for (const [sIdx, sx] of [[1, -L.plankW * 0.37], [2, 0], [3, L.plankW * 0.37]]) {
    const strMesh = makeMesh(`ramp_stringer_${sIdx}`, stringerGeo, matTimber);
    strMesh.position.set(sx, 0, 0);
    lidOffset.add(strMesh);
  }
  stringerGeo.dispose();

  // 3 Heavy Deck Planks (wide central hero plank for unobstructed stencil decal + twin side planks)
  const centerPlankW = 0.44;
  const sidePlankW = (L.plankW - centerPlankW - 0.028) * 0.5;
  const centerPlankGeo = makeRoundedBox(centerPlankW, L.plankThick, L.rampLen - 0.02, 0.012, 2, smooth);
  const centerPlank = markNamedPart(makeMesh('deck_plank_center', centerPlankGeo, matWood));
  centerPlank.position.set(0, 0, L.rampLen * 0.5);
  lidOffset.add(centerPlank);
  centerPlankGeo.dispose();

  const sidePlankGeo = makeRoundedBox(sidePlankW, L.plankThick, L.rampLen - 0.02, 0.012, 2, smooth);
  for (const sx of [-1, 1]) {
    const sp = makeMesh(`deck_plank_${sx > 0 ? 'l' : 'r'}`, sidePlankGeo, matWoodAlt);
    sp.position.set(sx * (centerPlankW * 0.5 + 0.014 + sidePlankW * 0.5), (rand() - 0.5) * 0.004, L.rampLen * 0.5);
    sp.rotation.z = (rand() - 0.5) * 0.018;
    lidOffset.add(sp);
  }
  sidePlankGeo.dispose();

  // Maritime Berth Stencil Decal on Unobstructed Front Boarding Zone
  mountSurfaceDecal('gangplank_berth_stencil', centerPlank, matStencil, [0.36, 0.18], {
    face: '+y',
    offsetUV: [0, -(L.rampLen * 0.5 - 0.24)],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // Transverse Anti-Slip Traction Cleats + Domed Iron Rivets
  const cleatGeo = makeRoundedBox(L.plankW - 0.09, L.cleatH, L.cleatD, 0.007, 1, 2.5);
  const cleatStartZ = 0.22;
  const cleatEndZ = L.rampLen - 0.44;
  for (let i = 0; i < L.cleatCount; i++) {
    const t = L.cleatCount > 1 ? i / (L.cleatCount - 1) : 0.5;
    const cz = cleatStartZ + t * (cleatEndZ - cleatStartZ);
    const cleat = makeMesh(`deck_cleat_${i + 1}`, cleatGeo, i % 2 === 0 ? matTimber : matWoodAlt);
    cleat.position.set(0, L.plankThick * 0.5 + L.cleatH * 0.5 - 0.004, cz);
    cleat.rotation.y = (rand() - 0.5) * 0.025;
    lidOffset.add(cleat);

    for (const sx of [-1, 1]) {
      const cr = makeMesh(`cleat_rivet_${i + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
      cr.position.set(sx * (L.plankW * 0.38), L.plankThick * 0.5 + L.cleatH - 0.001, cz);
      lidOffset.add(cr);
    }
  }
  cleatGeo.dispose();

  // Rear Forged Iron Hinge Straps on Deck
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.018, 0.34, 0.005, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xHinge = sx * (L.plankW * 0.33);
    const hs = makeMesh(`deck_hinge_strap_${tag}`, hingeStrapGeo, matIron);
    hs.position.set(xHinge, L.plankThick * 0.5 + 0.007, 0.16);
    lidOffset.add(hs);

    const hRev = makeMesh(`hinge_strap_rivet_${tag}`, rivetGeo, matBrass);
    hRev.position.set(xHinge, L.plankThick * 0.5 + 0.017, 0.28);
    lidOffset.add(hRev);
  }
  hingeStrapGeo.dispose();

  // Side Timber Toe-Curbs & Forged Iron Edge Brackets
  const curbGeo = makeRoundedBox(0.044, 0.046, L.rampLen - 0.14, 0.009, 1, smooth);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, L.plankThick + L.stringerH + 0.024, 0.056, 0.005, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const curb = makeMesh(`deck_curb_${tag}`, curbGeo, matTimber);
    curb.position.set(sx * (L.plankW * 0.5 - 0.022), L.plankThick * 0.5 + 0.018, L.rampLen * 0.5);
    lidOffset.add(curb);

    for (const [bIdx, bFrac] of [[1, 0.24], [2, 0.74]]) {
      const brk = makeMesh(`curb_bracket_${tag}_${bIdx}`, bracketGeo, matIron);
      brk.position.set(sx * (L.plankW * 0.5 + 0.006), -L.stringerH * 0.36, L.rampLen * bFrac);
      lidOffset.add(brk);
    }
  }
  curbGeo.dispose();
  bracketGeo.dispose();

  // Front Iron-Shod Boarding Lip & Twin Grappling Hooks
  const lipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.08, L.plankThick * 0.5 + 0.008],
    [0.05, L.plankThick * 0.5 - 0.012],
    [0.08, -L.plankThick * 0.45],
    [-0.08, -L.plankThick * 0.45]
  ], L.plankW + 0.014, 0.006, { axis: 'x', cornerRadius: 0.006, bevelSegments: 1 }));
  const lipMesh = markNamedPart(makeMesh('boarding_iron_lip', lipGeo, matIron));
  lipMesh.position.set(0, 0, L.rampLen - 0.02);
  lidOffset.add(lipMesh);
  lipGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xHook = sx * (L.plankW * 0.42);
    const hookGeo = makeTaperedTube([
      [xHook, L.plankThick * 0.2, L.rampLen - 0.06],
      [xHook, L.plankThick * 0.32, L.rampLen + 0.05],
      [xHook, L.plankThick * 0.05, L.rampLen + 0.11],
      [xHook, -L.plankThick * 0.55, L.rampLen + 0.09]
    ], [0.016, 0.015, 0.013, 0.010], 14, 8);
    const hookMesh = makeMesh(`boarding_claw_hook_${tag}`, hookGeo, matIron);
    lidOffset.add(hookMesh);
    hookGeo.dispose();

    const lipRev = makeMesh(`lip_rivet_${tag}`, rivetGeo, matBrass);
    lipRev.position.set(sx * (L.plankW * 0.28), L.plankThick * 0.5 + 0.010, L.rampLen - 0.04);
    lidOffset.add(lipRev);
  }
  rivetGeo.dispose();

  // Optional Rope Handrails & Turned Stanchion Posts (structure toggle)
  if (L.hasRopeRails) {
    const postCount = 3;
    const zPosts = [0.22, L.rampLen * 0.50, L.rampLen - 0.24];
    const postGeo = makeRoundedBox(L.postThick, L.postH, L.postThick, 0.014, 2, smooth, 0.86);
    const baseSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postThick + 0.026, 0.064, L.postThick + 0.026, 0.008, 1, 2.8));
    const capGeo = makeLatheProfile([
      [0, 0], [0.036, 0], [0.038, 0.016], [0.026, 0.040], [0, 0.048]
    ], 10);
    const eyeRingGeo = new THREE.TorusGeometry(0.024, 0.007, 8, 12);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const xPost = sx * (L.plankW * 0.5 - 0.032);
      const topRopePts = [];
      const midRopePts = [];

      for (let i = 0; i < postCount; i++) {
        const zp = zPosts[i];
        const sock = makeMesh(`stanchion_socket_${tag}_${i + 1}`, baseSocketGeo, matIron);
        sock.position.set(xPost, L.plankThick * 0.5 + 0.026, zp);
        lidOffset.add(sock);

        const post = markNamedPart(makeMesh(`stanchion_post_${tag}_${i + 1}`, postGeo, matTimber));
        post.position.set(xPost, L.plankThick * 0.5 + L.postH * 0.5, zp);
        post.rotation.z = sx * -0.025;
        lidOffset.add(post);

        const cap = makeMesh(`stanchion_cap_${tag}_${i + 1}`, capGeo, matBrass);
        cap.position.set(xPost + sx * 0.018, L.plankThick * 0.5 + L.postH - 0.006, zp);
        lidOffset.add(cap);

        const ring = makeMesh(`stanchion_ring_${tag}_${i + 1}`, eyeRingGeo, matBrass);
        ring.position.set(xPost - sx * 0.028, L.plankThick * 0.5 + L.postH - 0.072, zp);
        ring.rotation.y = Math.PI * 0.5;
        lidOffset.add(ring);

        topRopePts.push([xPost - sx * 0.028, L.plankThick * 0.5 + L.postH - 0.072, zp]);
        midRopePts.push([xPost - sx * 0.026, L.plankThick * 0.5 + L.postH * 0.50, zp]);
      }

      const sampledTop = [];
      const sampledMid = [];
      for (let seg = 0; seg < postCount - 1; seg++) {
        const p0 = topRopePts[seg];
        const p1 = topRopePts[seg + 1];
        const m0 = midRopePts[seg];
        const m1 = midRopePts[seg + 1];
        const steps = 8;
        for (let s = 0; s <= steps; s++) {
          if (seg > 0 && s === 0) continue;
          const u = s / steps;
          const sag = Math.sin(u * Math.PI) * 0.072;
          sampledTop.push([p0[0], p0[1] - sag, p0[2] + (p1[2] - p0[2]) * u]);
          sampledMid.push([m0[0], m0[1] - sag * 0.65, m0[2] + (m1[2] - m0[2]) * u]);
        }
      }

      const topRopeGeo = makeTaperedTube(sampledTop, 0.020, 20, 8);
      const topRope = markNamedPart(makeMesh(`handrail_rope_top_${tag}`, topRopeGeo, matRope));
      lidOffset.add(topRope);
      topRopeGeo.dispose();

      const midRopeGeo = makeTaperedTube(sampledMid, 0.014, 18, 7);
      const midRope = makeMesh(`handrail_rope_mid_${tag}`, midRopeGeo, matRope);
      lidOffset.add(midRope);
      midRopeGeo.dispose();

      const pTail = topRopePts[postCount - 1];
      const tailGeo = makeTaperedTube([
        pTail,
        [pTail[0] + sx * 0.012, pTail[1] - 0.11, pTail[2] + 0.04],
        [pTail[0] + sx * 0.018, pTail[1] - 0.22, pTail[2] + 0.02]
      ], [0.018, 0.015, 0.012], 10, 7);
      const tailMesh = makeMesh(`handrail_rope_tail_${tag}`, tailGeo, matRope);
      lidOffset.add(tailMesh);
      tailGeo.dispose();
    }

    postGeo.dispose();
    baseSocketGeo.dispose();
    capGeo.dispose();
    eyeRingGeo.dispose();
  }

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('top_stack', lidOffset, [0, L.plankThick * 0.5 + L.cleatH, L.rampLen * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.sillW * 0.36, L.chockH + L.sillH, L.sillZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', lidOffset, [0, L.plankThick * 0.5, L.rampLen - 0.14], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addCollider({
    name: 'col_anchor_sill',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.chockH + L.sillH) * 0.5, L.sillZ],
    halfExtents: [L.sillW * 0.5, (L.chockH + L.sillH) * 0.5, L.sillD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_gangplank_deck',
    type: 'box',
    parentNode: lidOffset,
    center: [0, 0, L.rampLen * 0.5],
    halfExtents: [L.plankW * 0.5, (L.plankThick + L.stringerH) * 0.5, L.rampLen * 0.5],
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