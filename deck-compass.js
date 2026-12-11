// Asset: deck_compass | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized maritime ship-deck binnacle compass with turned timber pedestal,
// hinged hollow brass hood, spinning compass needle, 512px compass rose, and Kelvin spheres.

export const meta = {
  id: 'deck_compass',
  name: 'Deck Compass',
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
  affordances: ['placeable_floor', 'openable_container', 'nautical_navigation', 'customizable_colorway'],
  sceneTags: ['nautical', 'compass', 'binnacle', 'deck', 'maritime', 'ship', 'prop', 'brass'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of compass bowl above dial for glowing waypoint markers or status VFX',
    top_stack: 'Top finial crown of the hinged brass binnacle hood for small maritime charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_mahogany',
      options: ['harbor_mahogany', 'weathered_teak', 'navy_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.30,
      step: 0.05
    },
    hasCorrectorSpheres: {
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
      label: 'Harbor Binnacle Compass',
      values: {
        colorway: 'harbor_mahogany',
        accentColor: '',
        pedestalHeight: 1.05,
        hasCorrectorSpheres: true,
        openAmount: 0.65,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Closed Skiff Compass',
      values: {
        colorway: 'weathered_teak',
        accentColor: '',
        pedestalHeight: 0.85,
        hasCorrectorSpheres: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Admiral Brass Binnacle',
      values: {
        colorway: 'navy_brass',
        accentColor: '',
        pedestalHeight: 1.30,
        hasCorrectorSpheres: true,
        openAmount: 0.85,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Watch Binnacle',
      values: {
        colorway: 'navy_brass',
        accentColor: '#FF9E2C',
        pedestalHeight: 1.10,
        hasCorrectorSpheres: true,
        openAmount: 0.75,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Sleek Yacht Pedestal',
      values: {
        colorway: 'weathered_teak',
        accentColor: '#00E5FF',
        pedestalHeight: 1.15,
        hasCorrectorSpheres: false,
        openAmount: 0.50,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_ship_helm',
    'brass_deck_lantern',
    'coiled_mooring_rope',
    'harbor_spyglass_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_mahogany', 'weathered_teak', 'navy_brass'], 'harbor_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.85, 1.30, 1.05);
  const hasCorrectorSpheres = options.hasCorrectorSpheres !== undefined ? Boolean(options.hasCorrectorSpheres) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasCorrectorSpheres, openAmount, nightMode, scale: scaleVal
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
    harbor_mahogany: {
      wood: '#7C4327',
      brass: '#D8A64A',
      iron: '#39404A',
      well: '#242A33',
      portRed: '#C93B4B',
      stbdGreen: '#2E8B57',
      glow: '#FF9E2C'
    },
    weathered_teak: {
      wood: '#9A724B',
      brass: '#C99B52',
      iron: '#484E57',
      well: '#2B3038',
      portRed: '#B84248',
      stbdGreen: '#3C7E5A',
      glow: '#FFB347'
    },
    navy_brass: {
      wood: '#2D435C',
      brass: '#E2B44F',
      iron: '#28303B',
      well: '#1B222C',
      portRed: '#D43F4A',
      stbdGreen: '#2E9662',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalPedH = pedestalHeight * S;
  const baseFlangeH = 0.048 * S;
  const plinthH = 0.092 * S;
  const rBase = 0.225 * S;
  const rPlinth = 0.175 * S;
  const rColBot = 0.128 * S;
  const rColWaist = 0.096 * S;
  const rColTop = 0.132 * S;
  const colStartY = baseFlangeH + plinthH - 0.015 * S;
  const bowlH = 0.165 * S;
  const bowlBotY = totalPedH - bowlH;
  const bowlTopY = totalPedH;
  const rBowl = 0.178 * S;
  const rBezel = 0.188 * S;
  const rDial = 0.144 * S;
  const dialTopY = bowlTopY - 0.032 * S;
  const needleY = dialTopY + 0.012 * S;
  const hingeY = bowlTopY;
  const domeH = 0.142 * S;
  const finialH = 0.044 * S;
  const rSphere = 0.072 * S;
  const sphereX = rBowl + 0.138 * S;
  const sphereY = bowlBotY + bowlH * 0.42;
  const rFlinders = 0.032 * S;
  const flindersZ = -(rColBot + 0.036 * S);
  const rLamp = 0.042 * S;

  const L = strictLayout({
    S,
    totalPedH,
    baseFlangeH,
    plinthH,
    rBase,
    rPlinth,
    rColBot,
    rColWaist,
    rColTop,
    colStartY,
    bowlH,
    bowlBotY,
    bowlTopY,
    rBowl,
    rBezel,
    rDial,
    dialTopY,
    needleY,
    hingeY,
    domeH,
    finialH,
    rSphere,
    sphereX,
    sphereY,
    rFlinders,
    flindersZ,
    rLamp,
    hasCorrectorSpheres
  });

  const matWood = makeMat('mat_compass_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_compass_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_compass_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.40,
    metalness: 0.52,
    hdrMetalness: 0.84,
    weathering: roleProfile.weatheringPreset
  });
  const matWell = makeMat('mat_compass_well', 'secondary_trim', {
    color: pal.well,
    roughness: 0.84,
    metalness: 0.04
  });
  const matPortRed = makeMat('mat_compass_port', 'primary_surface', {
    color: pal.portRed,
    roughness: 0.42,
    metalness: 0.08
  });
  const matStbdGreen = makeMat('mat_compass_stbd', 'primary_surface', {
    color: pal.stbdGreen,
    roughness: 0.42,
    metalness: 0.08
  });
  const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.30,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matGlow = makeMat('mat_compass_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_mahogany;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_compass_wood) matByName.mat_compass_wood.color.set(p.wood);
    if (matByName.mat_compass_brass) matByName.mat_compass_brass.color.set(p.brass);
    if (matByName.mat_compass_iron) matByName.mat_compass_iron.color.set(p.iron);
    if (matByName.mat_compass_well) matByName.mat_compass_well.color.set(p.well);
    if (matByName.mat_compass_port) matByName.mat_compass_port.color.set(p.portRed);
    if (matByName.mat_compass_stbd) matByName.mat_compass_stbd.color.set(p.stbdGreen);
    if (matByName.mat_compass_glow) {
      matByName.mat_compass_glow.color.set(gHex);
      setDayEmissive(matByName.mat_compass_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_compass_glow, gHex, 1.45);
    }
  });

  const radSeg = lodSeg(20, 12);

  // 1. Deck-mounted flange & stepped plinth
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase, L.baseFlangeH * 0.52],
    [L.rBase * 0.94, L.baseFlangeH],
    [0, L.baseFlangeH]
  ], radSeg));
  const flangeMesh = markNamedPart(makeMesh('deck_base_flange', flangeGeo, matIron));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, L.baseFlangeH - 0.008 * S],
    [L.rPlinth, L.baseFlangeH - 0.008 * S],
    [L.rPlinth * 0.96, L.baseFlangeH + L.plinthH * 0.45],
    [L.rColBot * 1.12, L.baseFlangeH + L.plinthH],
    [0, L.baseFlangeH + L.plinthH]
  ], radSeg);
  const plinthMesh = markNamedPart(makeMesh('pedestal_plinth', plinthGeo, matWood));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.017 * S, 0],
    [0.017 * S, 0.010 * S],
    [0.012 * S, 0.018 * S],
    [0, 0.020 * S]
  ], 8));
  const boltCount = 6;
  for (let i = 0; i < boltCount; i++) {
    const ang = (i / boltCount) * Math.PI * 2 + Math.PI / 6;
    const rBolt = L.rBase * 0.855;
    const bolt = makeMesh(`deck_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * rBolt, L.baseFlangeH - 0.004 * S, Math.sin(ang) * rBolt);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Turned hardwood binnacle column & brass collars
  const colSpan = L.bowlBotY - L.colStartY + 0.025 * S;
  const colGeo = makeLatheProfile([
    [0, L.colStartY],
    [L.rColBot, L.colStartY],
    [L.rColBot * 1.04, L.colStartY + colSpan * 0.14],
    [L.rColWaist * 1.08, L.colStartY + colSpan * 0.36],
    [L.rColWaist, L.colStartY + colSpan * 0.56],
    [L.rColWaist * 1.06, L.colStartY + colSpan * 0.74],
    [L.rColTop, L.colStartY + colSpan * 0.90],
    [L.rColTop * 1.08, L.colStartY + colSpan],
    [0, L.colStartY + colSpan]
  ], radSeg);
  const colMesh = markNamedPart(makeMesh('binnacle_column', colGeo, matWood));
  animGroup.add(colMesh);
  colGeo.dispose();

  const collarBands = [
    ['collar_lower', L.colStartY + colSpan * 0.14, L.rColBot * 1.10, 0.028 * S],
    ['collar_waist', L.colStartY + colSpan * 0.56, L.rColWaist * 1.12, 0.024 * S],
    ['collar_upper', L.bowlBotY - 0.010 * S, L.rColTop * 1.14, 0.032 * S]
  ];
  for (const [cName, cY, cRad, cH] of collarBands) {
    const cGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -cH * 0.5],
      [cRad * 0.94, -cH * 0.5],
      [cRad, -cH * 0.22],
      [cRad, cH * 0.22],
      [cRad * 0.94, cH * 0.5],
      [0, cH * 0.5]
    ], radSeg));
    const cMesh = makeMesh(cName, cGeo, matBrass);
    cMesh.position.set(0, cY, 0);
    animGroup.add(cMesh);
    cGeo.dispose();
  }

  // 3. Front builder's clinometer plaque & decal (+Z)
  const plaqueY = L.colStartY + colSpan * 0.42;
  const plaqueW = 0.118 * S;
  const plaqueH = 0.072 * S;
  const plaqueD = 0.026 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.008 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('clinometer_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, plaqueY, L.rColWaist + plaqueD * 0.34);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_compass_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2114';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B44F';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.22, h * 0.52, Math.PI * 0.22, Math.PI * 0.78);
    ctx2d.strokeStyle = '#F2D28B';
    ctx2d.lineWidth = 4;
    ctx2d.stroke();
    ctx2d.fillStyle = '#E2B44F';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HELM · 360', w * 0.5, h * 0.36, w - 34);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.74, 7, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, transparent: false, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('clinometer_scale_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.84, plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 4. Rear Flinders bar compensating tube & brass straps (-Z detail for back_34)
  const flindersBotY = L.colStartY + colSpan * 0.18;
  const flindersTopY = L.bowlBotY - 0.035 * S;
  const flindersH = Math.max(0.24 * S, flindersTopY - flindersBotY);
  const flindersGeo = makeLatheProfile([
    [0, 0],
    [L.rFlinders * 0.88, 0],
    [L.rFlinders, 0.014 * S],
    [L.rFlinders, flindersH - 0.014 * S],
    [L.rFlinders * 0.88, flindersH],
    [0, flindersH]
  ], 12);
  const flindersMesh = markNamedPart(makeMesh('flinders_bar', flindersGeo, matIron));
  flindersMesh.position.set(0, flindersBotY, L.flindersZ);
  animGroup.add(flindersMesh);
  flindersGeo.dispose();

  for (const [idx, frac] of [[1, 0.22], [2, 0.78]]) {
    const sy = flindersBotY + flindersH * frac;
    const strap = makeStrutBetween(
      `flinders_strap_${idx}`,
      [0, sy, -(L.rColWaist * 0.72)],
      [0, sy, L.flindersZ],
      [0.016 * S, 0.016 * S],
      matBrass,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(strap);
    const bandRing = makeMesh(
      `flinders_band_${idx}`,
      new THREE.TorusGeometry(L.rFlinders + 0.004 * S, 0.007 * S, 6, 12),
      matBrass
    );
    bandRing.rotation.x = Math.PI / 2;
    bandRing.position.set(0, sy, L.flindersZ);
    animGroup.add(bandRing);
  }

  // 5. Upper brass binnacle bowl, recessed interior well, 512px compass rose dial & glass crystal
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bowlBotY],
    [L.rColTop * 1.04, L.bowlBotY],
    [L.rBowl * 0.96, L.bowlBotY + L.bowlH * 0.34],
    [L.rBowl, L.bowlBotY + L.bowlH * 0.72],
    [L.rBezel, L.bowlBotY + L.bowlH * 0.86],
    [L.rBezel, L.bowlTopY],
    [L.rDial + 0.006 * S, L.bowlTopY],
    [L.rDial + 0.006 * S, L.dialTopY - 0.010 * S],
    [0, L.dialTopY - 0.010 * S]
  ], radSeg));
  const bowlMesh = markNamedPart(makeMesh('binnacle_bowl', bowlGeo, matBrass));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const dialPlateGeo = makeLatheProfile([
    [0, L.dialTopY - 0.014 * S],
    [L.rDial, L.dialTopY - 0.014 * S],
    [L.rDial, L.dialTopY],
    [0, L.dialTopY]
  ], radSeg);
  const dialPlateMesh = markNamedPart(makeMesh('compass_dial_plate', dialPlateGeo, matWell));
  animGroup.add(dialPlateMesh);
  dialPlateGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_compass_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.47;
    ctx2d.fillStyle = '#F6EDD9';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#F6EDD9',
      primaryColor: '#233247',
      accentColor: '#C93B4B',
      transparentBg: true
    });

    ctx2d.strokeStyle = '#233247';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let deg = 0; deg < 360; deg += 15) {
      const a = (deg * Math.PI) / 180;
      const isCard = deg % 90 === 0;
      const rIn = rad * (isCard ? 0.78 : deg % 45 === 0 ? 0.83 : 0.87);
      const rOut = rad * 0.94;
      ctx2d.strokeStyle = deg === 0 ? '#C93B4B' : '#233247';
      ctx2d.lineWidth = isCard ? 5 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.sin(a) * rIn, cy - Math.cos(a) * rIn);
      ctx2d.lineTo(cx + Math.sin(a) * rOut, cy - Math.cos(a) * rOut);
      ctx2d.stroke();
    }

    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const labels = [
      ['N', cx, cy - rad * 0.65, '#C93B4B'],
      ['S', cx, cy + rad * 0.65, '#233247'],
      ['E', cx + rad * 0.65, cy, '#233247'],
      ['W', cx - rad * 0.65, cy, '#233247']
    ];
    for (const [txt, lx, ly, col] of labels) {
      ctx2d.fillStyle = col;
      ctx2d.fillText(txt, lx, ly, 48);
    }
  }, { width: 512, height: 512, clipCircle: true, transparent: true, roughness: 0.36, metalness: 0.06 });

  const dialSize = L.rDial * 1.80;
  mountSurfaceDecal('compass_rose_decal', dialPlateMesh, matDialDecal, [dialSize, dialSize], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const glowRingMesh = markNamedPart(makeMesh(
    'compass_bezel_glow',
    new THREE.TorusGeometry(L.rDial + 0.002 * S, 0.006 * S, 8, radSeg),
    matGlow,
    false
  ));
  glowRingMesh.rotation.x = Math.PI / 2;
  glowRingMesh.position.set(0, L.bowlTopY - 0.014 * S, 0);
  animGroup.add(glowRingMesh);

  // 6. Articulated compass needle (autonomous rotary joint inside bowl)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.needleY, 0], {
    role: 'compass_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 0, spinAxis: 'y' }
  }));
  const needleOffset = makeOffsetGroup(rotorPivot, 'needle_heading_offset', { rot: [0, 0.32, 0] });

  const needleHalfL = L.rDial * 0.78;
  const needleW = 0.022 * S;
  const needleT = 0.009 * S;
  const northPts = [[0, 0], [needleW, 0.022 * S], [0, needleHalfL], [-needleW, 0.022 * S]];
  const northGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(northPts, needleT, 0.002 * S, { axis: 'y', bevelSegments: 1 }));
  const northNeedle = markNamedPart(makeMesh('compass_needle_north', northGeo, matPortRed));
  needleOffset.add(northNeedle);
  northGeo.dispose();

  const southPts = [[0, 0], [needleW * 0.85, -0.020 * S], [0, -needleHalfL * 0.90], [-needleW * 0.85, -0.020 * S]];
  const southGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(southPts, needleT, 0.002 * S, { axis: 'y', bevelSegments: 1 }));
  const southNeedle = markNamedPart(makeMesh('compass_needle_south', southGeo, matBrass));
  needleOffset.add(southNeedle);
  southGeo.dispose();

  const hubCapGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.018 * S, -0.012 * S],
    [0.020 * S, 0.004 * S],
    [0.012 * S, 0.014 * S],
    [0, 0.016 * S]
  ], 10);
  const hubCap = makeMesh('compass_needle_cap', hubCapGeo, matBrass);
  needleOffset.add(hubCap);
  hubCapGeo.dispose();

  // Domed glass crystal seated inside brass rim above needle
  const crystalGeo = makeLatheProfile([
    [0, L.bowlTopY - 0.006 * S],
    [L.rDial + 0.008 * S, L.bowlTopY - 0.006 * S],
    [L.rDial + 0.008 * S, L.bowlTopY + 0.002 * S],
    [L.rDial * 0.72, L.bowlTopY + 0.016 * S],
    [L.rDial * 0.34, L.bowlTopY + 0.023 * S],
    [0, L.bowlTopY + 0.025 * S]
  ], radSeg);
  const crystalMesh = markNamedPart(makeMesh('compass_glass_crystal', crystalGeo, matGlass, false));
  animGroup.add(crystalMesh);
  crystalGeo.dispose();

  // 7. Side-mounted brass binnacle night lantern (+X cheek, below hinge line)
  const lampX = L.rBowl + 0.068 * S;
  const lampY = L.bowlBotY + L.bowlH * 0.56;
  const lampZ = 0.064 * S;
  makeStrutBetween(
    'binnacle_lamp_bracket',
    [L.rBowl * 0.80, lampY - 0.012 * S, lampZ * 0.65],
    [lampX, lampY - 0.012 * S, lampZ],
    [0.014 * S, 0.014 * S],
    matBrass,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );

  const lampBodyGeo = makeLatheProfile([
    [0, -0.056 * S],
    [L.rLamp * 0.82, -0.056 * S],
    [L.rLamp, -0.036 * S],
    [L.rLamp, 0.034 * S],
    [L.rLamp * 1.12, 0.044 * S],
    [L.rLamp * 0.64, 0.068 * S],
    [L.rLamp * 0.52, 0.088 * S],
    [0, 0.092 * S]
  ], 12);
  const lampBody = markNamedPart(makeMesh('binnacle_night_lamp', lampBodyGeo, matBrass));
  lampBody.position.set(lampX, lampY, lampZ);
  animGroup.add(lampBody);
  lampBodyGeo.dispose();

  const lampCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLamp * 0.52, 0)));
  const lampCore = makeMesh('binnacle_lamp_core', lampCoreGeo, matGlow, false);
  lampCore.position.set(lampX, lampY, lampZ + L.rLamp * 0.62);
  animGroup.add(lampCore);
  lampCoreGeo.dispose();

  const lampLensGeo = new THREE.SphereGeometry(L.rLamp * 0.66, 10, 8);
  const lampLens = makeMesh('binnacle_lamp_lens', lampLensGeo, matGlass, false);
  lampLens.position.set(lampX, lampY, lampZ + L.rLamp * 0.58);
  lampLens.scale.set(0.88, 0.88, 0.55);
  animGroup.add(lampLens);
  lampLensGeo.dispose();

  // 8. Optional Kelvin quadrantal iron corrector spheres (structure knob)
  if (L.hasCorrectorSpheres) {
    const sphereGeo = new THREE.SphereGeometry(L.rSphere, lodSeg(16, 10), lodSeg(12, 8));
    const clampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.018 * S],
      [0.026 * S, -0.018 * S],
      [0.030 * S, 0],
      [0.026 * S, 0.018 * S],
      [0, 0.018 * S]
    ], 10));

    for (const [sideTag, sx, sphereMat] of [
      ['port_l', 1, matPortRed],
      ['stbd_r', -1, matStbdGreen]
    ]) {
      const armPts = [
        [sx * (L.rBowl * 0.72), L.sphereY - 0.012 * S, 0],
        [sx * (L.rBowl + 0.055 * S), L.sphereY - 0.022 * S, 0],
        [sx * (L.sphereX - L.rSphere * 0.35), L.sphereY - 0.008 * S, 0],
        [sx * L.sphereX, L.sphereY, 0]
      ];
      const armGeo = makeTaperedTube(armPts, [0.024 * S, 0.020 * S, 0.018 * S, 0.016 * S], 10, 8, {
        capEnds: true
      });
      const armMesh = markNamedPart(makeMesh(`corrector_arm_${sideTag}`, armGeo, matBrass));
      animGroup.add(armMesh);
      armGeo.dispose();

      const collar = makeMesh(`corrector_collar_${sideTag}`, clampGeo, matBrass);
      collar.rotation.z = Math.PI / 2;
      collar.position.set(sx * (L.rBowl + 0.022 * S), L.sphereY - 0.018 * S, 0);
      animGroup.add(collar);

      const sphereMesh = markNamedPart(makeMesh(`corrector_sphere_${sideTag}`, sphereGeo, sphereMat));
      sphereMesh.position.set(sx * L.sphereX, L.sphereY, 0);
      animGroup.add(sphereMesh);

      const capBolt = makeMesh(`corrector_cap_${sideTag}`, clampGeo, matBrass);
      capBolt.rotation.z = Math.PI / 2;
      capBolt.scale.set(0.65, 0.65, 0.65);
      capBolt.position.set(sx * (L.sphereX + L.rSphere - 0.004 * S), L.sphereY, 0);
      animGroup.add(capBolt);
    }
    sphereGeo.dispose();
    clampGeo.dispose();
  }

  // 9. Hinged hollow brass binnacle hood (mandatory hinge_mechanism lid_pivot at Z <= baseCenter.z)
  const hingeBarrel = makeMesh(
    'binnacle_hinge_barrel',
    new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.072 * S, 10),
    matIron
  );
  hingeBarrel.rotation.z = Math.PI / 2;
  hingeBarrel.position.set(0, L.hingeY, -L.rBezel);
  animGroup.add(hingeBarrel);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, -L.rBezel], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-98, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const wallT = 0.018 * S;
  const rLidOut = L.rBezel + 0.006 * S;
  const rLidIn = L.rDial + 0.014 * S;
  const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.domeH - wallT],
    [rLidIn * 0.48, L.domeH - wallT * 1.25],
    [rLidIn * 0.88, L.domeH * 0.56],
    [rLidIn, 0.004 * S],
    [rLidOut, 0.004 * S],
    [rLidOut, 0.026 * S],
    [rLidOut * 0.94, L.domeH * 0.62],
    [rLidOut * 0.56, L.domeH * 0.92],
    [0, L.domeH]
  ], radSeg));
  const hoodMesh = markNamedPart(makeMesh('binnacle_brass_hood', hoodGeo, matBrass));
  hoodMesh.position.set(0, 0, L.rBezel);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.016 * S, L.finialH * 0.35],
    [0.024 * S, L.finialH * 0.72],
    [0.012 * S, L.finialH],
    [0, L.finialH + 0.004 * S]
  ], 12));
  const finialMesh = markNamedPart(makeMesh('binnacle_hood_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.domeH - 0.006 * S, L.rBezel);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const claspMesh = makeMesh('binnacle_hood_clasp', claspGeo, matIron);
  claspMesh.position.set(0, 0.014 * S, L.rBezel * 2 + 0.004 * S);
  lidOffset.add(claspMesh);
  claspGeo.dispose();

  // 10. Sockets & Collider
  addSocket('interior_socket', animGroup, [0, L.needleY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.domeH + L.finialH, L.rBezel], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_deck_compass',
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