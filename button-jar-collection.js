// Asset: button_jar_collection | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Cozy artisan wooden tray holding 2-3 glass apothecary button jars with hinged bail lid, cork & brass caps.
// Rig: hinge_mechanism (lid_pivot on hero bail jar) | Sockets: interior_socket, top_stack, slot_1.

export const meta = {
  id: 'button_jar_collection',
  name: 'Button Jar Collection',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_container', 'crafting_supply', 'customizable_colorway'],
  sceneTags: ['crafting', 'sewing', 'buttons', 'jar', 'apothecary', 'haberdashery', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hero hinged bail jar for sewing pickups or glowing craft charms',
    top_stack: 'Top center of the hinged hero jar lid for stacking spools, pin cushions, or small props',
    slot_1: 'Front tray alcove for placing loose buttons, thimbles, or small craft pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_warm',
      options: ['atelier_warm', 'pastel_haberdashery', 'vintage_apothecary']
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.46,
      max: 0.72,
      step: 0.02
    },
    jarCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasSpoolAndButtons: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Atelier Warm Trio',
      values: { colorway: 'atelier_warm', trayWidth: 0.58, jarCount: 3, hasSpoolAndButtons: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Apothecary Pair',
      values: { colorway: 'vintage_apothecary', trayWidth: 0.46, jarCount: 2, hasSpoolAndButtons: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Haberdashery Set',
      values: { colorway: 'pastel_haberdashery', trayWidth: 0.72, jarCount: 3, hasSpoolAndButtons: true, openAmount: 0.5, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Firefly Craft Jar',
      values: { colorway: 'vintage_apothecary', trayWidth: 0.60, jarCount: 3, hasSpoolAndButtons: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimal Twin',
      values: { colorway: 'pastel_haberdashery', trayWidth: 0.66, jarCount: 2, hasSpoolAndButtons: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_thread_spool_rack',
    'tailor_pincushion_set',
    'vintage_brass_shears',
    'patchwork_sewing_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_warm', 'pastel_haberdashery', 'vintage_apothecary'], 'atelier_warm');
  const trayWidth = clamp(options.trayWidth, 0.46, 0.72, 0.58);
  const jarCount = clampInt(options.jarCount, 2, 3, 3);
  const hasSpoolAndButtons = options.hasSpoolAndButtons !== undefined ? Boolean(options.hasSpoolAndButtons) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, trayWidth, jarCount, hasSpoolAndButtons, openAmount, nightMode, scale: scaleVal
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
    atelier_warm: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      cork: '#C49A6C',
      gasket: '#D95D4E',
      glass: '#D6EEF8',
      btnA: '#C93B4B',
      btnB: '#2F6FD6',
      btnC: '#E6A832',
      btnCream: '#FFF6E5',
      thread: '#3B8C5A',
      cushion: '#C93B4B',
      glow: '#FF9E2C'
    },
    pastel_haberdashery: {
      wood: '#C89B6E',
      woodDark: '#8F643E',
      brass: '#E2B866',
      steel: '#C5CFD8',
      cork: '#D1A97E',
      gasket: '#F28B82',
      glass: '#E2F4FC',
      btnA: '#F07188',
      btnB: '#66A6E8',
      btnC: '#74C69D',
      btnCream: '#FFF8EC',
      thread: '#B388EB',
      cushion: '#F07188',
      glow: '#FF6B9D'
    },
    vintage_apothecary: {
      wood: '#6E4726',
      woodDark: '#472D18',
      brass: '#C4923C',
      steel: '#8E99A8',
      cork: '#B08556',
      gasket: '#9E4234',
      glass: '#B8D9CF',
      btnA: '#A63A3A',
      btnB: '#2E6F68',
      btnC: '#D49A3A',
      btnCream: '#EFE2C8',
      thread: '#8C4A32',
      cushion: '#2E6F68',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_warm;

  const S = scaleVal;
  const trayW = trayWidth * S;
  const trayD = 0.34 * S;
  const trayH = 0.048 * S;
  const footH = 0.016 * S;
  const recessDepth = 0.022 * S;
  const wallBorder = 0.024 * S;
  const trayBedY = footH + trayH - recessDepth;
  const innerW = trayW - wallBorder * 2;
  const innerHalfW = innerW * 0.5;
  const innerHalfD = trayD * 0.5 - wallBorder;

  const rJar1 = 0.072 * S;
  const hJar1 = 0.205 * S;
  const rNeck1 = 0.056 * S;

  const rJar2 = 0.056 * S;
  const hJar2 = 0.162 * S;
  const rNeck2 = 0.036 * S;

  const rJar3 = 0.052 * S;
  const hJar3 = 0.242 * S;
  const rNeck3 = 0.038 * S;

  const jar1X = jarCount === 3 ? 0.0 : 0.068 * S;
  const jar1Z = -0.028 * S;

  const maxJar2X = innerHalfW - rJar2 - 0.006 * S;
  const jar2X = jarCount === 3
    ? -Math.min(maxJar2X, rJar1 + rJar2 + 0.022 * S)
    : -Math.min(maxJar2X, 0.088 * S);
  const jar2Z = -0.010 * S;

  const maxJar3X = innerHalfW - rJar3 - 0.006 * S;
  const jar3X = Math.min(maxJar3X, rJar1 + rJar3 + 0.022 * S);
  const jar3Z = -0.036 * S;

  const jar1LidY = trayBedY + hJar1;

  const L = strictLayout({
    S, trayW, trayD, trayH, footH, recessDepth, wallBorder, trayBedY,
    innerW, innerHalfW, innerHalfD,
    rJar1, hJar1, rNeck1, jar1X, jar1Z, jar1LidY,
    rJar2, hJar2, rNeck2, jar2X, jar2Z,
    rJar3, hJar3, rNeck3, jar3X, jar3Z,
    jarCount, hasSpoolAndButtons
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_tray_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_jar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_jar_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_jar_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'cork'
  });
  const matGasket = makeMat('mat_jar_gasket', 'secondary_trim', {
    color: pal.gasket, roughness: 0.78, metalness: 0.01, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false, renderOrder: 6
  });
  const matBtnA = makeMat('mat_button_a', 'primary_surface', {
    color: pal.btnA, roughness: 0.38, metalness: 0.05
  });
  const matBtnB = makeMat('mat_button_b', 'primary_surface', {
    color: pal.btnB, roughness: 0.40, metalness: 0.05
  });
  const matBtnC = makeMat('mat_button_c', 'secondary_trim', {
    color: pal.btnC, roughness: 0.36, metalness: 0.08
  });
  const matBtnCream = makeMat('mat_button_cream', 'secondary_trim', {
    color: pal.btnCream, roughness: 0.42, metalness: 0.04
  });
  const matThread = makeMat('mat_spool_thread', 'cloth_accent', {
    color: pal.thread, roughness: 0.84, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  });
  const matCushion = makeMat('mat_pincushion', 'cloth_accent', {
    color: pal.cushion, roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_craft_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.12, metalness: 0.15,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_warm;
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_tray_wood_dark) matByName.mat_tray_wood_dark.color.set(p.woodDark);
    if (matByName.mat_jar_brass) matByName.mat_jar_brass.color.set(p.brass);
    if (matByName.mat_jar_steel) matByName.mat_jar_steel.color.set(p.steel);
    if (matByName.mat_jar_cork) matByName.mat_jar_cork.color.set(p.cork);
    if (matByName.mat_jar_gasket) matByName.mat_jar_gasket.color.set(p.gasket);
    if (matByName.mat_jar_glass) matByName.mat_jar_glass.color.set(p.glass);
    if (matByName.mat_button_a) matByName.mat_button_a.color.set(p.btnA);
    if (matByName.mat_button_b) matByName.mat_button_b.color.set(p.btnB);
    if (matByName.mat_button_c) matByName.mat_button_c.color.set(p.btnC);
    if (matByName.mat_button_cream) matByName.mat_button_cream.color.set(p.btnCream);
    if (matByName.mat_spool_thread) matByName.mat_spool_thread.color.set(p.thread);
    if (matByName.mat_pincushion) matByName.mat_pincushion.color.set(p.cushion);
    if (matByName.mat_craft_glow) {
      matByName.mat_craft_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_craft_glow, p.glow, 0.18);
      setNightEmissive(matByName.mat_craft_glow, p.glow, 1.40);
    }
  });

  // 1. Primary Wooden Caddy Tray (recessed bed + corner feet + brass brackets + side handles + front/back plaques)
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallBorder, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('caddy_tray_base', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.footH, 0.048 * S, 0.006 * S, 2, 2.4));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.trayH + 0.004 * S, 0.028 * S, 0.005 * S, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tagX = sx > 0 ? 'l' : 'r';
      const tagZ = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`tray_foot_${tagX}_${tagZ}`, footGeo, matWoodDark);
      foot.position.set(sx * (L.trayW * 0.5 - 0.036 * S), L.footH * 0.5, sz * (L.trayD * 0.5 - 0.036 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`tray_corner_bracket_${tagX}_${tagZ}`, bracketGeo, matBrass);
      bracket.position.set(sx * (L.trayW * 0.5 - 0.009 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.009 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`tray_rivet_${tagX}_${tagZ}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.trayW * 0.5 - 0.007 * S), L.footH + L.trayH * 0.68, sz * (L.trayD * 0.5 + 0.005 * S));
      animGroup.add(rivet);
    }

    const handlePts = [
      [sx * (L.trayW * 0.5 - 0.004 * S), L.footH + L.trayH * 0.58, -0.048 * S],
      [sx * (L.trayW * 0.5 + 0.022 * S), L.footH + L.trayH * 0.62, -0.028 * S],
      [sx * (L.trayW * 0.5 + 0.026 * S), L.footH + L.trayH * 0.64, 0.0],
      [sx * (L.trayW * 0.5 + 0.022 * S), L.footH + L.trayH * 0.62, 0.028 * S],
      [sx * (L.trayW * 0.5 - 0.004 * S), L.footH + L.trayH * 0.58, 0.048 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0065 * S, lodSeg(14, 10), lodSeg(8, 6));
    const handleMesh = markNamedPart(makeMesh(`tray_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }
  footGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.028 * S, 0.010 * S, 0.003 * S, 2, 2.5));
  const frontPlaque = markNamedPart(makeMesh('tray_front_nameplate', frontPlaqueGeo, matBrass));
  frontPlaque.position.set(0, L.footH + L.trayH * 0.52, L.trayD * 0.5 + 0.004 * S);
  animGroup.add(frontPlaque);

  const backPlaque = makeMesh('tray_back_maker_plate', frontPlaqueGeo, matBrass);
  backPlaque.scale.set(0.68, 0.82, 1.0);
  backPlaque.position.set(0, L.footH + L.trayH * 0.52, -L.trayD * 0.5 - 0.004 * S);
  animGroup.add(backPlaque);
  frontPlaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_tray_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C068';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BUTTONS · NO. 4', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('tray_front_plaque_label', frontPlaque, matPlaqueDecal, [0.128 * S, 0.022 * S], {
    face: '+z', surfaceOffset: 0.0025 * S, parent: animGroup
  });

  // Shared sculpted 3D sewing button geometry (raised outer rim + cupped center face)
  const rButton = 0.0165 * S;
  const hButton = 0.0062 * S;
  const buttonGeo = makeLatheProfile([
    [0.0, 0.0],
    [rButton * 0.88, 0.0],
    [rButton, hButton * 0.28],
    [rButton, hButton * 0.78],
    [rButton * 0.86, hButton],
    [rButton * 0.64, hButton * 0.72],
    [0.0, hButton * 0.68]
  ], lodSeg(12, 8));

  const buttonMats = [matBtnA, matBtnB, matBtnC, matBtnCream];

  const fillJarWithButtons = (parentGrp, prefix, rInner, fillH, layers, perLayer) => {
    const moundGeo = makeSmoothBlob(rInner * 0.74, {
      wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.06, freq: 2.8,
      scaleX: 1.0, scaleY: (fillH * 0.56) / (rInner * 0.74), scaleZ: 1.0, seed: 19
    });
    const mound = makeMesh(`${prefix}_button_core`, moundGeo, matWoodDark);
    mound.position.set(0, fillH * 0.44 + 0.008 * S, 0);
    parentGrp.add(mound);
    moundGeo.dispose();

    let bIdx = 0;
    for (let ly = 0; ly < layers; ly++) {
      const yPos = 0.016 * S + (ly + 0.4) * ((fillH - 0.020 * S) / layers);
      const ringR = rInner - rButton * 0.62;
      const phase = ly * 0.65;
      for (let k = 0; k < perLayer; k++) {
        const ang = phase + (k / perLayer) * Math.PI * 2 + (rand() - 0.5) * 0.22;
        const radialScale = 0.78 + rand() * 0.22;
        const bm = makeMesh(`${prefix}_btn_${++bIdx}`, buttonGeo, buttonMats[(bIdx + ly) % buttonMats.length]);
        bm.position.set(Math.cos(ang) * ringR * radialScale, yPos, Math.sin(ang) * ringR * radialScale);
        bm.rotation.set((rand() - 0.5) * 1.15, ang + rand() * 1.2, (rand() - 0.5) * 1.15);
        const sBtn = 0.86 + rand() * 0.26;
        bm.scale.set(sBtn, 1.0, sBtn);
        parentGrp.add(bm);
      }
    }
  };

  // 2. Hero Jar 1 (Center Hinged Bail-Lid Mason Jar)
  const jar1Group = markNamedPart(makeGroup('hero_bail_jar'));
  jar1Group.position.set(L.jar1X, L.trayBedY - 0.002 * S, L.jar1Z);
  animGroup.add(jar1Group);

  fillJarWithButtons(jar1Group, 'jar1', L.rJar1 * 0.84, L.hJar1 * 0.66, 3, 5);

  const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const craftCharm = markNamedPart(makeMesh('jar1_glow_charm', charmGeo, matGlow, false));
  craftCharm.position.set(0, L.hJar1 * 0.71, 0.004 * S);
  craftCharm.rotation.set(0.35, 0.6, 0.25);
  jar1Group.add(craftCharm);
  charmGeo.dispose();

  const jar1Geo = makeLatheProfile([
    [0.0, 0.0],
    [L.rJar1 * 0.86, 0.0],
    [L.rJar1, 0.018 * S],
    [L.rJar1, L.hJar1 * 0.68],
    [L.rJar1 * 0.94, L.hJar1 * 0.78],
    [L.rNeck1, L.hJar1 * 0.86],
    [L.rNeck1, L.hJar1 * 0.94],
    [L.rNeck1 * 1.08, L.hJar1 * 0.96],
    [L.rNeck1 * 1.06, L.hJar1],
    [0.0, L.hJar1]
  ], lodSeg(20, 14));
  const jar1Mesh = markNamedPart(makeMesh('jar1_glass_body', jar1Geo, matGlass, false));
  jar1Group.add(jar1Mesh);
  jar1Geo.dispose();

  const neckWire1 = makeMesh('jar1_neck_bail_ring', new THREE.TorusGeometry(L.rNeck1 * 1.05, 0.0038 * S, 8, lodSeg(20, 14)), matBrass);
  neckWire1.rotation.x = Math.PI * 0.5;
  neckWire1.position.set(0, L.hJar1 * 0.90, 0);
  jar1Group.add(neckWire1);

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.014 * S, 0.003 * S, 2, 2.5));
  const hingeKnuckle = makeMesh('jar1_rear_hinge_knuckle', hingeKnuckleGeo, matBrass);
  hingeKnuckle.position.set(0, L.hJar1 * 0.94, -L.rNeck1 * 1.06);
  jar1Group.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const latchCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.026 * S, 0.012 * S, 0.003 * S, 2, 2.5));
  const latchCatch = makeMesh('jar1_front_clasp_catch', latchCatchGeo, matBrass);
  latchCatch.position.set(0, L.hJar1 * 0.88, L.rNeck1 * 1.06);
  jar1Group.add(latchCatch);
  latchCatchGeo.dispose();

  const matJar1Label = makeCanvasDecal('mat_jar1_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.22, h * 0.5, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3B2816';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MIXED', w * 0.36, h * 0.40, w * 0.56);
    ctx2d.font = '20px Georgia, serif';
    ctx2d.fillText('BUTTONS', w * 0.36, h * 0.68, w * 0.56);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('jar1_front_label', jar1Mesh, matJar1Label, [0.088 * S, 0.044 * S], {
    face: '+z', offsetUV: [0, -0.018 * S], surfaceOffset: 0.004 * S, conformToSurface: 'auto', parent: jar1Group
  });

  // Articulated Hinged Bail Lid on Hero Jar 1 (Zeroed Rest Pose -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.jar1X, L.jar1LidY, L.jar1Z - L.rNeck1], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const gasketMesh = makeMesh('jar1_lid_gasket', new THREE.TorusGeometry(L.rNeck1 * 0.96, 0.006 * S, 8, lodSeg(20, 14)), matGasket);
  gasketMesh.rotation.x = Math.PI * 0.5;
  gasketMesh.position.set(0, 0.002 * S, L.rNeck1);
  lidOffset.add(gasketMesh);

  const lidGlassGeo = makeLatheProfile([
    [0.0, 0.0],
    [L.rNeck1 * 1.08, 0.0],
    [L.rNeck1 * 1.08, 0.010 * S],
    [L.rNeck1 * 0.92, 0.022 * S],
    [L.rNeck1 * 0.45, 0.030 * S],
    [0.0, 0.032 * S]
  ], lodSeg(18, 12));
  const lidGlassMesh = markNamedPart(makeMesh('jar1_lid_glass_dome', lidGlassGeo, matGlass, false));
  lidGlassMesh.position.set(0, 0.004 * S, L.rNeck1);
  lidOffset.add(lidGlassMesh);
  lidGlassGeo.dispose();

  const bailWireGeo = makeTaperedTube([
    [0, 0.0, 0.0],
    [0, 0.034 * S, L.rNeck1 * 0.45],
    [0, 0.038 * S, L.rNeck1],
    [0, 0.034 * S, L.rNeck1 * 1.55],
    [0, 0.006 * S, L.rNeck1 * 2.06],
    [0, -0.018 * S, L.rNeck1 * 2.12]
  ], 0.0036 * S, lodSeg(16, 12), lodSeg(8, 6));
  const bailWireMesh = markNamedPart(makeMesh('jar1_lid_bail_wire', bailWireGeo, matBrass));
  lidOffset.add(bailWireMesh);
  bailWireGeo.dispose();

  const lidFinial = makeMesh('jar1_lid_button_finial', buttonGeo, matBrass);
  lidFinial.position.set(0, 0.036 * S, L.rNeck1);
  lidFinial.scale.set(0.85, 1.15, 0.85);
  lidOffset.add(lidFinial);

  // 3. Jar 2 (Left Medium Apothecary Cork Jar)
  const jar2Group = markNamedPart(makeGroup('cork_apothecary_jar'));
  jar2Group.position.set(L.jar2X, L.trayBedY - 0.002 * S, L.jar2Z);
  animGroup.add(jar2Group);

  fillJarWithButtons(jar2Group, 'jar2', L.rJar2 * 0.82, L.hJar2 * 0.64, 2, 5);

  const jar2Geo = makeLatheProfile([
    [0.0, 0.0],
    [L.rJar2 * 0.84, 0.0],
    [L.rJar2, 0.016 * S],
    [L.rJar2 * 1.03, L.hJar2 * 0.48],
    [L.rJar2 * 0.92, L.hJar2 * 0.72],
    [L.rNeck2, L.hJar2 * 0.84],
    [L.rNeck2, L.hJar2 * 0.94],
    [L.rNeck2 * 1.14, L.hJar2 * 0.97],
    [L.rNeck2 * 1.10, L.hJar2],
    [0.0, L.hJar2]
  ], lodSeg(18, 12));
  const jar2Mesh = markNamedPart(makeMesh('jar2_glass_body', jar2Geo, matGlass, false));
  jar2Group.add(jar2Mesh);
  jar2Geo.dispose();

  const corkGeo = makeLatheProfile([
    [0.0, 0.0],
    [L.rNeck2 * 0.82, 0.0],
    [L.rNeck2 * 0.98, 0.022 * S],
    [L.rNeck2 * 1.06, 0.040 * S],
    [L.rNeck2 * 0.94, 0.046 * S],
    [0.0, 0.046 * S]
  ], lodSeg(14, 10));
  const corkMesh = markNamedPart(makeMesh('jar2_cork_stopper', corkGeo, matCork));
  corkMesh.position.set(0, L.hJar2 - 0.014 * S, 0);
  jar2Group.add(corkMesh);
  corkGeo.dispose();

  const corkRing = makeMesh('jar2_cork_pull_ring', new THREE.TorusGeometry(0.011 * S, 0.0026 * S, 6, 12), matBrass);
  corkRing.position.set(0, L.hJar2 + 0.036 * S, 0);
  jar2Group.add(corkRing);

  const twine2 = makeMesh('jar2_neck_twine', new THREE.TorusGeometry(L.rNeck2 * 1.06, 0.004 * S, 6, lodSeg(16, 12)), matThread);
  twine2.rotation.x = Math.PI * 0.5;
  twine2.position.set(0, L.hJar2 * 0.88, 0);
  jar2Group.add(twine2);

  const matJar2Label = makeCanvasDecal('mat_jar2_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PEARL', w * 0.5, h * 0.52, w - 32);
  }, { width: 192, height: 96, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('jar2_front_label', jar2Mesh, matJar2Label, [0.064 * S, 0.034 * S], {
    face: '+z', offsetUV: [0, -0.010 * S], surfaceOffset: 0.004 * S, conformToSurface: 'auto', parent: jar2Group
  });

  // 4. Jar 3 (Right Tall Vintage Screw-Cap Jar, when jarCount >= 3)
  if (L.jarCount >= 3) {
    const jar3Group = markNamedPart(makeGroup('tall_brass_cap_jar'));
    jar3Group.position.set(L.jar3X, L.trayBedY - 0.002 * S, L.jar3Z);
    animGroup.add(jar3Group);

    fillJarWithButtons(jar3Group, 'jar3', L.rJar3 * 0.82, L.hJar3 * 0.72, 3, 4);

    const jar3Geo = makeLatheProfile([
      [0.0, 0.0],
      [L.rJar3 * 0.86, 0.0],
      [L.rJar3, 0.015 * S],
      [L.rJar3, L.hJar3 * 0.76],
      [L.rJar3 * 0.88, L.hJar3 * 0.85],
      [L.rNeck3, L.hJar3 * 0.90],
      [L.rNeck3, L.hJar3],
      [0.0, L.hJar3]
    ], lodSeg(18, 12));
    const jar3Mesh = markNamedPart(makeMesh('jar3_glass_body', jar3Geo, matGlass, false));
    jar3Group.add(jar3Mesh);
    jar3Geo.dispose();

    const cap3Geo = makeLatheProfile([
      [0.0, 0.0],
      [L.rNeck3 * 1.12, 0.0],
      [L.rNeck3 * 1.12, 0.020 * S],
      [L.rNeck3 * 1.04, 0.026 * S],
      [L.rNeck3 * 0.72, 0.032 * S],
      [0.0, 0.034 * S]
    ], lodSeg(16, 12));
    const cap3Mesh = markNamedPart(makeMesh('jar3_brass_screw_cap', cap3Geo, matBrass));
    cap3Mesh.position.set(0, L.hJar3 - 0.008 * S, 0);
    jar3Group.add(cap3Mesh);
    cap3Geo.dispose();

    const cap3Finial = makeMesh('jar3_cap_finial', buttonGeo, matBtnC);
    cap3Finial.position.set(0, L.hJar3 + 0.024 * S, 0);
    cap3Finial.scale.set(0.75, 1.1, 0.75);
    jar3Group.add(cap3Finial);

    const matJar3Label = makeCanvasDecal('mat_jar3_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#6E4726';
      ctx2d.font = 'bold 26px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BRASS', w * 0.5, h * 0.52, w - 32);
    }, { width: 192, height: 96, roughness: 0.72, metalness: 0.02 });
    mountSurfaceDecal('jar3_front_label', jar3Mesh, matJar3Label, [0.060 * S, 0.032 * S], {
      face: '+z', offsetUV: [0, -0.015 * S], surfaceOffset: 0.004 * S, conformToSurface: 'auto', parent: jar3Group
    });
  }

  // 5. Optional Foreground Sewing Props (Wooden Thread Spool + Velvet Pin Cushion + Loose Spilled Buttons)
  if (L.hasSpoolAndButtons) {
    const spoolX = Math.min(L.innerHalfW - 0.042 * S, 0.145 * S);
    const spoolZ = 0.092 * S;
    const spoolGrp = markNamedPart(makeGroup('wooden_thread_spool'));
    spoolGrp.position.set(spoolX, L.trayBedY - 0.001 * S, spoolZ);
    animGroup.add(spoolGrp);

    const rSpool = 0.026 * S;
    const hSpool = 0.064 * S;
    const spoolWoodGeo = makeLatheProfile([
      [0.0, 0.0],
      [rSpool, 0.0],
      [rSpool, 0.008 * S],
      [rSpool * 0.58, 0.012 * S],
      [rSpool * 0.58, hSpool - 0.012 * S],
      [rSpool, hSpool - 0.008 * S],
      [rSpool, hSpool],
      [0.0, hSpool]
    ], lodSeg(14, 10));
    spoolGrp.add(makeMesh('spool_wood_bobbin', spoolWoodGeo, matWoodDark));
    spoolWoodGeo.dispose();

    const threadCoreGeo = makeLatheProfile([
      [0.0, 0.010 * S],
      [rSpool * 0.86, 0.010 * S],
      [rSpool * 0.90, hSpool * 0.5],
      [rSpool * 0.86, hSpool - 0.010 * S],
      [0.0, hSpool - 0.010 * S]
    ], lodSeg(14, 10));
    spoolGrp.add(makeMesh('spool_wound_thread', threadCoreGeo, matThread));
    threadCoreGeo.dispose();

    const needleGeo = new THREE.CylinderGeometry(0.0016 * S, 0.0005 * S, 0.056 * S, 6);
    const needle = makeMesh('spool_sewing_needle', needleGeo, matSteel);
    needle.position.set(0.008 * S, hSpool * 0.72, 0.014 * S);
    needle.rotation.set(0.35, 0.2, -0.32);
    spoolGrp.add(needle);
    needleGeo.dispose();

    const cushionX = -Math.min(L.innerHalfW - 0.042 * S, 0.145 * S);
    const cushionZ = 0.096 * S;
    const cushionGrp = markNamedPart(makeGroup('velvet_pincushion'));
    cushionGrp.position.set(cushionX, L.trayBedY - 0.001 * S, cushionZ);
    animGroup.add(cushionGrp);

    const cushionBaseGeo = makeLatheProfile([
      [0.0, 0.0],
      [0.028 * S, 0.0],
      [0.030 * S, 0.010 * S],
      [0.024 * S, 0.012 * S],
      [0.0, 0.012 * S]
    ], lodSeg(14, 10));
    cushionGrp.add(makeMesh('pincushion_brass_cup', cushionBaseGeo, matBrass));
    cushionBaseGeo.dispose();

    const cushionDomeGeo = makeSmoothBlob(0.027 * S, {
      wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.07, freq: 5.0,
      scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 31
    });
    const cushionDome = makeMesh('pincushion_velvet_dome', cushionDomeGeo, matCushion);
    cushionDome.position.set(0, 0.022 * S, 0);
    cushionGrp.add(cushionDome);
    cushionDomeGeo.dispose();

    const pinShaftGeo = new THREE.CylinderGeometry(0.0012 * S, 0.0008 * S, 0.026 * S, 6);
    const pinHeadGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    const pinSpecs = [
      [-0.008, 0.036, 0.006, 0.28, 0, 0.34, matBtnCream],
      [0.009, 0.038, -0.004, -0.22, 0, -0.30, matBtnC],
      [0.001, 0.040, 0.008, 0.35, 0, -0.08, matBrass]
    ];
    for (const [pi, [px, py, pz, rx, ry, rz, headMat]] of pinSpecs.entries()) {
      const pinGrp = makeGroup(`pincushion_pin_${pi + 1}`);
      pinGrp.position.set(px * S, py * S, pz * S);
      pinGrp.rotation.set(rx, ry, rz);
      pinGrp.add(makeMesh(`pin_shaft_${pi + 1}`, pinShaftGeo, matSteel));
      const head = makeMesh(`pin_head_${pi + 1}`, pinHeadGeo, headMat);
      head.position.set(0, 0.013 * S, 0);
      pinGrp.add(head);
      cushionGrp.add(pinGrp);
    }
    pinShaftGeo.dispose();
    pinHeadGeo.dispose();

    // 5 Loose Spilled Buttons resting cleanly on tray bed in front strip
    const looseSpecs = [
      [-0.054, 0.000, 0.088, 0.0, 0.4, 0.0, matBtnA],
      [-0.018, 0.000, 0.104, 0.0, 1.1, 0.0, matBtnB],
      [0.016, 0.000, 0.086, 0.0, 2.2, 0.0, matBtnCream],
      [0.052, 0.000, 0.102, 0.0, 0.8, 0.0, matBtnC],
      [-0.002, hButton * 0.92, 0.095, 0.14, 1.7, -0.10, matBtnA]
    ];
    for (const [li, [lx, ly, lz, rx, ry, rz, bMat]] of looseSpecs.entries()) {
      const lb = makeMesh(`loose_tray_button_${li + 1}`, buttonGeo, bMat);
      lb.position.set(lx * S, L.trayBedY + ly, lz * S);
      lb.rotation.set(rx, ry, rz);
      animGroup.add(lb);
    }
  }

  buttonGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [L.jar1X, L.trayBedY + L.hJar1 * 0.72, L.jar1Z], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.042 * S, L.rNeck1], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.trayBedY + 0.008 * S, 0.094 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_button_jar_collection',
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