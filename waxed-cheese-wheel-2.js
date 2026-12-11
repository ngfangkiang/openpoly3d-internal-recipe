// Asset: waxed_cheese_wheel | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'waxed_cheese_wheel',
  name: 'Waxed Cheese Wheel',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_food'],
  sceneTags: ['food', 'cheese', 'loot', 'pickup', 'tavern', 'medieval', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center socket of the cheese wheel for user pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'red_parmesan',
      options: ['red_parmesan', 'yellow_gouda', 'herbed_cheddar']
    },
    cutAmount: {
      type: 'number',
      group: 'structure',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.25
    },
    waxThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.012,
      min: 0.006,
      max: 0.024,
      step: 0.003
    },
    hasLabel: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Red Parmesan',
      values: { colorway: 'red_parmesan', cutAmount: 0.0, waxThickness: 0.012, hasLabel: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Gouda Block',
      values: { colorway: 'yellow_gouda', cutAmount: 0.25, waxThickness: 0.006, hasLabel: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Imperial Cheddar',
      values: { colorway: 'herbed_cheddar', cutAmount: 0.0, waxThickness: 0.024, hasLabel: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Cave Cheese',
      values: { colorway: 'herbed_cheddar', cutAmount: 0.5, waxThickness: 0.012, hasLabel: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Half Red Parm Wheel',
      values: { colorway: 'red_parmesan', cutAmount: 0.5, waxThickness: 0.016, hasLabel: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stylized_tavern_table',
    'golden_elixir_flask',
    'medieval_roasted_poultry',
    'iron_tankard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset,
    makeCanvasDecal, mountSurfaceDecal
  } = K;

  const colorway = pick(options.colorway, ['red_parmesan', 'yellow_gouda', 'herbed_cheddar'], 'red_parmesan');
  const cutAmount = clamp(options.cutAmount, 0.0, 1.0, 0.0);
  const waxThickness = clamp(options.waxThickness, 0.006, 0.024, 0.012);
  const hasLabel = options.hasLabel !== undefined ? Boolean(options.hasLabel) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({ colorway, cutAmount, waxThickness, hasLabel, nightMode, scale: S });

  const PALETTES = {
    red_parmesan: { wax: '#C93B4B', cheese: '#FFF6E5', accent: '#D4A24C' },
    yellow_gouda: { wax: '#FFCA3A', cheese: '#F4C6A8', accent: '#3A414A' },
    herbed_cheddar: { wax: '#2E6F40', cheese: '#EEF5FB', accent: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.red_parmesan;

  const L = strictLayout({
    S,
    cheeseRadius: 0.18 * S,
    cheeseHeight: 0.12 * S,
    bevelRad: 0.016 * S,
    waxThick: waxThickness * S
  });

  // PBR materials
  const matWax = makeMat('mat_cheese_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.42,
    metalness: 0.04,
    aoShadowTint: 'warm_peach'
  });

  const matInterior = makeMat('mat_cheese_interior', 'organic_skin', {
    color: pal.cheese,
    roughness: 0.86,
    metalness: 0.0,
    emissive: nightMode ? pal.accent : '#000000',
    emissiveIntensity: nightMode ? 0.85 : 0.0
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
    const p = PALETTES[applied.colorway] || PALETTES.red_parmesan;
    if (matByName.mat_cheese_wax) matByName.mat_cheese_wax.color.set(p.wax);
    if (matByName.mat_cheese_interior) {
      matByName.mat_cheese_interior.color.set(p.cheese);
      if (applied.nightMode) {
        matByName.mat_cheese_interior.emissive.set(p.accent);
        matByName.mat_cheese_interior.emissiveIntensity = 0.85;
      } else {
        matByName.mat_cheese_interior.emissive.set('#000000');
        matByName.mat_cheese_interior.emissiveIntensity = 0.0;
      }
    }
  });

  // Build Procedural 3D Geometry
  if (cutAmount <= 0.1) {
    // Uncut entire cylindrical wheel
    const waxOuterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheeseRadius * 2, L.cheeseHeight, L.cheeseRadius * 2, L.bevelRad, 2, 2.2));
    const mainWheel = markNamedPart(makeMesh('cheese_wheel_uncut_wax', waxOuterGeo, matWax));
    mainWheel.position.set(0, L.cheeseHeight * 0.5, 0);
    animGroup.add(mainWheel);
    waxOuterGeo.dispose();
  } else {
    // Cut wheel (3/4 wheel or wedge depending on cutAmount)
    // Create base extrusion with beveling to represent wax
    const steps = 36;
    const startAngle = 0;
    const endAngle = Math.PI * 2 * (1.0 - cutAmount * 0.5);

    const outerPts = [];
    outerPts.push([0, 0]);
    for (let i = 0; i <= steps; i++) {
      const theta = startAngle + (endAngle - startAngle) * (i / steps);
      outerPts.push([Math.cos(theta) * L.cheeseRadius, Math.sin(theta) * L.cheeseRadius]);
    }
    outerPts.push([0, 0]);

    const extrudeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      outerPts,
      L.cheeseHeight,
      L.bevelRad,
      { axis: 'y', cornerRadius: L.bevelRad * 0.5, bevelSegments: 2 }
    ));

    const waxMesh = markNamedPart(makeMesh('cheese_wheel_cut_wax', extrudeGeo, matWax));
    waxMesh.position.set(0, L.cheeseHeight * 0.5, 0);
    animGroup.add(waxMesh);
    extrudeGeo.dispose();

    // Interior cut slices (exposed flat planes of the cut)
    const cutSlice1Pts = [
      [0, -L.cheeseHeight * 0.48, 0],
      [L.cheeseRadius * 0.98, -L.cheeseHeight * 0.48, 0],
      [L.cheeseRadius * 0.98, L.cheeseHeight * 0.48, 0],
      [0, L.cheeseHeight * 0.48, 0]
    ];
    const slice1Geo = makeBeveledExtrude(cutSlice1Pts, 0.004 * S, 0.002 * S, { axis: 'z' });
    const slice1 = makeMesh('cheese_slice_cut_1', slice1Geo, matInterior);
    slice1.position.set(0, L.cheeseHeight * 0.5, 0);
    slice1.rotation.y = startAngle;
    animGroup.add(slice1);
    slice1Geo.dispose();

    const cutSlice2Pts = [
      [0, -L.cheeseHeight * 0.48, 0],
      [Math.cos(endAngle) * L.cheeseRadius * 0.98, -L.cheeseHeight * 0.48, Math.sin(endAngle) * L.cheeseRadius * 0.98],
      [Math.cos(endAngle) * L.cheeseRadius * 0.98, L.cheeseHeight * 0.48, Math.sin(endAngle) * L.cheeseRadius * 0.98],
      [0, L.cheeseHeight * 0.48, 0]
    ];
    const slice2Geo = makeBeveledExtrude(cutSlice2Pts, 0.004 * S, 0.002 * S, { axis: 'x' });
    const slice2 = makeMesh('cheese_slice_cut_2', slice2Geo, matInterior);
    slice2.position.set(0, L.cheeseHeight * 0.5, 0);
    animGroup.add(slice2);
    slice2Geo.dispose();
  }

  // Optional decorative branding decal label on top
  if (hasLabel) {
    const matLabelDecal = makeCanvasDecal('mat_cheese_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.wax;
      ctx2d.lineWidth = 12;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      
      ctx2d.fillStyle = '#3E2B14';
      ctx2d.font = 'bold 36px serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('GOLDEN AGE', w * 0.5, h * 0.42);
      ctx2d.font = '24px sans-serif';
      ctx2d.fillText('Tavern Reserve', w * 0.5, h * 0.65);
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.0 });

    const hostPart = animGroup.children[0];
    if (hostPart) {
      mountSurfaceDecal('cheese_brand_label', hostPart, matLabelDecal, [L.cheeseRadius * 1.2, L.cheeseRadius * 1.2], {
        face: '+y',
        offsetUV: [0, 0],
        surfaceOffset: 0.005 * S,
        parent: animGroup
      });
    }
  }

  addSocket('pickup_center', animGroup, [0, L.cheeseHeight * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
  addAutoCollider(animGroup, { name: 'col_cheese_main', type: 'cylinder', axis: 'y', parentNode: animGroup, layer: 'pickup' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-center',
    rigMetrics: {}
  });
}
