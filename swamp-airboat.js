// Asset: swamp_airboat | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Stylized-Hero Bayou Airboat
export const meta = {
    id: 'swamp_airboat',
    name: 'Swamp Airboat',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'watercraft', 'spinning_propeller', 'steerable_rudders'],
    sceneTags: ['vehicle', 'airboat', 'swamp', 'watercraft', 'bayou', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bayou_olive', options: ['bayou_olive', 'everglades_gold', 'rescue_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.3, min: 3.8, max: 4.9, step: 0.1 },
        hasSearchlightBar: { type: 'boolean', group: 'structure', default: true },
        hasPassengerBench: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bayou Expedition', values: { colorway: 'bayou_olive', accentColor: '', hullLength: 4.3, hasSearchlightBar: true, hasPassengerBench: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Solo Scout', values: { colorway: 'everglades_gold', accentColor: '', hullLength: 3.8, hasSearchlightBar: false, hasPassengerBench: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Tourer', values: { colorway: 'rescue_orange', accentColor: '', hullLength: 4.9, hasSearchlightBar: true, hasPassengerBench: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Gator Patrol', values: { colorway: 'bayou_olive', accentColor: '#FF9E2C', hullLength: 4.4, hasSearchlightBar: true, hasPassengerBench: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Racer', values: { colorway: 'rescue_orange', accentColor: '#00E5FF', hullLength: 4.1, hasSearchlightBar: false, hasPassengerBench: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['swamp_wooden_dock', 'cypress_marsh_tree', 'bayou_wooden_shack', 'marsh_alligator_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeFuselageCockpitSection, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bayou_olive', 'everglades_gold', 'rescue_orange'], 'bayou_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.8, 4.9, 4.3);
    const hasSearchlightBar = options.hasSearchlightBar !== undefined ? Boolean(options.hasSearchlightBar) : true;
    const hasPassengerBench = options.hasPassengerBench !== undefined ? Boolean(options.hasPassengerBench) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasSearchlightBar, hasPassengerBench, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bayou_olive: { hull: '#4B644A', trim: '#252B2E', seat: '#6B442A', cage: '#343B42', tip: '#F2B705', light: '#FF9E2C', cooler: '#2F6FD6' },
        everglades_gold: { hull: '#C7933A', trim: '#232830', seat: '#5A3A22', cage: '#2E343B', tip: '#C93B4B', light: '#FFF2B2', cooler: '#3B8C5A' },
        rescue_orange: { hull: '#D9532F', trim: '#1F242B', seat: '#2F3640', cage: '#3A414A', tip: '#EEF5FB', light: '#00E5FF', cooler: '#E2C285' }
    };
    const pal = PALETTES[colorway] || PALETTES.bayou_olive;
    const lightHex = resolveHex(accentColor, pal.light);

    const hullL = hullLength * S;
    const halfL = hullL * 0.5;
    const hullW = 2.08 * S;
    const halfW = hullW * 0.5;
    const gunwaleY = 0.58 * S;
    const deckY = 0.16 * S;
    const fanZ = -halfL + 0.50 * S;
    const fanY = gunwaleY + 0.94 * S;
    const rFan = 0.72 * S;
    const rCage = 0.80 * S;
    const rudderZ = fanZ - 0.34 * S;
    const rudderX = 0.38 * S;
    const rudderH = 1.18 * S;
    const engineZ = fanZ + 0.52 * S;
    const seatZ = 0.12 * S;
    const seatDeckY = gunwaleY + 0.36 * S;
    const benchZ = seatZ + 0.94 * S;

    const L = strictLayout({
        S, hullL, halfL, hullW, halfW, gunwaleY, deckY,
        fanZ, fanY, rFan, rCage, rudderZ, rudderX, rudderH,
        engineZ, seatZ, seatDeckY, benchZ,
        rCageTube: 0.022 * S, rFuelTank: 0.12 * S,
        hasSearchlightBar, hasPassengerBench
    });

    const rl = roleProfile.roughnessLadder;
    const matHull = makeMat('mat_airboat_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.62,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matDeck = makeMat('mat_airboat_deck', 'metal_hardware', {
        color: '#8D98A4', roughness: 0.44, metalness: 0.50, hdrMetalness: 0.78,
        microKind: 'knurled_grip', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_airboat_trim', 'secondary_trim', {
        color: pal.trim, roughness: rl.rubberTire || 0.84, metalness: 0.06, microKind: 'rubber'
    });
    const matCage = makeMat('mat_airboat_cage', 'metal_hardware', {
        color: pal.cage, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matChrome = makeMat('mat_airboat_chrome', 'metal_hardware', {
        color: '#C8D3DE', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_airboat_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSeat = makeMat('mat_airboat_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.66, metalness: 0.04, microKind: 'leather'
    });
    const matBlade = makeMat('mat_airboat_blade', 'secondary_trim', {
        color: '#20252C', roughness: 0.34, metalness: 0.16, microKind: 'carbon_weave', aoAxis: 'radial_z'
    });
    const matTip = makeMat('mat_airboat_tip', 'primary_surface', {
        color: pal.tip, roughness: 0.32, metalness: 0.10, aoAxis: 'radial_z'
    });
    const matCooler = makeMat('mat_airboat_cooler', 'cloth_accent', {
        color: pal.cooler, roughness: 0.44, metalness: 0.05
    });
    const matRope = makeMat('mat_airboat_rope', 'wood_natural', {
        color: '#C7A97B', roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_airboat_glass', 'glass_clear', {
        color: '#A5D8F3', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matSearchLight = makeMat('mat_airboat_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_airboat_nav_red', 'emissive_core', {
        color: '#FF2E3B', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E3B', emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: '#FF2E3B', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FF2E3B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_airboat_nav_green', 'emissive_core', {
        color: '#2EE66B', roughness: 0.14, metalness: 0.05,
        emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.20,
        nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matHullDecal = makeCanvasDecal('mat_airboat_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(16, h * 0.20, w - 32, h * 0.16);
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(16, h * 0.40, w - 32, h * 0.06);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 52px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('LA-409 BAYOU', 24, h * 0.72, w - 48);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.08 });

    const matGaugeDecal = makeCanvasDecal('mat_airboat_gauge', (ctx, w, h) => {
        ctx.fillStyle = '#181E26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 6 ? '#FF3B3B' : '#EEF5FB';
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * h * 0.30);
            ctx.lineTo(w * 0.5 + Math.cos(ang) * w * 0.39, h * 0.5 + Math.sin(ang) * h * 0.39);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.5 + w * 0.24, h * 0.5 - h * 0.16);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('RPM', w * 0.5, h * 0.74, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.05,
        dayEmissive: '#334455', dayEmissiveIntensity: 0.15,
        nightEmissive: lightHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bayou_olive;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_airboat_hull) matByName.mat_airboat_hull.color.set(p.hull);
        if (matByName.mat_airboat_trim) matByName.mat_airboat_trim.color.set(p.trim);
        if (matByName.mat_airboat_seat) matByName.mat_airboat_seat.color.set(p.seat);
        if (matByName.mat_airboat_cage) matByName.mat_airboat_cage.color.set(p.cage);
        if (matByName.mat_airboat_tip) matByName.mat_airboat_tip.color.set(p.tip);
        if (matByName.mat_airboat_cooler) matByName.mat_airboat_cooler.color.set(p.cooler);
        if (matByName.mat_airboat_light) {
            matByName.mat_airboat_light.color.set(lx);
            setDayEmissive(matByName.mat_airboat_light, lx, 0.25);
            setNightEmissive(matByName.mat_airboat_light, lx, 1.55);
        }
        if (matByName.mat_airboat_gauge) {
            setDayEmissive(matByName.mat_airboat_gauge, '#334455', 0.15);
            setNightEmissive(matByName.mat_airboat_gauge, lx, 0.85);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // 1. Primary Flat-Bottomed Rake-Bow Aluminum Hull (Open-Deck Loft)
    const zToT = (z) => clamp((z + L.halfL) / L.hullL, 0, 1, 0.5);
    const hullPath = [[0, 0, -L.halfL], [0, 0, L.halfL]];
    const hullStations = [
        { t: 0.0, profile: makeFuselageCockpitSection(L.halfW * 0.94, L.gunwaleY, L.gunwaleY, 0.04 * S, L.halfW * 0.80, { closed: true, crownY: L.gunwaleY, chineY: 0.14 * S, bellyWidthRatio: 0.86 }) },
        { t: zToT(-L.halfL + 0.18 * S), profile: makeFuselageCockpitSection(L.halfW * 0.98, L.gunwaleY, L.gunwaleY, 0.02 * S, L.halfW * 0.84, { closed: true, crownY: L.gunwaleY, chineY: 0.14 * S, bellyWidthRatio: 0.88 }) },
        { t: zToT(-L.halfL + 0.30 * S), profile: makeFuselageCockpitSection(L.halfW, L.gunwaleY, L.deckY, 0.0, L.halfW - 0.14 * S, { chineY: 0.14 * S, sillWidth: 0.14 * S, bellyWidthRatio: 0.88 }) },
        { t: zToT(L.halfL - 0.96 * S), profile: makeFuselageCockpitSection(L.halfW * 0.98, L.gunwaleY + 0.04 * S, L.deckY, 0.0, L.halfW * 0.98 - 0.14 * S, { chineY: 0.15 * S, sillWidth: 0.14 * S, bellyWidthRatio: 0.86 }) },
        { t: zToT(L.halfL - 0.82 * S), profile: makeFuselageCockpitSection(L.halfW * 0.96, L.gunwaleY + 0.06 * S, L.gunwaleY + 0.06 * S, 0.02 * S, L.halfW * 0.80, { closed: true, crownY: L.gunwaleY + 0.08 * S, chineY: 0.18 * S, bellyWidthRatio: 0.82 }) },
        { t: zToT(L.halfL - 0.34 * S), profile: makeFuselageCockpitSection(L.halfW * 0.84, L.gunwaleY + 0.14 * S, L.gunwaleY + 0.14 * S, 0.16 * S, L.halfW * 0.68, { closed: true, crownY: L.gunwaleY + 0.16 * S, chineY: 0.30 * S, bellyWidthRatio: 0.76 }) },
        { t: 1.0, profile: makeFuselageCockpitSection(L.halfW * 0.64, L.gunwaleY + 0.24 * S, L.gunwaleY + 0.24 * S, 0.42 * S, L.halfW * 0.50, { closed: true, crownY: L.gunwaleY + 0.25 * S, chineY: 0.50 * S, bellyWidthRatio: 0.72 }) }
    ];
    const hullGeo = makeLoftSurface(hullPath, hullStations, { tubularSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false });
    const hullMesh = markNamedPart(makeMesh('airboat_hull_main', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Livery decals on port & starboard hull flanks
    mountSurfaceDecal('hull_livery_l', hullMesh, matHullDecal, [1.22 * S, 0.24 * S], { face: '+x', offsetUV: [0.05 * S, -0.02 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: chassisPivot });
    mountSurfaceDecal('hull_livery_r', hullMesh, matHullDecal, [1.22 * S, 0.24 * S], { face: '-x', offsetUV: [-0.05 * S, -0.02 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: chassisPivot });

    // Heavy polymer skid runners & non-slip diamond-plate floor
    for (const xOff of [-0.62 * S, 0, 0.62 * S]) {
        const skid = makeMesh(`hull_skid_${xOff === 0 ? 'c' : xOff > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.045 * S, L.hullL * 0.72, 0.012 * S, 2, 2.5), matTrim);
        skid.position.set(xOff, 0.015 * S, -0.22 * S);
        chassisPivot.add(skid);
    }
    const deckFloorL = L.hullL - 1.24 * S;
    const deckFloor = makeMesh('deck_diamond_plate', makeRoundedBox(L.hullW - 0.30 * S, 0.032 * S, deckFloorL, 0.008 * S, 1, 2.5), matDeck);
    deckFloor.position.set(0, L.deckY + 0.014 * S, -0.24 * S);
    chassisPivot.add(deckFloor);

    const bowHatch = makeMesh('bow_deck_hatch', makeRecessedPanel(0.68 * S, 0.045 * S, 0.44 * S, 0.035 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' }), matDeck);
    bowHatch.position.set(0, L.gunwaleY + 0.13 * S, L.halfL - 0.46 * S);
    bowHatch.rotation.x = -0.18;
    chassisPivot.add(bowHatch);

    // Perimeter heavy rubber rub-rail along port, bow, starboard
    const railPts = [
        [L.halfW * 0.95, L.gunwaleY - 0.03 * S, -L.halfL + 0.04 * S],
        [L.halfW + 0.01 * S, L.gunwaleY - 0.01 * S, -L.halfL * 0.2],
        [L.halfW * 0.98, L.gunwaleY + 0.03 * S, L.halfL - 0.88 * S],
        [L.halfW * 0.84, L.gunwaleY + 0.13 * S, L.halfL - 0.34 * S],
        [L.halfW * 0.62, L.gunwaleY + 0.22 * S, L.halfL + 0.01 * S],
        [-L.halfW * 0.62, L.gunwaleY + 0.22 * S, L.halfL + 0.01 * S],
        [-L.halfW * 0.84, L.gunwaleY + 0.13 * S, L.halfL - 0.34 * S],
        [-L.halfW * 0.98, L.gunwaleY + 0.03 * S, L.halfL - 0.88 * S],
        [-L.halfW - 0.01 * S, L.gunwaleY - 0.01 * S, -L.halfL * 0.2],
        [-L.halfW * 0.95, L.gunwaleY - 0.03 * S, -L.halfL + 0.04 * S]
    ];
    chassisPivot.add(makeMesh('gunwale_rub_rail', makeTaperedTube(railPts, 0.038 * S, 36, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matTrim));

    // Bow mooring cleats + starboard coiled rope (asymmetric detail) + port whip antenna
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cleat = makeMesh(`bow_cleat_${tag}`, makeRoundedBox(0.055 * S, 0.045 * S, 0.16 * S, 0.01 * S, 1, 2.5), matChrome);
        cleat.position.set(sgn * (L.halfW * 0.66), L.gunwaleY + 0.16 * S, L.halfL - 0.36 * S);
        chassisPivot.add(cleat);

        const navMat = sgn > 0 ? matNavRed : matNavGreen;
        const navLamp = makeMesh(`bow_nav_light_${tag}`, makeRoundedBox(0.055 * S, 0.048 * S, 0.08 * S, 0.012 * S, 1, 2.4), navMat, false);
        navLamp.position.set(sgn * (L.halfW * 0.56), L.gunwaleY + 0.24 * S, L.halfL - 0.12 * S);
        chassisPivot.add(navLamp);
    }
    const ropeGeo = new THREE.TorusGeometry(0.13 * S, 0.022 * S, 6, 14);
    ropeGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 2; i++) {
        const coil = makeMesh(`bow_mooring_rope_${i}`, ropeGeo, matRope);
        coil.position.set(-L.halfW * 0.42, L.gunwaleY + (0.14 + i * 0.034) * S, L.halfL - 0.48 * S);
        coil.rotation.x = -0.16;
        chassisPivot.add(coil);
    }
    ropeGeo.dispose();

    const antPts = [
        [L.halfW - 0.08 * S, L.gunwaleY - 0.01 * S, -L.halfL + 0.32 * S],
        [L.halfW - 0.06 * S, L.gunwaleY + 0.72 * S, -L.halfL + 0.24 * S],
        [L.halfW - 0.04 * S, L.gunwaleY + 1.48 * S, -L.halfL + 0.08 * S]
    ];
    chassisPivot.add(makeMesh('port_whip_antenna', makeTaperedTube(antPts, [0.016 * S, 0.009 * S, 0.005 * S], 12, 6), matChrome));

    // 2. Elevated Captain's Rigging Tower, Seat, Side Battery Box & Steering Stick
    const towerHalfW = 0.34 * S;
    const towerHalfD = 0.28 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `seat_tower_leg_${sx > 0 ? 'l' : 'r'}${sz > 0 ? 'f' : 'r'}`,
                [sx * (towerHalfW + 0.10 * S), L.deckY, L.seatZ + sz * (towerHalfD + 0.08 * S)],
                [sx * towerHalfW, L.seatDeckY, L.seatZ + sz * towerHalfD],
                0.024 * S, matCage, { embed: 0.025 * S, parent: chassisPivot }
            );
        }
    }
    const seatPlatform = makeMesh('captain_seat_platform', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.06 * S, 0.64 * S, 0.016 * S, 2, 2.5)), matCage);
    seatPlatform.position.set(0, L.seatDeckY, L.seatZ);
    chassisPivot.add(seatPlatform);

    const footRest = makeMesh('captain_footrest', makeRoundedBox(0.68 * S, 0.045 * S, 0.24 * S, 0.012 * S, 1, 2.4), matDeck);
    footRest.position.set(0, L.deckY + 0.36 * S, L.seatZ + 0.38 * S);
    chassisPivot.add(footRest);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`footrest_brace_${sx > 0 ? 'l' : 'r'}`, [sx * 0.28 * S, L.deckY + 0.36 * S, L.seatZ + 0.36 * S], [sx * towerHalfW, L.seatDeckY - 0.08 * S, L.seatZ + towerHalfD], 0.018 * S, matCage, { embed: 0.02 * S, parent: chassisPivot });
    }

    const batteryBox = makeMesh('underseat_battery_box', makeRecessedPanel(0.50 * S, 0.28 * S, 0.38 * S, 0.03 * S, 0.03 * S, 0.01 * S, { upAxis: '+z' }), matTrim);
    batteryBox.position.set(0, L.deckY + 0.15 * S, L.seatZ);
    chassisPivot.add(batteryBox);

    const seatCushion = makeMesh('captain_seat_cushion', makeRoundedBox(0.58 * S, 0.11 * S, 0.52 * S, 0.035 * S, 2, 2.4), matSeat);
    seatCushion.position.set(0, L.seatDeckY + 0.08 * S, L.seatZ + 0.02 * S);
    const seatBack = makeMesh('captain_seat_back', makeRoundedBox(0.56 * S, 0.52 * S, 0.11 * S, 0.035 * S, 2, 2.4), matSeat);
    seatBack.position.set(0, L.seatDeckY + 0.36 * S, L.seatZ - 0.21 * S);
    seatBack.rotation.x = -0.14;
    const seatHeadrest = makeMesh('captain_seat_headrest', makeRoundedBox(0.30 * S, 0.18 * S, 0.09 * S, 0.03 * S, 2, 2.4), matSeat);
    seatHeadrest.position.set(0, L.seatDeckY + 0.68 * S, L.seatZ - 0.26 * S);
    chassisPivot.add(seatCushion, seatBack, seatHeadrest);

    for (const sgn of [-1, 1]) {
        const armPts = [
            [sgn * 0.33 * S, L.seatDeckY + 0.02 * S, L.seatZ - 0.20 * S],
            [sgn * 0.35 * S, L.seatDeckY + 0.24 * S, L.seatZ - 0.18 * S],
            [sgn * 0.35 * S, L.seatDeckY + 0.24 * S, L.seatZ + 0.22 * S],
            [sgn * 0.33 * S, L.seatDeckY + 0.02 * S, L.seatZ + 0.24 * S]
        ];
        chassisPivot.add(makeMesh(`captain_armrail_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(armPts, 0.018 * S, 14, 6), matChrome));
    }

    // Left-hand Rudder Steering Stick (articulated pivot) + Instrument Gauge Pod
    const stickPivot = markNamedPart(mountPivotAtLocal('stick_pivot', chassisPivot, [0.42 * S, L.seatDeckY + 0.04 * S, L.seatZ + 0.14 * S], {
        role: 'steering_stick', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-22, 22] }
    }));
    const stickOffset = makeOffsetGroup(stickPivot, 'stick_offset', { rot: [0.12, 0, -0.06] });
    const stickShaft = makeMesh('steering_stick_shaft', makeTaperedTube([[0, 0, 0], [0, 0.44 * S, 0.05 * S]], 0.016 * S, 8, 6), matChrome);
    const stickGripGeo = makeLatheProfile([[0, 0], [0.024 * S, 0.01 * S], [0.026 * S, 0.12 * S], [0.022 * S, 0.14 * S], [0, 0.14 * S]], 10);
    const stickGrip = makeMesh('steering_stick_grip', stickGripGeo, matTrim);
    stickGrip.position.set(0, 0.40 * S, 0.045 * S);
    stickOffset.add(stickShaft, stickGrip);
    stickGripGeo.dispose();

    const gaugePod = makeMesh('instrument_gauge_pod', makeRoundedBox(0.24 * S, 0.18 * S, 0.14 * S, 0.025 * S, 2, 2.4), matTrim);
    gaugePod.position.set(-0.34 * S, L.seatDeckY + 0.28 * S, L.seatZ + 0.34 * S);
    gaugePod.rotation.x = -0.45;
    chassisPivot.add(gaugePod);
    makeStrutBetween('gauge_pod_stalk', [-0.34 * S, L.seatDeckY, L.seatZ + 0.24 * S], [-0.34 * S, L.seatDeckY + 0.24 * S, L.seatZ + 0.32 * S], 0.018 * S, matCage, { embed: 0.02 * S, parent: chassisPivot });
    mountSurfaceDecal('tachometer_face', gaugePod, matGaugeDecal, [0.13 * S, 0.13 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.004 * S, parent: gaugePod });

    // 3. V8 Airboat Engine, Exhaust Stacks, Reduction Drive & Twin Side Fuel Tanks
    const engBaseY = L.deckY + 0.34 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `engine_mount_leg_${sx > 0 ? 'l' : 'r'}${sz > 0 ? 'f' : 'r'}`,
                [sx * 0.42 * S, L.deckY, L.engineZ + sz * 0.36 * S],
                [sx * 0.28 * S, engBaseY, L.engineZ + sz * 0.26 * S],
                0.028 * S, matCage, { embed: 0.025 * S, parent: chassisPivot }
            );
        }
    }
    const engBlock = markNamedPart(makeMesh('v8_engine_block', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.38 * S, 0.62 * S, 0.03 * S, 2, 2.4)), matCage));
    engBlock.position.set(0, engBaseY + 0.18 * S, L.engineZ);
    chassisPivot.add(engBlock);

    const airCleanerGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.17 * S, 0.02 * S], [0.17 * S, 0.10 * S], [0.15 * S, 0.12 * S], [0, 0.12 * S]], 14);
    const airCleaner = makeMesh('v8_air_cleaner', airCleanerGeo, matChrome);
    airCleaner.position.set(0, engBaseY + 0.40 * S, L.engineZ + 0.04 * S);
    chassisPivot.add(airCleaner);
    airCleanerGeo.dispose();

    const mufflerGeo = makeLatheProfile([[0, 0], [0.068 * S, 0.015 * S], [0.072 * S, 0.38 * S], [0.042 * S, 0.42 * S], [0.042 * S, 0.56 * S], [0, 0.56 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const headBank = makeMesh(`v8_valve_cover_${tag}`, makeRoundedBox(0.18 * S, 0.14 * S, 0.54 * S, 0.022 * S, 2, 2.4), matHull);
        headBank.position.set(sgn * 0.24 * S, engBaseY + 0.32 * S, L.engineZ);
        headBank.rotation.z = -sgn * 0.52;
        chassisPivot.add(headBank);

        const hdrPts = [
            [sgn * 0.24 * S, engBaseY + 0.24 * S, L.engineZ + 0.12 * S],
            [sgn * 0.44 * S, engBaseY + 0.18 * S, L.engineZ - 0.06 * S],
            [sgn * 0.46 * S, engBaseY + 0.26 * S, L.engineZ - 0.24 * S]
        ];
        chassisPivot.add(makeMesh(`v8_exhaust_header_${tag}`, makeTaperedTube(hdrPts, 0.032 * S, 10, 8), matChrome));

        const muffler = makeMesh(`v8_muffler_${tag}`, mufflerGeo, matChrome);
        muffler.position.set(sgn * 0.46 * S, engBaseY + 0.20 * S, L.engineZ - 0.24 * S);
        muffler.rotation.x = -0.14;
        chassisPivot.add(muffler);
    }
    mufflerGeo.dispose();

    // Belt-drive reduction tower rising from engine rear to propeller hub
    const driveTower = makeMesh('prop_reduction_drive', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.fanY - engBaseY - 0.08 * S, 0.18 * S, 0.035 * S, 2, 2.4)), matCage);
    driveTower.position.set(0, (engBaseY + 0.16 * S + L.fanY) * 0.5, L.fanZ + 0.18 * S);
    chassisPivot.add(driveTower);
    const propShaftGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.22 * S], [0, 0.22 * S]], 10);
    propShaftGeo.rotateX(Math.PI * 0.5);
    const propShaft = makeMesh('prop_drive_shaft', propShaftGeo, matChrome);
    propShaft.position.set(0, L.fanY, L.fanZ - 0.02 * S);
    chassisPivot.add(propShaft);
    propShaftGeo.dispose();

    // Twin side cylindrical fuel tanks
    const tankGeo = makeLatheProfile([[0, 0], [L.rFuelTank * 0.85, 0.02 * S], [L.rFuelTank, 0.07 * S], [L.rFuelTank, 0.78 * S], [L.rFuelTank * 0.85, 0.84 * S], [0, 0.85 * S]], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tank = makeMesh(`side_fuel_tank_${tag}`, tankGeo, matDeck);
        tank.position.set(sgn * (L.halfW - 0.30 * S), L.deckY + L.rFuelTank + 0.02 * S, L.engineZ - 0.42 * S);
        const cap = makeMesh(`fuel_cap_${tag}`, makeRoundedBox(0.06 * S, 0.04 * S, 0.06 * S, 0.012 * S, 1, 2.4), matBrass);
        cap.position.set(sgn * (L.halfW - 0.30 * S), L.deckY + L.rFuelTank * 2 + 0.03 * S, L.engineZ + 0.16 * S);
        chassisPivot.add(tank, cap);
    }
    tankGeo.dispose();

    // 4. Cylindrical Steel Fan Shroud Cage & Stern Mast Beacon
    const cageRingGeo = new THREE.TorusGeometry(L.rCage, L.rCageTube, 7, 24);
    for (const [rTag, zOff] of [['fwd', 0.22 * S], ['mid', 0.0], ['aft', -0.22 * S]]) {
        const ring = makeMesh(`fan_cage_ring_${rTag}`, cageRingGeo, matCage);
        ring.position.set(0, L.fanY, L.fanZ + zOff);
        chassisPivot.add(ring);
    }
    cageRingGeo.dispose();

    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const cx = Math.cos(ang) * L.rCage;
        const cy = L.fanY + Math.sin(ang) * L.rCage;
        makeStrutBetween(`fan_cage_bar_${i}`, [cx, cy, L.fanZ + 0.22 * S], [cx, cy, L.fanZ - 0.22 * S], 0.014 * S, matCage, { embed: 0.012 * S, parent: chassisPivot });
    }
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`cage_transom_strut_${tag}`, [sgn * 0.56 * S, L.gunwaleY - 0.04 * S, -L.halfL + 0.18 * S], [sgn * 0.62 * S, L.fanY - 0.48 * S, L.fanZ - 0.18 * S], 0.022 * S, matCage, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`cage_fwd_brace_${tag}`, [sgn * 0.66 * S, L.gunwaleY - 0.02 * S, L.engineZ + 0.20 * S], [sgn * 0.72 * S, L.fanY - 0.28 * S, L.fanZ + 0.20 * S], 0.020 * S, matCage, { embed: 0.025 * S, parent: chassisPivot });
    }

    const beaconMast = makeMesh('stern_beacon_mast', makeRoundedBox(0.04 * S, 0.14 * S, 0.04 * S, 0.008 * S, 1, 2.4), matChrome);
    beaconMast.position.set(0, L.fanY + L.rCage + 0.07 * S, L.fanZ);
    const beaconLens = makeMesh('stern_beacon_lens', makeRoundedBox(0.065 * S, 0.075 * S, 0.065 * S, 0.02 * S, 1, 2.4), matSearchLight, false);
    beaconLens.position.set(0, L.fanY + L.rCage + 0.16 * S, L.fanZ);
    chassisPivot.add(beaconMast, beaconLens);

    // 5. Spinning 3-Blade Airfoil Propeller (`rotor_pivot` centered at [0, fanY, fanZ])
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [0, L.fanY, L.fanZ], {
        role: 'fan_rotor', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'z' }
    }));
    const spinnerGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.105 * S, 0.05 * S], [0.06 * S, 0.14 * S], [0, 0.18 * S]], 12);
    spinnerGeo.rotateX(-Math.PI * 0.5);
    const spinner = makeMesh('prop_spinner_cone', spinnerGeo, matChrome);
    spinner.position.set(0, 0, 0.04 * S);
    rotorPivot.add(spinner);
    spinnerGeo.dispose();

    const bladeGeo = makeLoftSurface([[0, 0.08 * S, 0], [0, L.rFan * 0.82, 0]], [
        { t: 0.0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.14 * S, twistDeg: 28 },
        { t: 0.55, profile: 'airfoil', thickness: 0.026 * S, chord: 0.18 * S, twistDeg: 18 },
        { t: 1.0, profile: 'airfoil', thickness: 0.018 * S, chord: 0.15 * S, twistDeg: 12 }
    ], { tubularSeg: 8, normalHint: [0, 0, 1], binormalHint: [1, 0, 0] });
    const tipGeo = makeLoftSurface([[0, L.rFan * 0.80, 0], [0, L.rFan, 0]], [
        { t: 0.0, profile: 'airfoil', thickness: 0.019 * S, chord: 0.15 * S, twistDeg: 12 },
        { t: 1.0, profile: 'airfoil', thickness: 0.010 * S, chord: 0.09 * S, twistDeg: 8 }
    ], { tubularSeg: 4, normalHint: [0, 0, 1], binormalHint: [1, 0, 0] });

    for (let b = 0; b < 3; b++) {
        const bAng = (b / 3) * Math.PI * 2;
        const bGrp = new THREE.Group();
        bGrp.name = `prop_blade_grp_${b}`;
        bGrp.rotation.z = bAng;
        bGrp.add(makeMesh(`prop_blade_${b}`, bladeGeo, matBlade), makeMesh(`prop_blade_tip_${b}`, tipGeo, matTip));
        rotorPivot.add(bGrp);
    }
    bladeGeo.dispose();
    tipGeo.dispose();

    // 6. Twin Airfoil Rudders (`rudder_l_pivot` & `rudder_r_pivot`) + Hinge Crossbars
    const barYTop = L.fanY + L.rudderH * 0.5;
    const barYBot = L.fanY - L.rudderH * 0.5;
    for (const [bTag, by] of [['top', barYTop], ['bot', barYBot]]) {
        makeStrutBetween(`rudder_hinge_bar_${bTag}`, [-L.rudderX - 0.14 * S, by, L.rudderZ], [L.rudderX + 0.14 * S, by, L.rudderZ], 0.018 * S, matCage, { embed: 0.015 * S, parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`rudder_bracket_${bTag}_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.52 * S, by, L.fanZ - 0.20 * S], [sgn * L.rudderX, by, L.rudderZ], 0.016 * S, matCage, { embed: 0.018 * S, parent: chassisPivot });
        }
    }
    const rudderGeo = makeLoftSurface([[0, -L.rudderH * 0.48, 0], [0, L.rudderH * 0.48, 0]], [
        { t: 0.0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.34 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.048 * S, chord: 0.30 * S }
    ], { tubularSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 0, -1] });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rPivot = markNamedPart(mountPivotAtLocal(`rudder_${side}_pivot`, chassisPivot, [sgn * L.rudderX, L.fanY, L.rudderZ], {
            role: 'rudder_yaw', axes: ['y'], limitsDeg: { y: [-35, 35] }
        }));
        const blade = makeMesh(`rudder_blade_${side}`, rudderGeo, matHull);
        blade.position.set(0, 0, -0.06 * S);
        rPivot.add(blade);
    }
    rudderGeo.dispose();

    // 7. Forward Passenger Bench & Cooler (`hasPassengerBench` structure knob)
    if (L.hasPassengerBench) {
        const benchBox = makeMesh('passenger_bench_base', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.34 * S, 0.46 * S, 0.025 * S, 2, 2.4)), matDeck);
        benchBox.position.set(0, L.deckY + 0.18 * S, L.benchZ);
        const benchPad = makeMesh('passenger_bench_cushion', makeRoundedBox(1.12 * S, 0.10 * S, 0.44 * S, 0.032 * S, 2, 2.4), matSeat);
        benchPad.position.set(0, L.deckY + 0.39 * S, L.benchZ);
        const benchBack = makeMesh('passenger_bench_back', makeRoundedBox(1.12 * S, 0.34 * S, 0.09 * S, 0.03 * S, 2, 2.4), matSeat);
        benchBack.position.set(0, L.deckY + 0.56 * S, L.benchZ - 0.19 * S);
        benchBack.rotation.x = -0.14;
        chassisPivot.add(benchBox, benchPad, benchBack);

        const grabPts = [
            [0.60 * S, L.deckY + 0.12 * S, L.benchZ + 0.24 * S],
            [0.60 * S, L.deckY + 0.68 * S, L.benchZ + 0.24 * S],
            [-0.60 * S, L.deckY + 0.68 * S, L.benchZ + 0.24 * S],
            [-0.60 * S, L.deckY + 0.12 * S, L.benchZ + 0.24 * S]
        ];
        chassisPivot.add(makeMesh('passenger_grab_rail', makeTaperedTube(grabPts, 0.018 * S, 16, 6), matChrome));

        // Asymmetric port-side waterproof cooler box
        const cooler = makeMesh('port_deck_cooler', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.30 * S, 0.52 * S, 0.024 * S, 2, 2.4)), matCooler);
        cooler.position.set(L.halfW - 0.34 * S, L.deckY + 0.17 * S, L.seatZ + 0.46 * S);
        const coolerLid = makeMesh('port_deck_cooler_lid', makeRoundedBox(0.34 * S, 0.055 * S, 0.54 * S, 0.016 * S, 2, 2.5), matChrome);
        coolerLid.position.set(L.halfW - 0.34 * S, L.deckY + 0.33 * S, L.seatZ + 0.46 * S);
        chassisPivot.add(cooler, coolerLid);
    }

    // 8. Bow Searchlight Bar & Asymmetric Gator Spotlight (`hasSearchlightBar` structure knob)
    if (L.hasSearchlightBar) {
        const barZ = L.halfL - 0.66 * S;
        const barTopY = L.gunwaleY + 0.52 * S;
        const barPts = [
            [L.halfW * 0.72, L.gunwaleY + 0.06 * S, barZ],
            [L.halfW * 0.66, barTopY, barZ + 0.08 * S],
            [-L.halfW * 0.66, barTopY, barZ + 0.08 * S],
            [-L.halfW * 0.72, L.gunwaleY + 0.06 * S, barZ]
        ];
        chassisPivot.add(makeMesh('bow_lightbar_arch', makeTaperedTube(barPts, 0.022 * S, 18, 8), matCage));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const floodBody = makeMesh(`bow_flood_housing_${tag}`, makeRecessedPanel(0.24 * S, 0.12 * S, 0.11 * S, 0.018 * S, 0.028 * S, 0.008 * S), matTrim);
            floodBody.position.set(sgn * 0.34 * S, barTopY + 0.07 * S, barZ + 0.08 * S);
            const floodLens = makeMesh(`bow_flood_lens_${tag}`, makeRoundedBox(0.19 * S, 0.075 * S, 0.02 * S, 0.008 * S, 1, 2.5), matSearchLight, false);
            floodLens.position.set(sgn * 0.34 * S, barTopY + 0.07 * S, barZ + 0.132 * S);
            chassisPivot.add(floodBody, floodLens);
        }

        // Asymmetric starboard rotatable halogen gator-spotting searchlight
        const spotPivot = markNamedPart(mountPivotAtLocal('searchlight_pivot', chassisPivot, [-0.62 * S, barTopY + 0.02 * S, barZ + 0.08 * S], {
            role: 'spotlight_yaw', axes: ['y'], limitsDeg: { y: [-60, 60] }
        }));
        const spotOffset = makeOffsetGroup(spotPivot, 'searchlight_offset', { rot: [0.06, -0.22, 0] });
        const spotHousingGeo = makeLatheProfile([[0, 0], [0.05 * S, 0.01 * S], [0.105 * S, 0.08 * S], [0.11 * S, 0.16 * S], [0.095 * S, 0.16 * S], [0, 0.14 * S]], 14);
        spotHousingGeo.rotateX(Math.PI * 0.5);
        const spotHousing = makeMesh('gator_searchlight_housing', spotHousingGeo, matTrim);
        spotHousing.position.set(0, 0.10 * S, -0.06 * S);
        const spotLens = makeMesh('gator_searchlight_lens', new THREE.CylinderGeometry(0.092 * S, 0.092 * S, 0.018 * S, 12), matSearchLight, false);
        spotLens.rotation.x = Math.PI * 0.5;
        spotLens.position.set(0, 0.10 * S, 0.10 * S);
        const spotGlass = makeMesh('gator_searchlight_glass', new THREE.CylinderGeometry(0.098 * S, 0.098 * S, 0.012 * S, 12), matGlass, false);
        spotGlass.rotation.x = Math.PI * 0.5;
        spotGlass.position.set(0, 0.10 * S, 0.112 * S);
        spotOffset.add(spotHousing, spotLens, spotGlass);
        spotHousingGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.seatDeckY + 0.14 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    if (L.hasPassengerBench) {
        addSocket('passenger_seat_1', chassisPivot, [0.28 * S, L.deckY + 0.44 * S, L.benchZ], [0, 0, 0], { accepts: ['character_rider'] });
        addSocket('passenger_seat_2', chassisPivot, [-0.28 * S, L.deckY + 0.44 * S, L.benchZ], [0, 0, 0], { accepts: ['character_rider'] });
    }
    addSocket('thruster_fx', chassisPivot, [0, L.fanY, L.rudderZ - 0.18 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(hullMesh, { name: 'col_airboat_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider([engBlock, driveTower], { name: 'col_airboat_engine_fan', type: 'box', parentNode: chassisPivot, pad: 0.25 * S, layer: 'vehicle' });
    addAutoCollider([seatPlatform, seatBack], { name: 'col_airboat_seat_tower', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            hullLength: Number(L.hullL.toFixed(4)),
            hullWidth: Number(L.hullW.toFixed(4)),
            fanRadius: Number(L.rFan.toFixed(4))
        }
    });
}