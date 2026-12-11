// Asset: wax_tailor_chalk | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'wax_tailor_chalk',
  name: 'Wax Tailor Chalk',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['tailor', 'sewing', 'wax', 'chalk', 'craft', 'atelier', 'workshop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside felt-lined tailor chalk case for storing extra wax cakes or notions',
    top_stack: 'Top center of the hinged case lid for stacking small sewing notions',
    slot_1: 'Front wool swatch workspace for placing additional pattern tools or pins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_ivory',
      options: ['atelier_ivory', 'tailor_indigo', 'crimson_couture']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.52,
      step: 0.02
    },
    chalkCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasSharpenerAndPins: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.6,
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
      label: 'Atelier Ivory Chalk Set',
      values: {
        colorway: 'atelier_ivory',
        accentColor: '',
        boxWidth: 0.42,
        chalkCount: 4,
        hasSharpenerAndPins: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Closed Indigo Case',
      values: {
        colorway: 'tailor_indigo',
        accentColor: '',
        boxWidth: 0.34,
        chalkCount: 2,
        hasSharpenerAndPins: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Couture Chalk Kit',
      values: {
        colorway: 'crimson_couture',
        accentColor: '',
        boxWidth: 0.52,
        chalkCount: 5,
        hasSharpenerAndPins: true,
        openAmount: 0.9,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Atelier Inspection',
      values: {
        colorway: 'tailor_indigo',
        accentColor: '#00E5FF',
        boxWidth: 0.44,
        chalkCount: 4,
        hasSharpenerAndPins: true,
        openAmount: 0.7,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Chalk Tray',
      values: {
        colorway: 'crimson_couture',
        accentColor: '#FF9E2C',
        boxWidth: 0.46,
        chalkCount: 3,
        hasSharpenerAndPins: false,
        openAmount: 0.4,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'brass_tailor_shears',
    'wooden_thread_spools',
    'tomato_pin_cushion',
    'tailor_measuring_tape'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_ivory', 'tailor_indigo', 'crimson_couture'], 'atelier_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.34, 0.52, 0.42);
  const chalkCount = clampInt(options.chalkCount, 2, 5, 4);
  const hasSharpenerAndPins = options.hasSharpenerAndPins !== undefined ? Boolean(options.hasSharpenerAndPins) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.6);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boxWidth, chalkCount, hasSharpenerAndPins, openAmount, nightMode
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
    atelier_ivory: {
      wood: '#8D5B34',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      swatch: '#2F4668',
      felt: '#5B2B36',
      waxHero: '#FFF5DE',
      waxAltA: '#78B2E0',
      waxAltB: '#E7869A',
      waxAltC: '#F2CA6B',
      gem: '#FF9E2C'
    },
    tailor_indigo: {
      wood: '#5E4331',
      brass: '#C99B49',
      steel: '#BCC8D4',
      swatch: '#26384F',
      felt: '#31445C',
      waxHero: '#E8F3FC',
      waxAltA: '#F5D576',
      waxAltB: '#E07D8F',
      waxAltC: '#83C9A3',
      gem: '#00E5FF'
    },
    crimson_couture: {
      wood: '#6A3A28',
      brass: '#E2B452',
      steel: '#C2CCD6',
      swatch: '#3B2838',
      felt: '#7A2434',
      waxHero: '#FCECD2',
      waxAltA: '#E57C8C',
      waxAltB: '#7EB4D9',
      waxAltC: '#F0C05A',
      gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_ivory;
  const gemHex = resolveHex(accentColor, pal.gem);

  const smoothVal = roleProfile.smoothness || 2.35;
  const boxW = boxWidth;
  const boxH = 0.088;
  const boxD = 0.24;
  const footH = 0.016;
  const boxZ = -0.095;
  const lidH = 0.034;
  const lidHingeY = footH + boxH;
  const lidHingeZ = boxZ - boxD * 0.5;
  const swatchW = boxW * 0.90;
  const swatchH = 0.014;
  const swatchD = 0.21;
  const swatchZ = boxZ + boxD * 0.5 + 0.024 + swatchD * 0.5;
  const heroChalkX = -swatchW * 0.16;
  const heroChalkZ = swatchZ + 0.008;
  const heroChalkThick = 0.026;
  const rHeroMedallion = 0.024;
  const sharpX = swatchW * 0.27;
  const sharpZ = swatchZ + 0.018;
  const thimbleX = swatchW * 0.34;
  const thimbleZ = swatchZ - 0.058;

  const L = strictLayout({
    boxW, boxH, boxD, footH, boxZ, lidH, lidHingeY, lidHingeZ,
    swatchW, swatchH, swatchD, swatchZ,
    heroChalkX, heroChalkZ, heroChalkThick, rHeroMedallion,
    sharpX, sharpZ, thimbleX, thimbleZ,
    chalkCount, hasSharpenerAndPins
  });

  const matWood = makeMat('mat_case_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSwatch = makeMat('mat_fabric_swatch', 'cloth_accent', {
    color: pal.swatch, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matFelt = makeMat('mat_tray_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matWaxHero = makeMat('mat_wax_hero', 'primary_surface', {
    color: pal.waxHero, roughness: 0.44, metalness: 0.02,
    clearcoat: 0.22, clearcoatRoughness: 0.38
  });
  const matWaxAltA = makeMat('mat_wax_alt_a', 'secondary_trim', {
    color: pal.waxAltA, roughness: 0.46, metalness: 0.02,
    clearcoat: 0.18, clearcoatRoughness: 0.40
  });
  const matWaxAltB = makeMat('mat_wax_alt_b', 'secondary_trim', {
    color: pal.waxAltB, roughness: 0.46, metalness: 0.02,
    clearcoat: 0.18, clearcoatRoughness: 0.40
  });
  const matWaxAltC = makeMat('mat_wax_alt_c', 'secondary_trim', {
    color: pal.waxAltC, roughness: 0.46, metalness: 0.02,
    clearcoat: 0.18, clearcoatRoughness: 0.40
  });
  const matGem = makeMat('mat_clasp_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_ivory;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_case_wood) matByName.mat_case_wood.color.set(p.wood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_fabric_swatch) matByName.mat_fabric_swatch.color.set(p.swatch);
    if (matByName.mat_tray_felt) matByName.mat_tray_felt.color.set(p.felt);
    if (matByName.mat_wax_hero) matByName.mat_wax_hero.color.set(p.waxHero);
    if (matByName.mat_wax_alt_a) matByName.mat_wax_alt_a.color.set(p.waxAltA);
    if (matByName.mat_wax_alt_b) matByName.mat_wax_alt_b.color.set(p.waxAltB);
    if (matByName.mat_wax_alt_c) matByName.mat_wax_alt_c.color.set(p.waxAltC);
    if (matByName.mat_clasp_gem) {
      matByName.mat_clasp_gem.color.set(gHex);
      setDayEmissive(matByName.mat_clasp_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_clasp_gem, gHex, 1.35);
    }
  });

  const baseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.022, L.boxH * 0.70, 0.008, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chalk_case_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.boxH * 0.5, L.boxZ);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const feltGeo = makeRoundedBox(L.boxW - 0.052, 0.012, L.boxD - 0.052, 0.004, 1, smoothVal);
  const feltMesh = markNamedPart(makeMesh('case_felt_liner', feltGeo, matFelt));
  feltMesh.position.set(0, L.footH + L.boxH * 0.30 + 0.006, L.boxZ);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const footProfile = [
    [0, 0], [0.013, 0], [0.017, 0.005], [0.014, 0.012], [0.010, L.footH + 0.006], [0, L.footH + 0.006]
  ];
  const footGeo = makeLatheProfile(footProfile, 12);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, L.boxH + 0.006, 0.024, 0.005, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0048, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.boxW * 0.5 - 0.032), 0, L.boxZ + sz * (L.boxD * 0.5 - 0.032));
      animGroup.add(foot);

      const corner = makeMesh(`case_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.boxW * 0.5 - 0.007), L.footH + L.boxH * 0.5, L.boxZ + sz * (L.boxD * 0.5 - 0.007));
      animGroup.add(corner);

      const rivet = makeMesh(`case_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.boxW * 0.5 - 0.006), L.footH + L.boxH * 0.78, L.boxZ + sz * (L.boxD * 0.5 + 0.006));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032, 0.020], [0.032, 0.020], [0.024, -0.022], [0, -0.034], [-0.024, -0.022]],
    0.010, 0.003, { axis: 'z', cornerRadius: 0.005, bevelSegments: 2 }
  ));
  const claspPlate = markNamedPart(makeMesh('case_clasp_plate', claspPlateGeo, matBrass));
  claspPlate.position.set(0, L.lidHingeY - 0.022, L.boxZ + L.boxD * 0.5 + 0.004);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011, 0)));
  const claspGem = markNamedPart(makeMesh('case_clasp_gem', claspGemGeo, matGem, false));
  claspGem.position.set(0, L.lidHingeY - 0.022, L.boxZ + L.boxD * 0.5 + 0.013);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.026, 0.009, 0.002, 1, 2.6));
  const hingePinGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.044, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const [hTag, hx] of [['l', L.boxW * 0.28], ['r', -L.boxW * 0.28]]) {
    const hLeaf = makeMesh(`case_hinge_leaf_${hTag}`, hingeLeafGeo, matBrass);
    hLeaf.position.set(hx, L.lidHingeY - 0.012, L.lidHingeZ - 0.003);
    animGroup.add(hLeaf);

    const hPin = makeMesh(`case_hinge_knuckle_${hTag}`, hingePinGeo, matBrass);
    hPin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.004);
    animGroup.add(hPin);
  }
  hingeLeafGeo.dispose();
  hingePinGeo.dispose();

  const matBackStamp = makeCanvasDecal('mat_case_back_stamp', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2514';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2CA6B';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER WAX', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.24 });
  mountSurfaceDecal('case_back_stamp', baseMesh, matBackStamp, [0.14, 0.048], {
    face: '-z',
    offsetUV: [0, -0.008],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const reservePts = [
    [-0.040, -0.032], [0.040, -0.032], [0.0, 0.042]
  ];
  const reserveChalkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(reservePts, 0.014, 0.0045, {
    axis: 'y', cornerRadius: 0.009, bevelSegments: 2
  }));
  const reserveMats = [matWaxHero, matWaxAltA, matWaxAltB, matWaxAltC, matWaxHero];
  const innerSpan = Math.max(0.14, L.boxW - 0.13);
  const trayFloorY = L.footH + L.boxH * 0.30 + 0.012;
  for (let i = 0; i < L.chalkCount; i++) {
    const frac = L.chalkCount > 1 ? (i / (L.chalkCount - 1) - 0.5) : 0;
    const cx = frac * innerSpan;
    const cz = L.boxZ + (i % 2 === 0 ? -0.012 : 0.014);
    const cake = markNamedPart(makeMesh(`reserve_wax_chalk_${i + 1}`, reserveChalkGeo, reserveMats[i % reserveMats.length]));
    cake.position.set(cx, trayFloorY + 0.018, cz);
    cake.rotation.set(0.38, (rand() - 0.5) * 0.16, (rand() - 0.5) * 0.08);
    animGroup.add(cake);
  }
  reserveChalkGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidGeo = makeRecessedPanel(L.boxW + 0.008, L.lidH, L.boxD + 0.008, 0.022, L.lidH * 0.56, 0.008, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('chalk_case_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, L.lidH + 0.008, L.boxD + 0.016, 0.004, 1, 2.8));
  for (const [sIdx, sx] of [[1, -L.boxW * 0.30], [2, L.boxW * 0.30]]) {
    const strap = makeMesh(`lid_brass_strap_${sIdx}`, strapGeo, matBrass);
    strap.position.set(sx, L.lidH * 0.5 + 0.002, L.boxD * 0.5);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.036, 0.010, 0.003, 1, 2.6));
  const haspMesh = makeMesh('lid_brass_hasp', haspGeo, matBrass);
  haspMesh.position.set(0, 0.006, L.boxD + 0.007);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  const matLidLabel = makeCanvasDecal('mat_lid_top_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B10';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F2CA6B';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#FFF5DE';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WAX TAILOR CHALK', w * 0.5, h * 0.42, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('BESPOKE ATELIER NO. 4', w * 0.5, h * 0.70, w - 64);
  }, { width: 512, height: 192, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('lid_top_label', lidMesh, matLidLabel, [L.boxW * 0.46, L.boxD * 0.42], {
    face: '+y',
    surfaceOffset: 0.0045,
    parent: lidOffset
  });

  const swatchGeo = makeRoundedBox(L.swatchW, L.swatchH, L.swatchD, 0.005, 2, smoothVal);
  const swatchMesh = markNamedPart(makeMesh('tailor_fabric_swatch', swatchGeo, matSwatch));
  swatchMesh.position.set(0, L.swatchH * 0.5, L.swatchZ);
  animGroup.add(swatchMesh);
  swatchGeo.dispose();

  const matSwatchDecal = makeCanvasDecal('mat_swatch_chalk_lines', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 245, 222, 0.85)';
    ctx2d.lineWidth = 5;
    ctx2d.setLineDash([16, 10]);
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.beginPath();
    ctx2d.moveTo(46, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.38, h * 0.24, w * 0.76, h * 0.32);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.26, h * 0.82);
    ctx2d.lineTo(w * 0.56, h * 0.22);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.strokeStyle = 'rgba(255, 245, 222, 0.75)';
    ctx2d.lineWidth = 4;
    for (let t = 0; t < 5; t++) {
      const tx = w * 0.20 + t * (w * 0.14);
      ctx2d.beginPath();
      ctx2d.moveTo(tx, h * 0.86);
      ctx2d.lineTo(tx, h * 0.78);
      ctx2d.stroke();
    }
  }, { width: 512, height: 256, roughness: 0.86, metalness: 0.0 });
  mountSurfaceDecal('swatch_chalk_lines', swatchMesh, matSwatchDecal, [L.swatchW * 0.90, L.swatchD * 0.86], {
    face: '+y',
    surfaceOffset: 0.0035,
    parent: animGroup
  });

  const heroTriPts = [
    [-0.068, -0.052], [0.068, -0.052], [0.0, 0.066]
  ];
  const heroChalkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(heroTriPts, L.heroChalkThick, 0.008, {
    axis: 'y', cornerRadius: 0.015, bevelSegments: 2
  }));
  const heroChalkMesh = markNamedPart(makeMesh('hero_wax_tailor_chalk', heroChalkGeo, matWaxHero));
  heroChalkMesh.position.set(L.heroChalkX, L.swatchH + L.heroChalkThick * 0.5 - 0.003, L.heroChalkZ);
  heroChalkMesh.rotation.y = 0.26;
  animGroup.add(heroChalkMesh);
  heroChalkGeo.dispose();

  const medalProfile = [
    [0, 0], [L.rHeroMedallion + 0.003, 0], [L.rHeroMedallion, 0.004], [0, 0.004]
  ];
  const medalGeo = makeLatheProfile(medalProfile, 16);
  const medalMesh = makeMesh('hero_chalk_emboss_disc', medalGeo, matWaxHero);
  medalMesh.position.set(L.heroChalkX + 0.003, L.swatchH + L.heroChalkThick - 0.004, L.heroChalkZ - 0.006);
  animGroup.add(medalMesh);
  medalGeo.dispose();

  const matChalkStamp = makeCanvasDecal('mat_hero_chalk_stamp', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#F5E6C4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B89A64';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#8C6D3F';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WAX', cx, cy - 16, w * 0.65);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('TAILOR', cx, cy + 28, w * 0.65);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.44, metalness: 0.02 });
  mountSurfaceDecal('hero_chalk_stamp', medalMesh, matChalkStamp, [L.rHeroMedallion * 1.75, L.rHeroMedallion * 1.75], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003,
    parent: animGroup
  });

  const chipGeo = makeSmoothBlob(0.007, { wSeg: 8, hSeg: 6, amp: 0.22, freq: 3.2, scaleX: 1.4, scaleY: 0.45, scaleZ: 0.9, seed: 11 });
  for (const [ci, ox, oz] of [[1, 0.062, 0.056], [2, 0.078, 0.042]]) {
    const chip = makeMesh(`wax_chalk_shaving_${ci}`, chipGeo, matWaxHero);
    chip.position.set(L.heroChalkX + ox, L.swatchH + 0.002, L.heroChalkZ + oz);
    chip.rotation.y = ci * 1.1;
    animGroup.add(chip);
  }
  chipGeo.dispose();

  if (L.hasSharpenerAndPins) {
    const sharpBodyGeo = makeRecessedPanel(0.062, 0.036, 0.082, 0.011, 0.022, 0.005, { upAxis: '+y' });
    const sharpBody = markNamedPart(makeMesh('chalk_sharpener_body', sharpBodyGeo, matBrass));
    sharpBody.position.set(L.sharpX, L.swatchH + 0.018 - 0.002, L.sharpZ);
    sharpBody.rotation.y = -0.22;
    animGroup.add(sharpBody);
    sharpBodyGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.004, 0.020, 0.054, 0.001, 1, 2.2));
    for (const [bTag, bx, rotZ] of [['l', -0.007, 0.34], ['r', 0.007, -0.34]]) {
      const blade = makeMesh(`sharpener_blade_${bTag}`, bladeGeo, matSteel);
      blade.position.set(L.sharpX + bx, L.swatchH + 0.022, L.sharpZ);
      blade.rotation.set(0, -0.22, rotZ);
      animGroup.add(blade);
    }
    bladeGeo.dispose();

    const pinHeadGeo = new THREE.SphereGeometry(0.0075, 10, 8);
    const pinMats = [matWaxAltB, matWaxAltA];
    for (let pi = 0; pi < 2; pi++) {
      const px = L.sharpX - 0.048 + pi * 0.026;
      const pz = L.swatchZ - 0.062 + pi * 0.016;
      const pinShaftGeo = makeTaperedTube(
        [[px - 0.020, L.swatchH + 0.018, pz - 0.014], [px + 0.012, L.swatchH - 0.002, pz + 0.010]],
        [0.0022, 0.0014], 6, 6
      );
      const pinShaft = makeMesh(`tailor_pin_shaft_${pi + 1}`, pinShaftGeo, matSteel);
      animGroup.add(pinShaft);
      pinShaftGeo.dispose();

      const pinHead = makeMesh(`tailor_pin_head_${pi + 1}`, pinHeadGeo, pinMats[pi]);
      pinHead.position.set(px - 0.021, L.swatchH + 0.019, pz - 0.015);
      animGroup.add(pinHead);
    }
    pinHeadGeo.dispose();

    const thimbleProfile = [
      [0, 0], [0.016, 0], [0.016, 0.005], [0.0145, 0.007],
      [0.013, 0.026], [0.010, 0.032], [0.005, 0.034], [0, 0.034]
    ];
    const thimbleGeo = makeLatheProfile(thimbleProfile, 14);
    const thimbleMesh = markNamedPart(makeMesh('brass_tailor_thimble', thimbleGeo, matBrass));
    thimbleMesh.position.set(L.thimbleX, L.swatchH - 0.002, L.thimbleZ);
    animGroup.add(thimbleMesh);
    thimbleGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.footH + L.boxH * 0.65, L.boxZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.swatchH, L.swatchZ], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });

  addAutoCollider([baseMesh, lidMesh], {
    name: 'col_case_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([swatchMesh, heroChalkMesh], {
    name: 'col_swatch_workspace',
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