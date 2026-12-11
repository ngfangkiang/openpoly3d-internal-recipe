// Asset: harbor_speedboat | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Watertight Deep-V Maritime Craft

export const meta = {
    id: 'harbor_speedboat',
    name: 'Harbor Speedboat',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'watercraft', 'openable_hatch', 'steerable_outboard'],
    sceneTags: ['vehicle', 'boat', 'speedboat', 'harbor', 'port', 'maritime', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_patrol', options: ['harbor_patrol', 'coast_rescue', 'marina_sport'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.0, min: 4.4, max: 5.6, step: 0.2 },
        hasRadarArch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harbor Patrol', values: { colorway: 'harbor_patrol', accentColor: '', hullLength: 5.0, hasRadarArch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Runabout', values: { colorway: 'marina_sport', accentColor: '', hullLength: 4.4, hasRadarArch: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Patrol Open', values: { colorway: 'harbor_patrol', accentColor: '', hullLength: 5.6, hasRadarArch: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Coast Rescue', values: { colorway: 'coast_rescue', accentColor: '#FF9E2C', hullLength: 5.0, hasRadarArch: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Marina Sport Open', values: { colorway: 'marina_sport', accentColor: '#00E5FF', hullLength: 5.2, hasRadarArch: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_wooden_pier', 'harbor_channel_buoy', 'harbor_patrol_officer', 'harbor_crane_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween, makeFuselageCockpitSection,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_patrol', 'coast_rescue', 'marina_sport'], 'harbor_patrol');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.4, 5.6, 5.0);
    const hasRadarArch = options.hasRadarArch !== undefined ? Boolean(options.hasRadarArch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasRadarArch, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harbor_patrol: { hull: '#EEF5FB', stripe: '#1E4E8C', trim: '#232830', seat: '#364152', outboard: '#272E38', light: '#00E5FF', label: 'PORT PATROL · HP-07' },
        coast_rescue: { hull: '#F4F6F8', stripe: '#D9432F', trim: '#22262E', seat: '#3D3B38', outboard: '#2A2F38', light: '#FF9E2C', label: 'COAST RESCUE · CR-04' },
        marina_sport: { hull: '#2B5EA7', stripe: '#D4A24C', trim: '#1F242B', seat: '#F2E8D5', outboard: '#1E232B', light: '#00E5FF', label: 'MARINA GT · MS-12' }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_patrol;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        beam: 2.14 * S,
        halfBeam: 1.07 * S,
        gunwaleY: 0.90 * S,
        foredeckY: 0.96 * S,
        cockpitFloorY: 0.30 * S,
        cockpitRearZ: -hullLength * 0.34 * S,
        cockpitFrontZ: hullLength * 0.16 * S,
        hatchRearZ: hullLength * 0.21 * S,
        hatchW: 0.68 * S,
        hatchD: 0.62 * S,
        outboardZ: -hullLength * 0.5 * S - 0.14 * S,
        outboardSpacing: 0.34 * S,
        rProp: 0.17 * S,
        rFender: 0.085 * S,
        rBuoy: 0.24 * S,
        archBaseZ: -hullLength * 0.22 * S,
        archTopY: 2.08 * S,
        hasRadarArch
    });

    const matHull = makeMat('mat_boat_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.22, metalness: 0.10, hdrClearcoat: 0.85,
        weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_boat_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.26, metalness: 0.14, hdrClearcoat: 0.72
    });
    const matTrim = makeMat('mat_boat_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matOutboard = makeMat('mat_boat_outboard', 'secondary_trim', {
        color: pal.outboard, roughness: 0.28, metalness: 0.24, hdrClearcoat: 0.68, microKind: 'panel_lines'
    });
    const matTeak = makeMat('mat_boat_teak', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matSeat = makeMat('mat_boat_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.56, metalness: 0.02, microKind: 'leather'
    });
    const matBuoy = makeMat('mat_boat_buoy', 'cloth_accent', {
        color: '#E85D2A', roughness: 0.52, metalness: 0.02
    });
    const matChrome = makeMat('mat_boat_chrome', 'metal_hardware', {
        color: '#CDD7E2', roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_boat_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_boat_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_boat_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_nav_stbd', 'emissive_core', {
        color: '#22DD66', roughness: 0.14, metalness: 0.05,
        emissive: '#22DD66', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#22DD66', dayEmissiveIntensity: 0.25,
        nightEmissive: '#22DD66', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matHullDecal = makeCanvasDecal('mat_hull_livery_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(14, h * 0.52, w - 28, h * 0.22);
        ctx.fillStyle = lightHex;
        ctx.fillRect(14, h * 0.77, w - 56, h * 0.08);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, 24, h * 0.30, w - 48);
    }, { width: 512, height: 128, transparent: true, roughness: 0.32, metalness: 0.08 });

    const matDashDecal = makeCanvasDecal('mat_helm_dash_decal', (ctx, w, h) => {
        ctx.fillStyle = '#111824';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B3A4E';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        // Chartplotter screen on left
        ctx.fillStyle = '#0B2438';
        ctx.fillRect(24, 24, 230, h - 48);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 2;
        for (let i = 1; i <= 3; i++) {
            ctx.beginPath();
            ctx.arc(139, h * 0.5, i * 28, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 18px monospace';
        ctx.fillText('HDG 042  28.4 KT', 34, 48, 210);
        // Twin circular tachometers on right
        for (const cx of [324, 434]) {
            ctx.beginPath();
            ctx.arc(cx, h * 0.52, 42, 0, Math.PI * 2);
            ctx.fillStyle = '#182230';
            ctx.fill();
            ctx.strokeStyle = '#9FB3C8';
            ctx.lineWidth = 3;
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(cx, h * 0.52);
            ctx.lineTo(cx + 22, h * 0.52 - 22);
            ctx.strokeStyle = '#FF5533';
            ctx.lineWidth = 3;
            ctx.stroke();
        }
    }, {
        width: 512, height: 192, transparent: false, roughness: 0.16, metalness: 0.05,
        dayEmissive: '#336688', dayEmissiveIntensity: 0.25,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_patrol;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_boat_hull) matByName.mat_boat_hull.color.set(p.hull);
        if (matByName.mat_boat_stripe) matByName.mat_boat_stripe.color.set(p.stripe);
        if (matByName.mat_boat_seat) matByName.mat_boat_seat.color.set(p.seat);
        if (matByName.mat_boat_outboard) matByName.mat_boat_outboard.color.set(p.outboard);
        if (matByName.mat_boat_light) {
            matByName.mat_boat_light.color.set(lx);
            setDayEmissive(matByName.mat_boat_light, lx, 0.28);
            setNightEmissive(matByName.mat_boat_light, lx, 1.55);
        }
        if (matByName.mat_helm_dash_decal) {
            setNightEmissive(matByName.mat_helm_dash_decal, lx, 1.05);
        }
    });

    // ---- 1. Single-Root Kinematic Tree: animGroup -> chassis_pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // ---- 2. Primary Deep-V Hull with Open Cockpit Bay (makeFuselageCockpitSection + makeLoftSurface) ----
    const hullStationSpecs = [
        { z: -L.halfL, hw: L.halfBeam * 0.88, topY: L.gunwaleY - 0.06 * S, floorY: L.gunwaleY - 0.06 * S, bellyY: 0.08 * S, chineY: 0.34 * S, closed: true, crownY: L.gunwaleY - 0.04 * S },
        { z: L.cockpitRearZ - 0.08 * S, hw: L.halfBeam * 0.94, topY: L.gunwaleY - 0.02 * S, floorY: L.gunwaleY - 0.02 * S, bellyY: 0.04 * S, chineY: 0.33 * S, closed: true, crownY: L.gunwaleY },
        { z: L.cockpitRearZ, hw: L.halfBeam * 0.96, topY: L.gunwaleY, floorY: L.cockpitFloorY, bellyY: 0.03 * S, chineY: 0.33 * S, closed: false },
        { z: -0.20 * S, hw: L.halfBeam, topY: L.gunwaleY + 0.02 * S, floorY: L.cockpitFloorY, bellyY: 0.02 * S, chineY: 0.35 * S, closed: false },
        { z: L.cockpitFrontZ, hw: L.halfBeam * 0.94, topY: L.gunwaleY + 0.05 * S, floorY: L.cockpitFloorY + 0.02 * S, bellyY: 0.04 * S, chineY: 0.38 * S, closed: false },
        { z: L.cockpitFrontZ + 0.08 * S, hw: L.halfBeam * 0.92, topY: L.foredeckY, floorY: L.foredeckY, bellyY: 0.05 * S, chineY: 0.40 * S, closed: true, crownY: L.foredeckY + 0.06 * S },
        { z: L.halfL * 0.58, hw: L.halfBeam * 0.72, topY: L.foredeckY + 0.04 * S, floorY: L.foredeckY + 0.04 * S, bellyY: 0.10 * S, chineY: 0.46 * S, closed: true, crownY: L.foredeckY + 0.10 * S },
        { z: L.halfL * 0.84, hw: L.halfBeam * 0.38, topY: L.foredeckY + 0.09 * S, floorY: L.foredeckY + 0.09 * S, bellyY: 0.24 * S, chineY: 0.58 * S, closed: true, crownY: L.foredeckY + 0.13 * S },
        { z: L.halfL, hw: 0.07 * S, topY: L.foredeckY + 0.13 * S, floorY: L.foredeckY + 0.13 * S, bellyY: 0.56 * S, chineY: 0.74 * S, closed: true, crownY: L.foredeckY + 0.15 * S }
    ];
    const hullPts = hullStationSpecs.map((st) => [0, 0, st.z]);
    const hullStations = hullStationSpecs.map((st, idx) => ({
        t: idx / (hullStationSpecs.length - 1),
        profile: makeFuselageCockpitSection(st.hw, st.topY, st.floorY, st.bellyY, st.hw * 0.77, {
            chineY: st.chineY,
            sillWidth: Math.max(0.06 * S, st.hw * 0.16),
            bellyWidthRatio: 0.16,
            closed: st.closed,
            crownY: st.crownY
        })
    }));
    const hullGeo = makeLoftSurface(hullPts, hullStations, {
        tubularSeg: 30, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const hullMesh = markNamedPart(makeMesh('hull_main_body', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Hull livery decals on port (+X) and starboard (-X) hull flanks
    mountSurfaceDecal('hull_livery_port', hullMesh, matHullDecal, [1.55 * S, 0.34 * S], {
        face: '+x', surfaceOffset: 0.006 * S, offsetUV: [0.15 * S, 0.12 * S], conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('hull_livery_stbd', hullMesh, matHullDecal, [1.55 * S, 0.34 * S], {
        face: '-x', surfaceOffset: 0.006 * S, offsetUV: [-0.15 * S, 0.12 * S], conformToSurface: 'auto', parent: chassisPivot
    });

    // Centerline deep-V keel skeg & bow stem guard
    const keelGeo = makeTaperedTube([
        [0, 0.08 * S, -L.halfL + 0.02 * S],
        [0, 0.02 * S, -0.35 * S],
        [0, 0.04 * S, L.cockpitFrontZ],
        [0, 0.12 * S, L.halfL * 0.62],
        [0, 0.28 * S, L.halfL * 0.86],
        [0, 0.62 * S, L.halfL - 0.01 * S],
        [0, L.foredeckY + 0.13 * S, L.halfL + 0.01 * S]
    ], [0.055 * S, 0.05 * S, 0.045 * S, 0.04 * S, 0.036 * S, 0.034 * S, 0.032 * S], 22, 8);
    chassisPivot.add(makeMesh('hull_keel_skeg', keelGeo, matStripe));
    keelGeo.dispose();

    // Heavy rubber rub-rails & lower hydrodynamic spray strakes
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rubPts = hullStationSpecs.map((st) => [sgn * (st.hw + 0.012 * S), st.topY - 0.015 * S, st.z]);
        const rubGeo = makeTaperedTube(rubPts, 0.042 * S, 24, 8, { profile: 'd_trim' });
        chassisPivot.add(makeMesh(`rub_rail_${tag}`, rubGeo, matTrim));
        rubGeo.dispose();

        const strakePts = hullStationSpecs.slice(0, 8).map((st) => [sgn * (st.hw * 0.90), st.chineY - 0.02 * S, st.z]);
        const strakeGeo = makeTaperedTube(strakePts, [0.034 * S, 0.034 * S, 0.032 * S, 0.032 * S, 0.03 * S, 0.028 * S, 0.024 * S, 0.018 * S], 18, 6);
        chassisPivot.add(makeMesh(`chine_strake_${tag}`, strakeGeo, matStripe));
        strakeGeo.dispose();
    }

    // Teak cockpit deck sole & stern swim platforms
    const cockpitLen = L.cockpitFrontZ - L.cockpitRearZ;
    const deckSole = makeMesh('cockpit_deck_sole', makeRoundedBox(L.halfBeam * 1.48, 0.04 * S, cockpitLen - 0.06 * S, 0.012 * S, 2, 2.4), matTeak);
    deckSole.position.set(0, L.cockpitFloorY + 0.015 * S, (L.cockpitRearZ + L.cockpitFrontZ) * 0.5);
    chassisPivot.add(deckSole);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plat = makeMesh(`swim_platform_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.08 * S, 0.42 * S, 0.018 * S, 2, 2.5)), matHull);
        plat.position.set(sgn * 0.62 * S, 0.36 * S, -L.halfL - 0.14 * S);
        const platTeak = makeMesh(`swim_teak_${tag}`, makeRoundedBox(0.46 * S, 0.024 * S, 0.32 * S, 0.008 * S, 1, 2.4), matTeak);
        platTeak.position.set(sgn * 0.62 * S, 0.412 * S, -L.halfL - 0.14 * S);
        chassisPivot.add(plat, platTeak);
    }

    // Asymmetric starboard (-X) stern boarding ladder (back_34 focal detail)
    for (const dx of [-0.14 * S, 0.14 * S]) {
        makeStrutBetween(`ladder_rail_${dx > 0 ? 'a' : 'b'}`, [-0.62 * S + dx, 0.42 * S, -L.halfL - 0.30 * S], [-0.62 * S + dx, 0.14 * S, -L.halfL - 0.34 * S], 0.014 * S, matChrome, { parent: chassisPivot });
    }
    for (const sy of [0.30 * S, 0.18 * S]) {
        const rung = makeMesh(`ladder_rung_${sy.toFixed(2)}`, makeRoundedBox(0.30 * S, 0.022 * S, 0.045 * S, 0.006 * S, 1, 2.4), matTrim);
        rung.position.set(-0.62 * S, sy, -L.halfL - 0.32 * S);
        chassisPivot.add(rung);
    }

    // ---- 3. Bow Foredeck, Articulated Anchor Hatch & Telescoping Actuator ----
    const hatchWell = makeMesh('bow_locker_well', makeRecessedPanel(L.hatchW, 0.18 * S, L.hatchD, 0.045 * S, 0.12 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
    hatchWell.position.set(0, L.foredeckY - 0.02 * S, L.hatchRearZ + L.hatchD * 0.5);
    chassisPivot.add(hatchWell);

    // Coiled mooring rope inside bow locker
    const ropeCoil = makeMesh('bow_locker_rope', new THREE.TorusGeometry(0.14 * S, 0.026 * S, 8, 16), matTeak);
    ropeCoil.rotation.x = Math.PI * 0.5;
    ropeCoil.position.set(-0.08 * S, L.foredeckY - 0.07 * S, L.hatchRearZ + L.hatchD * 0.52);
    chassisPivot.add(ropeCoil);

    const openRad = openAmount * 52 * (Math.PI / 180);
    const hatchPivot = markNamedPart(mountPivotAtLocal('bow_hatch_pivot', chassisPivot, [0, L.foredeckY + 0.045 * S, L.hatchRearZ], {
        role: 'hatch_lid', axes: ['x'], limitsDeg: { x: [-65, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'bow_hatch_offset', { rot: [-openRad, 0, 0] });
    const hatchLid = makeMesh('bow_hatch_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW + 0.04 * S, 0.045 * S, L.hatchD + 0.04 * S, 0.014 * S, 2, 2.5)), matHull);
    hatchLid.position.set(0, 0.02 * S, L.hatchD * 0.5);
    const hatchLatch = makeMesh('bow_hatch_latch', makeRoundedBox(0.10 * S, 0.024 * S, 0.07 * S, 0.006 * S, 1, 2.4), matChrome);
    hatchLatch.position.set(0, 0.048 * S, L.hatchD * 0.88);
    hatchOffset.add(hatchLid, hatchLatch);

    buildTelescopingPiston(
        'hatch_actuator',
        chassisPivot, [L.hatchW * 0.36, L.foredeckY - 0.10 * S, L.hatchRearZ + 0.16 * S],
        hatchOffset, [L.hatchW * 0.36, -0.005 * S, L.hatchD * 0.58],
        [0.014 * S, 0.008 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.5 }
    );

    // Bow safety rails, cleats & port/starboard marine navigation lights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPts = [
            [sgn * L.halfBeam * 0.78, L.foredeckY + 0.16 * S, L.cockpitFrontZ + 0.14 * S],
            [sgn * L.halfBeam * 0.62, L.foredeckY + 0.21 * S, L.halfL * 0.58],
            [sgn * L.halfBeam * 0.28, L.foredeckY + 0.26 * S, L.halfL * 0.86],
            [sgn * 0.07 * S, L.foredeckY + 0.28 * S, L.halfL - 0.08 * S]
        ];
        const bowRailGeo = makeTaperedTube(railPts, 0.018 * S, 16, 8);
        chassisPivot.add(makeMesh(`bow_rail_${tag}`, bowRailGeo, matChrome));
        bowRailGeo.dispose();
        makeStrutBetween(`bow_stanchion_a_${tag}`, [sgn * L.halfBeam * 0.78, L.foredeckY, L.cockpitFrontZ + 0.14 * S], railPts[0], 0.015 * S, matChrome, { parent: chassisPivot });
        makeStrutBetween(`bow_stanchion_b_${tag}`, [sgn * L.halfBeam * 0.62, L.foredeckY + 0.04 * S, L.halfL * 0.58], railPts[1], 0.015 * S, matChrome, { parent: chassisPivot });
        makeStrutBetween(`bow_stanchion_c_${tag}`, [sgn * L.halfBeam * 0.28, L.foredeckY + 0.09 * S, L.halfL * 0.86], railPts[2], 0.015 * S, matChrome, { parent: chassisPivot });

        // Navigation light pods (Port = +X Red, Starboard = -X Green)
        const navPod = makeMesh(`nav_pod_${tag}`, makeRoundedBox(0.08 * S, 0.065 * S, 0.13 * S, 0.016 * S, 2, 2.5), matChrome);
        navPod.position.set(sgn * L.halfBeam * 0.44, L.foredeckY + 0.11 * S, L.halfL * 0.78);
        const navLens = makeMesh(`nav_lens_${tag}`, makeRoundedBox(0.055 * S, 0.04 * S, 0.06 * S, 0.010 * S, 1, 2.5), sgn > 0 ? matNavPort : matNavStbd, false);
        navLens.position.set(sgn * (L.halfBeam * 0.44 + 0.025 * S), L.foredeckY + 0.11 * S, L.halfL * 0.78 + 0.045 * S);
        chassisPivot.add(navPod, navLens);

        // Stern mooring cleats
        const cleat = makeMesh(`stern_cleat_${tag}`, makeRoundedBox(0.045 * S, 0.042 * S, 0.18 * S, 0.010 * S, 1, 2.5), matChrome);
        cleat.position.set(sgn * L.halfBeam * 0.84, L.gunwaleY + 0.015 * S, -L.halfL + 0.24 * S);
        chassisPivot.add(cleat);
    }
    const bowCleat = makeMesh('bow_cleat', makeRoundedBox(0.055 * S, 0.048 * S, 0.20 * S, 0.012 * S, 1, 2.5), matChrome);
    bowCleat.position.set(0, L.foredeckY + 0.14 * S, L.halfL - 0.24 * S);
    chassisPivot.add(bowCleat);

    // Dock bumpers / hull fenders (watertight makeLatheProfile with [0, y0]/[0, y1] caps)
    const fenderGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rFender * 0.62, -0.21 * S], [L.rFender, -0.15 * S],
        [L.rFender, 0.15 * S], [L.rFender * 0.62, 0.21 * S], [0, 0.22 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, zPos] of [[1, -0.85 * S], [2, 0.25 * S]]) {
            const fender = makeMesh(`hull_fender_${tag}${idx}`, fenderGeo, matTrim);
            fender.position.set(sgn * (L.halfBeam + L.rFender * 0.65), L.gunwaleY - 0.26 * S, zPos);
            makeStrutBetween(`fender_line_${tag}${idx}`, [sgn * (L.halfBeam - 0.01 * S), L.gunwaleY - 0.02 * S, zPos], [sgn * (L.halfBeam + L.rFender * 0.65), L.gunwaleY - 0.06 * S, zPos], 0.012 * S, matTrim, { parent: chassisPivot });
            chassisPivot.add(fender);
        }
    }
    fenderGeo.dispose();

    // ---- 4. Wraparound Swept Windshield (Open-Pillar 3-Sided Glazing) ----
    const wsBaseZ = L.cockpitFrontZ + 0.02 * S;
    const wsTopZ = L.cockpitFrontZ - 0.34 * S;
    const wsTopY = L.gunwaleY + 0.50 * S;
    const wsHalfW = L.halfBeam * 0.80;
    const wsTopHalfW = L.halfBeam * 0.72;
    const wsFrontCenterZ = wsBaseZ + 0.22 * S;
    const wsTopCenterZ = wsTopZ + 0.18 * S;

    const wsFramePts = [
        [-wsHalfW, L.gunwaleY + 0.02 * S, wsBaseZ - 0.62 * S],
        [-wsTopHalfW, wsTopY, wsTopZ - 0.34 * S],
        [-wsTopHalfW * 0.86, wsTopY + 0.03 * S, wsTopZ],
        [0, wsTopY + 0.05 * S, wsTopCenterZ],
        [wsTopHalfW * 0.86, wsTopY + 0.03 * S, wsTopZ],
        [wsTopHalfW, wsTopY, wsTopZ - 0.34 * S],
        [wsHalfW, L.gunwaleY + 0.02 * S, wsBaseZ - 0.62 * S]
    ];
    const wsTopFrameGeo = makeTaperedTube(wsFramePts, 0.024 * S, 24, 8);
    chassisPivot.add(markNamedPart(makeMesh('windshield_frame', wsTopFrameGeo, matTrim)));
    wsTopFrameGeo.dispose();

    // Windshield mullions & tilted glass panes
    makeStrutBetween('ws_mullion_l', [wsHalfW * 0.88, L.gunwaleY + 0.03 * S, wsBaseZ], wsFramePts[4], 0.020 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('ws_mullion_r', [-wsHalfW * 0.88, L.gunwaleY + 0.03 * S, wsBaseZ], wsFramePts[2], 0.020 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('ws_mullion_c', [0, L.foredeckY + 0.02 * S, wsFrontCenterZ], wsFramePts[3], 0.018 * S, matTrim, { parent: chassisPivot });

    const wsTiltX = Math.atan2(wsBaseZ - wsTopZ, wsTopY - L.gunwaleY);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const frontPane = makeMesh(`ws_glass_front_${tag}`, makeRoundedBox(wsHalfW * 0.88, 0.56 * S, 0.022 * S, 0.006 * S, 1, 2.4), matGlass, false);
        frontPane.position.set(sgn * wsHalfW * 0.44, L.gunwaleY + 0.27 * S, (wsBaseZ + wsTopZ) * 0.5 + 0.08 * S);
        frontPane.rotation.set(-wsTiltX, sgn * -0.18, 0);
        frontPane.userData.aoOccluder = false;

        const sidePane = makeMesh(`ws_glass_side_${tag}`, makeRoundedBox(0.022 * S, 0.44 * S, 0.54 * S, 0.006 * S, 1, 2.4), matGlass, false);
        sidePane.position.set(sgn * (wsHalfW - 0.04 * S), L.gunwaleY + 0.24 * S, wsBaseZ - 0.30 * S);
        sidePane.rotation.z = sgn * 0.14;
        sidePane.userData.aoOccluder = false;
        chassisPivot.add(frontPane, sidePane);
    }

    // ---- 5. Helm Console, 512px Chartplotter, Steering Wheel & Marine Seating ----
    const helmX = -0.34 * S;
    const helmZ = L.cockpitFrontZ - 0.22 * S;
    const helmBody = markNamedPart(makeMesh('helm_console_body', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.64 * S, 0.54 * S, 0.04 * S, 2, 2.4)), matHull));
    helmBody.position.set(helmX, L.cockpitFloorY + 0.32 * S, helmZ);
    const helmVisor = makeMesh('helm_dash_visor', makeRoundedBox(0.72 * S, 0.18 * S, 0.26 * S, 0.025 * S, 2, 2.4), matTrim);
    helmVisor.position.set(helmX, L.cockpitFloorY + 0.65 * S, helmZ + 0.04 * S);
    const dashPanel = makeMesh('helm_dash_panel', makeRoundedBox(0.62 * S, 0.24 * S, 0.04 * S, 0.010 * S, 1, 2.4), matTrim);
    dashPanel.position.set(helmX, L.cockpitFloorY + 0.58 * S, helmZ - 0.22 * S);
    dashPanel.rotation.x = 0.32;
    chassisPivot.add(helmBody, helmVisor, dashPanel);

    mountSurfaceDecal('helm_dash_display', dashPanel, matDashDecal, [0.56 * S, 0.20 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: dashPanel
    });

    // Articulated marine steering wheel
    const wheelPivot = markNamedPart(mountPivotAtLocal('helm_wheel_pivot', chassisPivot, [helmX, L.cockpitFloorY + 0.48 * S, helmZ - 0.34 * S], {
        role: 'steering_wheel', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const wheelOffset = makeOffsetGroup(wheelPivot, 'helm_wheel_offset', { rot: [0.32, 0, 0] });
    const wheelRim = makeMesh('helm_wheel_rim', new THREE.TorusGeometry(0.18 * S, 0.018 * S, 8, 20), matChrome);
    const wheelHub = makeMesh('helm_wheel_hub', makeRoundedBox(0.08 * S, 0.08 * S, 0.09 * S, 0.02 * S, 1, 2.5), matTrim);
    wheelOffset.add(wheelRim, wheelHub);
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2;
        makeStrutBetween(`wheel_spoke_${i}`, [0, 0, 0], [Math.cos(ang) * 0.175 * S, Math.sin(ang) * 0.175 * S, 0], 0.010 * S, matChrome, { parent: wheelOffset });
    }

    // Twin throttle binnacle on starboard side of helm
    const throttleBase = makeMesh('throttle_binnacle', makeRoundedBox(0.10 * S, 0.12 * S, 0.16 * S, 0.018 * S, 1, 2.4), matChrome);
    throttleBase.position.set(helmX - 0.40 * S, L.cockpitFloorY + 0.56 * S, helmZ - 0.14 * S);
    makeStrutBetween('throttle_lever_1', [helmX - 0.38 * S, L.cockpitFloorY + 0.60 * S, helmZ - 0.14 * S], [helmX - 0.38 * S, L.cockpitFloorY + 0.74 * S, helmZ - 0.06 * S], 0.010 * S, matChrome, { parent: chassisPivot });
    makeStrutBetween('throttle_lever_2', [helmX - 0.42 * S, L.cockpitFloorY + 0.60 * S, helmZ - 0.14 * S], [helmX - 0.42 * S, L.cockpitFloorY + 0.74 * S, helmZ - 0.06 * S], 0.010 * S, matChrome, { parent: chassisPivot });
    const throttleKnob = makeMesh('throttle_knob', makeRoundedBox(0.09 * S, 0.032 * S, 0.032 * S, 0.010 * S, 1, 2.4), matStripe);
    throttleKnob.position.set(helmX - 0.40 * S, L.cockpitFloorY + 0.75 * S, helmZ - 0.055 * S);
    chassisPivot.add(throttleBase, throttleKnob);

    // Captain & co-pilot bolstered marine bucket seats
    const seatZ = helmZ - 0.68 * S;
    for (const [tag, sx] of [['r', helmX], ['l', 0.42 * S]]) {
        const ped = makeMesh(`seat_pedestal_${tag}`, makeRoundedBox(0.14 * S, 0.30 * S, 0.14 * S, 0.025 * S, 1, 2.4), matChrome);
        ped.position.set(sx, L.cockpitFloorY + 0.16 * S, seatZ);
        const cushion = makeMesh(`seat_cushion_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.13 * S, 0.48 * S, 0.035 * S, 2, 2.4)), matSeat);
        cushion.position.set(sx, L.cockpitFloorY + 0.36 * S, seatZ);
        const backrest = makeMesh(`seat_back_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.56 * S, 0.13 * S, 0.035 * S, 2, 2.4)), matSeat);
        backrest.position.set(sx, L.cockpitFloorY + 0.64 * S, seatZ - 0.21 * S);
        backrest.rotation.x = -0.14;
        const stripeTrim = makeMesh(`seat_bolster_${tag}`, makeRoundedBox(0.32 * S, 0.12 * S, 0.14 * S, 0.02 * S, 1, 2.4), matStripe);
        stripeTrim.position.set(sx, L.cockpitFloorY + 0.84 * S, seatZ - 0.24 * S);
        chassisPivot.add(ped, cushion, backrest, stripeTrim);
    }

    // Aft stern bench seat across cockpit rear bulkhead
    const aftBase = makeMesh('aft_bench_base', makeRoundedBox(L.halfBeam * 1.44, 0.32 * S, 0.44 * S, 0.025 * S, 2, 2.4), matHull);
    aftBase.position.set(0, L.cockpitFloorY + 0.17 * S, L.cockpitRearZ + 0.24 * S);
    const aftCushion = makeMesh('aft_bench_cushion', bakeConvexEdgeHighlight(makeRoundedBox(L.halfBeam * 1.42, 0.11 * S, 0.44 * S, 0.032 * S, 2, 2.4)), matSeat);
    aftCushion.position.set(0, L.cockpitFloorY + 0.38 * S, L.cockpitRearZ + 0.24 * S);
    const aftBack = makeMesh('aft_bench_back', bakeConvexEdgeHighlight(makeRoundedBox(L.halfBeam * 1.42, 0.34 * S, 0.12 * S, 0.032 * S, 2, 2.4)), matSeat);
    aftBack.position.set(0, L.cockpitFloorY + 0.56 * S, L.cockpitRearZ + 0.06 * S);
    chassisPivot.add(aftBase, aftCushion, aftBack);

    // Asymmetric port (+X) Coast Guard lifebuoy ring mounted on inner gunwale
    const buoyGroup = makeGroup('lifebuoy_assembly');
    buoyGroup.position.set(L.halfBeam * 0.72, L.gunwaleY - 0.16 * S, -0.78 * S);
    buoyGroup.rotation.set(0.08, Math.PI * 0.5, 0);
    const buoyRing = makeMesh('lifebuoy_ring', new THREE.TorusGeometry(L.rBuoy, 0.055 * S, 10, 20), matBuoy);
    buoyGroup.add(buoyRing);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const band = makeMesh(`lifebuoy_band_${i}`, makeRoundedBox(0.09 * S, 0.125 * S, 0.125 * S, 0.015 * S, 1, 2.4), matHull);
        band.position.set(Math.cos(a) * L.rBuoy, Math.sin(a) * L.rBuoy, 0);
        band.rotation.z = a;
        buoyGroup.add(band);
    }
    chassisPivot.add(buoyGroup);

    // ---- 6. Twin Articulated Outboard Motors & Spinning 3-Blade Propellers ----
    const torpedoGeo = makeLatheProfile([
        [0, -0.22 * S], [0.058 * S, -0.18 * S], [0.072 * S, -0.02 * S],
        [0.062 * S, 0.18 * S], [0.028 * S, 0.26 * S], [0, 0.28 * S]
    ], 12);
    torpedoGeo.rotateX(Math.PI * 0.5);

    const bladeGeo = makeBeveledExtrude([
        [0.0, 0.0], [0.042 * S, 0.03 * S], [0.064 * S, 0.11 * S],
        [0.036 * S, L.rProp], [-0.020 * S, L.rProp * 0.92], [-0.026 * S, 0.04 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S });

    for (const [idx, side] of [['1', 'l'], ['2', 'r']]) {
        const sgn = side === 'l' ? 1 : -1;
        const ox = sgn * L.outboardSpacing;
        // Transom mounting clamp & hydraulic trim cylinder bridging hull to outboard
        const clampBracket = makeMesh(`outboard_clamp_${side}`, makeRoundedBox(0.22 * S, 0.26 * S, 0.16 * S, 0.018 * S, 1, 2.4), matTrim);
        clampBracket.position.set(ox, 0.66 * S, -L.halfL - 0.04 * S);
        chassisPivot.add(clampBracket);

        const obPivot = markNamedPart(mountPivotAtLocal(`outboard_${side}_pivot`, chassisPivot, [ox, 0.66 * S, L.outboardZ], {
            role: 'rudder_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
        }));
        const cowl = makeMesh(`outboard_cowl_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.44 * S, 0.52 * S, 0.055 * S, 2, 2.3)), matOutboard);
        cowl.position.set(0, 0.28 * S, -0.08 * S);
        const cowlStripe = makeMesh(`outboard_stripe_${side}`, makeRoundedBox(0.335 * S, 0.09 * S, 0.44 * S, 0.016 * S, 1, 2.4), matStripe);
        cowlStripe.position.set(0, 0.34 * S, -0.08 * S);
        const cowlVent = makeMesh(`outboard_vent_${side}`, makeRecessedPanel(0.20 * S, 0.10 * S, 0.06 * S, 0.016 * S, 0.025 * S, 0.006 * S), matTrim);
        cowlVent.rotation.y = Math.PI;
        cowlVent.position.set(0, 0.36 * S, -0.33 * S);
        const midLeg = makeMesh(`outboard_leg_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.52 * S, 0.24 * S, 0.024 * S, 2, 2.5)), matOutboard);
        midLeg.position.set(0, -0.18 * S, -0.04 * S);
        const cavPlate = makeMesh(`outboard_cav_plate_${side}`, makeRoundedBox(0.28 * S, 0.026 * S, 0.34 * S, 0.008 * S, 1, 2.4), matOutboard);
        cavPlate.position.set(0, -0.34 * S, -0.06 * S);
        const gearcase = makeMesh(`outboard_gearcase_${side}`, torpedoGeo, matOutboard);
        gearcase.position.set(0, -0.48 * S, -0.04 * S);
        const skeg = makeMesh(`outboard_skeg_${side}`, makeRoundedBox(0.026 * S, 0.18 * S, 0.20 * S, 0.008 * S, 1, 2.4), matOutboard);
        skeg.position.set(0, -0.58 * S, -0.06 * S);
        obPivot.add(cowl, cowlStripe, cowlVent, midLeg, cavPlate, gearcase, skeg);

        // Spinning 3-blade bronze/stainless propeller
        const propPivot = markNamedPart(mountPivotAtLocal(`propeller_${side}_pivot`, obPivot, [0, -0.48 * S, -0.25 * S], {
            role: 'rotor_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 420, spinAxis: 'z' }
        }));
        const propHub = makeMesh(`prop_hub_${side}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.11 * S, 0.024 * S, 1, 2.5), matBrass);
        propPivot.add(propHub);
        for (let b = 0; b < 3; b++) {
            const bWrap = makeGroup(`prop_blade_wrap_${side}_${b}`);
            bWrap.rotation.z = (b / 3) * Math.PI * 2;
            const blade = makeMesh(`prop_blade_${side}_${b}`, bladeGeo, matBrass);
            blade.rotation.y = 0.42;
            bWrap.add(blade);
            propPivot.add(bWrap);
        }

        addSocket(`thruster_fx_${idx}`, obPivot, [0, -0.48 * S, -0.36 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    torpedoGeo.dispose();
    bladeGeo.dispose();

    // ---- 7. Optional Swept Targa Radar Arch, Spinning Radar Scanner & Masthead Light ----
    let archGroup = null;
    if (L.hasRadarArch) {
        archGroup = makeGroup('radar_arch_assembly');
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const archPts = [
                [sgn * L.halfBeam * 0.88, L.gunwaleY - 0.02 * S, L.archBaseZ + 0.14 * S],
                [sgn * L.halfBeam * 0.86, L.gunwaleY + 0.56 * S, L.archBaseZ - 0.18 * S],
                [sgn * L.halfBeam * 0.68, L.archTopY - 0.08 * S, L.archBaseZ - 0.42 * S],
                [0, L.archTopY, L.archBaseZ - 0.46 * S]
            ];
            const archTube = makeTaperedTube(archPts, [0.068 * S, 0.062 * S, 0.056 * S, 0.052 * S], 18, 8, { profile: 'd_trim' });
            archGroup.add(makeMesh(`radar_arch_leg_${tag}`, archTube, matHull));
            archTube.dispose();
        }
        const radarPod = makeMesh('radar_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.11 * S, 0.34 * S, 0.024 * S, 2, 2.4)), matTrim);
        radarPod.position.set(0, L.archTopY + 0.06 * S, L.archBaseZ - 0.46 * S);
        archGroup.add(radarPod);

        const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.archTopY + 0.16 * S, L.archBaseZ - 0.46 * S], {
            role: 'radar_spin', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        }));
        const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.085 * S, 0.14 * S, 0.022 * S, 2, 2.4)), matHull);
        const radarBand = makeMesh('radar_scanner_band', makeRoundedBox(0.75 * S, 0.024 * S, 0.145 * S, 0.008 * S, 1, 2.4), matStripe);
        radarPivot.add(radarBar, radarBand);

        // Masthead all-round light & twin deck searchlights
        makeStrutBetween('masthead_post', [0, L.archTopY + 0.04 * S, L.archBaseZ - 0.56 * S], [0, L.archTopY + 0.36 * S, L.archBaseZ - 0.58 * S], 0.015 * S, matChrome, { parent: archGroup });
        const mastLamp = makeMesh('masthead_light', makeRoundedBox(0.075 * S, 0.095 * S, 0.075 * S, 0.022 * S, 1, 2.5), matLight, false);
        mastLamp.position.set(0, L.archTopY + 0.39 * S, L.archBaseZ - 0.58 * S);
        archGroup.add(mastLamp);

        for (const sgn of [-1, 1]) {
            const spotHousing = makeMesh(`searchlight_housing_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.10 * S, 0.12 * S, 0.02 * S, 1, 2.5), matTrim);
            spotHousing.position.set(sgn * 0.44 * S, L.archTopY - 0.04 * S, L.archBaseZ - 0.36 * S);
            const spotLens = makeMesh(`searchlight_lens_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.07 * S, 0.024 * S, 0.01 * S, 1, 2.5), matLight, false);
            spotLens.position.set(sgn * 0.44 * S, L.archTopY - 0.04 * S, L.archBaseZ - 0.295 * S);
            archGroup.add(spotHousing, spotLens);
        }

        // Asymmetric starboard VHF marine whip antenna
        makeStrutBetween('vhf_whip_antenna', [-0.62 * S, L.archTopY - 0.04 * S, L.archBaseZ - 0.42 * S], [-0.66 * S, L.archTopY + 0.68 * S, L.archBaseZ - 0.54 * S], [0.014 * S, 0.005 * S], matChrome, { parent: archGroup });

        chassisPivot.add(archGroup);
    }

    // ---- 8. Standard Sockets & Colliders ----
    addSocket('driver_seat', chassisPivot, [helmX, L.cockpitFloorY + 0.44 * S, seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0.42 * S, L.cockpitFloorY + 0.44 * S, seatZ], [0, 0, 0], { accepts: ['character_driver'] });

    addAutoCollider(chassisPivot, { name: 'col_hull_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (archGroup) {
        addAutoCollider(archGroup, { name: 'col_radar_arch', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            hullLength: Number(L.length.toFixed(4)),
            beamWidth: Number(L.beam.toFixed(4)),
            propellerRadius: Number(L.rProp.toFixed(4))
        }
    });
}