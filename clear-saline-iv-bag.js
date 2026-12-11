// Asset: clear_saline_iv_bag | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'clear_saline_iv_bag',
    name: 'Clear Saline IV Bag',
    pack: 'hospital_clinic',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'medical_consumable'],
    sceneTags: ['hospital', 'medical', 'saline', 'iv_bag', 'potion', 'clinic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 35, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        fluidLevel: { type: 'number', group: 'proportion', default: 0.80, min: 0.20, max: 0.95, step: 0.05 },
        tintStyle: { type: 'select', group: 'style', default: 'clear_saline', options: ['clear_saline', 'plasma_yellow', 'nutrient_blue'] },
        hasInletTube: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Saline IV Bag', values: { fluidLevel: 0.80, tintStyle: 'clear_saline', hasInletTube: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Dose Bag', values: { fluidLevel: 0.40, tintStyle: 'clear_saline', hasInletTube: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Plasma Bag', values: { fluidLevel: 0.95, tintStyle: 'plasma_yellow', hasInletTube: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bio-Luminescent Nutrient Bag', values: { fluidLevel: 0.85, tintStyle: 'nutrient_blue', hasInletTube: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Empty Emergency Pack', values: { fluidLevel: 0.20, tintStyle: 'clear_saline', hasInletTube: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_heart_monitor', 'clinic_operating_light', 'portable_oxygen_cylinder', 'vfx_healing_cross'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const fluidLevel = clamp(options.fluidLevel, 0.20, 0.95, 0.80);
    const tintStyle = pick(options.tintStyle, ['clear_saline', 'plasma_yellow', 'nutrient_blue'], 'clear_saline');
    const hasInletTube = options.hasInletTube !== undefined ? Boolean(options.hasInletTube) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ fluidLevel, tintStyle, hasInletTube, nightMode, scale: S });

    const TINTS = {
        clear_saline: { fluid: '#EBF7FC', tube: '#1D70B8', cap: '#0B4782' },
        plasma_yellow: { fluid: '#FFEB8A', tube: '#D4A24C', cap: '#8F661B' },
        nutrient_blue: { fluid: '#00E5FF', tube: '#00B0FF', cap: '#006064' }
    };
    const activeTint = TINTS[tintStyle] || TINTS.clear_saline;

    const L = strictLayout({
        S,
        bagW: 0.16 * S,
        bagH: 0.28 * S,
        bagD: 0.05 * S,
        portH: 0.04 * S,
        hangH: 0.03 * S
    });

    // 5-Tier PBR Materials
    const matBagVinyl = makeMat('mat_bag_vinyl', 'glass_clear', {
        color: '#E6F4FA', roughness: 0.15, metalness: 0.08, transparent: true, opacity: 0.35,
        side: THREE.DoubleSide, depthWrite: false
    });

    const fCol = activeTint.fluid;
    const matLiquid = makeMat('mat_iv_fluid', 'emissive_core', {
        color: fCol, roughness: 0.10, metalness: 0.05,
        emissive: fCol, emissiveIntensity: nightMode ? 1.20 : 0.25,
        dayEmissive: fCol, dayEmissiveIntensity: 0.25,
        nightEmissive: fCol, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    const matPortCap = makeMat('mat_port_cap', 'primary_surface', { color: activeTint.cap, roughness: 0.45, metalness: 0.05 });
    const matTubeSoft = makeMat('mat_tube_soft', 'glass_clear', { color: activeTint.tube, roughness: 0.28, metalness: 0.10, transparent: true, opacity: 0.65 });
    const matHardware = makeMat('mat_hardware_clip', 'metal_hardware', { color: '#C93B4B', roughness: 0.32, metalness: 0.55, hdrMetalness: 0.85 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = TINTS[applied.tintStyle] || TINTS.clear_saline;
        if (matByName.mat_iv_fluid) {
            matByName.mat_iv_fluid.color.set(p.fluid);
            setDayEmissive(matByName.mat_iv_fluid, p.fluid, 0.25);
            setNightEmissive(matByName.mat_iv_fluid, p.fluid, 1.20);
        }
        if (matByName.mat_port_cap) matByName.mat_port_cap.color.set(p.cap);
        if (matByName.mat_tube_soft) matByName.mat_tube_soft.color.set(p.tube);
    });

    // --- GEOMETRY CONSTRUCTS ---

    // 1. Bag Base Pivot setup (Y-aligned, pivot sits at the base port connection)
    const yCenter = L.bagH * 0.5 + L.portH;

    // 2. Clear Vinyl Bag Outer Shell (Using Rounded Box for plump vinyl look)
    const bagGeo = makeRoundedBox(L.bagW, L.bagH, L.bagD, 0.012 * S, 2, 2.25);
    const bagMesh = makeMesh('iv_vinyl_envelope', bagGeo, matBagVinyl, false);
    bagMesh.position.set(0, yCenter, 0);
    animGroup.add(markNamedPart(bagMesh));
    bagGeo.dispose();

    // 3. Fluid Volume inside (Adapts height to fluidLevel parameter)
    const fluidH = L.bagH * fluidLevel;
    if (fluidH > 0.01 * S) {
        const fluidGeo = makeRoundedBox(L.bagW - 0.01 * S, fluidH, L.bagD - 0.008 * S, 0.010 * S, 2, 2.0);
        const fluidMesh = makeMesh('iv_fluid_mass', fluidGeo, matLiquid, false);
        // Position fluid mass flush with the bottom of the envelope
        fluidMesh.position.set(0, L.portH + fluidH * 0.5 + 0.005 * S, 0);
        animGroup.add(markNamedPart(fluidMesh));
        fluidGeo.dispose();
    }

    // 4. Hanger Tab at top of the Bag
    const hangW = L.bagW * 0.42;
    const hangerGeo = bakeConvexEdgeHighlight(makeRoundedBox(hangW, L.hangH, L.bagD * 0.6, 0.004 * S, 1, 1.5));
    const hangerMesh = makeMesh('iv_hanger_tab', hangerGeo, matBagVinyl);
    hangerMesh.position.set(0, L.portH + L.bagH + L.hangH * 0.5 - 0.002 * S, 0);
    animGroup.add(hangerMesh);
    hangerGeo.dispose();

    // 5. Hanger Ring Hole cutout details (Sub-mesh indicators)
    const holeGeo = makeLatheProfile([[0, -0.002 * S], [0.008 * S, -0.002 * S], [0.008 * S, 0.002 * S], [0, 0.002 * S]], 10);
    const holeMesh = makeMesh('iv_hanger_hole_rim', holeGeo, matPortCap);
    holeMesh.position.set(0, L.portH + L.bagH + L.hangH * 0.5, 0);
    holeMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(holeMesh);
    holeGeo.dispose();

    // 6. Infusion Ports at the bottom (Standard Dual Port setup)
    const portBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.014 * S, L.portH * 0.45], [0.011 * S, L.portH], [0, L.portH]
    ], 12));
    
    // Primary injection port
    const portA = makeMesh('iv_port_primary', portBaseGeo, matBagVinyl);
    portA.position.set(-L.bagW * 0.22, L.portH * 0.5, 0);
    animGroup.add(portA);

    const capGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.008 * S], [0, 0.008 * S]], 10);
    const capA = makeMesh('iv_port_cap_primary', capGeo, matPortCap);
    capA.position.set(-L.bagW * 0.22, 0, 0);
    animGroup.add(capA);

    // Secondary line-out port
    const portB = makeMesh('iv_port_secondary', portBaseGeo, matBagVinyl);
    portB.position.set(L.bagW * 0.22, L.portH * 0.5, 0);
    animGroup.add(portB);

    const capB = makeMesh('iv_port_cap_secondary', capGeo, matPortCap);
    capB.position.set(L.bagW * 0.22, 0, 0);
    animGroup.add(capB);

    portBaseGeo.dispose();
    capGeo.dispose();

    // 7. Dynamic Flexible IV Tubing line (Coiled / Hanging below the bag)
    if (hasInletTube) {
        const tubePts = [
            [L.bagW * 0.22, 0, 0],
            [L.bagW * 0.24, -0.04 * S, 0.02 * S],
            [L.bagW * 0.12, -0.10 * S, 0.04 * S],
            [-L.bagW * 0.08, -0.14 * S, 0.01 * S],
            [-L.bagW * 0.16, -0.18 * S, -0.02 * S],
            [0, -0.25 * S, 0]
        ];
        const tubeGeo = makeTaperedTube(tubePts, 0.0048 * S, 12, 6, { profile: 'round' });
        const tubeMesh = makeMesh('iv_drip_line', tubeGeo, matTubeSoft);
        animGroup.add(tubeMesh);
        tubeGeo.dispose();

        // Mechanical flow-regulator clamp / pinch clip along the line
        const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, 0.014 * S, 0.003 * S, 1, 2.0));
        const clipMesh = makeMesh('iv_flow_clip', clipGeo, matHardware);
        clipMesh.position.set(-L.bagW * 0.08, -0.14 * S, 0.01 * S);
        clipMesh.rotation.z = Math.PI * 0.12;
        animGroup.add(clipMesh);
        clipGeo.dispose();
    }

    // Interactive Sockets and Colliders
    addSocket('pickup_center', animGroup, [0, yCenter, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_iv_bag_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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