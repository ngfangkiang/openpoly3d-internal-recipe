// Asset: giant_clam_pearl_shell | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Sculpted fluted giant clam with concave nacre valves, ruffled mantle, reef base & hinged upper shell
// Rig: hinge_mechanism (lid_pivot at rear umbo) | Interactive openable pearl container

export const meta = {
  id: 'giant_clam_pearl_shell',
  name: 'Giant Clam Pearl Shell',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['underwater', 'clam', 'pearl', 'shell', 'ocean', 'coastal', 'treasure', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the nacreous lower valve mantle bed for pearl or oceanic relic pickups',
    top_stack: 'Crown of the upper fluted shell valve for stacking starfish, shells, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coral_nacre',
      options: ['coral_nacre', 'abyssal_amethyst', 'golden_atoll']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shellWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.75,
      max: 1.25,
      step: 0.05
    },
    hasPearlCluster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Coral Nacre Giant Clam',
      values: { colorway: 'coral_nacre', accentColor: '', shellWidth: 0.96, hasPearlCluster: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Tidepool Shell',
      values: { colorway: 'golden_atoll', accentColor: '', shellWidth: 0.76, hasPearlCluster: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Atoll Sovereign Clam',
      values: { colorway: 'golden_atoll', accentColor: '#FF9E2C', shellWidth: 1.24, hasPearlCluster: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Abyssal Clam',
      values: { colorway: 'abyssal_amethyst', accentColor: '#00E5FF', shellWidth: 1.02, hasPearlCluster: true, openAmount: 0.70, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Reef Shell',
      values: { colorway: 'abyssal_amethyst', accentColor: '#FF3B6B', shellWidth: 1.14, hasPearlCluster: false, openAmount: 0.40, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'coral_reef_cluster',
    'wooden_fishing_crate',
    'brass_ship_lantern',
    'pirate_spyglass_relic'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube,
    makeLatheProfile, makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coral_nacre', 'abyssal_amethyst', 'golden_atoll'], 'coral_nacre');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shellWidth = clamp(options.shellWidth, 0.75, 1.25, 0.96);
  const hasPearlCluster = options.hasPearlCluster !== undefined ? Boolean(options.hasPearlCluster) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, shellWidth, hasPearlCluster, openAmount, nightMode, scale: scaleVal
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
    coral_nacre: {
      shellOuter: '#E7B9A8',
      shellRidge: '#D18670',
      nacreInner: '#F9EFF4',
      mantle: '#2A8D96',
      sandRock: '#8E8475',
      pearl: '#FFF8EE',
      glow: '#72E6FF',
      coral: '#E45C73',
      brass: '#D4A24C'
    },
    abyssal_amethyst: {
      shellOuter: '#676084',
      shellRidge: '#4A4366',
      nacreInner: '#DDD5F2',
      mantle: '#5F3B8F',
      sandRock: '#4F5566',
      pearl: '#EAF6FF',
      glow: '#00E5FF',
      coral: '#FF3B6B',
      brass: '#92A0B0'
    },
    golden_atoll: {
      shellOuter: '#E4C898',
      shellRidge: '#C59A5A',
      nacreInner: '#FFF5E1',
      mantle: '#2F7F6E',
      sandRock: '#9E8E72',
      pearl: '#FFF2D2',
      glow: '#FF9E2C',
      coral: '#D85E45',
      brass: '#E6B84C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.coral_nacre;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const shellW = shellWidth * S;
  const shellD = 0.76 * S;
  const bowlDepth = 0.165 * S;
  const wallT = 0.032 * S;
  const plinthH = 0.115 * S;
  const hingeY = plinthH + bowlDepth * 0.92;
  const hingeZ = -shellD * 0.44;
  const rPearl = 0.084 * S;
  const rBabyPearl = 0.036 * S;
  const pearlCenterZ = hingeZ + shellD * 0.50;
  const pearlCenterY = hingeY - 0.014 * S;

  const L = strictLayout({
    S,
    shellW,
    shellD,
    bowlDepth,
    wallT,
    plinthH,
    hingeY,
    hingeZ,
    rPearl,
    rBabyPearl,
    pearlCenterZ,
    pearlCenterY
  });

  const matShellOuter = makeMat('mat_clam_shell_outer', 'stone_mineral', {
    color: pal.shellOuter,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    normalScale: 0.35,
    weathering: roleProfile.weatheringPreset
  });
  const matShellRidge = makeMat('mat_clam_shell_ridge', 'secondary_trim', {
    color: pal.shellRidge,
    roughness: 0.70,
    metalness: 0.03,
    microTexture: true,
    microKind: 'horn_bone',
    normalScale: 0.42
  });
  const matNacre = makeMat('mat_clam_nacre_inner', 'primary_surface', {
    color: pal.nacreInner,
    roughness: 0.24,
    metalness: 0.14,
    hdrClearcoat: 0.85,
    hdrClearcoatRoughness: 0.12
  });
  const matMantle = makeMat('mat_clam_mantle', 'organic_skin', {
    color: pal.mantle,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'hide_wrinkle',
    normalScale: 0.38
  });
  const matRock = makeMat('mat_clam_seabed_rock', 'stone_mineral', {
    color: pal.sandRock,
    roughness: 0.90,
    metalness: 0.01,
    microTexture: true,
    microKind: 'stone',
    normalScale: 0.50
  });
  const matCoral = makeMat('mat_clam_coral_accent', 'cloth_accent', {
    color: pal.coral,
    roughness: 0.62,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.35
  });
  const matBrass = makeMat('mat_clam_brass_trim', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matPearl = makeMat('mat_clam_pearl', 'glass_clear', {
    color: pal.pearl,
    roughness: 0.10,
    metalness: 0.16,
    clearcoat: 0.92,
    clearcoatRoughness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.42 : 0.08,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });
  const matGlow = makeMat('mat_clam_bio_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coral_nacre;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clam_shell_outer) matByName.mat_clam_shell_outer.color.set(p.shellOuter);
    if (matByName.mat_clam_shell_ridge) matByName.mat_clam_shell_ridge.color.set(p.shellRidge);
    if (matByName.mat_clam_nacre_inner) matByName.mat_clam_nacre_inner.color.set(p.nacreInner);
    if (matByName.mat_clam_mantle) matByName.mat_clam_mantle.color.set(p.mantle);
    if (matByName.mat_clam_seabed_rock) matByName.mat_clam_seabed_rock.color.set(p.sandRock);
    if (matByName.mat_clam_coral_accent) matByName.mat_clam_coral_accent.color.set(p.coral);
    if (matByName.mat_clam_brass_trim) matByName.mat_clam_brass_trim.color.set(p.brass);
    if (matByName.mat_clam_pearl) {
      matByName.mat_clam_pearl.color.set(p.pearl);
      setDayEmissive(matByName.mat_clam_pearl, gHex, 0.08);
      setNightEmissive(matByName.mat_clam_pearl, gHex, 0.42);
    }
    if (matByName.mat_clam_bio_glow) {
      matByName.mat_clam_bio_glow.color.set(gHex);
      setDayEmissive(matByName.mat_clam_bio_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_clam_bio_glow, gHex, 1.45);
    }
  });

  // Helper: concave double-walled clam valve loft along +Z from z=0 (hinge) to z=shellD (lip)
  const buildValveLoftGeo = (isUpper, inset = 0, wallScale = 1.0) => {
    const signY = isUpper ? 1 : -1;
    const zPts = [0.0, 0.14, 0.34, 0.58, 0.80, 0.94, 1.0].map((u) => [0, 0, u * L.shellD]);
    const wFracs = [0.22, 0.56, 0.86, 1.00, 0.95, 0.72, 0.40];
    const dFracs = [0.20, 0.62, 0.94, 1.00, 0.80, 0.44, 0.14];
    const makeCrescentSection = (halfW, depthY, thickY, scallopAmp) => {
      const pts = [];
      const steps = 10;
      for (let i = 0; i <= steps; i++) {
        const f = i / steps;
        const a = Math.PI * (1 - f);
        const x = Math.cos(a) * halfW;
        const flute = Math.sin(f * Math.PI * 5) * scallopAmp;
        const y = signY * (Math.sin(a) * depthY + flute);
        pts.push([x, y]);
      }
      for (let i = steps; i >= 0; i--) {
        const f = i / steps;
        const a = Math.PI * (1 - f);
        const innerHalfW = Math.max(0.012 * S, halfW - thickY * 0.95);
        const innerDepth = Math.max(0.008 * S, depthY - thickY);
        const x = Math.cos(a) * innerHalfW;
        const y = signY * Math.sin(a) * innerDepth;
        pts.push([x, y]);
      }
      return pts;
    };
    const stations = zPts.map((_, idx) => {
      const u = idx / (zPts.length - 1);
      const halfW = Math.max(0.03 * S, L.shellW * 0.5 * wFracs[idx] - inset);
      const depthY = Math.max(0.018 * S, L.bowlDepth * dFracs[idx] - inset * 0.5);
      const thickY = L.wallT * wallScale * (0.72 + 0.28 * Math.sin(u * Math.PI));
      const scallopAmp = (u > 0.45 ? 0.014 * S * (u - 0.35) : 0) * (inset > 0 ? 0.2 : 1.0);
      return { t: u, profile: makeCrescentSection(halfW, depthY, thickY, scallopAmp) };
    });
    return makeLoftSurface(zPts, stations, {
      tubularSeg: lodSeg(18, 12),
      radialSeg: lodSeg(22, 14),
      normalHint: [1, 0, 0],
      binormalHint: [0, 1, 0],
      smoothCapNormals: true
    });
  };

  // Helper: radiating fluted shell rib curve along outer valve contour
  const buildFlutedRibs = (parent, prefix, isUpper, addScutes) => {
    const signY = isUpper ? 1 : -1;
    const ribAnglesDeg = [-48, -32, -16, 0, 16, 32, 48];
    const wFracs = (u) => 0.22 + 0.78 * Math.sin(Math.pow(u, 0.72) * Math.PI * 0.88);
    const dFracs = (u) => 0.20 + 0.80 * Math.sin(Math.pow(u, 0.78) * Math.PI * 0.94);

    for (const [rIdx, deg] of ribAnglesDeg.entries()) {
      const ang = (deg * Math.PI) / 180;
      const sinA = Math.sin(ang);
      const cosA = Math.cos(ang);
      const pts = [];
      const radii = [];
      const segs = 7;
      for (let i = 0; i <= segs; i++) {
        const u = i / segs;
        const z = 0.04 * L.shellD + u * 0.92 * L.shellD * (0.84 + 0.16 * cosA);
        const x = sinA * L.shellW * 0.54 * wFracs(u);
        const crossFrac = Math.min(0.92, Math.abs(x) / Math.max(0.05 * S, L.shellW * 0.5 * wFracs(u)));
        const domeY = Math.sqrt(Math.max(0.08, 1 - crossFrac * crossFrac)) * L.bowlDepth * dFracs(u);
        const y = signY * (domeY + 0.008 * S);
        pts.push([x, y, z]);
        radii.push((0.015 + 0.022 * u) * S);
      }
      const ribGeo = makeTaperedTube(pts, radii, lodSeg(10, 6), lodSeg(7, 5), {
        profile: 'd_trim',
        aspect: 1.15,
        normalHint: [0, signY, 0],
        capEnds: true
      });
      const ribMesh = makeMesh(`${prefix}_rib_${rIdx + 1}`, ribGeo, matShellRidge);
      parent.add(ribMesh);
      ribGeo.dispose();

      if (addScutes && Math.abs(deg) <= 34) {
        const scutePos = pts[5];
        const scuteGeo = bakeConvexEdgeHighlight(makeRoundedBox(
          0.072 * S, 0.024 * S, 0.042 * S, 0.008 * S, 1, 2.4, 0.82
        ));
        const scute = makeMesh(`${prefix}_scute_${rIdx + 1}`, scuteGeo, matShellRidge);
        scute.position.set(scutePos[0], scutePos[1] + signY * 0.016 * S, scutePos[2]);
        scute.rotation.set(signY * -0.42, -ang * 0.65, 0);
        parent.add(scute);
        scuteGeo.dispose();
      }
    }
  };

  // 1. Seabed Limestone Plinth Base & Secondary Reef Rocks (y >= 0)
  const plinthGeo = makeSmoothBlob(0.42 * S, {
    wSeg: lodSeg(16, 10),
    hSeg: lodSeg(10, 8),
    amp: 0.08,
    freq: 2.6,
    scaleX: (L.shellW / (0.80 * S)) * 0.98,
    scaleY: 0.30,
    scaleZ: 0.92,
    seed: 11
  });
  const plinthMesh = markNamedPart(makeMesh('seabed_rock_plinth', plinthGeo, matRock));
  plinthMesh.position.set(0, L.plinthH * 0.72, L.hingeZ + L.shellD * 0.44);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pebbleGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.1, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.0, seed: 23 });
  for (const [pIdx, px, pz, sc, ry] of [
    [1, -L.shellW * 0.44, L.hingeZ + L.shellD * 0.72, 1.05, 0.4],
    [2, L.shellW * 0.42, L.hingeZ + L.shellD * 0.26, 0.85, -0.7]
  ]) {
    const peb = makeMesh(`seabed_pebble_${pIdx}`, pebbleGeo, matRock);
    peb.position.set(px, 0.052 * S * sc, pz);
    peb.scale.set(sc, sc, sc);
    peb.rotation.set(0, ry, 0);
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  // Sunken brass tide-medallion badge on front rock lip + circular canvas decal
  const medallionGeo = makeLatheProfile([
    [0, 0],
    [0.072 * S, 0],
    [0.074 * S, 0.012 * S],
    [0.066 * S, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(18, 12));
  const medallionMesh = markNamedPart(makeMesh('seabed_tide_medallion', medallionGeo, matBrass));
  medallionMesh.position.set(L.shellW * 0.24, L.plinthH * 0.62, L.hingeZ + L.shellD * 0.86);
  medallionMesh.rotation.set(0.28, -0.22, 0);
  animGroup.add(medallionMesh);
  medallionGeo.dispose();

  const matMedallionDecal = makeCanvasDecal('mat_clam_medallion_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2C424E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#72E6FF';
    ctx2d.lineWidth = 6;
    for (let i = -2; i <= 2; i++) {
      const a = -Math.PI * 0.5 + i * 0.36;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.72);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.72 + Math.sin(a) * h * 0.42);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.58, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('clam_medallion_emblem', medallionMesh, matMedallionDecal, [0.115 * S, 0.115 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Lower Clam Valve Bowl, Inner Nacre Liner, Fluted Ribs & Rear Umbo
  const lowerValveGroup = makeOffsetGroup(animGroup, 'lower_valve_group', { pos: [0, L.hingeY, L.hingeZ] });

  const lowerBowlGeo = buildValveLoftGeo(false, 0, 1.0);
  const lowerBowlMesh = markNamedPart(makeMesh('clam_lower_valve', lowerBowlGeo, matShellOuter));
  lowerValveGroup.add(lowerBowlMesh);
  lowerBowlGeo.dispose();

  const lowerNacreGeo = buildValveLoftGeo(false, 0.016 * S, 0.38);
  const lowerNacreMesh = markNamedPart(makeMesh('clam_lower_nacre', lowerNacreGeo, matNacre));
  lowerNacreMesh.position.set(0, 0.010 * S, 0.006 * S);
  lowerValveGroup.add(lowerNacreMesh);
  lowerNacreGeo.dispose();

  buildFlutedRibs(lowerValveGroup, 'lower', false, false);

  const umboGeo = makeSmoothBlob(0.095 * S, { wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 1.55, scaleY: 0.72, scaleZ: 0.95, seed: 31 });
  const lowerUmbo = makeMesh('clam_lower_umbo', umboGeo, matShellRidge);
  lowerUmbo.position.set(0, -0.048 * S, 0.018 * S);
  lowerValveGroup.add(lowerUmbo);

  // Rear Hinge Ligament & Sea-Worn Brass Hinge Rings (Back-3/4 Polish)
  const ligamentGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shellW * 0.26, 0.052 * S, 0.068 * S, 0.018 * S, 2, 2.5));
  const ligamentMesh = markNamedPart(makeMesh('clam_hinge_ligament', ligamentGeo, matShellRidge));
  ligamentMesh.position.set(0, 0, -0.012 * S);
  lowerValveGroup.add(ligamentMesh);
  ligamentGeo.dispose();

  const hingeRingGeo = new THREE.TorusGeometry(0.030 * S, 0.008 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const ring = makeMesh(`clam_hinge_ring_${sx > 0 ? 'l' : 'r'}`, hingeRingGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * L.shellW * 0.11, 0, -0.014 * S);
    lowerValveGroup.add(ring);
  }
  hingeRingGeo.dispose();

  // 3. Ruffled Iridescent Mantle Rim, Cushion & Bioluminescent Eyespots
  const mantleLoopPts = [];
  const mantleSegs = 20;
  for (let i = 0; i < mantleSegs; i++) {
    const a = (i / mantleSegs) * Math.PI * 2;
    const x = Math.cos(a) * L.shellW * 0.37;
    const z = L.shellD * 0.49 + Math.sin(a) * L.shellD * 0.34;
    const waveY = -0.024 * S + Math.sin(a * 7) * 0.014 * S;
    mantleLoopPts.push([x, waveY, z]);
  }
  const mantleRimGeo = makeTaperedTube(mantleLoopPts, 0.028 * S, lodSeg(24, 16), lodSeg(8, 6), {
    closed: true,
    profile: 'round'
  });
  const mantleRimMesh = markNamedPart(makeMesh('clam_mantle_ruffle', mantleRimGeo, matMantle));
  lowerValveGroup.add(mantleRimMesh);
  mantleRimGeo.dispose();

  const cushionGeo = makeSmoothBlob(L.shellW * 0.24, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.0, scaleX: 1.12, scaleY: 0.32, scaleZ: 0.85, seed: 41
  });
  const cushionMesh = markNamedPart(makeMesh('clam_mantle_cushion', cushionGeo, matMantle));
  cushionMesh.position.set(0, -L.bowlDepth * 0.48, L.shellD * 0.49);
  lowerValveGroup.add(cushionMesh);
  cushionGeo.dispose();

  const eyespotGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = -0.95 + (i / 5) * 1.90;
    const ex = Math.sin(ang) * L.shellW * 0.35;
    const ez = L.shellD * 0.50 + Math.cos(ang) * L.shellD * 0.32;
    const spot = makeMesh(`clam_mantle_eyespot_${i + 1}`, eyespotGeo, matGlow, false);
    spot.position.set(ex, -0.008 * S + (i % 2 === 0 ? 0.008 * S : -0.004 * S), ez);
    lowerValveGroup.add(spot);
  }
  eyespotGeo.dispose();

  // 4. Optional Hero Pearl & Companion Pearl Cluster (hasPearlCluster)
  if (hasPearlCluster) {
    const cradleGeo = makeLatheProfile([
      [0, 0],
      [L.rPearl * 0.86, 0],
      [L.rPearl * 0.96, 0.016 * S],
      [L.rPearl * 0.78, 0.028 * S],
      [L.rPearl * 0.54, 0.014 * S],
      [0, 0.010 * S]
    ], lodSeg(18, 12));
    const cradleMesh = markNamedPart(makeMesh('clam_pearl_cradle', cradleGeo, matBrass));
    cradleMesh.position.set(0, L.pearlCenterY - L.rPearl * 0.90, L.pearlCenterZ);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const glowRingGeo = new THREE.TorusGeometry(L.rPearl * 0.78, 0.010 * S, 8, 18);
    const glowRing = makeMesh('clam_pearl_glow_ring', glowRingGeo, matGlow, false);
    glowRing.rotation.x = Math.PI * 0.5;
    glowRing.position.set(0, L.pearlCenterY - L.rPearl * 0.68, L.pearlCenterZ);
    animGroup.add(glowRing);
    glowRingGeo.dispose();

    const heroPearlGeo = new THREE.SphereGeometry(L.rPearl, lodSeg(22, 14), lodSeg(16, 10));
    const heroPearl = markNamedPart(makeMesh('clam_hero_pearl', heroPearlGeo, matPearl));
    heroPearl.position.set(0, L.pearlCenterY, L.pearlCenterZ);
    animGroup.add(heroPearl);
    heroPearlGeo.dispose();

    const babyPearlGeo = new THREE.SphereGeometry(L.rBabyPearl, lodSeg(14, 10), lodSeg(10, 8));
    for (const [bIdx, bx, by, bz, bSc] of [
      [1, -L.rPearl * 1.38, -0.036 * S, 0.042 * S, 1.0],
      [2, L.rPearl * 1.28, -0.042 * S, -0.055 * S, 0.84]
    ]) {
      const bp = makeMesh(`clam_baby_pearl_${bIdx}`, babyPearlGeo, matPearl);
      bp.position.set(bx, L.pearlCenterY + by, L.pearlCenterZ + bz);
      bp.scale.set(bSc, bSc, bSc);
      animGroup.add(bp);
    }
    babyPearlGeo.dispose();
  }

  // 5. Asymmetric Reef Coral Sprig & Barnacles on Seabed Rock (Right-Front Focal Accent)
  const coralRootX = -L.shellW * 0.36;
  const coralRootZ = L.hingeZ + L.shellD * 0.76;
  const coralBranches = [
    [[coralRootX, 0.05 * S, coralRootZ], [coralRootX - 0.04 * S, 0.14 * S, coralRootZ + 0.02 * S], [coralRootX - 0.07 * S, 0.23 * S, coralRootZ + 0.04 * S]],
    [[coralRootX - 0.03 * S, 0.11 * S, coralRootZ + 0.01 * S], [coralRootX + 0.02 * S, 0.18 * S, coralRootZ + 0.05 * S], [coralRootX + 0.04 * S, 0.24 * S, coralRootZ + 0.07 * S]],
    [[coralRootX - 0.04 * S, 0.13 * S, coralRootZ + 0.02 * S], [coralRootX - 0.09 * S, 0.17 * S, coralRootZ - 0.02 * S], [coralRootX - 0.12 * S, 0.21 * S, coralRootZ - 0.04 * S]]
  ];
  for (const [cIdx, cPts] of coralBranches.entries()) {
    const cGeo = makeTaperedTube(cPts, [0.022 * S, 0.016 * S, 0.009 * S], 8, 7, { capEnds: true });
    const cMesh = makeMesh(`reef_coral_branch_${cIdx + 1}`, cGeo, matCoral);
    animGroup.add(cMesh);
    cGeo.dispose();
  }

  const barnacleGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.022 * S, 0.018 * S],
    [0.014 * S, 0.028 * S],
    [0.008 * S, 0.022 * S],
    [0, 0.016 * S]
  ], 10);
  for (const [bIdx, bx, by, bz, bSc] of [
    [1, -L.shellW * 0.28, L.plinthH * 0.64, L.hingeZ + L.shellD * 0.84, 1.0],
    [2, -L.shellW * 0.23, L.plinthH * 0.58, L.hingeZ + L.shellD * 0.88, 0.72],
    [3, L.shellW * 0.36, L.plinthH * 0.60, L.hingeZ + L.shellD * 0.68, 0.88]
  ]) {
    const barn = makeMesh(`reef_barnacle_${bIdx}`, barnacleGeo, matShellOuter);
    barn.position.set(bx, by, bz);
    barn.scale.set(bSc, bSc, bSc);
    barn.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
    animGroup.add(barn);
  }

  // 6. Hinged Upper Clam Valve (lid_pivot Zeroed Rest Pose -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.28, 0, 0] });

  const upperBowlGeo = buildValveLoftGeo(true, 0, 1.0);
  const upperBowlMesh = markNamedPart(makeMesh('clam_upper_valve', upperBowlGeo, matShellOuter));
  lidOffset.add(upperBowlMesh);
  upperBowlGeo.dispose();

  const upperNacreGeo = buildValveLoftGeo(true, 0.016 * S, 0.38);
  const upperNacreMesh = markNamedPart(makeMesh('clam_upper_nacre', upperNacreGeo, matNacre));
  upperNacreMesh.position.set(0, -0.010 * S, 0.006 * S);
  lidOffset.add(upperNacreMesh);
  upperNacreGeo.dispose();

  buildFlutedRibs(lidOffset, 'upper', true, true);

  const upperUmbo = makeMesh('clam_upper_umbo', umboGeo, matShellRidge);
  upperUmbo.position.set(0, 0.048 * S, 0.018 * S);
  lidOffset.add(upperUmbo);
  umboGeo.dispose();

  // Asymmetric 5-Point Stylized Sea Star & Barnacle Pair on Upper Shell
  const starPts = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI * 0.5;
    const rad = (i % 2 === 0 ? 0.088 : 0.038) * S;
    starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.020 * S, 0.008 * S, {
    axis: 'y',
    cornerRadius: 0.010 * S,
    bevelSegments: 2
  }));
  const seaStar = markNamedPart(makeMesh('clam_upper_seastar', starGeo, matCoral));
  seaStar.position.set(L.shellW * 0.22, L.bowlDepth * 0.86, L.shellD * 0.52);
  seaStar.rotation.set(0.18, 0.35, -0.32);
  lidOffset.add(seaStar);
  starGeo.dispose();

  for (const [ubIdx, ux, uy, uz, uSc] of [
    [1, -L.shellW * 0.20, L.bowlDepth * 0.82, L.shellD * 0.28, 0.86],
    [2, -L.shellW * 0.14, L.bowlDepth * 0.88, L.shellD * 0.22, 0.64]
  ]) {
    const ub = makeMesh(`clam_upper_barnacle_${ubIdx}`, barnacleGeo, matShellOuter);
    ub.position.set(ux, uy, uz);
    ub.scale.set(uSc, uSc, uSc);
    ub.rotation.set(-0.20, ubIdx * 1.4, 0.22);
    lidOffset.add(ub);
  }
  barnacleGeo.dispose();

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.pearlCenterY, L.pearlCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.bowlDepth + 0.028 * S, L.shellD * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_clam_shell',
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