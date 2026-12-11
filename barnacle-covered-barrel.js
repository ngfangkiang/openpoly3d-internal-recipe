// Asset: barnacle_covered_barrel | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Blueprint: Coopered hollow nautical barrel (makeLatheProfile) + hinged batten lid (lid_pivot),
// iron hoops, hemp rope wrap, clustered calcified barnacles, wet kelp fronds & bioluminescent interior orb.

export const meta = {
  id: 'barnacle_covered_barrel',
  name: 'Barnacle-Covered Barrel',
  pack: 'fishing_cozy',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['nautical', 'barrel', 'barnacle', 'maritime', 'dock', 'container', 'prop', 'weathered'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow barrel cavity for sunken loot, bait, or glowing sea-relic pickups',
    top_stack: 'Top center of barrel lid for stacking lanterns, rope coils, or small harbor props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'driftwood_oak',
      options: ['driftwood_oak', 'sunken_ebony', 'coral_harbor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.12,
      step: 0.05
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 4,
      step: 1
    },
    hasBarnacleClusters: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Driftwood Harbor Barrel',
      values: {
        colorway: 'driftwood_oak', accentColor: '', barrelHeight: 0.92,
        hoopCount: 4, hasBarnacleClusters: true, openAmount: 0.0, nightMode: false
      }
    },
    compact_min: {
      label: 'Small Clean Rum Keg',
      values: {
        colorway: 'sunken_ebony', accentColor: '', barrelHeight: 0.72,
        hoopCount: 2, hasBarnacleClusters: false, openAmount: 0.0, nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Reef-Encrusted Cask',
      values: {
        colorway: 'coral_harbor', accentColor: '', barrelHeight: 1.12,
        hoopCount: 4, hasBarnacleClusters: true, openAmount: 0.6, nightMode: false
      }
    },
    night_or_state: {
      label: 'Bioluminescent Sunken Cask',
      values: {
        colorway: 'sunken_ebony', accentColor: '#00E5FF', barrelHeight: 0.92,
        hoopCount: 3, hasBarnacleClusters: true, openAmount: 0.5, nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Mid-Height Dock Barrel',
      values: {
        colorway: 'coral_harbor', accentColor: '#FF9E2C', barrelHeight: 0.82,
        hoopCount: 3, hasBarnacleClusters: false, openAmount: 0.25, nightMode: false
      }
    }
  },
  relatedAssets: [
    'dockside_rope_bollard',
    'weathered_wooden_crab_trap',
    'brass_harbor_oil_lantern',
    'sunken_anchor_chain_pile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['driftwood_oak', 'sunken_ebony', 'coral_harbor'], 'driftwood_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.72, 1.12, 0.92);
  const hoopCount = clampInt(options.hoopCount, 2, 4, 4);
  const hasBarnacleClusters = options.hasBarnacleClusters !== undefined ? Boolean(options.hasBarnacleClusters) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hoopCount, hasBarnacleClusters, openAmount, nightMode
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
    driftwood_oak: {
      wood: '#8A6343', woodDark: '#5C412B', iron: '#3A414A', brass: '#C99A48',
      barnacle: '#D8D4C5', barnacleCore: '#4B4554', kelp: '#2F6F4E', rope: '#B89B6A',
      brine: '#2A5963', glow: '#38F2D6'
    },
    sunken_ebony: {
      wood: '#564B42', woodDark: '#362F2A', iron: '#2F3640', brass: '#A8894B',
      barnacle: '#C5C9C2', barnacleCore: '#3B3647', kelp: '#225947', rope: '#8C7B5C',
      brine: '#1F4454', glow: '#00E5FF'
    },
    coral_harbor: {
      wood: '#9A683E', woodDark: '#6A4426', iron: '#443E3B', brass: '#DDA84B',
      barnacle: '#E5DDD0', barnacleCore: '#5E4652', kelp: '#3B8456', rope: '#C9AA74',
      brine: '#2E6A73', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.driftwood_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = barrelHeight / 0.92;
  const barrelH = barrelHeight;
  const rBot = 0.255 * S;
  const rBelly = 0.335 * S;
  const rTop = 0.270 * S;
  const wallT = 0.034 * S;
  const floorY = 0.062 * S;
  const lidH = 0.044 * S;
  const lidHingeY = barrelH;
  const lidHingeZ = -rTop;

  const L = strictLayout({
    S, barrelH, rBot, rBelly, rTop, wallT, floorY, lidH, lidHingeY, lidHingeZ,
    hoopCount, hasBarnacleClusters
  });

  const evalBarrelR = (y) => {
    const t = Math.max(0, Math.min(1, y / L.barrelH));
    const baseR = L.rBot + (L.rTop - L.rBot) * t;
    const bulge = Math.sin(t * Math.PI) * (L.rBelly - (L.rBot + L.rTop) * 0.5);
    return baseR + bulge;
  };

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_iron_hoop', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_fitting', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBarnacle = makeMat('mat_barnacle_shell', 'stone_mineral', {
    color: pal.barnacle, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matBarnacleCore = makeMat('mat_barnacle_core', 'organic_skin', {
    color: pal.barnacleCore, roughness: 0.58, metalness: 0.04
  });
  const matKelp = makeMat('mat_seaweed_kelp', 'cloth_accent', {
    color: pal.kelp, roughness: 0.42, metalness: 0.04
  });
  const matRope = makeMat('mat_rope_hemp', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matBrine = makeMat('mat_interior_brine', 'primary_surface', {
    color: pal.brine, roughness: 0.16, metalness: 0.12
  });
  const matBioGlow = makeMat('mat_bio_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.driftwood_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_iron_hoop) matByName.mat_iron_hoop.color.set(p.iron);
    if (matByName.mat_brass_fitting) matByName.mat_brass_fitting.color.set(p.brass);
    if (matByName.mat_barnacle_shell) matByName.mat_barnacle_shell.color.set(p.barnacle);
    if (matByName.mat_barnacle_core) matByName.mat_barnacle_core.color.set(p.barnacleCore);
    if (matByName.mat_seaweed_kelp) matByName.mat_seaweed_kelp.color.set(p.kelp);
    if (matByName.mat_rope_hemp) matByName.mat_rope_hemp.color.set(p.rope);
    if (matByName.mat_interior_brine) matByName.mat_interior_brine.color.set(p.brine);
    if (matByName.mat_bio_glow) {
      matByName.mat_bio_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bio_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_bio_glow, gHex, 1.35);
    }
  });

  const radialSeg = lodSeg(24, 16);
  const bodyProfile = [[0, 0], [L.rBot, 0]];
  const bodySteps = 10;
  for (let i = 1; i <= bodySteps; i++) {
    const y = (i / bodySteps) * L.barrelH;
    bodyProfile.push([evalBarrelR(y), y]);
  }
  bodyProfile.push([L.rTop - L.wallT * 0.5, L.barrelH + 0.004 * S]);
  bodyProfile.push([L.rTop - L.wallT, L.barrelH - 0.006 * S]);
  for (let i = bodySteps - 1; i >= 1; i--) {
    const y = L.floorY + ((i / bodySteps) * (L.barrelH - L.floorY - 0.01 * S));
    bodyProfile.push([Math.max(0.06 * S, evalBarrelR(y) - L.wallT), y]);
  }
  bodyProfile.push([L.rBot - L.wallT, L.floorY]);
  bodyProfile.push([0, L.floorY]);

  const bodyGeo = makeLatheProfile(bodyProfile, radialSeg, null, 28);
  const bodyMesh = markNamedPart(makeMesh('barrel_body', bodyGeo, matWood));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const chimeBotGeo = makeLatheProfile([
    [L.rBot - 0.008 * S, 0],
    [L.rBot + 0.010 * S, 0.004 * S],
    [L.rBot + 0.012 * S, 0.044 * S],
    [evalBarrelR(0.052 * S) - 0.006 * S, 0.052 * S]
  ], radialSeg, null, 24);
  const chimeBot = makeMesh('barrel_chime_base', chimeBotGeo, matWoodDark);
  animGroup.add(chimeBot);
  chimeBotGeo.dispose();

  const rimTopY0 = L.barrelH - 0.042 * S;
  const rimCollarGeo = makeLatheProfile([
    [evalBarrelR(rimTopY0) - 0.006 * S, rimTopY0],
    [evalBarrelR(rimTopY0) + 0.009 * S, rimTopY0 + 0.005 * S],
    [L.rTop + 0.009 * S, L.barrelH - 0.004 * S],
    [L.rTop - 0.008 * S, L.barrelH]
  ], radialSeg, null, 24);
  const rimCollar = makeMesh('barrel_rim_collar', rimCollarGeo, matWoodDark);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const hoopFracTable = {
    2: [0.16, 0.84],
    3: [0.15, 0.50, 0.85],
    4: [0.14, 0.36, 0.64, 0.86]
  };
  const hoopFracs = hoopFracTable[L.hoopCount] || hoopFracTable[4];
  const hoopHalfH = 0.024 * S;
  const hoopThick = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  const lapPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, hoopHalfH * 2.15, 0.016 * S, 0.004 * S, 1, 2.8));

  for (let hi = 0; hi < hoopFracs.length; hi++) {
    const yMid = hoopFracs[hi] * L.barrelH;
    const y0 = yMid - hoopHalfH;
    const y1 = yMid + hoopHalfH;
    const r0 = evalBarrelR(y0);
    const r1 = evalBarrelR(y1);
    const rMid = evalBarrelR(yMid);
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [r0 - 0.006 * S, y0],
      [r0 + hoopThick, y0 + 0.004 * S],
      [rMid + hoopThick + 0.002 * S, yMid],
      [r1 + hoopThick, y1 - 0.004 * S],
      [r1 - 0.006 * S, y1]
    ], radialSeg, null, 22));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hi + 1}`, hoopGeo, matIron));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const lapPlate = makeMesh(`barrel_hoop_lap_${hi + 1}`, lapPlateGeo, matIron);
    lapPlate.position.set(0, yMid, -(rMid + hoopThick * 0.65));
    animGroup.add(lapPlate);

    const rRiv = rMid + hoopThick + 0.001 * S;
    for (let ri = 0; ri < 6; ri++) {
      const ang = (ri / 6) * Math.PI * 2 + (hi % 2) * (Math.PI / 6);
      const rivet = makeMesh(`barrel_rivet_${hi + 1}_${ri + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.sin(ang) * rRiv, yMid, Math.cos(ang) * rRiv);
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();
  lapPlateGeo.dispose();

  const bungY = L.barrelH * 0.52;
  const rBungHost = evalBarrelR(bungY);
  const bungCollarGeo = makeLatheProfile([
    [0, -0.014 * S], [0.044 * S, -0.014 * S], [0.048 * S, 0.006 * S],
    [0.036 * S, 0.014 * S], [0.026 * S, 0.014 * S], [0.026 * S, 0.002 * S], [0, 0.002 * S]
  ], 14, null, 24);
  const bungCollar = markNamedPart(makeMesh('barrel_bung_collar', bungCollarGeo, matBrass));
  bungCollar.rotation.z = -Math.PI * 0.5;
  bungCollar.position.set(rBungHost - 0.002 * S, bungY, 0);
  animGroup.add(bungCollar);
  bungCollarGeo.dispose();

  const bungStopperGeo = makeLatheProfile([
    [0, -0.006 * S], [0.023 * S, -0.006 * S], [0.027 * S, 0.024 * S], [0.021 * S, 0.028 * S], [0, 0.028 * S]
  ], 12, null, 22);
  const bungStopper = makeMesh('barrel_bung_stopper', bungStopperGeo, matWoodDark);
  bungStopper.rotation.z = -Math.PI * 0.5;
  bungStopper.position.set(rBungHost + 0.004 * S, bungY, 0);
  animGroup.add(bungStopper);
  bungStopperGeo.dispose();

  const ropeWrapGeo = wrapRibbonOnSurface(
    (y) => evalBarrelR(y) + 0.004 * S,
    L.barrelH * 0.21,
    L.barrelH * 0.30,
    { turns: 2.35, samples: 44, thickness: 0.018 * S, width: 0.020 * S, embed: 0.003 * S, startDeg: 25, profile: 'round' }
  );
  const ropeWrap = markNamedPart(makeMesh('barrel_rope_wrap', ropeWrapGeo, matRope));
  animGroup.add(ropeWrap);
  ropeWrapGeo.dispose();

  const catchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.032 * S], [0.044 * S, 0.032 * S], [0.034 * S, -0.042 * S], [0, -0.056 * S], [-0.034 * S, -0.042 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const catchPlate = markNamedPart(makeMesh('barrel_front_catch', catchPlateGeo, matBrass));
  catchPlate.position.set(0, L.barrelH - 0.048 * S, evalBarrelR(L.barrelH - 0.048 * S) + 0.006 * S);
  animGroup.add(catchPlate);
  catchPlateGeo.dispose();

  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.072 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  for (const [sideTag, sx] of [['l', 0.095 * S], ['r', -0.095 * S]]) {
    const hBase = makeMesh(`barrel_hinge_base_${sideTag}`, hingeBaseGeo, matIron);
    hBase.position.set(sx, L.barrelH - 0.038 * S, -evalBarrelR(L.barrelH - 0.038 * S) - 0.004 * S);
    animGroup.add(hBase);
  }
  hingeBaseGeo.dispose();

  const matStencil = makeCanvasDecal('mat_barrel_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(236, 224, 198, 0.86)';
    ctx2d.fillStyle = 'rgba(236, 224, 198, 0.86)';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, w * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.lineTo(w * 0.5, h * 0.62);
    ctx2d.moveTo(w * 0.37, h * 0.35);
    ctx2d.lineTo(w * 0.63, h * 0.35);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, w * 0.16, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx2d.stroke();
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARBOR #07', w * 0.5, h * 0.85, w - 24);
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.04, transparent: true });

  mountSurfaceDecal('barrel_front_stencil', bodyMesh, matStencil, [0.22 * S, 0.22 * S], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const rBrine = (L.rBot - L.wallT) * 0.92;
  const brineGeo = makeSmoothBlob(rBrine, {
    wSeg: 14, hSeg: 8, amp: 0.05, freq: 3.2, scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0, seed: 11
  });
  const brineMesh = markNamedPart(makeMesh('barrel_brine_bed', brineGeo, matBrine));
  brineMesh.position.set(0, L.floorY + 0.14 * S, 0);
  animGroup.add(brineMesh);
  brineGeo.dispose();

  const rOrb = 0.072 * S;
  const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(rOrb, 1)));
  const orbMesh = markNamedPart(makeMesh('barrel_glow_orb', orbGeo, matBioGlow, false));
  orbMesh.position.set(0.02 * S, L.floorY + 0.20 * S, 0.02 * S);
  animGroup.add(orbMesh);
  orbGeo.dispose();

  const floatRingGeo = new THREE.TorusGeometry(rOrb * 1.08, 0.010 * S, 8, 16);
  const floatRing = makeMesh('barrel_orb_net_ring', floatRingGeo, matRope);
  floatRing.rotation.set(Math.PI * 0.42, 0.25, 0.15);
  floatRing.position.set(0.02 * S, L.floorY + 0.20 * S, 0.02 * S);
  animGroup.add(floatRing);
  floatRingGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rTop - L.wallT - 0.008 * S, -0.024 * S],
    [L.rTop - L.wallT - 0.004 * S, 0],
    [L.rTop + 0.006 * S, 0.004 * S],
    [L.rTop + 0.004 * S, L.lidH * 0.72],
    [L.rTop * 0.88, L.lidH],
    [0, L.lidH + 0.012 * S]
  ], radialSeg, null, 26);
  const lidMesh = markNamedPart(makeMesh('barrel_lid', lidGeo, matWood));
  lidMesh.position.set(0, 0, L.rTop);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.022 * S, L.rTop * 1.56, 0.006 * S, 1, 2.8));
  for (const [bTag, bx] of [['l', 0.095 * S], ['r', -0.095 * S]]) {
    const batten = makeMesh(`lid_batten_${bTag}`, battenGeo, matWoodDark);
    batten.position.set(bx, L.lidH + 0.006 * S, L.rTop);
    lidOffset.add(batten);
  }
  battenGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.145 * S, 0.004 * S, 1, 2.8));
  const knuckleGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.044 * S, 10);
  for (const [hTag, hx] of [['l', 0.095 * S], ['r', -0.095 * S]]) {
    const strap = makeMesh(`lid_hinge_strap_${hTag}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.lidH + 0.018 * S, 0.068 * S);
    lidOffset.add(strap);

    const knuckle = makeMesh(`lid_hinge_knuckle_${hTag}`, knuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, 0.006 * S, 0);
    lidOffset.add(knuckle);
  }
  hingeStrapGeo.dispose();
  knuckleGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.066 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const hasp = makeMesh('lid_latch_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.012 * S, L.rTop * 2.0 + 0.010 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const handlePts = [
    [-0.068 * S, L.lidH + 0.006 * S, L.rTop + 0.032 * S],
    [-0.042 * S, L.lidH + 0.046 * S, L.rTop + 0.032 * S],
    [0, L.lidH + 0.056 * S, L.rTop + 0.032 * S],
    [0.042 * S, L.lidH + 0.046 * S, L.rTop + 0.032 * S],
    [0.068 * S, L.lidH + 0.006 * S, L.rTop + 0.032 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 12, 8, { profile: 'round', capEnds: true });
  const lidHandle = markNamedPart(makeMesh('lid_rope_handle', handleGeo, matRope));
  lidOffset.add(lidHandle);
  handleGeo.dispose();

  if (L.hasBarnacleClusters) {
    const makeBarnacleGeo = (rBase, height) => makeLatheProfile([
      [0, -0.012 * S],
      [rBase * 1.05, -0.006 * S],
      [rBase, 0.004 * S],
      [rBase * 0.78, height * 0.52],
      [rBase * 0.52, height],
      [rBase * 0.36, height * 0.94],
      [rBase * 0.26, height * 0.50],
      [0, height * 0.44]
    ], 7, null, 38);

    const barnGeoBig = bakeConvexEdgeHighlight(makeBarnacleGeo(0.038 * S, 0.044 * S));
    const barnGeoMed = bakeConvexEdgeHighlight(makeBarnacleGeo(0.026 * S, 0.032 * S));
    const barnGeoSml = bakeConvexEdgeHighlight(makeBarnacleGeo(0.017 * S, 0.022 * S));
    const coreGeo = new THREE.SphereGeometry(0.012 * S, 6, 5);
    const upVec = new THREE.Vector3(0, 1, 0);
    const nVec = new THREE.Vector3();
    const qAlign = new THREE.Quaternion();
    const eTilt = new THREE.Euler();
    const qTilt = new THREE.Quaternion();

    const sideBarnacles = [
      { azDeg: 46, yFrac: 0.24, sz: 'big' },
      { azDeg: 56, yFrac: 0.29, sz: 'med' },
      { azDeg: 38, yFrac: 0.19, sz: 'med' },
      { azDeg: 62, yFrac: 0.22, sz: 'sml' },
      { azDeg: 49, yFrac: 0.34, sz: 'sml' },
      { azDeg: -52, yFrac: 0.68, sz: 'big' },
      { azDeg: -64, yFrac: 0.62, sz: 'med' },
      { azDeg: -44, yFrac: 0.73, sz: 'sml' },
      { azDeg: -58, yFrac: 0.75, sz: 'med' },
      { azDeg: 108, yFrac: 0.44, sz: 'big' },
      { azDeg: 118, yFrac: 0.50, sz: 'med' },
      { azDeg: 98, yFrac: 0.39, sz: 'sml' },
      { azDeg: -124, yFrac: 0.26, sz: 'big' },
      { azDeg: -134, yFrac: 0.32, sz: 'med' },
      { azDeg: -116, yFrac: 0.21, sz: 'sml' },
      { azDeg: 162, yFrac: 0.72, sz: 'big' },
      { azDeg: 172, yFrac: 0.67, sz: 'med' },
      { azDeg: 152, yFrac: 0.77, sz: 'sml' },
      { azDeg: -168, yFrac: 0.46, sz: 'med' },
      { azDeg: 22, yFrac: 0.12, sz: 'sml' }
    ];

    for (let bi = 0; bi < sideBarnacles.length; bi++) {
      const b = sideBarnacles[bi];
      const ang = (b.azDeg * Math.PI) / 180;
      const y = b.yFrac * L.barrelH;
      const rHost = evalBarrelR(y);
      const rUp = evalBarrelR(Math.min(L.barrelH, y + 0.02 * S));
      const rDn = evalBarrelR(Math.max(0, y - 0.02 * S));
      const slope = (rUp - rDn) / (0.04 * S);
      nVec.set(Math.sin(ang), -slope, Math.cos(ang)).normalize();
      qAlign.setFromUnitVectors(upVec, nVec);
      eTilt.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
      qTilt.setFromEuler(eTilt);

      const geo = b.sz === 'big' ? barnGeoBig : (b.sz === 'med' ? barnGeoMed : barnGeoSml);
      const embedDepth = 0.008 * S;
      const px = Math.sin(ang) * (rHost - embedDepth);
      const pz = Math.cos(ang) * (rHost - embedDepth);

      const barn = makeMesh(`barrel_barnacle_${bi + 1}`, geo, matBarnacle);
      barn.position.set(px, y, pz);
      barn.quaternion.copy(qAlign).multiply(qTilt);
      animGroup.add(barn);

      if (b.sz === 'big') {
        const core = makeMesh(`barrel_barnacle_core_${bi + 1}`, coreGeo, matBarnacleCore);
        core.position.set(px + nVec.x * 0.022 * S, y + nVec.y * 0.022 * S, pz + nVec.z * 0.022 * S);
        animGroup.add(core);
      }
    }

    const lidBarnacles = [
      { x: 0.14 * S, z: L.rTop + 0.09 * S, sz: 'big' },
      { x: 0.18 * S, z: L.rTop + 0.04 * S, sz: 'med' },
      { x: 0.11 * S, z: L.rTop + 0.14 * S, sz: 'sml' },
      { x: -0.15 * S, z: L.rTop - 0.08 * S, sz: 'med' },
      { x: -0.19 * S, z: L.rTop - 0.03 * S, sz: 'sml' }
    ];
    for (let li = 0; li < lidBarnacles.length; li++) {
      const lb = lidBarnacles[li];
      const geo = lb.sz === 'big' ? barnGeoBig : (lb.sz === 'med' ? barnGeoMed : barnGeoSml);
      const lBarn = makeMesh(`lid_barnacle_${li + 1}`, geo, matBarnacle);
      lBarn.position.set(lb.x, L.lidH - 0.002 * S, lb.z);
      lBarn.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
      lidOffset.add(lBarn);
    }

    barnGeoBig.dispose();
    barnGeoMed.dispose();
    barnGeoSml.dispose();
    coreGeo.dispose();

    const sporeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    const sporeSpots = [
      { azDeg: 50, yFrac: 0.27 },
      { azDeg: -56, yFrac: 0.66 },
      { azDeg: 112, yFrac: 0.46 },
      { azDeg: 166, yFrac: 0.70 }
    ];
    for (let si = 0; si < sporeSpots.length; si++) {
      const sp = sporeSpots[si];
      const ang = (sp.azDeg * Math.PI) / 180;
      const y = sp.yFrac * L.barrelH;
      const rSp = evalBarrelR(y) + 0.018 * S;
      const spore = makeMesh(`barrel_bio_spore_${si + 1}`, sporeGeo, matBioGlow, false);
      spore.position.set(Math.sin(ang) * rSp, y, Math.cos(ang) * rSp);
      spore.rotation.set(0.4 * si, ang, 0.3 * si);
      animGroup.add(spore);
    }
    sporeGeo.dispose();

    const kelpConfigs = [
      { azDeg: -38, yStart: 0.94, yEnd: 0.48, swayDeg: -10, width: 0.024 * S },
      { azDeg: -48, yStart: 0.92, yEnd: 0.58, swayDeg: 8, width: 0.019 * S },
      { azDeg: 74, yStart: 0.88, yEnd: 0.44, swayDeg: 12, width: 0.022 * S },
      { azDeg: 146, yStart: 0.90, yEnd: 0.52, swayDeg: -9, width: 0.021 * S }
    ];
    for (let ki = 0; ki < kelpConfigs.length; ki++) {
      const kc = kelpConfigs[ki];
      const pts = [];
      const rads = [];
      const steps = 6;
      for (let j = 0; j <= steps; j++) {
        const u = j / steps;
        const y = (kc.yStart + (kc.yEnd - kc.yStart) * u) * L.barrelH;
        const az = ((kc.azDeg + Math.sin(u * Math.PI * 1.4) * kc.swayDeg) * Math.PI) / 180;
        const rOff = j === 0 ? -0.008 * S : 0.015 * S + Math.sin(u * Math.PI) * 0.008 * S;
        const r = evalBarrelR(y) + rOff;
        pts.push([Math.sin(az) * r, y, Math.cos(az) * r]);
        rads.push(kc.width * (1.0 - 0.55 * u));
      }
      const kelpGeo = makeTaperedTube(pts, rads, 12, 6, {
        profile: 'ribbon', aspect: 0.26, normalHint: [0, 1, 0], capEnds: true
      });
      const kelp = makeMesh(`barrel_kelp_frond_${ki + 1}`, kelpGeo, matKelp);
      animGroup.add(kelp);
      kelpGeo.dispose();
    }
  }

  addSocket('interior_socket', animGroup, [0, L.floorY + 0.22 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.026 * S, L.rTop], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_barrel_body',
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