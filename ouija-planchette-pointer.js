// Asset: ouija_planchette_pointer | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Sculpted heart-teardrop tabletop planchette with beveled viewing aperture, brass filigree, tripod felt gliders & celestial inlays.
// Archetype: #6 loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'ouija_planchette_pointer',
  name: 'Ouija Planchette Pointer',
  pack: 'detective_mystery_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'occult_pointer', 'customizable_colorway'],
  sceneTags: ['ouija', 'planchette', 'pointer', 'occult', 'mystery', 'boardgame', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of the planchette body for hand pickup or spirit-board placement',
    lens_focus: 'Center of the viewing window for mystical glow or letter-alignment VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_brass',
      options: ['mahogany_brass', 'ebony_silver', 'ivory_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasFiligreeCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLensMagnifier: {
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
      label: 'Victorian Mahogany Planchette',
      values: { colorway: 'mahogany_brass', accentColor: '', bodyLength: 0.44, hasFiligreeCrown: true, hasLensMagnifier: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ebony Pointer',
      values: { colorway: 'ebony_silver', accentColor: '', bodyLength: 0.36, hasFiligreeCrown: false, hasLensMagnifier: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ivory Seance Pointer',
      values: { colorway: 'ivory_gold', accentColor: '', bodyLength: 0.54, hasFiligreeCrown: true, hasLensMagnifier: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Spectral Midnight Planchette',
      values: { colorway: 'ebony_silver', accentColor: '#00E5FF', bodyLength: 0.46, hasFiligreeCrown: true, hasLensMagnifier: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimal Magnifier Pointer',
      values: { colorway: 'ivory_gold', accentColor: '#FF9E2C', bodyLength: 0.48, hasFiligreeCrown: false, hasLensMagnifier: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'spirit_talking_board',
    'brass_seance_bell',
    'wax_sealed_tarot_deck',
    'occult_brass_candleholder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_brass', 'ebony_silver', 'ivory_gold'], 'mahogany_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 0.36, 0.54, 0.44);
  const hasFiligreeCrown = options.hasFiligreeCrown !== undefined ? Boolean(options.hasFiligreeCrown) : true;
  const hasLensMagnifier = options.hasLensMagnifier !== undefined ? Boolean(options.hasLensMagnifier) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasFiligreeCrown, hasLensMagnifier, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    mahogany_brass: { wood: '#6E3B26', trim: '#432318', metal: '#D4A24C', felt: '#7A2332', gem: '#FF9E2C', inlay: '#F5E4C3' },
    ebony_silver:   { wood: '#2B2D36', trim: '#1C1E26', metal: '#B8C4D0', felt: '#3A284A', gem: '#00E5FF', inlay: '#D8E6F2' },
    ivory_gold:     { wood: '#E8DEC8', trim: '#A88E68', metal: '#DFB14B', felt: '#2E4C46', gem: '#FF3B6B', inlay: '#5C4426' }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const len = bodyLength * S;
  const wid = len * 0.78;
  const thick = 0.036 * S;
  const legH = 0.048 * S;
  const feltH = 0.009 * S;
  const slabBotY = legH;
  const slabMidY = legH + thick * 0.5;
  const slabTopY = legH + thick;
  const winZ = len * 0.14;
  const rWin = wid * 0.195;
  const tipZ = len * 0.50;
  const rearCleftZ = -len * 0.34;
  const lobeX = wid * 0.245;
  const lobeZ = -len * 0.23;
  const rMedallion = wid * 0.125;

  const L = strictLayout({
    S, len, wid, thick, legH, feltH, slabBotY, slabMidY, slabTopY,
    winZ, rWin, tipZ, rearCleftZ, lobeX, lobeZ, rMedallion
  });

  const matWood = makeMat('mat_planchette_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_planchette_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.08, microKind: 'leather'
  });
  const matMetal = makeMat('mat_planchette_brass', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFelt = makeMat('mat_planchette_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_planchette_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matGem = makeMat('mat_planchette_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.38 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });

  const makeCelestialDecal = (decalName, isSun) => makeCanvasDecal(decalName, (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#231814';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E6BD62';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    if (isSun) {
      ctx2d.fillStyle = '#F2C96B';
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const a1 = a - 0.12;
        const a2 = a + 0.12;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * r * 0.76, cy + Math.sin(a) * r * 0.76);
        ctx2d.lineTo(cx + Math.cos(a1) * r * 0.42, cy + Math.sin(a1) * r * 0.42);
        ctx2d.lineTo(cx + Math.cos(a2) * r * 0.42, cy + Math.sin(a2) * r * 0.42);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.36, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#231814';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
      ctx2d.fill();
    } else {
      ctx2d.fillStyle = '#F2C96B';
      ctx2d.beginPath();
      ctx2d.arc(cx - r * 0.06, cy, r * 0.50, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#231814';
      ctx2d.beginPath();
      ctx2d.arc(cx + r * 0.16, cy - r * 0.06, r * 0.42, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#F2C96B';
      for (const [sx, sy, sr] of [[0.34, -0.22, 0.09], [0.40, 0.18, 0.07], [0.16, 0.38, 0.06]]) {
        ctx2d.beginPath();
        ctx2d.arc(cx + sx * r, cy + sy * r, sr * r, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
  }, {
    width: 256, height: 256, roughness: 0.34, metalness: 0.28, clipCircle: true,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.05,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
  });

  const matSunDecal = makeCelestialDecal('mat_planchette_sun_decal', true);
  const matMoonDecal = makeCelestialDecal('mat_planchette_moon_decal', false);

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_planchette_wood) matByName.mat_planchette_wood.color.set(p.wood);
    if (matByName.mat_planchette_trim) matByName.mat_planchette_trim.color.set(p.trim);
    if (matByName.mat_planchette_brass) matByName.mat_planchette_brass.color.set(p.metal);
    if (matByName.mat_planchette_felt) matByName.mat_planchette_felt.color.set(p.felt);
    if (matByName.mat_planchette_gem) {
      matByName.mat_planchette_gem.color.set(gHex);
      setDayEmissive(matByName.mat_planchette_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_planchette_gem, gHex, 1.38);
    }
    for (const dName of ['mat_planchette_sun_decal', 'mat_planchette_moon_decal']) {
      if (matByName[dName]) {
        setDayEmissive(matByName[dName], gHex, 0.05);
        setNightEmissive(matByName[dName], gHex, 0.42);
      }
    }
  });

  const outlineRight = [
    [0, L.tipZ],
    [L.wid * 0.11, L.len * 0.41],
    [L.wid * 0.25, L.len * 0.29],
    [L.wid * 0.39, L.len * 0.14],
    [L.wid * 0.48, -L.len * 0.02],
    [L.wid * 0.50, -L.len * 0.16],
    [L.wid * 0.45, -L.len * 0.31],
    [L.wid * 0.34, -L.len * 0.42],
    [L.wid * 0.20, -L.len * 0.46],
    [L.wid * 0.08, -L.len * 0.41],
    [0, L.rearCleftZ]
  ];
  const bodyContour2D = [...outlineRight];
  for (let i = outlineRight.length - 2; i >= 1; i--) {
    bodyContour2D.push([-outlineRight[i][0], outlineRight[i][1]]);
  }

  const holePts = [];
  const holeSegs = 24;
  for (let i = 0; i < holeSegs; i++) {
    const a = -(i / holeSegs) * Math.PI * 2;
    holePts.push([Math.cos(a) * L.rWin, L.winZ + Math.sin(a) * L.rWin]);
  }

  const bodyGeo = makeBeveledExtrude(bodyContour2D, L.thick * 0.72, 0.007 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    cornerSegments: 2,
    bevelDepth: 0.005 * S,
    bevelSegments: 2,
    holes: [holePts]
  });
  const bodyMesh = markNamedPart(makeMesh('planchette_body', bodyGeo, matWood));
  bodyMesh.rotation.x = Math.PI * 0.5;
  bodyMesh.position.set(0, L.slabMidY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const underPlatePts = [
    [0, L.len * 0.34],
    [L.wid * 0.18, L.len * 0.16],
    [L.wid * 0.28, -L.len * 0.14],
    [L.wid * 0.20, -L.len * 0.30],
    [0, -L.len * 0.20],
    [-L.wid * 0.20, -L.len * 0.30],
    [-L.wid * 0.28, -L.len * 0.14],
    [-L.wid * 0.18, L.len * 0.16]
  ];
  const underHolePts = [];
  for (let i = 0; i < 20; i++) {
    const a = -(i / 20) * Math.PI * 2;
    underHolePts.push([Math.cos(a) * (L.rWin + 0.008 * S), L.winZ + Math.sin(a) * (L.rWin + 0.008 * S)]);
  }
  const underGeo = makeBeveledExtrude(underPlatePts, 0.007 * S, 0.002 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1, holes: [underHolePts]
  });
  const underMesh = makeMesh('planchette_under_plate', underGeo, matTrim);
  underMesh.rotation.x = Math.PI * 0.5;
  underMesh.position.set(0, L.slabBotY - 0.003 * S, 0);
  animGroup.add(underMesh);
  underGeo.dispose();

  const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rWin - 0.006 * S, L.slabBotY - 0.004 * S],
    [L.rWin + 0.011 * S, L.slabBotY - 0.004 * S],
    [L.rWin + 0.013 * S, L.slabBotY + 0.004 * S],
    [L.rWin + 0.004 * S, L.slabBotY + 0.006 * S],
    [L.rWin + 0.004 * S, L.slabTopY - 0.004 * S],
    [L.rWin + 0.015 * S, L.slabTopY - 0.002 * S],
    [L.rWin + 0.015 * S, L.slabTopY + 0.007 * S],
    [L.rWin - 0.006 * S, L.slabTopY + 0.007 * S],
    [L.rWin - 0.006 * S, L.slabBotY - 0.004 * S]
  ], 24));
  const sleeveMesh = markNamedPart(makeMesh('planchette_aperture_sleeve', sleeveGeo, matMetal));
  sleeveMesh.position.set(0, 0, L.winZ);
  animGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  const indexNibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.014 * S], [0.008 * S, -0.006 * S], [-0.008 * S, -0.006 * S]],
    0.006 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const indexNib = makeMesh('planchette_index_nib', indexNibGeo, matMetal);
  indexNib.rotation.x = -Math.PI * 0.5;
  indexNib.position.set(0, L.slabTopY + 0.005 * S, L.winZ + L.rWin - 0.005 * S);
  animGroup.add(indexNib);
  indexNibGeo.dispose();

  if (hasLensMagnifier) {
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rWin - 0.003 * S, L.slabTopY + 0.006 * S],
      [L.rWin + 0.012 * S, L.slabTopY + 0.006 * S],
      [L.rWin + 0.014 * S, L.slabTopY + 0.017 * S],
      [L.rWin + 0.004 * S, L.slabTopY + 0.022 * S],
      [L.rWin - 0.004 * S, L.slabTopY + 0.019 * S],
      [L.rWin - 0.003 * S, L.slabTopY + 0.006 * S]
    ], 24));
    const bezelMesh = markNamedPart(makeMesh('planchette_lens_bezel', bezelGeo, matMetal));
    bezelMesh.position.set(0, 0, L.winZ);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const lensGeo = makeLatheProfile([
      [0, L.slabTopY + 0.004 * S],
      [L.rWin * 0.62, L.slabTopY + 0.006 * S],
      [L.rWin - 0.001 * S, L.slabTopY + 0.011 * S],
      [L.rWin - 0.001 * S, L.slabTopY + 0.015 * S],
      [L.rWin * 0.65, L.slabTopY + 0.022 * S],
      [0, L.slabTopY + 0.025 * S]
    ], 22);
    const lensMesh = markNamedPart(makeMesh('planchette_magnifying_lens', lensGeo, matGlass, false));
    lensMesh.position.set(0, 0, L.winZ);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, 0.014 * S, 0.020 * S, 0.003 * S, 1, 2.8));
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) * 0.5;
      const cl = makeMesh(`planchette_bezel_clamp_${i + 1}`, clampGeo, matMetal);
      cl.position.set(
        Math.sin(a) * (L.rWin + 0.010 * S),
        L.slabTopY + 0.013 * S,
        L.winZ + Math.cos(a) * (L.rWin + 0.010 * S)
      );
      cl.rotation.y = a;
      animGroup.add(cl);
    }
    clampGeo.dispose();
  } else {
    const eyeletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rWin - 0.005 * S, L.slabTopY + 0.006 * S],
      [L.rWin + 0.011 * S, L.slabTopY + 0.006 * S],
      [L.rWin + 0.008 * S, L.slabTopY + 0.012 * S],
      [L.rWin - 0.005 * S, L.slabTopY + 0.010 * S],
      [L.rWin - 0.005 * S, L.slabTopY + 0.006 * S]
    ], 24));
    const eyeletMesh = markNamedPart(makeMesh('planchette_aperture_rim', eyeletGeo, matMetal));
    eyeletMesh.position.set(0, 0, L.winZ);
    animGroup.add(eyeletMesh);
    eyeletGeo.dispose();
  }

  const tipCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.044 * S],
    [0.032 * S, -0.012 * S],
    [0.020 * S, -0.026 * S],
    [0, -0.018 * S],
    [-0.020 * S, -0.026 * S],
    [-0.032 * S, -0.012 * S]
  ], L.thick + 0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }));
  const tipCap = markNamedPart(makeMesh('planchette_tip_ferrule', tipCapGeo, matMetal));
  tipCap.rotation.x = Math.PI * 0.5;
  tipCap.position.set(0, L.slabMidY, L.tipZ - 0.026 * S);
  animGroup.add(tipCap);
  tipCapGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.slabTopY + 0.013 * S, L.tipZ - 0.036 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0 }
  }));
  const tipGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  const tipGem = markNamedPart(makeMesh('planchette_tip_gem', tipGemGeo, matGem, false));
  tipGem.scale.set(0.95, 0.65, 1.35);
  corePivot.add(tipGem);
  tipGemGeo.dispose();

  const legPositions = [
    ['front', 0, L.len * 0.34],
    ['rear_l', L.lobeX * 0.96, L.lobeZ - 0.02 * S],
    ['rear_r', -L.lobeX * 0.96, L.lobeZ - 0.02 * S]
  ];
  const legGeo = makeLatheProfile([
    [0, L.feltH - 0.002 * S],
    [0.015 * S, L.feltH - 0.002 * S],
    [0.019 * S, L.feltH + 0.012 * S],
    [0.012 * S, L.legH * 0.58],
    [0.022 * S, L.slabBotY - 0.004 * S],
    [0.022 * S, L.slabBotY + 0.010 * S],
    [0, L.slabBotY + 0.010 * S]
  ], 14);
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.slabBotY - 0.008 * S],
    [0.026 * S, L.slabBotY - 0.008 * S],
    [0.028 * S, L.slabBotY + 0.002 * S],
    [0, L.slabBotY + 0.002 * S]
  ], 14));
  const padGeo = makeLatheProfile([
    [0, 0],
    [0.019 * S, 0],
    [0.020 * S, L.feltH * 0.65],
    [0.017 * S, L.feltH + 0.002 * S],
    [0, L.feltH + 0.002 * S]
  ], 14);

  for (const [tag, lx, lz] of legPositions) {
    const leg = makeMesh(`planchette_leg_${tag}`, legGeo, matWood);
    leg.position.set(lx, 0, lz);
    animGroup.add(leg);

    const collar = makeMesh(`planchette_leg_collar_${tag}`, collarGeo, matMetal);
    collar.position.set(lx, 0, lz);
    animGroup.add(collar);

    const pad = makeMesh(`planchette_felt_pad_${tag}`, padGeo, matFelt);
    pad.position.set(lx, 0, lz);
    animGroup.add(pad);
  }
  legGeo.dispose();
  collarGeo.dispose();
  padGeo.dispose();

  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.slabTopY - 0.003 * S],
    [L.rMedallion + 0.005 * S, L.slabTopY - 0.003 * S],
    [L.rMedallion + 0.006 * S, L.slabTopY + 0.004 * S],
    [L.rMedallion, L.slabTopY + 0.007 * S],
    [0, L.slabTopY + 0.007 * S]
  ], 20));
  const medL = markNamedPart(makeMesh('planchette_medallion_l', medGeo, matMetal));
  medL.position.set(L.lobeX, 0, L.lobeZ);
  animGroup.add(medL);

  const medR = markNamedPart(makeMesh('planchette_medallion_r', medGeo, matMetal));
  medR.position.set(-L.lobeX, 0, L.lobeZ);
  animGroup.add(medR);
  medGeo.dispose();

  const decalDiam = L.rMedallion * 1.76;
  mountSurfaceDecal('planchette_sun_decal', medL, matSunDecal, [decalDiam, decalDiam], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('planchette_moon_decal', medR, matMoonDecal, [decalDiam, decalDiam], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const baseStuds = [
    [L.wid * 0.34, L.len * 0.06],
    [-L.wid * 0.34, L.len * 0.06],
    [L.wid * 0.16, L.len * 0.31],
    [-L.wid * 0.16, L.len * 0.31]
  ];
  for (let i = 0; i < baseStuds.length; i++) {
    const [sx, sz] = baseStuds[i];
    const st = makeMesh(`planchette_rivet_${i + 1}`, studGeo, matMetal);
    st.position.set(sx, L.slabTopY + 0.003 * S, sz);
    animGroup.add(st);
  }

  if (hasFiligreeCrown) {
    const crescentPts = [];
    for (let i = 0; i <= 10; i++) {
      const t = (i / 10) * Math.PI;
      const a = -Math.PI * 0.18 + t * 1.36;
      const rx = 0.044 * S;
      const rz = 0.036 * S;
      crescentPts.push([Math.cos(a) * rx, L.slabTopY + 0.005 * S, L.rearCleftZ + 0.058 * S - Math.sin(a) * rz]);
    }
    const crescentGeo = makeTaperedTube(crescentPts, [0.003 * S, 0.009 * S, 0.003 * S], 14, 8, {
      profile: 'd_trim', normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('planchette_rear_crescent', crescentGeo, matMetal)));
    crescentGeo.dispose();

    const rearGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    const rearGem = makeMesh('planchette_rear_star_gem', rearGemGeo, matGem, false);
    rearGem.scale.set(1.0, 0.55, 1.0);
    rearGem.position.set(0, L.slabTopY + 0.009 * S, L.rearCleftZ + 0.056 * S);
    animGroup.add(rearGem);
    rearGemGeo.dispose();

    for (const sgn of [1, -1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const railPts = [
        [sgn * L.wid * 0.14, L.slabTopY + 0.004 * S, L.len * 0.34],
        [sgn * L.wid * 0.30, L.slabTopY + 0.005 * S, L.len * 0.18],
        [sgn * L.wid * 0.42, L.slabTopY + 0.005 * S, -L.len * 0.02],
        [sgn * L.wid * 0.43, L.slabTopY + 0.005 * S, -L.len * 0.22],
        [sgn * L.wid * 0.30, L.slabTopY + 0.004 * S, -L.len * 0.37],
        [sgn * L.wid * 0.13, L.slabTopY + 0.004 * S, -L.len * 0.36]
      ];
      const railGeo = makeTaperedTube(railPts, [0.004 * S, 0.0075 * S, 0.008 * S, 0.007 * S, 0.005 * S, 0.0035 * S], 18, 6, {
        profile: 'd_trim', normalHint: [0, 1, 0]
      });
      animGroup.add(markNamedPart(makeMesh(`planchette_filigree_rail_${tag}`, railGeo, matMetal)));
      railGeo.dispose();

      const rearStud = makeMesh(`planchette_filigree_stud_${tag}`, studGeo, matMetal);
      rearStud.position.set(sgn * L.wid * 0.36, L.slabTopY + 0.005 * S, -L.len * 0.33);
      animGroup.add(rearStud);
    }

    const bridgeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wid * 0.16, 0.007 * S, 0.018 * S, 0.0025 * S, 1, 2.6));
    const bridgeBar = makeMesh('planchette_cleft_clasp', bridgeBarGeo, matMetal);
    bridgeBar.position.set(0, L.slabTopY + 0.004 * S, L.rearCleftZ + 0.016 * S);
    animGroup.add(bridgeBar);
    bridgeBarGeo.dispose();
  }
  studGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.slabMidY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('lens_focus', animGroup, [0, L.slabTopY + 0.008 * S, L.winZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_planchette_body',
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