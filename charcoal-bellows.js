// Asset: charcoal_bellows | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized artisan hearth charcoal bellows with hinged upper paddle (lever_pivot),
// pleated accordion leather chamber, forged brass tuyere nozzle, and optional glowing charcoal ember tray.

export const meta = {
  id: 'charcoal_bellows',
  name: 'Charcoal Bellows',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['crafting', 'forge', 'blacksmith', 'bellows', 'charcoal', 'hearth', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of hinged upper paddle for small props or decals',
    slot_1: 'Nozzle muzzle outlet for airflow puff or ember spark VFX',
    interior_socket: 'Hearth flank anchor for companion crafting pickups or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hearth_oak',
      options: ['hearth_oak', 'blacksmith_iron', 'gilded_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellowsLength: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.75,
      max: 1.05,
      step: 0.02
    },
    pleatCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasEmberTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      label: 'Hearth Oak Bellows',
      values: { colorway: 'hearth_oak', accentColor: '', bellowsLength: 0.88, pleatCount: 4, hasEmberTray: true, openAmount: 0.3, nightMode: false }
    },
    compact_min: {
      label: 'Compact Forge Bellows',
      values: { colorway: 'blacksmith_iron', accentColor: '', bellowsLength: 0.75, pleatCount: 3, hasEmberTray: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Master Gilded Bellows',
      values: { colorway: 'gilded_brass', accentColor: '', bellowsLength: 1.05, pleatCount: 5, hasEmberTray: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Glowing Forge Hearth',
      values: { colorway: 'blacksmith_iron', accentColor: '#FF6B1A', bellowsLength: 0.90, pleatCount: 4, hasEmberTray: true, openAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Arcane Brass Bellows',
      values: { colorway: 'gilded_brass', accentColor: '#00E5FF', bellowsLength: 0.96, pleatCount: 5, hasEmberTray: false, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'blacksmith_anvil_block',
    'forged_iron_tongs',
    'charcoal_storage_bucket',
    'quench_water_barrel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hearth_oak', 'blacksmith_iron', 'gilded_brass'], 'hearth_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellowsLength = clamp(options.bellowsLength, 0.75, 1.05, 0.88);
  const pleatCount = clampInt(options.pleatCount, 3, 5, 4);
  const hasEmberTray = options.hasEmberTray !== undefined ? Boolean(options.hasEmberTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bellowsLength, pleatCount, hasEmberTray, openAmount, nightMode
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
    hearth_oak:      { wood: '#8E5B32', leather: '#5E3822', leatherDark: '#3E2416', brass: '#D4A24C', iron: '#3A414A', charcoal: '#272B31', ember: '#FF9E2C' },
    blacksmith_iron: { wood: '#5C402B', leather: '#422B1E', leatherDark: '#2B1B13', brass: '#B89052', iron: '#323842', charcoal: '#22262C', ember: '#FF7824' },
    gilded_brass:    { wood: '#744424', leather: '#7A3528', leatherDark: '#4D2018', brass: '#E8B84E', iron: '#453B34', charcoal: '#2B2B32', ember: '#FFAE38' }
  };
  const pal = PALETTES[colorway] || PALETTES.hearth_oak;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = bellowsLength / 0.88;
  const footH = 0.042 * S;
  const paddleThick = 0.028 * S;
  const lowerCenterY = footH + paddleThick * 0.5 - 0.004 * S;
  const lowerTopY = lowerCenterY + paddleThick * 0.5;
  const chamberMinH = 0.056 * S;
  const hingeZ = 0.195 * S;
  const hingeY = lowerTopY + chamberMinH * 0.5;
  const openAng = 0.08 + openAmount * 0.44;
  const nozzleStartZ = 0.178 * S;
  const nozzleLen = 0.262 * S;
  const nozzleTipZ = nozzleStartZ + nozzleLen;
  const rNozzleBase = 0.046 * S;
  const rNozzleTip = 0.019 * S;
  const rRivet = 0.0095 * S;
  const rMedallion = 0.068 * S;
  const rTray = 0.132 * S;
  const trayX = 0.32 * S;
  const trayZ = 0.21 * S;
  const trayH = 0.068 * S;

  const L = strictLayout({
    S, footH, paddleThick, lowerCenterY, lowerTopY, chamberMinH,
    hingeZ, hingeY, openAng, nozzleStartZ, nozzleLen, nozzleTipZ,
    rNozzleBase, rNozzleTip, rRivet, rMedallion, rTray, trayX, trayZ, trayH,
    pleatCount, hasEmberTray
  });

  const matWood = makeMat('mat_bellows_wood', 'wood_natural', {
    color: pal.wood,
    roughness: Math.max(0.70, roleProfile.roughnessLadder.fabricOrWood || 0.74),
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_bellows_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.45
  });
  const matLeatherDark = makeMat('mat_bellows_leather_dark', 'cloth_accent', {
    color: pal.leatherDark,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.4
  });
  const matBrass = makeMat('mat_bellows_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_bellows_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matCharcoal = makeMat('mat_bellows_charcoal', 'stone_mineral', {
    color: pal.charcoal,
    roughness: 0.90,
    metalness: 0.02
  });
  const matEmber = makeMat('mat_bellows_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.18,
    metalness: 0.08,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.50 : 0.25,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hearth_oak;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_bellows_wood) matByName.mat_bellows_wood.color.set(p.wood);
    if (matByName.mat_bellows_leather) matByName.mat_bellows_leather.color.set(p.leather);
    if (matByName.mat_bellows_leather_dark) matByName.mat_bellows_leather_dark.color.set(p.leatherDark);
    if (matByName.mat_bellows_brass) matByName.mat_bellows_brass.color.set(p.brass);
    if (matByName.mat_bellows_iron) matByName.mat_bellows_iron.color.set(p.iron);
    if (matByName.mat_bellows_charcoal) matByName.mat_bellows_charcoal.color.set(p.charcoal);
    if (matByName.mat_bellows_ember) {
      matByName.mat_bellows_ember.color.set(eHex);
      setDayEmissive(matByName.mat_bellows_ember, eHex, 0.25);
      setNightEmissive(matByName.mat_bellows_ember, eHex, 1.50);
    }
  });

  function makeTeardropPoints(scaleXY, includeHandle) {
    const k = scaleXY * L.S;
    const pts = [
      [0.0, -0.205 * k],
      [0.056 * k, -0.190 * k],
      [0.125 * k, -0.125 * k],
      [0.184 * k, -0.020 * k],
      [0.188 * k, 0.085 * k],
      [0.146 * k, 0.175 * k],
      [0.072 * k, 0.228 * k]
    ];
    if (includeHandle) {
      pts.push(
        [0.030 * k, 0.248 * k],
        [0.028 * k, 0.388 * k],
        [0.038 * k, 0.415 * k],
        [0.0, 0.430 * k],
        [-0.038 * k, 0.415 * k],
        [-0.028 * k, 0.388 * k],
        [-0.030 * k, 0.248 * k]
      );
    } else {
      pts.push([0.0, 0.238 * k]);
    }
    pts.push(
      [-0.072 * k, 0.228 * k],
      [-0.146 * k, 0.175 * k],
      [-0.188 * k, 0.085 * k],
      [-0.184 * k, -0.020 * k],
      [-0.125 * k, -0.125 * k],
      [-0.056 * k, -0.190 * k]
    );
    return pts;
  }

  function makeOrientedPaddleGeo(scaleXY, thick, bevel, includeHandle) {
    const geo = makeBeveledExtrude(makeTeardropPoints(scaleXY, includeHandle), thick, bevel, {
      axis: 'y',
      cornerRadius: 0.014 * L.S,
      cornerSegments: 3,
      bevelSegments: 2
    });
    geo.computeBoundingBox();
    if (includeHandle && geo.boundingBox && Math.abs(geo.boundingBox.max.z) > Math.abs(geo.boundingBox.min.z)) {
      geo.rotateY(Math.PI);
    } else if (!includeHandle && geo.boundingBox && Math.abs(geo.boundingBox.max.z) > Math.abs(geo.boundingBox.min.z) + 0.01 * L.S) {
      geo.rotateY(Math.PI);
    }
    return geo;
  }

  // ---- Primary: Lower Wooden Paddle & Ground Support Feet ----
  const lowerPaddleGeo = makeOrientedPaddleGeo(1.0, L.paddleThick, 0.006 * L.S, true);
  const lowerPaddle = markNamedPart(makeMesh('bellows_lower_paddle', lowerPaddleGeo, matWood));
  lowerPaddle.position.set(0, L.lowerCenterY, 0);
  animGroup.add(lowerPaddle);
  lowerPaddleGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * L.S, L.footH, 0.064 * L.S, 0.011 * L.S, 2, 2.5));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const foot = makeMesh(`bellows_rear_foot_${side}`, footGeo, matIron);
    foot.position.set(sx * 0.112 * L.S, L.footH * 0.5, -0.085 * L.S);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const frontRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * L.S, L.footH, 0.068 * L.S, 0.012 * L.S, 2, 2.5));
  const frontRest = markNamedPart(makeMesh('bellows_front_rest', frontRestGeo, matIron));
  frontRest.position.set(0, L.footH * 0.5, 0.145 * L.S);
  animGroup.add(frontRest);
  frontRestGeo.dispose();

  // Underside brass air-intake clapper valve (tactile underside detail)
  const rValve = 0.048 * L.S;
  const valveGeo = makeLatheProfile([
    [0, 0],
    [rValve, 0],
    [rValve, 0.012 * L.S],
    [rValve * 0.72, 0.015 * L.S],
    [0, 0.015 * L.S]
  ], 16);
  const valveMesh = markNamedPart(makeMesh('bellows_intake_valve', valveGeo, matBrass));
  valveMesh.position.set(0, L.lowerCenterY - L.paddleThick * 0.5 - 0.008 * L.S, -0.04 * L.S);
  animGroup.add(valveMesh);
  valveGeo.dispose();

  // ---- Secondary: Throat Collar Block & Tapered Forged Nozzle (+Z) ----
  const throatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * L.S, L.chamberMinH + L.paddleThick * 1.35, 0.072 * L.S, 0.016 * L.S, 2, 2.4));
  const throatMesh = markNamedPart(makeMesh('bellows_throat_collar', throatGeo, matBrass));
  throatMesh.position.set(0, L.hingeY, L.hingeZ - 0.008 * L.S);
  animGroup.add(throatMesh);
  throatGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, 0],
    [L.rNozzleBase * 1.16, 0],
    [L.rNozzleBase * 1.16, 0.024 * L.S],
    [L.rNozzleBase * 0.96, 0.036 * L.S],
    [L.rNozzleBase * 0.72, L.nozzleLen * 0.44],
    [L.rNozzleBase * 0.78, L.nozzleLen * 0.48],
    [L.rNozzleBase * 0.78, L.nozzleLen * 0.54],
    [L.rNozzleBase * 0.64, L.nozzleLen * 0.57],
    [L.rNozzleTip * 1.06, L.nozzleLen * 0.92],
    [L.rNozzleTip * 1.24, L.nozzleLen * 0.96],
    [L.rNozzleTip * 1.12, L.nozzleLen],
    [0, L.nozzleLen]
  ], 20);
  const nozzleMesh = markNamedPart(makeMesh('bellows_nozzle', nozzleGeo, matBrass));
  nozzleMesh.rotation.x = Math.PI * 0.5;
  nozzleMesh.position.set(0, L.hingeY, L.nozzleStartZ);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const nozzleSleeveGeo = makeLatheProfile([
    [0, 0],
    [L.rNozzleBase * 0.88, 0],
    [L.rNozzleBase * 0.88, 0.032 * L.S],
    [0, 0.032 * L.S]
  ], 16);
  const nozzleSleeve = makeMesh('bellows_nozzle_band', nozzleSleeveGeo, matIron);
  nozzleSleeve.rotation.x = Math.PI * 0.5;
  nozzleSleeve.position.set(0, L.hingeY, L.nozzleStartZ + L.nozzleLen * 0.46);
  animGroup.add(nozzleSleeve);
  nozzleSleeveGeo.dispose();

  // Recessed nozzle bore + subtle warm ember glow inside nozzle tip
  const boreGeo = makeLatheProfile([
    [0, 0],
    [L.rNozzleTip * 0.74, 0],
    [L.rNozzleTip * 0.74, 0.010 * L.S],
    [0, 0.010 * L.S]
  ], 14);
  const boreMesh = makeMesh('bellows_nozzle_bore', boreGeo, matCharcoal, false);
  boreMesh.rotation.x = Math.PI * 0.5;
  boreMesh.position.set(0, L.hingeY, L.nozzleTipZ - 0.005 * L.S);
  animGroup.add(boreMesh);
  boreGeo.dispose();

  const tipGlowGeo = new THREE.TorusGeometry(L.rNozzleTip * 0.84, 0.0038 * L.S, 8, 16);
  const tipGlow = makeMesh('bellows_nozzle_ember_ring', tipGlowGeo, matEmber, false);
  tipGlow.position.set(0, L.hingeY, L.nozzleTipZ - 0.003 * L.S);
  animGroup.add(tipGlow);
  tipGlowGeo.dispose();

  // ---- Secondary: Pleated Accordion Leather Chamber (Dynamic Fan by openAmount & pleatCount) ----
  const pleatOuterGeo = makeOrientedPaddleGeo(0.91, 0.015 * L.S, 0.005 * L.S, false);
  const pleatInnerGeo = makeOrientedPaddleGeo(0.81, 0.022 * L.S, 0.004 * L.S, false);

  for (let i = 0; i < L.pleatCount; i++) {
    const frac = (i + 0.5) / L.pleatCount;
    const pleatGrp = makeGroup(`bellows_pleat_grp_${i + 1}`);
    pleatGrp.position.set(0, L.hingeY, L.hingeZ);
    pleatGrp.rotation.x = frac * L.openAng;

    const ySpread = (frac - 0.5) * L.chamberMinH * 0.82;
    const outerMesh = makeMesh(`bellows_pleat_ridge_${i + 1}`, pleatOuterGeo, matLeather);
    outerMesh.position.set(0, ySpread, -L.hingeZ);
    pleatGrp.add(outerMesh);

    const innerMesh = makeMesh(`bellows_pleat_fold_${i + 1}`, pleatInnerGeo, matLeatherDark);
    innerMesh.position.set(0, ySpread + (L.chamberMinH / L.pleatCount) * 0.35, -L.hingeZ);
    pleatGrp.add(innerMesh);

    animGroup.add(pleatGrp);
  }
  pleatOuterGeo.dispose();
  pleatInnerGeo.dispose();

  // Solid inner leather gusset core preventing see-through gaps at max openAmount
  const coreGrp = makeGroup('bellows_chamber_core_grp');
  coreGrp.position.set(0, L.hingeY, L.hingeZ);
  coreGrp.rotation.x = L.openAng * 0.5;
  const coreH = L.chamberMinH + L.openAng * 0.16 * L.S;
  const coreGeo = makeOrientedPaddleGeo(0.75, coreH, 0.006 * L.S, false);
  const coreMesh = makeMesh('bellows_chamber_core', coreGeo, matLeatherDark);
  coreMesh.position.set(0, 0, -L.hingeZ);
  coreGrp.add(coreMesh);
  animGroup.add(coreGrp);
  coreGeo.dispose();

  // ---- Primary: Hinged Upper Paddle (Zeroed Rest Pose lever_pivot -> paddle_open_offset) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'bellows_paddle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 32] },
    defaultOpenRatio: openAmount
  }));
  const paddleOffset = makeOffsetGroup(leverPivot, 'paddle_open_offset', { rot: [L.openAng, 0, 0] });

  const upperPaddleYLocal = L.chamberMinH * 0.5 + L.paddleThick * 0.5;
  const upperPaddleGeo = makeOrientedPaddleGeo(1.0, L.paddleThick, 0.006 * L.S, true);
  const upperPaddle = markNamedPart(makeMesh('bellows_upper_paddle', upperPaddleGeo, matWood));
  upperPaddle.position.set(0, upperPaddleYLocal, -L.hingeZ);
  paddleOffset.add(upperPaddle);
  upperPaddleGeo.dispose();

  // Forged brass hinge strap & pin bridging upper paddle to throat collar
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * L.S, 0.012 * L.S, 0.092 * L.S, 0.004 * L.S, 1, 2.8));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const strap = makeMesh(`bellows_hinge_strap_${side}`, strapGeo, matIron);
    strap.position.set(sx * 0.032 * L.S, upperPaddleYLocal + L.paddleThick * 0.5 + 0.002 * L.S, -0.036 * L.S);
    paddleOffset.add(strap);
  }
  strapGeo.dispose();

  // Raised brass hearth medallion + circular embossed decal on upper paddle top
  const medBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rMedallion * 1.12, 0],
    [L.rMedallion * 1.06, 0.011 * L.S],
    [L.rMedallion * 0.94, 0.013 * L.S],
    [0, 0.013 * L.S]
  ], 20);
  const medBezel = markNamedPart(makeMesh('bellows_hearth_medallion', medBezelGeo, matBrass));
  medBezel.position.set(0, upperPaddleYLocal + L.paddleThick * 0.5 - 0.002 * L.S, -L.hingeZ - 0.025 * L.S);
  paddleOffset.add(medBezel);
  medBezelGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_bellows_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3B2514';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8B84E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - h * 0.28);
    ctx2d.quadraticCurveTo(cx + w * 0.22, cy + h * 0.02, cx, cy + h * 0.22);
    ctx2d.quadraticCurveTo(cx - w * 0.22, cy + h * 0.02, cx, cy - h * 0.28);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FORGE', cx, cy + h * 0.36, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });

  mountSurfaceDecal('bellows_medallion_decal', medBezel, matCrestDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * L.S,
    parent: paddleOffset
  });

  // ---- Tertiary: Perimeter Brass Dome Upholstery Rivets & Sculpted Handle Grips ----
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rivetCoords = [
    [0.105, 0.105], [0.158, 0.015], [0.162, -0.078], [0.122, -0.158], [0.062, -0.205]
  ];
  for (const [idx, [rx, rz]] of rivetCoords.entries()) {
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const rUp = makeMesh(`bellows_rivet_up_${side}_${idx + 1}`, rivetGeo, matBrass);
      rUp.position.set(sx * rx * L.S, upperPaddleYLocal + L.paddleThick * 0.5 + 0.001 * L.S, -L.hingeZ + rz * L.S);
      paddleOffset.add(rUp);

      const rLo = makeMesh(`bellows_rivet_lo_${side}_${idx + 1}`, rivetGeo, matBrass);
      rLo.position.set(sx * rx * L.S, L.lowerCenterY - L.paddleThick * 0.5 - 0.001 * L.S, rz * L.S);
      animGroup.add(rLo);
    }
  }
  rivetGeo.dispose();

  // Wrapped leather handle grips + brass ferrules on both handles
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * L.S, L.paddleThick + 0.012 * L.S, 0.105 * L.S, 0.014 * L.S, 2, 2.4));
  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * L.S, L.paddleThick + 0.015 * L.S, 0.022 * L.S, 0.006 * L.S, 1, 2.8));

  const gripLo = makeMesh('bellows_handle_grip_lo', gripGeo, matLeather);
  gripLo.position.set(0, L.lowerCenterY, -0.325 * L.S);
  animGroup.add(gripLo);
  const ferruleLo = makeMesh('bellows_handle_ferrule_lo', ferruleGeo, matBrass);
  ferruleLo.position.set(0, L.lowerCenterY, -0.262 * L.S);
  animGroup.add(ferruleLo);

  const gripUp = makeMesh('bellows_handle_grip_up', gripGeo, matLeather);
  gripUp.position.set(0, upperPaddleYLocal, -L.hingeZ - 0.325 * L.S);
  paddleOffset.add(gripUp);
  const ferruleUp = makeMesh('bellows_handle_ferrule_up', ferruleGeo, matBrass);
  ferruleUp.position.set(0, upperPaddleYLocal, -L.hingeZ - 0.262 * L.S);
  paddleOffset.add(ferruleUp);
  gripGeo.dispose();
  ferruleGeo.dispose();

  // Rear hanging leather loop on lower handle pommel (back_34 focal detail)
  const loopPts = [
    [-0.014 * L.S, L.lowerCenterY, -0.412 * L.S],
    [-0.026 * L.S, L.lowerCenterY - 0.006 * L.S, -0.468 * L.S],
    [0.0, L.lowerCenterY - 0.012 * L.S, -0.495 * L.S],
    [0.026 * L.S, L.lowerCenterY - 0.006 * L.S, -0.468 * L.S],
    [0.014 * L.S, L.lowerCenterY, -0.412 * L.S]
  ];
  const loopGeo = makeTaperedTube(loopPts, 0.0085 * L.S, 12, 8, { profile: 'strap', aspect: 0.65 });
  const loopMesh = markNamedPart(makeMesh('bellows_hanging_loop', loopGeo, matLeatherDark));
  animGroup.add(loopMesh);
  loopGeo.dispose();

  // Asymmetric brass latch hook on left edge of upper paddle
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * L.S, 0.026 * L.S, 0.052 * L.S, 0.005 * L.S, 1, 2.8));
  const latchMesh = makeMesh('bellows_side_latch', latchGeo, matBrass);
  latchMesh.position.set(0.172 * L.S, upperPaddleYLocal - 0.008 * L.S, -L.hingeZ - 0.045 * L.S);
  latchMesh.rotation.z = -0.18;
  paddleOffset.add(latchMesh);
  latchGeo.dispose();

  // ---- Optional Structure: Hammered Iron Charcoal Ember Tray & Hearth Poker ----
  if (L.hasEmberTray) {
    const trayGeo = makeLatheProfile([
      [0, 0],
      [L.rTray * 0.78, 0],
      [L.rTray * 0.96, L.trayH * 0.45],
      [L.rTray, L.trayH],
      [L.rTray * 0.88, L.trayH],
      [L.rTray * 0.76, L.trayH * 0.34],
      [0, L.trayH * 0.30]
    ], 18);
    const trayMesh = markNamedPart(makeMesh('hearth_ember_tray', trayGeo, matIron));
    trayMesh.position.set(L.trayX, 0, L.trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayRingGeo = new THREE.TorusGeometry(0.024 * L.S, 0.006 * L.S, 6, 12);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const ring = makeMesh(`hearth_tray_ring_${side}`, trayRingGeo, matBrass);
      ring.position.set(L.trayX + sx * (L.rTray + 0.008 * L.S), L.trayH * 0.68, L.trayZ);
      ring.rotation.y = Math.PI * 0.5;
      animGroup.add(ring);
    }
    trayRingGeo.dispose();

    const rCoal = 0.028 * L.S;
    const coalSpecs = [
      [-0.045, 0.036, -0.028, 1.15, false],
      [0.038, 0.038, -0.032, 1.05, false],
      [-0.022, 0.042, 0.042, 1.10, false],
      [0.046, 0.035, 0.034, 0.96, false],
      [-0.056, 0.034, 0.022, 0.88, false],
      [0.004, 0.052, -0.006, 1.12, true],
      [-0.026, 0.050, 0.008, 0.84, true],
      [0.028, 0.048, 0.012, 0.82, true]
    ];
    for (const [ci, [cx, cy, cz, cs, isGlowing]] of coalSpecs.entries()) {
      const rawCoal = makeSmoothBlob(rCoal * cs, {
        wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.6, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: 19 + ci * 7
      });
      const coalGeo = bakeConvexEdgeHighlight(makeFaceted(rawCoal));
      const coalMesh = makeMesh(
        isGlowing ? `hearth_ember_glow_${ci + 1}` : `hearth_charcoal_${ci + 1}`,
        coalGeo,
        isGlowing ? matEmber : matCharcoal,
        !isGlowing
      );
      coalMesh.position.set(L.trayX + cx * L.S, cy * L.S, L.trayZ + cz * L.S);
      coalMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
      animGroup.add(coalMesh);
      coalGeo.dispose();
    }

    // Forged iron hearth poker resting across the ember tray rim
    const pShaftA = [L.trayX + 0.02 * L.S, L.trayH * 0.56, L.trayZ + 0.02 * L.S];
    const pShaftB = [L.trayX + 0.15 * L.S, L.trayH + 0.055 * L.S, L.trayZ - 0.19 * L.S];
    markNamedPart(makeStrutBetween('hearth_poker_shaft', pShaftA, pShaftB, [0.0075 * L.S, 0.0065 * L.S], matIron, {
      embed: 0.006 * L.S,
      radialSeg: 8,
      parent: animGroup
    }));
    const pGripB = [L.trayX + 0.19 * L.S, L.trayH + 0.072 * L.S, L.trayZ - 0.255 * L.S];
    makeStrutBetween('hearth_poker_grip', pShaftB, pGripB, [0.013 * L.S, 0.012 * L.S], matWood, {
      embed: 0.008 * L.S,
      radialSeg: 8,
      parent: animGroup
    });
  }

  // ---- Standard Sockets & Colliders ----
  addSocket('top_stack', paddleOffset, [0, upperPaddleYLocal + L.paddleThick * 0.5 + 0.014 * L.S, -L.hingeZ - 0.025 * L.S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.hingeY, L.nozzleTipZ + 0.012 * L.S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_breath', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [L.hasEmberTray ? L.trayX : 0.24 * L.S, L.hasEmberTray ? L.trayH + 0.03 * L.S : 0.04 * L.S, L.hasEmberTray ? L.trayZ : 0.16 * L.S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_charcoal_bellows',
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