// Asset: hanging_sausage_links | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Stylized butcher's drying rack with catenary hanging sausage links, forged iron hooks,
// optional braided garlic & herb garnish, and a warm brass smokehouse lamp.

export const meta = {
  id: 'hanging_sausage_links',
  name: 'Hanging Sausage Links',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_food', 'kitchen_prop', 'customizable_colorway'],
  sceneTags: ['food', 'sausage', 'butcher', 'smokehouse', 'tavern', 'culinary', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grasp anchor for carrying or equipping the hanging sausage rack',
    top_stack: 'Recessed butcher board tray center for placing small seasoning bowls or garnishes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'smoked_chorizo',
      options: ['smoked_chorizo', 'bavarian_brat', 'herb_salami']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.42,
      max: 0.58,
      step: 0.04
    },
    linkCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasHerbGarnish: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Smoked Chorizo Rack',
      values: { colorway: 'smoked_chorizo', accentColor: '', rackWidth: 0.48, linkCount: 4, hasHerbGarnish: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bratwurst Stand',
      values: { colorway: 'bavarian_brat', accentColor: '', rackWidth: 0.42, linkCount: 3, hasHerbGarnish: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Smokehouse Swag',
      values: { colorway: 'smoked_chorizo', accentColor: '', rackWidth: 0.58, linkCount: 5, hasHerbGarnish: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Tavern Night Salami Rack',
      values: { colorway: 'herb_salami', accentColor: '#FF9E2C', rackWidth: 0.50, linkCount: 4, hasHerbGarnish: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Bare Sausage Line',
      values: { colorway: 'bavarian_brat', accentColor: '#FF5722', rackWidth: 0.54, linkCount: 5, hasHerbGarnish: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'butcher_cutting_board',
    'aged_cheese_wheel',
    'rustic_bread_loaf',
    'tavern_spice_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['smoked_chorizo', 'bavarian_brat', 'herb_salami'], 'smoked_chorizo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.42, 0.58, 0.48);
  const linkCount = clampInt(options.linkCount, 3, 5, 4);
  const hasHerbGarnish = options.hasHerbGarnish !== undefined ? Boolean(options.hasHerbGarnish) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, linkCount, hasHerbGarnish, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    smoked_chorizo: { casing: '#A83824', wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', twine: '#DFCFAF', herb: '#4E8744', lamp: '#FF9E2C' },
    bavarian_brat:  { casing: '#C98A54', wood: '#A87849', woodDark: '#754F2B', iron: '#434B56', brass: '#DCAD58', twine: '#E6D8BC', herb: '#5A944C', lamp: '#FFB347' },
    herb_salami:    { casing: '#842E2B', wood: '#7D5434', woodDark: '#54351E', iron: '#323842', brass: '#C99642', twine: '#EFE7D4', herb: '#3F783C', lamp: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.smoked_chorizo;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const boardW = rackWidth * S;
  const boardH = 0.044 * S;
  const boardD = 0.22 * S;
  const footH = 0.022 * S;
  const boardTopY = footH + boardH;
  const postSpanHalf = boardW * 0.5 - 0.052 * S;
  const postW = 0.040 * S;
  const postD = 0.040 * S;
  const postH = 0.39 * S;
  const rodY = boardTopY + postH - 0.044 * S;
  const rRod = 0.011 * S;
  const rodHalfW = postSpanHalf + 0.088 * S;
  const hookSpanHalf = postSpanHalf - 0.044 * S;
  const hookDrop = 0.054 * S;
  const rLink = 0.027 * S;
  const rPinch = 0.007 * S;
  const rTwine = 0.0045 * S;
  const swagSag = (0.142 + (linkCount - 3) * 0.018) * S;
  const overhangX = postSpanHalf + 0.054 * S;
  const rLamp = 0.022 * S;
  const rGarlic = 0.022 * S;

  const L = strictLayout({
    S, boardW, boardH, boardD, footH, boardTopY,
    postSpanHalf, postW, postD, postH, rodY, rRod, rodHalfW,
    hookSpanHalf, hookDrop, rLink, rPinch, rTwine, swagSag,
    overhangX, rLamp, rGarlic, linkCount
  });

  const matCasing = makeMat('mat_sausage_casing', 'organic_skin', {
    color: pal.casing,
    roughness: 0.26,
    metalness: 0.03,
    clearcoat: 0.28,
    clearcoatRoughness: 0.24,
    hdrClearcoat: 0.62,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_butcher_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'wood',
    aoMode: 'warm'
  });
  const matWoodDark = makeMat('mat_butcher_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.80,
    metalness: 0.02,
    microKind: 'wood',
    aoMode: 'warm'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matTwine = makeMat('mat_butcher_twine', 'cloth_accent', {
    color: pal.twine,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matHerb = makeMat('mat_herb_leaf', 'cloth_accent', {
    color: pal.herb,
    roughness: 0.68,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matGarlic = makeMat('mat_garlic_skin', 'organic_skin', {
    color: '#F3EAD8',
    roughness: 0.56,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matLampCore = makeMat('mat_smokehouse_lamp', 'emissive_core', {
    color: lampHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: lampHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: lampHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.smoked_chorizo;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_sausage_casing) matByName.mat_sausage_casing.color.set(p.casing);
    if (matByName.mat_butcher_wood) matByName.mat_butcher_wood.color.set(p.wood);
    if (matByName.mat_butcher_wood_dark) matByName.mat_butcher_wood_dark.color.set(p.woodDark);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_butcher_twine) matByName.mat_butcher_twine.color.set(p.twine);
    if (matByName.mat_herb_leaf) matByName.mat_herb_leaf.color.set(p.herb);
    if (matByName.mat_smokehouse_lamp) {
      matByName.mat_smokehouse_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_smokehouse_lamp, lHex, 0.16);
      setNightEmissive(matByName.mat_smokehouse_lamp, lHex, 1.45);
    }
  });

  // --- Primary Base: Recessed Butcher-Block Board & Trestle Runners ---
  const boardGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, 0.024 * S, 0.012 * S, 0.008 * S, { upAxis: '+y' });
  const boardMesh = markNamedPart(makeMesh('butcher_base_board', boardGeo, matWood));
  boardMesh.position.set(0, L.footH + L.boardH * 0.5, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH + 0.008 * S, L.boardD - 0.016 * S, 0.008 * S, 2, 2.35));
  for (const sx of [-1, 1]) {
    const runner = makeMesh(`rack_trestle_runner_${sx > 0 ? 'l' : 'r'}`, runnerGeo, matWoodDark);
    runner.position.set(sx * L.postSpanHalf, (L.footH + 0.008 * S) * 0.5, 0);
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_butcher_stamp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2D16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7E7CE';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SMOKEHOUSE', w * 0.5, h * 0.5, w - 34);
  }, { width: 256, height: 64, roughness: 0.52, metalness: 0.12 });
  mountSurfaceDecal('butcher_front_brand', boardMesh, matBrandDecal, [0.16 * S, 0.028 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear iron reinforcement bar for back_34 richness
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.72, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  const rearStrap = makeMesh('butcher_rear_strap', rearStrapGeo, matIron);
  rearStrap.position.set(0, L.footH + L.boardH * 0.5, -L.boardD * 0.5 - 0.003 * S);
  animGroup.add(rearStrap);
  rearStrapGeo.dispose();

  // --- Secondary Structure: Twin Tapered Uprights, Knee Braces, Collars & Forged Crossbar ---
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.008 * S, 2, 2.35, 0.88);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.014 * S, 0.036 * S, L.postD + 0.014 * S, 0.006 * S, 1, 2.8));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016 * S, 0.018 * S, L.postD + 0.016 * S, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postSpanHalf;
    const post = markNamedPart(makeMesh(`rack_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.boardTopY + L.postH * 0.5 - 0.012 * S, 0);
    animGroup.add(post);

    const collar = makeMesh(`rack_post_collar_${tag}`, collarGeo, matIron);
    collar.position.set(px, L.rodY, 0);
    animGroup.add(collar);

    const cap = makeMesh(`rack_post_cap_${tag}`, capGeo, matWoodDark);
    cap.position.set(px, L.boardTopY + L.postH - 0.008 * S, 0);
    animGroup.add(cap);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`rack_collar_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(px, L.rodY, sz * (L.postD * 0.5 + 0.009 * S));
      animGroup.add(rv);
    }

    makeStrutBetween(
      `rack_knee_brace_${tag}`,
      [px - sx * 0.012 * S, L.boardTopY + 0.095 * S, 0],
      [px - sx * 0.072 * S, L.boardTopY - 0.004 * S, 0],
      0.012 * S,
      matWoodDark,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }
  postGeo.dispose();
  collarGeo.dispose();
  capGeo.dispose();
  rivetGeo.dispose();

  const rodGeo = makeLatheProfile([
    [0, -L.rodHalfW],
    [L.rRod * 1.45, -L.rodHalfW + 0.006 * S],
    [L.rRod * 1.55, -L.rodHalfW + 0.016 * S],
    [L.rRod, -L.rodHalfW + 0.022 * S],
    [L.rRod, L.rodHalfW - 0.022 * S],
    [L.rRod * 1.55, L.rodHalfW - 0.016 * S],
    [L.rRod * 1.45, L.rodHalfW - 0.006 * S],
    [0, L.rodHalfW]
  ], 14);
  const rodMesh = markNamedPart(makeMesh('rack_hanging_crossbar', rodGeo, matIron));
  rodMesh.rotation.z = -Math.PI * 0.5;
  rodMesh.position.set(0, L.rodY, 0);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(L.rRod * 1.65, 10, 8));
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`rack_rod_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    fin.position.set(sx * (L.rodHalfW + 0.004 * S), L.rodY, 0);
    animGroup.add(fin);
  }
  finialGeo.dispose();

  // --- Articulated Hanging Sausage Swag (Zeroed Rest Pose Pivot at Crossbar) ---
  const swagPivot = markNamedPart(mountPivotAtLocal('swag_pivot', animGroup, [0, L.rodY, 0], {
    role: 'hanging_swag',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-10, 10] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.65 }
  }));

  const evalSwag = (u) => {
    const x = -L.hookSpanHalf + 2 * L.hookSpanHalf * u;
    const y = -L.hookDrop - L.swagSag * Math.sin(u * Math.PI);
    const z = 0.014 * S * Math.sin(u * Math.PI * 2);
    return [x, y, z];
  };

  // Forged iron S-hooks wrapping over the crossbar
  for (const sx of [-1, 1]) {
    const hx = sx * L.hookSpanHalf;
    const hookPts = [
      [hx, L.rRod * 0.2, -L.rRod * 1.35],
      [hx, L.rRod * 1.45, -L.rRod * 0.6],
      [hx, L.rRod * 1.45, L.rRod * 0.75],
      [hx, -L.rRod * 0.35, L.rRod * 1.25],
      [hx, -L.hookDrop * 0.55, 0],
      [hx, -L.hookDrop, L.rRod * 0.75],
      [hx, -L.hookDrop - 0.012 * S, 0],
      [hx, -L.hookDrop + 0.004 * S, -L.rRod * 0.85]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.0048 * S, 16, 8, { capEnds: true });
    swagPivot.add(markNamedPart(makeMesh(`sausage_hook_${sx > 0 ? 'l' : 'r'}`, hookGeo, matIron)));
    hookGeo.dispose();
  }

  // Plump curved sausage links along catenary + twine pinch knots
  const uStart = 0.06;
  const uEnd = 0.94;
  const uStep = (uEnd - uStart) / L.linkCount;
  const knotGeo = new THREE.TorusGeometry(L.rPinch * 1.45, L.rTwine * 1.1, 8, 12);

  // Suspension twine cords from hooks to first/last pinch knots
  const startPt = evalSwag(uStart);
  const endPt = evalSwag(uEnd);
  const cordLGeo = makeTaperedTube([[-L.hookSpanHalf, -L.hookDrop - 0.006 * S, 0], startPt], L.rTwine, 6, 6, { capEnds: true });
  swagPivot.add(makeMesh('sausage_twine_cord_l', cordLGeo, matTwine));
  cordLGeo.dispose();

  const cordRGeo = makeTaperedTube([[L.hookSpanHalf, -L.hookDrop - 0.006 * S, 0], endPt], L.rTwine, 6, 6, { capEnds: true });
  swagPivot.add(makeMesh('sausage_twine_cord_r', cordRGeo, matTwine));
  cordRGeo.dispose();

  for (let i = 0; i < L.linkCount; i++) {
    const u0 = uStart + i * uStep;
    const u1 = u0 + uStep;
    const pts = [];
    const radii = [];
    const segs = 6;
    const rPlump = L.rLink * (0.96 + rand() * 0.09);
    const bulgeBias = (rand() - 0.5) * 0.005 * S;

    for (let k = 0; k <= segs; k++) {
      const t = k / segs;
      const p = evalSwag(u0 + (u1 - u0) * t);
      const env = Math.sin(t * Math.PI);
      const r = L.rPinch + (rPlump - L.rPinch) * Math.pow(env, 0.52);
      pts.push([p[0], p[1] - Math.sin(t * Math.PI) * 0.008 * S, p[2] + bulgeBias * env]);
      radii.push(r);
    }
    const linkGeo = makeTaperedTube(pts, radii, 12, 12, { capEnds: true });
    const linkMesh = markNamedPart(makeMesh(`sausage_link_${i + 1}`, linkGeo, matCasing));
    swagPivot.add(linkMesh);
    linkGeo.dispose();
  }

  for (let k = 0; k <= L.linkCount; k++) {
    const uk = uStart + k * uStep;
    const kp = evalSwag(uk);
    const kpPrev = evalSwag(Math.max(0, uk - 0.02));
    const kpNext = evalSwag(Math.min(1, uk + 0.02));
    const dir = new THREE.Vector3(kpNext[0] - kpPrev[0], kpNext[1] - kpPrev[1], kpNext[2] - kpPrev[2]).normalize();
    const knot = makeMesh(`sausage_twine_knot_${k + 1}`, knotGeo, matTwine);
    knot.position.set(kp[0], kp[1], kp[2]);
    knot.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
    swagPivot.add(knot);
  }
  knotGeo.dispose();

  // Dangling twine tails at outer pinch knots
  for (const [ti, pt, sx] of [[1, startPt, -1], [2, endPt, 1]]) {
    const tailPts = [
      [pt[0], pt[1], pt[2]],
      [pt[0] + sx * 0.012 * S, pt[1] - 0.022 * S, pt[2] + 0.008 * S],
      [pt[0] + sx * 0.016 * S, pt[1] - 0.044 * S, pt[2] + 0.004 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [L.rTwine, L.rTwine * 0.85, L.rTwine * 0.5], 6, 6, { capEnds: true });
    swagPivot.add(makeMesh(`sausage_twine_tail_${ti}`, tailGeo, matTwine));
    tailGeo.dispose();
  }

  // --- Right Overhang: Compact Brass Smokehouse Lamp (Localized Night Emissive) ---
  const lx = L.overhangX;
  const lampTopY = L.rodY - 0.046 * S;
  const lampH = 0.068 * S;
  const lampHookPts = [
    [lx, L.rodY + L.rRod * 1.4, -L.rRod * 0.7],
    [lx, L.rodY + L.rRod * 1.4, L.rRod * 0.7],
    [lx, L.rodY - 0.016 * S, L.rRod * 0.6],
    [lx, lampTopY + 0.004 * S, 0]
  ];
  const lampHookGeo = makeTaperedTube(lampHookPts, 0.0038 * S, 10, 6, { capEnds: true });
  animGroup.add(makeMesh('smokehouse_lamp_hook', lampHookGeo, matIron));
  lampHookGeo.dispose();

  const lampCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, lampTopY + 0.012 * S],
    [L.rLamp * 0.55, lampTopY + 0.008 * S],
    [L.rLamp * 1.25, lampTopY - 0.010 * S],
    [L.rLamp * 0.95, lampTopY - 0.014 * S],
    [0, lampTopY - 0.014 * S]
  ], 12));
  animGroup.add(markNamedPart(makeMesh('smokehouse_lamp_cap', lampCapGeo, matBrass)));
  lampCapGeo.dispose();

  const lampBaseY = lampTopY - lampH;
  const lampBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, lampBaseY - 0.010 * S],
    [L.rLamp * 1.15, lampBaseY - 0.008 * S],
    [L.rLamp * 1.20, lampBaseY + 0.008 * S],
    [L.rLamp * 0.92, lampBaseY + 0.010 * S],
    [0, lampBaseY + 0.010 * S]
  ], 12));
  animGroup.add(makeMesh('smokehouse_lamp_base', lampBaseGeo, matBrass));
  lampBaseGeo.dispose();

  const lampCoreGeo = makeLatheProfile([
    [0, lampBaseY + 0.006 * S],
    [L.rLamp * 0.84, lampBaseY + 0.008 * S],
    [L.rLamp * 0.92, lampBaseY + lampH * 0.48],
    [L.rLamp * 0.78, lampTopY - 0.010 * S],
    [0, lampTopY - 0.010 * S]
  ], 12);
  animGroup.add(markNamedPart(makeMesh('smokehouse_lamp_core', lampCoreGeo, matLampCore, false)));
  lampCoreGeo.dispose();

  for (const sz of [-1, 1]) {
    makeStrutBetween(
      `smokehouse_lamp_guard_${sz > 0 ? 'f' : 'b'}`,
      [lx, lampTopY - 0.010 * S, sz * L.rLamp * 1.05],
      [lx, lampBaseY + 0.006 * S, sz * L.rLamp * 1.05],
      0.0028 * S,
      matBrass,
      { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // --- Optional Structure: Braided Garlic, Rosemary Sprig, Butcher Tag & Base Spices ---
  if (hasHerbGarnish) {
    const gx = -L.overhangX;
    const garlicHookPts = [
      [gx, L.rodY + L.rRod * 1.4, -L.rRod * 0.7],
      [gx, L.rodY + L.rRod * 1.4, L.rRod * 0.7],
      [gx, L.rodY - 0.022 * S, 0],
      [gx, L.rodY - 0.145 * S, 0]
    ];
    const garlicCordGeo = makeTaperedTube(garlicHookPts, L.rTwine * 1.15, 10, 6, { capEnds: true });
    animGroup.add(makeMesh('garnish_garlic_braid_cord', garlicCordGeo, matTwine));
    garlicCordGeo.dispose();

    const garlicGeo = makeSmoothBlob(L.rGarlic, { wSeg: 10, hSeg: 8, amp: 0.11, freq: 4.0, scaleX: 1.0, scaleY: 0.86, scaleZ: 1.0, seed: 19 });
    for (const [gi, dy, dz, sc] of [[1, -0.088, 0.008, 1.0], [2, -0.132, -0.007, 0.88]]) {
      const bulb = markNamedPart(makeMesh(`garnish_garlic_bulb_${gi}`, garlicGeo, matGarlic));
      bulb.position.set(gx, L.rodY + dy * S, dz * S);
      bulb.scale.setScalar(sc);
      bulb.rotation.set(0.15 * gi, 0.9 * gi, -0.12);
      animGroup.add(bulb);
    }
    garlicGeo.dispose();

    const sprigStemPts = [
      [gx + 0.004 * S, L.rodY - 0.048 * S, 0.006 * S],
      [gx - 0.006 * S, L.rodY - 0.105 * S, 0.018 * S],
      [gx - 0.002 * S, L.rodY - 0.168 * S, 0.012 * S]
    ];
    const sprigStemGeo = makeTaperedTube(sprigStemPts, [0.0032 * S, 0.0026 * S, 0.0018 * S], 8, 6, { capEnds: true });
    animGroup.add(makeMesh('garnish_rosemary_stem', sprigStemGeo, matHerb));
    sprigStemGeo.dispose();

    const leafGeo = makeRoundedBox(0.006 * S, 0.022 * S, 0.003 * S, 0.0014 * S, 1, 2.2);
    for (let li = 0; li < 6; li++) {
      const side = li % 2 === 0 ? 1 : -1;
      const ly = L.rodY - (0.068 + li * 0.016) * S;
      const leaf = makeMesh(`garnish_rosemary_leaf_${li + 1}`, leafGeo, matHerb);
      leaf.position.set(gx + side * 0.008 * S, ly, 0.016 * S);
      leaf.rotation.set(0.22, side * 0.35, side * 0.62 + (rand() - 0.5) * 0.12);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    // Small seasoning bowl + peppercorns + bay leaves resting cleanly inside recessed butcher board
    const trayFloorY = L.boardTopY - 0.012 * S;
    const bowlGeo = makeLatheProfile([
      [0, 0],
      [0.032 * S, 0],
      [0.044 * S, 0.026 * S],
      [0.036 * S, 0.028 * S],
      [0.028 * S, 0.008 * S],
      [0, 0.008 * S]
    ], 14);
    const bowl = markNamedPart(makeMesh('garnish_spice_bowl', bowlGeo, matWoodDark));
    bowl.position.set(L.postSpanHalf * 0.42, trayFloorY - 0.002 * S, 0.015 * S);
    animGroup.add(bowl);
    bowlGeo.dispose();

    const pepperGeo = new THREE.SphereGeometry(0.007 * S, 7, 6);
    for (const [pi, px, pz] of [[1, -0.055, 0.025], [2, -0.032, -0.018], [3, 0.018, 0.032]]) {
      const pep = makeMesh(`garnish_peppercorn_${pi}`, pepperGeo, matIron);
      pep.position.set(px * S, trayFloorY + 0.005 * S, pz * S);
      animGroup.add(pep);
    }
    pepperGeo.dispose();

    const bayGeo = makeRoundedBox(0.036 * S, 0.004 * S, 0.016 * S, 0.002 * S, 1, 2.2);
    for (const [bi, bx, bz, rotY] of [[1, -0.088, -0.012, 0.42], [2, -0.018, 0.014, -0.58]]) {
      const bay = makeMesh(`garnish_bay_leaf_${bi}`, bayGeo, matHerb);
      bay.position.set(bx * S, trayFloorY + 0.002 * S, bz * S);
      bay.rotation.set(0.04, rotY, (rand() - 0.5) * 0.08);
      animGroup.add(bay);
    }
    bayGeo.dispose();
  }

  // --- Standard Sockets & Analytical Collider ---
  addSocket('pickup_center', animGroup, [0, L.boardTopY + L.postH * 0.45, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.boardTopY - 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_sausage_rack_main',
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