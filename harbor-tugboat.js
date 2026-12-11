// Asset: harbor_tugboat | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Root Chassis Tree

export const meta = {
    id: 'harbor_tugboat',
    name: 'Harbor Tugboat',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'tow_vessel'],
    sceneTags: ['tugboat', 'ship', 'harbor', 'maritime', 'port', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_red', options: ['harbor_red', 'coast_guard_orange', 'navy_workboat'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.4, step: 0.3 },
        hasAftTowWinch: { type: 'boolean', group: 'structure', default: true },
        hasRadarMast: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harbor Red Tug', values: { colorway: 'harbor_red', accentColor: '', hullLength: 6.4, hasAftTowWinch: true, hasRadarMast: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Utility Boat', values: { colorway: 'navy_workboat', accentColor: '', hullLength: 5.6, hasAftTowWinch: false, hasRadarMast: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Rescue Tug', values: { colorway: 'coast_guard_orange', accentColor: '', hullLength: 7.4, hasAftTowWinch: true, hasRadarMast: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Harbor Patrol', values: { colorway: 'harbor_red', accentColor: '#FFCE73', hullLength: 6.7, hasAftTowWinch: true, hasRadarMast: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Bridge River Tug', values: { colorway: 'coast_guard_orange', accentColor: '#00E5FF', hullLength: 6.1, hasAftTowWinch: true, hasRadarMast: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['container_gantry_crane', 'harbor_cargo_barge', 'port_lighthouse_beacon', 'dockyard_forklift'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_red', 'coast_guard_orange', 'navy_workboat'], 'harbor_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 5.6, 7.4, 6.4);
    const hasAftTowWinch = options.hasAftTowWinch !== undefined ? Boolean(options.hasAftTowWinch) : true;
    const hasRadarMast = options.hasRadarMast !== undefined ? Boolean(options.hasRadarMast) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasAftTowWinch, hasRadarMast, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harbor_red: { hull: '#B8323A', cabin: '#F2ECE1', funnelBand: '#D4A24C', trim: '#252B33', light: '#FFCE73' },
        coast_guard_orange: { hull: '#D95D24', cabin: '#F7F5F0', funnelBand: '#2B5B84', trim: '#242A32', light: '#FFE08A' },
        navy_workboat: { hull: '#2C4A6E', cabin: '#E8EDF2', funnelBand: '#C93B4B', trim: '#1F242B', light: '#9BE8FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_red;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        hullL: hullLength * S,
        halfL: hullLength * 0.5 * S,
        beamW: 2.86 * S,
        halfW: 1.43 * S,
        keelY: 0.14 * S,
        deckY: 1.18 * S,
        bulwarkH: 0.36 * S,
        bulwarkTopY: 1.54 * S,
        cabinW: 1.88 * S,
        cabinH: 0.92 * S,
        cabinL: 2.28 * S,
        cabinCenterZ: 0.18 * S,
        bridgeW: 1.56 * S,
        bridgeH: 0.96 * S,
        bridgeL: 1.44 * S,
        bridgeCenterZ: 0.42 * S,
        bridgeFloorY: 2.10 * S,
        bridgeRoofY: 3.06 * S,
        funnelZ: -0.66 * S,
        funnelBaseY: 2.08 * S,
        funnelH: 1.42 * S,
        rProp: 0.24 * S,
        rFender: 0.22 * S,
        rPorthole: 0.13 * S,
        rWinch: 0.22 * S,
        hasAftTowWinch,
        hasRadarMast
    });

    const matHull = makeMat('mat_tug_hull', 'primary_surface', { color: pal.hull, roughness: 0.42, metalness: 0.10, microKind: 'panel_lines' });
    const matCabin = makeMat('mat_tug_cabin', 'primary_surface', { color: pal.cabin, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines' });
    const matBand = makeMat('mat_tug_band', 'secondary_trim', { color: pal.funnelBand, roughness: 0.38, metalness: 0.12 });
    const matDeck = makeMat('mat_tug_deck', 'wood_natural', { color: '#6E543C', roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matRubber = makeMat('mat_tug_rubber', 'secondary_trim', { color: '#22262D', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matSteel = makeMat('mat_tug_steel', 'metal_hardware', { color: '#3A424D', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_tug_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matRope = makeMat('mat_tug_rope', 'cloth_accent', { color: '#C9A875', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matLifeRing = makeMat('mat_tug_lifering', 'cloth_accent', { color: '#F26419', roughness: 0.48, metalness: 0.04 });
    const matGlass = makeMat('mat_tug_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.09, metalness: 0.14, transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false });
    const matLightWarm = makeMat('mat_tug_light_warm', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_tug_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_tug_nav_stbd', 'emissive_core', {
        color: '#2EE66B', roughness: 0.14, metalness: 0.05,
        emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.24, nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalHullSign = makeCanvasDecal('decal_tug_hull_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2ECE1';
        ctx.font = 'bold 112px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TUG-07', w * 0.56, h * 0.50, w * 0.72);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(w * 0.15, h * 0.50, h * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.15, h * 0.28);
        ctx.lineTo(w * 0.15, h * 0.72);
        ctx.moveTo(w * 0.08, h * 0.42);
        ctx.lineTo(w * 0.22, h * 0.42);
        ctx.stroke();
    }, { width: 512, height: 192, roughness: 0.45, metalness: 0.05 });

    const decalSternSign = makeCanvasDecal('decal_tug_stern_name', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252B33';
        ctx.fillRect(16, 20, w - 32, h - 40);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 28, w - 48, h - 56);
        ctx.fillStyle = '#F2ECE1';
        ctx.font = 'bold 68px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HARBOR TUG 07', w * 0.5, h * 0.52, w - 76);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.08 });

    const decalHelmScreen = makeCanvasDecal('decal_tug_helm_radar', (ctx, w, h) => {
        ctx.fillStyle = '#0D1E26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#24E5A8';
        ctx.lineWidth = 6;
        for (const r of [0.14, 0.26, 0.38]) {
            ctx.beginPath();
            ctx.arc(w * 0.30, h * 0.52, h * r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.52);
        ctx.lineTo(w * 0.44, h * 0.26);
        ctx.stroke();
        ctx.fillStyle = '#FFCE73';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('RPM 1420', w * 0.56, h * 0.36, w * 0.38);
        ctx.fillStyle = '#24E5A8';
        ctx.fillText('HDG 048', w * 0.56, h * 0.62, w * 0.38);
        ctx.fillText('DEPTH 14M', w * 0.56, h * 0.84, w * 0.38);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.20, metalness: 0.05,
        dayEmissive: '#1AD69C', dayEmissiveIntensity: 0.28, nightEmissive: '#24E5A8', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_red;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_tug_hull) matByName.mat_tug_hull.color.set(p.hull);
        if (matByName.mat_tug_cabin) matByName.mat_tug_cabin.color.set(p.cabin);
        if (matByName.mat_tug_band) matByName.mat_tug_band.color.set(p.funnelBand);
        if (matByName.mat_tug_light_warm) {
            matByName.mat_tug_light_warm.color.set(lx);
            setDayEmissive(matByName.mat_tug_light_warm, lx, 0.28);
            setNightEmissive(matByName.mat_tug_light_warm, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const makeHullRing = (hw, topY, chineY, keelY, cw, kw) => [
        [0, keelY],
        [kw, keelY + 0.05 * S],
        [cw, chineY],
        [hw, topY - 0.16 * S],
        [hw * 0.96, topY],
        [0, topY],
        [-hw * 0.96, topY],
        [-hw, topY - 0.16 * S],
        [-cw, chineY],
        [-kw, keelY + 0.05 * S]
    ];

    const hullPts = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.72],
        [0, 0, -L.halfL * 0.30],
        [0, 0, L.halfL * 0.18],
        [0, 0, L.halfL * 0.58],
        [0, 0, L.halfL * 0.86],
        [0, 0, L.halfL]
    ];
    const hullStations = [
        { t: 0.00, profile: makeHullRing(L.halfW * 0.58, L.deckY + 0.02 * S, L.keelY + 0.44 * S, L.keelY + 0.26 * S, L.halfW * 0.46, L.halfW * 0.18) },
        { t: 0.14, profile: makeHullRing(L.halfW * 0.88, L.deckY, L.keelY + 0.28 * S, L.keelY + 0.06 * S, L.halfW * 0.76, L.halfW * 0.34) },
        { t: 0.35, profile: makeHullRing(L.halfW, L.deckY, L.keelY + 0.24 * S, L.keelY, L.halfW * 0.88, L.halfW * 0.42) },
        { t: 0.59, profile: makeHullRing(L.halfW, L.deckY + 0.02 * S, L.keelY + 0.24 * S, L.keelY, L.halfW * 0.88, L.halfW * 0.40) },
        { t: 0.79, profile: makeHullRing(L.halfW * 0.84, L.deckY + 0.08 * S, L.keelY + 0.30 * S, L.keelY + 0.04 * S, L.halfW * 0.68, L.halfW * 0.26) },
        { t: 0.93, profile: makeHullRing(L.halfW * 0.46, L.deckY + 0.16 * S, L.keelY + 0.40 * S, L.keelY + 0.18 * S, L.halfW * 0.34, L.halfW * 0.12) },
        { t: 1.00, profile: makeHullRing(L.halfW * 0.16, L.deckY + 0.20 * S, L.keelY + 0.52 * S, L.keelY + 0.36 * S, L.halfW * 0.11, L.halfW * 0.04) }
    ];
    const hullGeo = makeLoftSurface(hullPts, hullStations, { tubularSeg: 26, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const hullMesh = markNamedPart(makeMesh('tug_hull_main', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const keelSkeg = makeMesh('tug_keel_skeg', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.30 * S, L.hullL * 0.74, 0.04 * S, 2, 2.4)), matSteel);
    keelSkeg.position.set(0, 0.15 * S, -0.10 * S);
    chassisPivot.add(keelSkeg);

    const deckMesh = makeMesh('tug_main_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.86, 0.08 * S, L.hullL * 0.82, 0.02 * S, 2, 2.5)), matDeck);
    deckMesh.position.set(0, L.deckY + 0.02 * S, -0.04 * S);
    chassisPivot.add(deckMesh);

    const bulwarkSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.bulwarkH, L.hullL * 0.68, 0.024 * S, 2, 2.4));
    const bulwarkCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.06 * S, L.hullL * 0.69, 0.018 * S, 2, 2.5));
    const rubRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.13 * S, L.hullL * 0.70, 0.032 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bw = makeMesh(`bulwark_wall_${tag}`, bulwarkSideGeo, matHull);
        bw.position.set(sgn * (L.halfW - 0.12 * S), L.deckY + L.bulwarkH * 0.48, -0.08 * S);
        const cap = makeMesh(`bulwark_cap_${tag}`, bulwarkCapGeo, matCabin);
        cap.position.set(sgn * (L.halfW - 0.12 * S), L.bulwarkTopY + 0.01 * S, -0.08 * S);
        const rail = makeMesh(`sheer_rub_rail_${tag}`, rubRailGeo, matRubber);
        rail.position.set(sgn * (L.halfW + 0.01 * S), L.deckY - 0.06 * S, -0.08 * S);
        chassisPivot.add(bw, cap, rail);
    }
    bulwarkSideGeo.dispose();
    bulwarkCapGeo.dispose();
    rubRailGeo.dispose();

    const sternBulwark = makeMesh('bulwark_stern', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.62, L.bulwarkH * 0.92, 0.12 * S, 0.026 * S, 2, 2.4)), matHull);
    sternBulwark.position.set(0, L.deckY + L.bulwarkH * 0.44, -L.halfL + 0.24 * S);
    const bowBulwark = makeMesh('bulwark_bow_coaming', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.56, L.bulwarkH * 1.12, 0.62 * S, 0.12 * S, 2, 2.3)), matHull);
    bowBulwark.position.set(0, L.deckY + L.bulwarkH * 0.56, L.halfL - 0.58 * S);
    chassisPivot.add(sternBulwark, bowBulwark);

    const bowFenderPts = [
        [-L.halfW * 0.58, L.deckY + 0.06 * S, L.halfL - 0.66 * S],
        [-L.halfW * 0.34, L.deckY + 0.14 * S, L.halfL - 0.18 * S],
        [0, L.deckY + 0.18 * S, L.halfL + 0.04 * S],
        [L.halfW * 0.34, L.deckY + 0.14 * S, L.halfL - 0.18 * S],
        [L.halfW * 0.58, L.deckY + 0.06 * S, L.halfL - 0.66 * S]
    ];
    const bowFender = markNamedPart(makeMesh('bow_rubber_fender', makeTaperedTube(bowFenderPts, 0.17 * S, 18, 10), matRubber));
    chassisPivot.add(bowFender);

    const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.72 * S, 0.24 * S, 0.045 * S, 2, 2.3));
    for (const sgn of [-1, 1]) {
        const knee = makeMesh(`bow_push_knee_${sgn > 0 ? 'l' : 'r'}`, kneeGeo, matRubber);
        knee.position.set(sgn * 0.34 * S, L.deckY + 0.18 * S, L.halfL - 0.12 * S);
        chassisPivot.add(knee);
    }
    kneeGeo.dispose();

    const tireGeo = new THREE.TorusGeometry(L.rFender, 0.085 * S, 8, 16);
    tireGeo.rotateY(Math.PI * 0.5);
    const tireZs = [-L.halfL * 0.44, -L.halfL * 0.06, L.halfL * 0.32];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, zPos] of tireZs.entries()) {
            const tire = makeMesh(`side_fender_${tag}_${idx + 1}`, tireGeo, matRubber);
            tire.position.set(sgn * (L.halfW + 0.04 * S), L.deckY - 0.28 * S, zPos);
            chassisPivot.add(tire);
            makeStrutBetween(
                `fender_strap_${tag}_${idx + 1}`,
                [sgn * (L.halfW - 0.06 * S), L.bulwarkTopY - 0.04 * S, zPos],
                [sgn * (L.halfW + 0.04 * S), L.deckY - 0.14 * S, zPos],
                0.022 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot }
            );
        }
    }
    tireGeo.dispose();

    const nozzleGeo = makeLatheProfile([
        [L.rProp + 0.04 * S, -0.14 * S],
        [L.rProp + 0.09 * S, -0.12 * S],
        [L.rProp + 0.09 * S, 0.12 * S],
        [L.rProp + 0.04 * S, 0.14 * S],
        [L.rProp + 0.03 * S, 0.0],
        [L.rProp + 0.04 * S, -0.14 * S]
    ], 16);
    nozzleGeo.rotateX(Math.PI * 0.5);
    const kortNozzle = makeMesh('kort_propeller_nozzle', nozzleGeo, matSteel);
    kortNozzle.position.set(0, 0.30 * S, -L.halfL + 0.62 * S);
    chassisPivot.add(kortNozzle);
    nozzleGeo.dispose();

    const propellerPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', chassisPivot, [0, 0.30 * S, -L.halfL + 0.62 * S], {
        role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 120, spinAxis: 'z' }
    }));
    const propHubGeo = makeLatheProfile([[0, -0.10 * S], [0.065 * S, -0.06 * S], [0.072 * S, 0.08 * S], [0, 0.11 * S]], 12);
    propHubGeo.rotateX(Math.PI * 0.5);
    propellerPivot.add(makeMesh('propeller_hub', propHubGeo, matBrass));
    propHubGeo.dispose();
    const bladeGeo = makeRoundedBox(0.08 * S, L.rProp * 0.84, 0.024 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const bHost = makeOffsetGroup(propellerPivot, `prop_blade_grp_${i + 1}`, { rot: [0, 0, ang] });
        const blade = makeMesh(`propeller_blade_${i + 1}`, bladeGeo, matBrass);
        blade.position.set(0, L.rProp * 0.44, 0);
        blade.rotation.y = 0.42;
        bHost.add(blade);
    }
    bladeGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, 0.34 * S, -L.halfL + 0.28 * S], {
        role: 'rudder_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderBlade = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.07 * S, 0.44 * S, 0.34 * S, 0.02 * S, 2, 2.4)), matHull);
    rudderBlade.position.set(0, -0.02 * S, -0.10 * S);
    rudderPivot.add(rudderBlade);
    makeStrutBetween('rudder_stock', [0, 0.14 * S, 0], [0, 0.58 * S, 0], 0.036 * S, matSteel, { embed: 0.03 * S, parent: rudderPivot });

    const deckhouse = markNamedPart(makeMesh('tug_deckhouse', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, L.cabinH, L.cabinL, 0.08 * S, 2, 2.35)), matCabin));
    deckhouse.position.set(0, L.deckY + L.cabinH * 0.5 - 0.02 * S, L.cabinCenterZ);
    chassisPivot.add(deckhouse);

    const cabinRoofTrim = makeMesh('deckhouse_roof_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.12 * S, 0.08 * S, L.cabinL + 0.12 * S, 0.024 * S, 2, 2.4)), matBand);
    cabinRoofTrim.position.set(0, L.bridgeFloorY - 0.01 * S, L.cabinCenterZ);
    chassisPivot.add(cabinRoofTrim);

    const doorAlcove = makeMesh('cabin_door_alcove_l', makeRecessedPanel(0.18 * S, 0.78 * S, 0.58 * S, 0.055 * S, 0.14 * S, 0.014 * S, { upAxis: '+x' }), matSteel);
    doorAlcove.position.set(L.cabinW * 0.5 - 0.06 * S, L.deckY + 0.44 * S, L.cabinCenterZ + 0.34 * S);
    chassisPivot.add(doorAlcove);

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', chassisPivot, [L.cabinW * 0.5 + 0.02 * S, L.deckY + 0.44 * S, L.cabinCenterZ + 0.60 * S], {
        role: 'cabin_door', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-85, 0] }
    }));
    const doorLeaf = makeMesh('cabin_door_leaf_l', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.70 * S, 0.48 * S, 0.014 * S, 2, 2.5)), matHull);
    doorLeaf.position.set(0, 0, -0.25 * S);
    const doorHandle = makeMesh('cabin_door_handle_l', makeRoundedBox(0.045 * S, 0.03 * S, 0.10 * S, 0.008 * S, 1, 2.5), matBrass);
    doorHandle.position.set(0.032 * S, -0.04 * S, -0.42 * S);
    doorPivot.add(doorLeaf, doorHandle);

    const louverPanel = makeMesh('cabin_vent_louver_r', makeRecessedPanel(0.10 * S, 0.46 * S, 0.64 * S, 0.04 * S, 0.05 * S, 0.012 * S, { upAxis: '-x' }), matSteel);
    louverPanel.position.set(-L.cabinW * 0.5 + 0.02 * S, L.deckY + 0.50 * S, L.cabinCenterZ - 0.24 * S);
    chassisPivot.add(louverPanel);

    const portholeRingGeo = new THREE.TorusGeometry(L.rPorthole, 0.026 * S, 8, 16);
    portholeRingGeo.rotateY(Math.PI * 0.5);
    const portholeGlassGeo = makeLatheProfile([[0, -0.012 * S], [L.rPorthole * 0.88, -0.012 * S], [L.rPorthole * 0.88, 0.012 * S], [0, 0.012 * S]], 14);
    portholeGlassGeo.rotateZ(Math.PI * 0.5);
    const portholeCoords = [
        [1, L.cabinCenterZ - 0.52 * S],
        [-1, L.cabinCenterZ + 0.54 * S],
        [-1, L.cabinCenterZ + 0.14 * S]
    ];
    for (const [idx, [sgn, zPos]] of portholeCoords.entries()) {
        const ring = makeMesh(`porthole_ring_${idx + 1}`, portholeRingGeo, matBrass);
        ring.position.set(sgn * (L.cabinW * 0.5 + 0.012 * S), L.deckY + 0.58 * S, zPos);
        const glass = makeMesh(`porthole_glass_${idx + 1}`, portholeGlassGeo, matGlass, false);
        glass.userData.aoOccluder = false;
        glass.position.set(sgn * (L.cabinW * 0.5 + 0.008 * S), L.deckY + 0.58 * S, zPos);
        chassisPivot.add(ring, glass);
    }
    portholeRingGeo.dispose();
    portholeGlassGeo.dispose();

    const lifeRing = markNamedPart(makeMesh('starboard_lifering', new THREE.TorusGeometry(0.24 * S, 0.068 * S, 10, 18), matLifeRing));
    lifeRing.rotation.y = Math.PI * 0.5;
    lifeRing.position.set(-L.cabinW * 0.5 - 0.068 * S, L.deckY + 0.56 * S, L.cabinCenterZ - 0.78 * S);
    chassisPivot.add(lifeRing);

    const bridgeBase = makeMesh('wheelhouse_coaming', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, 0.34 * S, L.bridgeL, 0.05 * S, 2, 2.4)), matCabin);
    bridgeBase.position.set(0, L.bridgeFloorY + 0.16 * S, L.bridgeCenterZ);
    const bridgeRoof = markNamedPart(makeMesh('wheelhouse_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.18 * S, 0.10 * S, L.bridgeL + 0.24 * S, 0.03 * S, 2, 2.4)), matCabin));
    bridgeRoof.position.set(0, L.bridgeRoofY + 0.03 * S, L.bridgeCenterZ + 0.04 * S);
    const bridgeVisor = makeMesh('wheelhouse_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.16 * S, 0.05 * S, 0.28 * S, 0.014 * S, 2, 2.5)), matHull);
    bridgeVisor.position.set(0, L.bridgeRoofY - 0.01 * S, L.bridgeCenterZ + L.bridgeL * 0.5 + 0.14 * S);
    bridgeVisor.rotation.x = 0.24;
    chassisPivot.add(bridgeBase, bridgeRoof, bridgeVisor);

    const winY0 = L.bridgeFloorY + 0.30 * S;
    const winY1 = L.bridgeRoofY + 0.02 * S;
    const bx = L.bridgeW * 0.47;
    const bzF = L.bridgeCenterZ + L.bridgeL * 0.47;
    const bzR = L.bridgeCenterZ - L.bridgeL * 0.47;
    const pillarCoords = [
        [bx, bzF, 'fl'], [-bx, bzF, 'fr'], [0, bzF + 0.02 * S, 'fc'],
        [bx, bzR, 'rl'], [-bx, bzR, 'rr']
    ];
    for (const [px, pz, tag] of pillarCoords) {
        makeStrutBetween(`bridge_pillar_${tag}`, [px, winY0, pz], [px, winY1, pz], 0.044 * S, matCabin, { embed: 0.03 * S, parent: chassisPivot });
    }

    const winH = (winY1 - winY0) - 0.04 * S;
    const winMidY = (winY0 + winY1) * 0.5;
    const frontGlass = makeMesh('bridge_glass_front', makeRoundedBox(L.bridgeW * 0.90, winH, 0.022 * S, 0.006 * S, 1, 2.6), matGlass, false);
    frontGlass.position.set(0, winMidY, bzF - 0.01 * S);
    frontGlass.userData.aoOccluder = false;
    const rearGlass = makeMesh('bridge_glass_rear', makeRoundedBox(L.bridgeW * 0.88, winH, 0.022 * S, 0.006 * S, 1, 2.6), matGlass, false);
    rearGlass.position.set(0, winMidY, bzR + 0.01 * S);
    rearGlass.userData.aoOccluder = false;
    const sideGlassGeo = makeRoundedBox(0.022 * S, winH, L.bridgeL * 0.88, 0.006 * S, 1, 2.6);
    const sideGlassL = makeMesh('bridge_glass_l', sideGlassGeo, matGlass, false);
    sideGlassL.position.set(bx - 0.01 * S, winMidY, L.bridgeCenterZ);
    sideGlassL.userData.aoOccluder = false;
    const sideGlassR = makeMesh('bridge_glass_r', sideGlassGeo, matGlass, false);
    sideGlassR.position.set(-bx + 0.01 * S, winMidY, L.bridgeCenterZ);
    sideGlassR.userData.aoOccluder = false;
    chassisPivot.add(frontGlass, rearGlass, sideGlassL, sideGlassR);
    sideGlassGeo.dispose();

    const helmConsole = makeMesh('bridge_helm_console', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.72, 0.36 * S, 0.32 * S, 0.03 * S, 2, 2.5)), matSteel);
    helmConsole.position.set(0, L.bridgeFloorY + 0.30 * S, bzF - 0.24 * S);
    chassisPivot.add(helmConsole);
    mountSurfaceDecal('decal_helm_console', helmConsole, decalHelmScreen, [0.46 * S, 0.20 * S], { face: '+y', surfaceOffset: 0.005 * S });

    const helmRim = makeMesh('bridge_helm_wheel', new THREE.TorusGeometry(0.15 * S, 0.018 * S, 8, 16), matBrass);
    helmRim.position.set(0, L.bridgeFloorY + 0.56 * S, bzF - 0.38 * S);
    helmRim.rotation.x = 0.32;
    const captainChair = makeMesh('captain_seat_chair', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.44 * S, 0.34 * S, 0.04 * S, 2, 2.4)), matRubber);
    captainChair.position.set(0, L.bridgeFloorY + 0.36 * S, L.bridgeCenterZ - 0.14 * S);
    chassisPivot.add(helmRim, captainChair);

    const funnelGeo = makeLatheProfile([
        [0, 0],
        [0.40 * S, 0],
        [0.37 * S, L.funnelH * 0.62],
        [0.32 * S, L.funnelH],
        [0.24 * S, L.funnelH],
        [0.24 * S, L.funnelH - 0.14 * S],
        [0, L.funnelH - 0.14 * S]
    ], 18, [0.84, 1.0, 1.18]);
    const funnelMesh = markNamedPart(makeMesh('tug_smokestack_funnel', funnelGeo, matHull));
    funnelMesh.position.set(0, L.funnelBaseY, L.funnelZ);
    const funnelBandGeo = makeLatheProfile([[0.38 * S, 0], [0.38 * S, 0.26 * S], [0.36 * S, 0.26 * S], [0.36 * S, 0]], 18, [0.84, 1.0, 1.18]);
    const funnelBand = makeMesh('tug_funnel_band', funnelBandGeo, matBand);
    funnelBand.position.set(0, L.funnelBaseY + L.funnelH * 0.52, L.funnelZ);
    const funnelCowl = makeMesh('tug_funnel_cowl', makeLatheProfile([[0.33 * S, 0], [0.35 * S, 0.10 * S], [0.32 * S, 0.16 * S], [0.25 * S, 0.16 * S], [0.25 * S, 0]], 18, [0.84, 1.0, 1.18]), matRubber);
    funnelCowl.position.set(0, L.funnelBaseY + L.funnelH - 0.02 * S, L.funnelZ);
    const whistleGeo = makeLatheProfile([[0, 0], [0.048 * S, 0.02 * S], [0.056 * S, 0.24 * S], [0, 0.28 * S]], 10);
    const whistle = makeMesh('funnel_steam_whistle', whistleGeo, matBrass);
    whistle.position.set(0, L.funnelBaseY + L.funnelH * 0.64, L.funnelZ + 0.44 * S);
    chassisPivot.add(funnelMesh, funnelBand, funnelCowl, whistle);
    funnelGeo.dispose();
    funnelBandGeo.dispose();
    whistleGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`funnel_exhaust_pipe_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.10 * S, L.funnelBaseY + L.funnelH - 0.16 * S, L.funnelZ], [sgn * 0.10 * S, L.funnelBaseY + L.funnelH + 0.18 * S, L.funnelZ], 0.055 * S, matSteel, { parent: chassisPivot });
        makeStrutBetween(`funnel_stay_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.26 * S, L.funnelBaseY + L.funnelH * 0.72, L.funnelZ], [sgn * 0.72 * S, L.bridgeFloorY + 0.02 * S, L.funnelZ - 0.18 * S], 0.022 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot });
    }

    const ladderZ = L.cabinCenterZ - L.cabinL * 0.5 - 0.06 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`aft_ladder_rail_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.18 * S + 0.42 * S, L.deckY + 0.02 * S, ladderZ], [sgn * 0.18 * S + 0.42 * S, L.bridgeFloorY + 0.06 * S, ladderZ], 0.020 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });
    }
    for (let i = 0; i < 4; i++) {
        const ry = L.deckY + (0.20 + i * 0.20) * S;
        makeStrutBetween(`aft_ladder_rung_${i + 1}`, [0.24 * S, ry, ladderZ], [0.60 * S, ry, ladderZ], 0.014 * S, matSteel, { parent: chassisPivot });
    }

    const bittBase = makeMesh('bow_bitt_base', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.08 * S, 0.34 * S, 0.018 * S, 2, 2.5)), matSteel);
    bittBase.position.set(0, L.deckY + 0.08 * S, L.halfL - 1.18 * S);
    chassisPivot.add(bittBase);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`bow_bitt_post_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.16 * S, L.deckY + 0.06 * S, L.halfL - 1.18 * S], [sgn * 0.16 * S, L.deckY + 0.44 * S, L.halfL - 1.18 * S], 0.068 * S, matSteel, { parent: chassisPivot });
    }
    makeStrutBetween('bow_bitt_crossbar', [-0.28 * S, L.deckY + 0.34 * S, L.halfL - 1.18 * S], [0.28 * S, L.deckY + 0.34 * S, L.halfL - 1.18 * S], 0.044 * S, matSteel, { parent: chassisPivot });

    const capstanGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.11 * S, 0.16 * S], [0.15 * S, 0.30 * S], [0, 0.32 * S]], 14);
    const bowCapstan = makeMesh('bow_anchor_capstan', capstanGeo, matBrass);
    bowCapstan.position.set(-0.56 * S, L.deckY + 0.04 * S, L.halfL - 1.32 * S);
    chassisPivot.add(bowCapstan);
    capstanGeo.dispose();

    const ropeCoil = makeMesh('aft_deck_rope_coil', new THREE.TorusGeometry(0.24 * S, 0.075 * S, 8, 16), matRope);
    ropeCoil.rotation.x = Math.PI * 0.5;
    ropeCoil.position.set(0.76 * S, L.deckY + 0.10 * S, -L.halfL + 1.12 * S);
    chassisPivot.add(ropeCoil);

    if (L.hasAftTowWinch) {
        const towArchPts = [
            [-L.halfW * 0.66, L.deckY + 0.04 * S, -L.halfL + 1.02 * S],
            [-L.halfW * 0.58, L.deckY + 0.84 * S, -L.halfL + 1.02 * S],
            [0, L.deckY + 0.96 * S, -L.halfL + 1.02 * S],
            [L.halfW * 0.58, L.deckY + 0.84 * S, -L.halfL + 1.02 * S],
            [L.halfW * 0.66, L.deckY + 0.04 * S, -L.halfL + 1.02 * S]
        ];
        chassisPivot.add(markNamedPart(makeMesh('aft_tow_arch', makeTaperedTube(towArchPts, 0.055 * S, 16, 10), matSteel)));

        const winchZ = L.cabinCenterZ - L.cabinL * 0.5 - 0.56 * S;
        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.52 * S, 0.44 * S, 0.02 * S, 2, 2.4));
        for (const sgn of [-1, 1]) {
            const cheek = makeMesh(`winch_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matSteel);
            cheek.position.set(sgn * 0.34 * S, L.deckY + 0.28 * S, winchZ);
            chassisPivot.add(cheek);
        }
        cheekGeo.dispose();

        const winchDrumPivot = markNamedPart(mountPivotAtLocal('winch_drum_pivot', chassisPivot, [0, L.deckY + 0.34 * S, winchZ], {
            role: 'winch_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const drumGeo = makeLatheProfile([[0, -0.30 * S], [L.rWinch, -0.30 * S], [L.rWinch, 0.30 * S], [0, 0.30 * S]], 16);
        drumGeo.rotateZ(Math.PI * 0.5);
        const hawserGeo = makeLatheProfile([[0, -0.26 * S], [L.rWinch * 0.86, -0.26 * S], [L.rWinch * 0.86, 0.26 * S], [0, 0.26 * S]], 16);
        hawserGeo.rotateZ(Math.PI * 0.5);
        winchDrumPivot.add(makeMesh('winch_drum_core', drumGeo, matSteel), makeMesh('winch_hawser_coil', hawserGeo, matRope));
        drumGeo.dispose();
        hawserGeo.dispose();
    }

    if (L.hasRadarMast) {
        const mastBaseY = L.bridgeRoofY + 0.06 * S;
        const mastTopY = mastBaseY + 1.18 * S;
        const mastZ = L.bridgeCenterZ + 0.08 * S;
        makeStrutBetween('radar_mast_pole', [0, mastBaseY, mastZ], [0, mastTopY, mastZ], [0.055 * S, 0.036 * S], matCabin, { embed: 0.03 * S, parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`radar_mast_stay_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.42 * S, mastBaseY, mastZ - 0.24 * S], [0, mastTopY - 0.36 * S, mastZ], 0.020 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot });
        }
        makeStrutBetween('radar_mast_yardarm', [-0.46 * S, mastTopY - 0.38 * S, mastZ], [0.46 * S, mastTopY - 0.38 * S, mastZ], 0.022 * S, matCabin, { parent: chassisPivot });

        const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, mastTopY + 0.04 * S, mastZ], {
            role: 'radar_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        }));
        const radarPedestal = makeMesh('radar_pedestal', makeRoundedBox(0.14 * S, 0.12 * S, 0.14 * S, 0.02 * S, 2, 2.5), matCabin);
        const radarBar = makeMesh('radar_scanner_bar', makeRoundedBox(0.76 * S, 0.07 * S, 0.10 * S, 0.02 * S, 2, 2.5), matBand);
        radarBar.position.set(0, 0.08 * S, 0);
        radarPivot.add(radarPedestal, radarBar);

        const mastLamp = makeMesh('masthead_nav_lamp', makeRoundedBox(0.10 * S, 0.12 * S, 0.10 * S, 0.024 * S, 2, 2.6), matLightWarm, false);
        mastLamp.position.set(0, mastTopY - 0.24 * S, mastZ + 0.09 * S);
        const navPort = makeMesh('nav_light_port', makeRoundedBox(0.09 * S, 0.10 * S, 0.10 * S, 0.02 * S, 1, 2.6), matNavPort, false);
        navPort.position.set(L.bridgeW * 0.5 + 0.06 * S, L.bridgeRoofY + 0.08 * S, L.bridgeCenterZ + 0.44 * S);
        const navStbd = makeMesh('nav_light_stbd', makeRoundedBox(0.09 * S, 0.10 * S, 0.10 * S, 0.02 * S, 1, 2.6), matNavStbd, false);
        navStbd.position.set(-L.bridgeW * 0.5 - 0.06 * S, L.bridgeRoofY + 0.08 * S, L.bridgeCenterZ + 0.44 * S);
        const searchBody = makeMesh('roof_searchlight_body', makeRoundedBox(0.16 * S, 0.16 * S, 0.20 * S, 0.036 * S, 2, 2.5), matBrass);
        searchBody.position.set(-0.44 * S, mastBaseY + 0.12 * S, L.bridgeCenterZ + L.bridgeL * 0.46);
        const searchLens = makeMesh('roof_searchlight_lens', makeRoundedBox(0.12 * S, 0.12 * S, 0.03 * S, 0.02 * S, 1, 2.6), matLightWarm, false);
        searchLens.position.set(-0.44 * S, mastBaseY + 0.12 * S, L.bridgeCenterZ + L.bridgeL * 0.46 + 0.10 * S);
        chassisPivot.add(mastLamp, navPort, navStbd, searchBody, searchLens);
    }

    mountSurfaceDecal('decal_hull_id_l', hullMesh, decalHullSign, [1.05 * S, 0.34 * S], { face: '+x', offsetUV: [L.halfL * 0.40, 0.26 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto' });
    mountSurfaceDecal('decal_hull_id_r', hullMesh, decalHullSign, [1.05 * S, 0.34 * S], { face: '-x', offsetUV: [-L.halfL * 0.40, 0.26 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto' });
    mountSurfaceDecal('decal_stern_name', sternBulwark, decalSternSign, [0.98 * S, 0.26 * S], { face: '-z', surfaceOffset: 0.005 * S });

    addSocket('driver_seat', chassisPivot, [0, L.bridgeFloorY + 0.38 * S, L.bridgeCenterZ - 0.10 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx', chassisPivot, [0, 0.30 * S, -L.halfL + 0.46 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('pintle_mount', chassisPivot, [0, L.deckY + 0.46 * S, -L.halfL + 1.02 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_tug_hull', type: 'box', parentNode: chassisPivot,
        center: [0, L.deckY * 0.62, 0], halfExtents: [L.halfW, L.deckY * 0.62, L.halfL], layer: 'vehicle'
    });
    addCollider({
        name: 'col_tug_superstructure', type: 'box', parentNode: chassisPivot,
        center: [0, L.bridgeFloorY + 0.45 * S, L.cabinCenterZ], halfExtents: [L.cabinW * 0.52, 0.96 * S, L.cabinL * 0.54], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.hullL * 0.68).toFixed(4)),
            hullLength: Number(L.hullL.toFixed(4)),
            beamWidth: Number(L.beamW.toFixed(4))
        }
    });
}