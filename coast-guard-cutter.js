// Asset: coast_guard_cutter | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Sculpted deep-V Coast Guard Cutter with glazed 3-sided wheelhouse, rotating X-band radar,
// twin brass propellers/rudders, optional foredeck turret, and aft rescue RHIB + port davit crane.

export const meta = {
    id: 'coast_guard_cutter',
    name: 'Coast Guard Cutter',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_radar', 'rescue_vessel'],
    sceneTags: ['vehicle', 'ship', 'boat', 'coast_guard', 'rescue', 'maritime', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'uscg_white_orange', options: ['uscg_white_orange', 'arctic_icebreaker', 'harbor_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        hasDeckCannon: { type: 'boolean', group: 'structure', default: true },
        hasRescueRhib: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'USCG Patrol Cutter', values: { colorway: 'uscg_white_orange', accentColor: '', hullLength: 5.6, hasDeckCannon: true, hasRescueRhib: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Harbor Interceptor', values: { colorway: 'harbor_navy', accentColor: '', hullLength: 4.8, hasDeckCannon: false, hasRescueRhib: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Polar Icebreaker', values: { colorway: 'arctic_icebreaker', accentColor: '', hullLength: 6.4, hasDeckCannon: true, hasRescueRhib: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Search & Rescue', values: { colorway: 'uscg_white_orange', accentColor: '#00E5FF', hullLength: 5.6, hasDeckCannon: true, hasRescueRhib: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Rescue Support', values: { colorway: 'arctic_icebreaker', accentColor: '#FF9E2C', hullLength: 6.0, hasDeckCannon: false, hasRescueRhib: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_rescue_buoy', 'maritime_radar_tower', 'coast_guard_helicopter', 'harbor_patrol_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeBeveledExtrude, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, buildElevatedTurret,
        bakeConvexEdgeHighlight, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['uscg_white_orange', 'arctic_icebreaker', 'harbor_navy'], 'uscg_white_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.8, 6.4, 5.6);
    const hasDeckCannon = options.hasDeckCannon !== undefined ? Boolean(options.hasDeckCannon) : true;
    const hasRescueRhib = options.hasRescueRhib !== undefined ? Boolean(options.hasRescueRhib) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasDeckCannon, hasRescueRhib, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        uscg_white_orange: { hullUpper: '#F2F6FA', hullLower: '#A83232', stripe: '#F05A28', stripeNavy: '#1B3A6B', deck: '#47525E', cabin: '#EEF4FA', orange: '#F05A28', light: '#00E5FF' },
        arctic_icebreaker: { hullUpper: '#E85D2A', hullLower: '#262E38', stripe: '#F7F9FC', stripeNavy: '#1E293B', deck: '#3E4752', cabin: '#F4F7FA', orange: '#FFB703', light: '#FF9E2C' },
        harbor_navy: { hullUpper: '#3B526B', hullLower: '#8C2D2D', stripe: '#F2C94C', stripeNavy: '#1C2836', deck: '#343D46', cabin: '#D7E0E8', orange: '#E85D2A', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.uscg_white_orange;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        hullL: hullLength * S,
        halfL: hullLength * 0.5 * S,
        beamW: 1.96 * S,
        halfBeam: 0.98 * S,
        keelY: 0.0,
        waterlineY: 0.42 * S,
        deckY: 0.92 * S,
        bowDeckY: 1.12 * S,
        cabinZ: 0.14 * S,
        cabinW: 1.38 * S,
        cabinH: 0.62 * S,
        cabinL: 2.08 * S,
        bridgeY: 1.54 * S,
        bridgeH: 0.66 * S,
        bridgeW: 1.24 * S,
        bridgeL: 1.28 * S,
        bridgeZ: 0.42 * S,
        mastBaseY: 2.20 * S,
        mastTopY: 3.16 * S,
        rProp: 0.145 * S,
        propX: 0.34 * S,
        propZ: -hullLength * 0.41 * S,
        rudderZ: -hullLength * 0.455 * S,
        turretZ: hullLength * 0.29 * S,
        rhibZ: -hullLength * 0.31 * S,
        hasDeckCannon,
        hasRescueRhib
    });

    const matHullUpper = makeMat('mat_hull_upper', 'primary_surface', { color: pal.hullUpper, roughness: 0.24, metalness: 0.12, hdrClearcoat: 0.65 });
    const matHullLower = makeMat('mat_hull_lower', 'secondary_trim', { color: pal.hullLower, roughness: 0.52, metalness: 0.06 });
    const matCabin = makeMat('mat_cabin_paint', 'primary_surface', { color: pal.cabin, roughness: 0.26, metalness: 0.10, hdrClearcoat: 0.50 });
    const matDeck = makeMat('mat_deck_nonskid', 'secondary_trim', { color: pal.deck, roughness: 0.88, metalness: 0.02, microKind: 'panel_lines' });
    const matOrange = makeMat('mat_rescue_orange', 'cloth_accent', { color: pal.orange, roughness: 0.36, metalness: 0.08 });
    const matRubber = makeMat('mat_hull_rubber', 'secondary_trim', { color: '#1F242B', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matSteel = makeMat('mat_marine_steel', 'metal_hardware', { color: '#C2CDD8', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkMetal = makeMat('mat_dark_iron', 'metal_hardware', { color: '#38414C', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_marine_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false });
    const matLightMain = makeMat('mat_searchlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30, nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.35, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_nav_stbd', 'emissive_core', {
        color: '#1CE868', roughness: 0.14, metalness: 0.05,
        emissive: '#1CE868', emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: '#1CE868', dayEmissiveIntensity: 0.35, nightEmissive: '#1CE868', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matCabinGlow = makeMat('mat_cabin_glow', 'emissive_core', {
        color: '#FFB347', roughness: 0.16, metalness: 0.05,
        emissive: '#FFB347', emissiveIntensity: nightMode ? 1.25 : 0.12,
        dayEmissive: '#FFB347', dayEmissiveIntensity: 0.12, nightEmissive: '#FFB347', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const matHullLivery = makeCanvasDecal('mat_hull_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.44, h * 0.08);
        ctx.lineTo(w * 0.72, h * 0.08);
        ctx.lineTo(w * 0.56, h * 0.92);
        ctx.lineTo(w * 0.28, h * 0.92);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.stripeNavy;
        ctx.beginPath();
        ctx.moveTo(w * 0.76, h * 0.08);
        ctx.lineTo(w * 0.85, h * 0.08);
        ctx.lineTo(w * 0.69, h * 0.92);
        ctx.lineTo(w * 0.60, h * 0.92);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.50, h * 0.20, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.stripeNavy;
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = pal.stripeNavy;
        ctx.font = 'bold 52px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('901', w * 0.16, h * 0.50, w * 0.26);
        ctx.restore();
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.05 });

    const matSternName = makeCanvasDecal('mat_stern_name', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = colorway === 'uscg_white_orange' ? '#1B3A6B' : '#F4F7FA';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('USCGC GUARDIAN', w * 0.5, h * 0.36, w * 0.88);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('WMEC-901', w * 0.5, h * 0.74, w * 0.60);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.04 });

    const matRadarScreen = makeCanvasDecal('mat_bridge_mfd', (ctx, w, h) => {
        ctx.fillStyle = '#0B1824';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        for (const r of [0.16, 0.30, 0.42]) {
            ctx.beginPath();
            ctx.arc(w * 0.34, h * 0.50, h * r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(w * 0.34, h * 0.50);
        ctx.lineTo(w * 0.54, h * 0.22);
        ctx.stroke();
        ctx.fillStyle = '#1CE868';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('HDG 042', w * 0.66, h * 0.32, w * 0.30);
        ctx.fillText('SPD 24KT', w * 0.66, h * 0.54, w * 0.30);
        ctx.fillText('SAR MODE', w * 0.66, h * 0.76, w * 0.30);
    }, { width: 512, height: 256, transparent: false, roughness: 0.15, emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.9 : 0.4, dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.4, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.9 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.uscg_white_orange;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_hull_upper) matByName.mat_hull_upper.color.set(p.hullUpper);
        if (matByName.mat_hull_lower) matByName.mat_hull_lower.color.set(p.hullLower);
        if (matByName.mat_cabin_paint) matByName.mat_cabin_paint.color.set(p.cabin);
        if (matByName.mat_deck_nonskid) matByName.mat_deck_nonskid.color.set(p.deck);
        if (matByName.mat_rescue_orange) matByName.mat_rescue_orange.color.set(p.orange);
        if (matByName.mat_searchlight) {
            matByName.mat_searchlight.color.set(lx);
            setDayEmissive(matByName.mat_searchlight, lx, 0.30);
            setNightEmissive(matByName.mat_searchlight, lx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // 1. Sculpted Deep-V Flared Hull (Lower anti-fouling + Upper freeboard with crisp waterline step)
    const hullZFracs = [-1.0, -0.78, -0.45, -0.05, 0.35, 0.68, 0.88, 1.0];
    const widthProfile = [0.76, 0.90, 0.98, 1.00, 0.94, 0.70, 0.34, 0.035];
    const chineProfile = [0.70, 0.83, 0.90, 0.91, 0.82, 0.54, 0.22, 0.025];
    const keelLift = [0.18, 0.06, 0.01, 0.0, 0.02, 0.08, 0.22, 0.40];
    const sheerLift = [0.0, 0.0, 0.01, 0.02, 0.06, 0.13, 0.18, 0.20];

    const lowerPath = [];
    const lowerStations = [];
    const upperPath = [];
    const upperStations = [];

    for (let i = 0; i < hullZFracs.length; i++) {
        const z = hullZFracs[i] * L.halfL;
        const t = i / (hullZFracs.length - 1);
        const yK = L.keelY + keelLift[i] * S;
        const yW = Math.max(yK + 0.06 * S, L.waterlineY);
        const wC = Math.max(0.02 * S, L.halfBeam * chineProfile[i]);
        const wB = wC * 0.58;
        const yB = yK + (yW - yK) * 0.36;

        lowerPath.push([0, 0, z]);
        lowerStations.push({
            t,
            profile: [
                [0, yK], [wB, yB], [wC, yW], [0, yW], [-wC, yW], [-wB, yB]
            ]
        });

        const yBotU = yW - 0.014 * S;
        const yTopU = L.deckY + sheerLift[i] * S;
        const wBotU = wC + 0.012 * S;
        const wTopU = Math.max(0.026 * S, L.halfBeam * widthProfile[i] + 0.012 * S);
        const wMidU = (wBotU + wTopU) * 0.52;
        const yMidU = (yBotU + yTopU) * 0.50;

        upperPath.push([0, 0, z]);
        upperStations.push({
            t,
            profile: [
                [0, yBotU], [wBotU, yBotU], [wMidU, yMidU], [wTopU, yTopU],
                [0, yTopU],
                [-wTopU, yTopU], [-wMidU, yMidU], [-wBotU, yBotU]
            ]
        });
    }

    const hullLowerGeo = makeLoftSurface(lowerPath, lowerStations, { tubularSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false });
    const hullLowerMesh = markNamedPart(makeMesh('cutter_hull_lower', hullLowerGeo, matHullLower));
    chassisPivot.add(hullLowerMesh);
    hullLowerGeo.dispose();

    const hullUpperGeo = makeLoftSurface(upperPath, upperStations, { tubularSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false });
    const hullUpperMesh = markNamedPart(makeMesh('cutter_hull_upper', hullUpperGeo, matHullUpper));
    chassisPivot.add(hullUpperMesh);
    hullUpperGeo.dispose();

    // Hull livery decals (port & starboard racing stripe + stern nameboard)
    mountSurfaceDecal('decal_livery_l', hullUpperMesh, matHullLivery, [1.28 * S, 0.40 * S], { face: '+x', surfaceOffset: 0.006 * S, offsetUV: [0.58 * S, 0.02 * S], conformToSurface: 'auto', parent: chassisPivot });
    mountSurfaceDecal('decal_livery_r', hullUpperMesh, matHullLivery, [1.28 * S, 0.40 * S], { face: '-x', surfaceOffset: 0.006 * S, offsetUV: [-0.58 * S, 0.02 * S], conformToSurface: 'auto', parent: chassisPivot });
    mountSurfaceDecal('decal_stern_name', hullUpperMesh, matSternName, [1.10 * S, 0.24 * S], { face: '-z', surfaceOffset: 0.006 * S, offsetUV: [0, 0.04 * S], conformToSurface: 'auto', parent: chassisPivot });

    // Non-skid main working deck & forecastle deck
    const deckMain = makeMesh('cutter_main_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.84, 0.05 * S, L.hullL * 0.72, 0.015 * S, 2, 2.5)), matDeck);
    deckMain.position.set(0, L.deckY + 0.018 * S, -0.32 * S);
    const deckFore = makeMesh('cutter_fore_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.64, 0.05 * S, L.hullL * 0.28, 0.015 * S, 2, 2.5, 0.72)), matDeck);
    deckFore.position.set(0, L.deckY + 0.08 * S, L.halfL * 0.56);
    deckFore.rotation.x = -0.065;
    chassisPivot.add(deckMain, deckFore);

    // Heavy rubber rub-rails along both hull sheer lines + hanging cylindrical hull bumpers
    const bumperGeo = makeLatheProfile([[0, -0.14 * S], [0.045 * S, -0.12 * S], [0.052 * S, 0], [0.045 * S, 0.12 * S], [0, 0.14 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPts = hullZFracs.map((zf, i) => [
            sgn * (Math.max(0.03 * S, L.halfBeam * widthProfile[i] + 0.022 * S)),
            L.deckY + sheerLift[i] * S - 0.055 * S,
            zf * L.halfL
        ]);
        const railGeo = makeTaperedTube(railPts, 0.038 * S, 20, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        chassisPivot.add(makeMesh(`rub_rail_${tag}`, railGeo, matRubber));
        railGeo.dispose();

        for (const [bi, bz] of [-1.25 * S, -0.35 * S, 0.65 * S].entries()) {
            const bumper = makeMesh(`hull_bumper_${tag}_${bi}`, bumperGeo, matRubber);
            bumper.position.set(sgn * (L.halfBeam + 0.028 * S), L.deckY - 0.22 * S, bz);
            chassisPivot.add(bumper);
        }
    }
    bumperGeo.dispose();

    // Bow safety stanchions & handrail + anchor windlass + twin bow anchors
    const bowRailPtsL = [];
    const bowRailPtsR = [];
    const stanchionZ = [L.halfL * 0.28, L.halfL * 0.54, L.halfL * 0.78, L.halfL * 0.94];
    const stanchionW = [0.76, 0.62, 0.36, 0.08];
    const stanchionY = [L.deckY + 0.05 * S, L.deckY + 0.10 * S, L.deckY + 0.16 * S, L.deckY + 0.20 * S];
    for (let i = 0; i < stanchionZ.length; i++) {
        const z = stanchionZ[i];
        const y0 = stanchionY[i];
        const y1 = y0 + 0.26 * S;
        const xW = L.halfBeam * stanchionW[i];
        bowRailPtsL.push([xW, y1, z]);
        bowRailPtsR.push([-xW, y1, z]);
        makeStrutBetween(`bow_stanchion_l_${i}`, [xW, y0 - 0.02 * S, z], [xW, y1, z], 0.014 * S, matSteel, { parent: chassisPivot });
        makeStrutBetween(`bow_stanchion_r_${i}`, [-xW, y0 - 0.02 * S, z], [-xW, y1, z], 0.014 * S, matSteel, { parent: chassisPivot });
    }
    const bowGuardPts = [...bowRailPtsL, [0, L.bowDeckY + 0.26 * S, L.halfL * 0.98], ...bowRailPtsR.slice().reverse()];
    const bowGuardGeo = makeTaperedTube(bowGuardPts, 0.015 * S, 24, 6);
    chassisPivot.add(makeMesh('bow_guardrail', bowGuardGeo, matSteel));
    bowGuardGeo.dispose();

    // Anchor windlass & twin mooring bollards
    const windlassBase = makeMesh('anchor_windlass', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, 0.24 * S, 0.02 * S, 2, 2.4)), matDarkMetal);
    windlassBase.position.set(0, L.deckY + 0.19 * S, L.halfL * 0.76);
    const windlassDrumGeo = makeLatheProfile([[0, -0.15 * S], [0.065 * S, -0.15 * S], [0.045 * S, -0.06 * S], [0.045 * S, 0.06 * S], [0.065 * S, 0.15 * S], [0, 0.15 * S]], 10);
    windlassDrumGeo.rotateZ(Math.PI * 0.5);
    const windlassDrum = makeMesh('windlass_drum', windlassDrumGeo, matSteel);
    windlassDrum.position.set(0, L.deckY + 0.25 * S, L.halfL * 0.76);
    chassisPivot.add(windlassBase, windlassDrum);
    windlassDrumGeo.dispose();

    const bollardGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.09 * S], [0.052 * S, 0.105 * S], [0.048 * S, 0.125 * S], [0, 0.125 * S]], 10);
    for (const [bi, [bx, by, bz]] of [
        [0.74 * S, L.deckY + 0.03 * S, -L.halfL * 0.82], [-0.74 * S, L.deckY + 0.03 * S, -L.halfL * 0.82],
        [0.64 * S, L.deckY + 0.08 * S, L.halfL * 0.48], [-0.64 * S, L.deckY + 0.08 * S, L.halfL * 0.48]
    ].entries()) {
        const bMesh = makeMesh(`deck_bollard_${bi}`, bollardGeo, matDarkMetal);
        bMesh.position.set(bx, by, bz);
        chassisPivot.add(bMesh);
    }
    bollardGeo.dispose();

    // Twin bow fluke anchors tucked into hawsepipes
    const anchorGeo = makeBeveledExtrude([[0, 0.10 * S], [0.04 * S, 0.08 * S], [0.09 * S, -0.08 * S], [0.05 * S, -0.11 * S], [0, -0.05 * S], [-0.05 * S, -0.11 * S], [-0.09 * S, -0.08 * S], [-0.04 * S, 0.08 * S]], 0.03 * S, 0.008 * S);
    for (const sgn of [-1, 1]) {
        const anc = makeMesh(`bow_anchor_${sgn > 0 ? 'l' : 'r'}`, anchorGeo, matDarkMetal);
        anc.position.set(sgn * (L.halfBeam * 0.46), L.deckY - 0.05 * S, L.halfL * 0.80);
        anc.rotation.set(0.18, sgn * 0.62, 0);
        chassisPivot.add(anc);
    }
    anchorGeo.dispose();

    // 2. Superstructure: Lower Cabin Deckhouse + Open-Pillar 3-Sided Glazed Wheelhouse
    const cabinLower = markNamedPart(makeMesh('cabin_deckhouse', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, L.cabinH, L.cabinL, 0.05 * S, 2, 2.35, 0.94)), matCabin));
    cabinLower.position.set(0, L.deckY + L.cabinH * 0.5, L.cabinZ);
    chassisPivot.add(cabinLower);

    // Side recessed portholes + aft watertight cabin door
    const portholeGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.025 * S], [0.068 * S, 0.025 * S], [0.068 * S, 0.01 * S], [0, 0.01 * S]], 12);
    const portholeGlassGeo = makeLatheProfile([[0, 0], [0.064 * S, 0], [0.064 * S, 0.018 * S], [0, 0.018 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [pi, pz] of [L.cabinZ - 0.56 * S, L.cabinZ, L.cabinZ + 0.56 * S].entries()) {
            const pRim = makeMesh(`cabin_porthole_rim_${tag}_${pi}`, portholeGeo, matSteel);
            pRim.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            pRim.position.set(sgn * (L.cabinW * 0.485), L.deckY + L.cabinH * 0.56, pz);
            const pGlass = makeMesh(`cabin_porthole_glow_${tag}_${pi}`, portholeGlassGeo, matCabinGlow, false);
            pGlass.rotation.z = pRim.rotation.z;
            pGlass.position.set(sgn * (L.cabinW * 0.492), L.deckY + L.cabinH * 0.56, pz);
            chassisPivot.add(pRim, pGlass);
        }
    }
    portholeGeo.dispose();
    portholeGlassGeo.dispose();

    const aftDoor = makeMesh('cabin_aft_door', makeRecessedPanel(0.42 * S, 0.48 * S, 0.06 * S, 0.03 * S, 0.028 * S, 0.008 * S, { upAxis: '-z' }), matSteel);
    aftDoor.position.set(0.22 * S, L.deckY + 0.30 * S, L.cabinZ - L.cabinL * 0.5 - 0.01 * S);
    const doorWheelGeo = new THREE.TorusGeometry(0.055 * S, 0.011 * S, 6, 12);
    const doorWheel = makeMesh('cabin_door_wheel', doorWheelGeo, matOrange);
    doorWheel.position.set(0.22 * S, L.deckY + 0.30 * S, L.cabinZ - L.cabinL * 0.5 - 0.045 * S);
    chassisPivot.add(aftDoor, doorWheel);
    doorWheelGeo.dispose();

    // Open-Pillar 3-Sided Glazed Wheelhouse (Bridge)
    const bridgeCoaming = makeMesh('bridge_coaming', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, 0.24 * S, L.bridgeL, 0.03 * S, 2, 2.4)), matCabin);
    bridgeCoaming.position.set(0, L.bridgeY + 0.10 * S, L.bridgeZ);
    const bridgeBackWall = makeMesh('bridge_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.96, L.bridgeH, 0.14 * S, 0.025 * S, 2, 2.4)), matCabin);
    bridgeBackWall.position.set(0, L.bridgeY + L.bridgeH * 0.5, L.bridgeZ - L.bridgeL * 0.5 + 0.07 * S);
    const bridgeRoof = markNamedPart(makeMesh('bridge_roof_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.24 * S, 0.08 * S, L.bridgeL + 0.34 * S, 0.025 * S, 2, 2.5)), matCabin));
    bridgeRoof.position.set(0, L.bridgeY + L.bridgeH + 0.02 * S, L.bridgeZ + 0.06 * S);
    chassisPivot.add(bridgeCoaming, bridgeBackWall, bridgeRoof);

    // Bridge structural pillars (reverse-raked maritime mullions)
    const pY0 = L.bridgeY + 0.18 * S;
    const pY1 = L.bridgeY + L.bridgeH + 0.01 * S;
    const fZ0 = L.bridgeZ + L.bridgeL * 0.5 - 0.04 * S;
    const fZ1 = fZ0 + 0.14 * S; // reverse-raked maritime windshield!
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.bridgeW * 0.46);
        makeStrutBetween(`bridge_pillar_front_${tag}`, [px, pY0, fZ0], [px, pY1, fZ1], 0.028 * S, matDarkMetal, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`bridge_pillar_mid_${tag}`, [px, pY0, L.bridgeZ - 0.06 * S], [px, pY1, L.bridgeZ - 0.06 * S], 0.024 * S, matDarkMetal, { embed: 0.02 * S, parent: chassisPivot });
    }
    makeStrutBetween('bridge_pillar_center', [0, pY0, fZ0 + 0.01 * S], [0, pY1, fZ1 + 0.01 * S], 0.022 * S, matDarkMetal, { embed: 0.02 * S, parent: chassisPivot });

    // 3-sided wheelhouse glass (aoOccluder = false so interior stays brightly lit)
    const glassFront = makeMesh('bridge_glass_front', makeRoundedBox(L.bridgeW * 0.88, 0.46 * S, 0.022 * S, 0.006 * S, 1, 2.5), matGlass, false);
    glassFront.position.set(0, (pY0 + pY1) * 0.5, (fZ0 + fZ1) * 0.5);
    glassFront.rotation.x = Math.atan2(fZ1 - fZ0, pY1 - pY0);
    glassFront.userData.aoOccluder = false;
    chassisPivot.add(glassFront);

    for (const sgn of [-1, 1]) {
        const gSide = makeMesh(`bridge_glass_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.44 * S, L.bridgeL * 0.78, 0.006 * S, 1, 2.5), matGlass, false);
        gSide.position.set(sgn * (L.bridgeW * 0.46), (pY0 + pY1) * 0.5, L.bridgeZ + 0.02 * S);
        gSide.userData.aoOccluder = false;
        chassisPivot.add(gSide);
    }

    // Bridge Interior (Helm console, 512px MFD radar screen, ship's helm wheel, captain chair)
    const helmConsole = makeMesh('bridge_helm_console', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.76, 0.24 * S, 0.34 * S, 0.02 * S, 2, 2.4)), matDarkMetal);
    helmConsole.position.set(0, L.bridgeY + 0.20 * S, L.bridgeZ + 0.32 * S);
    const helmSeat = makeMesh('bridge_captain_seat', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.36 * S, 0.26 * S, 0.03 * S, 2, 2.4)), matRubber);
    helmSeat.position.set(0, L.bridgeY + 0.24 * S, L.bridgeZ - 0.14 * S);
    const helmWheelGeo = new THREE.TorusGeometry(0.105 * S, 0.015 * S, 6, 14);
    const helmWheel = makeMesh('bridge_helm_wheel', helmWheelGeo, matBrass);
    helmWheel.position.set(0, L.bridgeY + 0.36 * S, L.bridgeZ + 0.16 * S);
    helmWheel.rotation.x = -0.35;
    chassisPivot.add(helmConsole, helmSeat, helmWheel);
    helmWheelGeo.dispose();
    mountSurfaceDecal('decal_bridge_mfd', helmConsole, matRadarScreen, [0.44 * S, 0.18 * S], { face: '+y', surfaceOffset: 0.005 * S, parent: chassisPivot });

    // Bridge side lookout wings + Port (Red) & Starboard (Green) Navigation Lights + Orange Life-Rings
    const lifeRingGeo = new THREE.TorusGeometry(0.115 * S, 0.032 * S, 8, 16);
    lifeRingGeo.rotateY(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wing = makeMesh(`bridge_wing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.44 * S, 0.02 * S, 2, 2.4)), matCabin);
        wing.position.set(sgn * (L.bridgeW * 0.5 + 0.10 * S), L.bridgeY + 0.24 * S, L.bridgeZ + 0.22 * S);
        const navHousing = makeMesh(`nav_housing_${tag}`, makeRoundedBox(0.08 * S, 0.09 * S, 0.10 * S, 0.012 * S, 1, 2.4), matDarkMetal);
        navHousing.position.set(sgn * (L.bridgeW * 0.5 + 0.22 * S), L.bridgeY + 0.35 * S, L.bridgeZ + 0.34 * S);
        const navLens = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.05 * S, 0.055 * S, 0.04 * S, 0.01 * S, 1, 2.6), sgn > 0 ? matNavPort : matNavStbd, false);
        navLens.position.set(sgn * (L.bridgeW * 0.5 + 0.23 * S), L.bridgeY + 0.35 * S, L.bridgeZ + 0.39 * S);
        const lifeRing = makeMesh(`life_ring_${tag}`, lifeRingGeo, matOrange);
        lifeRing.position.set(sgn * (L.cabinW * 0.5 + 0.02 * S), L.deckY + L.cabinH * 0.54, L.cabinZ - 0.72 * S);
        chassisPivot.add(wing, navHousing, navLens, lifeRing);
    }
    lifeRingGeo.dispose();

    // High-intensity bow searchlight on bridge brow
    const searchlightBase = makeMesh('searchlight_housing', makeRoundedBox(0.18 * S, 0.16 * S, 0.20 * S, 0.025 * S, 2, 2.4), matSteel);
    searchlightBase.position.set(0, L.mastBaseY + 0.12 * S, L.bridgeZ + L.bridgeL * 0.5 + 0.08 * S);
    const searchlightLens = makeMesh('searchlight_lens', makeRoundedBox(0.13 * S, 0.11 * S, 0.03 * S, 0.015 * S, 1, 2.6), matLightMain, false);
    searchlightLens.position.set(0, L.mastBaseY + 0.12 * S, L.bridgeZ + L.bridgeL * 0.5 + 0.18 * S);
    chassisPivot.add(searchlightBase, searchlightLens);

    // 3. Twin Exhaust Funnels + A-Frame Radar Mast + Rotating X-Band Radar Scanner
    const funnelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.68 * S, 0.36 * S, 0.04 * S, 2, 2.4, 0.86));
    const funnelCapGeo = makeRoundedBox(0.20 * S, 0.08 * S, 0.30 * S, 0.015 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fMesh = makeMesh(`exhaust_funnel_${tag}`, funnelGeo, matOrange);
        fMesh.position.set(sgn * 0.36 * S, L.bridgeY + 0.32 * S, L.cabinZ - 0.58 * S);
        fMesh.rotation.x = -0.14;
        const fCap = makeMesh(`exhaust_cap_${tag}`, funnelCapGeo, matRubber);
        fCap.position.set(sgn * 0.36 * S, L.bridgeY + 0.67 * S, L.cabinZ - 0.63 * S);
        fCap.rotation.x = -0.14;
        chassisPivot.add(fMesh, fCap);
    }
    funnelGeo.dispose();
    funnelCapGeo.dispose();

    // A-frame Tripod Radar Mast
    const mastZ = L.bridgeZ - 0.12 * S;
    makeStrutBetween('mast_leg_l', [0.34 * S, L.mastBaseY - 0.02 * S, mastZ + 0.12 * S], [0.06 * S, L.mastTopY, mastZ - 0.04 * S], [0.032 * S, 0.022 * S], matCabin, { embed: 0.02 * S, parent: chassisPivot });
    makeStrutBetween('mast_leg_r', [-0.34 * S, L.mastBaseY - 0.02 * S, mastZ + 0.12 * S], [-0.06 * S, L.mastTopY, mastZ - 0.04 * S], [0.032 * S, 0.022 * S], matCabin, { embed: 0.02 * S, parent: chassisPivot });
    makeStrutBetween('mast_leg_aft', [0, L.mastBaseY - 0.02 * S, mastZ - 0.36 * S], [0, L.mastTopY - 0.10 * S, mastZ - 0.06 * S], [0.030 * S, 0.020 * S], matCabin, { embed: 0.02 * S, parent: chassisPivot });
    makeStrutBetween('mast_yardarm', [-0.52 * S, L.mastBaseY + 0.56 * S, mastZ - 0.02 * S], [0.52 * S, L.mastBaseY + 0.56 * S, mastZ - 0.02 * S], 0.016 * S, matSteel, { parent: chassisPivot });

    // Asymmetric starboard VHF whip antenna + twin SATCOM radomes
    makeStrutBetween('vhf_whip_antenna', [-0.46 * S, L.mastBaseY + 0.55 * S, mastZ - 0.02 * S], [-0.48 * S, L.mastTopY + 0.58 * S, mastZ - 0.10 * S], [0.012 * S, 0.005 * S], matDarkMetal, { parent: chassisPivot });
    const satcomGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.11 * S, 0.08 * S], [0.09 * S, 0.16 * S], [0, 0.19 * S]], 12);
    for (const sgn of [-1, 1]) {
        const dome = makeMesh(`satcom_radome_${sgn > 0 ? 'l' : 'r'}`, satcomGeo, matCabin);
        dome.position.set(sgn * 0.42 * S, L.mastBaseY + 0.04 * S, mastZ - 0.18 * S);
        chassisPivot.add(dome);
    }
    satcomGeo.dispose();

    const radarPlatform = makeMesh('radar_platform', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.06 * S, 0.28 * S, 0.015 * S, 2, 2.4)), matSteel);
    radarPlatform.position.set(0, L.mastTopY, mastZ - 0.04 * S);
    const mastBeacon = makeMesh('masthead_beacon', makeRoundedBox(0.06 * S, 0.08 * S, 0.06 * S, 0.015 * S, 1, 2.6), matLightMain, false);
    mastBeacon.position.set(0, L.mastTopY + 0.22 * S, mastZ - 0.04 * S);
    chassisPivot.add(radarPlatform, mastBeacon);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.mastTopY + 0.06 * S, mastZ - 0.04 * S], {
        role: 'rotor_spin', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarHub = makeMesh('radar_pedestal', makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.02 * S, 2, 2.4), matCabin);
    radarHub.position.set(0, 0.05 * S, 0);
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.065 * S, 0.11 * S, 0.02 * S, 2, 2.6)), matCabin);
    radarBar.position.set(0, 0.11 * S, 0);
    radarPivot.add(radarHub, radarBar);

    // 4. Twin Underwater Brass Propellers & Articulated Hydrofoil Rudders
    const propHubGeo = makeLatheProfile([[0, -0.06 * S], [0.036 * S, -0.05 * S], [0.042 * S, 0.04 * S], [0, 0.08 * S]], 10);
    propHubGeo.rotateX(Math.PI * 0.5);
    const propBladeGeo = makeBeveledExtrude([[0, 0.02 * S], [0.045 * S, 0.07 * S], [0.038 * S, L.rProp], [-0.028 * S, L.rProp * 0.94], [-0.032 * S, 0.05 * S]], 0.012 * S, 0.004 * S);
    const rudderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.26 * S, 0.20 * S, 0.012 * S, 2, 2.5));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.propX;
        makeStrutBetween(`prop_shaft_${tag}`, [px, L.keelY + 0.24 * S, L.propZ + 0.56 * S], [px, L.keelY + 0.17 * S, L.propZ], 0.022 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`prop_strut_${tag}`, [px, L.keelY + 0.34 * S, L.propZ + 0.08 * S], [px, L.keelY + 0.17 * S, L.propZ + 0.04 * S], 0.018 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });

        const propPivot = markNamedPart(mountPivotAtLocal(`propeller_${tag}_pivot`, chassisPivot, [px, L.keelY + 0.17 * S, L.propZ], {
            role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        propPivot.add(makeMesh(`prop_hub_${tag}`, propHubGeo, matBrass));
        for (let b = 0; b < 4; b++) {
            const blade = makeMesh(`prop_blade_${tag}_${b}`, propBladeGeo, matBrass);
            blade.rotation.z = b * Math.PI * 0.5;
            blade.rotation.y = 0.42;
            propPivot.add(blade);
        }

        const rudPivot = markNamedPart(mountPivotAtLocal(`rudder_${tag}_pivot`, chassisPivot, [px, L.keelY + 0.30 * S, L.rudderZ], {
            role: 'rudder_yaw', axes: ['y'], limitsDeg: { y: [-35, 35] }
        }));
        const rudMesh = makeMesh(`rudder_blade_${tag}`, rudderGeo, matHullLower);
        rudMesh.position.set(0, -0.13 * S, -0.04 * S);
        rudPivot.add(rudMesh);
    }
    propHubGeo.dispose();
    propBladeGeo.dispose();
    rudderGeo.dispose();

    // 5. Optional Foredeck Water-Cannon / Patrol Turret (structure knob #1)
    if (L.hasDeckCannon) {
        const turret = buildElevatedTurret(chassisPivot, {
            scale: S,
            baseY: L.deckY + 0.08 * S,
            turretZ: L.turretZ,
            frontDeckY: L.bowDeckY + 0.06 * S,
            pivotName: 'turret_pivot',
            barrelOffsetZ: 0.08 * S,
            trunnionHeight: 0.14 * S,
            cradleHalfW: 0.14 * S,
            recoilStroke: 0.07 * S
        }, { frame: matDarkMetal, trim: matSteel, armor: matCabin });

        const turretBody = makeMesh('deck_cannon_receiver', bakeConvexEdgeHighlight(makeRoundedBox(turret.cradleInnerHalfW * 1.78, 0.18 * S, 0.34 * S, 0.025 * S, 2, 2.4)), matCabin);
        turretBody.position.set(0, 0.02 * S, 0.02 * S);
        const barrelGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.36 * S], [0.042 * S, 0.38 * S], [0.042 * S, 0.46 * S], [0.024 * S, 0.46 * S], [0, 0.44 * S]], 12);
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrelMesh = makeMesh('deck_cannon_barrel', barrelGeo, matSteel);
        barrelMesh.position.set(0, 0.03 * S, 0.16 * S);
        const opticBox = makeMesh('deck_cannon_optic', makeRoundedBox(0.08 * S, 0.07 * S, 0.12 * S, 0.012 * S, 1, 2.4), matOrange);
        opticBox.position.set(0.08 * S, 0.12 * S, 0.04 * S);
        turret.recoilPivot.add(turretBody, barrelMesh, opticBox);
        barrelGeo.dispose();

        addSocket('turret_muzzle', turret.recoilPivot, [0, 0.03 * S, 0.64 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    }

    // 6. Optional Aft Rescue RHIB Inflatable Boat + Asymmetric Port Davit Crane (structure knob #2)
    if (L.hasRescueRhib) {
        const rhibX = 0.06 * S;
        const rhibY = L.deckY + 0.14 * S;
        for (const cz of [L.rhibZ - 0.28 * S, L.rhibZ + 0.28 * S]) {
            const chock = makeMesh(`rhib_chock_${cz > L.rhibZ ? 'f' : 'r'}`, makeRoundedBox(0.56 * S, 0.12 * S, 0.08 * S, 0.015 * S, 1, 2.4), matDarkMetal);
            chock.position.set(rhibX, L.deckY + 0.08 * S, cz);
            chassisPivot.add(chock);
        }
        const rhibFloor = makeMesh('rhib_inner_hull', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.14 * S, 0.92 * S, 0.03 * S, 2, 2.4)), matCabin);
        rhibFloor.position.set(rhibX, rhibY + 0.04 * S, L.rhibZ);
        const rhibPts = [
            [rhibX - 0.24 * S, rhibY + 0.12 * S, L.rhibZ - 0.44 * S],
            [rhibX - 0.26 * S, rhibY + 0.12 * S, L.rhibZ + 0.12 * S],
            [rhibX - 0.14 * S, rhibY + 0.16 * S, L.rhibZ + 0.46 * S],
            [rhibX, rhibY + 0.18 * S, L.rhibZ + 0.56 * S],
            [rhibX + 0.14 * S, rhibY + 0.16 * S, L.rhibZ + 0.46 * S],
            [rhibX + 0.26 * S, rhibY + 0.12 * S, L.rhibZ + 0.12 * S],
            [rhibX + 0.24 * S, rhibY + 0.12 * S, L.rhibZ - 0.44 * S]
        ];
        const rhibCollarGeo = makeTaperedTube(rhibPts, 0.085 * S, 20, 8);
        const rhibCollar = makeMesh('rhib_inflatable_collar', rhibCollarGeo, matOrange);
        const rhibOutboard = makeMesh('rhib_outboard_motor', makeRoundedBox(0.14 * S, 0.24 * S, 0.16 * S, 0.02 * S, 1, 2.4), matDarkMetal);
        rhibOutboard.position.set(rhibX, rhibY + 0.14 * S, L.rhibZ - 0.50 * S);
        chassisPivot.add(rhibFloor, rhibCollar, rhibOutboard);
        rhibCollarGeo.dispose();

        // Asymmetric port-side rescue davit crane
        const davitBase = makeMesh('davit_pedestal', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.02 * S, 2, 2.4), matOrange);
        davitBase.position.set(0.68 * S, L.deckY + 0.14 * S, L.rhibZ + 0.06 * S);
        chassisPivot.add(davitBase);

        const davitPivot = markNamedPart(mountPivotAtLocal('davit_pivot', chassisPivot, [0.68 * S, L.deckY + 0.26 * S, L.rhibZ + 0.06 * S], {
            role: 'crane_yaw', axes: ['y'], limitsDeg: { y: [-60, 60] }
        }));
        const davitOff = makeOffsetGroup(davitPivot, 'davit_offset', { rot: [0, -0.35, 0] });
        makeStrutBetween('davit_boom_main', [0, 0, 0], [-0.46 * S, 0.72 * S, 0], [0.042 * S, 0.032 * S], matOrange, { embed: 0.02 * S, parent: davitOff });
        makeStrutBetween('davit_boom_tip', [-0.46 * S, 0.72 * S, 0], [-0.74 * S, 0.64 * S, 0], [0.032 * S, 0.024 * S], matOrange, { embed: 0.02 * S, parent: davitOff });
        makeStrutBetween('davit_hoist_cable', [-0.72 * S, 0.64 * S, 0], [-0.72 * S, 0.26 * S, 0], 0.009 * S, matSteel, { parent: davitOff });
        const hookBlock = makeMesh('davit_hook_block', makeRoundedBox(0.08 * S, 0.10 * S, 0.08 * S, 0.015 * S, 1, 2.4), matDarkMetal);
        hookBlock.position.set(-0.72 * S, 0.22 * S, 0);
        davitOff.add(hookBlock);
    }

    // Sockets & Colliders
    addSocket('driver_seat', chassisPivot, [0, L.bridgeY + 0.28 * S, L.bridgeZ - 0.10 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.deckY + 0.05 * S, -L.halfL * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_cutter_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_cutter_superstructure',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, L.bridgeY + 0.22 * S, L.cabinZ + 0.05 * S],
        halfExtents: [L.cabinW * 0.52, 0.72 * S, L.cabinL * 0.52],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.hullL * 0.62).toFixed(4)),
            hullLength: Number(L.hullL.toFixed(4)),
            beamWidth: Number(L.beamW.toFixed(4))
        }
    });
}