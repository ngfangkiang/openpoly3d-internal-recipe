// Asset: wooden_whiskey_barrel | Pack: pirate_cove | OpenPoly3D V1.0 Recipe

export const meta = {
  id: 'wooden_whiskey_barrel',
  name: 'Wooden Whiskey Barrel',
  pack: 'pirate_cove',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'loot_source', 'container', 'customizable_colorway'],
  sceneTags: ['pirate', 'wild_west', 'barrel', 'keg', 'container', 'wood', 'drink'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.74 },
  socketDescriptions: {
    top_stack: 'Top center flat surface of the barrel for placing cups, candles, or other props',
    spigot_vfx: 'Output nozzle of the whiskey tap for liquid dripping VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'dark_rum', 'weathered_driftwood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.70,
      max: 1.20,
      step: 0.05
    },
    barrelBellyRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    hasSpigot: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSupportCradle: {
      type: 'boolean',
      group: 'structure',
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
      label: 'Aged Oak Barrel',
      values: { colorway: 'aged_oak', accentColor: '', barrelHeight: 0.90, barrelBellyRadius: 0.38, hasSpigot: true, hasSupportCradle: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Rum Keg',
      values: { colorway: 'dark_rum', accentColor: '', barrelHeight: 0.70, barrelBellyRadius: 0.30, hasSpigot: true, hasSupportCradle: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cellar Tun',
      values: { colorway: 'aged_oak', accentColor: '', barrelHeight: 1.20, barrelBellyRadius: 0.48, hasSpigot: false, hasSupportCradle: true, scale: 1.20 }
    },
    night_or_state: {
      label: 'Glowing Distillery Reserve',
      values: { colorway: 'dark_rum', accentColor: '#FF9E2C', barrelHeight: 0.95, barrelBellyRadius: 0.39, hasSpigot: true, hasSupportCradle: false, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Horizontal Cradle Barrel',
      values: { colorway: 'weathered_driftwood', accentColor: '', barrelHeight: 1.00, barrelBellyRadius: 0.42, hasSpigot: true, hasSupportCradle: true, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pirate_rum_bottle',
    'wooden_drinking_mug',
    'distillery_fermenting_vat',
    'wooden_cargo_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'dark_rum', 'weathered_driftwood'], 'aged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.70, 1.20, 0.90);
  const barrelBellyRadius = clamp(options.barrelBellyRadius, 0.30, 0.48, 0.38);
  const hasSpigot = options.hasSpigot !== undefined ? Boolean(options.hasSpigot) : true;
  const hasSupportCradle = options.hasSupportCradle !== undefined ? Boolean(options.hasSupportCradle) : false;
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, barrelBellyRadius, hasSpigot, hasSupportCradle, scale: scaleVal
  });

  const PALETTES = {
    aged_oak: {
      wood: '#8A5229',
      woodDark: '#5C3A1A',
      iron: '#333A42',
      hardware: '#D4A24C',
      accent: '#FF9E2C'
    },
    dark_rum: {
      wood: '#522A1B',
      woodDark: '#33160F',
      iron: '#24282E',
      hardware: '#B57E3B',
      accent: '#FF3B6B'
    },
    weathered_driftwood: {
      wood: '#6E6E6E',
      woodDark: '#4A4A4A',
      iron: '#3E4652',
      hardware: '#A2AAB3',
      accent: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;
  const accHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const bHeight = barrelHeight * S;
  const rBelly = barrelBellyRadius * S;
  const rCap = (rBelly * 0.82) * S;

  const L = strictLayout({
    S,
    bHeight,
    rBelly,
    rCap,
    cradleW: (rBelly * 1.6) * S,
    cradleH: 0.22 * S,
    cradleD: (bHeight * 0.75) * S
  });

  // Materials
  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.04
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.82,
    metalness: 0.03
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.38,
    metalness: 0.68,
    hdrMetalness: 0.88
  });
  const matHardware = makeMat('mat_barrel_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.86,
    hdrMetalness: 0.94
  });
  const matAccent = makeMat('mat_barrel_accent', 'emissive_core', {
    color: accHex,
    roughness: 0.15,
    metalness: 0.20,
    emissive: accHex,
    emissiveIntensity: 0.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_hardware) matByName.mat_barrel_hardware.color.set(p.hardware);
    if (matByName.mat_barrel_accent) {
      matByName.mat_barrel_accent.color.set(aHex);
      matByName.mat_barrel_accent.emissive.set(aHex);
    }
  });

  // Main Barrel Group
  const barrelGroup = makeOffsetGroup(animGroup, 'barrel_model_group');

  if (hasSupportCradle) {
    // Barrel positioned horizontally if resting on a support cradle
    barrelGroup.position.set(0, L.cradleH + L.rBelly * 0.65, 0);
    barrelGroup.rotation.x = Math.PI / 2;

    // Build wood support cradle
    const cradlePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-L.cradleW * 0.5, L.cradleH],
        [L.cradleW * 0.5, L.cradleH],
        [L.cradleW * 0.5, 0],
        [-L.cradleW * 0.5, 0]
      ],
      0.08 * S,
      0.012 * S,
      { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2 }
    ));

    for (const cz of [-L.cradleD * 0.4, L.cradleD * 0.4]) {
      const cradlePlank = makeMesh(`cradle_plank_${cz > 0 ? 'f' : 'b'}`, cradlePlateGeo, matWoodDark);
      cradlePlank.position.set(0, 0, cz);
      animGroup.add(cradlePlank);
    }
    cradlePlateGeo.dispose();

    // Side connector bars for cradle
    const cradleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.05 * S, L.cradleD * 1.1, 0.01 * S, 1, 3.0));
    for (const cx of [-L.cradleW * 0.42, L.cradleW * 0.42]) {
      const cradleBar = makeMesh(`cradle_bar_${cx > 0 ? 'r' : 'l'}`, cradleBarGeo, matWoodDark);
      cradleBar.position.set(cx, 0.03 * S, 0);
      animGroup.add(cradleBar);
    }
    cradleBarGeo.dispose();
  } else {
    // Standard vertical orientation
    barrelGroup.position.set(0, 0, 0);
  }

  // Construct Barrel Body using circular Lathe geometry or segmented planks
  // For Pop Mart aesthetics, we do watertight Lathe profile with vertical panel slats represented as surface bevel details
  const numPlanks = 14;
  const plankAngle = (Math.PI * 2) / numPlanks;
  const plankThickness = 0.028 * S;

  const barrelBody = makeOffsetGroup(barrelGroup, 'barrel_body_slats');

  // Build the outer beveled hull planks
  const rScaleAtHeight = (yNorm) => {
    // Parabolic profile: wider at belly (y=0.5), tapered at caps (y=0 or y=1)
    const factor = 1.0 - Math.pow(yNorm * 2.0 - 1.0, 2) * 0.18;
    return factor;
  };

  const segs = 10;
  for (let i = 0; i < numPlanks; i++) {
    const angle = i * plankAngle;
    const nextAngle = angle + plankAngle - 0.008; // Subtle gap highlight

    // Build custom beveled plank slice
    const plankPoints = [];
    for (let j = 0; j <= segs; j++) {
      const yN = j / segs;
      const yVal = yN * L.bHeight;
      const rVal = L.rBelly * rScaleAtHeight(yN);
      
      const x1 = Math.cos(angle) * rVal;
      const z1 = Math.sin(angle) * rVal;
      const x2 = Math.cos(nextAngle) * rVal;
      const z2 = Math.sin(nextAngle) * rVal;

      plankPoints.push({ x1, z1, x2, z2, y: yVal });
    }

    const plankGeo = new THREE.BufferGeometry();
    const vertices = [];
    const indices = [];

    // watertight segmented cylinder construction
    for (let j = 0; j < segs; j++) {
      const p1 = plankPoints[j];
      const p2 = plankPoints[j + 1];

      // Inner radii (thicker walls)
      const rInnerVal1 = (L.rBelly - plankThickness) * rScaleAtHeight(j / segs);
      const rInnerVal2 = (L.rBelly - plankThickness) * rScaleAtHeight((j + 1) / segs);

      const ix1 = Math.cos(angle) * rInnerVal1;
      const iz1 = Math.sin(angle) * rInnerVal1;
      const ix2 = Math.cos(nextAngle) * rInnerVal1;
      const iz2 = Math.sin(nextAngle) * rInnerVal1;

      const ix1Next = Math.cos(angle) * rInnerVal2;
      const iz1Next = Math.sin(angle) * rInnerVal2;
      const ix2Next = Math.cos(nextAngle) * rInnerVal2;
      const iz2Next = Math.sin(nextAngle) * rInnerVal2;

      // Base index
      const idx = vertices.length / 3;

      // Outer face vertices
      vertices.push(p1.x1, p1.y, p1.z1); // 0
      vertices.push(p1.x2, p1.y, p1.z2); // 1
      vertices.push(p2.x1, p2.y, p2.z1); // 2
      vertices.push(p2.x2, p2.y, p2.z2); // 3

      // Inner face vertices
      vertices.push(ix1, p1.y, iz1);       // 4
      vertices.push(ix2, p1.y, iz2);       // 5
      vertices.push(ix1Next, p2.y, iz1Next); // 6
      vertices.push(ix2Next, p2.y, iz2Next); // 7

      // Face indices
      // Outer
      indices.push(idx + 0, idx + 1, idx + 2);
      indices.push(idx + 2, idx + 1, idx + 3);
      // Inner
      indices.push(idx + 5, idx + 4, idx + 7);
      indices.push(idx + 7, idx + 4, idx + 6);
      // Left side seam
      indices.push(idx + 4, idx + 0, idx + 6);
      indices.push(idx + 6, idx + 0, idx + 2);
      // Right side seam
      indices.push(idx + 1, idx + 5, idx + 3);
      indices.push(idx + 3, idx + 5, idx + 7);
    }

    plankGeo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    plankGeo.setIndex(indices);
    plankGeo.computeVertexNormals();

    const plankMesh = makeMesh(`barrel_plank_${i}`, plankGeo, matWood);
    barrelBody.add(plankMesh);
  }

  // Top and Bottom Barrel Heads (Caps)
  const capThickness = 0.03 * S;
  const capGeo = new THREE.CylinderGeometry(L.rCap, L.rCap, capThickness, 16);
  
  const topCap = makeMesh('barrel_top_cap', capGeo, matWoodDark);
  topCap.position.set(0, L.bHeight - capThickness * 0.5, 0);
  barrelBody.add(topCap);

  const bottomCap = makeMesh('barrel_bottom_cap', capGeo, matWoodDark);
  bottomCap.position.set(0, capThickness * 0.5, 0);
  barrelBody.add(bottomCap);

  capGeo.dispose();

  // Metal Hoops / Straps clamping the barrel
  const hoopCount = 4;
  const hoopH = 0.038 * S;
  const hoopT = 0.008 * S;

  const yHoopRatios = [0.08, 0.32, 0.68, 0.92]; // Placed symmetrically near ends and belly
  for (let h = 0; h < hoopCount; h++) {
    const yRatio = yHoopRatios[h];
    const rAtHoop = L.rBelly * rScaleAtHeight(yRatio) + hoopT * 0.5;

    const hoopGeo = new THREE.CylinderGeometry(rAtHoop, rAtHoop, hoopH, 24, 1, true);
    // Extrude width on outer hoop rings using a double cylinder mesh approach to keep it WebGPU friendly
    const hoopInnerGeo = new THREE.CylinderGeometry(rAtHoop - hoopT, rAtHoop - hoopT, hoopH, 24, 1, true);

    const hoopMesh = makeMesh(`barrel_hoop_${h}`, hoopGeo, matIron);
    hoopMesh.position.set(0, yRatio * L.bHeight, 0);
    barrelBody.add(hoopMesh);

    // Domed metal rivets on the hoop joint
    const rivetGeo = new THREE.SphereGeometry(0.01 * S, 8, 8);
    for (let r = 0; r < 4; r++) {
      const rAngle = (r * Math.PI) / 2;
      const rivet = makeMesh(`barrel_hoop_${h}_rivet_${r}`, rivetGeo, matIron);
      rivet.position.set(
        Math.cos(rAngle) * rAtHoop,
        0,
        Math.sin(rAngle) * rAtHoop
      );
      rivet.rotation.y = -rAngle;
      hoopMesh.add(rivet);
    }
    rivetGeo.dispose();
  }

  // Bung Hole plug on the belly bulge
  const bungGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.02 * S, 0.045 * S, 0.008 * S, 1, 3.0));
  const bung = makeMesh('barrel_bung_plug', bungGeo, matHardware);
  bung.position.set(0, L.bHeight * 0.5, L.rBelly + 0.004 * S);
  bung.rotation.x = Math.PI / 2;
  barrelBody.add(bung);
  bungGeo.dispose();

  // Spigot / Whiskey Tap on the lower front cap
  if (hasSpigot) {
    const spigotGroup = makeOffsetGroup(barrelBody, 'spigot_group');
    // Align spigot pointing forward (+Z) at lower-front part of barrel
    spigotGroup.position.set(0, L.bHeight * 0.22, L.rBelly * 0.90);

    const spigotShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.03 * S, 0.03 * S, 0.14 * S, 0.006 * S, 1, 3.0));
    const spigotShaft = makeMesh('spigot_shaft', spigotShaftGeo, matHardware);
    spigotShaft.position.set(0, 0, 0.05 * S);
    spigotGroup.add(spigotShaft);
    spigotShaftGeo.dispose();

    // Spigot Handle/Valve
    const spigotHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.065 * S, 0.018 * S, 0.004 * S, 1, 3.0));
    const spigotHandle = makeMesh('spigot_handle', spigotHandleGeo, matHardware);
    spigotHandle.position.set(0, 0.025 * S, 0.04 * S);
    spigotGroup.add(spigotHandle);
    spigotHandleGeo.dispose();

    // Small nozzle dripping point
    const nozzleGeo = new THREE.CylinderGeometry(0.01 * S, 0.014 * S, 0.025 * S, 8);
    const nozzle = makeMesh('spigot_nozzle', nozzleGeo, matHardware);
    nozzle.position.set(0, -0.018 * S, 0.09 * S);
    nozzle.rotation.x = Math.PI / 6;
    spigotGroup.add(nozzle);
    nozzleGeo.dispose();

    // Spigot status gem indicator (glows if state allows)
    const spigotGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    const spigotGem = makeMesh('spigot_rune_gem', spigotGemGeo, matAccent);
    spigotGem.position.set(0, 0.05 * S, 0.04 * S);
    spigotGroup.add(spigotGem);
    spigotGemGeo.dispose();

    // Spigot socket for liquid drip particles
    addSocket('spigot_vfx', spigotGroup, [0, -0.02 * S, 0.09 * S], [0, 0, 0], {
      accepts: ['vfx_status']
    });
  }

  // Whiskey Brand Decal on the front of the barrel head
  const matWhiskeyDecal = makeCanvasDecal('mat_barrel_label_decal', (ctx2d, w, h) => {
    // Elegant vintage circular distillery seal
    ctx2d.fillStyle = '#26190D';
    ctx2d.fillRect(0, 0, w, h);
    
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 16px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PIRATE\'S COVE', w * 0.5, h * 0.38, w * 0.8);

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 11px sans-serif';
    ctx2d.fillText('DISTILLERY', w * 0.5, h * 0.52, w * 0.7);

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'italic 10px sans-serif';
    ctx2d.fillText('RUM RESERVE', w * 0.5, h * 0.72, w * 0.6);
  }, { width: 128, height: 128, roughness: 0.42, metalness: 0.10 });

  // Place the brand seal decal on the front top face of the barrel
  mountSurfaceDecal('barrel_brand_label', topCap, matWhiskeyDecal, [0.24 * S, 0.24 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.002 * S,
    parent: barrelBody
  });

  // Flat top stack socket
  addSocket('top_stack', barrelGroup, [0, L.bHeight, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // Collision shape covering the barrel body
  addAutoCollider(animGroup, {
    name: 'col_barrel_main',
    type: 'cylinder',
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