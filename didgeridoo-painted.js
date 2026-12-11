// Asset: didgeridoo_painted | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted painted eucalyptus didgeridoo (yidaki) with beeswax mouthpiece, dot-art bands,
// hardwood stage cradle stand, and optional clapsticks + gooseneck stage mic kit.

export const meta = {
  id: 'didgeridoo_painted',
  name: 'Painted Didgeridoo',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'musical_instrument', 'stage_display', 'customizable_colorway'],
  sceneTags: ['didgeridoo', 'yidaki', 'instrument', 'music', 'stage', 'wood', 'painted', 'outback', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of hardwood stand plinth for small tuning gear or percussion props',
    front_entry: 'Front display anchor facing the stage audience',
    bell_fx: 'Acoustic bell mouth anchor for sound wave or stage VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ochre_outback',
      options: ['ochre_outback', 'twilight_indigo', 'sunburnt_eucalyptus']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.15,
      max: 1.65,
      step: 0.05
    },
    bandCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasStageKit: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ochre Outback Hero',
      values: { colorway: 'ochre_outback', accentColor: '', bodyLength: 1.38, bandCount: 4, hasStageKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Yidaki',
      values: { colorway: 'sunburnt_eucalyptus', accentColor: '', bodyLength: 1.15, bandCount: 2, hasStageKit: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Concert Bore',
      values: { colorway: 'ochre_outback', accentColor: '#FF9E2C', bodyLength: 1.65, bandCount: 6, hasStageKit: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Stage Spotlight Night',
      values: { colorway: 'twilight_indigo', accentColor: '#00E5FF', bodyLength: 1.42, bandCount: 5, hasStageKit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Indigo Display',
      values: { colorway: 'twilight_indigo', accentColor: '#FF9E2C', bodyLength: 1.50, bandCount: 3, hasStageKit: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'aboriginal_clapsticks_pair',
    'acoustic_djembe_drum',
    'stage_floor_monitor_wedge',
    'wooden_instrument_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ochre_outback', 'twilight_indigo', 'sunburnt_eucalyptus'], 'ochre_outback');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 1.15, 1.65, 1.38);
  const bandCount = clampInt(options.bandCount, 2, 6, 4);
  const hasStageKit = options.hasStageKit !== undefined ? Boolean(options.hasStageKit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, bandCount, hasStageKit, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    ochre_outback: {
      wood: '#7E4E2D', standWood: '#5E3B22', ochre: '#C95B2B', cream: '#F3E3C3',
      charcoal: '#2E2A28', wax: '#3D2A1A', hemp: '#C8A977', brass: '#D4A24C',
      leather: '#4E311E', glow: '#FF9E2C'
    },
    twilight_indigo: {
      wood: '#5A3E32', standWood: '#3A3236', ochre: '#2E5E8A', cream: '#EDE5D2',
      charcoal: '#252932', wax: '#2B221D', hemp: '#BFA582', brass: '#C7B07A',
      leather: '#3B2C28', glow: '#00E5FF'
    },
    sunburnt_eucalyptus: {
      wood: '#94623B', standWood: '#6B4628', ochre: '#B8422A', cream: '#FFF0D4',
      charcoal: '#362D27', wax: '#47301C', hemp: '#D6B786', brass: '#DDA84F',
      leather: '#5B3A24', glow: '#FFB84D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ochre_outback;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyLen = bodyLength * S;
  const rBell = 0.068 * S;
  const rMouth = 0.033 * S;
  const leanRad = 0.62;
  const footH = 0.022 * S;
  const plinthH = 0.048 * S;
  const plinthTopY = footH + plinthH;
  const plinthW = 0.44 * S;
  const plinthD = Math.max(0.58 * S, bodyLen * Math.sin(leanRad) * 0.72 + 0.16 * S);
  const bellY = plinthTopY + rBell * Math.sin(leanRad) + 0.048 * S;
  const bellZ = plinthD * 0.34;
  const sFront = bodyLen * 0.23;
  const sRear = bodyLen * 0.68;

  const L = strictLayout({
    S, bodyLen, rBell, rMouth, leanRad,
    footH, plinthH, plinthTopY, plinthW, plinthD,
    bellY, bellZ, sFront, sRear, bandCount, hasStageKit: hasStageKit ? 1 : 0
  });

  const evalShaftRadius = (s) => {
    const t = Math.max(0, Math.min(1, s / L.bodyLen));
    const wave = Math.sin(t * Math.PI * 5.0) * 0.0022 * S;
    return L.rBell + (L.rMouth - L.rBell) * Math.pow(t, 0.68) + wave;
  };
  const evalWorldCenter = (s) => [
    0,
    L.bellY + s * Math.cos(L.leanRad),
    L.bellZ - s * Math.sin(L.leanRad)
  ];

  const matWood = makeMat('mat_didge_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matStandWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.standWood, roughness: 0.68, metalness: 0.03, aoMode: 'warm'
  });
  const matOchre = makeMat('mat_paint_ochre', 'primary_surface', {
    color: pal.ochre, roughness: 0.85, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
  });
  const matCream = makeMat('mat_paint_cream', 'secondary_trim', {
    color: pal.cream, roughness: 0.86, metalness: 0.02, aoMode: 'warm'
  });
  const matCharcoal = makeMat('mat_paint_charcoal', 'secondary_trim', {
    color: pal.charcoal, roughness: 0.88, metalness: 0.02
  });
  const matWax = makeMat('mat_beeswax_mouth', 'organic_skin', {
    color: pal.wax, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
  });
  const matHemp = makeMat('mat_hemp_lash', 'cloth_accent', {
    color: pal.hemp, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_cradle_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather'
  });
  const matBrass = makeMat('mat_stage_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_stage_rubber', 'secondary_trim', {
    color: '#2A2E35', roughness: 0.86, metalness: 0.03, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_stage_uplight', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matDotArtWrap = makeCanvasDecal('mat_didge_dot_art', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.charcoal;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = pal.ochre;
    ctx2d.fillRect(0, 14, w, 34);
    ctx2d.fillRect(0, h - 48, w, 34);

    ctx2d.strokeStyle = pal.cream;
    ctx2d.lineWidth = 4;
    for (const yLine of [14, 48, h - 48, h - 14]) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, yLine);
      ctx2d.lineTo(w, yLine);
      ctx2d.stroke();
    }

    const centers = [w * 0.17, w * 0.5, w * 0.83];
    for (const cx of centers) {
      const cy = h * 0.5;
      const ringSpecs = [
        [44, pal.ochre, 22, 4.2],
        [31, pal.cream, 16, 3.8],
        [18, glowHex, 10, 3.6]
      ];
      for (const [rad, col, count, dotR] of ringSpecs) {
        ctx2d.fillStyle = col;
        for (let i = 0; i < count; i++) {
          const a = (i / count) * Math.PI * 2;
          ctx2d.beginPath();
          ctx2d.arc(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, dotR, 0, Math.PI * 2);
          ctx2d.fill();
        }
      }
      ctx2d.fillStyle = pal.cream;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 6.5, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = pal.cream;
    for (let x = 10; x < w; x += 18) {
      ctx2d.beginPath();
      ctx2d.arc(x, 31, 3.5, 0, Math.PI * 2);
      ctx2d.arc(x, h - 31, 3.5, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.ochre;
    for (let x = 14; x < w; x += 22) {
      const waveY = h * 0.5 + Math.sin((x / w) * Math.PI * 6) * 52;
      ctx2d.beginPath();
      ctx2d.arc(x, waveY, 3.0, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 512, height: 256, roughness: 0.82, metalness: 0.02, transparent: false });

  const matPlaqueDecal = makeCanvasDecal('mat_stage_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6BD68';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7E7C2';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('YIDAKI · DIDGERIDOO', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('HAND-PAINTED EUCALYPTUS', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ochre_outback;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_didge_wood) matByName.mat_didge_wood.color.set(p.wood);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.standWood);
    if (matByName.mat_paint_ochre) matByName.mat_paint_ochre.color.set(p.ochre);
    if (matByName.mat_paint_cream) matByName.mat_paint_cream.color.set(p.cream);
    if (matByName.mat_paint_charcoal) matByName.mat_paint_charcoal.color.set(p.charcoal);
    if (matByName.mat_beeswax_mouth) matByName.mat_beeswax_mouth.color.set(p.wax);
    if (matByName.mat_hemp_lash) matByName.mat_hemp_lash.color.set(p.hemp);
    if (matByName.mat_stage_brass) matByName.mat_stage_brass.color.set(p.brass);
    if (matByName.mat_stage_uplight) {
      matByName.mat_stage_uplight.color.set(gHex);
      setDayEmissive(matByName.mat_stage_uplight, gHex, 0.18);
      setNightEmissive(matByName.mat_stage_uplight, gHex, 1.55);
    }
  });

  // ---- 1. Hardwood Stage Plinth & Anti-Slip Feet ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, 2.4, 0.96));
  const plinthMesh = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matStandWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const trimBevelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.88, 0.014 * S, L.plinthD * 0.88, 0.006 * S, 1, 2.5));
  const trimBevel = makeMesh('stand_plinth_inset_deck', trimBevelGeo, matLeather);
  trimBevel.position.set(0, L.plinthTopY + 0.005 * S, 0);
  animGroup.add(trimBevel);
  trimBevelGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, L.footH * 0.55], [0.026 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.40), 0, sz * (L.plinthD * 0.40));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.052 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('stand_brass_plaque', plaqueFrameGeo, matBrass));
  mountOnBounds(plaqueFrame, plinthMesh, '+z', 0.003 * S, [0, 0.002 * S, 0], animGroup);
  plaqueFrameGeo.dispose();
  mountSurfaceDecal('stand_plaque_text', plaqueFrame, matPlaqueDecal, [0.168 * S, 0.042 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 2. Sculpted Dual Cradle Supports (Front Low & Rear Tall) ----
  const buildCradleAssembly = (tag, sPos) => {
    const [, cy, cz] = evalWorldCenter(sPos);
    const rTube = evalShaftRadius(sPos);
    const cradleY = cy - rTube * Math.cos(L.leanRad) * 0.85;
    const armHalfX = rTube + 0.034 * S;
    const baseHalfX = Math.min(L.plinthW * 0.36, armHalfX + 0.05 * S);
    const postH = Math.max(0.08 * S, cradleY - L.plinthTopY);

    const postBar = makeStrutBetween(
      `stand_post_${tag}_l`,
      [baseHalfX, L.plinthTopY - 0.01 * S, cz],
      [armHalfX, cradleY + 0.025 * S, cz],
      [0.019 * S, 0.016 * S],
      matStandWood,
      { parent: animGroup, embed: 0.012 * S }
    );
    markNamedPart(postBar);
    makeStrutBetween(
      `stand_post_${tag}_r`,
      [-baseHalfX, L.plinthTopY - 0.01 * S, cz],
      [-armHalfX, cradleY + 0.025 * S, cz],
      [0.019 * S, 0.016 * S],
      matStandWood,
      { parent: animGroup, embed: 0.012 * S }
    );

    const crossY = L.plinthTopY + postH * 0.45;
    makeStrutBetween(
      `stand_crossbar_${tag}`,
      [-baseHalfX * 0.92, crossY, cz],
      [baseHalfX * 0.92, crossY, cz],
      0.013 * S,
      matStandWood,
      { parent: animGroup, embed: 0.012 * S }
    );

    const saddlePts = [];
    for (let i = 0; i <= 8; i++) {
      const ang = -Math.PI * 0.86 + (i / 8) * Math.PI * 0.72;
      const rr = rTube + 0.012 * S;
      saddlePts.push([Math.cos(ang) * rr, cy + Math.sin(ang) * rr, cz]);
    }
    const saddleGeo = makeTaperedTube(saddlePts, 0.016 * S, 12, 8, { profile: 'strap', aspect: 1.55 });
    const saddle = markNamedPart(makeMesh(`stand_cradle_${tag}`, saddleGeo, matLeather));
    animGroup.add(saddle);
    saddleGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const riv = makeMesh(`stand_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      riv.position.set(sx * armHalfX, cradleY + 0.014 * S, cz + 0.014 * S);
      animGroup.add(riv);
    }
    rivetGeo.dispose();

    return { cz, crossY, baseHalfX };
  };

  const frontCradle = buildCradleAssembly('front', L.sFront);
  const rearCradle = buildCradleAssembly('rear', L.sRear);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `stand_spine_brace_${sideTag}`,
      [sx * frontCradle.baseHalfX * 0.88, frontCradle.crossY, frontCradle.cz],
      [sx * rearCradle.baseHalfX * 0.88, rearCradle.crossY, rearCradle.cz],
      0.012 * S,
      matStandWood,
      { parent: animGroup, embed: 0.014 * S }
    );
  }
  const rearBracket = makeMesh(
    'stand_rear_brass_clip',
    bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.032 * S, 0.022 * S, 0.005 * S, 1, 2.5)),
    matBrass
  );
  rearBracket.position.set(0, rearCradle.crossY, rearCradle.cz - 0.014 * S);
  animGroup.add(rearBracket);

  // ---- 3. Painted Eucalyptus Didgeridoo Body (Hollow Both Ends + Beeswax Rim) ----
  const didgeGroup = makeGroup('didgeridoo_assembly');
  didgeGroup.position.set(0, L.bellY, L.bellZ);
  didgeGroup.rotation.x = -L.leanRad;
  animGroup.add(didgeGroup);

  const wallThick = 0.011 * S;
  const lathePairs = [
    [0, 0.14 * S],
    [Math.max(0.012 * S, L.rBell - wallThick * 1.35), 0.14 * S],
    [Math.max(0.016 * S, L.rBell - wallThick), 0.018 * S],
    [L.rBell - wallThick * 0.35, 0.0],
    [L.rBell, 0.008 * S]
  ];
  const bodySteps = 20;
  for (let i = 1; i <= bodySteps; i++) {
    const s = (i / bodySteps) * L.bodyLen;
    lathePairs.push([evalShaftRadius(s), s]);
  }
  lathePairs.push(
    [L.rMouth - wallThick * 0.4, L.bodyLen + 0.004 * S],
    [Math.max(0.010 * S, L.rMouth - wallThick), L.bodyLen - 0.010 * S],
    [Math.max(0.009 * S, L.rMouth - wallThick * 1.15), L.bodyLen - 0.065 * S],
    [0, L.bodyLen - 0.065 * S]
  );
  const bodyGeo = makeLatheProfile(lathePairs, 18);
  const bodyMesh = markNamedPart(makeMesh('didgeridoo_eucalyptus_body', bodyGeo, matWood));
  didgeGroup.add(bodyMesh);
  bodyGeo.dispose();

  const waxGeo = makeLatheProfile([
    [0, L.bodyLen - 0.052 * S],
    [Math.max(0.010 * S, L.rMouth - wallThick * 0.92), L.bodyLen - 0.052 * S],
    [Math.max(0.011 * S, L.rMouth - wallThick * 0.78), L.bodyLen + 0.014 * S],
    [L.rMouth + 0.006 * S, L.bodyLen + 0.022 * S],
    [L.rMouth + 0.010 * S, L.bodyLen + 0.008 * S],
    [L.rMouth + 0.007 * S, L.bodyLen - 0.036 * S],
    [L.rMouth - 0.002 * S, L.bodyLen - 0.044 * S],
    [0, L.bodyLen - 0.044 * S]
  ], 16);
  const waxMesh = markNamedPart(makeMesh('didgeridoo_beeswax_mouthpiece', waxGeo, matWax));
  didgeGroup.add(waxMesh);
  waxGeo.dispose();

  // ---- 4. 360-Degree Painted Dot-Art Canvas Sleeve & Sculpted Pigment Bands ----
  const artY0 = L.bodyLen * 0.30;
  const artY1 = L.bodyLen * 0.62;
  const artPairs = [];
  for (let i = 0; i <= 10; i++) {
    const y = artY0 + (i / 10) * (artY1 - artY0);
    artPairs.push([evalShaftRadius(y) + 0.0038 * S, y]);
  }
  const artSleeveGeo = makeLatheProfile(artPairs, 18);
  const artSleeve = markNamedPart(makeMesh('didgeridoo_dot_art_sleeve', artSleeveGeo, matDotArtWrap));
  didgeGroup.add(artSleeve);
  artSleeveGeo.dispose();

  const bellTrimGeo = makeLatheProfile([
    [evalShaftRadius(0.012 * S) - 0.002 * S, 0.012 * S],
    [evalShaftRadius(0.018 * S) + 0.0045 * S, 0.018 * S],
    [evalShaftRadius(0.082 * S) + 0.0045 * S, 0.082 * S],
    [evalShaftRadius(0.088 * S) - 0.002 * S, 0.088 * S]
  ], 16);
  const bellTrim = markNamedPart(makeMesh('didgeridoo_bell_ochre_band', bellTrimGeo, matOchre));
  didgeGroup.add(bellTrim);
  bellTrimGeo.dispose();

  const bandMats = [matCream, matOchre, matCharcoal];
  for (let b = 0; b < L.bandCount; b++) {
    const frac = 0.12 + (b / Math.max(1, L.bandCount - 1)) * 0.76;
    if (frac > 0.31 && frac < 0.61) continue;
    const yCenter = L.bodyLen * frac;
    const bandHalfH = 0.022 * S;
    const rLow = evalShaftRadius(yCenter - bandHalfH);
    const rHi = evalShaftRadius(yCenter + bandHalfH);
    const bandGeo = makeLatheProfile([
      [rLow - 0.001 * S, yCenter - bandHalfH],
      [rLow + 0.0048 * S, yCenter - bandHalfH * 0.75],
      [rHi + 0.0048 * S, yCenter + bandHalfH * 0.75],
      [rHi - 0.001 * S, yCenter + bandHalfH]
    ], 16);
    const bandMesh = makeMesh(`didgeridoo_paint_band_${b + 1}`, bandGeo, bandMats[b % bandMats.length]);
    didgeGroup.add(bandMesh);
    bandGeo.dispose();
  }

  // ---- 5. Asymmetric Hemp Lashing Wrap & Hanging Woven Tassel ----
  const lashY0 = L.bodyLen * 0.77;
  const lashY1 = L.bodyLen * 0.83;
  const lashGeo = wrapRibbonOnSurface((y) => evalShaftRadius(y), lashY0, lashY1, {
    turns: 3.5, samples: 42, thickness: 0.0055 * S, width: 0.011 * S, embed: 0.0015 * S, profile: 'strap'
  });
  const lashMesh = markNamedPart(makeMesh('didgeridoo_hemp_lashing', lashGeo, matHemp));
  didgeGroup.add(lashMesh);
  lashGeo.dispose();

  const [, charmY, charmZ] = evalWorldCenter(L.bodyLen * 0.79);
  const rCharm = evalShaftRadius(L.bodyLen * 0.79);
  const charmX = rCharm + 0.008 * S;
  const cordGeo = makeTaperedTube([
    [charmX - 0.008 * S, charmY, charmZ],
    [charmX + 0.014 * S, charmY - 0.065 * S, charmZ + 0.008 * S],
    [charmX + 0.010 * S, charmY - 0.145 * S, charmZ + 0.014 * S]
  ], [0.005 * S, 0.0045 * S, 0.0055 * S], 10, 6);
  const cordMesh = makeMesh('didgeridoo_tassel_cord', cordGeo, matHemp);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const beadGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const beadMesh = makeMesh('didgeridoo_tassel_bead', beadGeo, matOchre);
  beadMesh.position.set(charmX + 0.010 * S, charmY - 0.148 * S, charmZ + 0.014 * S);
  animGroup.add(beadMesh);
  beadGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, -0.075 * S], [0.022 * S, -0.072 * S], [0.016 * S, -0.025 * S], [0.009 * S, 0], [0, 0]
  ], 10);
  const tasselMesh = markNamedPart(makeMesh('didgeridoo_tassel_plume', tasselGeo, matCream));
  tasselMesh.position.set(charmX + 0.010 * S, charmY - 0.155 * S, charmZ + 0.014 * S);
  tasselMesh.rotation.z = 0.08;
  animGroup.add(tasselMesh);
  tasselGeo.dispose();

  // ---- 6. Optional Stage Kit: Painted Clapsticks, Gooseneck Mic & Floor Uplight ----
  if (hasStageKit) {
    const rStick = 0.014 * S;
    const stickLen = 0.24 * S;
    const stickGeo = makeLatheProfile([
      [0, -stickLen * 0.5], [rStick * 0.65, -stickLen * 0.46],
      [rStick, -stickLen * 0.25], [rStick * 1.05, 0],
      [rStick, stickLen * 0.25], [rStick * 0.65, stickLen * 0.46], [0, stickLen * 0.5]
    ], 10);
    const stickBandGeo = makeLatheProfile([
      [rStick * 0.96, -0.022 * S], [rStick * 1.14, -0.018 * S],
      [rStick * 1.14, 0.018 * S], [rStick * 0.96, 0.022 * S]
    ], 10);

    for (const [idx, ox, oz, yaw] of [
      [1, -L.plinthW * 0.30, -0.04 * S, 0.24 + (rand() - 0.5) * 0.06],
      [2, -L.plinthW * 0.22, 0.02 * S, -0.18 + (rand() - 0.5) * 0.06]
    ]) {
      const stickGrp = makeGroup(`stage_clapstick_${idx}`);
      stickGrp.position.set(ox, L.plinthTopY + rStick + 0.008 * S, oz);
      stickGrp.rotation.set(Math.PI * 0.5, yaw, 0);
      const stickMesh = markNamedPart(makeMesh(`clapstick_body_${idx}`, stickGeo, matWood));
      const bandMesh = makeMesh(`clapstick_band_${idx}`, stickBandGeo, idx === 1 ? matOchre : matCream);
      stickGrp.add(stickMesh, bandMesh);
      animGroup.add(stickGrp);
    }
    stickGeo.dispose();
    stickBandGeo.dispose();

    const micBaseX = L.plinthW * 0.30;
    const micBaseZ = L.bellZ - 0.04 * S;
    const micBaseGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.032 * S, 0.018 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    const micBase = markNamedPart(makeMesh('stage_mic_base', micBaseGeo, matBrass));
    micBase.position.set(micBaseX, L.plinthTopY + 0.004 * S, micBaseZ);
    animGroup.add(micBase);
    micBaseGeo.dispose();

    const neckPts = [
      [micBaseX, L.plinthTopY + 0.024 * S, micBaseZ],
      [micBaseX + 0.018 * S, L.bellY - 0.02 * S, micBaseZ + 0.04 * S],
      [micBaseX - 0.045 * S, L.bellY + 0.015 * S, L.bellZ + 0.08 * S],
      [L.rBell + 0.038 * S, L.bellY - 0.015 * S, L.bellZ + 0.055 * S]
    ];
    const gooseneckGeo = makeTaperedTube(neckPts, 0.0065 * S, 14, 8);
    const gooseneck = makeMesh('stage_mic_gooseneck', gooseneckGeo, matCharcoal);
    animGroup.add(gooseneck);
    gooseneckGeo.dispose();

    const micHeadGeo = makeLatheProfile([
      [0, -0.026 * S], [0.011 * S, -0.024 * S], [0.014 * S, 0.008 * S],
      [0.018 * S, 0.020 * S], [0.014 * S, 0.034 * S], [0, 0.038 * S]
    ], 10);
    const micHead = markNamedPart(makeMesh('stage_mic_capsule', micHeadGeo, matBrass));
    micHead.position.set(L.rBell + 0.034 * S, L.bellY - 0.016 * S, L.bellZ + 0.052 * S);
    micHead.rotation.set(-0.35, -0.85, 0.45);
    animGroup.add(micHead);
    micHeadGeo.dispose();

    const puckGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.052 * S, 0.024 * S], [0.044 * S, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const puckMesh = markNamedPart(makeMesh('stage_uplight_puck', puckGeo, matCharcoal));
    puckMesh.position.set(0, L.plinthTopY + 0.004 * S, L.bellZ - 0.06 * S);
    animGroup.add(puckMesh);
    puckGeo.dispose();

    const lensGeo = makeLatheProfile([
      [0, 0.024 * S], [0.038 * S, 0.024 * S], [0.034 * S, 0.031 * S], [0, 0.033 * S]
    ], 12);
    const lensMesh = markNamedPart(makeMesh('stage_uplight_lens', lensGeo, matGlow, false));
    lensMesh.position.set(0, L.plinthTopY + 0.004 * S, L.bellZ - 0.06 * S);
    animGroup.add(lensMesh);
    lensGeo.dispose();
  }

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('tabletop_center', animGroup, [0, L.plinthTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, L.plinthTopY, L.plinthD * 0.5 + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('bell_fx', animGroup, [0, L.bellY, L.bellZ + 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_stand_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(didgeGroup, {
    name: 'col_didgeridoo_body',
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