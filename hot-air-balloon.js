// Asset: hot_air_balloon | Pack: sky_backdrop | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'hot_air_balloon',
    name: 'Cozy Chibi Hot Air Balloon',
    pack: 'sky_backdrop',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floating_landmark', 'scenic_vehicle'],
    sceneTags: ['balloon', 'landmark', 'steampunk', 'sky', 'cozy', 'vehicle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'festival_red', options: ['festival_red', 'sky_blue', 'vintage_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        balloonScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        basketStyle: { type: 'select', group: 'structure', default: 'woven_wicker', options: ['woven_wicker', 'gilded_iron'] },
        hasPropeller: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Festival Red Balloon', values: { colorway: 'festival_red', accentColor: '', balloonScale: 1.0, basketStyle: 'woven_wicker', hasPropeller: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sky Balloon', values: { colorway: 'sky_blue', accentColor: '', balloonScale: 0.85, basketStyle: 'woven_wicker', hasPropeller: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Steampunk Royal Balloon', values: { colorway: 'vintage_gold', accentColor: '', balloonScale: 1.15, basketStyle: 'gilded_iron', hasPropeller: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Beacon Balloon', values: { colorway: 'festival_red', accentColor: '#00E5FF', balloonScale: 1.0, basketStyle: 'gilded_iron', hasPropeller: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Sky Blue Explorer', values: { colorway: 'sky_blue', accentColor: '#FF9E2C', balloonScale: 1.05, basketStyle: 'woven_wicker', hasPropeller: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_solar_obelisk', 'golden_patrol_cruiser', 'golden_steam_turbine_gear', 'golden_hex_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedGroup, makeRoundedBox, makeLatheProfile, makeStrutBetween,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions,
        finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['festival_red', 'sky_blue', 'vintage_gold'], 'festival_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const balloonScale = clamp(options.balloonScale, 0.85, 1.15, 1.0);
    const basketStyle = pick(options.basketStyle, ['woven_wicker', 'gilded_iron'], 'woven_wicker');
    const hasPropeller = options.hasPropeller !== undefined ? Boolean(options.hasPropeller) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, balloonScale, basketStyle, hasPropeller, nightMode, scale: S });

    const PALETTES = {
        festival_red: { primary: '#C93B4B', secondary: '#FFF6E5', metal: '#D4A24C', glow: '#FF9E2C' },
        sky_blue: { primary: '#2F6FD6', secondary: '#EEF5FB', metal: '#B8C4D0', glow: '#00E5FF' },
        vintage_gold: { primary: '#5A3A22', secondary: '#D4A24C', metal: '#D4A24C', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.festival_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        basketW: 1.5 * S,
        basketH: 1.1 * S,
        balloonR: 2.8 * S * balloonScale,
        balloonH: 7.2 * S * balloonScale,
        floatHeight: 2.5 * S, // Base elevation from floor plinth
        burnerHeight: 1.3 * S
    });

    // PBR Materials Definition
    const matPrimary = makeMat('mat_bal_primary', 'primary_surface', { color: pal.primary, roughness: 0.50, metalness: 0.04 });
    const matSecondary = makeMat('mat_bal_secondary', 'secondary_trim', { color: pal.secondary, roughness: 0.48, metalness: 0.02 });
    const matHardware = makeMat('mat_bal_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.85 });
    
    // Basket materials matching choice
    const matBasket = basketStyle === 'woven_wicker' 
        ? makeMat('mat_bal_basket', 'wood_natural', { color: '#9C6B3F', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' })
        : makeMat('mat_bal_basket', 'metal_hardware', { color: '#3A414A', roughness: 0.32, metalness: 0.55 });

    const matBurnerGlow = makeMat('mat_bal_burner', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 2.5 : 0.6,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.6,
        nightEmissive: glowHex, nightEmissiveIntensity: 2.5,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.festival_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bal_primary) matByName.mat_bal_primary.color.set(p.primary);
        if (matByName.mat_bal_secondary) matByName.mat_bal_secondary.color.set(p.secondary);
        if (matByName.mat_bal_metal) matByName.mat_bal_metal.color.set(p.metal);
        if (matByName.mat_bal_burner) {
            matByName.mat_bal_burner.color.set(g);
            setDayEmissive(matByName.mat_bal_burner, g, 0.6);
            setNightEmissive(matByName.mat_bal_burner, g, 2.5);
        }
    });

    // Sub-assembly: Plinth / Diorama Anchor Base
    const basePlinthGeo = makeRoundedBox(4.2 * S, 0.35 * S, 4.2 * S, 0.12 * S, 2, 2.3);
    const plinthMesh = markNamedPart(makeMesh('balloon_floor_plinth', basePlinthGeo, matBasket));
    plinthMesh.position.set(0, 0.175 * S, 0);
    animGroup.add(plinthMesh);
    basePlinthGeo.dispose();

    // Floating Root Group (Levitated at floatHeight)
    const floatingRoot = K.makeGroup('balloon_floating_body');
    floatingRoot.position.set(0, L.floatHeight, 0);
    animGroup.add(floatingRoot);

    // 1. Cozy Basket (Wicker/Iron container)
    const basketGeo = makeRoundedBox(L.basketW, L.basketH, L.basketW, 0.18 * S, 2, 2.15);
    const basketMesh = markNamedPart(makeMesh('balloon_basket', basketGeo, matBasket));
    basketMesh.position.set(0, L.basketH * 0.5, 0);
    floatingRoot.add(basketMesh);
    basketGeo.dispose();

    // Secondary Rim detail for basket
    const rimGeo = makeRoundedBox(L.basketW + 0.12 * S, 0.16 * S, L.basketW + 0.12 * S, 0.06 * S, 1, 2.15);
    const basketRim = makeMesh('balloon_basket_rim', rimGeo, matHardware);
    basketRim.position.set(0, L.basketH - 0.08 * S, 0);
    floatingRoot.add(basketRim);
    rimGeo.dispose();

    // 2. Burner Unit (Sits centered directly on top of basket mouth)
    const burnerFrameGeo = makeRoundedBox(0.48 * S, 0.35 * S, 0.48 * S, 0.08 * S, 1, 2.0);
    const burnerFrame = makeMesh('balloon_burner_frame', burnerFrameGeo, matHardware);
    burnerFrame.position.set(0, L.basketH + 0.175 * S, 0);
    floatingRoot.add(burnerFrame);
    burnerFrameGeo.dispose();

    const fireCoreGeo = new THREE.CylinderGeometry(0.18 * S, 0.22 * S, 0.28 * S, 8, 2);
    const fireCore = makeMesh('balloon_burner_glow_core', fireCoreGeo, matBurnerGlow, false);
    fireCore.position.set(0, L.basketH + 0.3 * S, 0);
    floatingRoot.add(fireCore);
    fireCoreGeo.dispose();

    // 3. Curved Struts Supporting the Balloon Envelope
    const balloonBaseY = L.basketH + L.burnerHeight;
    const strutPositions = [
        [-L.basketW * 0.4, L.basketW * 0.4],
        [L.basketW * 0.4, L.basketW * 0.4],
        [L.basketW * 0.4, -L.basketW * 0.4],
        [-L.basketW * 0.4, -L.basketW * 0.4]
    ];

    strutPositions.forEach(([sx, sz], i) => {
        makeStrutBetween(
            `balloon_rigging_strut_${i}`,
            [sx, L.basketH - 0.1 * S, sz],
            [sx * 1.35, balloonBaseY + 0.4 * S, sz * 1.35],
            [0.05 * S, 0.035 * S],
            matHardware,
            { parent: floatingRoot }
        );
    });

    // 4. Main Balloon Envelope (Rounded teardrop generated via watertight Lathe Profile)
    // Lathe starts at 0,y0 and ends at 0,y1 for absolute watertight execution
    const lathePoints = [
        [0.0, 0.0],
        [0.85 * S, 0.4 * S],
        [1.85 * S, 1.5 * S],
        [L.balloonR, 3.8 * S],
        [L.balloonR * 0.96, 5.2 * S],
        [L.balloonR * 0.72, 6.4 * S],
        [L.balloonR * 0.35, 7.0 * S],
        [0.0, L.balloonH]
    ];

    const balloonGeo = makeLatheProfile(lathePoints, 16);
    const balloonMesh = markNamedPart(makeMesh('balloon_envelope', balloonGeo, matPrimary));
    balloonMesh.position.set(0, balloonBaseY, 0);
    floatingRoot.add(balloonMesh);
    balloonGeo.dispose();

    // Decorative Horizontal Rib Bands using wrapRibbonOnSurface
    const ribbonGeo = wrapRibbonOnSurface(
        (y) => {
            // Function representing balloon radius profile based on relative local coordinate
            const localY = y - balloonBaseY;
            const t = clamp(localY / L.balloonH, 0, 1, 0.5);
            if (t < 0.25) return (0.85 + (t / 0.25) * 1.0) * S;
            if (t < 0.52) return (1.85 + ((t - 0.25) / 0.27) * (L.balloonR - 1.85)) * S;
            return (L.balloonR - ((t - 0.52) / 0.48) * (L.balloonR - 0.35)) * S;
        },
        balloonBaseY + 1.2 * S,
        balloonBaseY + L.balloonH - 1.2 * S,
        { turns: 0, samples: 20, thickness: 0.08 * S, width: 0.25 * S, embed: -0.012 * S }
    );
    const balloonAccentRibbon = makeMesh('balloon_accent_ribbon', ribbonGeo, matSecondary);
    floatingRoot.add(balloonAccentRibbon);
    ribbonGeo.dispose();

    // Steampunk Tail Propeller (Asymmetric detailing element)
    if (hasPropeller) {
        const propHubGroup = K.makeGroup('propeller_assembly_hub');
        propHubGroup.position.set(0, L.basketH * 0.5, -L.basketW * 0.65);
        floatingRoot.add(propHubGroup);

        const hubGeo = makeRoundedBox(0.24 * S, 0.24 * S, 0.35 * S, 0.06 * S, 1, 2.0);
        const propHub = makeMesh('propeller_hub', hubGeo, matHardware);
        propHub.rotation.x = Math.PI * 0.5;
        propHubGroup.add(propHub);
        hubGeo.dispose();

        const spinnerGeo = new THREE.ConeGeometry(0.12 * S, 0.28 * S, 8);
        spinnerGeo.rotateX(Math.PI * 0.5);
        const propSpinner = makeMesh('propeller_spinner', spinnerGeo, matHardware);
        propSpinner.position.set(0, 0, -0.22 * S);
        propHubGroup.add(propSpinner);
        spinnerGeo.dispose();

        // 3 Propeller blades
        const bladeGeo = makeRoundedBox(0.14 * S, 0.75 * S, 0.035 * S, 0.02 * S, 1, 2.15);
        for (let b = 0; b < 3; b++) {
            const bladePivot = K.makeGroup(`propeller_blade_pivot_${b}`);
            bladePivot.rotation.z = (b * Math.PI * 2) / 3;
            propHubGroup.add(bladePivot);

            const blade = makeMesh(`propeller_blade_${b}`, bladeGeo, matSecondary);
            blade.position.set(0, 0.42 * S, -0.08 * S);
            blade.rotation.y = 0.24; // Subtle angle pitch
            bladePivot.add(blade);
        }
        bladeGeo.dispose();
    }

    // Interactive Sockets and Autocolliders
    addSocket('balloon_basket_interior', floatingRoot, [0, 0.25 * S, 0], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('balloon_banner_hook', floatingRoot, [0, balloonBaseY + L.balloonH * 0.5, L.balloonR + 0.05 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(floatingRoot, { name: 'col_balloon_basket', type: 'box', parentNode: floatingRoot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}