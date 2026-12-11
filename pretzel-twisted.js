// Asset: pretzel_twisted | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | RigClass: handheld_showcase | Shading: hybrid
// Description: A warm, golden-brown baked pretzel with coarse salt grains, stylized in vinyl_chibi Pop Mart aesthetics.

export const meta = {
    id: 'pretzel_twisted',
    name: 'Pretzel Twisted',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['pretzel', 'baked_good', 'food', 'loot', 'pickup', 'snack', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        bakeStyle: { type: 'select', group: 'style', default: 'golden_glazed', options: ['golden_glazed', 'dark_roasted', 'sweet_cinnamon'] },
        saltSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.4, step: 0.1 },
        hasButterSpread: { type: 'boolean', group: 'structure', default: true },
        nightGlow: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Glazed Pretzel', values: { bakeStyle: 'golden_glazed', saltSize: 1.0, hasButterSpread: true, nightGlow: false, scale: 1.0 } },
        compact_min: { label: 'Small Pretzel Nugget', values: { bakeStyle: 'golden_glazed', saltSize: 0.6, hasButterSpread: false, nightGlow: false, scale: 0.80 } },
        grand_max: { label: 'Giant Oktoberfest Twist', values: { bakeStyle: 'dark_roasted', saltSize: 1.4, hasButterSpread: true, nightGlow: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Magic Pretzel', values: { bakeStyle: 'sweet_cinnamon', saltSize: 1.1, hasButterSpread: true, nightGlow: true, scale: 1.0 } },
        alt_silhouette: { label: 'Roasted Cinnamon Pretzel', values: { bakeStyle: 'sweet_cinnamon', saltSize: 1.0, hasButterSpread: false, nightGlow: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_mug_beer', 'wooden_keg_beer', 'plate_glazed_donut', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options
    const bakeStyle = pick(options.bakeStyle, ['golden_glazed', 'dark_roasted', 'sweet_cinnamon'], 'golden_glazed');
    const saltSize = clamp(options.saltSize, 0.6, 1.4, 1.0);
    const hasButterSpread = options.hasButterSpread !== undefined ? Boolean(options.hasButterSpread) : true;
    const nightGlow = Boolean(options.nightGlow);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ bakeStyle, saltSize, hasButterSpread, nightGlow, scale: S });

    // Styles & Palettes matching 60-30-10 ratio
    const PALETTES = {
        golden_glazed: { primary: '#C17730', shadow: '#864E1D', butter: '#FFE787', salt: '#F7F9FA' },
        dark_roasted: { primary: '#8B4817', shadow: '#59290B', butter: '#FFF5BD', salt: '#EEEEEE' },
        sweet_cinnamon: { primary: '#A6562E', shadow: '#6A3114', butter: '#F2D3AC', salt: '#FF9E2C' } // Sweet cinnamon has glowing sugar bits
    };
    const pal = PALETTES[bakeStyle] || PALETTES.golden_glazed;

    const L = strictLayout({
        S,
        width: 0.32 * S,
        height: 0.26 * S,
        thickness: 0.045 * S,
        rSalt: 0.007 * S * saltSize,
        butterThickness: 0.008 * S
    });

    // PBR Materials (Standard PBR Roughness Spread)
    const matDough = makeMat('mat_pretzel_dough', 'primary_surface', {
        color: pal.primary,
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'cork', // subtle bread-like porous normal
        aoMode: 'warm',
        aoBottom: 0.25,
        aoTop: 1.0
    });

    const matButter = makeMat('mat_pretzel_butter', 'secondary_trim', {
        color: pal.butter,
        roughness: 0.28,
        metalness: 0.05,
        surfaceFinish: 'glossy'
    });

    // Salt / Sugar crystal material
    const matSalt = makeMat('mat_pretzel_salt', 'stone_mineral', {
        color: pal.salt,
        roughness: 0.12,
        metalness: 0.15,
        emissive: pal.salt,
        emissiveIntensity: nightGlow ? 1.50 : 0.0,
        dayEmissive: pal.salt,
        dayEmissiveIntensity: 0.0,
        nightEmissive: pal.salt,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.bakeStyle] || PALETTES.golden_glazed;
        if (matByName.mat_pretzel_dough) matByName.mat_pretzel_dough.color.set(p.primary);
        if (matByName.mat_pretzel_butter) matByName.mat_pretzel_butter.color.set(p.butter);
        if (matByName.mat_pretzel_salt) {
            matByName.mat_pretzel_salt.color.set(p.salt);
            setDayEmissive(matByName.mat_pretzel_salt, p.salt, 0.0);
            setNightEmissive(matByName.mat_pretzel_salt, p.salt, applied.nightGlow ? 1.50 : 0.0);
        }
    });

    // Analytical generation of twisted pretzel curves
    // The pretzel is formed of a central looped knot that crosses over, and an outer bounding loop.
    // To ensure perfect water-tight geometries with no Z-fighting, we use 3 stylized tapered tubes:
    // 1. The Main Outer Ring (The heavy curved bottom)
    // 2. The Left Cross Loop (Starts from upper left, dives down, crosses under right)
    // 3. The Right Cross Loop (Starts from upper right, dives down, crosses over left)

    const baseZ = 0.0;
    const radialSegs = 10;
    const tubularSegs = 20;

    // --- Part 1: Outer Loop (Bottom Semi-circle / Loop back) ---
    const outerPoints = [];
    const outerRadii = [];
    const stepsOuter = 24;
    for (let i = 0; i <= stepsOuter; i++) {
        const t = i / stepsOuter;
        const angle = -Math.PI * 0.15 + t * Math.PI * 1.30; // Outer bottom arch
        const r = L.width * 0.48;
        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r * 0.76 + L.height * 0.34;
        const z = -Math.abs(Math.sin(t * Math.PI)) * 0.012 * S; // slight organic forward/back wave

        outerPoints.push([x, y, z]);

        // Middle of the bottom is thickest (classic Bavarian pretzel), ends taper slightly
        const taperRatio = 0.65 + 0.35 * Math.sin(t * Math.PI);
        outerRadii.push(L.thickness * 0.5 * taperRatio);
    }
    const outerGeo = makeTaperedTube(outerPoints, outerRadii, tubularSegs, radialSegs, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('pretzel_outer_loop', outerGeo, matDough)));
    outerGeo.dispose();

    // --- Part 2: Left Cross Knot segment ---
    const leftPoints = [
        [-L.width * 0.38, L.height * 0.70, baseZ],
        [-L.width * 0.22, L.height * 0.50, 0.012 * S],
        [-L.width * 0.08, L.height * 0.32, 0.024 * S], // Approach crossing point
        [0.0, L.height * 0.24, 0.026 * S],             // Crosses OVER right knot
        [L.width * 0.12, L.height * 0.22, 0.020 * S],
        [L.width * 0.26, L.height * 0.32, -0.010 * S],  // Dive down into lower right wall
        [L.width * 0.32, L.height * 0.45, -0.015 * S]   // Connects to bottom loop
    ];
    const leftRadii = [
        L.thickness * 0.32,
        L.thickness * 0.40,
        L.thickness * 0.45,
        L.thickness * 0.46,
        L.thickness * 0.42,
        L.thickness * 0.38,
        L.thickness * 0.32
    ];
    const leftGeo = makeTaperedTube(leftPoints, leftRadii, 16, radialSegs, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('pretzel_left_twist', leftGeo, matDough)));
    leftGeo.dispose();

    // --- Part 3: Right Cross Knot segment ---
    const rightPoints = [
        [L.width * 0.38, L.height * 0.70, baseZ],
        [L.width * 0.22, L.height * 0.50, -0.012 * S],
        [L.width * 0.08, L.height * 0.32, -0.024 * S], // Dive UNDER left knot
        [0.0, L.height * 0.24, -0.026 * S],
        [-L.width * 0.12, L.height * 0.22, -0.020 * S],
        [-L.width * 0.26, L.height * 0.32, -0.010 * S], // Dive down into lower left wall
        [-L.width * 0.32, L.height * 0.45, -0.015 * S]  // Connects to bottom loop
    ];
    const rightRadii = [
        L.thickness * 0.32,
        L.thickness * 0.40,
        L.thickness * 0.45,
        L.thickness * 0.46,
        L.thickness * 0.42,
        L.thickness * 0.38,
        L.thickness * 0.32
    ];
    const rightGeo = makeTaperedTube(rightPoints, rightRadii, 16, radialSegs, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('pretzel_right_twist', rightGeo, matDough)));
    rightGeo.dispose();


    // --- Part 4: Optional Butter Pat Spread (Asymmetrical detail accent) ---
    if (hasButterSpread) {
        const butterPatGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            0.052 * S,
            0.014 * S,
            0.038 * S,
            0.005 * S,
            3,
            2.2
        ));
        const butterPat = makeMesh('pretzel_butter_melt', butterPatGeo, matButter);
        // Melted on the thickest lower bottom center-right
        butterPat.position.set(L.width * 0.12, L.height * 0.14, 0.016 * S);
        butterPat.rotation.set(0.12, -0.15, -0.25);
        animGroup.add(butterPat);
        butterPatGeo.dispose();
    }


    // --- Part 5: Coarse Salt / Sugar Crystals (Scatter detail) ---
    // Generate salt grains placed on the outer upper curve faces
    const saltGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.rSalt * 1.8,
        L.rSalt * 1.8,
        L.rSalt * 1.8,
        L.rSalt * 0.3,
        2,
        2.4
    ));

    const saltCoords = [
        // x_offset_ratio, y_offset_ratio, z_offset_ratio, rotX, rotY, rotZ
        [-0.34, 0.38, 0.012, 0.3, 0.8, -0.4],
        [-0.22, 0.18, 0.016, 0.5, -0.4, 0.2],
        [-0.08, 0.12, 0.018, -0.2, 0.6, 0.9],
        [0.08, 0.11, 0.018, 0.8, 0.1, -0.5],
        [0.26, 0.20, 0.014, -0.4, 0.9, 0.3],
        [0.36, 0.38, 0.008, 0.1, -0.7, 0.6],
        [-0.14, 0.55, 0.015, -0.5, 0.3, 0.8], // upper loops
        [0.14, 0.55, 0.015, 0.6, -0.3, -0.2],
        [-0.26, 0.62, 0.008, 0.2, 0.5, 0.1],
        [0.26, 0.62, 0.008, -0.3, -0.6, 0.4]
    ];

    saltCoords.forEach(([xr, yr, zr, rx, ry, rz], index) => {
        const saltMesh = makeMesh(`pretzel_salt_crystal_${index + 1}`, saltGeo, matSalt);
        saltMesh.position.set(xr * L.width * 2.0, yr * L.height * 1.3, zr * 1.5);
        saltMesh.rotation.set(rx, ry, rz);
        animGroup.add(saltMesh);
    });
    saltGeo.dispose();


    // Add interactive sockets & colliders
    addSocket('pickup_center', animGroup, [0, L.height * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pretzel_main', type: 'box', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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