// Asset: ship_compass | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Gimbaled nautical ship's binnacle compass with hinged brass hood, rotating needle, Kelvin corrector spheres & oil lamp.

export const meta = {
  id: 'ship_compass',
  name: 'Ship Compass',
  pack: 'fishing_cozy',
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
  affordances: ['placeable_floor', 'openable_container', 'nautical_instrument', 'customizable_colorway'],
  sceneTags: ['nautical', 'ship', 'compass', 'binnacle', 'brass', 'maritime', 'navigation', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of compass bowl above the gimbaled rose dial for status VFX or relic markers',
    top_stack: 'Crown of the hinged brass binnacle hood for small nautical props or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'weathered_copper', 'captain_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.55,
      max: 1.15,
      step: 0.05
    },
    hasCorrectorSpheres: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Brass Binnacle',
      values: {
        colorway: 'royal_brass',
        accentColor: '',
        pedestalHeight: 0.88,
        hasCorrectorSpheres: true,
        hasSideLamp: true,
        openAmount: 0.65,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Helm Compass',
      values: {
        colorway: 'weathered_copper',
        accentColor: '',
        pedestalHeight: 0.55,
        hasCorrectorSpheres: false,
        hasSideLamp: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Captain Ebony Binnacle',
      values: {
        colorway: 'captain_ebony',
        accentColor: '',
        pedestalHeight: 1.15,
        hasCorrectorSpheres: true,
        hasSideLamp: true,
        openAmount: 0.85,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Watch Lantern Compass',
      values: {
        colorway: 'captain_ebony',
        accentColor: '#FF9E2C',
        pedestalHeight: 0.92,
        hasCorrectorSpheres: true,
        hasSideLamp: true,
        openAmount: 0.75,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Deckhouse Lantern Compass',
      values: {
        colorway: 'weathered_copper',
        accentColor: '#00E5FF',
        pedestalHeight: 0.75,
        hasCorrectorSpheres: false,
        hasSideLamp: true,
        openAmount: 1.0,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'ships_helm_wheel',
    'brass_spyglass_stand',
    'nautical_chart_table',
    'harbor_oil_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'weathered_copper', 'captain_ebony'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.55, 1.15, 0.88);
  const hasCorrectorSpheres = options.hasCorrectorSpheres !== undefined ? Boolean(options.hasCorrectorSpheres) : true;
  const hasSideLamp = options.hasSideLamp !== undefined ? Boolean(options.hasSideLamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasCorrectorSpheres, hasSideLamp, openAmount, nightMode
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
    royal_brass: {
      wood: '#8A5230',
      woodDark: '#59331B',
      brass: '#D8A64A',
      iron: '#39414C',
      port: '#C93B4B',
      stbd: '#2E8B57',
      glow: '#FF9E2C',
      dialGlow: '#FFE2A8'
    },
    weathered_copper: {
      wood: '#7B5B40',
      woodDark: '#4D3928',
      brass: '#C47D54',
      iron: '#3E4B4B',
      port: '#B8433E',
      stbd: '#3E8C75',
      glow: '#FFB347',
      dialGlow: '#D8F5EC'
    },
    captain_ebony: {
      wood: '#463730',
      woodDark: '#2C221E',
      brass: '#E2B857',
      iron: '#2E343E',
      port: '#D64550',
      stbd: '#2FA36B',
      glow: '#FF9E2C',
      dialGlow: '#FFE8B6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bs = 0.88 + 0.22 * ((pedestalHeight - 0.55) / 0.60);
  const plinthH = 0.078 * bs;
  const rPlinthBot = 0.245 * bs;
  const rPlinthTop = 0.195 * bs;
  const bowlH = 0.158 * bs;
  const colBotY = plinthH - 0.012 * bs;
  const colTopY = pedestalHeight - bowlH + 0.014 * bs;
  const colH = Math.max(0.24 * bs, colTopY - colBotY);
  const bowlBotY = colTopY - 0.014 * bs;
  const bezelTopY = bowlBotY + bowlH;
  const rBowl = 0.205 * bs;
  const rInnerWall = 0.168 * bs;
  const dialY = bowlBotY + bowlH * 0.58;
  const rDial = rInnerWall - 0.008 * bs;
  const rGlass = rInnerWall + 0.006 * bs;
  const glassDomeH = 0.046 * bs;
  const rHoodOuter = rBowl * 0.99;
  const rHoodInner = rGlass + 0.012 * bs;
  const hoodH = 0.118 * bs;
  const hingeZ = -rBowl * 1.04;
  const rSphere = 0.056 * bs;
  const sphereX = rBowl + 0.108 * bs;
  const sphereY = bowlBotY + bowlH * 0.42;

  const L = strictLayout({
    bs, plinthH, rPlinthBot, rPlinthTop, bowlH, colBotY, colTopY, colH,
    bowlBotY, bezelTopY, rBowl, rInnerWall, dialY, rDial, rGlass, glassDomeH,
    rHoodOuter, rHoodInner, hoodH, hingeZ, rSphere, sphereX, sphereY,
    hasCorrectorSpheres, hasSideLamp
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_compass_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_compass_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_compass_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.91
  });
  const matIron = makeMat('mat_compass_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
  });
  const matPort = makeMat('mat_compass_port', 'primary_surface', {
    color: pal.port, roughness: 0.38, metalness: 0.08
  });
  const matStbd = makeMat('mat_compass_stbd', 'secondary_trim', {
    color: pal.stbd, roughness: 0.38, metalness: 0.08
  });
  const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
    color: '#9FD8F5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false
  });
  const matGlow = makeMat('mat_compass_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_compass_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    const bg = ctx2d.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
    bg.addColorStop(0, '#FFF8E6');
    bg.addColorStop(0.75, '#F2DFB6');
    bg.addColorStop(1, '#CFAF78');
    ctx2d.fillStyle = bg;
    ctx2d.fillRect(0, 0, w, h);

    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#F5E6C4',
      primaryColor: '#253242',
      accentColor: '#C93B4B',
      transparentBg: true
    });

    ctx2d.strokeStyle = '#2A3544';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.80, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const major = i % 9 === 0;
      const mid = i % 3 === 0;
      const r0 = r * (major ? 0.80 : mid ? 0.84 : 0.88);
      const r1 = r * 0.94;
      ctx2d.strokeStyle = major ? '#C93B4B' : '#2A3544';
      ctx2d.lineWidth = major ? 5 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const cardinals = [
      ['N', cx, cy - r * 0.66, '#C93B4B'],
      ['S', cx, cy + r * 0.66, '#1F2A38'],
      ['E', cx + r * 0.66, cy, '#1F2A38'],
      ['W', cx - r * 0.66, cy, '#1F2A38']
    ];
    for (const [lbl, lx, ly, col] of cardinals) {
      ctx2d.fillStyle = col;
      ctx2d.fillText(lbl, lx, ly, 58);
    }
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.42,
    metalness: 0.08,
    emissive: pal.dialGlow,
    emissiveIntensity: nightMode ? 0.55 : 0.0,
    dayEmissive: pal.dialGlow,
    dayEmissiveIntensity: 0.0,
    nightEmissive: pal.dialGlow,
    nightEmissiveIntensity: 0.55
  });

  const matPlaqueDecal = makeCanvasDecal('mat_compass_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6BD63';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7D98B';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POLARIS', w * 0.5, h * 0.42, w - 36);
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('BINNACLE NO. IV', w * 0.5, h * 0.74, w - 36);
  }, {
    width: 256,
    height: 128,
    roughness: 0.30,
    metalness: 0.40
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_compass_wood) matByName.mat_compass_wood.color.set(p.wood);
    if (matByName.mat_compass_wood_dark) matByName.mat_compass_wood_dark.color.set(p.woodDark);
    if (matByName.mat_compass_brass) matByName.mat_compass_brass.color.set(p.brass);
    if (matByName.mat_compass_iron) matByName.mat_compass_iron.color.set(p.iron);
    if (matByName.mat_compass_port) matByName.mat_compass_port.color.set(p.port);
    if (matByName.mat_compass_stbd) matByName.mat_compass_stbd.color.set(p.stbd);
    if (matByName.mat_compass_glow) {
      matByName.mat_compass_glow.color.set(gHex);
      setDayEmissive(matByName.mat_compass_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_compass_glow, gHex, 1.65);
    }
    if (matByName.mat_compass_dial_decal) {
      setDayEmissive(matByName.mat_compass_dial_decal, p.dialGlow, 0.0);
      setNightEmissive(matByName.mat_compass_dial_decal, p.dialGlow, 0.55);
    }
  });

  // 1. Octagonal Deck Plinth & Brass Anchor Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH * 0.34],
    [L.rPlinthBot * 0.90, L.plinthH * 0.46],
    [L.rPlinthTop * 1.04, L.plinthH * 0.84],
    [L.rPlinthTop, L.plinthH],
    [0, L.plinthH]
  ], 8, null, 38));
  const plinthMesh = markNamedPart(makeMesh('binnacle_plinth', plinthGeo, matWoodDark));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * L.bs, 0.036 * L.bs, 0.088 * L.bs, 0.010 * L.bs, 1, smoothVal));
  const boltGeo = new THREE.SphereGeometry(0.012 * L.bs, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const fx = Math.cos(ang) * (L.rPlinthBot - 0.008 * L.bs);
    const fz = Math.sin(ang) * (L.rPlinthBot - 0.008 * L.bs);
    const foot = makeMesh(`deck_anchor_foot_${i + 1}`, footGeo, matBrass);
    foot.position.set(fx, 0.018 * L.bs, fz);
    foot.rotation.y = -ang + Math.PI / 2;
    animGroup.add(foot);

    const bolt = makeMesh(`deck_anchor_bolt_${i + 1}`, boltGeo, matIron);
    bolt.position.set(Math.cos(ang) * (L.rPlinthBot + 0.008 * L.bs), 0.036 * L.bs, Math.sin(ang) * (L.rPlinthBot + 0.008 * L.bs));
    animGroup.add(bolt);
  }
  footGeo.dispose();
  boltGeo.dispose();

  // 2. Turned Wooden Pedestal Column, Brass Rings, Front Plaque & Rear Hatch
  const colGeo = makeLatheProfile([
    [0, 0],
    [0.168 * L.bs, 0],
    [0.168 * L.bs, L.colH * 0.10],
    [0.142 * L.bs, L.colH * 0.24],
    [0.118 * L.bs, L.colH * 0.46],
    [0.132 * L.bs, L.colH * 0.64],
    [0.114 * L.bs, L.colH * 0.80],
    [0.148 * L.bs, L.colH * 0.92],
    [0.172 * L.bs, L.colH],
    [0, L.colH]
  ], lodSeg(20, 12), null, 45);
  const colMesh = markNamedPart(makeMesh('binnacle_pedestal', colGeo, matWood));
  colMesh.position.set(0, L.colBotY, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  for (const [idx, yFrac, rBand] of [[1, 0.24, 0.147 * L.bs], [2, 0.78, 0.123 * L.bs]]) {
    const ringGeo = new THREE.TorusGeometry(rBand, 0.012 * L.bs, 8, lodSeg(20, 12));
    const ring = makeMesh(`pedestal_brass_ring_${idx}`, ringGeo, matBrass);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, L.colBotY + L.colH * yFrac, 0);
    animGroup.add(ring);
    ringGeo.dispose();
  }

  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * L.bs, 0.072 * L.bs, 0.022 * L.bs, 0.008 * L.bs, 1, smoothVal));
  const plaqueFrame = makeMesh('pedestal_plaque_frame', plaqueFrameGeo, matBrass);
  plaqueFrame.position.set(0, L.colBotY + L.colH * 0.56, 0.126 * L.bs);
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  mountSurfaceDecal('pedestal_nameplate', plaqueFrame, matPlaqueDecal, [0.124 * L.bs, 0.056 * L.bs], {
    face: '+z',
    surfaceOffset: 0.0045 * L.bs,
    parent: animGroup
  });

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * L.bs, 0.148 * L.bs, 0.024 * L.bs, 0.010 * L.bs, 1, smoothVal));
  const rearHatch = makeMesh('pedestal_rear_hatch', hatchGeo, matWoodDark);
  rearHatch.position.set(0, L.colBotY + L.colH * 0.44, -0.120 * L.bs);
  animGroup.add(rearHatch);
  hatchGeo.dispose();

  const hatchLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * L.bs, 0.042 * L.bs, 0.016 * L.bs, 0.005 * L.bs, 1, smoothVal));
  const hatchLatch = makeMesh('pedestal_rear_latch', hatchLatchGeo, matBrass);
  hatchLatch.position.set(0.036 * L.bs, L.colBotY + L.colH * 0.44, -0.132 * L.bs);
  animGroup.add(hatchLatch);
  hatchLatchGeo.dispose();

  // 3. Brass Binnacle Bowl, Recessed Compass Dial, Gimbal Ring & Domed Glass
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.165 * L.bs, 0],
    [L.rBowl * 0.94, L.bowlH * 0.28],
    [L.rBowl, L.bowlH * 0.62],
    [L.rBowl * 1.06, L.bowlH * 0.88],
    [L.rBowl * 1.02, L.bowlH],
    [L.rInnerWall, L.bowlH],
    [L.rInnerWall, L.bowlH * 0.54],
    [0, L.bowlH * 0.54]
  ], lodSeg(24, 14), null, 40));
  const bowlMesh = markNamedPart(makeMesh('compass_brass_bowl', bowlGeo, matBrass));
  bowlMesh.position.set(0, L.bowlBotY, 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const dialDiscGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.012 * L.bs],
    [0, 0.012 * L.bs]
  ], lodSeg(24, 14), null, 35);
  const dialDisc = markNamedPart(makeMesh('compass_dial_disc', dialDiscGeo, matWoodDark));
  dialDisc.position.set(0, L.dialY - 0.006 * L.bs, 0);
  animGroup.add(dialDisc);
  dialDiscGeo.dispose();

  const dialSize = L.rDial * 1.80;
  mountSurfaceDecal('compass_rose_decal', dialDisc, matDialDecal, [dialSize, dialSize], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * L.bs,
    parent: animGroup
  });

  const gimbalRingGeo = new THREE.TorusGeometry(L.rInnerWall - 0.005 * L.bs, 0.008 * L.bs, 8, lodSeg(24, 14));
  const gimbalRing = markNamedPart(makeMesh('compass_gimbal_ring', gimbalRingGeo, matBrass));
  gimbalRing.rotation.x = Math.PI / 2;
  gimbalRing.position.set(0, L.dialY + 0.022 * L.bs, 0);
  animGroup.add(gimbalRing);
  gimbalRingGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.007 * L.bs, 0.007 * L.bs, 0.028 * L.bs, 8);
  for (const sx of [-1, 1]) {
    const pin = makeMesh(`gimbal_trunnion_${sx > 0 ? 'l' : 'r'}`, pinGeo, matIron);
    pin.rotation.z = Math.PI / 2;
    pin.position.set(sx * (L.rInnerWall - 0.004 * L.bs), L.dialY + 0.022 * L.bs, 0);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  // Lubber's line pointer at +Z rim
  const lubberGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.012 * L.bs, 0], [0.012 * L.bs, 0], [0, -0.028 * L.bs]],
    0.010 * L.bs, 0.002 * L.bs, { axis: 'y', bevelSegments: 1 }
  ));
  const lubber = makeMesh('compass_lubber_line', lubberGeo, matPort);
  lubber.position.set(0, L.bezelTopY - 0.008 * L.bs, L.rInnerWall + 0.002 * L.bs);
  animGroup.add(lubber);
  lubberGeo.dispose();

  // Front brass latch plate & glowing jewel affordance
  const claspPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * L.bs, 0.056 * L.bs, 0.022 * L.bs, 0.008 * L.bs, 1, smoothVal));
  const claspPlate = markNamedPart(makeMesh('compass_clasp_plate', claspPlateGeo, matBrass));
  claspPlate.position.set(0, L.bezelTopY - 0.032 * L.bs, L.rBowl * 1.03);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * L.bs, 0)));
  const claspGem = makeMesh('compass_clasp_gem', claspGemGeo, matGlow, false);
  claspGem.position.set(0, L.bezelTopY - 0.032 * L.bs, L.rBowl * 1.03 + 0.014 * L.bs);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  // 4. Articulated Rotating Compass Needle (Zeroed Rest Pose)
  const needlePivot = markNamedPart(mountPivotAtLocal('needle_pivot', animGroup, [0, L.dialY + 0.018 * L.bs, 0], {
    role: 'compass_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { swayAmpDeg: 6, swayHz: 0.45 }
  }));
  const needleOffset = makeOffsetGroup(needlePivot, 'needle_heading_offset', { rot: [0, 0.34, 0] });

  const needleLen = L.rDial * 0.78;
  const needleNorthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * L.bs, 0], [0.016 * L.bs, 0], [0, needleLen]],
    0.009 * L.bs, 0.002 * L.bs, { axis: 'y', bevelSegments: 1 }
  ));
  const needleNorth = makeMesh('compass_needle_north', needleNorthGeo, matPort);
  needleNorth.position.set(0, 0, 0);
  needleOffset.add(needleNorth);
  needleNorthGeo.dispose();

  const needleSouthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * L.bs, 0], [0.016 * L.bs, 0], [0, -needleLen]],
    0.009 * L.bs, 0.002 * L.bs, { axis: 'y', bevelSegments: 1 }
  ));
  const needleSouth = makeMesh('compass_needle_south', needleSouthGeo, matIron);
  needleSouth.position.set(0, 0, 0);
  needleOffset.add(needleSouth);
  needleSouthGeo.dispose();

  const needleCapGeo = new THREE.SphereGeometry(0.016 * L.bs, 10, 8);
  const needleCap = makeMesh('compass_needle_cap', needleCapGeo, matBrass);
  needleCap.scale.set(1, 0.65, 1);
  needleCap.position.set(0, 0.007 * L.bs, 0);
  needleOffset.add(needleCap);
  needleCapGeo.dispose();

  // Domed Glass Lens (clear above needle & gimbal)
  const glassGeo = makeLatheProfile([
    [L.rGlass, 0],
    [L.rGlass * 0.94, L.glassDomeH * 0.42],
    [L.rGlass * 0.68, L.glassDomeH * 0.78],
    [L.rGlass * 0.34, L.glassDomeH * 0.95],
    [0, L.glassDomeH]
  ], lodSeg(22, 14), null, 60);
  const glassMesh = markNamedPart(makeMesh('compass_glass_dome', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.bezelTopY - 0.005 * L.bs, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 5. Hinged Hollow Brass Binnacle Hood (lid_pivot at upper-rear rim, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.bezelTopY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const hoodCenterZ = -L.hingeZ;
  const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rHoodInner, 0],
    [L.rHoodOuter, 0],
    [L.rHoodOuter * 1.03, L.hoodH * 0.16],
    [L.rHoodOuter * 0.96, L.hoodH * 0.48],
    [L.rHoodOuter * 0.72, L.hoodH * 0.80],
    [L.rHoodOuter * 0.36, L.hoodH * 0.96],
    [0, L.hoodH],
    [0, L.hoodH - 0.016 * L.bs],
    [L.rHoodInner * 0.36, (L.hoodH - 0.016 * L.bs) * 0.95],
    [L.rHoodInner * 0.72, (L.hoodH - 0.016 * L.bs) * 0.78],
    [L.rHoodInner * 0.95, (L.hoodH - 0.016 * L.bs) * 0.44],
    [L.rHoodInner, 0]
  ], lodSeg(24, 14), null, 45));
  const hoodMesh = markNamedPart(makeMesh('binnacle_brass_hood', hoodGeo, matBrass));
  hoodMesh.position.set(0, 0, hoodCenterZ);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  const finialBaseGeo = makeLatheProfile([
    [0, 0],
    [0.036 * L.bs, 0],
    [0.028 * L.bs, 0.014 * L.bs],
    [0.018 * L.bs, 0.024 * L.bs],
    [0, 0.026 * L.bs]
  ], lodSeg(14, 10), null, 40);
  const finialBase = makeMesh('hood_finial_base', finialBaseGeo, matBrass);
  finialBase.position.set(0, L.hoodH - 0.004 * L.bs, hoodCenterZ);
  lidOffset.add(finialBase);
  finialBaseGeo.dispose();

  const handleRingGeo = new THREE.TorusGeometry(0.024 * L.bs, 0.007 * L.bs, 8, 16);
  const handleRing = makeMesh('hood_handle_ring', handleRingGeo, matBrass);
  handleRing.position.set(0, L.hoodH + 0.032 * L.bs, hoodCenterZ);
  lidOffset.add(handleRing);
  handleRingGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * L.bs, 0.044 * L.bs, 0.016 * L.bs, 0.006 * L.bs, 1, smoothVal));
  const lidHasp = makeMesh('hood_front_hasp', haspGeo, matBrass);
  lidHasp.position.set(0, 0.008 * L.bs, hoodCenterZ + L.rHoodOuter + 0.008 * L.bs);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.013 * L.bs, 0.013 * L.bs, 0.034 * L.bs, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`rear_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matIron);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(sx * 0.038 * L.bs, L.bezelTopY, L.hingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 6. Optional Structure Knob A: Twin Kelvin Quadrantal Corrector Spheres
  if (L.hasCorrectorSpheres) {
    const sphereGeo = new THREE.SphereGeometry(L.rSphere, lodSeg(18, 12), lodSeg(12, 8));
    const sphereCollarGeo = new THREE.TorusGeometry(L.rSphere * 0.99, 0.006 * L.bs, 8, lodSeg(16, 10));
    const sphereCapGeo = new THREE.SphereGeometry(0.014 * L.bs, 8, 6);

    for (const [side, sx, sMat] of [['port', 1, matPort], ['stbd', -1, matStbd]]) {
      const armGeo = makeTaperedTube([
        [sx * (L.rBowl * 0.86), L.sphereY - 0.024 * L.bs, 0],
        [sx * (L.rBowl + 0.052 * L.bs), L.sphereY - 0.026 * L.bs, 0],
        [sx * L.sphereX, L.sphereY - L.rSphere * 0.72, 0]
      ], [0.016 * L.bs, 0.014 * L.bs, 0.013 * L.bs], 10, 8);
      const arm = makeMesh(`corrector_arm_${side}`, armGeo, matBrass);
      animGroup.add(arm);
      armGeo.dispose();

      const sphere = markNamedPart(makeMesh(`corrector_sphere_${side}`, sphereGeo, sMat));
      sphere.position.set(sx * L.sphereX, L.sphereY, 0);
      animGroup.add(sphere);

      const collar = makeMesh(`corrector_collar_${side}`, sphereCollarGeo, matBrass);
      collar.rotation.x = Math.PI / 2;
      collar.position.set(sx * L.sphereX, L.sphereY, 0);
      animGroup.add(collar);

      const cap = makeMesh(`corrector_cap_${side}`, sphereCapGeo, matBrass);
      cap.position.set(sx * L.sphereX, L.sphereY + L.rSphere - 0.003 * L.bs, 0);
      animGroup.add(cap);
    }
    sphereGeo.dispose();
    sphereCollarGeo.dispose();
    sphereCapGeo.dispose();
  }

  // 7. Optional Structure Knob B: Asymmetric Starboard-Front Brass Binnacle Oil Lamp
  if (L.hasSideLamp) {
    const lampOrbit = L.rBowl + 0.068 * L.bs;
    const lampX = -lampOrbit * 0.68;
    const lampZ = lampOrbit * 0.73;
    const lampBotY = L.bowlBotY + L.bowlH * 0.14;

    makeStrutBetween(
      'side_lamp_bracket',
      [-L.rBowl * 0.60, L.bowlBotY + L.bowlH * 0.34, L.rBowl * 0.64],
      [lampX, lampBotY + 0.032 * L.bs, lampZ],
      [0.012 * L.bs, 0.010 * L.bs],
      matBrass,
      { embed: 0.016 * L.bs, parent: animGroup }
    );

    const lampBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.034 * L.bs, 0],
      [0.038 * L.bs, 0.022 * L.bs],
      [0.032 * L.bs, 0.044 * L.bs],
      [0, 0.044 * L.bs]
    ], lodSeg(14, 10), null, 40));
    const lampBase = markNamedPart(makeMesh('binnacle_lamp_reservoir', lampBaseGeo, matBrass));
    lampBase.position.set(lampX, lampBotY, lampZ);
    animGroup.add(lampBase);
    lampBaseGeo.dispose();

    const wickGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * L.bs, 0)));
    const wick = makeMesh('binnacle_lamp_flame', wickGeo, matGlow, false);
    wick.scale.set(0.85, 1.35, 0.85);
    wick.position.set(lampX, lampBotY + 0.066 * L.bs, lampZ);
    animGroup.add(wick);
    wickGeo.dispose();

    const chimneyGeo = makeLatheProfile([
      [0.028 * L.bs, 0],
      [0.032 * L.bs, 0.024 * L.bs],
      [0.028 * L.bs, 0.052 * L.bs]
    ], lodSeg(14, 10), null, 50);
    const chimney = makeMesh('binnacle_lamp_chimney', chimneyGeo, matGlass, false);
    chimney.position.set(lampX, lampBotY + 0.042 * L.bs, lampZ);
    animGroup.add(chimney);
    chimneyGeo.dispose();

    const lampCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.038 * L.bs, 0],
      [0.030 * L.bs, 0.018 * L.bs],
      [0.016 * L.bs, 0.030 * L.bs],
      [0, 0.034 * L.bs]
    ], lodSeg(14, 10), null, 40));
    const lampCap = makeMesh('binnacle_lamp_cap', lampCapGeo, matBrass);
    lampCap.position.set(lampX, lampBotY + 0.092 * L.bs, lampZ);
    animGroup.add(lampCap);
    lampCapGeo.dispose();
  }

  // 8. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.dialY + 0.022 * L.bs, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hoodH + 0.056 * L.bs, hoodCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_ship_compass_body',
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