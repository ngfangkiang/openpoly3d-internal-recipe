// Asset: floor_stand_globe | Pack: interior | OpenPoly3D V1.0 Recipe
// Antique library floor-standing terrestrial globe with turned cradle frame, meridian arc, horizon ring, and compass shelf.

export const meta = {
  id: 'floor_stand_globe',
  name: 'Antique Floor Stand Globe',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'rotary_prop', 'decorative_fixture', 'customizable_colorway'],
  sceneTags: ['globe', 'antique', 'study', 'library', 'interior', 'furniture', 'brass', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the lower compass shelf for placing a small magnifying glass or trinket',
    top_stack: 'Crown finial mount atop the brass meridian ring for ambient status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_mahogany',
      options: ['antique_mahogany', 'nautical_walnut', 'celestial_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    globeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.21,
      min: 0.16,
      max: 0.26,
      step: 0.02
    },
    hasHorizonRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCompassShelf: {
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
      label: 'Mahogany Library Globe',
      values: { colorway: 'antique_mahogany', accentColor: '', globeRadius: 0.21, hasHorizonRing: true, hasCompassShelf: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimalist Open Meridian',
      values: { colorway: 'nautical_walnut', accentColor: '', globeRadius: 0.16, hasHorizonRing: false, hasCompassShelf: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Imperial Observatory Globe',
      values: { colorway: 'celestial_ebony', accentColor: '', globeRadius: 0.26, hasHorizonRing: true, hasCompassShelf: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Illuminated Study Globe',
      values: { colorway: 'antique_mahogany', accentColor: '#FF9E2C', globeRadius: 0.22, hasHorizonRing: true, hasCompassShelf: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek Pedestal Compass Globe',
      values: { colorway: 'nautical_walnut', accentColor: '#00E5FF', globeRadius: 0.20, hasHorizonRing: false, hasCompassShelf: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'library_reading_armchair',
    'antique_brass_telescope',
    'mahogany_bookcase_cabinet',
    'vintage_bankers_desk_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_mahogany', 'nautical_walnut', 'celestial_ebony'], 'antique_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const globeRadius = clamp(options.globeRadius, 0.16, 0.26, 0.21);
  const hasHorizonRing = options.hasHorizonRing !== undefined ? Boolean(options.hasHorizonRing) : true;
  const hasCompassShelf = options.hasCompassShelf !== undefined ? Boolean(options.hasCompassShelf) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, globeRadius, hasHorizonRing, hasCompassShelf, nightMode, scale: scaleVal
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
    antique_mahogany: {
      wood: '#7A3E24', woodDark: '#522816', brass: '#D4A24C', bronze: '#6E5538',
      ocean: '#DFC99B', land: '#9E7B4F', landEdge: '#6E4C28', glow: '#FF9E2C'
    },
    nautical_walnut: {
      wood: '#8A5B36', woodDark: '#5E3D22', brass: '#D8B058', bronze: '#4F5A66',
      ocean: '#5C9EAD', land: '#D6B77A', landEdge: '#6E5A36', glow: '#FFD166'
    },
    celestial_ebony: {
      wood: '#36323A', woodDark: '#221F26', brass: '#E2B854', bronze: '#5A5248',
      ocean: '#23395B', land: '#C9A24B', landEdge: '#E8C97A', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rGlobe = globeRadius * S;
  const rMeridian = rGlobe + 0.026 * S;
  const rHorizonIn = rMeridian + 0.018 * S;
  const rHorizonOut = rHorizonIn + 0.068 * S;
  const rHorizonMid = (rHorizonIn + rHorizonOut) * 0.5;
  const rFoot = Math.max(0.24 * S, rHorizonMid + 0.025 * S);
  const rShelfRim = rFoot * 0.84;
  const rShelf = Math.min(0.145 * S, rShelfRim - 0.045 * S);
  const shelfY = 0.25 * S;
  const cradleY = shelfY + 0.24 * S;
  const globeCenterY = cradleY + rMeridian + 0.028 * S;
  const axialTiltRad = -23.5 * Math.PI / 180;

  const L = strictLayout({
    S, rGlobe, rMeridian, rHorizonIn, rHorizonOut, rHorizonMid,
    rFoot, rShelfRim, rShelf, shelfY, cradleY, globeCenterY, axialTiltRad,
    hasHorizonRing, hasCompassShelf
  });

  const matWood = makeMat('mat_globe_wood', 'wood_natural', {
    color: pal.wood, roughness: Math.max(0.70, roleProfile.roughnessLadder.fabricOrWood || 0.72), metalness: 0.03
  });
  const matWoodDark = makeMat('mat_globe_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.66, metalness: 0.04, microKind: 'wood'
  });
  const matBrass = makeMat('mat_globe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBronze = makeMat('mat_globe_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
  });
  const matGlow = makeMat('mat_globe_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matGlobeMap = makeCanvasDecal('mat_globe_map', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.ocean;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(72, 52, 30, 0.24)';
    ctx2d.lineWidth = 1.5;
    for (let i = 1; i < 12; i++) {
      const gx = (w / 12) * i;
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 0);
      ctx2d.lineTo(gx, h);
      ctx2d.stroke();
    }
    for (let j = 1; j < 6; j++) {
      const gy = (h / 6) * j;
      ctx2d.beginPath();
      ctx2d.moveTo(0, gy);
      ctx2d.lineTo(w, gy);
      ctx2d.stroke();
    }

    const drawLand = (pts) => {
      ctx2d.beginPath();
      pts.forEach(([px, py], idx) => {
        if (idx === 0) ctx2d.moveTo(px * w, py * h);
        else ctx2d.lineTo(px * w, py * h);
      });
      ctx2d.closePath();
      ctx2d.fillStyle = pal.land;
      ctx2d.fill();
      ctx2d.strokeStyle = pal.landEdge;
      ctx2d.lineWidth = 2.5;
      ctx2d.stroke();
    };

    drawLand([[0.10, 0.22], [0.24, 0.18], [0.30, 0.30], [0.25, 0.44], [0.18, 0.42], [0.11, 0.33]]);
    drawLand([[0.24, 0.50], [0.33, 0.54], [0.31, 0.78], [0.26, 0.84], [0.22, 0.65]]);
    drawLand([[0.45, 0.20], [0.62, 0.16], [0.82, 0.22], [0.86, 0.38], [0.74, 0.48], [0.62, 0.44], [0.54, 0.36], [0.46, 0.34]]);
    drawLand([[0.47, 0.41], [0.59, 0.43], [0.62, 0.58], [0.55, 0.78], [0.49, 0.74], [0.45, 0.55]]);
    drawLand([[0.76, 0.62], [0.87, 0.60], [0.89, 0.74], [0.78, 0.76]]);
    drawLand([[0.02, 0.90], [0.98, 0.90], [0.98, 0.99], [0.02, 0.99]]);

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.5);
    ctx2d.lineTo(w, h * 0.5);
    ctx2d.stroke();

    ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.45)';
    ctx2d.lineWidth = 1.5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.38, h * 0.58, 16, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.landEdge;
    ctx2d.font = 'bold 14px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ATLANTIC', w * 0.38, h * 0.46, 72);
    ctx2d.fillText('PACIFIC', w * 0.12, h * 0.62, 68);
  }, {
    width: 512,
    height: 256,
    roughness: 0.38,
    metalness: 0.05,
    transparent: false,
    polygonOffset: false,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.28,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_mahogany;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_globe_wood) matByName.mat_globe_wood.color.set(p.wood);
    if (matByName.mat_globe_wood_dark) matByName.mat_globe_wood_dark.color.set(p.woodDark);
    if (matByName.mat_globe_brass) matByName.mat_globe_brass.color.set(p.brass);
    if (matByName.mat_globe_bronze) matByName.mat_globe_bronze.color.set(p.bronze);
    if (matByName.mat_globe_glow) {
      matByName.mat_globe_glow.color.set(gHex);
      setDayEmissive(matByName.mat_globe_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_globe_glow, gHex, 1.45);
    }
    if (matByName.mat_globe_map) {
      setDayEmissive(matByName.mat_globe_map, '#000000', 0.0);
      setNightEmissive(matByName.mat_globe_map, gHex, 0.28);
    }
  });

  // 1. Four splayed turned tripod/quadruped legs with brass ferrule feet & radial stretchers
  const footGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.024 * S, 0.012 * S], [0.022 * S, 0.026 * S],
    [0.017 * S, 0.036 * S], [0.021 * S, 0.048 * S], [0, 0.048 * S]
  ], 12);
  const collarGeo = makeLatheProfile([
    [0, 0], [0.025 * S, 0], [0.028 * S, 0.012 * S], [0.024 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);

  const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  const shelfAnchorR = L.hasCompassShelf ? L.rShelf - 0.015 * S : 0.045 * S;

  for (const [idx, ang] of legAngles.entries()) {
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const fx = ca * L.rFoot;
    const fz = sa * L.rFoot;
    const jx = ca * L.rShelfRim;
    const jz = sa * L.rShelfRim;

    const foot = markNamedPart(makeMesh(`stand_foot_${idx + 1}`, footGeo, matBrass));
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);

    const lowerLegPts = [
      [fx, 0.034 * S, fz],
      [ca * (L.rFoot * 0.96), L.shelfY * 0.45, sa * (L.rFoot * 0.96)],
      [jx, L.shelfY, jz]
    ];
    const lowerLegGeo = makeTaperedTube(lowerLegPts, [0.016 * S, 0.021 * S, 0.022 * S], 10, 10, { capEnds: true });
    const lowerLeg = markNamedPart(makeMesh(`stand_leg_${idx + 1}`, lowerLegGeo, matWood));
    animGroup.add(lowerLeg);
    lowerLegGeo.dispose();

    const collar = makeMesh(`stand_leg_collar_${idx + 1}`, collarGeo, matBrass);
    collar.position.set(jx, L.shelfY - 0.012 * S, jz);
    animGroup.add(collar);

    makeStrutBetween(
      `stand_stretcher_${idx + 1}`,
      [jx, L.shelfY, jz],
      [ca * shelfAnchorR, L.shelfY, sa * shelfAnchorR],
      [0.014 * S, 0.012 * S],
      matWoodDark,
      { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
    );

    const archPts = [
      [jx, L.shelfY, jz],
      [ca * (L.rShelfRim * 0.72), L.shelfY + (L.cradleY - L.shelfY) * 0.42, sa * (L.rShelfRim * 0.72)],
      [ca * (0.042 * S), L.cradleY - 0.015 * S, sa * (0.042 * S)],
      [0, L.cradleY, 0]
    ];
    const archGeo = makeTaperedTube(archPts, [0.017 * S, 0.015 * S, 0.014 * S, 0.013 * S], 12, 8, { capEnds: true });
    const arch = makeMesh(`stand_cradle_arch_${idx + 1}`, archGeo, matWood);
    animGroup.add(arch);
    archGeo.dispose();
  }
  footGeo.dispose();
  collarGeo.dispose();

  // 2. Lower Compass Shelf (structural toggle) or minimal forged hub ring
  if (L.hasCompassShelf) {
    const shelfGeo = makeLatheProfile([
      [0, -0.016 * S], [L.rShelf * 0.88, -0.016 * S], [L.rShelf, -0.006 * S],
      [L.rShelf, 0.010 * S], [L.rShelf * 0.94, 0.016 * S], [0, 0.016 * S]
    ], 24);
    const shelfMesh = markNamedPart(makeMesh('compass_shelf_disc', shelfGeo, matWoodDark));
    shelfMesh.position.set(0, L.shelfY, 0);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    const bezel = makeMesh('compass_brass_bezel', new THREE.TorusGeometry(L.rShelf * 0.82, 0.008 * S, 8, 28), matBrass);
    bezel.rotation.x = Math.PI / 2;
    bezel.position.set(0, L.shelfY + 0.017 * S, 0);
    animGroup.add(bezel);

    const matCompassDecal = makeCanvasDecal('mat_compass_rose_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.46;
      ctx2d.fillStyle = '#F3E5C8';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#6E4C28';
      ctx2d.lineWidth = 6;
      ctx2d.stroke();

      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const len = i % 2 === 0 ? rad * 0.72 : rad * 0.48;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + Math.cos(a - 0.14) * rad * 0.16, cy + Math.sin(a - 0.14) * rad * 0.16);
        ctx2d.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
        ctx2d.lineTo(cx + Math.cos(a + 0.14) * rad * 0.16, cy + Math.sin(a + 0.14) * rad * 0.16);
        ctx2d.closePath();
        ctx2d.fillStyle = i % 2 === 0 ? '#8C2F2B' : '#3A414A';
        ctx2d.fill();
      }

      ctx2d.fillStyle = '#3E2B14';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('N', cx, cy - rad * 0.80, 36);
      ctx2d.fillText('S', cx, cy + rad * 0.80, 36);
      ctx2d.fillText('E', cx + rad * 0.80, cy, 36);
      ctx2d.fillText('W', cx - rad * 0.80, cy, 36);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.08 });

    const decalDiam = L.rShelf * 1.48;
    mountSurfaceDecal('compass_rose_face', shelfMesh, matCompassDecal, [decalDiam, decalDiam], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const jewel = makeMesh('compass_center_jewel', new THREE.SphereGeometry(0.013 * S, 10, 8), matGlow, false);
    jewel.scale.set(1, 0.55, 1);
    jewel.position.set(0, L.shelfY + 0.022 * S, 0);
    animGroup.add(jewel);
  } else {
    const hubGeo = makeLatheProfile([
      [0, -0.024 * S], [0.036 * S, -0.018 * S], [0.056 * S, 0], [0.038 * S, 0.018 * S], [0, 0.024 * S]
    ], 14);
    const hubMesh = markNamedPart(makeMesh('stand_center_hub', hubGeo, matBronze));
    hubMesh.position.set(0, L.shelfY, 0);
    animGroup.add(hubMesh);
    hubGeo.dispose();
  }

  // 3. Optional Wide Wooden Horizon Ring & 4 Turned Baluster Columns
  if (L.hasHorizonRing) {
    const hThick = 0.028 * S;
    const horizonGeo = makeLatheProfile([
      [L.rHorizonIn, -hThick * 0.5],
      [L.rHorizonOut - 0.006 * S, -hThick * 0.5],
      [L.rHorizonOut, -hThick * 0.25],
      [L.rHorizonOut, hThick * 0.25],
      [L.rHorizonOut - 0.006 * S, hThick * 0.5],
      [L.rHorizonIn, hThick * 0.5],
      [L.rHorizonIn, -hThick * 0.5]
    ], 32);
    const horizonRing = markNamedPart(makeMesh('globe_horizon_ring', horizonGeo, matWood));
    horizonRing.position.set(0, L.globeCenterY, 0);
    animGroup.add(horizonRing);
    horizonGeo.dispose();

    const innerRim = makeMesh('horizon_rim_inner', new THREE.TorusGeometry(L.rHorizonIn + 0.004 * S, 0.005 * S, 8, 32), matBrass);
    innerRim.rotation.x = Math.PI / 2;
    innerRim.position.set(0, L.globeCenterY + hThick * 0.5 + 0.002 * S, 0);
    const outerRim = makeMesh('horizon_rim_outer', new THREE.TorusGeometry(L.rHorizonOut - 0.004 * S, 0.005 * S, 8, 36), matBrass);
    outerRim.rotation.x = Math.PI / 2;
    outerRim.position.set(0, L.globeCenterY + hThick * 0.5 + 0.002 * S, 0);
    animGroup.add(innerRim, outerRim);

    const balusterH = L.globeCenterY - L.shelfY;
    const balusterGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.017 * S, balusterH * 0.14], [0.025 * S, balusterH * 0.34],
      [0.015 * S, balusterH * 0.62], [0.022 * S, balusterH * 0.84], [0.018 * S, balusterH], [0, balusterH]
    ], 12);
    for (const [idx, ang] of legAngles.entries()) {
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const bx = ca * L.rHorizonMid;
      const bz = sa * L.rHorizonMid;
      const baluster = makeMesh(`horizon_baluster_${idx + 1}`, balusterGeo, matWoodDark);
      baluster.position.set(bx, L.shelfY, bz);
      animGroup.add(baluster);

      if (Math.abs(L.rHorizonMid - L.rShelfRim) > 0.006 * S) {
        makeStrutBetween(
          `baluster_bracket_${idx + 1}`,
          [ca * L.rShelfRim, L.shelfY, sa * L.rShelfRim],
          [bx, L.shelfY, bz],
          0.015 * S,
          matBrass,
          { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
        );
      }
    }
    balusterGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.007 * S, 0.028 * S, 0.003 * S, 1, 2.8));
    for (const [ci, cAng] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
      const plaque = makeMesh(`horizon_cardinal_plaque_${ci + 1}`, plaqueGeo, matBrass);
      plaque.position.set(Math.cos(cAng) * L.rHorizonMid, L.globeCenterY + hThick * 0.5 + 0.004 * S, Math.sin(cAng) * L.rHorizonMid);
      plaque.rotation.y = -cAng + Math.PI * 0.5;
      animGroup.add(plaque);
    }
    plaqueGeo.dispose();
  }

  // 4. Brass Meridian Cradle Cup, Full Graduated Brass Meridian Ring & Polar Finials
  const cradleGeo = makeLatheProfile([
    [0, -0.028 * S], [0.036 * S, -0.022 * S], [0.044 * S, 0.004 * S],
    [0.034 * S, 0.032 * S], [0.024 * S, 0.044 * S], [0, 0.044 * S]
  ], 14);
  const cradleCup = markNamedPart(makeMesh('meridian_cradle_cup', cradleGeo, matBrass));
  cradleCup.position.set(0, L.cradleY, 0);
  animGroup.add(cradleCup);
  cradleGeo.dispose();

  const thumbscrew = makeMesh('meridian_lock_screw', new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 8, 12), matBronze);
  thumbscrew.position.set(0, L.cradleY + 0.012 * S, 0.036 * S);
  animGroup.add(thumbscrew);

  const meridianPts = [];
  const meridianSegs = 40;
  for (let i = 0; i < meridianSegs; i++) {
    const theta = (i / meridianSegs) * Math.PI * 2;
    meridianPts.push([
      Math.cos(theta) * L.rMeridian,
      L.globeCenterY + Math.sin(theta) * L.rMeridian,
      0
    ]);
  }
  const meridianGeo = makeTaperedTube(meridianPts, 0.011 * S, meridianSegs, 8, {
    closed: true, profile: 'rect', aspect: 0.52, normalHint: [0, 0, 1]
  });
  const meridianRing = markNamedPart(makeMesh('brass_meridian_ring', meridianGeo, matBrass));
  animGroup.add(meridianRing);
  meridianGeo.dispose();

  const crownFinialGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.012 * S, 0.014 * S], [0.017 * S, 0.026 * S], [0.005 * S, 0.044 * S], [0, 0.048 * S]
  ], 12);
  const crownFinial = markNamedPart(makeMesh('meridian_crown_finial', crownFinialGeo, matBrass));
  crownFinial.position.set(0, L.globeCenterY + L.rMeridian + 0.004 * S, 0);
  animGroup.add(crownFinial);
  crownFinialGeo.dispose();

  const crownOrb = makeMesh('meridian_crown_orb', new THREE.SphereGeometry(0.010 * S, 10, 8), matGlow, false);
  crownOrb.position.set(0, L.globeCenterY + L.rMeridian + 0.050 * S, 0);
  animGroup.add(crownOrb);

  // 5. Tilted 23.5-degree Axial Mount -> Zeroed Rotary Globe Pivot
  const globeAxialTilt = makeGroup('globe_axial_tilt');
  globeAxialTilt.position.set(0, L.globeCenterY, 0);
  globeAxialTilt.rotation.set(0, 0, L.axialTiltRad);
  animGroup.add(globeAxialTilt);

  makeStrutBetween('polar_axle_north', [0, L.rGlobe - 0.015 * S, 0], [0, L.rMeridian + 0.006 * S, 0], 0.007 * S, matBronze, { parent: globeAxialTilt, embed: 0.004 * S, radialSeg: 8 });
  makeStrutBetween('polar_axle_south', [0, -L.rGlobe + 0.015 * S, 0], [0, -L.rMeridian - 0.006 * S, 0], 0.007 * S, matBronze, { parent: globeAxialTilt, embed: 0.004 * S, radialSeg: 8 });

  const timeDialGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.007 * S], [0, 0.007 * S]], 16);
  const timeDial = makeMesh('north_pole_time_dial', timeDialGeo, matBrass);
  timeDial.position.set(0, L.rGlobe + 0.006 * S, 0);
  globeAxialTilt.add(timeDial);
  timeDialGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', globeAxialTilt, [0, 0, 0], {
    role: 'globe_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 3.5, spinAxis: 'y' }
  }));

  const sphereGeo = new THREE.SphereGeometry(L.rGlobe, 32, 20);
  const globeMesh = markNamedPart(makeMesh('terrestrial_globe_sphere', sphereGeo, matGlobeMap));
  rotorPivot.add(globeMesh);
  sphereGeo.dispose();

  const eqBand = makeMesh('globe_equator_band', new THREE.TorusGeometry(L.rGlobe + 0.002 * S, 0.0042 * S, 8, 36), matBrass);
  eqBand.rotation.x = Math.PI / 2;
  rotorPivot.add(eqBand);

  const poleCapGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.018 * S, 0.008 * S], [0, 0.010 * S]], 12);
  const capN = makeMesh('globe_cap_north', poleCapGeo, matBrass);
  capN.position.set(0, L.rGlobe - 0.003 * S, 0);
  const capS = makeMesh('globe_cap_south', poleCapGeo, matBrass);
  capS.position.set(0, -L.rGlobe + 0.003 * S, 0);
  capS.rotation.x = Math.PI;
  rotorPivot.add(capN, capS);
  poleCapGeo.dispose();

  // 6. Standard Sockets & Colliders
  addSocket('tabletop_center', animGroup, [0, L.shelfY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.globeCenterY + L.rMeridian + 0.058 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_floor_globe_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(globeMesh, {
    name: 'col_floor_globe_sphere',
    type: 'sphere',
    parentNode: rotorPivot,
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