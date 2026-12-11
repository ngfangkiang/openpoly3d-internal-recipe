// Asset: glacial_blue_ice_block | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Vinyl-Chibi Glacial Style

export const meta = {
    id: 'glacial_blue_ice_block',
    name: 'Glacial Blue Ice Block',
    pack: 'arctic_tundra',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['destructible', 'slippery_surface', 'frozen_source'],
    sceneTags: ['ice', 'glacier', 'frozen', 'arctic', 'block', 'destructible', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        crackedAmount: { type: 'number', group: 'structure', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        meltingState: { type: 'select', group: 'style', default: 'frozen', options: ['frozen', 'dripping', 'slushy'] },
        hasFrozenCore: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacial Ice Block', values: { crackedAmount: 0.35, meltingState: 'frozen', hasFrozenCore: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Ice Cube', values: { crackedAmount: 0.0, meltingState: 'frozen', hasFrozenCore: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Ancient Glacier Monolith', values: { crackedAmount: 0.80, meltingState: 'dripping', hasFrozenCore: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Frost Cube', values: { crackedAmount: 0.20, meltingState: 'frozen', hasFrozenCore: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Melting Slush Block', values: { crackedAmount: 0.50, meltingState: 'slushy', hasFrozenCore: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['frozen_tundra_pillar', 'aurora_borealis_altar', 'crystal_frost_shard', 'cryo_stasis_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const crackedAmount = clamp(options.crackedAmount, 0.0, 1.0, 0.35);
    const meltingState = pick(options.meltingState, ['frozen', 'dripping', 'slushy'], 'frozen');
    const hasFrozenCore = options.hasFrozenCore !== undefined ? Boolean(options.hasFrozenCore) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ crackedAmount, meltingState, hasFrozenCore, nightMode, scale: S });

    // 60-30-10 palette rules: primary glacial blue, frosty white highlight trim, deep glow core
    const PALETTES = {
        frozen: { ice: '#8AD2F5', frost: '#E8F7FF', core: '#00E5FF' },
        dripping: { ice: '#78C4E6', frost: '#D8F3FF', core: '#39A9DB' },
        slushy: { ice: '#B2E2F7', frost: '#F2FAFF', core: '#69D2E7' }
    };
    const pal = PALETTES[meltingState] || PALETTES.frozen;

    const L = strictLayout({ S, blockW: 0.38 * S, blockH: 0.38 * S, blockD: 0.38 * S });

    // Glass-like translucent material for the primary outer shell (Roughness Ladder - High Gloss Glass)
    const matIceOuter = makeMat('mat_ice_outer', 'glass_clear', {
        color: pal.ice,
        roughness: 0.12,
        metalness: 0.15,
        transparent: true,
        opacity: 0.72,
        side: THREE.FrontSide,
        depthWrite: false
    });

    // Emissive Core material that acts as the glowing central heart (emissive <= 10% accent unless state is glowing/night)
    const matIceCore = makeMat('mat_ice_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.22,
        metalness: 0.02,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.60 : 0.28,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    // Matte frosty snow cap/rim material (Roughness Ladder - Matte mineral/soil)
    const matFrostCap = makeMat('mat_frost_cap', 'stone_mineral', {
        color: pal.frost,
        roughness: 0.88,
        metalness: 0.01,
        microKind: 'cork' // approximate organic micro-grain structure
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.meltingState] || PALETTES.frozen;
        if (matByName.mat_ice_outer) {
            matByName.mat_ice_outer.color.set(p.ice);
            matByName.mat_ice_outer.opacity = applied.meltingState === 'slushy' ? 0.84 : 0.72;
        }
        if (matByName.mat_ice_core) {
            matByName.mat_ice_core.color.set(p.core);
            setDayEmissive(matByName.mat_ice_core, p.core, 0.28);
            setNightEmissive(matByName.mat_ice_core, p.core, 1.60);
        }
        if (matByName.mat_frost_cap) {
            matByName.mat_frost_cap.color.set(p.frost);
        }
    });

    // 1. Primary Outer Shell: G2 rounded stylized block with faceted beveling for a hand-carved ice vibe
    const mainBoxGeo = makeRoundedBox(L.blockW, L.blockH, L.blockD, 0.046 * S, 2, 2.2);
    makeFaceted(mainBoxGeo); // Remove raw primitive look
    bakeConvexEdgeHighlight(mainBoxGeo);
    const mainBlock = makeMesh('ice_block_primary', mainBoxGeo, matIceOuter, false);
    mainBlock.position.set(0, L.blockH * 0.5, 0); // Grounded flat on plane
    animGroup.add(markNamedPart(mainBlock));
    mainBoxGeo.dispose();

    // 2. Secondary Structure: Frosty Snow Cap (Top surface cladding, organically wrapping the top-back)
    const capBoxGeo = makeRoundedBox(L.blockW * 1.02, L.blockH * 0.24, L.blockD * 1.02, 0.038 * S, 1, 2.1);
    makeFaceted(capBoxGeo);
    bakeConvexEdgeHighlight(capBoxGeo);
    const snowCap = makeMesh('ice_frost_cap', capBoxGeo, matFrostCap);
    snowCap.position.set(0.005 * S, L.blockH * 0.92, -0.005 * S);
    snowCap.rotation.set(0.04, 0.08, -0.02); // Asymmetry tilt
    animGroup.add(snowCap);
    capBoxGeo.dispose();

    // 3. Tertiary Details: Inner Frozen Core, Ice Shards, and Cracks
    if (hasFrozenCore) {
        const coreGeo = makeRoundedBox(L.blockW * 0.45, L.blockH * 0.45, L.blockD * 0.45, 0.025 * S, 1, 1.8);
        makeFaceted(coreGeo);
        const innerCore = makeMesh('ice_frozen_core', coreGeo, matIceCore, false);
        innerCore.position.set(0, L.blockH * 0.5, 0);
        innerCore.rotation.set(0.2, 0.1, 0.35); // Rotated to look organic within the ice
        animGroup.add(innerCore);
        coreGeo.dispose();
    }

    // Meltdown / Cracked Detailing depending on crackedAmount
    if (crackedAmount > 0.15) {
        const crackBlockGeo = new THREE.BoxGeometry(0.015 * S, L.blockH * 0.55, 0.015 * S);
        const numCracks = Math.min(4, Math.floor(crackedAmount * 4) + 1);

        for (let i = 0; i < numCracks; i++) {
            const crackSeg = makeMesh(`ice_crack_segment_${i + 1}`, crackBlockGeo, matFrostCap);
            // Distribute cracks asymmetrically on the outer faces
            const angle = (i * Math.PI * 0.6) + 0.3;
            const radius = L.blockW * 0.48;
            crackSeg.position.set(
                Math.cos(angle) * radius,
                L.blockH * (0.3 + i * 0.12),
                Math.sin(angle) * radius
            );
            crackSeg.rotation.set(0.4 * (i - 1), 0.2 * i, 0.8 * (i - 1));
            animGroup.add(crackSeg);
        }
        crackBlockGeo.dispose();
    }

    // Frozen droplets / Melted runoffs
    if (meltingState === 'dripping' || meltingState === 'slushy') {
        const dropGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
        for (const [di, dx, dy, dz, ds] of [
            [1, 0.42, 0.22, 0.18, 1.0],
            [2, -0.44, 0.15, -0.22, 0.85],
            [3, 0.22, 0.08, -0.42, 0.70],
            [4, -0.15, 0.05, 0.44, 0.90]
        ]) {
            const drop = makeMesh(`ice_melt_droplet_${di}`, dropGeo, matIceOuter, false);
            drop.position.set(dx * L.blockW, dy * S, dz * L.blockD);
            drop.scale.set(1.0, 1.5, 1.0); // Droplet stretch
            animGroup.add(drop);
        }
        dropGeo.dispose();
    }

    // Interactive custom collision mesh (capsule matching the central mass)
    addSocket('interaction_base', animGroup, [0, L.blockH * 0.5, 0], [0, 0, 0], { provides: 'frozen_interact' });
    addAutoCollider(animGroup, { name: 'col_ice_block', type: 'box', size: [L.blockW, L.blockH, L.blockD], parentNode: animGroup, layer: 'environment' });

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