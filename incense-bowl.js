// Asset: incense_bowl | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Ceremonial tripod incense bowl (censer) with hinged pierced dome lid, glowing ember core, and optional carved altar stand.

export const meta = {
  id: 'incense_bowl',
  name: 'Ceremonial Incense Bowl',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'openable_container', 'ambient_light_source', 'customizable_colorway'],
  sceneTags: ['incense', 'censer', 'bowl', 'temple', 'ritual', 'lamp', 'brazier', 'east_asian'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow censer cavity above ash bed for incense cones, ember VFX, or ritual offerings',
    top_stack: 'Crown finial center on hinged lid for smoke VFX emitter or small ritual ornaments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_bronze',
      options: ['aged_bronze', 'celadon_jade', 'cinnabar_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.56,
      step: 0.04
    },
    hasCarvedStand: {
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
      label: 'Aged Bronze Temple Censer',
      values: { colorway: 'aged_bronze', accentColor: '', bowlDiameter: 0.44, hasCarvedStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Celadon Tea Burner',
      values: { colorway: 'celadon_jade', accentColor: '', bowlDiameter: 0.36, hasCarvedStand: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cinnabar Imperial Censer',
      values: { colorway: 'cinnabar_gold', accentColor: '', bowlDiameter: 0.56, hasCarvedStand: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ember Vigil Censer',
      values: { colorway: 'aged_bronze', accentColor: '#FF9E2C', bowlDiameter: 0.48, hasCarvedStand: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Jade Open Censer',
      values: { colorway: 'celadon_jade', accentColor: '#00E5FF', bowlDiameter: 0.52, hasCarvedStand: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'temple_stone_lantern',
    'lacquered_offering_tray',
    'carved_incense_stick_box',
    'brass_ritual_bell'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_bronze', 'celadon_jade', 'cinnabar_gold'], 'aged_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlDiameter = clamp(options.bowlDiameter, 0.36, 0.56, 0.44);
  const hasCarvedStand = options.hasCarvedStand !== undefined ? Boolean(options.hasCarvedStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlDiameter, hasCarvedStand, openAmount, nightMode, scale: scaleVal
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
    aged_bronze: {
      body: '#5D544A',
      brass: '#D4A24C',
      wood: '#5A3825',
      ash: '#D8D3C8',
      charcoal: '#2E3036',
      cord: '#B8343E',
      ember: '#FF7A24',
      bodyRough: 0.36,
      bodyMetal: 0.50,
      bodyHdrMetal: 0.84
    },
    celadon_jade: {
      body: '#7DA896',
      brass: '#D8B25C',
      wood: '#6B462C',
      ash: '#E2DED4',
      charcoal: '#34383F',
      cord: '#C9483B',
      ember: '#FF8F2B',
      bodyRough: 0.30,
      bodyMetal: 0.08,
      bodyHdrMetal: 0.14
    },
    cinnabar_gold: {
      body: '#9E312B',
      brass: '#E2B64A',
      wood: '#4A2B1D',
      ash: '#DDD7CB',
      charcoal: '#2A2C32',
      cord: '#D9A438',
      ember: '#FF6B1A',
      bodyRough: 0.32,
      bodyMetal: 0.14,
      bodyHdrMetal: 0.24
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_bronze;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rBowl = bowlDiameter * 0.5 * S;
  const rRim = rBowl * 0.84;
  const rInner = rRim * 0.80;
  const rFootBase = rBowl * 0.64;
  const standH = hasCarvedStand ? 0.068 * S : 0;
  const rStand = rBowl * 1.38;
  const legH = 0.095 * S;
  const bowlBotY = standH + legH - 0.018 * S;
  const bowlH = rBowl * 0.90;
  const rimY = bowlBotY + bowlH;
  const ashY = bowlBotY + bowlH * 0.54;
  const lidH = rRim * 0.66;
  const coneTipY = ashY + lidH * 0.44;
  const lidHingeY = rimY;
  const lidHingeZ = -(rRim + 0.010 * S);
  const lidCenterZ = rRim + 0.010 * S;
  const rStick = 0.0045 * S;

  const L = strictLayout({
    S, rBowl, rRim, rInner, rFootBase, standH, rStand, legH,
    bowlBotY, bowlH, rimY, ashY, lidH, coneTipY, lidHingeY, lidHingeZ, lidCenterZ, rStick
  });

  const matBody = makeMat('mat_bowl_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: pal.bodyHdrMetal,
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_wood_stand', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matAsh = makeMat('mat_ash_bed', 'stone_mineral', {
    color: pal.ash,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matCharcoal = makeMat('mat_charcoal', 'stone_mineral', {
    color: pal.charcoal,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matCord = makeMat('mat_cord_accent', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.80,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex,
    roughness: 0.22,
    metalness: 0.08,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matSmoke = makeMat('mat_smoke_wisp', 'glass_clear', {
    color: '#EDE7DC',
    roughness: 0.42,
    metalness: 0.0,
    transparent: true,
    opacity: 0.30,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_bronze;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_bowl_body) {
      matByName.mat_bowl_body.color.set(p.body);
      setBasePbr(matByName.mat_bowl_body, {
        roughness: p.bodyRough,
        metalness: p.bodyMetal,
        hdrMetalness: p.bodyHdrMetal
      });
    }
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_wood_stand) matByName.mat_wood_stand.color.set(p.wood);
    if (matByName.mat_ash_bed) matByName.mat_ash_bed.color.set(p.ash);
    if (matByName.mat_charcoal) matByName.mat_charcoal.color.set(p.charcoal);
    if (matByName.mat_cord_accent) matByName.mat_cord_accent.color.set(p.cord);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.35);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.65);
    }
  });

  const radialSeg = lodSeg(24, 14);

  if (hasCarvedStand) {
    const standPts = [
      [0, 0],
      [L.rStand * 0.94, 0],
      [L.rStand, 0.012 * S],
      [L.rStand * 0.96, 0.024 * S],
      [L.rStand * 0.89, 0.036 * S],
      [L.rStand * 0.97, 0.052 * S],
      [L.rStand * 0.95, L.standH],
      [0, L.standH]
    ];
    const standGeo = bakeConvexEdgeHighlight(makeLatheProfile(standPts, radialSeg));
    const standMesh = markNamedPart(makeMesh('carved_wood_stand', standGeo, matWood));
    animGroup.add(standMesh);
    standGeo.dispose();

    const inlayRing = makeMesh('stand_brass_inlay', new THREE.TorusGeometry(L.rStand * 0.86, 0.006 * S, 8, radialSeg), matBrass);
    inlayRing.rotation.x = Math.PI / 2;
    inlayRing.position.set(0, L.standH + 0.002 * S, 0);
    animGroup.add(inlayRing);

    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const stud = makeMesh(`stand_stud_${i + 1}`, studGeo, matBrass);
      stud.position.set(Math.cos(a) * L.rStand * 0.955, L.standH * 0.74, Math.sin(a) * L.rStand * 0.955);
      animGroup.add(stud);
    }
    studGeo.dispose();

    const bundleAng = -0.78;
    const bundleDist = L.rFootBase + 0.088 * S;
    const bx = Math.cos(bundleAng) * bundleDist;
    const bz = Math.sin(bundleAng) * bundleDist;
    const bundleYaw = -bundleAng + Math.PI * 0.5;
    const bundleGroup = makeOffsetGroup(animGroup, 'incense_bundle_group', {
      rot: [0, bundleYaw, 0],
      pos: [bx, L.standH, bz]
    });

    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.014 * S, 0.058 * S, 0.006 * S, 2, 2.4));
    const trayMesh = markNamedPart(makeMesh('incense_rest_tray', trayGeo, matBody));
    trayMesh.position.set(0, 0.006 * S, 0);
    bundleGroup.add(trayMesh);
    trayGeo.dispose();

    const stickGeo = new THREE.CylinderGeometry(L.rStick, L.rStick, 0.145 * S, 6);
    stickGeo.rotateZ(Math.PI / 2);
    const stickOffsets = [
      [0.015 * S, -L.rStick * 1.15],
      [0.015 * S, 0],
      [0.015 * S, L.rStick * 1.15],
      [0.015 * S + L.rStick * 1.75, -L.rStick * 0.58],
      [0.015 * S + L.rStick * 1.75, L.rStick * 0.58]
    ];
    for (const [si, [sy, sz]] of stickOffsets.entries()) {
      const stick = makeMesh(`incense_stick_${si + 1}`, stickGeo, matWood);
      stick.position.set(0, sy, sz);
      bundleGroup.add(stick);
    }
    stickGeo.dispose();

    const wrapPts = [];
    for (let wi = 0; wi < 12; wi++) {
      const wa = (wi / 12) * Math.PI * 2;
      wrapPts.push([0, 0.020 * S + Math.sin(wa) * 0.011 * S, Math.cos(wa) * 0.015 * S]);
    }
    const wrapGeo = makeTaperedTube(wrapPts, 0.004 * S, 14, 6, { closed: true, profile: 'strap', aspect: 2.2 });
    const wrapMesh = makeMesh('incense_bundle_tie', wrapGeo, matCord);
    bundleGroup.add(wrapMesh);
    wrapGeo.dispose();
  }

  const legAngles = [Math.PI / 6, (5 * Math.PI) / 6, -Math.PI / 2];
  const pawGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.036 * S, 0.012 * S],
    [0.028 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 12));
  const collarGeo = new THREE.TorusGeometry(0.027 * S, 0.008 * S, 8, 12);
  collarGeo.rotateX(Math.PI / 2);

  for (const [li, ang] of legAngles.entries()) {
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const legPts = [
      [cx * L.rFootBase, L.standH + 0.012 * S, cz * L.rFootBase],
      [cx * (L.rFootBase + 0.016 * S), L.standH + L.legH * 0.42, cz * (L.rFootBase + 0.016 * S)],
      [cx * (L.rFootBase + 0.008 * S), L.standH + L.legH * 0.78, cz * (L.rFootBase + 0.008 * S)],
      [cx * (L.rFootBase - 0.020 * S), L.bowlBotY + 0.042 * S, cz * (L.rFootBase - 0.020 * S)]
    ];
    const legGeo = makeTaperedTube(legPts, [0.022 * S, 0.026 * S, 0.031 * S, 0.028 * S], 10, 8);
    const legMesh = markNamedPart(makeMesh(`tripod_leg_${li + 1}`, legGeo, matBody));
    animGroup.add(legMesh);
    legGeo.dispose();

    const paw = makeMesh(`tripod_paw_${li + 1}`, pawGeo, matBrass);
    paw.position.set(cx * L.rFootBase, L.standH, cz * L.rFootBase);
    animGroup.add(paw);

    const collar = makeMesh(`tripod_collar_${li + 1}`, collarGeo, matBrass);
    collar.position.set(cx * (L.rFootBase + 0.008 * S), L.standH + L.legH * 0.76, cz * (L.rFootBase + 0.008 * S));
    animGroup.add(collar);
  }
  pawGeo.dispose();
  collarGeo.dispose();

  const bowlProfile = [
    [0, L.bowlBotY],
    [L.rBowl * 0.56, L.bowlBotY + 0.008 * S],
    [L.rBowl * 0.86, L.bowlBotY + L.bowlH * 0.18],
    [L.rBowl, L.bowlBotY + L.bowlH * 0.46],
    [L.rBowl * 0.96, L.bowlBotY + L.bowlH * 0.72],
    [L.rBowl * 0.82, L.bowlBotY + L.bowlH * 0.87],
    [L.rRim, L.rimY - 0.012 * S],
    [L.rRim, L.rimY],
    [L.rInner + 0.008 * S, L.rimY],
    [L.rInner, L.rimY - 0.014 * S],
    [L.rInner * 0.96, L.bowlBotY + L.bowlH * 0.36],
    [L.rInner * 0.70, L.bowlBotY + 0.036 * S],
    [0, L.bowlBotY + 0.032 * S]
  ];
  const bowlGeo = makeLatheProfile(bowlProfile, radialSeg);
  const bowlMesh = markNamedPart(makeMesh('incense_bowl_body', bowlGeo, matBody));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const waistBand = makeMesh('bowl_waist_band', new THREE.TorusGeometry(L.rBowl + 0.005 * S, 0.010 * S, 8, radialSeg), matBrass);
  waistBand.rotation.x = Math.PI / 2;
  waistBand.position.set(0, L.bowlBotY + L.bowlH * 0.48, 0);
  animGroup.add(waistBand);

  const rimCollar = makeMesh('bowl_rim_collar', new THREE.TorusGeometry(L.rRim + 0.002 * S, 0.009 * S, 8, radialSeg), matBrass);
  rimCollar.rotation.x = Math.PI / 2;
  rimCollar.position.set(0, L.rimY - 0.006 * S, 0);
  animGroup.add(rimCollar);

  const bellyStudGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const stud = makeMesh(`bowl_waist_stud_${i + 1}`, bellyStudGeo, matBrass);
    stud.position.set(Math.cos(a) * (L.rBowl + 0.010 * S), L.bowlBotY + L.bowlH * 0.48, Math.sin(a) * (L.rBowl + 0.010 * S));
    animGroup.add(stud);
  }
  bellyStudGeo.dispose();

  const matMedallion = makeCanvasDecal('mat_censer_medallion', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: '#3A2E24',
      primaryColor: '#D4A24C',
      accentColor: '#F6D57A'
    });
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.45 });

  mountSurfaceDecal('bowl_front_medallion', bowlMesh, matMedallion, [L.rBowl * 0.46, L.rBowl * 0.46], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('bowl_back_medallion', bowlMesh, matMedallion, [L.rBowl * 0.46, L.rBowl * 0.46], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const escGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.044 * S, 0.007 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const earPts = [
      [sx * (L.rBowl * 0.84), L.bowlBotY + L.bowlH * 0.56, 0],
      [sx * (L.rBowl + 0.044 * S), L.bowlBotY + L.bowlH * 0.64, 0],
      [sx * (L.rBowl + 0.056 * S), L.rimY + 0.016 * S, 0],
      [sx * (L.rBowl + 0.024 * S), L.rimY + 0.046 * S, 0],
      [sx * (L.rRim - 0.010 * S), L.rimY - 0.008 * S, 0]
    ];
    const earGeo = makeTaperedTube(earPts, [0.015 * S, 0.017 * S, 0.018 * S, 0.016 * S, 0.014 * S], 12, 8, {
      profile: 'd_trim',
      normalHint: [0, 0, 1]
    });
    const earMesh = markNamedPart(makeMesh(`handle_ear_${tag}`, earGeo, matBrass));
    animGroup.add(earMesh);
    earGeo.dispose();

    const esc = makeMesh(`handle_escutcheon_${tag}`, escGeo, matBrass);
    esc.position.set(sx * (L.rBowl * 0.94), L.bowlBotY + L.bowlH * 0.56, 0);
    animGroup.add(esc);

    const hangRing = makeMesh(`handle_ring_${tag}`, new THREE.TorusGeometry(0.030 * S, 0.007 * S, 8, 14), matBrass);
    hangRing.rotation.y = Math.PI / 2;
    hangRing.position.set(sx * (L.rBowl + 0.046 * S), L.bowlBotY + L.bowlH * 0.48, 0);
    animGroup.add(hangRing);
  }
  escGeo.dispose();

  const tasselPts = [
    [L.rBowl + 0.046 * S, L.bowlBotY + L.bowlH * 0.42, 0],
    [L.rBowl + 0.054 * S, L.bowlBotY + L.bowlH * 0.24, 0.008 * S],
    [L.rBowl + 0.050 * S, L.bowlBotY + L.bowlH * 0.06, 0.014 * S]
  ];
  const tasselGeo = makeTaperedTube(tasselPts, [0.009 * S, 0.013 * S, 0.017 * S], 8, 8);
  const tasselMesh = markNamedPart(makeMesh('handle_silk_tassel', tasselGeo, matCord));
  animGroup.add(tasselMesh);
  tasselGeo.dispose();

  const ashGeo = makeSmoothBlob(L.rInner * 0.94, {
    wSeg: 14, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 11
  });
  const ashMesh = markNamedPart(makeMesh('incense_ash_mound', ashGeo, matAsh));
  ashMesh.position.set(0, L.ashY, 0);
  animGroup.add(ashMesh);
  ashGeo.dispose();

  const coneH = L.coneTipY - (L.ashY + 0.012 * S);
  const coneGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.028 * S, coneH * 0.28],
    [0.021 * S, coneH * 0.56],
    [0.013 * S, coneH * 0.82],
    [0.006 * S, coneH],
    [0, coneH]
  ], 14);
  const coneMesh = markNamedPart(makeMesh('incense_cone', coneGeo, matCharcoal));
  coneMesh.position.set(0, L.ashY + 0.012 * S, 0);
  animGroup.add(coneMesh);
  coneGeo.dispose();

  const tipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const coneTip = makeMesh('incense_cone_ember', tipGeo, matEmber, false);
  coneTip.position.set(0, L.coneTipY + 0.002 * S, 0);
  animGroup.add(coneTip);
  tipGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.016 * S, 0)));
  const emberCoords = [
    [-0.052, 0.016, 0.036],
    [0.056, 0.014, 0.028],
    [-0.036, 0.015, -0.050],
    [0.044, 0.015, -0.044],
    [0.004, 0.017, 0.060]
  ];
  for (const [ei, [ex, ey, ez]] of emberCoords.entries()) {
    const coal = makeMesh(`ember_coal_${ei + 1}`, emberGeo, matEmber, false);
    coal.position.set(ex * S, L.ashY + ey * S, ez * S);
    coal.rotation.set(0.4 * ei, 0.9 * ei, 0.25 * ei);
    animGroup.add(coal);
  }
  emberGeo.dispose();

  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const hingeBase = makeMesh('lid_hinge_knuckle_base', hingeBaseGeo, matBrass);
  hingeBase.position.set(0, L.lidHingeY - 0.012 * S, L.lidHingeZ);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.076 * S, 8);
  hingePinGeo.rotateZ(Math.PI / 2);
  const hingePin = makeMesh('lid_hinge_pin', hingePinGeo, matBrass);
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const hingeLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  const hingeLid = makeMesh('lid_hinge_knuckle_top', hingeLidGeo, matBrass);
  hingeLid.position.set(0, 0.012 * S, 0.006 * S);
  lidOffset.add(hingeLid);
  hingeLidGeo.dispose();

  const lidDomePts = [
    [L.rRim * 0.99, 0.004 * S],
    [L.rRim * 1.01, 0.018 * S],
    [L.rRim * 0.92, L.lidH * 0.28],
    [L.rRim * 0.72, L.lidH * 0.62],
    [L.rRim * 0.44, L.lidH * 0.86],
    [L.rRim * 0.24, L.lidH],
    [0, L.lidH],
    [0, L.lidH - 0.020 * S],
    [L.rRim * 0.36, L.lidH * 0.78],
    [L.rRim * 0.64, L.lidH * 0.54],
    [L.rRim * 0.84, L.lidH * 0.22],
    [L.rRim * 0.89, 0.004 * S],
    [L.rRim * 0.99, 0.004 * S]
  ];
  const lidDomeGeo = makeLatheProfile(lidDomePts, radialSeg);
  const lidDomeMesh = markNamedPart(makeMesh('lid_pierced_dome', lidDomeGeo, matBody));
  lidDomeMesh.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidDomeMesh);
  lidDomeGeo.dispose();

  const lidRimRing = makeMesh('lid_brass_rim', new THREE.TorusGeometry(L.rRim * 1.005, 0.009 * S, 8, radialSeg), matBrass);
  lidRimRing.rotation.x = Math.PI / 2;
  lidRimRing.position.set(0, 0.010 * S, L.lidCenterZ);
  lidOffset.add(lidRimRing);

  const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.024 * S, 0.012 * S, 0.005 * S, 1, 2.4));
  for (let vi = 0; vi < 6; vi++) {
    const a = (vi / 6) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const ribPts = [
      [ca * L.rRim * 0.98, 0.012 * S, L.lidCenterZ + sa * L.rRim * 0.98],
      [ca * L.rRim * 0.82, L.lidH * 0.44, L.lidCenterZ + sa * L.rRim * 0.82],
      [ca * L.rRim * 0.48, L.lidH * 0.84, L.lidCenterZ + sa * L.rRim * 0.48],
      [ca * L.rRim * 0.22, L.lidH + 0.004 * S, L.lidCenterZ + sa * L.rRim * 0.22]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.009 * S, 0.008 * S, 0.007 * S, 0.006 * S], 8, 6);
    const ribMesh = makeMesh(`lid_dome_rib_${vi + 1}`, ribGeo, matBrass);
    lidOffset.add(ribMesh);
    ribGeo.dispose();

    const va = a + Math.PI / 6;
    const vent = makeMesh(`lid_vent_glow_${vi + 1}`, ventGeo, matEmber, false);
    vent.position.set(
      Math.cos(va) * L.rRim * 0.78,
      L.lidH * 0.48,
      L.lidCenterZ + Math.sin(va) * L.rRim * 0.78
    );
    vent.rotation.set(-0.42, Math.atan2(Math.cos(va), Math.sin(va)), 0);
    lidOffset.add(vent);
  }
  ventGeo.dispose();

  const crownCollar = makeMesh('lid_crown_collar', new THREE.TorusGeometry(L.rRim * 0.23, 0.009 * S, 8, 16), matBrass);
  crownCollar.rotation.x = Math.PI / 2;
  crownCollar.position.set(0, L.lidH + 0.002 * S, L.lidCenterZ);
  lidOffset.add(crownCollar);

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.044 * S, 0.016 * S],
    [0.022 * S, 0.032 * S],
    [0.034 * S, 0.056 * S],
    [0.028 * S, 0.080 * S],
    [0.010 * S, 0.098 * S],
    [0, 0.106 * S]
  ], 16));
  const finialMesh = markNamedPart(makeMesh('lid_lotus_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.lidH, L.lidCenterZ);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  const thumbTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, 0.036 * S, 0.006 * S, 2, 2.4));
  const thumbTab = markNamedPart(makeMesh('lid_thumb_tab', thumbTabGeo, matBrass));
  thumbTab.position.set(0, 0.014 * S, L.lidCenterZ + L.rRim + 0.014 * S);
  lidOffset.add(thumbTab);
  thumbTabGeo.dispose();

  const smokeBaseY = openAmount > 0.15 ? L.coneTipY + 0.012 * S : L.rimY + L.lidH + 0.105 * S;
  const wispConfigs = [
    {
      name: 'incense_smoke_wisp_1',
      pts: [
        [0, smokeBaseY, 0],
        [0.022 * S, smokeBaseY + 0.075 * S, 0.014 * S],
        [-0.026 * S, smokeBaseY + 0.155 * S, -0.012 * S],
        [0.016 * S, smokeBaseY + 0.235 * S, 0.018 * S]
      ],
      radii: [0.008 * S, 0.015 * S, 0.019 * S, 0.006 * S]
    },
    {
      name: 'incense_smoke_wisp_2',
      pts: [
        [-0.010 * S, smokeBaseY + 0.018 * S, 0.008 * S],
        [-0.034 * S, smokeBaseY + 0.092 * S, -0.016 * S],
        [0.018 * S, smokeBaseY + 0.172 * S, 0.014 * S],
        [-0.012 * S, smokeBaseY + 0.220 * S, -0.010 * S]
      ],
      radii: [0.006 * S, 0.012 * S, 0.014 * S, 0.004 * S]
    }
  ];
  for (const cfg of wispConfigs) {
    const wGeo = makeTaperedTube(cfg.pts, cfg.radii, 12, 8);
    const wMesh = makeMesh(cfg.name, wGeo, matSmoke, false);
    wMesh.userData.allowFloat = true;
    animGroup.add(wMesh);
    wGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.ashY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.106 * S, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_incense_bowl_body',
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