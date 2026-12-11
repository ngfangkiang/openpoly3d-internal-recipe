// Asset: spun_cotton_candy_maker | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Blueprint: A retro-cute tabletop spun cotton candy maker machine topped with a fluffy, 
// glowing pastel-pink cloud of fresh cotton candy on a paper stick inside a translucent protective dome.
export const meta = {
    id: 'spun_cotton_candy_maker',
    name: 'Spun Cotton Candy Maker',
    pack: 'candy_fairytale',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'culinary_food'],
    sceneTags: ['cotton_candy', 'fairytale', 'candy', 'machine', 'carnival', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        candyFlavor: { type: 'select', group: 'style', default: 'pink_strawberry', options: ['pink_strawberry', 'blue_raspberry', 'golden_caramel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cloudSize: { type: 'number', group: 'proportion', default: 0.75, min: 0.50, max: 1.0, step: 0.10 },
        hasDomeCover: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sweet Strawberry Spun', values: { rarity: 'epic', candyFlavor: 'pink_strawberry', accentColor: '', cloudSize: 0.75, hasDomeCover: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Blue Raspberry', values: { rarity: 'rare', candyFlavor: 'blue_raspberry', accentColor: '', cloudSize: 0.50, hasDomeCover: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Carnival Caramel', values: { rarity: 'legendary', candyFlavor: 'golden_caramel', accentColor: '', cloudSize: 1.0, hasDomeCover: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Neon Candy', values: { rarity: 'epic', candyFlavor: 'pink_strawberry', accentColor: '#FF007F', cloudSize: 0.80, hasDomeCover: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Cloud Maker', values: { rarity: 'epic', candyFlavor: 'blue_raspberry', accentColor: '', cloudSize: 0.85, hasDomeCover: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lollipop_wand_epic', 'candy_fairytale_cart', 'gummy_bear_knight', 'sugar_crystal_shards'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Resolve knobs
    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const candyFlavor = pick(options.candyFlavor, ['pink_strawberry', 'blue_raspberry', 'golden_caramel'], 'pink_strawberry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cloudSize = clamp(options.cloudSize, 0.50, 1.0, 0.75);
    const hasDomeCover = options.hasDomeCover !== undefined ? Boolean(options.hasDomeCover) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, candyFlavor, accentColor, cloudSize, hasDomeCover, nightMode, scale: S });

    // Establish palettes
    const FLAVORS = {
        pink_strawberry: { cloud: '#FFA2D2', machine: '#FF6BB5', light: '#FFF6E5' },
        blue_raspberry: { cloud: '#8EE5FF', machine: '#2F81F7', light: '#EEF5FB' },
        golden_caramel: { cloud: '#FFE0A2', machine: '#D4A24C', light: '#FFF6E5' }
    };
    const fPal = FLAVORS[candyFlavor] || FLAVORS.pink_strawberry;
    const cloudHex = resolveHex(accentColor, fPal.cloud);

    const L = strictLayout({
        S,
        baseR: 0.16 * S,
        baseH: 0.12 * S,
        bowlR: 0.19 * S,
        bowlH: 0.08 * S,
        domeH: 0.15 * S,
        totalH: 0.46 * S
    });

    // Material setups
    const matMachineBase = makeMat('mat_candy_machine', 'primary_surface', { color: fPal.machine, roughness: 0.42, metalness: 0.08 });
    const matChromeTrim = makeMat('mat_candy_chrome', 'metal_hardware', { color: '#E6EAEF', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.88 });
    const matBowlMetal = makeMat('mat_candy_bowl', 'metal_hardware', { color: '#DCE1E7', roughness: 0.22, metalness: 0.55, hdrMetalness: 0.85 });
    
    // Cloud of Spun Cotton Candy using an organic emissive-capable core material
    const matCandyCloud = makeMat('mat_candy_cloud', 'emissive_core', {
        color: cloudHex,
        roughness: 0.88,
        metalness: 0.0,
        emissive: cloudHex,
        emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: cloudHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: cloudHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matConeStick = makeMat('mat_candy_cone', 'wood_natural', { color: '#FFFDF9', roughness: 0.65, metalness: 0.0 });
    const matAcrylicDome = makeMat('mat_candy_dome', 'glass_clear', { color: '#EAF8FF', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false });

    // Multi-color support updater
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const apFlav = FLAVORS[applied.candyFlavor] || FLAVORS.pink_strawberry;
        const clHex = rHex(applied.accentColor, apFlav.cloud);
        if (matByName.mat_candy_machine) matByName.mat_candy_machine.color.set(apFlav.machine);
        if (matByName.mat_candy_cloud) {
            matByName.mat_candy_cloud.color.set(clHex);
            setDayEmissive(matByName.mat_candy_cloud, clHex, 0.25);
            setNightEmissive(matByName.mat_candy_cloud, clHex, 1.50);
        }
    });

    // 1. Machine Base (Bottom Hub)
    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.baseR * 0.95, 0],
        [L.baseR, 0.02 * S],
        [L.baseR * 0.85, L.baseH],
        [L.baseR * 0.65, L.baseH]
    ], 20));
    animGroup.add(makeMesh('candy_machine_base', baseGeo, matMachineBase));
    baseGeo.dispose();

    // 2. Machine Feet (Chunky Pop-Mart Style)
    const footGeo = new THREE.SphereGeometry(0.022 * S, 12, 10);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + (Math.PI * 0.25);
        const foot = makeMesh(`candy_machine_foot_${i + 1}`, footGeo, matChromeTrim);
        foot.position.set(Math.cos(ang) * L.baseR * 0.85, 0.005 * S, Math.sin(ang) * L.baseR * 0.85);
        animGroup.add(foot);
    }
    footGeo.dispose();

    // 3. Spun Aluminum Spinning Bowl
    const bowlY = L.baseH;
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.baseR * 0.60, bowlY],
        [L.bowlR * 0.96, bowlY + 0.01 * S],
        [L.bowlR, bowlY + L.bowlH * 0.85],
        [L.bowlR * 0.94, bowlY + L.bowlH],
        [L.bowlR * 0.86, bowlY + L.bowlH],
        [L.bowlR * 0.88, bowlY + 0.015 * S],
        [L.baseR * 0.58, bowlY + 0.005 * S]
    ], 24));
    animGroup.add(makeMesh('candy_spinning_bowl', bowlGeo, matBowlMetal));
    bowlGeo.dispose();

    // 4. Center Spinner Head & Heating Core
    const coreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, bowlY + 0.01 * S],
        [0.045 * S, bowlY + 0.01 * S],
        [0.048 * S, bowlY + 0.045 * S],
        [0.040 * S, bowlY + 0.05 * S],
        [0.022 * S, bowlY + 0.05 * S],
        [0, bowlY + 0.042 * S]
    ], 16));
    animGroup.add(makeMesh('candy_spinner_head', coreGeo, matChromeTrim));
    coreGeo.dispose();

    // 5. The Fresh Fluffy Spun Cloud (Primary Mesh of interest)
    const stickY = bowlY + L.bowlH * 0.60;
    const stickTopY = stickY + 0.22 * S;
    const candyMidY = stickY + 0.16 * S;
    const dynamicCloudR = 0.088 * S * cloudSize;

    // Compound Cloud Structure (Organic shape made with overlapping beveled blobs & micro-tilts)
    const cloudClusterGroup = new THREE.Group();
    cloudClusterGroup.name = 'candy_cloud_group';
    animGroup.add(cloudClusterGroup);

    const blobMainGeo = new THREE.SphereGeometry(dynamicCloudR, 16, 12);
    const mainCloud = makeMesh('candy_cloud_main', blobMainGeo, matCandyCloud, false);
    mainCloud.position.set(0, candyMidY, 0);
    mainCloud.scale.set(1.15, 1.0, 1.15);
    cloudClusterGroup.add(mainCloud);

    const blobSideGeo = new THREE.SphereGeometry(dynamicCloudR * 0.65, 14, 10);
    // Asymmetric offset cloud puffs to maintain stylized vinyl chibi asymmetry
    const offsets = [
        [0.045, 0.02, 0.03, 0.90],
        [-0.05, -0.015, -0.04, 0.85],
        [-0.03, 0.04, 0.05, 0.75],
        [0.04, -0.03, -0.045, 0.80]
    ];
    offsets.forEach(([ox, oy, oz, oScale], idx) => {
        const puff = makeMesh(`candy_cloud_puff_${idx + 1}`, blobSideGeo, matCandyCloud, false);
        puff.position.set(ox * S, candyMidY + oy * S, oz * S);
        puff.scale.setScalar(oScale);
        cloudClusterGroup.add(puff);
    });

    blobMainGeo.dispose();
    blobSideGeo.dispose();

    // 6. Paper Stick Cone
    const conePts = [
        [0, stickY, 0],
        [0.005 * S, stickY, 0],
        [0.008 * S, stickTopY, 0],
        [0, stickTopY, 0]
    ];
    const coneGeo = makeTaperedTube(conePts.map(p => [p[0], p[1], p[2]]), 0.008 * S, 8, 4, { profile: 'solid' });
    cloudClusterGroup.add(makeMesh('candy_stick_cone', coneGeo, matConeStick));
    coneGeo.dispose();

    // Minor decorative micro-spun strands falling around the bowl cavity
    const strandGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
        const sAng = (i * Math.PI * 0.66) + 0.25;
        const sR = L.bowlR * 0.65;
        const strand = makeMesh(`candy_bowl_strand_${i + 1}`, strandGeo, matCandyCloud, false);
        strand.position.set(Math.cos(sAng) * sR, bowlY + 0.03 * S, Math.sin(sAng) * sR);
        strand.scale.set(1.4, 0.45, 0.75);
        animGroup.add(strand);
    }
    strandGeo.dispose();

    // 7. Optional Vintage Acrylic Protective Dome Cover
    if (hasDomeCover) {
        const domeGeo = makeLatheProfile([
            [L.bowlR * 0.94, bowlY + L.bowlH],
            [L.bowlR * 0.95, bowlY + L.bowlH + 0.01 * S],
            [L.bowlR * 0.98, bowlY + L.bowlH + L.domeH * 0.50],
            [L.bowlR * 0.62, bowlY + L.bowlH + L.domeH * 0.92],
            [0.065 * S, bowlY + L.bowlH + L.domeH],
            [0.02 * S, bowlY + L.bowlH + L.domeH]
        ], 20);
        animGroup.add(markNamedPart(makeMesh('candy_acrylic_dome', domeGeo, matAcrylicDome, false)));
        domeGeo.dispose();

        // Shiny spherical chrome handle knob on top of the dome
        const handleGeo = new THREE.SphereGeometry(0.018 * S, 12, 10);
        const domeHandle = makeMesh('candy_dome_handle', handleGeo, matChromeTrim);
        domeHandle.position.set(0, bowlY + L.bowlH + L.domeH + 0.01 * S, 0);
        animGroup.add(domeHandle);
        handleGeo.dispose();
    }

    // 8. Machine Mechanical Controls & Power Toggle Switch
    const panelGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.008 * S, 0.002 * S, 1, 2);
    const ctrlPanel = makeMesh('candy_control_panel', panelGeo, matChromeTrim);
    ctrlPanel.position.set(0, L.baseH * 0.50, L.baseR * 0.88);
    ctrlPanel.rotation.x = 0.22; // Angled front panel
    animGroup.add(ctrlPanel);
    panelGeo.dispose();

    const switchGeo = makeRoundedBox(0.008 * S, 0.016 * S, 0.012 * S, 0.001 * S, 1, 2);
    const powerSwitch = makeMesh('candy_power_switch', switchGeo, matChromeTrim);
    powerSwitch.position.set(0, L.baseH * 0.50, L.baseR * 0.88 + 0.005 * S);
    powerSwitch.rotation.set(0.42, 0, 0); // Slightly flipped up
    animGroup.add(powerSwitch);
    switchGeo.dispose();

    // Standard Pickup Sockets & Auto Collider
    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_candy_maker_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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