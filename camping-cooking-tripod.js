// Asset: camping_cooking_tripod | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Role: cozy_artisan_wood
// 3-legged campfire cooking tripod with articulated hanging vessel, stone fire ring, and trail gear accents.

export const meta = {
  id: 'camping_cooking_tripod',
  name: 'Camping Cooking Tripod',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'heat_source', 'night_light', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'tripod', 'campfire', 'cooking', 'cauldron', 'survival', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    pot_mount: 'Suspension hook beneath the tripod apex for hanging pots, kettles, or camp lanterns',
    fire_core: 'Center of the campfire pit for flame, smoke, and ember VFX emitters',
    side_utensil: 'Forged hook peg on the front-right leg for hanging ladles, mugs, or trail tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_ranger',
      options: ['pine_ranger', 'forged_iron', 'copper_hearth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tripodHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.20,
      max: 1.95,
      step: 0.05
    },
    vesselType: {
      type: 'select',
      group: 'structure',
      default: 'cast_cauldron',
      options: ['cast_cauldron', 'camp_kettle', 'grill_grate']
    },
    hasStoneRing: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Camp Cauldron',
      values: {
        colorway: 'pine_ranger',
        accentColor: '',
        tripodHeight: 1.55,
        vesselType: 'cast_cauldron',
        hasStoneRing: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Trail Compact Kettle',
      values: {
        colorway: 'forged_iron',
        accentColor: '',
        tripodHeight: 1.20,
        vesselType: 'camp_kettle',
        hasStoneRing: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Hearth Feast Tripod',
      values: {
        colorway: 'copper_hearth',
        accentColor: '',
        tripodHeight: 1.90,
        vesselType: 'cast_cauldron',
        hasStoneRing: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Midnight Campfire Stew',
      values: {
        colorway: 'pine_ranger',
        accentColor: '#FF7A1A',
        tripodHeight: 1.60,
        vesselType: 'cast_cauldron',
        hasStoneRing: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open-Fire Hanging Grill',
      values: {
        colorway: 'forged_iron',
        accentColor: '#FF9E2C',
        tripodHeight: 1.45,
        vesselType: 'grill_grate',
        hasStoneRing: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'canvas_camp_tent',
    'camping_brass_lantern',
    'wooden_camp_log_bench',
    'enamel_camp_mug_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_ranger', 'forged_iron', 'copper_hearth'], 'pine_ranger');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tripodHeight = clamp(options.tripodHeight, 1.20, 1.95, 1.55);
  const vesselType = pick(options.vesselType, ['cast_cauldron', 'camp_kettle', 'grill_grate'], 'cast_cauldron');
  const hasStoneRing = options.hasStoneRing !== undefined ? Boolean(options.hasStoneRing) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tripodHeight, vesselType, hasStoneRing, nightMode, scale: scaleVal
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
    pine_ranger: {
      pole: '#8D5E36',
      iron: '#39404A',
      vessel: '#2F343D',
      brass: '#D4A24C',
      leather: '#5E3B22',
      stone: '#7A808A',
      ember: '#FF8A24',
      stew: '#D97B29'
    },
    forged_iron: {
      pole: '#464E59',
      iron: '#2C313A',
      vessel: '#262B33',
      brass: '#B8C4D0',
      leather: '#4E3524',
      stone: '#6D747E',
      ember: '#FF9E2C',
      stew: '#C86D28'
    },
    copper_hearth: {
      pole: '#734828',
      iron: '#3D3734',
      vessel: '#B86B43',
      brass: '#E2B052',
      leather: '#6A3F23',
      stone: '#827C74',
      ember: '#FF761A',
      stew: '#E08A2E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_ranger;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const apexY = tripodHeight * S;
  const tipOverhang = 0.19 * S;
  const rBase = Math.max(0.56 * S, apexY * 0.43);
  const rApex = 0.036 * S;
  const rLegBase = 0.030 * S;
  const rLegTop = 0.021 * S;
  const rPit = rBase * 0.62;
  const rStoneRing = rPit * 0.96;
  const swingPivotY = apexY - 0.048 * S;
  const vesselCenterY = hasStoneRing ? 0.56 * S : 0.44 * S;
  const chainTopY = -0.055 * S;
  const vesselHookY = vesselCenterY + (vesselType === 'grill_grate' ? 0.24 * S : 0.22 * S) - swingPivotY;
  const rCauldron = 0.22 * S;
  const rKettle = 0.17 * S;
  const rGrill = 0.27 * S;
  const rLog = 0.042 * S;

  const L = strictLayout({
    S, apexY, tipOverhang, rBase, rApex, rLegBase, rLegTop,
    rPit, rStoneRing, swingPivotY, vesselCenterY, chainTopY, vesselHookY,
    rCauldron, rKettle, rGrill, rLog
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const matPole = makeMat('mat_tripod_pole', colorway === 'forged_iron' ? 'metal_hardware' : 'wood_natural', {
    color: pal.pole,
    roughness: colorway === 'forged_iron' ? 0.36 : 0.74,
    metalness: colorway === 'forged_iron' ? 0.52 : 0.03,
    hdrMetalness: colorway === 'forged_iron' ? 0.84 : 0.04,
    microKind: colorway === 'forged_iron' ? 'metal' : 'bark',
    weathering: weatherMode
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microKind: 'metal',
    weathering: weatherMode
  });
  const matVessel = makeMat('mat_cooking_vessel', 'primary_surface', {
    color: pal.vessel,
    roughness: colorway === 'copper_hearth' ? 0.28 : 0.36,
    metalness: colorway === 'copper_hearth' ? 0.56 : 0.50,
    hdrMetalness: colorway === 'copper_hearth' ? 0.90 : 0.82,
    weathering: weatherMode
  });
  const matBrass = makeMat('mat_brass_hardware', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_leather_wrap', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'leather'
  });
  const matWood = makeMat('mat_firewood', 'wood_natural', {
    color: '#7D512D',
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'bark'
  });
  const matAsh = makeMat('mat_ash_bed', 'stone_mineral', {
    color: '#3A3B3F',
    roughness: 0.90,
    metalness: 0.01,
    microKind: 'stone'
  });
  const matStone = makeMat('mat_campfire_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: weatherMode
  });
  const matStew = makeMat('mat_simmering_stew', 'organic_skin', {
    color: pal.stew,
    roughness: 0.20,
    metalness: 0.06,
    emissive: pal.stew,
    emissiveIntensity: nightMode ? 0.28 : 0.04,
    dayEmissive: pal.stew,
    dayEmissiveIntensity: 0.04,
    nightEmissive: pal.stew,
    nightEmissiveIntensity: 0.28
  });
  const matEmber = makeMat('mat_campfire_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.26,
    metalness: 0.05,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_campfire_flame', 'emissive_core', {
    color: '#FFB74D',
    roughness: 0.16,
    metalness: 0.04,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.85 : 0.45,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_ranger;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_tripod_pole) matByName.mat_tripod_pole.color.set(p.pole);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_cooking_vessel) matByName.mat_cooking_vessel.color.set(p.vessel);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
    if (matByName.mat_campfire_stone) matByName.mat_campfire_stone.color.set(p.stone);
    if (matByName.mat_simmering_stew) {
      matByName.mat_simmering_stew.color.set(p.stew);
      setDayEmissive(matByName.mat_simmering_stew, p.stew, 0.04);
      setNightEmissive(matByName.mat_simmering_stew, p.stew, 0.28);
    }
    if (matByName.mat_campfire_ember) {
      matByName.mat_campfire_ember.color.set(eHex);
      setDayEmissive(matByName.mat_campfire_ember, eHex, 0.35);
      setNightEmissive(matByName.mat_campfire_ember, eHex, 1.65);
    }
    if (matByName.mat_campfire_flame) {
      setDayEmissive(matByName.mat_campfire_flame, eHex, 0.45);
      setNightEmissive(matByName.mat_campfire_flame, eHex, 1.85);
    }
  });

  // ---- Primary Massing: 3-Legged Tripod Frame & Apex Lashing ----
  const tripodGroup = makeGroup('tripod_frame_group');
  animGroup.add(tripodGroup);

  const legAngles = [Math.PI / 6, (5 * Math.PI) / 6, -Math.PI / 2];
  const legNames = ['front_left', 'front_right', 'rear'];
  const legPointsList = [];

  const footBootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLegBase * 1.48, 0],
    [L.rLegBase * 1.38, 0.022 * S],
    [L.rLegBase * 1.18, 0.068 * S],
    [L.rLegBase * 1.12, 0.095 * S],
    [0, 0.095 * S]
  ], lodSeg(10, 8)));

  const legCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLegTop * 1.15, 0],
    [L.rLegTop * 1.08, 0.036 * S],
    [L.rLegTop * 0.65, 0.056 * S],
    [0, 0.064 * S]
  ], lodSeg(10, 8)));

  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const bx = cosA * L.rBase;
    const bz = sinA * L.rBase;
    const ax = cosA * L.rApex;
    const az = sinA * L.rApex;
    const dx = ax - bx;
    const dy = L.apexY - 0.018 * S;
    const dz = az - bz;
    const len = Math.hypot(dx, dy, dz);
    const ux = dx / len;
    const uy = dy / len;
    const uz = dz / len;

    const tipX = ax + ux * L.tipOverhang;
    const tipY = L.apexY + uy * L.tipOverhang;
    const tipZ = az + uz * L.tipOverhang;

    const bowOut = (0.012 + rand() * 0.008) * S;
    const midX = (bx + ax) * 0.5 + cosA * bowOut;
    const midY = (0.018 * S + L.apexY) * 0.5;
    const midZ = (bz + az) * 0.5 + sinA * bowOut;

    const polePts = [
      [bx, 0.018 * S, bz],
      [midX, midY, midZ],
      [ax, L.apexY, az],
      [tipX, tipY, tipZ]
    ];
    legPointsList.push({ bx, bz, ax, az, midX, midY, midZ, ux, uy, uz, cosA, sinA });

    const poleGeo = makeTaperedTube(
      polePts,
      [L.rLegBase, L.rLegBase * 0.88, L.rLegTop * 1.04, L.rLegTop * 0.86],
      lodSeg(12, 8),
      lodSeg(10, 6)
    );
    const poleMesh = markNamedPart(makeMesh(`tripod_leg_${legNames[i]}`, poleGeo, matPole));
    tripodGroup.add(poleMesh);
    poleGeo.dispose();

    const footMesh = makeMesh(`tripod_foot_${legNames[i]}`, footBootGeo, matIron);
    footMesh.position.set(bx, 0, bz);
    tripodGroup.add(footMesh);

    const tipQuat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      new THREE.Vector3(ux, uy, uz)
    );
    const capMesh = makeMesh(`tripod_tip_cap_${legNames[i]}`, legCapGeo, matBrass);
    capMesh.position.set(tipX - ux * 0.025 * S, tipY - uy * 0.025 * S, tipZ - uz * 0.025 * S);
    capMesh.quaternion.copy(tipQuat);
    tripodGroup.add(capMesh);

    // Mid-height iron reinforcement ferrule band on each leg
    const ferruleT = 0.52;
    const fx = bx + (ax - bx) * ferruleT + cosA * bowOut * 0.72;
    const fy = 0.018 * S + (L.apexY - 0.018 * S) * ferruleT;
    const fz = bz + (az - bz) * ferruleT + sinA * bowOut * 0.72;
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.024 * S],
      [L.rLegBase * 1.12, -0.024 * S],
      [L.rLegBase * 1.18, 0],
      [L.rLegBase * 1.12, 0.024 * S],
      [0, 0.024 * S]
    ], lodSeg(10, 8)));
    const ferrule = makeMesh(`tripod_ferrule_${legNames[i]}`, ferruleGeo, matIron);
    ferrule.position.set(fx, fy, fz);
    ferrule.quaternion.copy(tipQuat);
    tripodGroup.add(ferrule);
    ferruleGeo.dispose();
  }
  footBootGeo.dispose();
  legCapGeo.dispose();

  // Apex lashing hub: forged collar ring + 3 chunky leather binding wraps + brass rivet studs
  const apexCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.055 * S],
    [L.rApex * 1.95, -0.055 * S],
    [L.rApex * 2.15, -0.028 * S],
    [L.rApex * 2.10, 0.028 * S],
    [L.rApex * 1.92, 0.055 * S],
    [0, 0.055 * S]
  ], lodSeg(14, 10)));
  const apexCollar = markNamedPart(makeMesh('tripod_apex_collar', apexCollarGeo, matIron));
  apexCollar.position.set(0, L.apexY, 0);
  tripodGroup.add(apexCollar);
  apexCollarGeo.dispose();

  const lashBandGeo = new THREE.TorusGeometry(L.rApex * 2.12, 0.016 * S, 8, lodSeg(16, 12));
  for (let w = 0; w < 3; w++) {
    const lash = makeMesh(`tripod_apex_lashing_${w + 1}`, lashBandGeo, matLeather);
    lash.rotation.x = Math.PI * 0.5 + (w - 1) * 0.14;
    lash.rotation.y = w * 0.85;
    lash.position.set(0, L.apexY + (w - 1) * 0.028 * S, 0);
    tripodGroup.add(lash);
  }
  lashBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let r = 0; r < 6; r++) {
    const rAng = (r / 6) * Math.PI * 2;
    const stud = makeMesh(`apex_rivet_${r + 1}`, rivetGeo, matBrass);
    stud.position.set(Math.cos(rAng) * L.rApex * 2.14, L.apexY, Math.sin(rAng) * L.rApex * 2.14);
    tripodGroup.add(stud);
  }
  rivetGeo.dispose();

  // ---- Tertiary Hero Asymmetry: Trail Tag + Decal (Front-Left) & Hanging Ladle (Front-Right) ----
  const legFL = legPointsList[0];
  const tagT = 0.58;
  const tagX = legFL.bx + (legFL.ax - legFL.bx) * tagT + legFL.cosA * 0.055 * S;
  const tagY = 0.018 * S + (L.apexY - 0.018 * S) * tagT;
  const tagZ = legFL.bz + (legFL.az - legFL.bz) * tagT + legFL.sinA * 0.055 * S;

  const tagRing = makeMesh('camp_tag_ring', new THREE.TorusGeometry(0.022 * S, 0.005 * S, 6, 12), matBrass);
  tagRing.position.set(tagX - legFL.cosA * 0.016 * S, tagY + 0.042 * S, tagZ - legFL.sinA * 0.016 * S);
  tagRing.rotation.y = Math.PI / 6;
  tripodGroup.add(tagRing);

  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.072 * S, 0.018 * S, 0.008 * S, 2, smoothVal));
  const tagMesh = markNamedPart(makeMesh('camp_outfitter_tag', tagGeo, matWood));
  tagMesh.position.set(tagX, tagY - 0.010 * S, tagZ + 0.012 * S);
  tagMesh.rotation.y = Math.PI / 6;
  tripodGroup.add(tagMesh);
  tagGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_camp_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A311D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B052';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Stylized pine tree crest on left
    ctx2d.fillStyle = '#56A846';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.22);
    ctx2d.lineTo(w * 0.31, h * 0.68);
    ctx2d.lineTo(w * 0.13, h * 0.68);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#8D5E36';
    ctx2d.fillRect(w * 0.20, h * 0.68, w * 0.04, h * 0.14);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP 07', w * 0.63, h * 0.52, w * 0.52);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('camp_tag_crest_decal', tagMesh, matTagDecal, [0.098 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: tripodGroup
  });

  // Side Utensil Hook & Wooden Ladle on Front-Right Leg
  const legFR = legPointsList[1];
  const pegT = 0.54;
  const pegX = legFR.bx + (legFR.ax - legFR.bx) * pegT;
  const pegY = 0.018 * S + (L.apexY - 0.018 * S) * pegT;
  const pegZ = legFR.bz + (legFR.az - legFR.bz) * pegT;

  const pegHookPts = [
    [pegX, pegY, pegZ],
    [pegX + legFR.cosA * 0.055 * S, pegY + 0.006 * S, pegZ + legFR.sinA * 0.055 * S],
    [pegX + legFR.cosA * 0.072 * S, pegY + 0.032 * S, pegZ + legFR.sinA * 0.072 * S]
  ];
  const pegHookGeo = makeTaperedTube(pegHookPts, [0.009 * S, 0.008 * S, 0.006 * S], 8, 6);
  const pegHook = markNamedPart(makeMesh('side_utensil_hook', pegHookGeo, matIron));
  tripodGroup.add(pegHook);
  pegHookGeo.dispose();

  const ladleTopX = pegX + legFR.cosA * 0.062 * S;
  const ladleTopY = pegY + 0.014 * S;
  const ladleTopZ = pegZ + legFR.sinA * 0.062 * S;
  const ladleHandleGeo = makeTaperedTube([
    [ladleTopX, ladleTopY, ladleTopZ],
    [ladleTopX - 0.012 * S, ladleTopY - 0.14 * S, ladleTopZ + 0.008 * S],
    [ladleTopX - 0.018 * S, ladleTopY - 0.28 * S, ladleTopZ + 0.014 * S]
  ], [0.009 * S, 0.011 * S, 0.013 * S], 8, 6);
  const ladleHandle = makeMesh('hanging_ladle_handle', ladleHandleGeo, matWood);
  tripodGroup.add(ladleHandle);
  ladleHandleGeo.dispose();

  const ladleBowlGeo = makeSmoothBlob(0.038 * S, {
    wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.15, seed: 11
  });
  const ladleBowl = makeMesh('hanging_ladle_bowl', ladleBowlGeo, matWood);
  ladleBowl.position.set(ladleTopX - 0.018 * S, ladleTopY - 0.30 * S, ladleTopZ + 0.022 * S);
  tripodGroup.add(ladleBowl);
  ladleBowlGeo.dispose();

  // ---- Articulated Suspension Pivot: Chain + Cooking Vessel ----
  const potSwingPivot = markNamedPart(mountPivotAtLocal('pot_swing_pivot', animGroup, [0, L.swingPivotY, 0], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 3.0, swayHz: 0.45 }
  }));

  // Apex shackle loop
  const shackleGeo = new THREE.TorusGeometry(0.030 * S, 0.008 * S, 8, 14);
  const shackle = makeMesh('apex_shackle_ring', shackleGeo, matIron);
  shackle.position.set(0, -0.010 * S, 0);
  potSwingPivot.add(shackle);
  shackleGeo.dispose();

  // Forged chain links descending from shackle to vessel hook
  const chainDropLen = Math.max(0.14 * S, L.chainTopY - L.vesselHookY);
  const linkPitch = 0.042 * S;
  const linkCount = Math.max(3, Math.round(chainDropLen / linkPitch));
  const actualPitch = chainDropLen / linkCount;
  const linkGeo = new THREE.TorusGeometry(0.019 * S, 0.006 * S, 6, 12);
  linkGeo.scale(0.72, 1.32, 0.72);
  for (let c = 0; c < linkCount; c++) {
    const link = makeMesh(`suspension_chain_link_${c + 1}`, linkGeo, matIron);
    link.position.set(0, L.chainTopY - (c + 0.5) * actualPitch, 0);
    link.rotation.y = (c % 2) * (Math.PI * 0.5);
    potSwingPivot.add(link);
  }
  linkGeo.dispose();

  // Forged S-hook / trammel latch at bottom of chain
  const sHookGeo = makeBeveledExtrude([
    [-0.012 * S, 0.045 * S], [0.018 * S, 0.045 * S], [0.018 * S, 0.012 * S],
    [-0.004 * S, 0.002 * S], [-0.018 * S, -0.015 * S], [-0.018 * S, -0.052 * S],
    [0.014 * S, -0.052 * S], [0.014 * S, -0.036 * S], [-0.004 * S, -0.036 * S],
    [-0.004 * S, -0.008 * S], [0.008 * S, 0.004 * S], [0.008 * S, 0.032 * S],
    [-0.012 * S, 0.032 * S]
  ], 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
  const sHook = markNamedPart(makeMesh('suspension_trammel_hook', sHookGeo, matBrass));
  sHook.position.set(0, L.vesselHookY, 0);
  potSwingPivot.add(sHook);
  sHookGeo.dispose();

  const vesselLocalY = L.vesselCenterY - L.swingPivotY;

  if (vesselType === 'cast_cauldron') {
    const potGroup = makeGroup('cast_cauldron_group');
    potGroup.position.set(0, vesselLocalY, 0);
    potSwingPivot.add(potGroup);

    const potGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.145 * S],
      [L.rCauldron * 0.58, -0.142 * S],
      [L.rCauldron * 0.94, -0.085 * S],
      [L.rCauldron * 1.04, -0.010 * S],
      [L.rCauldron * 0.96, 0.068 * S],
      [L.rCauldron * 0.84, 0.112 * S],
      [L.rCauldron * 0.98, 0.132 * S],
      [L.rCauldron * 0.98, 0.152 * S],
      [L.rCauldron * 0.78, 0.152 * S],
      [L.rCauldron * 0.76, 0.105 * S],
      [0, 0.105 * S]
    ], lodSeg(18, 12)));
    const potMesh = markNamedPart(makeMesh('cauldron_body', potGeo, matVessel));
    potGroup.add(potMesh);
    potGeo.dispose();

    // Decorative belly band rib
    const bellyBand = makeMesh('cauldron_belly_rib', new THREE.TorusGeometry(L.rCauldron * 1.02, 0.010 * S, 6, lodSeg(18, 12)), matBrass);
    bellyBand.rotation.x = Math.PI * 0.5;
    bellyBand.position.set(0, -0.005 * S, 0);
    potGroup.add(bellyBand);

    // 3 stubby cast-iron cauldron feet underneath
    const potFootGeo = makeLatheProfile([
      [0, -0.042 * S],
      [0.016 * S, -0.042 * S],
      [0.024 * S, 0],
      [0, 0]
    ], 8);
    for (let f = 0; f < 3; f++) {
      const fAng = (f / 3) * Math.PI * 2 + Math.PI / 6;
      const pf = makeMesh(`cauldron_foot_${f + 1}`, potFootGeo, matIron);
      pf.position.set(Math.cos(fAng) * L.rCauldron * 0.55, -0.125 * S, Math.sin(fAng) * L.rCauldron * 0.55);
      potGroup.add(pf);
    }
    potFootGeo.dispose();

    // Twin side bail lugs + arched forged handle reaching up to the S-hook
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.046 * S, 0.028 * S, 0.007 * S, 1, smoothVal));
    for (const sx of [-1, 1]) {
      const lug = makeMesh(`cauldron_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matIron);
      lug.position.set(sx * (L.rCauldron * 0.94), 0.135 * S, 0);
      potGroup.add(lug);
    }
    lugGeo.dispose();

    const bailPts = [];
    const bailSpanX = L.rCauldron * 0.94;
    const bailPeakY = L.vesselHookY - vesselLocalY - 0.022 * S;
    for (let b = 0; b <= 10; b++) {
      const t = b / 10;
      const a = Math.PI * (1 - t);
      bailPts.push([
        Math.cos(a) * bailSpanX,
        0.145 * S + Math.sin(a) * Math.max(0.09 * S, bailPeakY - 0.145 * S),
        0
      ]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.010 * S, 12, 8);
    const bailMesh = markNamedPart(makeMesh('cauldron_bail_handle', bailGeo, matIron));
    potGroup.add(bailMesh);
    bailGeo.dispose();

    // Simmering stew surface + chunky veggies inside rim
    const stewGeo = makeLatheProfile([
      [0, 0.118 * S],
      [L.rCauldron * 0.78, 0.118 * S],
      [L.rCauldron * 0.78, 0.136 * S],
      [L.rCauldron * 0.45, 0.142 * S],
      [0, 0.144 * S]
    ], lodSeg(14, 10));
    const stewMesh = makeMesh('cauldron_stew_surface', stewGeo, matStew, false);
    potGroup.add(stewMesh);
    stewGeo.dispose();

    const chunkGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.2, seed: 4 });
    const chunkCoords = [[-0.06, 0.04], [0.05, -0.05], [0.02, 0.07], [-0.07, -0.04]];
    for (let ch = 0; ch < chunkCoords.length; ch++) {
      const [cx, cz] = chunkCoords[ch];
      const chunk = makeMesh(`stew_chunk_${ch + 1}`, chunkGeo, ch % 2 === 0 ? matFlame : matLeather, false);
      chunk.position.set(cx * S, 0.142 * S, cz * S);
      chunk.scale.set(1.1, 0.55, 0.9);
      potGroup.add(chunk);
    }
    chunkGeo.dispose();
  } else if (vesselType === 'camp_kettle') {
    const kettleGroup = makeGroup('camp_kettle_group');
    kettleGroup.position.set(0, vesselLocalY, 0);
    potSwingPivot.add(kettleGroup);

    const kettleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.115 * S],
      [L.rKettle * 0.92, -0.115 * S],
      [L.rKettle * 1.05, -0.065 * S],
      [L.rKettle * 0.96, 0.025 * S],
      [L.rKettle * 0.72, 0.095 * S],
      [L.rKettle * 0.62, 0.118 * S],
      [L.rKettle * 0.68, 0.132 * S],
      [L.rKettle * 0.52, 0.155 * S],
      [0, 0.165 * S]
    ], lodSeg(18, 12)));
    const kettleMesh = markNamedPart(makeMesh('camp_kettle_body', kettleGeo, matVessel));
    kettleGroup.add(kettleMesh);
    kettleGeo.dispose();

    // Brass lid finial knob
    const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.160 * S],
      [0.014 * S, 0.160 * S],
      [0.012 * S, 0.180 * S],
      [0.026 * S, 0.195 * S],
      [0.018 * S, 0.212 * S],
      [0, 0.216 * S]
    ], 10));
    const knob = makeMesh('camp_kettle_knob', knobGeo, matBrass);
    kettleGroup.add(knob);
    knobGeo.dispose();

    // Curved gooseneck spout pointing +Z
    const spoutGeo = makeTaperedTube([
      [0, -0.025 * S, L.rKettle * 0.78],
      [0, 0.015 * S, L.rKettle * 1.24],
      [0, 0.092 * S, L.rKettle * 1.46],
      [0, 0.138 * S, L.rKettle * 1.62]
    ], [0.028 * S, 0.022 * S, 0.016 * S, 0.014 * S], 10, 8);
    const spout = markNamedPart(makeMesh('camp_kettle_spout', spoutGeo, matVessel));
    kettleGroup.add(spout);
    spoutGeo.dispose();

    // Arched bail handle reaching S-hook
    const kBailPts = [];
    const kSpanX = L.rKettle * 0.86;
    const kPeakY = L.vesselHookY - vesselLocalY - 0.020 * S;
    for (let b = 0; b <= 10; b++) {
      const t = b / 10;
      const a = Math.PI * (1 - t);
      kBailPts.push([
        Math.cos(a) * kSpanX,
        0.075 * S + Math.sin(a) * Math.max(0.14 * S, kPeakY - 0.075 * S),
        0
      ]);
    }
    const kBailGeo = makeTaperedTube(kBailPts, 0.009 * S, 12, 8);
    const kBail = makeMesh('camp_kettle_bail', kBailGeo, matIron);
    kettleGroup.add(kBail);
    kBailGeo.dispose();
  } else {
    // Suspended circular grill_grate with 3 suspension chains & camp food
    const grillGroup = makeGroup('hanging_grill_group');
    grillGroup.position.set(0, vesselLocalY, 0);
    potSwingPivot.add(grillGroup);

    const rimGeo = new THREE.TorusGeometry(L.rGrill, 0.014 * S, 8, lodSeg(22, 14));
    const rimMesh = markNamedPart(makeMesh('grill_outer_rim', rimGeo, matIron));
    rimMesh.rotation.x = Math.PI * 0.5;
    grillGroup.add(rimMesh);
    rimGeo.dispose();

    // Parallel grill bars along X (offset +0.004*S) and 2 cross supports along Z (offset -0.005*S) for zero Z-fighting
    for (let gb = -3; gb <= 3; gb++) {
      const zBar = gb * 0.068 * S;
      if (Math.abs(zBar) >= L.rGrill - 0.02 * S) continue;
      const halfSpan = Math.sqrt(Math.max(0.001, L.rGrill * L.rGrill - zBar * zBar));
      makeStrutBetween(
        `grill_bar_x_${gb + 4}`,
        [-halfSpan, 0.004 * S, zBar],
        [halfSpan, 0.004 * S, zBar],
        0.0055 * S,
        matVessel,
        { embed: 0.006 * S, radialSeg: 6, parent: grillGroup }
      );
    }
    for (const [ci, cx] of [[1, -0.10 * S], [2, 0.10 * S]]) {
      const halfZ = Math.sqrt(Math.max(0.001, L.rGrill * L.rGrill - cx * cx));
      makeStrutBetween(
        `grill_cross_z_${ci}`,
        [cx, -0.005 * S, -halfZ],
        [cx, -0.005 * S, halfZ],
        0.006 * S,
        matIron,
        { embed: 0.006 * S, radialSeg: 6, parent: grillGroup }
      );
    }

    // 3 radial hanger chains connecting rim to the central S-hook
    const hookTopInGrill = L.vesselHookY - vesselLocalY - 0.028 * S;
    for (let h = 0; h < 3; h++) {
      const hAng = (h / 3) * Math.PI * 2 + Math.PI / 6;
      makeStrutBetween(
        `grill_hanger_chain_${h + 1}`,
        [Math.cos(hAng) * L.rGrill, 0.005 * S, Math.sin(hAng) * L.rGrill],
        [0, hookTopInGrill, 0],
        0.0065 * S,
        matBrass,
        { embed: 0.008 * S, radialSeg: 6, parent: grillGroup }
      );
    }

    // Cast-iron mini skillet + sizzling camp sausage on the grate
    const skilletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.010 * S],
      [0.095 * S, 0.010 * S],
      [0.105 * S, 0.042 * S],
      [0.092 * S, 0.042 * S],
      [0.084 * S, 0.020 * S],
      [0, 0.020 * S]
    ], lodSeg(14, 10)));
    const skillet = makeMesh('grill_skillet', skilletGeo, matVessel);
    skillet.position.set(-0.075 * S, 0, 0.03 * S);
    grillGroup.add(skillet);
    skilletGeo.dispose();

    const sausageGeo = makeTaperedTube([
      [0.05 * S, 0.024 * S, -0.07 * S],
      [0.08 * S, 0.026 * S, 0.0],
      [0.06 * S, 0.024 * S, 0.08 * S]
    ], [0.015 * S, 0.019 * S, 0.015 * S], 8, 8);
    const sausage = makeMesh('grill_sausage', sausageGeo, matStew);
    grillGroup.add(sausage);
    sausageGeo.dispose();
  }

  // ---- Secondary Massing: Campfire Stone Ring, Firewood Pyramid, Glowing Embers & Side Log Stack ----
  let firePitGroup = null;
  if (hasStoneRing) {
    firePitGroup = makeGroup('campfire_pit_group');
    animGroup.add(firePitGroup);

    const ashBedGeo = makeLatheProfile([
      [0, 0],
      [L.rPit * 1.02, 0],
      [L.rPit * 0.94, 0.036 * S],
      [L.rPit * 0.45, 0.058 * S],
      [0, 0.064 * S]
    ], lodSeg(16, 10));
    const ashBed = markNamedPart(makeMesh('campfire_ash_bed', ashBedGeo, matAsh));
    firePitGroup.add(ashBed);
    ashBedGeo.dispose();

    // 11 faceted river cobbles forming the fire ring (all elevated >= 0.012*S so zero floor dip)
    const stoneCount = 11;
    for (let st = 0; st < stoneCount; st++) {
      const sAng = (st / stoneCount) * Math.PI * 2 + (rand() - 0.5) * 0.14;
      const stoneRad = (0.078 + rand() * 0.024) * S;
      const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(stoneRad, {
        wSeg: 8,
        hSeg: 6,
        amp: 0.14,
        freq: 2.3,
        scaleX: 1.15 + rand() * 0.25,
        scaleY: 0.68 + rand() * 0.16,
        scaleZ: 0.95 + rand() * 0.22,
        seed: 20 + st * 3
      })));
      const stone = makeMesh(`campfire_stone_${st + 1}`, stoneGeo, matStone);
      stone.position.set(
        Math.cos(sAng) * L.rStoneRing,
        stoneRad * 0.54,
        Math.sin(sAng) * L.rStoneRing
      );
      stone.rotation.set((rand() - 0.5) * 0.12, sAng + rand() * 0.5, (rand() - 0.5) * 0.12);
      firePitGroup.add(stone);
      stoneGeo.dispose();
    }

    // 5 criss-crossed firewood logs forming a campfire star over the ash bed
    for (let lg = 0; lg < 5; lg++) {
      const lAng = (lg / 5) * Math.PI * 2 + 0.25;
      const cosL = Math.cos(lAng);
      const sinL = Math.sin(lAng);
      const logGeo = makeTaperedTube([
        [cosL * L.rPit * 0.72, 0.055 * S, sinL * L.rPit * 0.72],
        [cosL * L.rPit * 0.30, 0.105 * S + (lg % 2) * 0.022 * S, sinL * L.rPit * 0.30],
        [-cosL * 0.04 * S, 0.155 * S + (lg % 2) * 0.018 * S, -sinL * 0.04 * S]
      ], [L.rLog * 0.95, L.rLog * 0.85, L.rLog * 0.68], 8, 7);
      const logMesh = makeMesh(`campfire_log_${lg + 1}`, logGeo, matWood);
      firePitGroup.add(logMesh);
      logGeo.dispose();
    }

    // Glowing ember chunks nestled at core
    for (let em = 0; em < 5; em++) {
      const eAng = (em / 5) * Math.PI * 2 + 0.6;
      const eDist = (0.04 + (em % 2) * 0.055) * S;
      const eRad = (0.036 + (em % 3) * 0.010) * S;
      const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(eRad, {
        wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.5, scaleX: 1.1, scaleY: 0.65, scaleZ: 1.0, seed: 50 + em
      })));
      const ember = makeMesh(`campfire_ember_${em + 1}`, emberGeo, matEmber, false);
      ember.position.set(Math.cos(eAng) * eDist, 0.075 * S, Math.sin(eAng) * eDist);
      firePitGroup.add(ember);
      emberGeo.dispose();
    }

    // 3 sculpted stylized flame tongues (localized <= 10% accent budget)
    const flameSpec = [
      { x: 0, z: 0, h: 0.24 * S, r: 0.068 * S },
      { x: 0.052 * S, z: 0.035 * S, h: 0.17 * S, r: 0.046 * S },
      { x: -0.048 * S, z: -0.030 * S, h: 0.15 * S, r: 0.042 * S }
    ];
    for (let fl = 0; fl < flameSpec.length; fl++) {
      const f = flameSpec[fl];
      const flameGeo = makeLatheProfile([
        [0, 0],
        [f.r * 0.72, f.h * 0.12],
        [f.r, f.h * 0.34],
        [f.r * 0.62, f.h * 0.68],
        [f.r * 0.20, f.h * 0.90],
        [0, f.h]
      ], 10);
      const flame = markNamedPart(makeMesh(`campfire_flame_${fl + 1}`, flameGeo, matFlame, false));
      flame.position.set(f.x, 0.088 * S, f.z);
      flame.rotation.set((fl - 1) * 0.08, fl * 1.1, (1 - fl) * 0.06);
      firePitGroup.add(flame);
      flameGeo.dispose();
    }

    // Stacked spare firewood bundle outside rear-left of stone ring (sum-of-radii spaced for zero clipping)
    const bundleGroup = makeGroup('spare_firewood_bundle');
    const bundleDist = L.rStoneRing + 0.14 * S + 0.16 * S;
    bundleGroup.position.set(-bundleDist * 0.78, 0, -bundleDist * 0.56);
    bundleGroup.rotation.y = 0.52;
    firePitGroup.add(bundleGroup);

    const bLogLen = 0.34 * S;
    const bLogRad = 0.036 * S;
    const bundleOffsets = [
      [-bLogRad * 1.04, bLogRad],
      [bLogRad * 1.04, bLogRad],
      [0, bLogRad + bLogRad * Math.sqrt(3)]
    ];
    for (let bl = 0; bl < bundleOffsets.length; bl++) {
      const [ox, oy] = bundleOffsets[bl];
      const bGeo = makeTaperedTube([
        [ox, oy, -bLogLen * 0.5],
        [ox, oy, bLogLen * 0.5]
      ], [bLogRad, bLogRad * 0.94], 6, 7);
      const bLog = makeMesh(`spare_log_${bl + 1}`, bGeo, matWood);
      bundleGroup.add(bLog);
      bGeo.dispose();
    }
    const strapPts = [];
    for (let sp = 0; sp < 12; sp++) {
      const sa = (sp / 12) * Math.PI * 2;
      strapPts.push([
        Math.cos(sa) * (bLogRad * 2.15),
        bLogRad * 1.48 + Math.sin(sa) * (bLogRad * 1.52),
        0
      ]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.012 * S, 14, 6, { closed: true, profile: 'strap' });
    const strap = makeMesh('spare_firewood_strap', strapGeo, matLeather);
    bundleGroup.add(strap);
    strapGeo.dispose();
  }

  // ---- Standard Semantic Sockets & Analytical Colliders ----
  addSocket('pot_mount', potSwingPivot, [0, L.vesselHookY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('fire_core', animGroup, [0, 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('side_utensil', tripodGroup, [ladleTopX, ladleTopY, ladleTopZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(tripodGroup, {
    name: 'col_tripod_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (firePitGroup) {
    addAutoCollider(firePitGroup, {
      name: 'col_campfire_pit',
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