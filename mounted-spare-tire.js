// Asset: mounted_spare_tire | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech | Sub-Archetype: 16A_wheeled_aircraft | rigClass: static_diorama

export const meta = {
    id: 'mounted_spare_tire',
    name: 'Mounted Spare Tire',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.6, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['static_prop'],
    sceneTags: ['vehicle', 'spare_tire', 'mounted_tire', 'offroad', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_sand', options: ['tactical_sand', 'gt_crimson', 'stealth_interceptor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rimStyle: { type: 'select', group: 'structure', default: 'spoke_5', options: ['spoke_5', 'solid_dish'] },
        hasTireCover: { type: 'boolean', group: 'structure', default: false },
        mountingTiltDeg: { type: 'number', group: 'proportion', default: 0.0, min: 0.0, max: 15.0, step: 5.0 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Offroad', values: { colorway: 'tactical_sand', accentColor: '', rimStyle: 'spoke_5', hasTireCover: false, mountingTiltDeg: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Spoke Clean', values: { colorway: 'gt_crimson', accentColor: '', rimStyle: 'spoke_5', hasTireCover: false, mountingTiltDeg: 0.0, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Heavy Dish Covered', values: { colorway: 'tactical_sand', accentColor: '', rimStyle: 'solid_dish', hasTireCover: true, mountingTiltDeg: 10.0, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Interceptor Spec', values: { colorway: 'stealth_interceptor', accentColor: '#00E5FF', rimStyle: 'spoke_5', hasTireCover: false, mountingTiltDeg: 5.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Covered Tilt', values: { colorway: 'gt_crimson', accentColor: '#FF9E2C', rimStyle: 'solid_dish', hasTireCover: true, mountingTiltDeg: 15.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_patrol_cruiser', 'golden_spider_mech', 'golden_city_asphalt_road', 'golden_solar_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_sand', 'gt_crimson', 'stealth_interceptor'], 'tactical_sand');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rimStyle = pick(options.rimStyle, ['spoke_5', 'solid_dish'], 'spoke_5');
    const hasTireCover = options.hasTireCover !== undefined ? Boolean(options.hasTireCover) : false;
    const mountingTiltDeg = clamp(options.mountingTiltDeg, 0.0, 15.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, rimStyle, hasTireCover, mountingTiltDeg, nightMode, scale: S });

    const PALETTES = {
        tactical_sand: { body: '#D4A24C', trim: '#2E333B', metal: '#525964', light: '#FF9E2C' },
        gt_crimson: { body: '#C93B4B', trim: '#1F232A', metal: '#B8C4D0', light: '#FF3B6B' },
        stealth_interceptor: { body: '#3A414A', trim: '#191D24', metal: '#252A34', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_sand;
    const accentHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        rTire: 0.38 * S,
        tireW: 0.26 * S,
        rHub: 0.22 * S,
        bracketW: 0.16 * S,
        bracketH: 0.34 * S,
        bracketDepth: 0.20 * S,
        tiltRad: (mountingTiltDeg * Math.PI) / 180.0
    });

    // PBR Materials
    const matCover = makeMat('mat_tire_cover', 'primary_surface', { color: pal.body, roughness: 0.65, metalness: 0.04, aoAxis: 'radial_y' });
    const matTire = makeMat('mat_tire_rubber', 'secondary_trim', { color: '#1A1D24', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y' });
    const matRim = makeMat('mat_tire_rim', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.90, aoAxis: 'radial_y' });
    const matMount = makeMat('mat_tire_mount', 'secondary_trim', { color: pal.trim, roughness: 0.80, metalness: 0.08, microKind: 'carbon_weave' });
    const matBolt = makeMat('mat_tire_bolt', 'metal_hardware', { color: '#8892A0', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlow = makeMat('mat_tire_glow', 'emissive_core', {
        color: accentHex, roughness: 0.15, metalness: 0.05,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.6 : 0.3,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.3, nightEmissive: accentHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_sand;
        const ax = rHex(applied.accentColor, p.light);
        if (matByName.mat_tire_cover) matByName.mat_tire_cover.color.set(p.body);
        if (matByName.mat_tire_rim) matByName.mat_tire_rim.color.set(p.metal);
        if (matByName.mat_tire_mount) matByName.mat_tire_mount.color.set(p.trim);
        if (matByName.mat_tire_glow) {
            matByName.mat_tire_glow.color.set(ax);
            setDayEmissive(matByName.mat_tire_glow, ax, 0.3);
            setNightEmissive(matByName.mat_tire_glow, ax, 1.6);
        }
    });

    const rootPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'prop_root', order: 'YXZ', axes: ['y']
    }));

    // Step 1: Base Mount Bracket (The structural steel interface that bolts to offroad rigs)
    const basePlate = makeMesh('mount_base', bakeConvexEdgeHighlight(makeRoundedBox(L.bracketW * 1.3, 0.02 * S, L.bracketDepth * 1.3, 0.008 * S, 2, 2.5)), matMount);
    basePlate.position.set(0, 0.01 * S, 0);
    rootPivot.add(basePlate);

    const verticalPost = makeMesh('mount_post', bakeConvexEdgeHighlight(makeRoundedBox(L.bracketW, L.bracketH, L.bracketDepth, 0.012 * S, 2, 2.5)), matMount);
    verticalPost.position.set(0, L.bracketH * 0.5 + 0.01 * S, 0);
    rootPivot.add(verticalPost);

    // Step 2: Hinge/Offset Assembly (Applies Tilt State without pivoting root coordinate frame)
    const tiltOffsetGroup = makeOffsetGroup(rootPivot, 'tire_tilt_offset', {
        rot: [L.tiltRad, 0, 0],
        pos: [0, L.bracketH - 0.04 * S, 0.02 * S]
    });

    // Step 3: Wheel Hub & Tire
    if (hasTireCover) {
        // Sculpted Protective Vinyl Case/Cover with a center glowing accent badge
        const coverProfile = [
            [0, 0],
            [L.rTire * 0.42, 0],
            [L.rTire * 0.45, 0.04 * S],
            [L.rTire * 0.94, 0.05 * S],
            [L.rTire * 0.98, 0.01 * S],
            [L.rTire, -L.tireW * 0.5],
            [L.rTire * 0.95, -L.tireW * 0.51],
            [0, -L.tireW * 0.52]
        ];
        const coverGeo = makeLatheProfile(coverProfile, 24);
        coverGeo.rotateX(Math.PI * 0.5);
        const coverMesh = makeMesh('tire_protective_cover', coverGeo, matCover);
        coverMesh.position.set(0, 0, L.tireW * 0.32);
        tiltOffsetGroup.add(coverMesh);
        coverGeo.dispose();

        // Center Glowing Holographic / Cyber Badge
        const badgeGeo = makeRoundedBox(L.rHub * 0.55, L.rHub * 0.55, 0.012 * S, 0.006 * S, 2, 2.5);
        const badgeMesh = makeMesh('cover_glow_badge', badgeGeo, matGlow, false);
        badgeMesh.position.set(0, 0, L.tireW * 0.32 + 0.045 * S);
        tiltOffsetGroup.add(badgeMesh);
    } else {
        // Raw rugged tread tire with modeled interior alloy rim details
        const tireProfile = [
            [L.rHub, -L.tireW * 0.46],
            [L.rTire * 0.92, -L.tireW * 0.48],
            [L.rTire, -L.tireW * 0.38],
            [L.rTire, L.tireW * 0.38],
            [L.rTire * 0.92, L.tireW * 0.48],
            [L.rHub, L.tireW * 0.46]
        ];
        const tireGeo = makeLatheProfile(tireProfile, 24);
        tireGeo.rotateX(Math.PI * 0.5);
        const tireMesh = makeMesh('spare_tire_rubber', tireGeo, matTire);
        tiltOffsetGroup.add(tireMesh);
        tireGeo.dispose();

        // Alloy Hub Rim Details
        if (rimStyle === 'spoke_5') {
            const centerGeo = makeLatheProfile([
                [0, -L.tireW * 0.1],
                [L.rHub * 0.34, -L.tireW * 0.1],
                [L.rHub * 0.42, 0.01 * S],
                [L.rHub * 0.42, 0.04 * S],
                [0, 0.04 * S]
            ], 16);
            centerGeo.rotateX(Math.PI * 0.5);
            const rimCenter = makeMesh('rim_center_hub', centerGeo, matRim);
            tiltOffsetGroup.add(rimCenter);
            centerGeo.dispose();

            // 5-Spoke Hard-Surface Layout Array
            const spokeGeo = makeRoundedBox(0.045 * S, L.rHub * 0.8, L.tireW * 0.22, 0.008 * S, 2, 2.4);
            spokeGeo.translate(0, L.rHub * 0.4, 0);
            for (let i = 0; i < 5; i++) {
                const angle = (i * 2 * Math.PI) / 5;
                const spoke = makeMesh(`rim_spoke_${i}`, spokeGeo.clone(), matRim);
                spoke.rotation.z = angle;
                tiltOffsetGroup.add(spoke);
            }
            spokeGeo.dispose();

            // Rugged Mounting Center Lug Nuts
            const lugGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.016 * S, 0.016 * S], [0.012 * S, 0.03 * S], [0, 0.03 * S]], 6);
            lugGeo.rotateX(Math.PI * 0.5);
            for (let i = 0; i < 5; i++) {
                const angle = (i * 2 * Math.PI) / 5;
                const lug = makeMesh(`lug_nut_${i}`, lugGeo.clone(), matBolt);
                lug.position.set(Math.cos(angle) * L.rHub * 0.22, Math.sin(angle) * L.rHub * 0.22, 0.032 * S);
                tiltOffsetGroup.add(lug);
            }
            lugGeo.dispose();
        } else {
            // solid_dish style (industrial, high-armor vehicle spec)
            const dishGeo = makeLatheProfile([
                [0, -L.tireW * 0.2],
                [L.rHub * 0.18, -L.tireW * 0.2],
                [L.rHub * 0.24, -L.tireW * 0.1],
                [L.rHub * 0.88, 0.01 * S],
                [L.rHub * 0.94, -L.tireW * 0.15],
                [L.rHub, -L.tireW * 0.15]
            ], 20);
            dishGeo.rotateX(Math.PI * 0.5);
            const dishMesh = makeMesh('solid_dish_rim', dishGeo, matRim);
            tiltOffsetGroup.add(dishMesh);
            dishGeo.dispose();
        }
    }

    addSocket('mounting_bracket', rootPivot, [0, 0.02 * S, 0], [0, 0, 0], { accepts: ['accessory_mount_chassis'] });
    addAutoCollider(rootPivot, { name: 'col_mounted_spare_tire', type: 'box', parentNode: rootPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { tireRadius: Number(L.rTire.toFixed(4)), tireWidth: Number(L.tireW.toFixed(4)), centerHeight: Number((L.bracketH - 0.04 * S).toFixed(4)) }
    });
}