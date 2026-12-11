// Asset: wishing_well_bucket | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (zeroed bail lever_pivot)
// Blueprint: Hollow coopered oak bucket, forged iron hoops/lugs, swinging bail grip, wishing water & coins

export const meta = {
  id: 'wishing_well_bucket',
  name: 'Wishing Well Bucket',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactable_prop', 'hinged_handle', 'water_container', 'customizable_colorway'],
  sceneTags: ['wishing_well', 'bucket', 'village', 'fantasy', 'cozy', 'water', 'coins', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow bucket cavity for wishing coins, water pickups, or small relics',
    top_stack: 'Apex of the swinging bail handle for attaching well ropes, pulley hooks, or chains',
    slot_1: 'Outer rim iron hook on the side for hanging a ladle, charm, or small lantern'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'mossy_cedar', 'royal_wishing']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bucketHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.56,
      step: 0.02
    },
    hasWishingFill: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bailAngle: {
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
      label: 'Weathered Oak Wishing Bucket',
      values: {
        colorway: 'weathered_oak',
        accentColor: '',
        bucketHeight: 0.46,
        hasWishingFill: true,
        bailAngle: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Empty Cedar Bucket',
      values: {
        colorway: 'mossy_cedar',
        accentColor: '',
        bucketHeight: 0.36,
        hasWishingFill: false,
        bailAngle: 0.8,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Royal Wishing Bucket',
      values: {
        colorway: 'royal_wishing',
        accentColor: '',
        bucketHeight: 0.56,
        hasWishingFill: true,
        bailAngle: 0.2,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Moonlit Enchanted Bucket',
      values: {
        colorway: 'royal_wishing',
        accentColor: '#00E5FF',
        bucketHeight: 0.48,
        hasWishingFill: true,
        bailAngle: 0.0,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Dry Resting Village Bucket',
      values: {
        colorway: 'weathered_oak',
        accentColor: '#FF9E2C',
        bucketHeight: 0.42,
        hasWishingFill: false,
        bailAngle: 0.5,
        nightMode: false,
        scale: 1.1
      }
    }
  },
  relatedAssets: [
    'stone_wishing_well_curb',
    'wooden_water_ladle',
    'coiled_hemp_well_rope',
    'brass_village_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'mossy_cedar', 'royal_wishing'], 'weathered_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bucketHeight = clamp(options.bucketHeight, 0.36, 0.56, 0.46);
  const hasWishingFill = options.hasWishingFill !== undefined ? Boolean(options.hasWishingFill) : true;
  const bailAngle = clamp(options.bailAngle, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bucketHeight, hasWishingFill, bailAngle, nightMode, scale: scaleVal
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
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      rope: '#C9AD7F',
      water: '#3A9DC4',
      coin: '#F2B83B',
      glow: '#FF9E2C'
    },
    mossy_cedar: {
      wood: '#7E5A3A',
      woodDark: '#4D5C3B',
      iron: '#363E46',
      brass: '#B89552',
      rope: '#B8A27A',
      water: '#2F8F8B',
      coin: '#E5B245',
      glow: '#56E39F'
    },
    royal_wishing: {
      wood: '#7D4E32',
      woodDark: '#573320',
      iron: '#333C4D',
      brass: '#E6B84C',
      rope: '#D9C398',
      water: '#2F7FD6',
      coin: '#FFCA3A',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = bucketHeight * S;
  const rBot = 0.195 * S;
  const rTop = 0.255 * S;
  const rMid = (rBot + rTop) * 0.5 + 0.008 * S;
  const wallT = 0.026 * S;
  const floorY = 0.038 * S;
  const earRise = 0.056 * S;
  const lugY = H + earRise * 0.52;
  const lugX = rTop + 0.026 * S;
  const bailH = 0.30 * S;
  const waterY = H * 0.76;
  const L = strictLayout({
    S, H, rBot, rTop, rMid, wallT, floorY, earRise, lugY, lugX, bailH, waterY,
    hasWishingFill, bailAngle
  });

  const evalOuterR = (y) => {
    const t = Math.max(0, Math.min(1, y / L.H));
    const swell = Math.sin(t * Math.PI) * 0.008 * L.S;
    return L.rBot + (L.rTop - L.rBot) * t + swell;
  };

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_bucket_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWoodDark = makeMat('mat_bucket_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_bucket_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_bucket_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_bucket_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matCoin = makeMat('mat_wishing_coin', 'metal_hardware', {
    color: pal.coin,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matWater = makeMat('mat_wishing_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.42 : 0.06,
    dayEmissive: pal.water,
    dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });
  const matGem = makeMat('mat_wishing_gem', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bucket_wood) matByName.mat_bucket_wood.color.set(p.wood);
    if (matByName.mat_bucket_wood_dark) matByName.mat_bucket_wood_dark.color.set(p.woodDark);
    if (matByName.mat_bucket_iron) matByName.mat_bucket_iron.color.set(p.iron);
    if (matByName.mat_bucket_brass) matByName.mat_bucket_brass.color.set(p.brass);
    if (matByName.mat_bucket_rope) matByName.mat_bucket_rope.color.set(p.rope);
    if (matByName.mat_wishing_coin) matByName.mat_wishing_coin.color.set(p.coin);
    if (matByName.mat_wishing_water) {
      matByName.mat_wishing_water.color.set(p.water);
      setDayEmissive(matByName.mat_wishing_water, p.water, 0.06);
      setNightEmissive(matByName.mat_wishing_water, gHex, 0.42);
    }
    if (matByName.mat_wishing_gem) {
      matByName.mat_wishing_gem.color.set(gHex);
      setDayEmissive(matByName.mat_wishing_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_wishing_gem, gHex, 1.35);
    }
  });

  const coreProfile = [
    [0, 0.010 * L.S],
    [L.rBot * 0.84, 0.010 * L.S],
    [L.rBot * 0.90, 0.0],
    [L.rBot - 0.004 * L.S, 0.0],
    [L.rBot, 0.016 * L.S],
    [L.rMid - 0.003 * L.S, L.H * 0.50],
    [L.rTop - 0.003 * L.S, L.H - 0.012 * L.S],
    [L.rTop - 0.008 * L.S, L.H],
    [L.rTop - L.wallT + 0.006 * L.S, L.H],
    [L.rTop - L.wallT, L.H - 0.014 * L.S],
    [L.rMid - L.wallT, L.H * 0.50],
    [L.rBot - L.wallT, L.floorY + 0.008 * L.S],
    [L.rBot - L.wallT - 0.008 * L.S, L.floorY],
    [0, L.floorY]
  ];
  const coreGeo = makeLatheProfile(coreProfile, lodSeg(28, 18), null, 38);
  const bucketCore = markNamedPart(makeMesh('bucket_body', coreGeo, matWood));
  bucketCore.userData._isConcave = true;
  bucketCore.userData.aoOccluder = false;
  animGroup.add(bucketCore);
  coreGeo.dispose();

  const staveCount = 12;
  const staveTilt = Math.atan2(L.rTop - L.rBot, L.H);
  const staveW = (2 * Math.PI * L.rMid / staveCount) * 0.90;
  const staveThick = 0.018 * L.S;
  const staveGeo = makeRoundedBox(staveW, L.H - 0.008 * L.S, staveThick, 0.005 * L.S, 1, smoothVal, 1.18);

  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2;
    const isEarSide = i === 0 || i === 6;
    if (isEarSide) continue;
    const jitterH = (rand() - 0.5) * 0.008 * L.S;
    const jitterRoll = (rand() - 0.5) * 0.03;
    const rCenter = L.rMid + 0.003 * L.S;
    const stMat = i % 3 === 0 ? matWoodDark : matWood;
    const st = makeMesh(`bucket_stave_${i + 1}`, staveGeo, stMat);
    st.position.set(Math.cos(ang) * rCenter, L.H * 0.5 + jitterH * 0.5, Math.sin(ang) * rCenter);
    st.rotation.set(0, -ang + Math.PI * 0.5, jitterRoll);
    st.rotateX(-staveTilt);
    animGroup.add(st);
  }
  staveGeo.dispose();

  const earH = L.H + L.earRise;
  const earW = staveW * 1.18;
  const earShape = [
    [-earW * 0.44, 0],
    [earW * 0.44, 0],
    [earW * 0.52, L.H * 0.94],
    [earW * 0.36, earH - 0.012 * L.S],
    [0, earH],
    [-earW * 0.36, earH - 0.012 * L.S],
    [-earW * 0.52, L.H * 0.94]
  ];
  const earGeo = makeBeveledExtrude(earShape, 0.022 * L.S, 0.005 * L.S, {
    axis: 'z',
    cornerRadius: 0.007 * L.S,
    bevelSegments: 2
  });
  for (const sx of [-1, 1]) {
    const earTag = sx > 0 ? 'l' : 'r';
    const ear = markNamedPart(makeMesh(`bucket_ear_stave_${earTag}`, earGeo, matWoodDark));
    ear.position.set(sx * (L.rBot + 0.002 * L.S), 0.004 * L.S, 0);
    ear.rotation.set(0, sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, 0);
    ear.rotateX(-staveTilt);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const hoopHeights = [L.H * 0.17, L.H * 0.52, L.H * 0.85];
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * L.S, 0.044 * L.S, 0.016 * L.S, 0.004 * L.S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * L.S, 7, 5);

  for (const [hIdx, hy] of hoopHeights.entries()) {
    const rHoop = evalOuterR(hy) + 0.013 * L.S;
    const ringPts = [];
    const ringSegs = lodSeg(26, 16);
    for (let k = 0; k < ringSegs; k++) {
      const a = (k / ringSegs) * Math.PI * 2;
      ringPts.push([Math.cos(a) * rHoop, hy, Math.sin(a) * rHoop]);
    }
    const hoopGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.009 * L.S, ringSegs, 8, {
      closed: true,
      profile: 'strap',
      aspect: 2.1,
      normalHint: [0, 1, 0]
    }));
    const hoopMesh = markNamedPart(makeMesh(`bucket_iron_hoop_${hIdx + 1}`, hoopGeo, matIron));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const clasp = makeMesh(`bucket_hoop_clasp_${hIdx + 1}`, claspGeo, matIron);
    clasp.position.set(0, hy, -(rHoop + 0.003 * L.S));
    animGroup.add(clasp);

    for (let rIdx = 0; rIdx < 4; rIdx++) {
      const rAng = (rIdx * Math.PI * 0.5) + Math.PI * 0.25;
      const riv = makeMesh(`bucket_rivet_${hIdx + 1}_${rIdx + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.cos(rAng) * (rHoop + 0.006 * L.S), hy, Math.sin(rAng) * (rHoop + 0.006 * L.S));
      animGroup.add(riv);
    }
  }
  claspGeo.dispose();

  const lugPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * L.S, 0.095 * L.S, 0.044 * L.S, 0.004 * L.S, 1, 2.8));
  const lugEyeGeo = new THREE.TorusGeometry(0.022 * L.S, 0.0075 * L.S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plateX = sx * (L.rTop + 0.014 * L.S);
    const plate = markNamedPart(makeMesh(`bucket_lug_plate_${tag}`, lugPlateGeo, matIron));
    plate.position.set(plateX, L.lugY - 0.024 * L.S, 0);
    animGroup.add(plate);

    const eye = markNamedPart(makeMesh(`bucket_lug_eye_${tag}`, lugEyeGeo, matBrass));
    eye.position.set(sx * L.lugX, L.lugY, 0);
    eye.rotation.set(0, Math.PI * 0.5, 0);
    animGroup.add(eye);

    const bolt = makeMesh(`bucket_lug_bolt_${tag}`, rivetGeo, matBrass);
    bolt.position.set(sx * (L.rTop + 0.022 * L.S), L.lugY - 0.046 * L.S, 0);
    animGroup.add(bolt);
  }

  const crestY = L.H * 0.685;
  const crestZ = evalOuterR(crestY) + 0.015 * L.S;
  const crestPts = [
    [-0.048 * L.S, 0.042 * L.S],
    [0.048 * L.S, 0.042 * L.S],
    [0.042 * L.S, -0.024 * L.S],
    [0, -0.056 * L.S],
    [-0.042 * L.S, -0.024 * L.S]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.016 * L.S, 0.004 * L.S, {
    axis: 'z',
    cornerRadius: 0.006 * L.S,
    bevelSegments: 2
  }));
  const crestMesh = markNamedPart(makeMesh('wishing_crest_plate', crestGeo, matBrass));
  crestMesh.position.set(0, crestY, crestZ);
  crestMesh.rotation.x = -staveTilt;
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_wishing_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#2A3342';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    for (let p = 0; p < 8; p++) {
      const a = (p * Math.PI) / 4 - Math.PI * 0.5;
      const rr = p % 2 === 0 ? rad * 0.62 : rad * 0.24;
      const px = cx + Math.cos(a) * rr;
      const py = cy + Math.sin(a) * rr;
      if (p === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 128,
    height: 128,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.30
  });
  mountSurfaceDecal('wishing_crest_emblem', crestMesh, matCrestDecal, [0.056 * L.S, 0.056 * L.S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.004 * L.S],
    surfaceOffset: 0.0045 * L.S,
    parent: animGroup
  });

  const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * L.S, 0)));
  const crestGem = markNamedPart(makeMesh('wishing_crest_gem', crestGemGeo, matGem, false));
  crestGem.position.set(0, crestY - 0.036 * L.S, crestZ + 0.014 * L.S);
  animGroup.add(crestGem);
  crestGemGeo.dispose();

  const charmAng = Math.PI * 0.22;
  const charmY = L.H * 0.85;
  const rCharm = evalOuterR(charmY) + 0.022 * L.S;
  const charmRing = makeMesh('wishing_charm_ring', new THREE.TorusGeometry(0.016 * L.S, 0.0045 * L.S, 6, 12), matBrass);
  charmRing.position.set(Math.cos(charmAng) * rCharm, charmY, Math.sin(charmAng) * rCharm);
  charmRing.rotation.y = -charmAng;
  animGroup.add(charmRing);

  const charmTagGeo = makeRoundedBox(0.034 * L.S, 0.058 * L.S, 0.010 * L.S, 0.004 * L.S, 1, 2.4);
  const charmTag = markNamedPart(makeMesh('wishing_talisman_tag', charmTagGeo, matWoodDark));
  charmTag.position.set(Math.cos(charmAng) * (rCharm + 0.008 * L.S), charmY - 0.038 * L.S, Math.sin(charmAng) * (rCharm + 0.008 * L.S));
  charmTag.rotation.set(0.08, -charmAng + Math.PI * 0.5, 0.14);
  animGroup.add(charmTag);
  charmTagGeo.dispose();

  const sideHookY = L.H * 0.85;
  const sideHookX = -(evalOuterR(sideHookY) + 0.020 * L.S);
  const sideHook = markNamedPart(makeMesh('bucket_side_hook', new THREE.TorusGeometry(0.018 * L.S, 0.0055 * L.S, 7, 14, Math.PI * 1.45), matIron));
  sideHook.position.set(sideHookX, sideHookY - 0.010 * L.S, 0.035 * L.S);
  sideHook.rotation.set(0, Math.PI * 0.5, Math.PI * 0.72);
  animGroup.add(sideHook);

  const coinGeo = new THREE.CylinderGeometry(0.022 * L.S, 0.022 * L.S, 0.006 * L.S, 10);
  if (L.hasWishingFill) {
    const rWater = evalOuterR(L.waterY) - L.wallT + 0.006 * L.S;
    const waterProfile = [
      [0, L.waterY + 0.004 * L.S],
      [rWater * 0.28, L.waterY - 0.002 * L.S],
      [rWater * 0.58, L.waterY + 0.003 * L.S],
      [rWater * 0.84, L.waterY - 0.001 * L.S],
      [rWater, L.waterY + 0.002 * L.S],
      [rWater, L.waterY - 0.018 * L.S],
      [0, L.waterY - 0.018 * L.S]
    ];
    const waterGeo = makeLatheProfile(waterProfile, lodSeg(26, 16), null, 40);
    const waterMesh = markNamedPart(makeMesh('wishing_water_surface', waterGeo, matWater, false));
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const matRippleDecal = makeCanvasDecal('mat_wishing_ripple_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(235, 250, 255, 0.85)';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.24, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = 'rgba(255, 246, 229, 0.92)';
      ctx2d.beginPath();
      ctx2d.arc(cx + w * 0.14, cy - h * 0.12, 8, 0, Math.PI * 2);
      ctx2d.fill();
    }, {
      width: 256,
      height: 256,
      clipCircle: true,
      roughness: 0.12,
      metalness: 0.10,
      dayEmissive: '#B8F2FF',
      dayEmissiveIntensity: 0.10,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 0.95,
      nightUseAccent: true
    });
    mountSurfaceDecal('wishing_water_ripples', waterMesh, matRippleDecal, [rWater * 1.65, rWater * 1.65], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * L.S,
      parent: animGroup
    });

    const coinCoords = [
      [-0.075, 0.002, 0.045, 0.16, 0.4],
      [-0.032, 0.003, 0.082, -0.12, 1.1],
      [0.054, 0.002, 0.068, 0.14, 2.0],
      [0.088, 0.003, -0.028, -0.18, 0.8],
      [-0.058, 0.002, -0.064, 0.11, 1.6],
      [0.015, 0.003, -0.085, -0.15, 2.5]
    ];
    for (const [ci, [cx, cy, cz, tilt, yaw]] of coinCoords.entries()) {
      const c = makeMesh(`wishing_coin_${ci + 1}`, coinGeo, matCoin);
      c.position.set(cx * L.S, L.waterY + cy * L.S, cz * L.S);
      c.rotation.set(tilt, yaw, tilt * 0.6);
      animGroup.add(c);
    }

    const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * L.S, 0)));
    const wishStar = markNamedPart(makeMesh('wishing_water_star', starGeo, matGem, false));
    wishStar.position.set(0.012 * L.S, L.waterY + 0.006 * L.S, 0.018 * L.S);
    wishStar.scale.set(1.1, 0.55, 1.1);
    animGroup.add(wishStar);
    starGeo.dispose();
  } else {
    const floorCoins = [
      [-0.045, 0.032, 0.2],
      [0.052, -0.024, 1.4],
      [-0.012, -0.058, 2.3]
    ];
    for (const [ci, [cx, cz, yaw]] of floorCoins.entries()) {
      const c = makeMesh(`stray_coin_${ci + 1}`, coinGeo, matCoin);
      c.position.set(cx * L.S, L.floorY + 0.003 * L.S, cz * L.S);
      c.rotation.y = yaw;
      animGroup.add(c);
    }
  }
  coinGeo.dispose();
  rivetGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.lugY, 0], {
    role: 'bail_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 82] },
    defaultOpenRatio: L.bailAngle
  }));
  const bailOffset = makeOffsetGroup(leverPivot, 'bail_swing_offset', {
    rot: [L.bailAngle * 1.25, 0, 0]
  });

  const rBail = L.lugX + 0.006 * L.S;
  const bailPts = [];
  const bailSegs = 20;
  for (let i = 0; i <= bailSegs; i++) {
    const t = i / bailSegs;
    const ang = Math.PI - t * Math.PI;
    const x = Math.cos(ang) * rBail;
    const y = Math.sin(ang) * L.bailH;
    bailPts.push([x, y, 0]);
  }
  const bailGeo = bakeConvexEdgeHighlight(makeTaperedTube(bailPts, 0.0095 * L.S, lodSeg(22, 14), 8, {
    profile: 'round',
    capEnds: true
  }));
  const bailArch = markNamedPart(makeMesh('bucket_bail_arch', bailGeo, matIron));
  bailOffset.add(bailArch);
  bailGeo.dispose();

  const gripLen = 0.145 * L.S;
  const gripProfile = [
    [0, -gripLen * 0.5],
    [0.018 * L.S, -gripLen * 0.5],
    [0.023 * L.S, -gripLen * 0.34],
    [0.027 * L.S, 0],
    [0.023 * L.S, gripLen * 0.34],
    [0.018 * L.S, gripLen * 0.5],
    [0, gripLen * 0.5]
  ];
  const gripGeo = makeLatheProfile(gripProfile, lodSeg(16, 12), null, 35);
  const bailGrip = markNamedPart(makeMesh('bucket_bail_grip', gripGeo, matWoodDark));
  bailGrip.position.set(0, L.bailH, 0);
  bailGrip.rotation.z = Math.PI * 0.5;
  bailOffset.add(bailGrip);
  gripGeo.dispose();

  const ferruleGeo = new THREE.CylinderGeometry(0.019 * L.S, 0.019 * L.S, 0.018 * L.S, 10);
  for (const sx of [-1, 1]) {
    const fer = makeMesh(`bail_grip_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
    fer.position.set(sx * (gripLen * 0.5 + 0.004 * L.S), L.bailH, 0);
    fer.rotation.z = Math.PI * 0.5;
    bailOffset.add(fer);
  }
  ferruleGeo.dispose();

  if (L.hasWishingFill) {
    const knotPts = [];
    const turns = 3;
    const knotSegs = 24;
    for (let k = 0; k <= knotSegs; k++) {
      const t = k / knotSegs;
      const a = t * Math.PI * 2 * turns;
      const kx = (t - 0.5) * 0.048 * L.S;
      const ky = L.bailH + Math.cos(a) * 0.032 * L.S;
      const kz = Math.sin(a) * 0.032 * L.S;
      knotPts.push([kx, ky, kz]);
    }
    const knotGeo = makeTaperedTube(knotPts, 0.0085 * L.S, lodSeg(24, 16), 7, {
      profile: 'round',
      capEnds: true
    });
    const ropeKnot = markNamedPart(makeMesh('well_rope_hitch', knotGeo, matRope));
    bailOffset.add(ropeKnot);
    knotGeo.dispose();

    const tailPts = [
      [0.016 * L.S, L.bailH + 0.026 * L.S, 0.006 * L.S],
      [0.048 * L.S, L.bailH + 0.042 * L.S, 0.022 * L.S],
      [0.072 * L.S, L.bailH + 0.008 * L.S, 0.034 * L.S],
      [0.068 * L.S, L.bailH - 0.055 * L.S, 0.028 * L.S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.009 * L.S, 0.0085 * L.S, 0.008 * L.S, 0.010 * L.S], 12, 7, {
      profile: 'round',
      capEnds: true
    });
    const ropeTail = markNamedPart(makeMesh('well_rope_tail', tailGeo, matRope));
    bailOffset.add(ropeTail);
    tailGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.hasWishingFill ? L.waterY + 0.012 * L.S : L.floorY + 0.012 * L.S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', bailOffset, [0, L.bailH + 0.032 * L.S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [sideHookX - 0.012 * L.S, sideHookY - 0.026 * L.S, 0.035 * L.S], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(bucketCore, {
    name: 'col_bucket_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(bailOffset, {
    name: 'col_bucket_bail',
    type: 'box',
    parentNode: bailOffset,
    layer: 'mechanism'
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