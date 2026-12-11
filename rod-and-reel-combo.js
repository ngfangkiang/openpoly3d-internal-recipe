// Asset: rod_and_reel_combo | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy artisan spinning rod and reel combo on a notched pier-oak display cradle with articulated reel crank, spool, bail, and glowing night-fishing bobber rig.

export const meta = {
  id: 'rod_and_reel_combo',
  name: 'Rod and Reel Combo',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_reel', 'customizable_colorway', 'night_glow'],
  sceneTags: ['fishing', 'rod', 'reel', 'cozy', 'outdoor', 'pier', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Ergonomic cork handle and reel-seat center for handheld tool mounting',
    tip_fx: 'Rod tip-top ceramic guide anchor for water splash or line shimmer VFX',
    top_stack: 'Base plinth side deck for small tackle jars, bait tins, or bobbers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cozy_oak',
      options: ['cozy_oak', 'coastal_teal', 'midnight_carbon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rodLength: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.05,
      max: 1.65,
      step: 0.10
    },
    hasBobberRig: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTackleAccessory: {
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
      min: 0.85,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Riverking Oak Combo',
      values: { colorway: 'cozy_oak', accentColor: '', rodLength: 1.35, hasBobberRig: true, hasTackleAccessory: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Stream Rod',
      values: { colorway: 'coastal_teal', accentColor: '', rodLength: 1.05, hasBobberRig: false, hasTackleAccessory: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pier Surf Master',
      values: { colorway: 'cozy_oak', accentColor: '', rodLength: 1.65, hasBobberRig: true, hasTackleAccessory: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night-Float Carbon Rig',
      values: { colorway: 'midnight_carbon', accentColor: '#00E5FF', rodLength: 1.40, hasBobberRig: true, hasTackleAccessory: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Coastal Casting Combo',
      values: { colorway: 'coastal_teal', accentColor: '#FF9E2C', rodLength: 1.25, hasBobberRig: true, hasTackleAccessory: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_tackle_box',
    'cozy_pier_lantern',
    'wicker_fish_creel',
    'folding_camp_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeSkinnedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerJoint, registerStyleUpdater, markNamedPart,
    addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cozy_oak', 'coastal_teal', 'midnight_carbon'], 'cozy_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rodLength = clamp(options.rodLength, 1.05, 1.65, 1.35);
  const hasBobberRig = options.hasBobberRig !== undefined ? Boolean(options.hasBobberRig) : true;
  const hasTackleAccessory = options.hasTackleAccessory !== undefined ? Boolean(options.hasTackleAccessory) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, rodLength, hasBobberRig, hasTackleAccessory, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cozy_oak: {
      blank: '#3B6E4C', reelBody: '#2F5D7A', trim: '#D4A24C', wood: '#9C6B3F',
      cork: '#D6AE7B', leather: '#5A3A22', darkMetal: '#3A414A', line: '#D8E6EC',
      bobberTop: '#C93B4B', bobberBot: '#FFF6E5', glow: '#FF9E2C', tin: '#4E7B62'
    },
    coastal_teal: {
      blank: '#2A7B88', reelBody: '#E2E8EE', trim: '#C89844', wood: '#8B623E',
      cork: '#DFBC8E', leather: '#6A4428', darkMetal: '#37424D', line: '#CFEAF5',
      bobberTop: '#E55B3C', bobberBot: '#FFF6E5', glow: '#40E0D0', tin: '#2F6FD6'
    },
    midnight_carbon: {
      blank: '#2C3440', reelBody: '#3C4654', trim: '#B8C4D0', wood: '#6E4A2E',
      cork: '#C89E6C', leather: '#442D1C', darkMetal: '#262C34', line: '#90D8F0',
      bobberTop: '#FF3B6B', bobberBot: '#E8EEF4', glow: '#00E5FF', tin: '#4A5568'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cozy_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rodPitchRad = 0.56;
  const cosP = Math.cos(rodPitchRad);
  const sinP = Math.sin(rodPitchRad);
  const rodLen = rodLength * S;
  const footH = 0.018 * S;
  const plinthH = 0.044 * S;
  const plinthTopY = footH + plinthH;
  const plinthW = 0.64 * S;
  const plinthD = 0.30 * S;
  const buttX = -0.44 * S;
  const buttY = 0.21 * S;
  const sRear = 0.13 * S;
  const sFront = 0.56 * S;
  const rearPostX = buttX + cosP * sRear;
  const rearPostY = buttY + sinP * sRear;
  const frontPostX = buttX + cosP * sFront;
  const frontPostY = buttY + sinP * sFront;

  const L = strictLayout({
    S, rodPitchRad, cosP, sinP, rodLen,
    footH, plinthH, plinthTopY, plinthW, plinthD,
    buttX, buttY, sRear, sFront,
    rearPostX, rearPostY, frontPostX, frontPostY,
    rGrip: 0.024 * S,
    rBlankBase: 0.0155 * S,
    rBlankTip: 0.0055 * S,
    reelSeatX: 0.29 * S,
    rSpool: 0.036 * S,
    rBobber: 0.028 * S,
    postThick: 0.038 * S,
    tipDroop: hasBobberRig ? 0.075 * S : 0.022 * S
  });

  const matWood = makeMat('mat_rod_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matCork = makeMat('mat_rod_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.78, metalness: 0.01, microKind: 'cork'
  });
  const matLeather = makeMat('mat_rod_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matBlank = makeMat('mat_rod_blank', 'primary_surface', {
    color: pal.blank, roughness: 0.36, metalness: 0.14, clearcoat: 0.42, clearcoatRoughness: 0.22
  });
  const matReelBody = makeMat('mat_reel_body', 'metal_hardware', {
    color: pal.reelBody, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
  });
  const matTrim = makeMat('mat_rod_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_rod_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, microKind: 'knurled_grip'
  });
  const matLine = makeMat('mat_fishing_line', 'cloth_accent', {
    color: pal.line, roughness: 0.54, metalness: 0.08
  });
  const matBobberTop = makeMat('mat_bobber_top', 'cloth_accent', {
    color: pal.bobberTop, roughness: 0.16, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.12
  });
  const matBobberBot = makeMat('mat_bobber_bot', 'primary_surface', {
    color: pal.bobberBot, roughness: 0.18, metalness: 0.06, clearcoat: 0.55, clearcoatRoughness: 0.15
  });
  const matTin = makeMat('mat_tackle_tin', 'primary_surface', {
    color: pal.tin, roughness: 0.32, metalness: 0.42, hdrMetalness: 0.74
  });
  const matGlow = makeMat('mat_bobber_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cozy_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rod_wood) matByName.mat_rod_wood.color.set(p.wood);
    if (matByName.mat_rod_cork) matByName.mat_rod_cork.color.set(p.cork);
    if (matByName.mat_rod_leather) matByName.mat_rod_leather.color.set(p.leather);
    if (matByName.mat_rod_blank) matByName.mat_rod_blank.color.set(p.blank);
    if (matByName.mat_reel_body) matByName.mat_reel_body.color.set(p.reelBody);
    if (matByName.mat_rod_brass) matByName.mat_rod_brass.color.set(p.trim);
    if (matByName.mat_rod_dark_metal) matByName.mat_rod_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_fishing_line) matByName.mat_fishing_line.color.set(p.line);
    if (matByName.mat_bobber_top) matByName.mat_bobber_top.color.set(p.bobberTop);
    if (matByName.mat_bobber_bot) matByName.mat_bobber_bot.color.set(p.bobberBot);
    if (matByName.mat_tackle_tin) matByName.mat_tackle_tin.color.set(p.tin);
    if (matByName.mat_bobber_glow) {
      matByName.mat_bobber_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bobber_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_bobber_glow, gHex, 1.55);
    }
  });

  // ---- 1. Artisan Pier-Oak Display Cradle & Plinth ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, 2.45, 0.96), 0.08);
  const plinthMesh = markNamedPart(makeMesh('stand_base_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.footH + 0.006 * S, 0.072 * S, 0.008 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkMetal);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.052 * S), (L.footH + 0.006 * S) * 0.5, sz * (L.plinthD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const rivet = makeMesh(`stand_plinth_rivet_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      rivet.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), L.plinthTopY + 0.002 * S, sz * (L.plinthD * 0.5 - 0.038 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();

  const plaqueMat = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RIVERKING PRO', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.45 });
  mountSurfaceDecal('stand_front_plaque', plinthMesh, plaqueMat, [0.22 * S, 0.032 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const buildCradlePost = (tag, px, targetY, cradleR) => {
    const postH = Math.max(0.08 * S, targetY - L.plinthTopY - cradleR * 0.45);
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postThick, postH + 0.014 * S, L.postThick * 1.18, 0.008 * S, 2, 2.4, 0.92), 0.08);
    const postMesh = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matWood));
    postMesh.position.set(px, L.plinthTopY - 0.008 * S + (postH + 0.014 * S) * 0.5, 0);
    animGroup.add(postMesh);
    postGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postThick * 1.32, 0.018 * S, L.postThick * 1.48, 0.006 * S, 2, 2.5));
    const collar = makeMesh(`stand_post_collar_${tag}`, collarGeo, matTrim);
    collar.position.set(px, L.plinthTopY + 0.006 * S, 0);
    animGroup.add(collar);
    collarGeo.dispose();

    const yokeR = cradleR + 0.012 * S;
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-yokeR * 1.35, yokeR * 0.42],
      [-yokeR * 0.88, yokeR * 0.42],
      [-yokeR * 0.72, -yokeR * 0.52],
      [0, -yokeR * 0.78],
      [yokeR * 0.72, -yokeR * 0.52],
      [yokeR * 0.88, yokeR * 0.42],
      [yokeR * 1.35, yokeR * 0.42],
      [yokeR * 1.12, -yokeR * 1.05],
      [0, -yokeR * 1.35],
      [-yokeR * 1.12, -yokeR * 1.05]
    ], L.postThick * 1.12, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.10);
    const yoke = markNamedPart(makeMesh(`stand_yoke_${tag}`, yokeGeo, matLeather));
    yoke.position.set(px, targetY, 0);
    yoke.rotation.z = L.rodPitchRad;
    animGroup.add(yoke);
    yokeGeo.dispose();

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`stand_post_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      bolt.position.set(px, L.plinthTopY + postH * 0.52, sz * (L.postThick * 0.62));
      animGroup.add(bolt);
    }
  };

  buildCradlePost('rear', L.rearPostX, L.rearPostY, L.rGrip);
  buildCradlePost('front', L.frontPostX, L.frontPostY, L.rBlankBase * 1.08);

  const railY = L.plinthTopY + 0.088 * S;
  const railMesh = markNamedPart(makeStrutBetween(
    'stand_stretcher_rail',
    [L.rearPostX, railY, 0],
    [L.frontPostX, railY, 0],
    [0.014 * S, 0.014 * S],
    matWood,
    { embed: 0.012 * S, radialSeg: 8 }
  ));
  animGroup.add(railMesh);

  // Bite-alarm night beacon perched on the front post shoulder
  const alarmY = L.plinthTopY + (L.frontPostY - L.plinthTopY) * 0.58;
  const alarmHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.036 * S, 0.022 * S, 0.006 * S, 2, 2.5));
  const alarmHousing = markNamedPart(makeMesh('stand_bite_alarm', alarmHousingGeo, matDarkMetal));
  alarmHousing.position.set(L.frontPostX, alarmY, L.postThick * 0.66);
  animGroup.add(alarmHousing);
  alarmHousingGeo.dispose();

  const alarmLedGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
  const alarmLed = makeMesh('stand_bite_alarm_led', alarmLedGeo, matGlow, false);
  alarmLed.position.set(L.frontPostX, alarmY + 0.006 * S, L.postThick * 0.66 + 0.011 * S);
  animGroup.add(alarmLed);
  alarmLedGeo.dispose();

  // ---- 2. Hero Fishing Rod Assembly (local +X = butt -> tip, local -Y = reel & guides) ----
  const rodGroup = markNamedPart(makeGroup('rod_assembly'));
  rodGroup.position.set(L.buttX, L.buttY, 0);
  rodGroup.rotation.z = L.rodPitchRad;
  animGroup.add(rodGroup);

  const evalBlankY = (xVal) => {
    const u = Math.max(0, Math.min(1, (xVal - 0.44 * S) / Math.max(0.1 * S, L.rodLen - 0.44 * S)));
    const flexU = Math.max(0, (u - 0.45) / 0.55);
    return -L.tipDroop * flexU * flexU;
  };
  const evalBlankR = (xVal) => {
    const u = Math.max(0, Math.min(1, (xVal - 0.44 * S) / Math.max(0.1 * S, L.rodLen - 0.44 * S)));
    return L.rBlankBase + (L.rBlankTip - L.rBlankBase) * Math.pow(u, 0.85);
  };

  // Fighting butt cap (watertight lathe rotated so +Y -> +X)
  const buttCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [L.rGrip * 0.72, -0.010 * S],
    [L.rGrip * 1.12, 0.004 * S],
    [L.rGrip * 1.14, 0.026 * S],
    [L.rGrip * 0.96, 0.036 * S],
    [0, 0.036 * S]
  ], 16), 0.10);
  const buttCap = markNamedPart(makeMesh('rod_butt_cap', buttCapGeo, matDarkMetal));
  buttCap.rotation.z = -Math.PI * 0.5;
  rodGroup.add(buttCap);
  buttCapGeo.dispose();

  // Rear cork grip
  const rearCorkGeo = makeLatheProfile([
    [0, 0.032 * S],
    [L.rGrip * 0.96, 0.032 * S],
    [L.rGrip * 1.04, 0.085 * S],
    [L.rGrip * 0.94, 0.145 * S],
    [L.rGrip * 1.00, 0.215 * S],
    [0, 0.215 * S]
  ], 18);
  const rearCork = markNamedPart(makeMesh('rod_rear_cork_grip', rearCorkGeo, matCork));
  rearCork.rotation.z = -Math.PI * 0.5;
  rodGroup.add(rearCork);
  rearCorkGeo.dispose();

  // Sculpted reel seat & knurled locking nut
  const reelSeatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.212 * S],
    [L.rGrip * 1.06, 0.214 * S],
    [L.rGrip * 1.06, 0.232 * S],
    [L.rGrip * 0.86, 0.238 * S],
    [L.rGrip * 0.86, 0.342 * S],
    [L.rGrip * 1.08, 0.348 * S],
    [L.rGrip * 1.08, 0.372 * S],
    [0, 0.372 * S]
  ], 18), 0.10);
  const reelSeat = markNamedPart(makeMesh('rod_reel_seat', reelSeatGeo, matDarkMetal));
  reelSeat.rotation.z = -Math.PI * 0.5;
  rodGroup.add(reelSeat);
  reelSeatGeo.dispose();

  // Foregrip cork bolster
  const foreCorkGeo = makeLatheProfile([
    [0, 0.368 * S],
    [L.rGrip * 1.02, 0.370 * S],
    [L.rGrip * 1.06, 0.405 * S],
    [L.rGrip * 0.88, 0.448 * S],
    [0, 0.448 * S]
  ], 18);
  const foreCork = markNamedPart(makeMesh('rod_fore_cork_grip', foreCorkGeo, matCork));
  foreCork.rotation.z = -Math.PI * 0.5;
  rodGroup.add(foreCork);
  foreCorkGeo.dispose();

  // Brass winding checks / collars
  const collarRingGeo = new THREE.TorusGeometry(L.rGrip * 0.98, 0.0045 * S, 8, 16);
  for (const [ci, cx] of [0.034 * S, 0.214 * S, 0.368 * S, 0.446 * S].entries()) {
    const checkRing = makeMesh(`rod_winding_check_${ci + 1}`, collarRingGeo, matTrim);
    checkRing.position.set(cx, 0, 0);
    checkRing.rotation.y = Math.PI * 0.5;
    if (ci === 3) checkRing.scale.set(0.84, 0.84, 0.84);
    rodGroup.add(checkRing);
  }
  collarRingGeo.dispose();

  // Tapered flexible rod blank
  const blankPts = [];
  const blankRadii = [];
  const blankSamples = 14;
  for (let i = 0; i <= blankSamples; i++) {
    const t = i / blankSamples;
    const bx = 0.43 * S + (L.rodLen - 0.43 * S) * t;
    blankPts.push([bx, evalBlankY(bx), 0]);
    blankRadii.push(evalBlankR(bx));
  }
  const blankGeo = makeTaperedTube(blankPts, blankRadii, 24, 12, { capEnds: true });
  const blankMesh = markNamedPart(makeMesh('rod_tapered_blank', blankGeo, matBlank));
  rodGroup.add(blankMesh);
  blankGeo.dispose();

  // Mid-rod ferrule collar
  const ferruleX = 0.44 * S + (L.rodLen - 0.44 * S) * 0.46;
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [evalBlankR(ferruleX) * 1.32, -0.020 * S],
    [evalBlankR(ferruleX) * 1.36, 0.0],
    [evalBlankR(ferruleX) * 1.24, 0.022 * S],
    [0, 0.022 * S]
  ], 14), 0.10);
  const ferruleMesh = markNamedPart(makeMesh('rod_ferrule_joint', ferruleGeo, matTrim));
  ferruleMesh.position.set(ferruleX, evalBlankY(ferruleX), 0);
  ferruleMesh.rotation.z = -Math.PI * 0.5;
  rodGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  // Stepped ceramic line guides along underside (-Y)
  const guideFracs = [0.22, 0.42, 0.62, 0.80, 1.0];
  const guideEyePts = [];
  for (let gi = 0; gi < guideFracs.length; gi++) {
    const frac = guideFracs[gi];
    const gx = 0.46 * S + (L.rodLen - 0.46 * S) * frac;
    const gy = evalBlankY(gx);
    const rHere = evalBlankR(gx);
    const rEye = (0.022 - 0.0125 * frac) * S;
    const dropY = rHere + rEye + (0.018 - 0.011 * frac) * S;
    const eyeY = gy - dropY;
    guideEyePts.push([gx, eyeY, 0]);

    const wrapGeo = new THREE.TorusGeometry(rHere * 1.12, 0.0028 * S, 6, 12);
    const wrapRing = makeMesh(`rod_guide_wrap_${gi + 1}`, wrapGeo, matTrim);
    wrapRing.position.set(gx, gy, 0);
    wrapRing.rotation.y = Math.PI * 0.5;
    rodGroup.add(wrapRing);
    wrapGeo.dispose();

    const outerRingGeo = new THREE.TorusGeometry(rEye, 0.0032 * S, 8, 14);
    const outerRing = makeMesh(`rod_guide_ring_${gi + 1}`, outerRingGeo, matTrim);
    outerRing.position.set(gx, eyeY, 0);
    outerRing.rotation.y = Math.PI * 0.5;
    rodGroup.add(outerRing);
    outerRingGeo.dispose();

    const innerRingGeo = new THREE.TorusGeometry(rEye * 0.78, 0.0022 * S, 6, 12);
    const innerRing = makeMesh(`rod_guide_ceramic_${gi + 1}`, innerRingGeo, matDarkMetal);
    innerRing.position.set(gx, eyeY, 0);
    innerRing.rotation.y = Math.PI * 0.5;
    rodGroup.add(innerRing);
    innerRingGeo.dispose();

    if (gi < guideFracs.length - 1) {
      for (const sx of [-1, 1]) {
        const leg = makeStrutBetween(
          `rod_guide_leg_${gi + 1}_${sx > 0 ? 'f' : 'b'}`,
          [gx + sx * 0.012 * S, gy - rHere * 0.35, 0],
          [gx, eyeY + rEye * 0.85, 0],
          [0.0024 * S, 0.0020 * S],
          matTrim,
          { embed: 0.004 * S, radialSeg: 6 }
        );
        rodGroup.add(leg);
      }
    } else {
      const tipBrace = makeStrutBetween(
        'rod_tiptop_brace',
        [gx - 0.008 * S, gy, 0],
        [gx, eyeY + rEye * 0.85, 0],
        [0.0026 * S, 0.0022 * S],
        matTrim,
        { embed: 0.004 * S, radialSeg: 6 }
      );
      rodGroup.add(tipBrace);
    }
  }

  // ---- 3. Chunky Mechanical Spinning Reel Assembly ----
  const reelGroup = markNamedPart(makeGroup('spinning_reel_assembly'));
  reelGroup.position.set(L.reelSeatX, -L.rGrip * 0.72, 0);
  rodGroup.add(reelGroup);

  // Reel mounting foot & curved stem
  const stemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.038 * S, 0.010 * S],
    [0.038 * S, 0.010 * S],
    [0.022 * S, -0.014 * S],
    [0.012 * S, -0.072 * S],
    [-0.016 * S, -0.072 * S],
    [-0.022 * S, -0.014 * S]
  ], 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
  const reelStem = markNamedPart(makeMesh('reel_mounting_stem', stemGeo, matReelBody));
  reelGroup.add(reelStem);
  stemGeo.dispose();

  // Gearbox housing
  const gearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.068 * S, 0.056 * S, 0.018 * S, 2, 2.4, 0.90), 0.12);
  const gearBox = markNamedPart(makeMesh('reel_gearbox_body', gearBoxGeo, matReelBody));
  gearBox.position.set(-0.008 * S, -0.092 * S, 0);
  reelGroup.add(gearBox);
  gearBoxGeo.dispose();

  // Rear drag dial (detail for back_34)
  const dragKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [0.016 * S, -0.020 * S],
    [0.021 * S, -0.004 * S],
    [0.024 * S, 0.012 * S],
    [0, 0.014 * S]
  ], 14), 0.10);
  const dragKnob = markNamedPart(makeMesh('reel_rear_drag_knob', dragKnobGeo, matDarkMetal));
  dragKnob.position.set(-0.062 * S, -0.092 * S, 0);
  dragKnob.rotation.z = -Math.PI * 0.5;
  reelGroup.add(dragKnob);
  dragKnobGeo.dispose();

  // Circular reel emblem decal on gearbox side
  const reelBadgeMat = makeCanvasDecal('mat_reel_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2A36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RK', w * 0.5, h * 0.52, w * 0.64);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.24, metalness: 0.45 });
  mountSurfaceDecal('reel_side_badge', gearBox, reelBadgeMat, [0.036 * S, 0.036 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: reelGroup
  });

  // Articulated Spool Pivot
  const spoolPivot = markNamedPart(mountPivotAtLocal('reel_spool_pivot', reelGroup, [0.056 * S, -0.088 * S, 0], {
    role: 'reel_spool', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
  }));

  const spoolGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.032 * S],
    [L.rSpool * 1.06, -0.030 * S],
    [L.rSpool * 1.06, -0.020 * S],
    [L.rSpool * 0.68, -0.016 * S],
    [L.rSpool * 0.68, 0.024 * S],
    [L.rSpool * 1.04, 0.028 * S],
    [L.rSpool * 1.04, 0.036 * S],
    [0.016 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 20), 0.14);
  const spoolMesh = markNamedPart(makeMesh('reel_machined_spool', spoolGeo, matTrim));
  spoolMesh.rotation.z = -Math.PI * 0.5;
  spoolPivot.add(spoolMesh);
  spoolGeo.dispose();

  // Wound braided line core inside spool arbor
  const lineCoreGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rSpool * 0.92, -0.016 * S],
    [L.rSpool * 0.94, 0.004 * S],
    [L.rSpool * 0.92, 0.024 * S],
    [0, 0.026 * S]
  ], 18);
  const lineCore = makeMesh('reel_spooled_line', lineCoreGeo, matLine);
  lineCore.rotation.z = -Math.PI * 0.5;
  spoolPivot.add(lineCore);
  lineCoreGeo.dispose();

  // Rotor cup & twin bail arms
  const rotorCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S],
    [L.rSpool * 1.18, -0.016 * S],
    [L.rSpool * 1.24, 0.006 * S],
    [L.rSpool * 1.14, 0.010 * S],
    [0, 0.006 * S]
  ], 18), 0.10);
  const rotorCup = markNamedPart(makeMesh('reel_rotor_cup', rotorCupGeo, matDarkMetal));
  rotorCup.position.set(0.032 * S, -0.088 * S, 0);
  rotorCup.rotation.z = -Math.PI * 0.5;
  reelGroup.add(rotorCup);
  rotorCupGeo.dispose();

  for (const sz of [-1, 1]) {
    const rotorArm = makeStrutBetween(
      `reel_rotor_arm_${sz > 0 ? 'f' : 'b'}`,
      [0.030 * S, -0.088 * S, sz * L.rSpool * 1.12],
      [0.072 * S, -0.088 * S, sz * L.rSpool * 1.18],
      [0.0065 * S, 0.0055 * S],
      matReelBody,
      { embed: 0.005 * S, radialSeg: 8 }
    );
    reelGroup.add(rotorArm);
  }

  // Articulated Bail Arm Pivot
  const bailPivot = markNamedPart(mountPivotAtLocal('reel_bail_pivot', reelGroup, [0.072 * S, -0.088 * S, 0], {
    role: 'bail_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-75, 0] }
  }));
  const bailWireGeo = makeTaperedTube([
    [0, 0, L.rSpool * 1.18],
    [0.022 * S, L.rSpool * 0.85, L.rSpool * 0.88],
    [0.028 * S, L.rSpool * 1.18, 0],
    [0.022 * S, L.rSpool * 0.85, -L.rSpool * 0.88],
    [0, 0, -L.rSpool * 1.18]
  ], 0.0032 * S, 16, 8, { capEnds: true });
  bailPivot.add(makeMesh('reel_bail_wire', bailWireGeo, matTrim));
  bailWireGeo.dispose();

  // Articulated Crank Handle Pivot (+Z side of gearbox)
  const crankPivot = markNamedPart(mountPivotAtLocal('reel_crank_pivot', reelGroup, [-0.006 * S, -0.094 * S, 0.032 * S], {
    role: 'crank_handle', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
  }));
  const crankOffset = makeOffsetGroup(crankPivot, 'reel_crank_offset', { rot: [0, 0, -0.45] });

  const crankShaft = makeStrutBetween('reel_crank_shaft', [0, 0, -0.008 * S], [0, 0, 0.022 * S], 0.007 * S, matTrim, { embed: 0.004 * S, radialSeg: 8 });
  crankOffset.add(crankShaft);

  const crankArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.009 * S, -0.008 * S],
    [0.009 * S, -0.008 * S],
    [0.007 * S, -0.068 * S],
    [-0.007 * S, -0.068 * S]
  ], 0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }), 0.12);
  const crankArm = markNamedPart(makeMesh('reel_crank_arm', crankArmGeo, matTrim));
  crankArm.position.set(0, 0, 0.022 * S);
  crankOffset.add(crankArm);
  crankArmGeo.dispose();

  const crankKnobGeo = makeLatheProfile([
    [0, 0],
    [0.006 * S, 0.002 * S],
    [0.013 * S, 0.014 * S],
    [0.015 * S, 0.034 * S],
    [0.010 * S, 0.044 * S],
    [0, 0.045 * S]
  ], 14);
  const crankKnob = markNamedPart(makeMesh('reel_crank_knob', crankKnobGeo, matCork));
  crankKnob.position.set(0, -0.064 * S, 0.022 * S);
  crankKnob.rotation.x = Math.PI * 0.5;
  crankOffset.add(crankKnob);
  crankKnobGeo.dispose();

  // ---- 4. Fishing Line & Glowing Bobber Rig (structure toggle) ----
  const tipLocal = guideEyePts[guideEyePts.length - 1];
  const tipWorldX = L.buttX + tipLocal[0] * L.cosP - tipLocal[1] * L.sinP;
  const tipWorldY = L.buttY + tipLocal[0] * L.sinP + tipLocal[1] * L.cosP;

  if (hasBobberRig) {
    const lineAlongRodPts = [
      [L.reelSeatX + 0.072 * S, -L.rGrip * 0.72 - 0.056 * S, 0],
      ...guideEyePts
    ];
    const tautLineGeo = makeTaperedTube(lineAlongRodPts, 0.0018 * S, 20, 6, { capEnds: true });
    rodGroup.add(makeMesh('fishing_line_guided', tautLineGeo, matLine, false));
    tautLineGeo.dispose();

    const dropLen = Math.min(0.46 * S, Math.max(0.24 * S, tipWorldY - 0.24 * S));
    const linePivot = markNamedPart(makeBonePivot('line_pivot', animGroup, [tipWorldX, tipWorldY, 0], {
      role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
      limitsDeg: { x: [-35, 35], z: [-35, 35] }
    }));
    const hangLine = makeSkinnedTube('fishing_line_drop', [
      [0, 0, 0],
      [0.004 * S, -dropLen * 0.35, 0.005 * S],
      [0.006 * S, -dropLen * 0.70, 0.008 * S],
      [0.005 * S, -dropLen, 0.006 * S]
    ], 0.0018 * S, matLine, {
      boneCount: 3, bonePrefix: 'line', parent: linePivot, radialSeg: 6, shadow: false
    });
    for (const b of hangLine.bones) {
      registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-28, 28], z: [-28, 28] } });
    }

    const bobberHost = markNamedPart(makeGroup('bobber_rig_group'));
    bobberHost.position.set(hangLine.tipLocalPos[0], hangLine.tipLocalPos[1], hangLine.tipLocalPos[2]);
    hangLine.tipBone.add(bobberHost);

    // Top red dome of vinyl bobber
    const bobTopGeo = makeLatheProfile([
      [0, 0],
      [L.rBobber, 0],
      [L.rBobber * 0.96, L.rBobber * 0.42],
      [L.rBobber * 0.70, L.rBobber * 0.80],
      [L.rBobber * 0.26, L.rBobber * 1.02],
      [0, L.rBobber * 1.04]
    ], 16);
    bobberHost.add(markNamedPart(makeMesh('bobber_upper_dome', bobTopGeo, matBobberTop)));
    bobTopGeo.dispose();

    // Bottom cream dome of vinyl bobber
    const bobBotGeo = makeLatheProfile([
      [0, -L.rBobber * 1.04],
      [L.rBobber * 0.26, -L.rBobber * 1.02],
      [L.rBobber * 0.70, -L.rBobber * 0.80],
      [L.rBobber * 0.96, -L.rBobber * 0.42],
      [L.rBobber, 0],
      [0, 0]
    ], 16);
    bobberHost.add(makeMesh('bobber_lower_dome', bobBotGeo, matBobberBot));
    bobBotGeo.dispose();

    // Glowing night-fishing lightstick tip
    const glowTipGeo = makeLatheProfile([
      [0, L.rBobber * 0.95],
      [0.0055 * S, L.rBobber * 0.98],
      [0.0052 * S, L.rBobber * 1.85],
      [0.0025 * S, L.rBobber * 2.02],
      [0, L.rBobber * 2.04]
    ], 12);
    bobberHost.add(markNamedPart(makeMesh('bobber_night_lightstick', glowTipGeo, matGlow, false)));
    glowTipGeo.dispose();

    // Brass swivel & small curved spoon lure underneath
    const swivelGeo = new THREE.TorusGeometry(0.008 * S, 0.0024 * S, 6, 12);
    const swivel = makeMesh('bobber_brass_swivel', swivelGeo, matTrim);
    swivel.position.set(0, -L.rBobber * 1.24, 0);
    bobberHost.add(swivel);
    swivelGeo.dispose();

    const spoonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0.018 * S],
      [0.011 * S, 0.002 * S],
      [0.008 * S, -0.022 * S],
      [0, -0.032 * S],
      [-0.008 * S, -0.022 * S],
      [-0.011 * S, 0.002 * S]
    ], 0.005 * S, 0.0018 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }), 0.14);
    const spoon = markNamedPart(makeMesh('bobber_spoon_lure', spoonGeo, matTrim));
    spoon.position.set(0, -L.rBobber * 1.24 - 0.026 * S, 0);
    bobberHost.add(spoon);
    spoonGeo.dispose();
  }

  // ---- 5. Optional Pocket Tackle Tin & Spare Line Spool on Plinth ----
  if (hasTackleAccessory) {
    const tinX = L.plinthW * 0.5 - 0.125 * S;
    const tinZ = 0.045 * S;
    const tinW = 0.135 * S;
    const tinH = 0.044 * S;
    const tinD = 0.095 * S;

    const tinGeo = bakeConvexEdgeHighlight(makeRoundedBox(tinW, tinH, tinD, 0.010 * S, 2, 2.5), 0.10);
    const tinMesh = markNamedPart(makeMesh('stand_pocket_tackle_tin', tinGeo, matTin));
    tinMesh.position.set(tinX, L.plinthTopY + tinH * 0.5 - 0.004 * S, tinZ);
    tinMesh.rotation.y = -0.18;
    animGroup.add(tinMesh);
    tinGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.5));
    const clasp = makeMesh('tackle_tin_clasp', claspGeo, matTrim);
    clasp.position.set(tinX - Math.sin(-0.18) * (tinD * 0.5 + 0.003 * S), L.plinthTopY + tinH * 0.54, tinZ + Math.cos(-0.18) * (tinD * 0.5 + 0.003 * S));
    clasp.rotation.y = -0.18;
    animGroup.add(clasp);
    claspGeo.dispose();

    const spareSpoolGeo = makeLatheProfile([
      [0, 0],
      [0.032 * S, 0.001 * S],
      [0.032 * S, 0.006 * S],
      [0.024 * S, 0.008 * S],
      [0.024 * S, 0.024 * S],
      [0.032 * S, 0.026 * S],
      [0.032 * S, 0.031 * S],
      [0, 0.032 * S]
    ], 16);
    const spareSpool = markNamedPart(makeMesh('stand_spare_line_spool', spareSpoolGeo, matLine));
    spareSpool.position.set(tinX - 0.015 * S, L.plinthTopY - 0.003 * S, -0.068 * S);
    animGroup.add(spareSpool);
    spareSpoolGeo.dispose();
  }

  rivetGeo.dispose();

  // ---- 6. Strongly-Bound Sockets & Analytical Colliders ----
  addSocket('grip', rodGroup, [L.reelSeatX, 0, 0], [0, 0, -Math.PI * 0.5], { provides: 'tool' });
  addSocket('tip_fx', animGroup, [tipWorldX, tipWorldY, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });
  addSocket('top_stack', animGroup, [L.plinthW * 0.28, L.plinthTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

  addAutoCollider(plinthMesh, { name: 'col_stand_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
  addCollider({
    name: 'col_rod_shaft',
    type: 'capsule',
    parentNode: rodGroup,
    center: [L.rodLen * 0.5, -0.02 * S, 0],
    rot: [0, 0, Math.PI * 0.5],
    radius: 0.075 * S,
    height: L.rodLen,
    layer: 'equipment'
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