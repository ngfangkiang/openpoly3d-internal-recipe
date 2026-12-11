// Asset: bow_compass | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Blueprint: Precision center-wheel drafting bow compass with C-spring yoke, articulated needle/lead legs, optional quadrant arc scale & calibrated drafting plinth.

export const meta = {
  id: 'bow_compass',
  name: 'Precision Bow Compass',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'precision_instrument', 'customizable_colorway'],
  sceneTags: ['science', 'geometry', 'drafting', 'compass', 'architecture', 'education', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top knurled handle for floating UI callout or dimension badge'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_brass',
      options: ['atelier_brass', 'blueprint_cobalt', 'studio_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spreadAmount: {
      type: 'number',
      group: 'proportion',
      default: 0.45,
      min: 0.15,
      max: 0.85,
      step: 0.05
    },
    hasDraftingBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasArcScale: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Atelier Brass Compass',
      values: { colorway: 'atelier_brass', accentColor: '', spreadAmount: 0.45, hasDraftingBase: true, hasArcScale: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Drafting Divider',
      values: { colorway: 'studio_graphite', accentColor: '', spreadAmount: 0.15, hasDraftingBase: false, hasArcScale: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Architect Span',
      values: { colorway: 'atelier_brass', accentColor: '', spreadAmount: 0.80, hasDraftingBase: true, hasArcScale: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Blueprint Night Reticle',
      values: { colorway: 'blueprint_cobalt', accentColor: '#00E5FF', spreadAmount: 0.55, hasDraftingBase: true, hasArcScale: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Freestanding Studio Bow',
      values: { colorway: 'blueprint_cobalt', accentColor: '#FF9E2C', spreadAmount: 0.65, hasDraftingBase: false, hasArcScale: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'architect_drafting_triangle',
    'brass_vernier_caliper',
    'celestial_armillary_sphere',
    'glass_prism_optical_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeCogPoints, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_brass', 'blueprint_cobalt', 'studio_graphite'], 'atelier_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spreadAmount = clamp(options.spreadAmount, 0.15, 0.85, 0.45);
  const hasDraftingBase = options.hasDraftingBase !== undefined ? Boolean(options.hasDraftingBase) : true;
  const hasArcScale = options.hasArcScale !== undefined ? Boolean(options.hasArcScale) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, spreadAmount, hasDraftingBase, hasArcScale, nightMode, scale: scaleVal
  });

  const PALETTES = {
    atelier_brass:    { body: '#C4CED8', brass: '#D4A24C', grip: '#343B44', plinth: '#2A4A43', wood: '#7E5332', glow: '#FF9E2C' },
    blueprint_cobalt: { body: '#DCE4EE', brass: '#3A7AE0', grip: '#28313D', plinth: '#1E3454', wood: '#465466', glow: '#00E5FF' },
    studio_graphite:  { body: '#8D98A6', brass: '#C8A86B', grip: '#252A30', plinth: '#2C3138', wood: '#584434', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const halfSpreadRad = (14 + spreadAmount * 24) * (Math.PI / 180);
  const legLen = 0.78 * S;
  const upperLen = 0.46 * S;
  const yokeHalfW = 0.048 * S;
  const dWheel = 0.30 * S;
  const rBow = 0.086 * S;
  const rWheel = 0.078 * S;
  const handleH = 0.21 * S;
  const footH = 0.022 * S;
  const plinthH = 0.095 * S;
  const tipHalfSpan = yokeHalfW + legLen * Math.sin(halfSpreadRad);
  const plinthW = Math.max(0.96 * S, tipHalfSpan * 2 + 0.24 * S);
  const plinthD = 0.64 * S;
  const baseTopY = hasDraftingBase ? (footH + plinthH) : 0;
  const yokeY = baseTopY + legLen * Math.cos(halfSpreadRad) - (hasDraftingBase ? 0.004 * S : 0);
  const wheelY = yokeY - dWheel * Math.cos(halfSpreadRad);
  const nutX = yokeHalfW + dWheel * Math.sin(halfSpreadRad);
  const bowCenterY = yokeY + 0.068 * S;
  const handleBaseY = bowCenterY + rBow - 0.014 * S;
  const topY = handleBaseY + handleH;

  const L = strictLayout({
    S, halfSpreadRad, legLen, upperLen, yokeHalfW, dWheel, rBow, rWheel, handleH,
    footH, plinthH, tipHalfSpan, plinthW, plinthD, baseTopY, yokeY, wheelY, nutX,
    bowCenterY, handleBaseY, topY
  });

  const matBody = makeMat('mat_compass_body', 'primary_surface', {
    color: pal.body, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
  });
  const matBrass = makeMat('mat_compass_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_compass_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.48, metalness: 0.34, microKind: 'knurled_grip'
  });
  const matLead = makeMat('mat_compass_lead', 'stone_mineral', {
    color: '#2B2F36', roughness: 0.78, metalness: 0.08
  });
  const matPlinth = makeMat('mat_compass_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matWood = makeMat('mat_compass_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matGlow = makeMat('mat_compass_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_compass_body) matByName.mat_compass_body.color.set(p.body);
    if (matByName.mat_compass_brass) matByName.mat_compass_brass.color.set(p.brass);
    if (matByName.mat_compass_grip) matByName.mat_compass_grip.color.set(p.grip);
    if (matByName.mat_compass_plinth) matByName.mat_compass_plinth.color.set(p.plinth);
    if (matByName.mat_compass_wood) matByName.mat_compass_wood.color.set(p.wood);
    if (matByName.mat_compass_glow) {
      matByName.mat_compass_glow.color.set(g);
      setDayEmissive(matByName.mat_compass_glow, g, 0.22);
      setNightEmissive(matByName.mat_compass_glow, g, 1.45);
    }
    if (matByName.mat_compass_plaque_decal) {
      setDayEmissive(matByName.mat_compass_plaque_decal, g, 0.18);
      setNightEmissive(matByName.mat_compass_plaque_decal, g, 1.15);
    }
  });

  if (hasDraftingBase) {
    const plinthTrim = makeMesh('compass_plinth_trim', makeRoundedBox(L.plinthW + 0.024 * S, L.plinthH * 0.42, L.plinthD + 0.024 * S, 0.016 * S, 2, roleProfile.smoothness), matWood);
    plinthTrim.position.set(0, L.footH + L.plinthH * 0.22, 0);
    animGroup.add(plinthTrim);

    const plinthMesh = markNamedPart(makeMesh('compass_drafting_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 3, 2.6), matPlinth));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.008 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`compass_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
        foot.position.set(sx * (L.plinthW * 0.42), L.footH * 0.5, sz * (L.plinthD * 0.39));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const matGridDecal = makeCanvasDecal('mat_compass_mat_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.plinth;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(235, 245, 255, 0.22)';
      ctx2d.lineWidth = 2;
      for (let x = 32; x < w; x += 32) {
        ctx2d.beginPath(); ctx2d.moveTo(x, 16); ctx2d.lineTo(x, h - 16); ctx2d.stroke();
      }
      for (let y = 32; y < h; y += 32) {
        ctx2d.beginPath(); ctx2d.moveTo(16, y); ctx2d.lineTo(w - 16, y); ctx2d.stroke();
      }
      ctx2d.strokeStyle = 'rgba(245, 224, 170, 0.72)';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      const cx = w * 0.5;
      const cy = h * 0.5;
      for (const rad of [64, 118, 172]) {
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 190, cy); ctx2d.lineTo(cx + 190, cy);
      ctx2d.moveTo(cx, cy - 130); ctx2d.lineTo(cx, cy + 130);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F5E8C8';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('R-100 / 180 DEG', 26, h - 26, 220);
      ctx2d.textAlign = 'right';
      ctx2d.fillText('PRECISION BOW', w - 26, h - 26, 220);
    }, { width: 512, height: 320, roughness: 0.80, metalness: 0.04, transparent: false });
    mountSurfaceDecal('compass_mat_grid', plinthMesh, matGridDecal, [L.plinthW * 0.88, L.plinthD * 0.82], {
      face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const plaqueHousing = markNamedPart(makeMesh('compass_plaque_bezel', makeRoundedBox(0.30 * S, 0.074 * S, 0.036 * S, 0.009 * S, 2, 2.5), matBrass));
    mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
    const matPlaque = makeCanvasDecal('mat_compass_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#151A22';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F4EFE4';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('BOW COMPASS', w * 0.5, h * 0.54, w - 64);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 24px monospace';
      ctx2d.fillText('GEAR-DRIVEN · 0.5MM', w * 0.5, h * 0.82, w - 64);
    }, {
      width: 512, height: 140, roughness: 0.30, metalness: 0.18,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('compass_plaque_face', plaqueHousing, matPlaque, [0.26 * S, 0.052 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const puckGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.034 * S, 0.009 * S], [0.024 * S, 0.013 * S], [0, 0.013 * S]
    ], 16);
    const needleRest = makeMesh('compass_needle_rest', puckGeo, matBrass);
    needleRest.position.set(L.tipHalfSpan, L.baseTopY - 0.002 * S, 0);
    animGroup.add(needleRest);
    puckGeo.dispose();
  }

  // ---- Top Yoke, C-Spring Bow Head & Knurled Handle ----
  const yokeHub = markNamedPart(makeMesh('compass_yoke_hub', bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2.45, 0.082 * S, 0.074 * S, 0.016 * S, 2, 2.5)), matBody));
  yokeHub.position.set(0, L.yokeY, 0);
  animGroup.add(yokeHub);

  const capGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.012 * S], [0.024 * S, 0.018 * S], [0, 0.018 * S]
  ], 16);
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const cap = makeMesh(`compass_yoke_cap_${tag}`, capGeo, matBrass);
    cap.rotation.x = sz * Math.PI * 0.5;
    cap.position.set(0, L.yokeY, sz * 0.035 * S);
    animGroup.add(cap);
  }
  capGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.016 * S], [0.012 * S, 0.020 * S], [0, 0.020 * S]
  ], 12);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const bolt = makeMesh(`compass_yoke_bolt_${tag}`, boltGeo, matBrass);
    bolt.rotation.z = -sx * Math.PI * 0.5;
    bolt.position.set(sx * (L.yokeHalfW * 1.18), L.yokeY, 0);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const bowPts = [];
  const bowSegs = 18;
  for (let i = 0; i <= bowSegs; i++) {
    const t = i / bowSegs;
    const ang = -Math.PI * 0.68 + t * (Math.PI * 1.36);
    bowPts.push([Math.sin(ang) * L.rBow, L.bowCenterY + Math.cos(ang) * L.rBow, 0]);
  }
  const bowGeo = makeTaperedTube(bowPts, 0.028 * S, 24, 10, {
    profile: 'strap', aspect: 0.36, widthHint: [0, 0, 1], capEnds: true
  });
  const bowMesh = markNamedPart(makeMesh('compass_bow_spring', bowGeo, matBrass));
  animGroup.add(bowMesh);
  bowGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.036 * S, 0.018 * S], [0.022 * S, 0.032 * S],
    [0.022 * S, 0.050 * S], [0.029 * S, 0.056 * S], [0.029 * S, 0.168 * S],
    [0.022 * S, 0.180 * S], [0.025 * S, 0.194 * S], [0.014 * S, L.handleH], [0, L.handleH]
  ], 20);
  const handleMesh = markNamedPart(makeMesh('compass_top_handle', handleGeo, matGrip));
  handleMesh.position.set(0, L.handleBaseY, 0);
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const handleCollarGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.016 * S], [0.030 * S, 0.022 * S], [0, 0.022 * S]
  ], 18);
  const handleCollar = makeMesh('compass_handle_collar', handleCollarGeo, matBrass);
  handleCollar.position.set(0, L.handleBaseY + 0.006 * S, 0);
  animGroup.add(handleCollar);
  handleCollarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.handleBaseY + 0.041 * S, 0], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const jewelRingGeo = new THREE.TorusGeometry(0.025 * S, 0.0065 * S, 8, 20);
  const jewelRing = makeMesh('compass_handle_jewel', jewelRingGeo, matGlow, false);
  jewelRing.rotation.x = Math.PI * 0.5;
  corePivot.add(jewelRing);
  jewelRingGeo.dispose();

  // ---- Twin Articulated Legs (Zeroed Rest Pose + Offset Sink) ----
  const upperLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.upperLen, 0.044 * S, 0.010 * S, 2, 2.5, 1.28));
  const fluteGeo = makeRoundedBox(0.024 * S, L.upperLen * 0.62, 0.009 * S, 0.003 * S, 1, 2.4, 1.15);
  const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.066 * S, 0.062 * S, 0.011 * S, 2, 2.4));
  const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.076 * S, 0.056 * S, 0.012 * S, 2, 2.4));
  const screwGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.030 * S], [0.022 * S, 0.032 * S],
    [0.022 * S, 0.050 * S], [0.016 * S, 0.054 * S], [0, 0.054 * S]
  ], 14);

  const legConfigs = [
    { tag: 'l', sx: 1, limits: { z: [-10, 45] } },
    { tag: 'r', sx: -1, limits: { z: [-45, 10] } }
  ];

  for (const cfg of legConfigs) {
    const legPivot = markNamedPart(mountPivotAtLocal(`leg_${cfg.tag}_pivot`, animGroup, [cfg.sx * L.yokeHalfW, L.yokeY, 0], {
      role: `compass_leg_${cfg.tag}`, kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: cfg.limits
    }));
    const legOffset = makeOffsetGroup(legPivot, `leg_${cfg.tag}_offset`, { rot: [0, 0, cfg.sx * L.halfSpreadRad] });

    const upperMesh = markNamedPart(makeMesh(`compass_leg_${cfg.tag}_upper`, upperLegGeo, matBody));
    upperMesh.position.set(0, -L.upperLen * 0.5, 0);
    legOffset.add(upperMesh);

    for (const [ftag, sz] of [['f', 1], ['b', -1]]) {
      const flute = makeMesh(`compass_leg_${cfg.tag}_flute_${ftag}`, fluteGeo, matGrip);
      flute.position.set(0, -L.upperLen * 0.44, sz * 0.021 * S);
      legOffset.add(flute);
    }

    const trunnion = makeMesh(`compass_leg_${cfg.tag}_trunnion`, trunnionGeo, matBrass);
    trunnion.position.set(0, -L.dWheel, 0);
    legOffset.add(trunnion);

    const knee = makeMesh(`compass_leg_${cfg.tag}_knee`, kneeGeo, matBody);
    knee.position.set(0, -L.upperLen, 0);
    legOffset.add(knee);

    const kneeScrew = makeMesh(`compass_leg_${cfg.tag}_screw`, screwGeo, matBrass);
    kneeScrew.rotation.z = -cfg.sx * Math.PI * 0.5;
    kneeScrew.position.set(cfg.sx * 0.024 * S, -L.upperLen, 0);
    legOffset.add(kneeScrew);

    if (cfg.tag === 'l') {
      const holderGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.032 * S], [0.018 * S, 0.145 * S], [0.012 * S, 0.165 * S], [0, 0.165 * S]
      ], 16);
      const holder = markNamedPart(makeMesh('compass_needle_holder', holderGeo, matBody));
      holder.rotation.x = Math.PI;
      holder.position.set(0, -L.upperLen + 0.010 * S, 0);
      legOffset.add(holder);
      holderGeo.dispose();

      const needleLen = L.legLen - (L.upperLen + 0.140 * S);
      const needleGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.011 * S, 0.024 * S], [0.0055 * S, 0.036 * S], [0.0018 * S, needleLen], [0, needleLen]
      ], 14);
      const needle = markNamedPart(makeMesh('compass_needle_tip', needleGeo, matBrass));
      needle.rotation.x = Math.PI;
      needle.position.set(0, -(L.upperLen + 0.140 * S), 0);
      legOffset.add(needle);
      needleGeo.dispose();
    } else {
      const chuckGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.036 * S], [0.028 * S, 0.088 * S],
        [0.020 * S, 0.112 * S], [0.016 * S, 0.175 * S], [0, 0.175 * S]
      ], 16);
      const chuck = markNamedPart(makeMesh('compass_lead_chuck', chuckGeo, matBrass));
      chuck.rotation.x = Math.PI;
      chuck.position.set(0, -L.upperLen + 0.010 * S, 0);
      legOffset.add(chuck);
      chuckGeo.dispose();

      const leadLen = L.legLen - (L.upperLen + 0.150 * S);
      const leadGeo = makeLatheProfile([
        [0, 0], [0.0095 * S, 0], [0.0095 * S, leadLen * 0.65], [0.0018 * S, leadLen], [0, leadLen]
      ], 12);
      const lead = markNamedPart(makeMesh('compass_lead_tip', leadGeo, matLead));
      lead.rotation.x = Math.PI;
      lead.position.set(0, -(L.upperLen + 0.150 * S), 0);
      legOffset.add(lead);
      leadGeo.dispose();
    }
  }
  upperLegGeo.dispose(); fluteGeo.dispose(); trunnionGeo.dispose(); kneeGeo.dispose(); screwGeo.dispose();

  // ---- Center-Wheel Adjusting Spindle & Gear Wheel ----
  makeStrutBetween('compass_lead_screw', [-L.nutX - 0.022 * S, L.wheelY, 0], [L.nutX + 0.022 * S, L.wheelY, 0], 0.012 * S, matGrip, {
    radialSeg: 14, parent: animGroup
  });

  const collarGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
  for (const [ci, frac] of [-0.68, -0.42, 0.42, 0.68].entries()) {
    const cx = frac * L.nutX;
    if (Math.abs(cx) > 0.032 * S) {
      const ring = makeMesh(`compass_spindle_ring_${ci + 1}`, collarGeo, matBrass);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(cx, L.wheelY, 0);
      animGroup.add(ring);
    }
  }
  collarGeo.dispose();

  const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_pivot', animGroup, [0, L.wheelY, 0], {
    role: 'center_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));
  const cogPts = makeCogPoints(22, L.rWheel, L.rWheel * 0.88, 0.46);
  const wheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.034 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 }));
  const wheelMesh = markNamedPart(makeMesh('compass_center_wheel', wheelGeo, matBrass));
  wheelPivot.add(wheelMesh);
  wheelGeo.dispose();

  const wheelHubGeo = makeLatheProfile([
    [0, -0.023 * S], [0.036 * S, -0.023 * S], [0.042 * S, -0.017 * S],
    [0.042 * S, 0.017 * S], [0.036 * S, 0.023 * S], [0, 0.023 * S]
  ], 18);
  const wheelHub = makeMesh('compass_wheel_hub', wheelHubGeo, matGrip);
  wheelHub.rotation.z = Math.PI * 0.5;
  wheelPivot.add(wheelHub);
  wheelHubGeo.dispose();

  const wheelAccentGeo = new THREE.TorusGeometry(0.050 * S, 0.0045 * S, 8, 22);
  for (const [wtag, sx] of [['l', 1], ['r', -1]]) {
    const wRing = makeMesh(`compass_wheel_ring_${wtag}`, wheelAccentGeo, matGlow, false);
    wRing.rotation.y = Math.PI * 0.5;
    wRing.position.set(sx * 0.018 * S, 0, 0);
    wheelPivot.add(wRing);
  }
  wheelAccentGeo.dispose();

  // ---- Optional Quadrant Degree-Scale Arc ----
  if (hasArcScale) {
    const dxK = L.yokeHalfW + L.upperLen * Math.sin(L.halfSpreadRad);
    const dyK = L.upperLen * Math.cos(L.halfSpreadRad);
    const rArc = Math.hypot(dxK, dyK);
    const angKnee = Math.atan2(dxK, dyK);
    const arcSpan = angKnee + 0.14;
    const rIn = rArc - 0.018 * S;
    const rOut = rArc + 0.018 * S;
    const arcPts2D = [];
    const arcSteps = 16;
    for (let i = 0; i <= arcSteps; i++) {
      const a = -arcSpan + (2 * arcSpan * i) / arcSteps;
      arcPts2D.push([Math.sin(a) * rOut, -Math.cos(a) * rOut]);
    }
    for (let i = arcSteps; i >= 0; i--) {
      const a = -arcSpan + (2 * arcSpan * i) / arcSteps;
      arcPts2D.push([Math.sin(a) * rIn, -Math.cos(a) * rIn]);
    }
    const arcGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arcPts2D, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
    const arcMesh = markNamedPart(makeMesh('compass_arc_scale', arcGeo, matBrass));
    arcMesh.position.set(0, L.yokeY, 0.036 * S);
    animGroup.add(arcMesh);
    arcGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.050 * S, 0.034 * S, 0.007 * S, 2, 2.4));
    const lockGeo = makeLatheProfile([
      [0, 0], [0.008 * S, 0], [0.008 * S, 0.014 * S], [0.016 * S, 0.016 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    for (const [ctag, sx] of [['l', 1], ['r', -1]]) {
      const clampBox = makeMesh(`compass_arc_clamp_${ctag}`, clampGeo, matGrip);
      clampBox.position.set(sx * dxK, L.yokeY - dyK, 0.034 * S);
      clampBox.rotation.z = sx * L.halfSpreadRad;
      animGroup.add(clampBox);

      const lockScrew = makeMesh(`compass_arc_lock_${ctag}`, lockGeo, matBrass);
      lockScrew.rotation.x = Math.PI * 0.5;
      lockScrew.position.set(sx * dxK, L.yokeY - dyK, 0.048 * S);
      animGroup.add(lockScrew);
    }
    clampGeo.dispose();
    lockGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.topY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_bow_compass_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}