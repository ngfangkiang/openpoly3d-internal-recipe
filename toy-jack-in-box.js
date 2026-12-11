// Asset: toy_jack_in_box | Pack: holiday | OpenPoly3D V1.0 Recipe
// Blueprint: Interactive vinyl_chibi Jack-in-the-Box with hollow painted toy box,
// side winding crank (crank_pivot), rear-hinged lid (lid_pivot), and spring-loaded jester puppet.

export const meta = {
  id: 'toy_jack_in_box',
  name: 'Toy Jack-in-the-Box',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crank_mechanism', 'customizable_colorway'],
  sceneTags: ['toy', 'jack_in_box', 'jester', 'clown', 'holiday', 'gift', 'music_box', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside toy box cavity for spring puppet or small gift pickups',
    top_stack: 'Top center of the hinged lid for stacking bows, cards, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_circus',
      options: ['classic_circus', 'pastel_nursery', 'midnight_harlequin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.04
    },
    hasJesterPuppet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Classic Circus Jack',
      values: { colorway: 'classic_circus', accentColor: '', boxWidth: 0.48, hasJesterPuppet: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Nursery Music Box',
      values: { colorway: 'pastel_nursery', accentColor: '', boxWidth: 0.38, hasJesterPuppet: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Carnival Jack',
      values: { colorway: 'classic_circus', accentColor: '#FF9E2C', boxWidth: 0.62, hasJesterPuppet: true, openAmount: 1.0, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Midnight Harlequin Glow',
      values: { colorway: 'midnight_harlequin', accentColor: '#00E5FF', boxWidth: 0.50, hasJesterPuppet: true, openAmount: 0.90, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Empty Toy Box',
      values: { colorway: 'pastel_nursery', accentColor: '#FF3B6B', boxWidth: 0.56, hasJesterPuppet: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_rocking_horse',
    'wrapped_holiday_gift_box',
    'windup_tin_robot',
    'festive_nutcracker_figurine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, smooth01, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeVinylHead, evalVinylHeadPoint, buildStylizedEye,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_circus', 'pastel_nursery', 'midnight_harlequin'], 'classic_circus');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.38, 0.62, 0.48);
  const hasJesterPuppet = options.hasJesterPuppet !== undefined ? Boolean(options.hasJesterPuppet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasJesterPuppet, openAmount, nightMode, scale: scaleVal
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
    classic_circus: {
      box: '#C93B4B', boxAlt: '#2F6FD6', cream: '#FFF6E5', brass: '#D4A24C',
      steel: '#B8C4D0', velvet: '#5A1E2B', skin: '#F4C6A8', blush: '#FF8A80',
      hatA: '#C93B4B', hatB: '#2F6FD6', nose: '#E53935', gem: '#FF9E2C', woodKnob: '#9C6B3F'
    },
    pastel_nursery: {
      box: '#6FAEE8', boxAlt: '#F29BB2', cream: '#FFF8EC', brass: '#E2B866',
      steel: '#C4CFD9', velvet: '#5B6E94', skin: '#F7D0B6', blush: '#FFA3A0',
      hatA: '#F29BB2', hatB: '#7AC9A7', nose: '#FF6B8B', gem: '#FFD166', woodKnob: '#B88454'
    },
    midnight_harlequin: {
      box: '#2E3348', boxAlt: '#6A3D9A', cream: '#E8E4F0', brass: '#D4A24C',
      steel: '#9AA8B8', velvet: '#1D1F2E', skin: '#F2CBB4', blush: '#E57A9E',
      hatA: '#6A3D9A', hatB: '#237A8C', nose: '#FF3B6B', gem: '#00E5FF', woodKnob: '#5A3A22'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_circus;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.44 * S;
  const boxD = boxWidth * S;
  const wallThick = 0.040 * S;
  const footH = 0.032 * S;
  const lidH = 0.048 * S;
  const lidHingeY = footH + boxH;
  const lidHingeZ = -boxD * 0.5;
  const interiorFloorY = footH + boxH * 0.24;
  const crankX = boxW * 0.5;
  const crankY = footH + boxH * 0.52;
  const crankZ = 0;
  const popT = smooth01((openAmount - 0.15) / 0.65);
  const springH = (0.14 + 0.26 * popT) * S;
  const torsoH = 0.15 * S;
  const headH = 0.22 * S;
  const headBaseY = springH + torsoH - 0.012 * S;

  const L = strictLayout({
    S, boxW, boxH, boxD, wallThick, footH, lidH,
    lidHingeY, lidHingeZ, interiorFloorY,
    crankX, crankY, crankZ, popT, springH, torsoH, headH, headBaseY,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBox = makeMat('mat_jack_box_primary', 'wood_natural', {
    color: pal.box, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'wood'
  });
  const matBoxAlt = makeMat('mat_jack_box_alt', 'secondary_trim', {
    color: pal.boxAlt, roughness: 0.56, metalness: 0.05
  });
  const matCream = makeMat('mat_jack_cream', 'cloth_accent', {
    color: pal.cream, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matVelvet = makeMat('mat_jack_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.01
  });
  const matBrass = makeMat('mat_jack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_jack_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWoodKnob = makeMat('mat_jack_knob_wood', 'wood_natural', {
    color: pal.woodKnob, roughness: 0.66, metalness: 0.03
  });
  const matSkin = makeMat('mat_jack_vinyl_skin', 'organic_skin', {
    color: pal.skin, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
  });
  const matBlush = makeMat('mat_jack_blush', 'organic_skin', {
    color: pal.blush, roughness: 0.48, metalness: 0.01
  });
  const matHatA = makeMat('mat_jack_hat_a', 'cloth_accent', {
    color: pal.hatA, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matHatB = makeMat('mat_jack_hat_b', 'cloth_accent', {
    color: pal.hatB, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matNose = makeMat('mat_jack_gloss_nose', 'primary_surface', {
    color: pal.nose, roughness: 0.12, metalness: 0.12, surfaceFinish: 'glossy'
  });
  const matGem = makeMat('mat_jack_emissive_gem', 'emissive_core', {
    color: gemHex, roughness: 0.14, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_circus;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_jack_box_primary) matByName.mat_jack_box_primary.color.set(p.box);
    if (matByName.mat_jack_box_alt) matByName.mat_jack_box_alt.color.set(p.boxAlt);
    if (matByName.mat_jack_cream) matByName.mat_jack_cream.color.set(p.cream);
    if (matByName.mat_jack_velvet) matByName.mat_jack_velvet.color.set(p.velvet);
    if (matByName.mat_jack_brass) matByName.mat_jack_brass.color.set(p.brass);
    if (matByName.mat_jack_steel) matByName.mat_jack_steel.color.set(p.steel);
    if (matByName.mat_jack_knob_wood) matByName.mat_jack_knob_wood.color.set(p.woodKnob);
    if (matByName.mat_jack_vinyl_skin) matByName.mat_jack_vinyl_skin.color.set(p.skin);
    if (matByName.mat_jack_blush) matByName.mat_jack_blush.color.set(p.blush);
    if (matByName.mat_jack_hat_a) matByName.mat_jack_hat_a.color.set(p.hatA);
    if (matByName.mat_jack_hat_b) matByName.mat_jack_hat_b.color.set(p.hatB);
    if (matByName.mat_jack_gloss_nose) matByName.mat_jack_gloss_nose.color.set(p.nose);
    if (matByName.mat_jack_emissive_gem) {
      matByName.mat_jack_emissive_gem.color.set(gHex);
      setDayEmissive(matByName.mat_jack_emissive_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_jack_emissive_gem, gHex, 1.45);
    }
  });

  // 1. Hollow Toy Box Base
  const baseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallThick, L.boxH * 0.78, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('jack_box_base', baseGeo, matBox));
  baseMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const linerGeo = makeRoundedBox(L.boxW - L.wallThick * 2 - 0.010 * S, 0.016 * S, L.boxD - L.wallThick * 2 - 0.010 * S, 0.004 * S, 1, 2.4);
  const linerMesh = makeMesh('jack_box_velvet_liner', linerGeo, matVelvet);
  linerMesh.position.set(0, L.interiorFloorY - 0.008 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Lower Plinth & Upper Rim Mouldings (proud by >= 0.010*S to prevent coplanar Z-fighting)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.022 * S, 0.036 * S, L.boxD + 0.022 * S, 0.010 * S, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('jack_box_plinth', plinthGeo, matBoxAlt));
  plinthMesh.position.set(0, L.footH + 0.018 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 4 Bun Feet + 4 Brass Corner Posts + 8 Domed Rivets
  const footGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.038 * S, L.footH * 0.45],
    [0.032 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.boxH - 0.024 * S, 0.036 * S, 0.009 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`jack_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.boxW * 0.5 - 0.048 * S), 0, sz * (L.boxD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const corner = makeMesh(`jack_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.boxW * 0.5 - 0.008 * S), L.footH + L.boxH * 0.5 + 0.008 * S, sz * (L.boxD * 0.5 - 0.008 * S));
      animGroup.add(corner);

      for (const [ryIdx, ry] of [[1, 0.24], [2, 0.84]]) {
        const rivet = makeMesh(`jack_rivet_${tag}_${ryIdx}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.boxW * 0.5 - 0.006 * S), L.footH + L.boxH * ry, sz * (L.boxD * 0.5 + 0.011 * S));
        animGroup.add(rivet);
      }
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Rear Brass Hinge Barrels (Back-3/4 Mechanical Detail)
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.028 * S], [0.014 * S, -0.028 * S], [0.016 * S, -0.018 * S],
    [0.016 * S, 0.018 * S], [0.014 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  for (const [hIdx, hx] of [[1, -L.boxW * 0.28], [2, L.boxW * 0.28]]) {
    const hingeBarrel = makeMesh(`jack_rear_hinge_${hIdx}`, hingeBarrelGeo, matBrass);
    hingeBarrel.rotation.z = Math.PI * 0.5;
    hingeBarrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(hingeBarrel);
  }
  hingeBarrelGeo.dispose();

  // Front Clasp Escutcheon + Glowing Star Release Button
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.052 * S, 0.036 * S], [0.052 * S, 0.036 * S], [0.040 * S, -0.044 * S], [0, -0.064 * S], [-0.040 * S, -0.044 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const claspMesh = markNamedPart(makeMesh('jack_front_clasp', claspGeo, matBrass));
  claspMesh.position.set(0, L.lidHingeY - 0.048 * S, L.boxD * 0.5 + 0.007 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const claspGem = markNamedPart(makeMesh('jack_clasp_gem', claspGemGeo, matGem, false));
  claspGem.position.set(0, L.lidHingeY - 0.044 * S, L.boxD * 0.5 + 0.022 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  // Decorative Canvas Decals (Front, Left Side, Back)
  const matFrontDecal = makeCanvasDecal('mat_jack_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Harlequin diamonds
    ctx2d.fillStyle = '#2F6FD6';
    for (let i = 0; i < 4; i++) {
      const cx = 36 + i * 60;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, 24); ctx2d.lineTo(cx + 22, 54);
      ctx2d.lineTo(cx, 84); ctx2d.lineTo(cx - 22, 54);
      ctx2d.closePath(); ctx2d.fill();
    }
    // Center star burst
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.54, 46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('JACK', w * 0.5, h * 0.55, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('WIND TO PLAY', w * 0.5, h * 0.84, w - 44);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.10 });

  mountSurfaceDecal('jack_front_panel_decal', baseMesh, matFrontDecal, [L.boxW * 0.64, L.boxH * 0.52], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matSideDecal = makeCanvasDecal('mat_jack_side_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Musical note motif
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.beginPath();
    ctx2d.ellipse(92, 168, 24, 18, -0.3, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.ellipse(172, 152, 24, 18, -0.3, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillRect(108, 74, 14, 94);
    ctx2d.fillRect(188, 58, 14, 94);
    ctx2d.beginPath();
    ctx2d.moveTo(108, 74); ctx2d.lineTo(202, 58);
    ctx2d.lineTo(202, 82); ctx2d.lineTo(108, 98);
    ctx2d.closePath(); ctx2d.fill();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MUSIC BOX', w * 0.5, 222, w - 44);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.10 });

  mountSurfaceDecal('jack_left_music_decal', baseMesh, matSideDecal, [L.boxD * 0.64, L.boxH * 0.56], {
    face: '-x',
    offsetUV: [0, 0.010 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_jack_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E3348';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TOY CO.', w * 0.5, h * 0.44, w - 64);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('NO. 1894', w * 0.5, h * 0.62, w - 64);
  }, { width: 256, height: 256, roughness: 0.40, metalness: 0.15, clipCircle: true });

  mountSurfaceDecal('jack_back_seal_decal', baseMesh, matBackDecal, [L.boxW * 0.44, L.boxW * 0.44], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Side Winding Crank Mechanism (+X Wall, Prominently Visible in Front-3/4)
  const crankPlateGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.010 * S], [0.044 * S, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const crankPlate = markNamedPart(makeMesh('jack_crank_plate', crankPlateGeo, matBrass));
  crankPlate.rotation.z = -Math.PI * 0.5;
  crankPlate.position.set(L.crankX - 0.004 * S, L.crankY, L.crankZ);
  animGroup.add(crankPlate);
  crankPlateGeo.dispose();

  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [L.crankX, L.crankY, L.crankZ], {
    role: 'crank_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'x' }
  }));

  const rShaft = 0.014 * S;
  const shaftGeo = makeLatheProfile([
    [0, -0.020 * S], [rShaft, -0.020 * S], [rShaft, 0.068 * S], [rShaft * 1.25, 0.074 * S], [0, 0.074 * S]
  ], 10);
  const shaftMesh = makeMesh('jack_crank_shaft', shaftGeo, matSteel);
  shaftMesh.rotation.z = -Math.PI * 0.5;
  crankPivot.add(shaftMesh);
  shaftGeo.dispose();

  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.135 * S, 0.026 * S, 0.007 * S, 1, 2.4));
  const armMesh = makeMesh('jack_crank_arm', armGeo, matSteel);
  armMesh.position.set(0.064 * S, 0.058 * S, 0);
  crankPivot.add(armMesh);
  armGeo.dispose();

  const rKnob = 0.028 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.014 * S, 0.016 * S],
    [rKnob, 0.044 * S], [rKnob * 0.92, 0.074 * S], [0.014 * S, 0.090 * S], [0, 0.092 * S]
  ], 14);
  const knobMesh = markNamedPart(makeMesh('jack_crank_knob', knobGeo, matWoodKnob));
  knobMesh.rotation.z = -Math.PI * 0.5;
  knobMesh.position.set(0.068 * S, 0.112 * S, 0);
  crankPivot.add(knobMesh);
  knobGeo.dispose();

  // 3. Hinged Lid (lid_pivot at upper-rear rim -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.85, 0, 0] });

  const lidGeo = makeRoundedBox(L.boxW + 0.022 * S, L.lidH, L.boxD + 0.022 * S, 0.014 * S, 2, L.smoothness);
  const lidMesh = markNamedPart(makeMesh('jack_box_lid', lidGeo, matBoxAlt));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.036 * S, 0.014 * S, L.boxD - 0.036 * S, 0.006 * S, 1, 2.4));
  const lidCap = makeMesh('jack_lid_top_panel', lidCapGeo, matBrass);
  lidCap.position.set(0, L.lidH + 0.004 * S, L.boxD * 0.5);
  lidOffset.add(lidCap);
  lidCapGeo.dispose();

  const lidLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const lidLatch = makeMesh('jack_lid_latch', lidLatchGeo, matBrass);
  lidLatch.position.set(0, 0.006 * S, L.boxD + 0.016 * S);
  lidOffset.add(lidLatch);
  lidLatchGeo.dispose();

  const matLidDecal = makeCanvasDecal('mat_jack_lid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 12;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    // 8-point circus star
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    for (let i = 0; i < 16; i++) {
      const ang = (i * Math.PI) / 8;
      const rad = i % 2 === 0 ? 78 : 34;
      const px = w * 0.5 + Math.cos(ang) * rad;
      const py = h * 0.5 + Math.sin(ang) * rad;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.40, metalness: 0.14 });

  mountSurfaceDecal('jack_lid_star_decal', lidCap, matLidDecal, [L.boxW * 0.72, L.boxD * 0.72], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 4. Spring-Loaded Jester Puppet (Structure Knob: hasJesterPuppet)
  let springPivot = null;
  if (hasJesterPuppet) {
    springPivot = markNamedPart(mountPivotAtLocal('jack_spring_pivot', animGroup, [0, L.interiorFloorY, 0], {
      role: 'spring_bounce',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-26, 26], z: [-26, 26] },
      idleMotion: { swayAmpDeg: 9, swayHz: 1.5 }
    }));

    // Coiled helical steel spring
    const springPts = [];
    const springTurns = 4.0;
    const springSamples = 44;
    const isPopped = openAmount >= 0.15;
    const activeSpringH = isPopped ? L.springH : 0.11 * S;
    for (let i = 0; i <= springSamples; i++) {
      const t = i / springSamples;
      const ang = t * springTurns * Math.PI * 2;
      const rSpring = (0.068 - 0.016 * t) * S;
      springPts.push([Math.cos(ang) * rSpring, t * activeSpringH, Math.sin(ang) * rSpring]);
    }
    const rWire = 0.011 * S;
    const springGeo = makeTaperedTube(springPts, rWire, 48, 8, { profile: 'round', capEnds: true });
    const springMesh = markNamedPart(makeMesh('jack_coil_spring', springGeo, matSteel));
    springPivot.add(springMesh);
    springGeo.dispose();

    // Base spring retainer washer
    const washerGeo = makeLatheProfile([
      [0, 0], [0.082 * S, 0], [0.082 * S, 0.014 * S], [0.066 * S, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const washerMesh = makeMesh('jack_spring_base_plate', washerGeo, matBrass);
    springPivot.add(washerMesh);
    washerGeo.dispose();

    if (isPopped) {
      // Sculpted Accordion Jester Torso
      const torsoGeo = makeLatheProfile([
        [0, 0], [0.064 * S, 0.008 * S], [0.086 * S, L.torsoH * 0.35],
        [0.072 * S, L.torsoH * 0.72], [0.056 * S, L.torsoH], [0, L.torsoH]
      ], 14);
      const torsoMesh = markNamedPart(makeMesh('jack_jester_torso', torsoGeo, matHatB));
      torsoMesh.position.set(0, L.springH - 0.012 * S, 0);
      springPivot.add(torsoMesh);
      torsoGeo.dispose();

      // Front Glossy Pom-Pom Buttons
      const pomGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
      for (const [pIdx, py] of [[1, 0.34], [2, 0.66]]) {
        const pom = makeMesh(`jack_torso_pom_${pIdx}`, pomGeo, matNose);
        pom.position.set(0, L.springH + L.torsoH * py, 0.078 * S);
        springPivot.add(pom);
      }
      pomGeo.dispose();

      // 8-Petal Ruffled Clown Collar
      const petalGeo = makeSmoothBlob(0.044 * S, {
        wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.32, seed: 11
      });
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const petal = makeMesh(`jack_collar_petal_${i + 1}`, petalGeo, i % 2 === 0 ? matCream : matHatA);
        petal.position.set(Math.sin(ang) * 0.066 * S, L.springH + L.torsoH - 0.006 * S, Math.cos(ang) * 0.066 * S);
        petal.rotation.set(0.24, ang, 0);
        springPivot.add(petal);
      }
      petalGeo.dispose();

      // Playful Flailing Jester Arms & Vinyl Mittens
      const mittenGeo = makeSmoothBlob(0.032 * S, {
        wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, scaleX: 1.0, scaleY: 1.05, scaleZ: 1.15, seed: 4
      });
      for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const armPts = [
          [sx * 0.058 * S, L.springH + L.torsoH * 0.72, 0.004 * S],
          [sx * 0.135 * S, L.springH + L.torsoH * (sx > 0 ? 0.88 : 0.76), 0.045 * S],
          [sx * 0.185 * S, L.springH + L.torsoH * (sx > 0 ? 1.18 : 0.96), 0.072 * S]
        ];
        const sleeveGeo = makeTaperedTube(armPts, [0.026 * S, 0.022 * S, 0.028 * S], 14, 10, { profile: 'round', capEnds: true });
        const sleeve = makeMesh(`jack_arm_sleeve_${side}`, sleeveGeo, sx > 0 ? matHatA : matHatB);
        springPivot.add(sleeve);
        sleeveGeo.dispose();

        const mitten = makeMesh(`jack_mitten_${side}`, mittenGeo, matCream);
        mitten.position.set(armPts[2][0], armPts[2][1], armPts[2][2]);
        springPivot.add(mitten);
      }
      mittenGeo.dispose();

      // Hero Vinyl Jester Head (Zeroed head_pivot + playful offset)
      const headPivot = markNamedPart(mountPivotAtLocal('jack_head_pivot', springPivot, [0, L.headBaseY, 0], {
        role: 'head_bobble',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-35, 35], z: [-24, 24] }
      }));
      const headOffset = makeOffsetGroup(headPivot, 'jack_head_offset', {
        rot: [-0.08 * L.popT, 0.12 * L.popT, 0.07 * L.popT]
      });

      const headCenterY = L.headH * 0.46;
      const headGeo = makeVinylHead(L.headH, 16);
      const headMesh = markNamedPart(makeMesh('jack_jester_head', headGeo, matSkin));
      headMesh.position.set(0, headCenterY, 0);
      headOffset.add(headMesh);
      headGeo.dispose();

      // Stylized Vinyl Eyes
      const rEye = L.headH * 0.115;
      for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const eyeRes = buildStylizedEye(`jack_eye_${side}`, {
          radius: rEye,
          irisColor: colorway === 'midnight_harlequin' ? '#00C8E0' : '#2F6FD6',
          pupilShape: 'round',
          highlightStyle: 'anime_dual',
          showLash: true,
          skinMat: matSkin
        });
        const ep = evalVinylHeadPoint(L.headH, sx * 26, 4, 0.002 * S);
        eyeRes.group.position.set(ep[0], headCenterY + ep[1], ep[2]);
        eyeRes.group.rotation.y = sx * 0.34;
        headOffset.add(eyeRes.group);

        // Rosy Cheek Blush
        const bp = evalVinylHeadPoint(L.headH, sx * 40, -14, 0.002 * S);
        const blush = makeMesh(`jack_blush_${side}`, new THREE.SphereGeometry(0.018 * S, 8, 6), matBlush, false);
        blush.scale.set(1.2, 0.72, 0.35);
        blush.position.set(bp[0], headCenterY + bp[1], bp[2]);
        blush.rotation.y = sx * 0.55;
        headOffset.add(blush);
      }

      // Iconic Glossy Round Clown Nose
      const rNose = 0.028 * S;
      const np = evalVinylHeadPoint(L.headH, 0, -7, rNose * 0.55);
      const noseMesh = markNamedPart(makeMesh('jack_clown_nose', new THREE.SphereGeometry(rNose, 12, 10), matNose));
      noseMesh.position.set(np[0], headCenterY + np[1], np[2]);
      headOffset.add(noseMesh);

      // Joyful Sculpted Smile Arc
      const smilePts = [-24, -12, 0, 12, 24].map((az) => {
        const el = -24 - (1 - Math.abs(az) / 24) * 6;
        const sp = evalVinylHeadPoint(L.headH, az, el, 0.004 * S);
        return [sp[0], headCenterY + sp[1], sp[2]];
      });
      const smileGeo = makeTaperedTube(smilePts, [0.005 * S, 0.008 * S, 0.009 * S, 0.008 * S, 0.005 * S], 12, 6, { profile: 'round', capEnds: true });
      const smileMesh = makeMesh('jack_smile_arc', smileGeo, matNose, false);
      headOffset.add(smileMesh);
      smileGeo.dispose();

      // Asymmetric 2-Prong Jester Hat + Brass Jingle Bells
      const hatBandGeo = makeLatheProfile([
        [0, 0], [L.headH * 0.47, 0], [L.headH * 0.51, 0.022 * S],
        [L.headH * 0.44, 0.056 * S], [L.headH * 0.30, 0.078 * S], [0, 0.084 * S]
      ], 16);
      const hatBand = markNamedPart(makeMesh('jack_hat_crown', hatBandGeo, matHatA));
      hatBand.position.set(0, headCenterY + L.headH * 0.25, -0.004 * S);
      headOffset.add(hatBand);
      hatBandGeo.dispose();

      const rBell = 0.024 * S;
      const bellGeo = new THREE.SphereGeometry(rBell, 10, 8);
      const hornConfigs = [
        {
          side: 'l', mat: matHatA,
          pts: [
            [0.036 * S, headCenterY + L.headH * 0.42, 0],
            [0.105 * S, headCenterY + L.headH * 0.72, -0.015 * S],
            [0.165 * S, headCenterY + L.headH * 0.54, 0.022 * S]
          ]
        },
        {
          side: 'r', mat: matHatB,
          pts: [
            [-0.036 * S, headCenterY + L.headH * 0.42, 0],
            [-0.115 * S, headCenterY + L.headH * 0.64, -0.022 * S],
            [-0.158 * S, headCenterY + L.headH * 0.36, 0.030 * S]
          ]
        }
      ];
      for (const hc of hornConfigs) {
        const hornGeo = makeTaperedTube(hc.pts, [0.052 * S, 0.034 * S, 0.014 * S], 16, 10, { profile: 'round', capEnds: true });
        const hornMesh = makeMesh(`jack_hat_horn_${hc.side}`, hornGeo, hc.mat);
        headOffset.add(hornMesh);
        hornGeo.dispose();

        const tip = hc.pts[hc.pts.length - 1];
        const bell = makeMesh(`jack_hat_bell_${hc.side}`, bellGeo, matBrass);
        bell.position.set(tip[0], tip[1] - rBell * 0.55, tip[2]);
        headOffset.add(bell);

        const bellGlow = makeMesh(`jack_hat_bell_glow_${hc.side}`, new THREE.OctahedronGeometry(0.011 * S, 0), matGem, false);
        bellGlow.position.set(tip[0], tip[1] - rBell * 1.15, tip[2]);
        headOffset.add(bellGlow);
      }
      bellGeo.dispose();
    }
  }

  // 5. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.interiorFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_jack_box_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (springPivot && openAmount >= 0.15) {
    addAutoCollider(springPivot, {
      name: 'col_jack_jester_puppet',
      type: 'capsule',
      parentNode: springPivot,
      axis: 'y',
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