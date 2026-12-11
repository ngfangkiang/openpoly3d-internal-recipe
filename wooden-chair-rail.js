// Asset: wooden_chair_rail | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wooden_chair_rail',
    name: 'Wooden Chair Rail',
    pack: 'interior',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'wall', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall_trim', 'interior_decoration'],
    sceneTags: ['interior', 'wall', 'wood', 'classical', 'molding', 'trim', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'antique_walnut', 'painted_cream'] },
        bracketStyle: { type: 'select', group: 'style', default: 'antique_brass', options: ['antique_brass', 'dark_iron', 'wood_pegs'] },
        railHeight: { type: 'number', group: 'proportion', default: 0.90, min: 0.75, max: 1.05, step: 0.05 },
        profileDepth: { type: 'number', group: 'proportion', default: 0.04, min: 0.03, max: 0.06, step: 0.01 },
        hasBackingPanel: { type: 'boolean', group: 'structure', default: true },
        hasWallScrews: { type: 'boolean', group: 'structure', default: true }
    },
    presets: {
        default_hero: { label: 'Warm Oak Chair Rail', values: { colorway: 'warm_oak', bracketStyle: 'antique_brass', railHeight: 0.90, profileDepth: 0.04, hasBackingPanel: true, hasWallScrews: true } },
        compact_min: { label: 'Simple Walnut Trim', values: { colorway: 'antique_walnut', bracketStyle: 'wood_pegs', railHeight: 0.75, profileDepth: 0.03, hasBackingPanel: false, hasWallScrews: false } },
        grand_max: { label: 'Grand Gilded Cream Rail', values: { colorway: 'painted_cream', bracketStyle: 'antique_brass', railHeight: 1.05, profileDepth: 0.06, hasBackingPanel: true, hasWallScrews: true } },
        night_or_state: { label: 'Cozy Accent Oak Rail', values: { colorway: 'warm_oak', bracketStyle: 'antique_brass', railHeight: 0.90, profileDepth: 0.05, hasBackingPanel: true, hasWallScrews: true } },
        alt_silhouette: { label: 'Rustic Iron Backed Rail', values: { colorway: 'antique_walnut', bracketStyle: 'dark_iron', railHeight: 0.95, profileDepth: 0.05, hasBackingPanel: true, hasWallScrews: true } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'stylized_treasure_chest', 'golden_dungeon_arch_wall', 'golden_medieval_tavern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'antique_walnut', 'painted_cream'], 'warm_oak');
    const bracketStyle = pick(options.bracketStyle, ['antique_brass', 'dark_iron', 'wood_pegs'], 'antique_brass');
    const railHeight = clamp(options.railHeight, 0.75, 1.05, 0.90);
    const profileDepth = clamp(options.profileDepth, 0.03, 0.06, 0.04);
    const hasBackingPanel = options.hasBackingPanel !== undefined ? Boolean(options.hasBackingPanel) : true;
    const hasWallScrews = options.hasWallScrews !== undefined ? Boolean(options.hasWallScrews) : true;

    setAppliedOptions({ colorway, bracketStyle, railHeight, profileDepth, hasBackingPanel, hasWallScrews });

    // Master Palette Config
    const PALETTES = {
        warm_oak: { primaryWood: '#9C6B3F', backPanel: '#85562E', hardware: '#D4A24C' },
        antique_walnut: { primaryWood: '#5A3A22', backPanel: '#462C18', hardware: '#525964' },
        painted_cream: { primaryWood: '#FFF6E5', backPanel: '#EEDCBE', hardware: '#D4A24C' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;

    const BRACKET_PALETTES = {
        antique_brass: '#D4A24C',
        dark_iron: '#3A414A',
        wood_pegs: pal.primaryWood
    };
    const hardwareHex = BRACKET_PALETTES[bracketStyle] || pal.hardware;

    const L = strictLayout({
        railW: 2.000,          // Absolute locked 2.0m width for tiling
        railH: 0.120,          // Height of the decorative crown rail
        railD: profileDepth,   // Controlled profile protrusion depth
        backingH: 0.320,       // Height of the backing wood panelling zone
        backingD: 0.015,       // Recessed dado panelling depth
        railY: railHeight      // The mounting height from the floor
    });

    // Materials Configuration with 5-Tier Roughness spread
    const matWoodMain = makeMat('mat_chair_rail_wood', 'wood_natural', {
        color: pal.primaryWood,
        roughness: 0.72,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood',
        normalScale: 0.35,
        aoYRange: [0, L.railY + 0.5]
    });

    const matBackingWood = makeMat('mat_chair_rail_backing', 'wood_natural', {
        color: pal.backPanel,
        roughness: 0.78,
        metalness: 0.01,
        microTexture: true,
        microKind: 'wood',
        normalScale: 0.45,
        aoYRange: [0, L.railY + 0.5]
    });

    const matHardware = makeMat('mat_chair_rail_metal', 'metal_hardware', {
        color: hardwareHex,
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.88,
        surfaceFinish: 'satin'
    });

    registerStyleUpdater((applied, { matByName }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const bPal = {
            antique_brass: '#D4A24C',
            dark_iron: '#3A414A',
            wood_pegs: p.primaryWood
        };
        const hHex = bPal[applied.bracketStyle] || p.hardware;

        if (matByName.mat_chair_rail_wood) matByName.mat_chair_rail_wood.color.set(p.primaryWood);
        if (matByName.mat_chair_rail_backing) matByName.mat_chair_rail_backing.color.set(p.backPanel);
        if (matByName.mat_chair_rail_metal) matByName.mat_chair_rail_metal.color.set(hHex);
    });

    // 1. Wood Backing Panel (Dado trim) - Only built if enabled
    if (hasBackingPanel) {
        // Keeps x mating edges at absolute flat flat x = ±1.0m to avoid Z-fighting or seams
        const backingGeo = makeRoundedBox(L.railW, L.backingH, L.backingD, 0.005, {
            segments: 1,
            smoothness: 2.15,
            flatAxes: ['x']
        });
        const backingMesh = markNamedPart(makeMesh('rail_backing_panel', backingGeo, matBackingWood));
        // Center backing panel around the chair rail Y anchor
        backingMesh.position.set(0, L.railY, -L.backingD * 0.5);
        animGroup.add(backingMesh);
        backingGeo.dispose();

        // Top and Bottom Trim moldings for backing panel zone
        const trimH = 0.024;
        const trimD = L.backingD + 0.008;
        const backingTrimGeo = makeRoundedBox(L.railW - 0.002, trimH, trimD, 0.003, {
            segments: 1,
            smoothness: 2.2,
            flatAxes: ['x']
        });

        // Bottom Bevel Base
        const bottomTrim = makeMesh('rail_backing_bottom_trim', backingTrimGeo, matWoodMain);
        bottomTrim.position.set(0, L.railY - L.backingH * 0.5 + trimH * 0.5, 0);
        animGroup.add(bottomTrim);

        // Top Bevel Cap
        const topTrim = makeMesh('rail_backing_top_trim', backingTrimGeo, matWoodMain);
        topTrim.position.set(0, L.railY + L.backingH * 0.5 - trimH * 0.5, 0);
        animGroup.add(topTrim);
        backingTrimGeo.dispose();
    }

    // 2. Primary Chair Rail Profile (Classic Ogee Trim)
    // Structured with custom shape profile using Lathe or stack of beveled rounded boxes
    // Here we stack beveled sub-modules for classical tiered appearance (Overshoot prevention & seamless tiling)
    const segmentWidth = L.railW;
    const coreRailH = L.railH;
    const coreRailD = L.railD;

    // Base backboard plate
    const basePlateGeo = makeRoundedBox(segmentWidth, coreRailH, coreRailD * 0.4, 0.004, {
        segments: 1,
        smoothness: 2.3,
        flatAxes: ['x']
    });
    const basePlate = markNamedPart(makeMesh('rail_main_baseplate', basePlateGeo, matWoodMain));
    basePlate.position.set(0, L.railY, coreRailD * 0.2);
    animGroup.add(basePlate);
    basePlateGeo.dispose();

    // Prominent Crown Trim Layer (Central decorative scroll profile)
    const crownH = coreRailH * 0.52;
    const crownD = coreRailD * 0.6;
    const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(segmentWidth, crownH, crownD, 0.006, {
        segments: 2,
        smoothness: 2.65,
        flatAxes: ['x'],
        taper: 0.015,
        taperAnchor: 'bottom'
    }));
    const crownMesh = markNamedPart(makeMesh('rail_main_crown', crownGeo, matWoodMain));
    crownMesh.position.set(0, L.railY + coreRailH * 0.12, coreRailD * 0.4 + crownD * 0.5);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    // Bead molding lower bead
    const beadH = coreRailH * 0.24;
    const beadD = coreRailD * 0.72;
    const beadGeo = makeRoundedBox(segmentWidth, beadH, beadD, beadH * 0.45, {
        segments: 1,
        smoothness: 2.5,
        flatAxes: ['x']
    });
    const beadMesh = makeMesh('rail_lower_bead', beadGeo, matWoodMain);
    beadMesh.position.set(0, L.railY - coreRailH * 0.26, coreRailD * 0.4 + beadD * 0.5);
    animGroup.add(beadMesh);
    beadGeo.dispose();

    // 3. Hardware Brackets & Support Screws (Asymmetric Tertiary Detail)
    // Distributed spaced brackets along the 2.0m span
    const spacingSteps = [-0.72, 0.0, 0.72]; // Symmetrical spacing inboard of tiling limits
    const pegGeo = makeRoundedBox(0.014, 0.014, 0.012, 0.003, 1, 2.5);
    const screwGeo = makeRoundedBox(0.008, 0.008, 0.006, 0.002, 1, 2.3);

    for (let i = 0; i < spacingSteps.length; i++) {
        const xPos = spacingSteps[i];

        if (hasWallScrews) {
            // Wood Peg cover or antique metal screw rosette on the crown
            const screw = makeMesh(`rail_hardware_peg_${i}`, pegGeo, matHardware);
            screw.position.set(xPos, L.railY + coreRailH * 0.12, coreRailD + 0.006);
            screw.rotation.z = i * 0.24; // Subtle random-like organic orientation shift
            animGroup.add(screw);

            // Backing panel trim screws if panel is present
            if (hasBackingPanel) {
                const upperScrew = makeMesh(`backing_upper_screw_${i}`, screwGeo, matHardware);
                upperScrew.position.set(xPos - 0.12, L.railY + L.backingH * 0.4, L.backingD + 0.001);
                const lowerScrew = makeMesh(`backing_lower_screw_${i}`, screwGeo, matHardware);
                lowerScrew.position.set(xPos + 0.12, L.railY - L.backingH * 0.4, L.backingD + 0.001);
                animGroup.add(upperScrew, lowerScrew);
            }
        }

        // Heavy supporting base brackets under the main ledge
        if (bracketStyle !== 'wood_pegs') {
            const bracketH = 0.048;
            const bracketW = 0.024;
            const bracketD = coreRailD * 0.8;
            const bracketGeo = makeRoundedBox(bracketW, bracketH, bracketD, 0.004, 1, 2.4);
            const bracket = makeMesh(`rail_support_bracket_${i}`, bracketGeo, matHardware);
            bracket.position.set(xPos, L.railY - coreRailH * 0.5 - bracketH * 0.4, bracketD * 0.5);
            animGroup.add(bracket);
            bracketGeo.dispose();
        }
    }
    pegGeo.dispose();
    screwGeo.dispose();

    // 4. Sockets Configuration for tiling matching Archetype 12
    addSocket('snap_left', animGroup, [-1.0, L.railY, 0.0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall_trim'] });
    addSocket('snap_right', animGroup, [1.0, L.railY, 0.0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall_trim'] });

    // 5. Physics Collision
    addAutoCollider(animGroup, { name: 'col_rail_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}