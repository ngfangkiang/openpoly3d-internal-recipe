// Asset: speed_boat | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Deep-V Offshore Speed Boat
// Features: Lofted Deep-V open-cockpit hull, twin articulated outboards + spinning props, hinged bow locker + gas strut, optional wake tower.

export const meta = {
    id: 'speed_boat',
    name: 'Offshore Speed Boat',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'watercraft', 'openable_hatch'],
    sceneTags: ['vehicle', 'boat', 'speed_boat', 'watercraft', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'marina_white', options: ['marina_white', 'racing_crimson', 'coast_guard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.2, min: 4.6, max: 5.8, step: 0.3 },
        hasWakeTower: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Marina White', values: { colorway: 'marina_white', accentColor: '', hullLength: 5.2, hasWakeTower: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sprint Runabout', values: { colorway: 'racing_crimson', accentColor: '', hullLength: 4.6, hasWakeTower: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Offshore Open', values: { colorway: 'marina_white', accentColor: '', hullLength: 5.8, hasWakeTower: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Coast Patrol', values: { colorway: 'coast_guard', accentColor: '#00E5FF', hullLength: 5.2, hasWakeTower: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Racer Open', values: { colorway: 'racing_crimson', accentColor: '#FF9E2C', hullLength: 5.5, hasWakeTower: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_floating_dock', 'personal_jet_ski', 'coastal_lighthouse', 'maritime_buoy_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, attachCenteredSpinMesh,
        makeFuselageCockpitSection, makeLoftSurface, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['marina_white', 'racing_crimson', 'coast_guard'], 'marina_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.6, 5.8, 5.2);
    const hasWakeTower = options.hasWakeTower !== undefined ? Boolean(options.hasWakeTower) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasWakeTower, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        marina_white: { hull: '#F2F6FA', stripe: '#2F6FD6', cowling: '#252B36', seat: '#E8DFD1', trim: '#2A303A', light: '#00E5FF', code: 'OP-250' },
        racing_crimson: { hull: '#C93B4B', stripe: '#F6F4EF', cowling: '#1F232A', seat: '#2D323C', trim: '#22262E', light: '#FF9E2C', code: 'GT-88' },
        coast_guard: { hull: '#EEF5FB', stripe: '#E85D22', cowling: '#222832', seat: '#39414E', trim: '#262C36', light: '#00E5FF', code: 'CG-07' }
    };
    const pal = PALETTES[colorway] || PALETTES.marina_white;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        beamHalf: 1.04 * S,
        keelY: 0.02 * S,
        chineY: 0.36 * S,
        deckY: 0.86 * S,
        floorY: 0.34 * S,
        cockpitHalfW: 0.78 * S,
        cockpitRearZ: -hullLength * 0.24 * S,
        cockpitFrontZ: hullLength * 0.16 * S,
        foreDeckY: 0.99 * S,
        hatchRearZ: hullLength * 0.24 * S,
        hatchLen: 0.62 * S,
        hatchHalfW: 0.30 * S,
        transomZ: -hullLength * 0.5 * S,
        engineOffsetX: 0.34 * S,
        rProp: 0.17 * S,
        rTube: 0.036 * S,
        rSpeaker: 0.105 * S,
        rBuoy: 0.22 * S,
        hasWakeTower
    });

    const matHull = makeMat('mat_boat_hull', 'primary_surface', { color: pal.hull, roughness: 0.18, metalness: 0.10, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08 });
    const matCowling = makeMat('mat_boat_cowling', 'secondary_trim', { color: pal.cowling, roughness: 0.24, metalness: 0.18, hdrClearcoat: 0.70 });
    const matTrim = makeMat('mat_boat_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber' });
    const matSeat = makeMat('mat_boat_seat', 'cloth_accent', { color: pal.seat, roughness: 0.68, metalness: 0.02, microKind: 'leather' });
    const matSeatAccent = makeMat('mat_boat_seat_accent', 'cloth_accent', { color: pal.stripe, roughness: 0.66, metalness: 0.02, microKind: 'leather' });
    const matTeak = makeMat('mat_boat_teak', 'wood_natural', { color: '#9C6B3F', roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matChrome = makeMat('mat_boat_chrome', 'metal_hardware', { color: '#D4DEE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matProp = makeMat('mat_boat_prop', 'metal_hardware', { color: '#C6D2DE', roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matRope = makeMat('mat_boat_rope', 'cloth_accent', { color: '#DFD2B8', roughness: 0.88, metalness: 0.0, microKind: 'woven_basket' });
    const matBuoy = makeMat('mat_boat_buoy', 'primary_surface', { color: '#E6453A', roughness: 0.48, metalness: 0.04 });
    const matGlass = makeMat('mat_boat_glass', 'glass_clear', { color: '#4EA0C8', roughness: 0.08, metalness: 0.18, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matAccentLight = makeMat('mat_boat_accent_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.04,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.22, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matPortLight = makeMat('mat_boat_port_light', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.12, metalness: 0.04,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.35, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matStbdLight = makeMat('mat_boat_stbd_light', 'emissive_core', {
        color: '#1CE86B', roughness: 0.12, metalness: 0.04,
        emissive: '#1CE86B', emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: '#1CE86B', dayEmissiveIntensity: 0.35, nightEmissive: '#1CE86B', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matMastLight = makeMat('mat_boat_mast_light', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.04,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.7 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.7, nightUseAccent: false
    });

    const matLivery = makeCanvasDecal('mat_boat_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.04, h * 0.62);
        ctx.lineTo(w * 0.96, h * 0.32);
        ctx.lineTo(w * 0.92, h * 0.56);
        ctx.lineTo(w * 0.02, h * 0.78);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.cowling;
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.80);
        ctx.lineTo(w * 0.86, h * 0.58);
        ctx.lineTo(w * 0.84, h * 0.68);
        ctx.lineTo(w * 0.06, h * 0.88);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.88, h * 0.26, w * 0.42);
    }, { width: 512, height: 192, roughness: 0.28, metalness: 0.06 });

    const matDashScreen = makeCanvasDecal('mat_boat_dash_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0D1824';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3C5A';
        ctx.lineWidth = 4;
        for (let i = 1; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo((w / 6) * i, 12);
            ctx.lineTo((w / 6) * i, h - 12);
            ctx.stroke();
        }
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.26, h * 0.54, h * 0.30, Math.PI * 0.78, Math.PI * 2.15);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.74, h * 0.54, h * 0.30, Math.PI * 0.78, Math.PI * 1.95);
        ctx.stroke();
        ctx.fillStyle = '#E8F7FF';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('48 KT', w * 0.26, h * 0.56, w * 0.24);
        ctx.fillText('5400', w * 0.74, h * 0.56, w * 0.24);
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('GPS · N 34°', w * 0.50, h * 0.24, w * 0.40);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.04,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.1 : 0.42,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.42, nightEmissive: lightHex, nightEmissiveIntensity: 1.1, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.marina_white;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_boat_hull) matByName.mat_boat_hull.color.set(p.hull);
        if (matByName.mat_boat_cowling) matByName.mat_boat_cowling.color.set(p.cowling);
        if (matByName.mat_boat_seat) matByName.mat_boat_seat.color.set(p.seat);
        if (matByName.mat_boat_seat_accent) matByName.mat_boat_seat_accent.color.set(p.stripe);
        if (matByName.mat_boat_accent_light) {
            matByName.mat_boat_accent_light.color.set(lx);
            setDayEmissive(matByName.mat_boat_accent_light, lx, 0.22);
            setNightEmissive(matByName.mat_boat_accent_light, lx, 1.55);
        }
        if (matByName.mat_boat_dash_ui) {
            setDayEmissive(matByName.mat_boat_dash_ui, lx, 0.42);
            setNightEmissive(matByName.mat_boat_dash_ui, lx, 1.1);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-18, 18] }
    }));

    // ---- Primary: Sculpted Deep-V Lofted Hull with Open Cockpit Bay ----
    const sRear = makeFuselageCockpitSection(L.beamHalf * 0.86, L.deckY, L.deckY, L.keelY + 0.06 * S, L.cockpitHalfW * 0.86, {
        chineY: L.chineY + 0.04 * S, bellyWidthRatio: 0.14, closed: true, crownY: L.deckY + 0.04 * S
    });
    const sAftBulkhead = makeFuselageCockpitSection(L.beamHalf * 0.96, L.deckY + 0.02 * S, L.deckY + 0.02 * S, L.keelY, L.cockpitHalfW, {
        chineY: L.chineY, bellyWidthRatio: 0.10, closed: true, crownY: L.deckY + 0.06 * S
    });
    const sCockpitRear = makeFuselageCockpitSection(L.beamHalf * 0.98, L.deckY + 0.02 * S, L.floorY, L.keelY, L.cockpitHalfW, {
        chineY: L.chineY, sillWidth: 0.18 * S, bellyWidthRatio: 0.10, closed: false
    });
    const sMid = makeFuselageCockpitSection(L.beamHalf, L.deckY + 0.04 * S, L.floorY, L.keelY, L.cockpitHalfW, {
        chineY: L.chineY, sillWidth: 0.18 * S, bellyWidthRatio: 0.08, closed: false
    });
    const sCockpitFront = makeFuselageCockpitSection(L.beamHalf * 0.85, L.deckY + 0.08 * S, L.floorY, L.keelY + 0.05 * S, L.cockpitHalfW * 0.86, {
        chineY: L.chineY + 0.05 * S, sillWidth: 0.17 * S, bellyWidthRatio: 0.06, closed: false
    });
    const sForeBulkhead = makeFuselageCockpitSection(L.beamHalf * 0.81, L.deckY + 0.09 * S, L.deckY + 0.09 * S, L.keelY + 0.07 * S, L.cockpitHalfW * 0.82, {
        chineY: L.chineY + 0.07 * S, bellyWidthRatio: 0.05, closed: true, crownY: L.foreDeckY
    });
    const sForeMid = makeFuselageCockpitSection(L.beamHalf * 0.52, L.deckY + 0.13 * S, L.deckY + 0.13 * S, L.keelY + 0.18 * S, L.cockpitHalfW * 0.45, {
        chineY: L.chineY + 0.16 * S, bellyWidthRatio: 0.04, closed: true, crownY: L.foreDeckY + 0.04 * S
    });
    const sBow = makeFuselageCockpitSection(0.055 * S, L.deckY + 0.19 * S, L.deckY + 0.19 * S, L.keelY + 0.50 * S, 0.03 * S, {
        chineY: L.chineY + 0.36 * S, bellyWidthRatio: 0.02, closed: true, crownY: L.foreDeckY + 0.08 * S
    });

    const hullPts = [
        [0, 0, L.transomZ],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, 0],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, L.halfL * 0.68],
        [0, 0, L.halfL]
    ];
    const hullStations = [
        { t: 0.00, profile: sRear },
        { t: 0.24, profile: sAftBulkhead },
        { t: 0.26, profile: sCockpitRear },
        { t: 0.50, profile: sMid },
        { t: 0.66, profile: sCockpitFront },
        { t: 0.68, profile: sForeBulkhead },
        { t: 0.84, profile: sForeMid },
        { t: 1.00, profile: sBow }
    ];
    const hullGeo = makeLoftSurface(hullPts, hullStations, {
        tubularSeg: 30, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const hullMesh = markNamedPart(makeMesh('boat_deepv_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // ---- Secondary: Teak Cockpit Deck, Swim Platform & Boarding Ladder ----
    const cockpitLen = L.cockpitFrontZ - L.cockpitRearZ;
    const cockpitMidZ = (L.cockpitFrontZ + L.cockpitRearZ) * 0.5;
    const teakFloor = makeMesh('cockpit_teak_floor', makeRoundedBox(L.cockpitHalfW * 1.92, 0.04 * S, cockpitLen * 0.96, 0.012 * S, 2, 2.5), matTeak);
    teakFloor.position.set(0, L.floorY + 0.015 * S, cockpitMidZ);
    chassisPivot.add(teakFloor);

    const swimPlatform = makeMesh('stern_swim_platform', bakeConvexEdgeHighlight(makeRoundedBox(L.beamHalf * 1.66, 0.11 * S, 0.44 * S, 0.024 * S, 2, 2.4)), matHull);
    swimPlatform.position.set(0, L.chineY + 0.09 * S, L.transomZ - 0.18 * S);
    const swimPad = makeMesh('swim_platform_pad', makeRoundedBox(L.beamHalf * 1.50, 0.022 * S, 0.34 * S, 0.008 * S, 1, 2.6), matTeak);
    swimPad.position.set(0, L.chineY + 0.152 * S, L.transomZ - 0.19 * S);
    chassisPivot.add(swimPlatform, swimPad);

    // Port-side (+X) chrome boarding ladder (hero asymmetry)
    for (const dx of [-0.14 * S, 0.14 * S]) {
        const railGeo = makeTaperedTube([
            [0.64 * S + dx, L.chineY + 0.16 * S, L.transomZ - 0.24 * S],
            [0.64 * S + dx, L.chineY + 0.26 * S, L.transomZ - 0.42 * S],
            [0.64 * S + dx, L.keelY + 0.04 * S, L.transomZ - 0.44 * S]
        ], 0.016 * S, 10, 8);
        chassisPivot.add(makeMesh(`boarding_ladder_rail_${dx > 0 ? 'o' : 'i'}`, railGeo, matChrome));
        railGeo.dispose();
    }
    for (const [idx, stepY] of [L.keelY + 0.14 * S, L.chineY - 0.02 * S].entries()) {
        const rung = makeMesh(`boarding_ladder_rung_${idx}`, makeRoundedBox(0.30 * S, 0.022 * S, 0.055 * S, 0.006 * S, 1, 2.6), matTrim);
        rung.position.set(0.64 * S, stepY, L.transomZ - 0.43 * S);
        chassisPivot.add(rung);
    }

    // ---- Gunwale Rub Rails, Bow Rails, Cleats & Navigation Lights ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rubPts = [
            [sgn * L.beamHalf * 0.87, L.deckY - 0.01 * S, L.transomZ + 0.02 * S],
            [sgn * L.beamHalf * 0.99, L.deckY + 0.01 * S, L.cockpitRearZ],
            [sgn * L.beamHalf * 1.01, L.deckY + 0.03 * S, 0],
            [sgn * L.beamHalf * 0.84, L.deckY + 0.08 * S, L.cockpitFrontZ + 0.06 * S],
            [sgn * L.beamHalf * 0.53, L.deckY + 0.12 * S, L.halfL * 0.68],
            [sgn * 0.04 * S, L.deckY + 0.18 * S, L.halfL + 0.01 * S]
        ];
        const rubGeo = makeTaperedTube(rubPts, 0.036 * S, 20, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        chassisPivot.add(makeMesh(`rub_rail_${tag}`, rubGeo, matTrim));
        rubGeo.dispose();

        // Bow safety grab rail
        const bowRailPts = [
            [sgn * L.beamHalf * 0.72, L.foreDeckY - 0.02 * S, L.cockpitFrontZ + 0.18 * S],
            [sgn * L.beamHalf * 0.70, L.foreDeckY + 0.12 * S, L.cockpitFrontZ + 0.24 * S],
            [sgn * L.beamHalf * 0.44, L.foreDeckY + 0.15 * S, L.halfL * 0.68],
            [sgn * 0.12 * S, L.foreDeckY + 0.18 * S, L.halfL * 0.91],
            [sgn * 0.12 * S, L.foreDeckY + 0.04 * S, L.halfL * 0.92]
        ];
        const bowRailGeo = makeTaperedTube(bowRailPts, 0.016 * S, 14, 8);
        chassisPivot.add(makeMesh(`bow_grab_rail_${tag}`, bowRailGeo, matChrome));
        bowRailGeo.dispose();

        // 2 mooring cleats per side (aft & fore)
        for (const [cIdx, cz, cx, cy] of [[0, L.transomZ + 0.34 * S, sgn * L.beamHalf * 0.84, L.deckY + 0.04 * S], [1, L.halfL * 0.58, sgn * L.beamHalf * 0.56, L.foreDeckY + 0.03 * S]]) {
            const cleat = makeMesh(`mooring_cleat_${tag}_${cIdx}`, makeRoundedBox(0.045 * S, 0.042 * S, 0.16 * S, 0.01 * S, 1, 2.5), matChrome);
            cleat.position.set(cx, cy, cz);
            chassisPivot.add(cleat);
        }

        // Bow navigation light (Port +X = Red, Starboard -X = Green)
        const navBezel = makeMesh(`nav_light_bezel_${tag}`, makeRoundedBox(0.06 * S, 0.048 * S, 0.14 * S, 0.012 * S, 1, 2.5), matChrome);
        navBezel.position.set(sgn * L.beamHalf * 0.48, L.deckY + 0.10 * S, L.halfL * 0.70);
        navBezel.rotation.y = sgn * 0.34;
        const navLens = makeMesh(`nav_light_lens_${tag}`, makeRoundedBox(0.042 * S, 0.030 * S, 0.085 * S, 0.008 * S, 1, 2.6), sgn > 0 ? matPortLight : matStbdLight, false);
        navLens.position.set(sgn * (L.beamHalf * 0.48 + 0.018 * S), L.deckY + 0.10 * S, L.halfL * 0.70 + 0.01 * S);
        navLens.rotation.y = sgn * 0.34;
        chassisPivot.add(navBezel, navLens);

        // Cockpit interior courtesy LED strip (localized night accent)
        const ledStrip = makeMesh(`cockpit_courtesy_led_${tag}`, makeRoundedBox(0.022 * S, 0.022 * S, cockpitLen * 0.62, 0.006 * S, 1, 2.6), matAccentLight, false);
        ledStrip.position.set(sgn * (L.cockpitHalfW - 0.015 * S), L.floorY + 0.12 * S, cockpitMidZ);
        chassisPivot.add(ledStrip);
    }

    const bowChock = makeMesh('bow_anchor_chock', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.075 * S, 0.24 * S, 0.016 * S, 2, 2.4)), matChrome);
    bowChock.position.set(0, L.foreDeckY + 0.06 * S, L.halfL - 0.10 * S);
    chassisPivot.add(bowChock);

    // ---- Wraparound Swept Marine Windshield ----
    const wsRearZ = L.cockpitFrontZ - 0.72 * S;
    const wsFrontZ = L.cockpitFrontZ + 0.16 * S;
    const wsTopY = L.deckY + 0.56 * S;
    const wsBaseY = L.deckY + 0.06 * S;

    const wsFramePts = [
        [L.beamHalf * 0.84, wsBaseY, wsRearZ],
        [L.beamHalf * 0.72, wsTopY - 0.06 * S, wsRearZ + 0.18 * S],
        [L.beamHalf * 0.62, wsTopY, L.cockpitFrontZ - 0.12 * S],
        [0, wsTopY + 0.03 * S, L.cockpitFrontZ - 0.02 * S],
        [-L.beamHalf * 0.62, wsTopY, L.cockpitFrontZ - 0.12 * S],
        [-L.beamHalf * 0.72, wsTopY - 0.06 * S, wsRearZ + 0.18 * S],
        [-L.beamHalf * 0.84, wsBaseY, wsRearZ]
    ];
    const wsTopFrameGeo = makeTaperedTube(wsFramePts, 0.024 * S, 22, 8);
    chassisPivot.add(makeMesh('windshield_top_frame', wsTopFrameGeo, matChrome));
    wsTopFrameGeo.dispose();

    // Swept front & side glass panes (clean curved loft ribbon)
    const wsGlassPts = [
        [L.beamHalf * 0.83, wsBaseY + 0.20 * S, wsRearZ + 0.06 * S],
        [L.beamHalf * 0.73, wsBaseY + 0.25 * S, L.cockpitFrontZ - 0.04 * S],
        [0, wsBaseY + 0.28 * S, wsFrontZ - 0.06 * S],
        [-L.beamHalf * 0.73, wsBaseY + 0.25 * S, L.cockpitFrontZ - 0.04 * S],
        [-L.beamHalf * 0.83, wsBaseY + 0.20 * S, wsRearZ + 0.06 * S]
    ];
    const wsGlassStations = [
        { t: 0.0, profile: 'rect', scaleX: 0.024 * S, scaleY: 0.44 * S, twistDeg: -16 },
        { t: 0.25, profile: 'rect', scaleX: 0.024 * S, scaleY: 0.52 * S, twistDeg: -26 },
        { t: 0.5, profile: 'rect', scaleX: 0.024 * S, scaleY: 0.54 * S, twistDeg: -30 },
        { t: 0.75, profile: 'rect', scaleX: 0.024 * S, scaleY: 0.52 * S, twistDeg: -26 },
        { t: 1.0, profile: 'rect', scaleX: 0.024 * S, scaleY: 0.44 * S, twistDeg: -16 }
    ];
    const wsGlassGeo = makeLoftSurface(wsGlassPts, wsGlassStations, { tubularSeg: 20, normalHint: [0, 1, 0] });
    const wsGlassMesh = makeMesh('windshield_glass', wsGlassGeo, matGlass, false);
    wsGlassMesh.userData.aoOccluder = false;
    chassisPivot.add(wsGlassMesh);
    wsGlassGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `windshield_pillar_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * L.beamHalf * 0.78, wsBaseY, L.cockpitFrontZ + 0.04 * S],
            [sgn * L.beamHalf * 0.62, wsTopY, L.cockpitFrontZ - 0.12 * S],
            0.022 * S, matTrim, { parent: chassisPivot }
        );
    }

    // ---- Starboard (-X) Helm Console, GPS Display, Steering Wheel & Throttle ----
    const helmX = -0.38 * S;
    const helmZ = L.cockpitFrontZ - 0.26 * S;
    const helmConsole = makeMesh('helm_console_body', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.58 * S, 0.52 * S, 0.045 * S, 2, 2.4)), matHull);
    helmConsole.position.set(helmX, L.floorY + 0.30 * S, helmZ);
    const helmVisor = makeMesh('helm_dash_hood', makeRoundedBox(0.62 * S, 0.22 * S, 0.42 * S, 0.032 * S, 2, 2.5), matTrim);
    helmVisor.position.set(helmX, L.floorY + 0.60 * S, helmZ + 0.02 * S);
    const dashScreenBack = makeMesh('helm_gps_housing', makeRoundedBox(0.38 * S, 0.18 * S, 0.04 * S, 0.01 * S, 1, 2.6), matTrim);
    dashScreenBack.position.set(helmX, L.floorY + 0.58 * S, helmZ - 0.18 * S);
    dashScreenBack.rotation.x = -0.22;
    chassisPivot.add(helmConsole, helmVisor, dashScreenBack);
    mountSurfaceDecal('helm_gps_decal', dashScreenBack, matDashScreen, [0.34 * S, 0.15 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: chassisPivot });

    // Articulated steering wheel pivot
    const helmWheelPivot = markNamedPart(mountPivotAtLocal('helm_wheel_pivot', chassisPivot, [helmX, L.floorY + 0.52 * S, helmZ - 0.30 * S], {
        role: 'steering_wheel', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    makeStrutBetween('helm_steer_column', [helmX, L.floorY + 0.54 * S, helmZ - 0.14 * S], [helmX, L.floorY + 0.52 * S, helmZ - 0.29 * S], 0.032 * S, matTrim, { parent: chassisPivot });
    const rWheel = 0.16 * S;
    const wheelRimGeo = new THREE.TorusGeometry(rWheel, 0.018 * S, 8, 18);
    helmWheelPivot.add(makeMesh('helm_wheel_rim', wheelRimGeo, matTrim));
    wheelRimGeo.dispose();
    const wheelHub = makeMesh('helm_wheel_hub', makeRoundedBox(0.065 * S, 0.065 * S, 0.045 * S, 0.016 * S, 1, 2.4), matChrome);
    helmWheelPivot.add(wheelHub);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.5;
        makeStrutBetween(`helm_wheel_spoke_${i}`, [0, 0, 0], [Math.cos(ang) * rWheel, Math.sin(ang) * rWheel, 0], 0.011 * S, matChrome, { parent: helmWheelPivot });
    }

    // Articulated twin throttle levers (starboard gunwale)
    const throttleBase = makeMesh('throttle_box', makeRoundedBox(0.10 * S, 0.14 * S, 0.22 * S, 0.018 * S, 1, 2.5), matTrim);
    throttleBase.position.set(-L.cockpitHalfW + 0.06 * S, L.floorY + 0.44 * S, helmZ - 0.24 * S);
    chassisPivot.add(throttleBase);
    const throttlePivot = markNamedPart(mountPivotAtLocal('throttle_pivot', chassisPivot, [-L.cockpitHalfW + 0.06 * S, L.floorY + 0.48 * S, helmZ - 0.24 * S], {
        role: 'throttle_lever', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));
    for (const [tIdx, tx] of [-0.022 * S, 0.022 * S].entries()) {
        makeStrutBetween(`throttle_arm_${tIdx}`, [tx, 0, 0], [tx, 0.14 * S, 0.05 * S], 0.009 * S, matChrome, { parent: throttlePivot });
        const knob = makeMesh(`throttle_knob_${tIdx}`, makeRoundedBox(0.032 * S, 0.026 * S, 0.048 * S, 0.008 * S, 1, 2.4), matTrim);
        knob.position.set(tx, 0.145 * S, 0.055 * S);
        throttlePivot.add(knob);
    }

    // Port (+X) co-pilot console + stainless grab handle + life-ring buoy (asymmetry)
    const portConsole = makeMesh('port_console_body', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.52 * S, 0.44 * S, 0.042 * S, 2, 2.4)), matHull);
    portConsole.position.set(0.38 * S, L.floorY + 0.27 * S, helmZ + 0.04 * S);
    chassisPivot.add(portConsole);
    const grabGeo = makeTaperedTube([
        [0.16 * S, L.floorY + 0.52 * S, helmZ - 0.16 * S],
        [0.16 * S, L.floorY + 0.56 * S, helmZ - 0.22 * S],
        [0.54 * S, L.floorY + 0.56 * S, helmZ - 0.22 * S],
        [0.54 * S, L.floorY + 0.52 * S, helmZ - 0.16 * S]
    ], 0.013 * S, 10, 8);
    chassisPivot.add(makeMesh('copilot_grab_handle', grabGeo, matChrome));
    grabGeo.dispose();

    const buoyGeo = new THREE.TorusGeometry(L.rBuoy, 0.052 * S, 8, 18);
    buoyGeo.rotateY(Math.PI * 0.5);
    const buoyMesh = makeMesh('port_life_buoy', buoyGeo, matBuoy);
    buoyMesh.position.set(L.cockpitHalfW - 0.06 * S, L.floorY + 0.34 * S, cockpitMidZ - 0.18 * S);
    chassisPivot.add(buoyMesh);
    buoyGeo.dispose();

    // Starboard (-X) VHF whip antenna + fuel cap (asymmetry)
    const fuelCap = makeMesh('stbd_fuel_cap', makeRoundedBox(0.08 * S, 0.025 * S, 0.08 * S, 0.012 * S, 1, 2.4), matChrome);
    fuelCap.position.set(-L.beamHalf * 0.89, L.deckY + 0.045 * S, L.cockpitRearZ - 0.24 * S);
    chassisPivot.add(fuelCap);
    makeStrutBetween(
        'stbd_vhf_antenna',
        [-L.beamHalf * 0.86, L.deckY + 0.04 * S, L.cockpitRearZ + 0.06 * S],
        [-L.beamHalf * 0.90, L.deckY + 1.18 * S, L.cockpitRearZ - 0.24 * S],
        [0.014 * S, 0.005 * S], matChrome, { parent: chassisPivot }
    );

    // ---- Seating: Twin Offshore Bucket Seats, Rear U-Bench & Aft Sun-Pad ----
    const seatZ = helmZ - 0.72 * S;
    for (const [sIdx, sx] of [-0.38 * S, 0.38 * S].entries()) {
        const tag = sIdx === 0 ? 'driver' : 'copilot';
        const ped = makeMesh(`seat_pedestal_${tag}`, makeRoundedBox(0.22 * S, 0.26 * S, 0.22 * S, 0.03 * S, 1, 2.4), matChrome);
        ped.position.set(sx, L.floorY + 0.14 * S, seatZ);
        const cushion = makeMesh(`seat_cushion_${tag}`, makeRoundedBox(0.48 * S, 0.11 * S, 0.46 * S, 0.036 * S, 2, 2.4), matSeat);
        cushion.position.set(sx, L.floorY + 0.31 * S, seatZ);
        const backrest = makeMesh(`seat_backrest_${tag}`, makeRoundedBox(0.46 * S, 0.54 * S, 0.12 * S, 0.042 * S, 2, 2.3), matSeat);
        backrest.position.set(sx, L.floorY + 0.58 * S, seatZ - 0.20 * S);
        backrest.rotation.x = -0.16;
        const bolster = makeMesh(`seat_stripe_${tag}`, makeRoundedBox(0.22 * S, 0.44 * S, 0.132 * S, 0.022 * S, 1, 2.5), matSeatAccent);
        bolster.position.set(sx, L.floorY + 0.58 * S, seatZ - 0.195 * S);
        bolster.rotation.x = -0.16;
        chassisPivot.add(ped, cushion, backrest, bolster);
    }

    const rearBenchSeat = makeMesh('rear_bench_cushion', makeRoundedBox(L.cockpitHalfW * 1.84, 0.14 * S, 0.48 * S, 0.042 * S, 2, 2.4), matSeat);
    rearBenchSeat.position.set(0, L.floorY + 0.28 * S, L.cockpitRearZ + 0.28 * S);
    const rearBenchBack = makeMesh('rear_bench_backrest', makeRoundedBox(L.cockpitHalfW * 1.80, 0.34 * S, 0.14 * S, 0.042 * S, 2, 2.4), matSeatAccent);
    rearBenchBack.position.set(0, L.floorY + 0.50 * S, L.cockpitRearZ + 0.08 * S);
    rearBenchBack.rotation.x = -0.14;
    const aftSunpad = makeMesh('aft_sunpad_cushion', makeRoundedBox(L.beamHalf * 1.48, 0.10 * S, (L.cockpitRearZ - L.transomZ) * 0.66, 0.038 * S, 2, 2.4), matSeat);
    aftSunpad.position.set(0, L.deckY + 0.065 * S, (L.cockpitRearZ + L.transomZ) * 0.5 + 0.06 * S);
    chassisPivot.add(rearBenchSeat, rearBenchBack, aftSunpad);

    // ---- Articulated Bow Locker Hatch + Recessed Bay + Coupled Gas Strut ----
    const hatchMidZ = L.hatchRearZ + L.hatchLen * 0.5;
    const bowBay = makeMesh('bow_locker_bay', makeRecessedPanel(L.hatchHalfW * 2.1, 0.16 * S, L.hatchLen * 1.06, 0.035 * S, 0.12 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
    bowBay.position.set(0, L.foreDeckY - 0.03 * S, hatchMidZ);
    chassisPivot.add(bowBay);

    const ropeGeo = new THREE.TorusGeometry(0.11 * S, 0.026 * S, 7, 14);
    ropeGeo.rotateX(Math.PI * 0.5);
    const coiledRope = makeMesh('bow_locker_rope', ropeGeo, matRope);
    coiledRope.position.set(0, L.foreDeckY - 0.05 * S, hatchMidZ);
    chassisPivot.add(coiledRope);
    ropeGeo.dispose();

    const bowHatchPivot = markNamedPart(mountPivotAtLocal('bow_hatch_pivot', chassisPivot, [0, L.foreDeckY + 0.045 * S, L.hatchRearZ], {
        role: 'hatch_lid', axes: ['x'], limitsDeg: { x: [-65, 0] }, defaultOpenRatio: openAmount
    }));
    const bowHatchOffset = makeOffsetGroup(bowHatchPivot, 'bow_hatch_offset', { rot: [-openAmount * 0.92, 0, 0] });
    const bowHatchLid = makeMesh('bow_hatch_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.hatchHalfW * 2.0, 0.048 * S, L.hatchLen, 0.018 * S, 2, 2.4)), matHull);
    bowHatchLid.position.set(0, 0.02 * S, L.hatchLen * 0.5);
    const bowHatchLatch = makeMesh('bow_hatch_latch', makeRoundedBox(0.09 * S, 0.022 * S, 0.06 * S, 0.008 * S, 1, 2.4), matChrome);
    bowHatchLatch.position.set(0, 0.048 * S, L.hatchLen - 0.08 * S);
    bowHatchOffset.add(bowHatchLid, bowHatchLatch);

    buildTelescopingPiston(
        'bow_hatch_strut',
        chassisPivot, [L.hatchHalfW - 0.06 * S, L.foreDeckY - 0.06 * S, L.hatchRearZ + L.hatchLen * 0.62],
        bowHatchOffset, [L.hatchHalfW - 0.06 * S, -0.005 * S, L.hatchLen * 0.52],
        [0.013 * S, 0.0075 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.3 }
    );

    // ---- Twin Articulated Offshore Outboard Motors + Spinning Propellers ----
    const gearcaseGeo = makeLatheProfile([
        [0, -0.20 * S], [0.052 * S, -0.17 * S], [0.068 * S, -0.04 * S],
        [0.064 * S, 0.14 * S], [0.032 * S, 0.24 * S], [0, 0.28 * S]
    ], 12);
    gearcaseGeo.rotateX(Math.PI * 0.5);

    const propHubGeo = makeLatheProfile([
        [0, -0.07 * S], [0.036 * S, -0.06 * S], [0.044 * S, 0.04 * S], [0, 0.06 * S]
    ], 10);
    propHubGeo.rotateX(Math.PI * 0.5);

    const bladeGeo = makeRoundedBox(0.068 * S, L.rProp * 0.86, 0.016 * S, 0.006 * S, 1, 2.5, 0.65);

    const outboardPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ex = sgn * L.engineOffsetX;

        const jackPlate = makeMesh(`transom_bracket_${side}`, makeRoundedBox(0.24 * S, 0.34 * S, 0.18 * S, 0.018 * S, 1, 2.5), matChrome);
        jackPlate.position.set(ex, L.deckY - 0.14 * S, L.transomZ - 0.04 * S);
        chassisPivot.add(jackPlate);

        const obPivot = markNamedPart(mountPivotAtLocal(`outboard_${side}_pivot`, chassisPivot, [ex, L.deckY - 0.10 * S, L.transomZ - 0.18 * S], {
            role: 'outboard_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
        }));
        outboardPivots[side] = obPivot;

        const cowling = makeMesh(`outboard_cowling_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.48 * S, 0.56 * S, 0.085 * S, 2, 2.3, 0.84)), matCowling);
        cowling.position.set(0, 0.24 * S, -0.14 * S);
        const cowlVent = makeMesh(`outboard_vent_${side}`, makeRecessedPanel(0.22 * S, 0.10 * S, 0.06 * S, 0.018 * S, 0.026 * S, 0.006 * S), matChrome);
        cowlVent.rotation.y = Math.PI;
        cowlVent.position.set(0, 0.34 * S, -0.41 * S);
        const cowlStripe = makeMesh(`outboard_stripe_${side}`, makeRoundedBox(0.372 * S, 0.065 * S, 0.42 * S, 0.014 * S, 1, 2.5), matSeatAccent);
        cowlStripe.position.set(0, 0.16 * S, -0.12 * S);

        const midLeg = makeMesh(`outboard_leg_${side}`, makeRoundedBox(0.14 * S, 0.62 * S, 0.22 * S, 0.028 * S, 2, 2.5, 0.82), matCowling);
        midLeg.position.set(0, -0.26 * S, -0.10 * S);
        const cavPlate = makeMesh(`outboard_cav_plate_${side}`, makeRoundedBox(0.30 * S, 0.026 * S, 0.34 * S, 0.008 * S, 1, 2.6), matTrim);
        cavPlate.position.set(0, -0.46 * S, -0.14 * S);
        const gearcase = makeMesh(`outboard_gearcase_${side}`, gearcaseGeo, matCowling);
        gearcase.position.set(0, -0.56 * S, -0.16 * S);
        const skeg = makeMesh(`outboard_skeg_${side}`, makeRoundedBox(0.024 * S, 0.16 * S, 0.18 * S, 0.006 * S, 1, 2.6, 0.6), matCowling);
        skeg.position.set(0, -0.66 * S, -0.16 * S);

        obPivot.add(cowling, cowlVent, cowlStripe, midLeg, cavPlate, gearcase, skeg);

        const propPivot = markNamedPart(mountPivotAtLocal(`propeller_${side}_pivot`, obPivot, [0, -0.56 * S, -0.37 * S], {
            role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 420, spinAxis: 'z' }
        }));
        const propHub = makeMesh(`propeller_hub_${side}`, propHubGeo, matProp);
        propPivot.add(propHub);
        for (let b = 0; b < 3; b++) {
            const ang = (b * Math.PI * 2) / 3;
            const blade = makeMesh(`propeller_blade_${side}_${b}`, bladeGeo, matProp);
            blade.position.set(Math.cos(ang) * L.rProp * 0.52, Math.sin(ang) * L.rProp * 0.52, 0);
            blade.rotation.z = ang - Math.PI * 0.5;
            blade.rotation.y = sgn * 0.42;
            propPivot.add(blade);
        }
        attachCenteredSpinMesh(propPivot, propHub, 'z', { autoRecenter: false });
    }
    gearcaseGeo.dispose();
    propHubGeo.dispose();
    bladeGeo.dispose();

    // Tie-bar steering linkage between twin outboards
    makeStrutBetween(
        'outboard_tie_bar',
        [-L.engineOffsetX, L.deckY - 0.10 * S, L.transomZ - 0.18 * S],
        [L.engineOffsetX, L.deckY - 0.10 * S, L.transomZ - 0.18 * S],
        0.016 * S, matChrome, { parent: chassisPivot }
    );

    // Transom stern white light
    const sternLight = makeMesh('transom_stern_light', makeRoundedBox(0.14 * S, 0.036 * S, 0.036 * S, 0.01 * S, 1, 2.5), matMastLight, false);
    sternLight.position.set(0, L.deckY + 0.01 * S, L.transomZ - 0.015 * S);
    chassisPivot.add(sternLight);

    // ---- Structure Knob: Optional Swept Wakeboard / Radar Arch Tower ----
    const towerTopY = L.deckY + 1.24 * S;
    const towerTopZ = L.cockpitRearZ + 0.34 * S;
    if (hasWakeTower) {
        const archPts = [
            [L.beamHalf * 0.90, L.deckY - 0.02 * S, L.cockpitRearZ + 0.68 * S],
            [L.beamHalf * 0.86, L.deckY + 0.72 * S, L.cockpitRearZ + 0.46 * S],
            [L.beamHalf * 0.62, towerTopY, towerTopZ],
            [0, towerTopY + 0.06 * S, towerTopZ - 0.04 * S],
            [-L.beamHalf * 0.62, towerTopY, towerTopZ],
            [-L.beamHalf * 0.86, L.deckY + 0.72 * S, L.cockpitRearZ + 0.46 * S],
            [-L.beamHalf * 0.90, L.deckY - 0.02 * S, L.cockpitRearZ + 0.68 * S]
        ];
        const archGeo = makeTaperedTube(archPts, L.rTube, 26, 10);
        chassisPivot.add(markNamedPart(makeMesh('wake_tower_arch', archGeo, matTrim)));
        archGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `wake_tower_brace_${tag}`,
                [sgn * L.beamHalf * 0.92, L.deckY - 0.02 * S, L.cockpitRearZ + 0.14 * S],
                [sgn * L.beamHalf * 0.82, L.deckY + 0.86 * S, L.cockpitRearZ + 0.44 * S],
                0.024 * S, matTrim, { parent: chassisPivot }
            );
        }

        const spkGeo = makeLatheProfile([
            [0, -0.12 * S], [L.rSpeaker * 0.72, -0.10 * S], [L.rSpeaker, 0.08 * S], [L.rSpeaker * 0.94, 0.11 * S], [0, 0.11 * S]
        ], 12);
        spkGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const can = makeMesh(`tower_speaker_can_${tag}`, spkGeo, matCowling);
            can.position.set(sgn * 0.40 * S, towerTopY - 0.11 * S, towerTopZ - 0.04 * S);
            const grill = makeMesh(`tower_speaker_grill_${tag}`, makeRoundedBox(L.rSpeaker * 1.45, L.rSpeaker * 1.45, 0.024 * S, 0.04 * S, 1, 2.4), matChrome);
            grill.position.set(sgn * 0.40 * S, towerTopY - 0.11 * S, towerTopZ - 0.15 * S);
            chassisPivot.add(can, grill);
        }
        spkGeo.dispose();

        // Spinning marine radar bar + all-round masthead light
        const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, towerTopY + 0.12 * S, towerTopZ - 0.04 * S], {
            role: 'radar_spin', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        }));
        const radarPed = makeMesh('radar_pedestal', makeRoundedBox(0.16 * S, 0.08 * S, 0.16 * S, 0.022 * S, 1, 2.5), matHull);
        radarPed.position.set(0, -0.02 * S, 0);
        const radarBar = makeMesh('radar_scanner_bar', makeRoundedBox(0.54 * S, 0.055 * S, 0.095 * S, 0.018 * S, 2, 2.4), matHull);
        radarBar.position.set(0, 0.045 * S, 0);
        const mastBulb = makeMesh('tower_mast_light', makeRoundedBox(0.055 * S, 0.075 * S, 0.055 * S, 0.022 * S, 1, 2.4), matMastLight, false);
        mastBulb.position.set(0, 0.115 * S, 0);
        radarPivot.add(radarPed, radarBar, mastBulb);
    }

    // ---- 512px Side Hull Livery Decals (Port & Starboard) ----
    mountSurfaceDecal('hull_livery_port', hullMesh, matLivery, [L.length * 0.46, 0.24 * S], {
        face: '+x', surfaceOffset: 0.006 * S, conformToSurface: 'auto', offsetUV: [-0.24 * S, 0.14 * S], parent: chassisPivot
    });
    mountSurfaceDecal('hull_livery_stbd', hullMesh, matLivery, [L.length * 0.46, 0.24 * S], {
        face: '-x', surfaceOffset: 0.006 * S, conformToSurface: 'auto', offsetUV: [0.24 * S, 0.14 * S], parent: chassisPivot
    });

    // ---- Standard Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [-0.38 * S, L.floorY + 0.36 * S, seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0.38 * S, L.floorY + 0.36 * S, seatZ], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('thruster_fx_1', outboardPivots.l, [0, -0.56 * S, -0.44 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', outboardPivots.r, [0, -0.56 * S, -0.44 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(hullMesh, { name: 'col_boat_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_outboards', type: 'box', parentNode: chassisPivot,
        center: [0, L.deckY - 0.14 * S, L.transomZ - 0.34 * S],
        halfExtents: [L.engineOffsetX + 0.22 * S, 0.56 * S, 0.32 * S],
        layer: 'vehicle'
    });
    if (hasWakeTower) {
        addCollider({
            name: 'col_wake_tower', type: 'box', parentNode: chassisPivot,
            center: [0, L.deckY + 0.68 * S, towerTopZ + 0.14 * S],
            halfExtents: [L.beamHalf * 0.88, 0.64 * S, 0.34 * S],
            layer: 'vehicle'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            hullLength: Number(L.length.toFixed(4)),
            beamWidth: Number((L.beamHalf * 2).toFixed(4)),
            propRadius: Number(L.rProp.toFixed(4))
        }
    });
}