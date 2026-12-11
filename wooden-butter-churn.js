// Asset: wooden_butter_churn | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Coopered wooden stave butter churn with forged hoops, hinged split lid, plunging dasher, and optional stoneware butter crock.

export const meta = {
  id: 'wooden_butter_churn',
  name: 'Wooden Butter Churn',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'crafting_station', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['farm', 'dairy', 'butter', 'churn', 'wood', 'crafting', 'rustic', 'kitchen', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside churn barrel cavity for cream, fresh butter pats, or dairy VFX',
    top_stack: 'Top of churn lid rim for resting a small scoop, cloth, or dairy prop',
    slot_1: 'Adjacent floor space beside the churn for a butter crock, milk jug, or basket'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'aged_cedar', 'painted_cottage']
    },
    churnHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    hoopCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSideCrock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    churnStroke: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Warm Oak Farm Churn',
      values: { colorway: 'warm_oak', churnHeight: 0.72, hoopCount: 3, hasSideCrock: true, churnStroke: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cedar Churn',
      values: { colorway: 'aged_cedar', churnHeight: 0.56, hoopCount: 2, hasSideCrock: false, churnStroke: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cottage Dairy Churn',
      values: { colorway: 'painted_cottage', churnHeight: 0.92, hoopCount: 4, hasSideCrock: true, churnStroke: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Hearthlight Churning State',
      values: { colorway: 'aged_cedar', churnHeight: 0.76, hoopCount: 3, hasSideCrock: true, churnStroke: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Hooped Creamery Churn',
      values: { colorway: 'painted_cottage', churnHeight: 0.84, hoopCount: 4, hasSideCrock: false, churnStroke: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_milk_pail',
    'stoneware_butter_crock',
    'farmhouse_milking_stool',
    'rustic_cheese_press'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'aged_cedar', 'painted_cottage'], 'warm_oak');
  const churnHeight = clamp(options.churnHeight, 0.56, 0.92, 0.72);
  const hoopCount = clampInt(options.hoopCount, 2, 4, 3);
  const hasSideCrock = options.hasSideCrock !== undefined ? Boolean(options.hasSideCrock) : true;
  const churnStroke = clamp(options.churnStroke, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, churnHeight, hoopCount, hasSideCrock, churnStroke, nightMode, scale: scaleVal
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
    warm_oak: {
      wood: '#9C6B3F', woodAlt: '#7D512C', paint: '#C93B4B', iron: '#3A414A',
      brass: '#D4A24C', crock: '#D8C7AE', crockGlaze: '#4F778E', cloth: '#EFE5D1',
      butter: '#F6D05C', cream: '#FFF6E5', glow: '#FF9E2C'
    },
    aged_cedar: {
      wood: '#7A4B2E', woodAlt: '#5E3822', paint: '#3B8C5A', iron: '#2F353E',
      brass: '#C9963E', crock: '#C4A88B', crockGlaze: '#6C4A33', cloth: '#E6D6BE',
      butter: '#F2C54C', cream: '#FBF0D9', glow: '#FFB347'
    },
    painted_cottage: {
      wood: '#B07D4F', woodAlt: '#92633B', paint: '#2F6FD6', iron: '#434C57',
      brass: '#DFB15A', crock: '#E8DFCF', crockGlaze: '#3A6EA5', cloth: '#F4ECE1',
      butter: '#FAD96B', cream: '#FFF9EC', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;

  const S = scaleVal;
  const barrelH = churnHeight * S;
  const rBot = 0.205 * S;
  const rBelly = 0.218 * S;
  const rTop = 0.145 * S;
  const wallThick = 0.024 * S;
  const hoopThick = 0.014 * S;
  const lidY = barrelH;
  const lidThick = 0.036 * S;
  const collarH = 0.072 * S;
  const rShaft = 0.021 * S;
  const dasherStrokeMax = 0.22 * S;
  const dasherBaseY = lidY + lidThick + collarH * 0.45;
  const dasherAboveLen = 0.40 * S;
  const dasherBelowLen = barrelH * 0.78;
  const rCrock = 0.102 * S;
  const crockH = 0.142 * S;
  const crockX = -(rBelly + hoopThick + rCrock + 0.038 * S);
  const crockZ = 0.095 * S;

  const L = strictLayout({
    S, barrelH, rBot, rBelly, rTop, wallThick, hoopThick, lidY, lidThick, collarH,
    rShaft, dasherStrokeMax, dasherBaseY, dasherAboveLen, dasherBelowLen,
    rCrock, crockH, crockX, crockZ, hoopCount, hasSideCrock
  });

  const evalOuterRadiusAtY = (y) => {
    const t = Math.max(0, Math.min(1, y / L.barrelH));
    if (t < 0.22) {
      const u = t / 0.22;
      return L.rBot + (L.rBelly - L.rBot) * Math.sin(u * Math.PI * 0.5);
    }
    const u = (t - 0.22) / 0.78;
    const ease = u * u * (3 - 2 * u);
    return L.rBelly + (L.rTop - L.rBelly) * (0.65 * u + 0.35 * ease);
  };

  const matWood = makeMat('mat_churn_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodAlt = makeMat('mat_churn_wood_alt', 'wood_natural', {
    color: pal.woodAlt, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matPaint = makeMat('mat_churn_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.56, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_churn_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_churn_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCrock = makeMat('mat_churn_crock', 'stone_mineral', {
    color: pal.crock, roughness: 0.44, metalness: 0.03
  });
  const matCrockGlaze = makeMat('mat_churn_crock_glaze', 'primary_surface', {
    color: pal.crockGlaze, roughness: 0.28, metalness: 0.06
  });
  const matCloth = makeMat('mat_churn_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matButter = makeMat('mat_churn_butter', 'organic_skin', {
    color: pal.butter, roughness: 0.36, metalness: 0.02
  });
  const matCream = makeMat('mat_churn_cream', 'organic_skin', {
    color: pal.cream, roughness: 0.30, metalness: 0.02
  });
  const matGlow = makeMat('mat_churn_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.12,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    if (matByName.mat_churn_wood) matByName.mat_churn_wood.color.set(p.wood);
    if (matByName.mat_churn_wood_alt) matByName.mat_churn_wood_alt.color.set(p.woodAlt);
    if (matByName.mat_churn_paint) matByName.mat_churn_paint.color.set(p.paint);
    if (matByName.mat_churn_iron) matByName.mat_churn_iron.color.set(p.iron);
    if (matByName.mat_churn_brass) matByName.mat_churn_brass.color.set(p.brass);
    if (matByName.mat_churn_crock) matByName.mat_churn_crock.color.set(p.crock);
    if (matByName.mat_churn_crock_glaze) matByName.mat_churn_crock_glaze.color.set(p.crockGlaze);
    if (matByName.mat_churn_cloth) matByName.mat_churn_cloth.color.set(p.cloth);
    if (matByName.mat_churn_butter) matByName.mat_churn_butter.color.set(p.butter);
    if (matByName.mat_churn_cream) matByName.mat_churn_cream.color.set(p.cream);
    if (matByName.mat_churn_glow) {
      matByName.mat_churn_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_churn_glow, p.glow, 0.16);
      setNightEmissive(matByName.mat_churn_glow, p.glow, 1.35);
    }
  });

  const latheSeg = lodSeg(24, 14);
  const barrelProfile = [
    [0, 0],
    [L.rBot * 0.96, 0],
    [L.rBot + 0.008 * S, 0.014 * S],
    [L.rBot + 0.004 * S, 0.032 * S],
    [L.rBelly, L.barrelH * 0.22],
    [evalOuterRadiusAtY(L.barrelH * 0.45), L.barrelH * 0.45],
    [evalOuterRadiusAtY(L.barrelH * 0.72), L.barrelH * 0.72],
    [L.rTop + 0.006 * S, L.barrelH * 0.96],
    [L.rTop, L.barrelH],
    [L.rTop - L.wallThick * 0.5, L.barrelH + 0.005 * S],
    [L.rTop - L.wallThick, L.barrelH - 0.004 * S],
    [L.rBelly - L.wallThick * 1.15, L.barrelH * 0.30],
    [0, L.barrelH * 0.28]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, latheSeg);
  const barrelMesh = markNamedPart(makeMesh('churn_barrel_shell', barrelGeo, matWood));
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  const staveCount = 12;
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2;
    const tiltJitter = (rand() - 0.5) * 0.032;
    const pts = [];
    const radii = [];
    for (let s = 0; s <= 5; s++) {
      const frac = s / 5;
      const y = 0.018 * S + frac * (L.barrelH - 0.032 * S);
      const rOut = evalOuterRadiusAtY(y) + 0.002 * S;
      pts.push([Math.sin(ang) * rOut, y, Math.cos(ang) * rOut]);
      radii.push(0.014 * S * (1 - 0.16 * frac));
    }
    const staveGeo = makeTaperedTube(pts, radii, 8, 6, {
      profile: 'd_trim',
      aspect: 0.48,
      normalHint: [Math.sin(ang), 0, Math.cos(ang)],
      capEnds: true
    });
    const stave = makeMesh(`churn_stave_${i}`, staveGeo, i % 2 === 0 ? matWood : matWoodAlt);
    stave.rotation.y = tiltJitter;
    animGroup.add(stave);
    staveGeo.dispose();
  }

  const creamY = L.barrelH * 0.72;
  const rCream = evalOuterRadiusAtY(creamY) - L.wallThick * 1.02;
  const creamGeo = makeLatheProfile([
    [0, 0],
    [rCream * 0.65, 0.008 * S],
    [rCream * 0.96, 0.014 * S],
    [rCream, 0.004 * S],
    [rCream, -0.022 * S],
    [0, -0.022 * S]
  ], lodSeg(18, 12));
  const creamMesh = makeMesh('churn_cream_pool', creamGeo, matCream);
  creamMesh.position.set(0, creamY, 0);
  animGroup.add(creamMesh);
  creamGeo.dispose();

  const butterClumpGeo = makeSmoothBlob(0.032 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.25, scaleY: 0.65, scaleZ: 0.95, seed: 11
  });
  for (const [bi, bx, bz] of [[1, 0.048, 0.032], [2, -0.052, 0.020], [3, 0.010, -0.054]]) {
    const clump = makeMesh(`churn_butter_clump_${bi}`, butterClumpGeo, matButter);
    clump.position.set(bx * S, creamY + 0.012 * S, bz * S);
    clump.rotation.y = bi * 1.1;
    animGroup.add(clump);
  }
  butterClumpGeo.dispose();

  const hoopFracTable = {
    2: [0.16, 0.80],
    3: [0.14, 0.48, 0.82],
    4: [0.12, 0.36, 0.62, 0.85]
  };
  const hoopFracs = hoopFracTable[L.hoopCount] || hoopFracTable[3];
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.044 * S, 0.020 * S, 0.005 * S, 1, 2.5));

  for (let hi = 0; hi < hoopFracs.length; hi++) {
    const frac = hoopFracs[hi];
    const yHoop = frac * L.barrelH;
    const bandH = (hi === 0 ? 0.042 : 0.034) * S;
    const rBotBand = evalOuterRadiusAtY(yHoop - bandH * 0.5) + 0.005 * S;
    const rTopBand = evalOuterRadiusAtY(yHoop + bandH * 0.5) + 0.005 * S;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rBotBand - 0.005 * S, -bandH * 0.5],
      [rBotBand + L.hoopThick, -bandH * 0.44],
      [rTopBand + L.hoopThick, bandH * 0.44],
      [rTopBand - 0.005 * S, bandH * 0.5],
      [rTopBand - 0.008 * S, bandH * 0.42],
      [rBotBand - 0.008 * S, -bandH * 0.42]
    ], latheSeg));
    const hoop = markNamedPart(makeMesh(`churn_hoop_${hi}`, hoopGeo, hi === hoopFracs.length - 1 ? matBrass : matIron));
    hoop.position.set(0, yHoop, 0);
    animGroup.add(hoop);
    hoopGeo.dispose();

    const rMidBand = (rBotBand + rTopBand) * 0.5 + L.hoopThick;
    for (let ri = 0; ri < 6; ri++) {
      const rAng = (ri / 6) * Math.PI * 2 + 0.3;
      const rivet = makeMesh(`churn_rivet_${hi}_${ri}`, rivetGeo, matBrass);
      rivet.position.set(Math.sin(rAng) * (rMidBand + 0.002 * S), yHoop, Math.cos(rAng) * (rMidBand + 0.002 * S));
      animGroup.add(rivet);
    }

    const backClasp = makeMesh(`churn_hoop_clasp_${hi}`, claspGeo, matIron);
    backClasp.position.set(0, yHoop, -(rMidBand + 0.002 * S));
    animGroup.add(backClasp);
  }
  rivetGeo.dispose();
  claspGeo.dispose();

  const lugY = L.barrelH * 0.64;
  const rLugHost = evalOuterRadiusAtY(lugY);
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.055 * S], [0.036 * S, 0.055 * S], [0.046 * S, -0.048 * S], [-0.046 * S, -0.048 * S]],
    0.038 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const ringGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`churn_lug_${tag}`, lugGeo, matWoodAlt));
    lug.position.set(sx * (rLugHost + 0.010 * S), lugY, 0);
    animGroup.add(lug);

    const ring = makeMesh(`churn_handle_${tag}`, ringGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.x = sx * 0.22;
    ring.position.set(sx * (rLugHost + 0.032 * S), lugY - 0.022 * S, 0);
    animGroup.add(ring);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  const medalY = L.barrelH * 0.50;
  const rMedalHost = evalOuterRadiusAtY(medalY);
  const medalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [0.068 * S, -0.012 * S],
    [0.072 * S, 0.004 * S],
    [0.064 * S, 0.014 * S],
    [0, 0.014 * S]
  ], lodSeg(18, 12)));
  const medalMesh = markNamedPart(makeMesh('churn_front_medallion', medalGeo, matBrass));
  medalMesh.rotation.x = Math.PI * 0.5 - 0.10;
  medalMesh.position.set(0, medalY, rMedalHost + 0.012 * S);
  animGroup.add(medalMesh);
  medalGeo.dispose();

  const matDairyCrest = makeCanvasDecal('mat_churn_dairy_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A3119';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DAIRY', w * 0.5, h * 0.42, w * 0.68);
    ctx2d.fillStyle = '#F6D05C';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('EST. 1884', w * 0.5, h * 0.67, w * 0.64);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('churn_front_decal', medalMesh, matDairyCrest, [0.112 * S, 0.112 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const gemMesh = markNamedPart(makeMesh('churn_amber_gem', gemGeo, matGlow, false));
  gemMesh.position.set(0, medalY + 0.068 * S, rMedalHost + 0.018 * S);
  animGroup.add(gemMesh);
  gemGeo.dispose();

  const backPegY = L.barrelH * 0.68;
  const rBackHost = evalOuterRadiusAtY(backPegY);
  const pegGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.052 * S, 0.006 * S, 1, 2.4);
  const backPeg = makeMesh('churn_back_peg', pegGeo, matWoodAlt);
  backPeg.position.set(0.048 * S, backPegY, -(rBackHost + 0.014 * S));
  backPeg.rotation.y = -0.25;
  animGroup.add(backPeg);
  pegGeo.dispose();

  const scoopGroup = makeGroup('churn_back_scoop');
  scoopGroup.position.set(0.054 * S, backPegY - 0.004 * S, -(rBackHost + 0.036 * S));
  scoopGroup.rotation.set(0.14, -0.25, 0.08);
  animGroup.add(scoopGroup);

  const scoopHandleGeo = makeTaperedTube([[0, 0.01 * S, 0], [0, -0.14 * S, -0.006 * S]], [0.008 * S, 0.011 * S], 6, 8, { capEnds: true });
  scoopGroup.add(makeMesh('churn_scoop_handle', scoopHandleGeo, matWood));
  scoopHandleGeo.dispose();

  const scoopBowlGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.0, scaleX: 1.0, scaleY: 1.35, scaleZ: 0.55, seed: 5 });
  const scoopBowl = makeMesh('churn_scoop_bowl', scoopBowlGeo, matWoodAlt);
  scoopBowl.position.set(0, -0.165 * S, -0.010 * S);
  scoopGroup.add(scoopBowl);
  scoopBowlGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidY, -L.rTop], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: 0
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [0, 0, 0] });

  const rBore = L.rShaft + 0.012 * S;
  const lidGeo = makeLatheProfile([
    [rBore, -0.012 * S],
    [L.rTop - L.wallThick * 0.85, -0.012 * S],
    [L.rTop - L.wallThick * 0.85, 0],
    [L.rTop + 0.014 * S, 0],
    [L.rTop + 0.018 * S, L.lidThick * 0.55],
    [L.rTop + 0.008 * S, L.lidThick],
    [rBore + 0.028 * S, L.lidThick + 0.004 * S],
    [rBore + 0.022 * S, L.lidThick + L.collarH],
    [rBore + 0.004 * S, L.lidThick + L.collarH + 0.006 * S],
    [rBore, L.lidThick + L.collarH - 0.004 * S],
    [rBore, -0.012 * S]
  ], latheSeg);
  const lidMesh = markNamedPart(makeMesh('churn_lid_cap', lidGeo, matWood));
  lidMesh.position.set(0, 0, L.rTop);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const collarBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rBore + 0.022 * S, 0],
    [rBore + 0.032 * S, 0.004 * S],
    [rBore + 0.030 * S, 0.024 * S],
    [rBore + 0.020 * S, 0.028 * S]
  ], lodSeg(16, 10)));
  const collarBand = makeMesh('churn_collar_band', collarBandGeo, matBrass);
  collarBand.position.set(0, L.lidThick + L.collarH * 0.38, L.rTop);
  lidOffset.add(collarBand);
  collarBandGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.012 * S, 0.075 * S, 0.003 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`churn_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeStrapGeo, matIron);
    strap.position.set(sx * 0.056 * S, L.lidThick + 0.004 * S, 0.036 * S);
    lidOffset.add(strap);
  }
  hingeStrapGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.052 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  const latch = markNamedPart(makeMesh('churn_lid_latch', latchGeo, matBrass));
  latch.position.set(0, L.lidThick * 0.25, L.rTop * 2 + 0.018 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  const dasherPivot = markNamedPart(mountPivotAtLocal('dasher_pivot', animGroup, [0, L.dasherBaseY, 0], {
    role: 'dasher_plunger',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.dasherStrokeMax] },
    defaultOpenRatio: churnStroke
  }));
  const dasherOffset = makeOffsetGroup(dasherPivot, 'dasher_stroke_offset', {
    pos: [0, churnStroke * L.dasherStrokeMax, 0]
  });

  const shaftProfile = [
    [0, -L.dasherBelowLen],
    [L.rShaft * 0.92, -L.dasherBelowLen],
    [L.rShaft, 0],
    [L.rShaft * 1.04, L.dasherAboveLen * 0.62],
    [L.rShaft * 1.38, L.dasherAboveLen * 0.70],
    [L.rShaft * 1.48, L.dasherAboveLen * 0.84],
    [L.rShaft * 1.15, L.dasherAboveLen * 0.92],
    [L.rShaft * 1.65, L.dasherAboveLen * 0.98],
    [L.rShaft * 1.35, L.dasherAboveLen + 0.022 * S],
    [0, L.dasherAboveLen + 0.028 * S]
  ];
  const shaftGeo = makeLatheProfile(shaftProfile, lodSeg(16, 10));
  const shaftMesh = markNamedPart(makeMesh('churn_dasher_shaft', shaftGeo, matWoodAlt));
  dasherOffset.add(shaftMesh);
  shaftGeo.dispose();

  const gripBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rShaft * 1.34, L.dasherAboveLen * 0.71],
    [L.rShaft * 1.56, L.dasherAboveLen * 0.73],
    [L.rShaft * 1.56, L.dasherAboveLen * 0.85],
    [L.rShaft * 1.34, L.dasherAboveLen * 0.87]
  ], lodSeg(16, 10)));
  const gripBand = markNamedPart(makeMesh('churn_dasher_grip', gripBandGeo, matPaint));
  dasherOffset.add(gripBand);
  gripBandGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rShaft * 1.02, L.dasherAboveLen * 0.66],
    [L.rShaft * 1.42, L.dasherAboveLen * 0.67],
    [L.rShaft * 1.42, L.dasherAboveLen * 0.71],
    [L.rShaft * 1.02, L.dasherAboveLen * 0.71]
  ], lodSeg(14, 10)));
  dasherOffset.add(makeMesh('churn_dasher_ferrule', ferruleGeo, matBrass));
  ferruleGeo.dispose();

  const vaneGeo = makeRoundedBox(L.rTop * 1.28, 0.022 * S, 0.044 * S, 0.006 * S, 1, 2.4);
  for (let vi = 0; vi < 2; vi++) {
    const vane = makeMesh(`churn_dasher_vane_${vi}`, vaneGeo, matWood);
    vane.position.set(0, -L.dasherBelowLen + 0.032 * S, 0);
    vane.rotation.y = vi * Math.PI * 0.5;
    dasherOffset.add(vane);
  }
  vaneGeo.dispose();

  if (L.hasSideCrock) {
    const crockGroup = makeGroup('side_butter_crock_group');
    crockGroup.position.set(L.crockX, 0, L.crockZ);
    animGroup.add(crockGroup);

    const crockGeo = makeLatheProfile([
      [0, 0],
      [L.rCrock * 0.86, 0],
      [L.rCrock * 1.04, L.crockH * 0.42],
      [L.rCrock * 0.94, L.crockH * 0.86],
      [L.rCrock * 1.02, L.crockH * 0.95],
      [L.rCrock * 0.96, L.crockH],
      [L.rCrock * 0.80, L.crockH],
      [L.rCrock * 0.78, L.crockH * 0.68],
      [0, L.crockH * 0.65]
    ], lodSeg(18, 12));
    const crockMesh = markNamedPart(makeMesh('side_butter_crock', crockGeo, matCrock));
    crockGroup.add(crockMesh);
    crockGeo.dispose();

    const glazeGeo = makeLatheProfile([
      [L.rCrock * 0.95, L.crockH * 0.70],
      [L.rCrock * 1.04, L.crockH * 0.74],
      [L.rCrock * 1.05, L.crockH * 0.96],
      [L.rCrock * 0.96, L.crockH + 0.003 * S],
      [L.rCrock * 0.81, L.crockH + 0.003 * S],
      [L.rCrock * 0.81, L.crockH * 0.84]
    ], lodSeg(18, 12));
    crockGroup.add(makeMesh('side_crock_glaze', glazeGeo, matCrockGlaze));
    glazeGeo.dispose();

    const butterMoundGeo = makeSmoothBlob(L.rCrock * 0.66, {
      wSeg: 12, hSeg: 8, amp: 0.12, freq: 2.8, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0, seed: 19
    });
    const butterMound = markNamedPart(makeMesh('side_crock_butter', butterMoundGeo, matButter));
    butterMound.position.set(0, L.crockH * 0.94, 0);
    crockGroup.add(butterMound);
    butterMoundGeo.dispose();

    const crockEarGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 8, 12, Math.PI);
    for (const sx of [-1, 1]) {
      const ear = makeMesh(`side_crock_ear_${sx > 0 ? 'l' : 'r'}`, crockEarGeo, matCrockGlaze);
      ear.position.set(sx * (L.rCrock * 0.98), L.crockH * 0.78, 0);
      ear.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      crockGroup.add(ear);
    }
    crockEarGeo.dispose();

    const paddleGeo = makeBeveledExtrude(
      [[-0.030 * S, 0.055 * S], [0.030 * S, 0.055 * S], [0.024 * S, -0.045 * S], [0.009 * S, -0.068 * S], [0.011 * S, -0.155 * S], [-0.011 * S, -0.155 * S], [-0.009 * S, -0.068 * S], [-0.024 * S, -0.045 * S]],
      0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    );
    const paddle = markNamedPart(makeMesh('side_butter_paddle', paddleGeo, matWood));
    paddle.position.set(0.042 * S, L.crockH + 0.038 * S, 0.048 * S);
    paddle.rotation.set(-0.52, 0.45, -0.28);
    crockGroup.add(paddle);
    paddleGeo.dispose();

    const clothGeo = makeRoundedBox(0.16 * S, 0.018 * S, 0.14 * S, 0.008 * S, 2, 2.3);
    const cloth = makeMesh('side_dairy_cloth', clothGeo, matCloth);
    cloth.position.set(-0.02 * S, 0.009 * S, 0.145 * S);
    cloth.rotation.y = 0.32;
    crockGroup.add(cloth);
    clothGeo.dispose();

    addAutoCollider(crockGroup, {
      name: 'col_butter_crock',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  addSocket('interior_socket', animGroup, [0, L.barrelH * 0.74, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.rTop * 1.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.crockX * 0.92, 0, L.crockZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(barrelMesh, {
    name: 'col_churn_barrel',
    type: 'capsule',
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