// Asset: rts_patrol_boat | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// RTS Fast-Attack Patrol Boat with V-chine naval hull, open-pillar bridge, elevated bow autocannon, spinning radar & modular aft missile pods.
// Hero-stylized 16A naval vehicle rig with twin propellers, rudders, 512px hull liveries, and localized night navigation lighting.

export const meta = {
    id: 'rts_patrol_boat',
    name: 'RTS Patrol Boat',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_weapon', 'radar_scanner', 'openable_hatch'],
    sceneTags: ['vehicle', 'boat', 'naval', 'rts', 'patrol', 'military'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_slate', options: ['naval_slate', 'coast_guard', 'stealth_midnight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.2 },
        hasMissilePod: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Naval Patrol', values: { colorway: 'naval_slate', accentColor: '', hullLength: 5.6, hasMissilePod: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Coast Guard', values: { colorway: 'coast_guard', accentColor: '', hullLength: 4.8, hasMissilePod: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Gunboat Open', values: { colorway: 'naval_slate', accentColor: '#FF9E2C', hullLength: 6.4, hasMissilePod: true, openAmount: 0.7, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Stealth', values: { colorway: 'stealth_midnight', accentColor: '#00E5FF', hullLength: 5.8, hasMissilePod: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rescue Cutter', values: { colorway: 'coast_guard', accentColor: '#FF5722', hullLength: 5.2, hasMissilePod: false, openAmount: 0.5, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_naval_dockyard', 'rts_amphibious_apc', 'rts_coastal_radar_tower', 'rts_harbor_gunboat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeLoftSurface, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, buildElevatedTurret,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_slate', 'coast_guard', 'stealth_midnight'], 'naval_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.8, 6.4, 5.6);
    const hasMissilePod = options.hasMissilePod !== undefined ? Boolean(options.hasMissilePod) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasMissilePod, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        naval_slate: {
            hull: '#687686', superStruct: '#8290A0', deck: '#47505A',
            boot: '#9C3B36', trim: '#2A3038', accent: '#FF9E2C',
            light: '#FFF3C4', hullCode: 'PT-07'
        },
        coast_guard: {
            hull: '#EEF5FB', superStruct: '#F4F8FC', deck: '#55606C',
            boot: '#B83333', trim: '#262C34', accent: '#FF5722',
            light: '#FFE9A8', hullCode: 'CG-14'
        },
        stealth_midnight: {
            hull: '#2E3440', superStruct: '#3A4250', deck: '#232830',
            boot: '#4C2A2E', trim: '#1B1F26', accent: '#00E5FF',
            light: '#00E5FF', hullCode: 'ST-09'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_slate;
    const accentHex = resolveHex(accentColor, pal.accent);
    const lightHex = resolveHex(accentColor, pal.light);

    const len = hullLength * S;
    const halfL = len * 0.5;
    const L = strictLayout({
        S,
        hullLength: len,
        halfL,
        beamW: 2.08 * S,
        halfBeam: 1.04 * S,
        keelY: 0.14 * S,
        chineY: 0.36 * S,
        deckY: 0.74 * S,
        bowDeckY: 0.94 * S,
        turretZ: halfL * 0.50,
        cabinZ: -halfL * 0.04,
        cabinW: 1.38 * S,
        cabinD: 1.66 * S,
        cabinLowerH: 0.54 * S,
        bridgeFloorY: 0.74 * S + 0.52 * S,
        bridgeRoofY: 0.74 * S + 1.16 * S,
        bridgeW: 1.24 * S,
        bridgeD: 1.32 * S,
        aftDeckZ: -halfL * 0.60,
        rProp: 0.15 * S,
        rBuoy: 0.14 * S,
        rBarrel: 0.044 * S,
        hasMissilePod: hasMissilePod ? 1 : 0
    });

    const matHull = makeMat('mat_boat_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.16, microKind: 'panel_lines'
    });
    const matSuper = makeMat('mat_boat_super', 'primary_surface', {
        color: pal.superStruct, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines'
    });
    const matDeck = makeMat('mat_boat_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.84, metalness: 0.05, microKind: 'rubber'
    });
    const matBoot = makeMat('mat_boat_boot', 'secondary_trim', {
        color: pal.boot, roughness: 0.62, metalness: 0.08
    });
    const matTrim = makeMat('mat_boat_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'rubber'
    });
    const matDarkMetal = makeMat('mat_boat_dark_metal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSteel = makeMat('mat_boat_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBronze = makeMat('mat_boat_bronze', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.58, hdrMetalness: 0.92
    });
    const matAccent = makeMat('mat_boat_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.42, metalness: 0.12
    });
    const matBuoy = makeMat('mat_boat_buoy', 'cloth_accent', {
        color: '#FF5E2B', roughness: 0.48, metalness: 0.04
    });
    const matRope = makeMat('mat_boat_rope', 'wood_natural', {
        color: '#C9A875', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_boat_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.16,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matSearchLight = makeMat('mat_boat_searchlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_boat_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_boat_nav_stbd', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.22,
        nightEmissive: '#00E676', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalHullLivery = makeCanvasDecal('decal_hull_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.06, h * 0.85);
        ctx.lineTo(w * 0.18, h * 0.15);
        ctx.lineTo(w * 0.28, h * 0.15);
        ctx.lineTo(w * 0.16, h * 0.85);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.moveTo(w * 0.21, h * 0.85);
        ctx.lineTo(w * 0.33, h * 0.15);
        ctx.lineTo(w * 0.38, h * 0.15);
        ctx.lineTo(w * 0.26, h * 0.85);
        ctx.closePath();
        ctx.fill();
        ctx.font = `bold ${Math.round(h * 0.56)}px monospace`;
        ctx.fillStyle = colorway === 'coast_guard' ? '#1E2530' : '#F2F7FC';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.hullCode, w * 0.42, h * 0.54, w * 0.54);
    }, { width: 512, height: 160, roughness: 0.52, metalness: 0.06, alphaTest: 0.25 });

    const decalSonarScreen = makeCanvasDecal('decal_sonar_screen', (ctx, w, h) => {
        ctx.fillStyle = '#091820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        for (const r of [0.16, 0.30, 0.43]) {
            ctx.beginPath();
            ctx.arc(w * 0.34, h * 0.5, h * r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(0, 229, 255, 0.25)';
        ctx.beginPath();
        ctx.moveTo(w * 0.34, h * 0.5);
        ctx.arc(w * 0.34, h * 0.5, h * 0.43, -0.7, -0.15);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(w * 0.42, h * 0.34, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('HDG 042', w * 0.65, h * 0.34, w * 0.30);
        ctx.fillText('SPD 28KT', w * 0.65, h * 0.58, w * 0.30);
        ctx.fillText('SYS OK', w * 0.65, h * 0.80, w * 0.30);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.45,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
    });

    const decalDeckHazard = makeCanvasDecal('decal_deck_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F5C443';
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F5C443';
        ctx.font = `bold ${Math.round(h * 0.32)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DANGER BLAST', w * 0.5, h * 0.5, w * 0.82);
    }, { width: 512, height: 192, roughness: 0.72, metalness: 0.04, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_slate;
        const ax = rHex(applied.accentColor, p.accent);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_boat_hull) matByName.mat_boat_hull.color.set(p.hull);
        if (matByName.mat_boat_super) matByName.mat_boat_super.color.set(p.superStruct);
        if (matByName.mat_boat_deck) matByName.mat_boat_deck.color.set(p.deck);
        if (matByName.mat_boat_boot) matByName.mat_boat_boot.color.set(p.boot);
        if (matByName.mat_boat_accent) matByName.mat_boat_accent.color.set(ax);
        if (matByName.mat_boat_searchlight) {
            matByName.mat_boat_searchlight.color.set(lx);
            setDayEmissive(matByName.mat_boat_searchlight, lx, 0.25);
            setNightEmissive(matByName.mat_boat_searchlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    const makeHullSection = (halfB, chineB, keelY, chineY, deckY, crownY) => [
        [0, keelY],
        [chineB * 0.56, keelY + (chineY - keelY) * 0.34],
        [chineB, chineY],
        [halfB, deckY - 0.03 * S],
        [halfB * 0.90, deckY],
        [0, crownY],
        [-halfB * 0.90, deckY],
        [-halfB, deckY - 0.03 * S],
        [-chineB, chineY],
        [-chineB * 0.56, keelY + (chineY - keelY) * 0.34]
    ];

    const hullPts = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.50],
        [0, 0, 0],
        [0, 0, L.halfL * 0.45],
        [0, 0, L.halfL * 0.80],
        [0, 0, L.halfL]
    ];
    const hullStations = [
        { t: 0.0, profile: makeHullSection(L.halfBeam * 0.86, L.halfBeam * 0.78, L.keelY + 0.05 * S, L.chineY, L.deckY - 0.02 * S, L.deckY) },
        { t: 0.26, profile: makeHullSection(L.halfBeam * 0.98, L.halfBeam * 0.88, L.keelY, L.chineY, L.deckY, L.deckY + 0.025 * S) },
        { t: 0.54, profile: makeHullSection(L.halfBeam, L.halfBeam * 0.90, L.keelY, L.chineY + 0.02 * S, L.deckY + 0.02 * S, L.deckY + 0.045 * S) },
        { t: 0.76, profile: makeHullSection(L.halfBeam * 0.76, L.halfBeam * 0.58, L.keelY + 0.04 * S, L.chineY + 0.07 * S, L.deckY + 0.09 * S, L.deckY + 0.11 * S) },
        { t: 0.92, profile: makeHullSection(L.halfBeam * 0.32, L.halfBeam * 0.20, L.keelY + 0.14 * S, L.chineY + 0.18 * S, L.bowDeckY - 0.03 * S, L.bowDeckY - 0.01 * S) },
        { t: 1.0, profile: makeHullSection(0.055 * S, 0.028 * S, L.keelY + 0.24 * S, L.chineY + 0.28 * S, L.bowDeckY, L.bowDeckY + 0.01 * S) }
    ];
    const hullGeo = makeLoftSurface(hullPts, hullStations, {
        tubularSeg: 26, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const hullMesh = markNamedPart(makeMesh('boat_main_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const bootStations = [
        { t: 0.0, profile: makeHullSection(L.halfBeam * 0.81, L.halfBeam * 0.79, L.keelY + 0.03 * S, L.chineY - 0.01 * S, L.chineY + 0.04 * S, L.chineY + 0.05 * S) },
        { t: 0.35, profile: makeHullSection(L.halfBeam * 0.92, L.halfBeam * 0.89, L.keelY - 0.015 * S, L.chineY - 0.01 * S, L.chineY + 0.05 * S, L.chineY + 0.06 * S) },
        { t: 0.72, profile: makeHullSection(L.halfBeam * 0.64, L.halfBeam * 0.60, L.keelY + 0.02 * S, L.chineY + 0.05 * S, L.chineY + 0.11 * S, L.chineY + 0.12 * S) },
        { t: 1.0, profile: makeHullSection(0.04 * S, 0.024 * S, L.keelY + 0.22 * S, L.chineY + 0.26 * S, L.chineY + 0.30 * S, L.chineY + 0.31 * S) }
    ];
    const bootGeo = makeLoftSurface(hullPts, bootStations, {
        tubularSeg: 20, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    chassisPivot.add(makeMesh('hull_antifouling_boot', bootGeo, matBoot));
    bootGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skeg = makeMesh(`bilge_keel_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.14 * S, L.hullLength * 0.56, 0.016 * S, 2, 2.4)), matBoot);
        skeg.position.set(sgn * 0.44 * S, 0.07 * S, -0.18 * S);
        chassisPivot.add(skeg);

        const railPts = [
            [sgn * L.halfBeam * 0.87, L.deckY - 0.03 * S, -L.halfL + 0.02 * S],
            [sgn * (L.halfBeam + 0.015 * S), L.deckY - 0.01 * S, -L.halfL * 0.35],
            [sgn * (L.halfBeam + 0.02 * S), L.deckY + 0.01 * S, L.halfL * 0.10],
            [sgn * L.halfBeam * 0.77, L.deckY + 0.08 * S, L.halfL * 0.56],
            [sgn * L.halfBeam * 0.33, L.bowDeckY - 0.04 * S, L.halfL * 0.86],
            [sgn * 0.04 * S, L.bowDeckY - 0.01 * S, L.halfL - 0.02 * S]
        ];
        const railGeo = makeTaperedTube(railPts, [0.052 * S, 0.058 * S, 0.058 * S, 0.054 * S, 0.048 * S, 0.042 * S], 20, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        chassisPivot.add(makeMesh(`gunwale_rub_rail_${tag}`, railGeo, matTrim));
        railGeo.dispose();

        const plate = makeMesh(`hull_number_plate_${tag}`, makeRoundedBox(0.024 * S, 0.24 * S, 0.92 * S, 0.006 * S, 1, 2.4), matHull);
        plate.position.set(sgn * (L.halfBeam * 0.90), L.deckY - 0.16 * S, L.halfL * 0.28);
        plate.rotation.y = sgn * -0.18;
        chassisPivot.add(plate);
        mountSurfaceDecal(`hull_livery_${tag}`, plate, decalHullLivery, [0.84 * S, 0.21 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005, conformToSurface: 'auto'
        });
    }

    const deckPlate = makeMesh('main_nonskid_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.78, 0.05 * S, L.hullLength * 0.68, 0.012 * S, 2, 2.4)), matDeck);
    deckPlate.position.set(0, L.deckY + 0.015 * S, -L.halfL * 0.12);
    chassisPivot.add(deckPlate);

    const bwPts = [[-0.66 * S, 0], [0, 0.28 * S], [0.66 * S, 0], [0.58 * S, -0.06 * S], [0, 0.19 * S], [-0.58 * S, -0.06 * S]];
    const bwGeo = makeBeveledExtrude(bwPts, 0.15 * S, 0.014 * S, { axis: 'y' });
    const breakwater = makeMesh('bow_breakwater_shield', bwGeo, matSuper);
    breakwater.position.set(0, L.deckY + 0.06 * S, L.halfL * 0.66);
    chassisPivot.add(breakwater);
    bwGeo.dispose();

    const cleatGeo = makeRoundedBox(0.07 * S, 0.08 * S, 0.16 * S, 0.014 * S, 1, 2.4);
    for (const [cx, cz] of [[0.58 * S, L.halfL * 0.56], [-0.58 * S, L.halfL * 0.56], [0.76 * S, -L.halfL * 0.84], [-0.76 * S, -L.halfL * 0.84]]) {
        const bollard = makeMesh(`deck_bollard_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'a'}`, cleatGeo, matDarkMetal);
        bollard.position.set(cx, L.deckY + 0.05 * S, cz);
        chassisPivot.add(bollard);
    }
    cleatGeo.dispose();

    const bowAnchorBase = makeMesh('bow_anchor_winch', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.22 * S, 0.018 * S, 2, 2.4)), matDarkMetal);
    bowAnchorBase.position.set(0, L.deckY + 0.10 * S, L.halfL * 0.78);
    chassisPivot.add(bowAnchorBase);

    const turret = buildElevatedTurret(chassisPivot, {
        scale: S, baseY: L.deckY + 0.02 * S, turretZ: L.turretZ,
        pivotName: 'turret_pivot', barrelOffsetZ: 0.12 * S,
        trunnionHeight: 0.22 * S, cradleHalfW: 0.19 * S, recoilStroke: 0.14 * S
    }, { frame: matDarkMetal, trim: matTrim, armor: matSuper });

    const shieldW = turret.cradleInnerHalfW * 2.35;
    const shieldBody = makeMesh('turret_armor_shield', bakeConvexEdgeHighlight(makeRoundedBox(shieldW, 0.30 * S, 0.36 * S, 0.024 * S, 2, 2.4, 0.88)), matSuper);
    shieldBody.position.set(0, 0.18 * S, -0.04 * S);
    const ammoDrumGeo = makeLatheProfile([[0, -0.09 * S], [0.11 * S, -0.09 * S], [0.11 * S, 0.09 * S], [0, 0.09 * S]], 12);
    ammoDrumGeo.rotateZ(-Math.PI * 0.5);
    const ammoDrum = makeMesh('turret_ammo_drum', ammoDrumGeo, matDarkMetal);
    ammoDrum.position.set(shieldW * 0.5 + 0.07 * S, 0.18 * S, -0.06 * S);
    const opticPod = makeMesh('turret_optic_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.10 * S, 0.16 * S, 0.014 * S, 1, 2.4)), matTrim);
    opticPod.position.set(-shieldW * 0.34, 0.35 * S, 0.02 * S);
    const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.06 * S, 0.05 * S, 0.025 * S, 0.008 * S, 1, 2.4), matSearchLight, false);
    opticLens.position.set(-shieldW * 0.34, 0.35 * S, 0.10 * S);
    turret.turretYaw.add(shieldBody, ammoDrum, opticPod, opticLens);
    ammoDrumGeo.dispose();

    const receiverW = turret.cradleInnerHalfW * 1.65;
    const receiver = makeMesh('cannon_receiver', bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.18 * S, 0.44 * S, 0.02 * S, 2, 2.5)), matDarkMetal);
    receiver.position.set(0, 0, 0.06 * S);
    const mantlet = makeMesh('cannon_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(receiverW * 1.12, 0.16 * S, 0.14 * S, 0.018 * S, 2, 2.4)), matAccent);
    mantlet.position.set(0, 0, 0.24 * S);
    turret.barrelPitch.add(receiver, mantlet);

    const barrelLen = 0.94 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.45, 0], [L.rBarrel * 1.45, 0.22 * S],
        [L.rBarrel * 1.18, 0.25 * S], [L.rBarrel, 0.78 * S],
        [L.rBarrel * 1.38, 0.80 * S], [L.rBarrel * 1.38, barrelLen], [0, barrelLen]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('cannon_barrel', barrelGeo, matSteel));
    barrelMesh.position.set(0, 0, 0.20 * S);
    turret.recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    const cabinLower = markNamedPart(makeMesh('wheelhouse_lower_cabin', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, L.cabinLowerH, L.cabinD, 0.036 * S, 2, 2.4, 0.94)), matSuper));
    cabinLower.position.set(0, L.deckY + L.cabinLowerH * 0.5 - 0.02 * S, L.cabinZ);
    chassisPivot.add(cabinLower);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, pz] of [[-0.36 * S], [0.24 * S]].map((v, i) => [i, v[0]])) {
            const portFrame = makeMesh(`cabin_porthole_${tag}_${idx}`, makeRecessedPanel(0.06 * S, 0.16 * S, 0.26 * S, 0.022 * S, 0.03 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matDarkMetal);
            portFrame.position.set(sgn * (L.cabinW * 0.49), L.deckY + L.cabinLowerH * 0.58, L.cabinZ + pz);
            const portGlass = makeMesh(`cabin_porthole_glass_${tag}_${idx}`, makeRoundedBox(0.02 * S, 0.11 * S, 0.20 * S, 0.006 * S, 1, 2.4), matGlass, false);
            portGlass.position.set(sgn * (L.cabinW * 0.495), L.deckY + L.cabinLowerH * 0.58, L.cabinZ + pz);
            portGlass.userData.aoOccluder = false;
            chassisPivot.add(portFrame, portGlass);
        }
    }

    const rearDoor = makeMesh('cabin_rear_door', makeRecessedPanel(0.46 * S, 0.44 * S, 0.06 * S, 0.03 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' }), matDarkMetal);
    rearDoor.position.set(0, L.deckY + 0.24 * S, L.cabinZ - L.cabinD * 0.5 - 0.01 * S);
    chassisPivot.add(rearDoor);

    const bridgeRoof = markNamedPart(makeMesh('wheelhouse_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 1.06, 0.10 * S, L.bridgeD * 1.12, 0.024 * S, 2, 2.4)), matSuper));
    bridgeRoof.position.set(0, L.bridgeRoofY, L.cabinZ + 0.04 * S);
    const roofVisor = makeMesh('bridge_front_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 1.08, 0.055 * S, 0.26 * S, 0.014 * S, 2, 2.4)), matAccent);
    roofVisor.position.set(0, L.bridgeRoofY + 0.015 * S, L.cabinZ + L.bridgeD * 0.58);
    roofVisor.rotation.x = 0.18;
    chassisPivot.add(bridgeRoof, roofVisor);

    const bFrontZ = L.cabinZ + L.bridgeD * 0.48;
    const bRearZ = L.cabinZ - L.bridgeD * 0.46;
    const bTopFrontZ = bFrontZ + 0.09 * S;
    const pillarPairs = [
        [[L.bridgeW * 0.46, L.bridgeFloorY, bFrontZ], [L.bridgeW * 0.44, L.bridgeRoofY, bTopFrontZ]],
        [[-L.bridgeW * 0.46, L.bridgeFloorY, bFrontZ], [-L.bridgeW * 0.44, L.bridgeRoofY, bTopFrontZ]],
        [[0, L.bridgeFloorY, bFrontZ + 0.02 * S], [0, L.bridgeRoofY, bTopFrontZ + 0.02 * S]],
        [[L.bridgeW * 0.46, L.bridgeFloorY, L.cabinZ], [L.bridgeW * 0.44, L.bridgeRoofY, L.cabinZ]],
        [[-L.bridgeW * 0.46, L.bridgeFloorY, L.cabinZ], [-L.bridgeW * 0.44, L.bridgeRoofY, L.cabinZ]],
        [[L.bridgeW * 0.46, L.bridgeFloorY, bRearZ], [L.bridgeW * 0.44, L.bridgeRoofY, bRearZ]],
        [[-L.bridgeW * 0.46, L.bridgeFloorY, bRearZ], [-L.bridgeW * 0.44, L.bridgeRoofY, bRearZ]]
    ];
    pillarPairs.forEach(([pA, pB], idx) => {
        makeStrutBetween(`bridge_pillar_${idx}`, pA, pB, 0.036 * S, matTrim, { embed: 0.03 * S, parent: chassisPivot });
    });

    const bridgeBackWall = makeMesh('bridge_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.92, L.bridgeRoofY - L.bridgeFloorY, 0.09 * S, 0.016 * S, 2, 2.4)), matSuper);
    bridgeBackWall.position.set(0, (L.bridgeFloorY + L.bridgeRoofY) * 0.5, bRearZ);
    chassisPivot.add(bridgeBackWall);

    const glassH = (L.bridgeRoofY - L.bridgeFloorY) * 0.88;
    const glassMidY = (L.bridgeFloorY + L.bridgeRoofY) * 0.5;
    const frontGlass = makeMesh('bridge_glass_front', makeRoundedBox(L.bridgeW * 0.88, glassH, 0.024 * S, 0.006 * S, 1, 2.4), matGlass, false);
    frontGlass.position.set(0, glassMidY, (bFrontZ + bTopFrontZ) * 0.5);
    frontGlass.rotation.x = -0.14;
    frontGlass.userData.aoOccluder = false;
    chassisPivot.add(frontGlass);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideGlass = makeMesh(`bridge_glass_${tag}`, makeRoundedBox(0.024 * S, glassH, L.bridgeD * 0.88, 0.006 * S, 1, 2.4), matGlass, false);
        sideGlass.position.set(sgn * L.bridgeW * 0.45, glassMidY, L.cabinZ + 0.02 * S);
        sideGlass.userData.aoOccluder = false;
        chassisPivot.add(sideGlass);

        const navHousing = makeMesh(`nav_light_box_${tag}`, makeRoundedBox(0.09 * S, 0.09 * S, 0.14 * S, 0.014 * S, 1, 2.4), matTrim);
        navHousing.position.set(sgn * (L.bridgeW * 0.56), L.bridgeRoofY + 0.01 * S, L.cabinZ + L.bridgeD * 0.25);
        const navLamp = makeMesh(`nav_light_lens_${tag}`, makeRoundedBox(0.055 * S, 0.055 * S, 0.05 * S, 0.01 * S, 1, 2.4), sgn > 0 ? matNavPort : matNavStbd, false);
        navLamp.position.set(sgn * (L.bridgeW * 0.58), L.bridgeRoofY + 0.01 * S, L.cabinZ + L.bridgeD * 0.32);
        chassisPivot.add(navHousing, navLamp);

        const slBody = makeMesh(`searchlight_body_${tag}`, makeRoundedBox(0.12 * S, 0.11 * S, 0.16 * S, 0.02 * S, 1, 2.4), matDarkMetal);
        slBody.position.set(sgn * 0.34 * S, L.bridgeRoofY + 0.10 * S, L.cabinZ + L.bridgeD * 0.42);
        const slLens = makeMesh(`searchlight_lens_${tag}`, makeRoundedBox(0.08 * S, 0.075 * S, 0.03 * S, 0.01 * S, 1, 2.4), matSearchLight, false);
        slLens.position.set(sgn * 0.34 * S, L.bridgeRoofY + 0.10 * S, L.cabinZ + L.bridgeD * 0.50);
        chassisPivot.add(slBody, slLens);

        const raftGeo = makeLatheProfile([[0, -0.18 * S], [0.095 * S, -0.18 * S], [0.105 * S, 0], [0.095 * S, 0.18 * S], [0, 0.18 * S]], 10);
        raftGeo.rotateX(Math.PI * 0.5);
        const raft = makeMesh(`liferaft_canister_${tag}`, raftGeo, matSuper);
        raft.position.set(sgn * (L.cabinW * 0.52), L.deckY + 0.46 * S, L.cabinZ - 0.52 * S);
        chassisPivot.add(raft);
        raftGeo.dispose();
    }

    const helmConsole = makeMesh('bridge_helm_console', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.74, 0.28 * S, 0.30 * S, 0.02 * S, 2, 2.4)), matTrim);
    helmConsole.position.set(0, L.bridgeFloorY + 0.14 * S, bFrontZ - 0.20 * S);
    chassisPivot.add(helmConsole);
    mountSurfaceDecal('bridge_sonar_display', helmConsole, decalSonarScreen, [0.46 * S, 0.18 * S], {
        face: '-z', surfaceOffset: 0.005, offsetUV: [0, 0.03 * S]
    });

    const wheelRing = makeMesh('bridge_helm_wheel', new THREE.TorusGeometry(0.11 * S, 0.016 * S, 6, 14), matSteel);
    wheelRing.position.set(0, L.bridgeFloorY + 0.28 * S, bFrontZ - 0.38 * S);
    wheelRing.rotation.x = 0.42;
    const helmSeat = makeMesh('bridge_captain_seat', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.36 * S, 0.28 * S, 0.024 * S, 2, 2.4)), matTrim);
    helmSeat.position.set(0, L.bridgeFloorY + 0.18 * S, L.cabinZ - 0.16 * S);
    chassisPivot.add(wheelRing, helmSeat);

    const mastTopY = L.bridgeRoofY + 0.88 * S;
    const mastZ = L.cabinZ - 0.18 * S;
    makeStrutBetween('mast_leg_l', [0.24 * S, L.bridgeRoofY, mastZ + 0.14 * S], [0.06 * S, mastTopY, mastZ - 0.06 * S], 0.032 * S, matSuper, { embed: 0.03 * S, parent: chassisPivot });
    makeStrutBetween('mast_leg_r', [-0.24 * S, L.bridgeRoofY, mastZ + 0.14 * S], [-0.06 * S, mastTopY, mastZ - 0.06 * S], 0.032 * S, matSuper, { embed: 0.03 * S, parent: chassisPivot });
    makeStrutBetween('mast_leg_aft', [0, L.bridgeRoofY, mastZ - 0.24 * S], [0, mastTopY, mastZ - 0.06 * S], 0.036 * S, matSuper, { embed: 0.03 * S, parent: chassisPivot });
    makeStrutBetween('mast_yardarm', [-0.46 * S, mastTopY - 0.24 * S, mastZ - 0.04 * S], [0.46 * S, mastTopY - 0.24 * S, mastZ - 0.04 * S], 0.022 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });

    const radarPedestal = makeMesh('radar_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.22 * S, 0.02 * S, 2, 2.4)), matDarkMetal);
    radarPedestal.position.set(0, mastTopY + 0.04 * S, mastZ - 0.06 * S);
    chassisPivot.add(radarPedestal);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, mastTopY + 0.14 * S, mastZ - 0.06 * S], {
        role: 'radar_spinner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.085 * S, 0.11 * S, 0.018 * S, 2, 2.5)), matSuper);
    const radarTip = makeMesh('radar_scanner_accent', makeRoundedBox(0.76 * S, 0.035 * S, 0.125 * S, 0.008 * S, 1, 2.4), matAccent);
    radarPivot.add(radarBar, radarTip);

    // Hero Asymmetry: Starboard (-X) lifebuoy + whip antenna, Port (+X) boarding ladder + aft mooring coil
    const buoyMesh = makeMesh('stbd_lifebuoy', new THREE.TorusGeometry(L.rBuoy, 0.044 * S, 8, 16), matBuoy);
    buoyMesh.rotation.y = Math.PI * 0.5;
    buoyMesh.position.set(-L.cabinW * 0.51, L.deckY + 0.28 * S, L.cabinZ + 0.44 * S);
    makeStrutBetween('stbd_whip_antenna', [-L.bridgeW * 0.46, L.bridgeRoofY, L.cabinZ - 0.44 * S], [-L.bridgeW * 0.58, L.bridgeRoofY + 1.05 * S, L.cabinZ - 0.66 * S], [0.016 * S, 0.006 * S], matSteel, { embed: 0.03 * S, parent: chassisPivot });
    chassisPivot.add(buoyMesh);

    const ladderX = L.cabinW * 0.50;
    const ladderZ = L.cabinZ - 0.10 * S;
    makeStrutBetween('port_ladder_rail_f', [ladderX, L.deckY + 0.02 * S, ladderZ + 0.14 * S], [ladderX, L.bridgeRoofY + 0.02 * S, ladderZ + 0.14 * S], 0.016 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });
    makeStrutBetween('port_ladder_rail_a', [ladderX, L.deckY + 0.02 * S, ladderZ - 0.14 * S], [ladderX, L.bridgeRoofY + 0.02 * S, ladderZ - 0.14 * S], 0.016 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });
    for (let i = 0; i < 4; i++) {
        const ry = L.deckY + (0.20 + i * 0.24) * S;
        makeStrutBetween(`port_ladder_rung_${i}`, [ladderX, ry, ladderZ - 0.14 * S], [ladderX, ry, ladderZ + 0.14 * S], 0.012 * S, matSteel, { embed: 0.01 * S, parent: chassisPivot });
    }
    const ropeCoil = makeMesh('port_rope_coil', new THREE.TorusGeometry(0.13 * S, 0.042 * S, 7, 14), matRope);
    ropeCoil.rotation.x = Math.PI * 0.5;
    ropeCoil.position.set(0.56 * S, L.deckY + 0.075 * S, -L.halfL * 0.78);
    chassisPivot.add(ropeCoil);

    // Aft engine bay & articulated hatch (state knob openAmount)
    const engineDeckBase = makeMesh('aft_engine_housing', makeRecessedPanel(1.06 * S, 0.14 * S, 0.88 * S, 0.06 * S, 0.06 * S, 0.012 * S, { upAxis: '+y' }), matDarkMetal);
    engineDeckBase.position.set(0, L.deckY + 0.07 * S, L.aftDeckZ - 0.18 * S);
    chassisPivot.add(engineDeckBase);

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', chassisPivot, [0, L.deckY + 0.14 * S, L.aftDeckZ + 0.24 * S], {
        role: 'cargo_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] }, defaultOpenRatio: 0
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 1.1, 0, 0] });
    const hatchLid = makeMesh('aft_engine_hatch_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.055 * S, 0.78 * S, 0.014 * S, 2, 2.4)), matSuper);
    hatchLid.position.set(0, 0.025 * S, -0.40 * S);
    hatchOffset.add(hatchLid);
    mountSurfaceDecal('aft_hatch_hazard', hatchLid, decalDeckHazard, [0.76 * S, 0.28 * S], {
        face: '+y', surfaceOffset: 0.005, conformToSurface: 'auto'
    });

    const funnelGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.10 * S, 0.42 * S], [0.08 * S, 0.46 * S], [0, 0.46 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const funnel = makeMesh(`exhaust_funnel_${tag}`, funnelGeo, matDarkMetal);
        funnel.position.set(sgn * 0.44 * S, L.deckY + 0.18 * S, L.cabinZ - L.cabinD * 0.54);
        funnel.rotation.x = -0.22;
        chassisPivot.add(funnel);
    }
    funnelGeo.dispose();

    // Structural knob: Aft Twin Missile Pods vs Utility Cargo Rack
    if (hasMissilePod) {
        const podPedestal = makeMesh('missile_pod_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.18 * S, 0.56 * S, 0.02 * S, 2, 2.4)), matDarkMetal);
        podPedestal.position.set(0, L.deckY + 0.22 * S, L.aftDeckZ + 0.34 * S);
        chassisPivot.add(podPedestal);

        const capGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.055 * S, 0.05 * S], [0, 0.08 * S]], 10);
        capGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const podGrp = makeGroup(`missile_pod_${tag}`);
            podGrp.position.set(sgn * 0.44 * S, L.deckY + 0.48 * S, L.aftDeckZ + 0.32 * S);
            podGrp.rotation.x = -0.32;
            const box = makeMesh(`missile_box_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, 0.72 * S, 0.024 * S, 2, 2.4)), matSuper);
            const band = makeMesh(`missile_band_${tag}`, makeRoundedBox(0.38 * S, 0.36 * S, 0.12 * S, 0.014 * S, 1, 2.4), matAccent);
            podGrp.add(box, band);
            for (const [mx, my] of [[-0.08 * S, 0.08 * S], [0.08 * S, 0.08 * S], [-0.08 * S, -0.08 * S], [0.08 * S, -0.08 * S]]) {
                const cap = makeMesh(`missile_cap_${tag}_${mx > 0 ? 'a' : 'b'}_${my > 0 ? 't' : 'd'}`, capGeo, matBoot);
                cap.position.set(mx, my, 0.36 * S);
                podGrp.add(cap);
            }
            chassisPivot.add(podGrp);
        }
        capGeo.dispose();
    } else {
        const cargoCrate = makeMesh('aft_supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.34 * S, 0.54 * S, 0.022 * S, 2, 2.4)), matAccent);
        cargoCrate.position.set(-0.08 * S, L.deckY + 0.30 * S, L.aftDeckZ + 0.32 * S);
        const strapGeo = makeRoundedBox(0.79 * S, 0.36 * S, 0.06 * S, 0.01 * S, 1, 2.4);
        for (const sz of [-0.14 * S, 0.14 * S]) {
            const strap = makeMesh(`cargo_strap_${sz > 0 ? 'f' : 'a'}`, strapGeo, matTrim);
            strap.position.set(-0.08 * S, L.deckY + 0.30 * S, L.aftDeckZ + 0.32 * S + sz);
            chassisPivot.add(strap);
        }
        strapGeo.dispose();
        chassisPivot.add(cargoCrate);
    }

    // Stern transom swim platform, twin propellers & twin rudders
    const sternStep = makeMesh('stern_transom_platform', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.72, 0.07 * S, 0.24 * S, 0.016 * S, 2, 2.4)), matTrim);
    sternStep.position.set(0, L.chineY + 0.10 * S, -L.halfL - 0.08 * S);
    chassisPivot.add(sternStep);

    const bladeGeo = makeRoundedBox(0.055 * S, L.rProp * 0.92, 0.016 * S, 0.008 * S, 1, 2.4);
    const hubGeo = makeLatheProfile([[0, -0.05 * S], [0.042 * S, -0.04 * S], [0.036 * S, 0.05 * S], [0, 0.07 * S]], 10);
    hubGeo.rotateX(-Math.PI * 0.5);
    const rudderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.28 * S, 0.22 * S, 0.010 * S, 2, 2.4));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * 0.36 * S;
        const propY = L.keelY + 0.05 * S;
        const propZ = -L.halfL + 0.28 * S;

        makeStrutBetween(`prop_shaft_${tag}`, [px, propY + 0.12 * S, propZ + 0.56 * S], [px, propY, propZ], 0.024 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot });
        makeStrutBetween(`prop_strut_${tag}`, [px, L.chineY - 0.02 * S, propZ + 0.08 * S], [px, propY, propZ + 0.04 * S], 0.020 * S, matDarkMetal, { embed: 0.03 * S, parent: chassisPivot });

        const propPivot = markNamedPart(mountPivotAtLocal(`propeller_${tag}_pivot`, chassisPivot, [px, propY, propZ], {
            role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        propPivot.add(makeMesh(`prop_hub_${tag}`, hubGeo, matBronze));
        for (let b = 0; b < 3; b++) {
            const ang = (b * Math.PI * 2) / 3;
            const bGrp = makeGroup(`prop_blade_grp_${tag}_${b}`);
            bGrp.rotation.z = ang;
            const blade = makeMesh(`prop_blade_${tag}_${b}`, bladeGeo, matBronze);
            blade.position.set(0, L.rProp * 0.52, 0);
            blade.rotation.y = 0.42;
            bGrp.add(blade);
            propPivot.add(bGrp);
        }

        const rudderPivot = markNamedPart(mountPivotAtLocal(`rudder_${tag}_pivot`, chassisPivot, [px, propY + 0.14 * S, -L.halfL + 0.06 * S], {
            role: 'rudder_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        }));
        const rudderBlade = makeMesh(`rudder_blade_${tag}`, rudderGeo, matDarkMetal);
        rudderBlade.position.set(0, -0.10 * S, -0.06 * S);
        rudderPivot.add(rudderBlade);

        addSocket(`thruster_fx_${sgn > 0 ? 1 : 2}`, chassisPivot, [px, propY, -L.halfL - 0.06 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    bladeGeo.dispose();
    hubGeo.dispose();
    rudderGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0, L.bridgeFloorY + 0.24 * S, L.cabinZ - 0.16 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0, barrelLen + 0.22 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addCollider({
        name: 'col_boat_hull', type: 'box', parentNode: chassisPivot,
        center: [0, L.deckY * 0.52, 0], halfExtents: [L.halfBeam * 0.96, L.deckY * 0.50, L.halfL * 0.96],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_boat_superstructure', type: 'box', parentNode: chassisPivot,
        center: [0, (L.deckY + L.bridgeRoofY) * 0.5, L.cabinZ],
        halfExtents: [L.cabinW * 0.52, (L.bridgeRoofY - L.deckY) * 0.52, L.cabinD * 0.52],
        layer: 'vehicle'
    });
    addAutoCollider(turret.turretYaw, { name: 'col_boat_turret', type: 'box', parentNode: turret.turretYaw, layer: 'vehicle' });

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
            envelopeLength: Number(L.hullLength.toFixed(4)),
            cabinClearance: Number((L.bridgeRoofY - L.bridgeFloorY).toFixed(4)),
            beamWidth: Number(L.beamW.toFixed(4))
        }
    });
}