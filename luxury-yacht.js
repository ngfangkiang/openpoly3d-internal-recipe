// Asset: luxury_yacht | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Luxury Motor Yacht
// Features: Deep-V lofted hull, open-pillar glazed salon, sliding door, hydraulic swim transom, optional flybridge & twin bronze props.

export const meta = {
    id: 'luxury_yacht',
    name: 'Luxury Motor Yacht',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'watercraft', 'openable_doors', 'flybridge_deck'],
    sceneTags: ['vehicle', 'yacht', 'luxury', 'watercraft', 'boat', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'riviera_ivory', options: ['riviera_ivory', 'monaco_navy', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 7.8, min: 6.8, max: 9.0, step: 0.55 },
        hasFlybridge: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Riviera Cruiser',
            values: { colorway: 'riviera_ivory', accentColor: '', hullLength: 7.8, hasFlybridge: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Day Express',
            values: { colorway: 'monaco_navy', accentColor: '', hullLength: 6.8, hasFlybridge: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Superyacht Open',
            values: { colorway: 'riviera_ivory', accentColor: '', hullLength: 9.0, hasFlybridge: true, openAmount: 0.85, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Monaco Night Gala',
            values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', hullLength: 8.35, hasFlybridge: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sport Coupe Open',
            values: { colorway: 'monaco_navy', accentColor: '#FF9E2C', hullLength: 7.35, hasFlybridge: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['marina_dock_pier', 'jet_ski_sport', 'coastal_lighthouse', 'harbor_tugboat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['riviera_ivory', 'monaco_navy', 'obsidian_gold'], 'riviera_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 6.8, 9.0, 7.8);
    const hasFlybridge = options.hasFlybridge !== undefined ? Boolean(options.hasFlybridge) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasFlybridge, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        riviera_ivory: {
            hull: '#F4F6F9', lowerHull: '#1D3557', trim: '#28303D', teak: '#9C6B3F',
            cushion: '#FFF6E5', metal: '#CFD8E3', brass: '#D4A24C', glass: '#58A6C8',
            underwater: '#00E5FF', stripe: '#D4A24C', labelBg: '#1D3557'
        },
        monaco_navy: {
            hull: '#1E3A5F', lowerHull: '#132238', trim: '#E8EEF5', teak: '#A67244',
            cushion: '#F4EFE6', metal: '#DCE4EE', brass: '#D9AA52', glass: '#4B96B8',
            underwater: '#38D9FF', stripe: '#E0B45A', labelBg: '#F4F6F9'
        },
        obsidian_gold: {
            hull: '#252A34', lowerHull: '#151820', trim: '#1B1F27', teak: '#7A5230',
            cushion: '#E9DFCE', metal: '#B8C4D0', brass: '#E0B04B', glass: '#3B7898',
            underwater: '#00E5FF', stripe: '#E0B04B', labelBg: '#151820'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.riviera_ivory;
    const accentHex = resolveHex(accentColor, pal.underwater);

    const len = hullLength * S;
    const halfL = len * 0.5;
    const beam = 2.68 * S;
    const halfW = beam * 0.5;

    const L = strictLayout({
        S,
        length: len,
        halfL,
        width: beam,
        halfW,
        keelY: 0.08 * S,
        waterlineY: 0.44 * S,
        deckY: 1.08 * S,
        salonFloorY: 0.88 * S,
        cabinTopY: 2.18 * S,
        flybridgeY: 2.24 * S,
        archTopY: hasFlybridge ? 3.34 * S : 2.86 * S,
        transomZ: -halfL + 0.52 * S,
        swimAftZ: -halfL,
        cabinRearZ: -halfL + 1.85 * S,
        cabinFrontZ: halfL - 2.38 * S,
        cabinHalfW: halfW * 0.78,
        rProp: 0.22 * S,
        propX: 0.52 * S,
        propY: 0.28 * S,
        propZ: -halfL + 1.08 * S,
        rudderZ: -halfL + 0.72 * S,
        rRail: 0.022 * S,
        rDome: 0.22 * S,
        doorSlideMax: 0.52 * S,
        hasFlybridge
    });

    const matHull = makeMat('mat_yacht_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.18, metalness: 0.10, hdrClearcoat: 0.86, hdrClearcoatRoughness: 0.10
    });
    const matLowerHull = makeMat('mat_yacht_lower_hull', 'secondary_trim', {
        color: pal.lowerHull, roughness: 0.28, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matTrim = makeMat('mat_yacht_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.08, microKind: 'panel_lines'
    });
    const matTeak = makeMat('mat_yacht_teak', 'wood_natural', {
        color: pal.teak, roughness: 0.72, metalness: 0.02, microKind: 'wood', normalScale: 0.7
    });
    const matCushion = makeMat('mat_yacht_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.54, metalness: 0.02, microKind: 'leather', normalScale: 0.45
    });
    const matChrome = makeMat('mat_yacht_chrome', 'metal_hardware', {
        color: pal.metal, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBronze = makeMat('mat_yacht_bronze', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_yacht_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.18, transparent: true, opacity: 0.56,
        side: THREE.FrontSide, depthWrite: false
    });
    const matLifeRing = makeMat('mat_yacht_lifering', 'cloth_accent', {
        color: '#E64A2E', roughness: 0.46, metalness: 0.02
    });
    const matUnderGlow = makeMat('mat_yacht_underglow', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.05,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.18,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWarmLamp = makeMat('mat_yacht_warm_lamp', 'emissive_core', {
        color: '#FFE6B8', roughness: 0.16, metalness: 0.04,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavPort = makeMat('mat_yacht_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_yacht_nav_stbd', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.28,
        nightEmissive: '#00E676', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const decalNameplate = makeCanvasDecal('decal_yacht_nameplate', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.labelBg;
        ctx.beginPath();
        ctx.roundRect(14, 24, w - 28, h - 48, 22);
        ctx.fill();
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 7;
        ctx.stroke();
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RIVIERA 88', w * 0.5, h * 0.44, w - 80);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('MONACO · YACHT CLUB', w * 0.5, h * 0.72, w - 100);
    }, { width: 512, height: 160, roughness: 0.24, metalness: 0.32 });

    const decalHelmMfd = makeCanvasDecal('decal_yacht_mfd', (ctx, w, h) => {
        ctx.fillStyle = '#091524';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#193B5C';
        ctx.lineWidth = 3;
        for (let i = 1; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo((w / 6) * i, 18);
            ctx.lineTo((w / 6) * i, h - 18);
            ctx.stroke();
        }
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w * 0.32, h * 0.52, h * 0.32, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.32, h * 0.52, h * 0.18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#00E676';
        ctx.beginPath();
        ctx.moveTo(w * 0.32, h * 0.52);
        ctx.lineTo(w * 0.44, h * 0.28);
        ctx.lineTo(w * 0.35, h * 0.54);
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('24.8 KN', w * 0.56, h * 0.36, w * 0.38);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('HDG 042°', w * 0.56, h * 0.58, w * 0.38);
        ctx.fillStyle = accentHex;
        ctx.font = '600 22px monospace';
        ctx.fillText('DEPTH 18.4M', w * 0.56, h * 0.78, w * 0.38);
    }, {
        width: 512, height: 224, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.42,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.riviera_ivory;
        const ax = rHex(applied.accentColor, p.underwater);
        if (matByName.mat_yacht_hull) matByName.mat_yacht_hull.color.set(p.hull);
        if (matByName.mat_yacht_lower_hull) matByName.mat_yacht_lower_hull.color.set(p.lowerHull);
        if (matByName.mat_yacht_trim) matByName.mat_yacht_trim.color.set(p.trim);
        if (matByName.mat_yacht_teak) matByName.mat_yacht_teak.color.set(p.teak);
        if (matByName.mat_yacht_cushion) matByName.mat_yacht_cushion.color.set(p.cushion);
        if (matByName.mat_yacht_bronze) matByName.mat_yacht_bronze.color.set(p.brass);
        if (matByName.mat_yacht_underglow) {
            matByName.mat_yacht_underglow.color.set(ax);
            setDayEmissive(matByName.mat_yacht_underglow, ax, 0.18);
            setNightEmissive(matByName.mat_yacht_underglow, ax, 1.55);
        }
    });

    const makeHullSection = (halfBeam, chineW, keelLocalY, chineLocalY, deckLocalY, crownBoost) => [
        [0, keelLocalY],
        [chineW, chineLocalY],
        [halfBeam * 0.96, (chineLocalY + deckLocalY) * 0.52],
        [halfBeam, deckLocalY - 0.04 * S],
        [halfBeam * 0.88, deckLocalY],
        [0, deckLocalY + crownBoost],
        [-halfBeam * 0.88, deckLocalY],
        [-halfBeam, deckLocalY - 0.04 * S],
        [-halfBeam * 0.96, (chineLocalY + deckLocalY) * 0.52],
        [-chineW, chineLocalY]
    ];

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const hullPts = [
        [0, 0, L.transomZ],
        [0, 0, L.transomZ + L.length * 0.24],
        [0, 0, L.transomZ + L.length * 0.52],
        [0, 0, L.transomZ + L.length * 0.74],
        [0, 0, L.halfL - 0.55 * S],
        [0, 0, L.halfL]
    ];
    const hullStations = [
        { t: 0.00, profile: makeHullSection(L.halfW * 0.92, L.halfW * 0.78, 0.34 * S, 0.48 * S, L.deckY - 0.08 * S, 0.02 * S) },
        { t: 0.26, profile: makeHullSection(L.halfW * 0.98, L.halfW * 0.84, 0.22 * S, 0.46 * S, L.deckY - 0.03 * S, 0.03 * S) },
        { t: 0.54, profile: makeHullSection(L.halfW, L.halfW * 0.84, 0.14 * S, 0.45 * S, L.deckY, 0.04 * S) },
        { t: 0.76, profile: makeHullSection(L.halfW * 0.78, L.halfW * 0.56, 0.18 * S, 0.49 * S, L.deckY + 0.06 * S, 0.05 * S) },
        { t: 0.92, profile: makeHullSection(L.halfW * 0.36, L.halfW * 0.20, 0.36 * S, 0.62 * S, L.deckY + 0.14 * S, 0.05 * S) },
        { t: 1.00, profile: makeHullSection(0.05 * S, 0.03 * S, 0.62 * S, 0.82 * S, L.deckY + 0.18 * S, 0.02 * S) }
    ];
    const hullGeo = makeLoftSurface(hullPts, hullStations, {
        tubularSeg: lodSeg(26, 14), radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const hullMesh = markNamedPart(makeMesh('yacht_main_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const lowerPts = [
        [0, 0, L.transomZ + 0.02 * S],
        [0, 0, L.transomZ + L.length * 0.32],
        [0, 0, L.transomZ + L.length * 0.68],
        [0, 0, L.halfL - 0.58 * S]
    ];
    const lowerStations = [
        { t: 0.00, profile: makeHullSection(L.halfW * 0.84, L.halfW * 0.74, 0.32 * S, 0.44 * S, 0.56 * S, 0.0) },
        { t: 0.34, profile: makeHullSection(L.halfW * 0.91, L.halfW * 0.80, 0.20 * S, 0.42 * S, 0.56 * S, 0.0) },
        { t: 0.70, profile: makeHullSection(L.halfW * 0.76, L.halfW * 0.56, 0.12 * S, 0.44 * S, 0.58 * S, 0.0) },
        { t: 1.00, profile: makeHullSection(L.halfW * 0.26, L.halfW * 0.16, 0.34 * S, 0.50 * S, 0.62 * S, 0.0) }
    ];
    const lowerHullGeo = makeLoftSurface(lowerPts, lowerStations, {
        tubularSeg: lodSeg(18, 10), radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    chassisPivot.add(markNamedPart(makeMesh('yacht_lower_hull_boot', lowerHullGeo, matLowerHull)));
    lowerHullGeo.dispose();

    const keelSkeg = makeMesh('yacht_keel_skeg', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.26 * S, L.length * 0.56, 0.028 * S, 2, 2.5)), matLowerHull);
    keelSkeg.position.set(0, L.keelY + 0.13 * S, -0.18 * S);
    chassisPivot.add(keelSkeg);

    const bowStemGuard = makeMesh('bow_stem_guard', makeTaperedTube([
        [0, 0.38 * S, L.halfL - 0.54 * S],
        [0, 0.72 * S, L.halfL - 0.22 * S],
        [0, L.deckY + 0.18 * S, L.halfL + 0.02 * S]
    ], [0.024 * S, 0.032 * S, 0.028 * S], lodSeg(10, 6), 8), matChrome);
    chassisPivot.add(bowStemGuard);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rubPts = [
            [sgn * L.halfW * 0.93, L.deckY - 0.10 * S, L.transomZ],
            [sgn * L.halfW * 0.99, L.deckY - 0.05 * S, L.transomZ + L.length * 0.28],
            [sgn * (L.halfW + 0.015 * S), L.deckY - 0.02 * S, L.transomZ + L.length * 0.54],
            [sgn * L.halfW * 0.79, L.deckY + 0.04 * S, L.transomZ + L.length * 0.76],
            [sgn * L.halfW * 0.36, L.deckY + 0.12 * S, L.halfL - 0.54 * S],
            [sgn * 0.04 * S, L.deckY + 0.16 * S, L.halfL]
        ];
        chassisPivot.add(makeMesh(`rub_rail_${tag}`, makeTaperedTube(rubPts, 0.030 * S, lodSeg(22, 12), 8), matChrome));

        const hullWinFrame = makeMesh(`hull_window_frame_${tag}`, makeRecessedPanel(
            0.09 * S, 0.26 * S, 1.85 * S, 0.032 * S, 0.042 * S, 0.010 * S, { upAxis: sgn > 0 ? '+x' : '-x' }
        ), matTrim);
        hullWinFrame.position.set(sgn * (L.halfW * 0.96 - 0.02 * S), 0.76 * S, 0.18 * S);
        const hullWinGlass = makeMesh(`hull_window_glass_${tag}`, makeRoundedBox(0.024 * S, 0.19 * S, 1.72 * S, 0.008 * S, 1, 2.6), matGlass, false);
        hullWinGlass.position.set(sgn * (L.halfW * 0.96 + 0.008 * S), 0.76 * S, 0.18 * S);
        hullWinGlass.userData.aoOccluder = false;
        chassisPivot.add(hullWinFrame, hullWinGlass);

        const portGlow = makeMesh(`underwater_led_${tag}`, makeRoundedBox(0.46 * S, 0.055 * S, 0.04 * S, 0.012 * S, 1, 2.6), matUnderGlow, false);
        portGlow.position.set(sgn * 0.62 * S, 0.42 * S, L.transomZ - 0.01 * S);
        chassisPivot.add(portGlow);
    }

    const swimDeck = makeMesh('aft_swim_platform', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.16 * S, 0.72 * S, 0.032 * S, 2, 2.5)), matHull);
    swimDeck.position.set(0, 0.48 * S, L.swimAftZ + 0.34 * S);
    const swimTeak = makeMesh('aft_swim_teak', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.82, 0.036 * S, 0.60 * S, 0.010 * S, 2, 2.6)), matTeak);
    swimTeak.position.set(0, 0.568 * S, L.swimAftZ + 0.34 * S);
    chassisPivot.add(markNamedPart(swimDeck), swimTeak);

    const transomRecess = makeMesh('transom_garage_recess', makeRecessedPanel(1.36 * S, 0.48 * S, 0.18 * S, 0.05 * S, 0.12 * S, 0.014 * S, { upAxis: '-z' }), matTrim);
    transomRecess.position.set(0, 0.80 * S, L.transomZ + 0.06 * S);
    chassisPivot.add(transomRecess);

    const transomHatchPivot = markNamedPart(mountPivotAtLocal('transom_hatch_pivot', chassisPivot, [0, 0.58 * S, L.transomZ - 0.01 * S], {
        role: 'hatch_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-80, 0] }, defaultOpenRatio: openAmount
    }));
    const transomHatchOffset = makeOffsetGroup(transomHatchPivot, 'transom_hatch_offset', { rot: [-openAmount * 1.28, 0, 0] });
    const hatchPanel = makeMesh('transom_hatch_panel', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.42 * S, 0.068 * S, 0.018 * S, 2, 2.6)), matHull);
    hatchPanel.position.set(0, 0.21 * S, -0.025 * S);
    const hatchTeak = makeMesh('transom_hatch_teak', makeRoundedBox(1.12 * S, 0.34 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTeak);
    hatchTeak.position.set(0, 0.21 * S, 0.015 * S);
    transomHatchOffset.add(hatchPanel, hatchTeak);

    buildTelescopingPiston(
        'transom_piston',
        chassisPivot, [0.54 * S, 0.96 * S, L.transomZ + 0.05 * S],
        transomHatchOffset, [0.54 * S, 0.32 * S, 0.02 * S],
        [0.022 * S, 0.013 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    const transomNameMesh = mountSurfaceDecal('decal_transom_name', hatchPanel, decalNameplate, [0.84 * S, 0.26 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: transomHatchOffset
    });
    if (transomNameMesh) transomNameMesh.userData.aoOccluder = false;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let st = 0; st < 2; st++) {
            const stepM = makeMesh(`aft_stair_${tag}_${st}`, makeRoundedBox(0.38 * S, 0.18 * S, 0.24 * S, 0.014 * S, 1, 2.6), matTeak);
            stepM.position.set(sgn * (L.halfW * 0.72), 0.66 * S + st * 0.20 * S, L.transomZ + 0.14 * S + st * 0.22 * S);
            chassisPivot.add(stepM);
        }
        const cleat = makeMesh(`aft_cleat_${tag}`, makeRoundedBox(0.05 * S, 0.04 * S, 0.18 * S, 0.012 * S, 1, 2.6), matChrome);
        cleat.position.set(sgn * (L.halfW * 0.86), L.deckY + 0.01 * S, L.transomZ + 0.28 * S);
        chassisPivot.add(cleat);
    }

    const foredeckTeakPts = [
        [L.halfW * 0.78, L.cabinFrontZ - 0.10 * S],
        [L.halfW * 0.66, L.halfL - 1.38 * S],
        [L.halfW * 0.32, L.halfL - 0.64 * S],
        [0, L.halfL - 0.22 * S],
        [-L.halfW * 0.32, L.halfL - 0.64 * S],
        [-L.halfW * 0.66, L.halfL - 1.38 * S],
        [-L.halfW * 0.78, L.cabinFrontZ - 0.10 * S]
    ];
    const foredeckTeakGeo = makeBeveledExtrude(foredeckTeakPts, 0.036 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.06 * S });
    const foredeckTeak = makeMesh('foredeck_teak_inlay', foredeckTeakGeo, matTeak);
    foredeckTeak.position.set(0, L.deckY + 0.045 * S, 0);
    chassisPivot.add(foredeckTeak);
    foredeckTeakGeo.dispose();

    const aftCockpitTeak = makeMesh('aft_cockpit_teak', makeRoundedBox(L.width * 0.78, 0.038 * S, 1.34 * S, 0.012 * S, 1, 2.6), matTeak);
    aftCockpitTeak.position.set(0, L.deckY - 0.04 * S, L.transomZ + 0.74 * S);
    chassisPivot.add(aftCockpitTeak);

    const bowPadBase = makeMesh('bow_sunpad_base', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.12 * S, 1.32 * S, 0.036 * S, 2, 2.4)), matCushion);
    bowPadBase.position.set(0, L.deckY + 0.11 * S, L.cabinFrontZ + 0.88 * S);
    const bowPadHead = makeMesh('bow_sunpad_headrest', bakeConvexEdgeHighlight(makeRoundedBox(1.32 * S, 0.16 * S, 0.28 * S, 0.045 * S, 2, 2.3)), matCushion);
    bowPadHead.position.set(0, L.deckY + 0.18 * S, L.cabinFrontZ + 0.36 * S);
    bowPadHead.rotation.x = 0.28;
    chassisPivot.add(markNamedPart(bowPadBase), bowPadHead);

    const anchorRoller = makeMesh('bow_anchor_roller', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.09 * S, 0.42 * S, 0.016 * S, 2, 2.6)), matChrome);
    anchorRoller.position.set(0, L.deckY + 0.19 * S, L.halfL - 0.02 * S);
    const anchorFluke = makeMesh('bow_anchor_fluke', makeBeveledExtrude([
        [0, 0.18 * S], [0.16 * S, -0.06 * S], [0.06 * S, -0.14 * S], [0, -0.04 * S], [-0.06 * S, -0.14 * S], [-0.16 * S, -0.06 * S]
    ], 0.045 * S, 0.008 * S, { axis: 'z' }), matChrome);
    anchorFluke.position.set(0, L.deckY + 0.03 * S, L.halfL + 0.14 * S);
    anchorFluke.rotation.x = 0.35;
    chassisPivot.add(anchorRoller, anchorFluke);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bowRailPts = [
            [sgn * L.halfW * 0.90, L.deckY + 0.34 * S, L.cabinFrontZ - 0.35 * S],
            [sgn * L.halfW * 0.78, L.deckY + 0.38 * S, L.cabinFrontZ + 0.65 * S],
            [sgn * L.halfW * 0.46, L.deckY + 0.44 * S, L.halfL - 0.72 * S],
            [sgn * 0.16 * S, L.deckY + 0.48 * S, L.halfL - 0.08 * S]
        ];
        chassisPivot.add(makeMesh(`bow_rail_${tag}`, makeTaperedTube(bowRailPts, L.rRail, lodSeg(14, 8), 6), matChrome));
        for (let idx = 0; idx < bowRailPts.length; idx++) {
            const p = bowRailPts[idx];
            makeStrutBetween(`bow_stanchion_${tag}_${idx}`, [p[0], L.deckY - 0.02 * S, p[2]], p, 0.015 * S, matChrome, { embed: 0.02 * S, parent: chassisPivot });
        }
    }

    const aftSofaBase = makeMesh('aft_cockpit_sofa', bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.34 * S, 0.56 * S, 0.05 * S, 2, 2.4)), matCushion);
    aftSofaBase.position.set(0, L.deckY + 0.14 * S, L.transomZ + 0.42 * S);
    const aftSofaBack = makeMesh('aft_cockpit_sofaback', bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.28 * S, 0.16 * S, 0.04 * S, 2, 2.4)), matCushion);
    aftSofaBack.position.set(0, L.deckY + 0.38 * S, L.transomZ + 0.20 * S);
    const aftTableTop = makeMesh('aft_cockpit_table', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.05 * S, 0.44 * S, 0.018 * S, 2, 2.5)), matTeak);
    aftTableTop.position.set(0, L.deckY + 0.44 * S, L.transomZ + 0.96 * S);
    makeStrutBetween('aft_table_pedestal', [0, L.deckY - 0.04 * S, L.transomZ + 0.96 * S], [0, L.deckY + 0.44 * S, L.transomZ + 0.96 * S], 0.038 * S, matChrome, { parent: chassisPivot });
    chassisPivot.add(aftSofaBase, aftSofaBack, aftTableTop);

    const lifeRingGeo = new THREE.TorusGeometry(0.19 * S, 0.055 * S, 8, lodSeg(18, 10));
    const lifeRing = makeMesh('port_life_ring', lifeRingGeo, matLifeRing);
    lifeRing.rotation.y = Math.PI * 0.5;
    lifeRing.position.set(L.cabinHalfW + 0.14 * S, L.deckY + 0.46 * S, L.cabinRearZ - 0.32 * S);
    chassisPivot.add(markNamedPart(lifeRing));
    lifeRingGeo.dispose();

    const cabinLen = L.cabinFrontZ - L.cabinRearZ;
    const cabinMidZ = (L.cabinFrontZ + L.cabinRearZ) * 0.5;
    const cabinLowerCoaming = makeMesh('cabin_lower_coaming', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 2.02, 0.26 * S, cabinLen + 0.12 * S, 0.05 * S, 2, 2.4)), matHull);
    cabinLowerCoaming.position.set(0, L.deckY + 0.10 * S, cabinMidZ);
    chassisPivot.add(markNamedPart(cabinLowerCoaming));

    const salonRoofLen = cabinLen + 0.92 * S;
    const salonRoofZ = cabinMidZ - 0.22 * S;
    const salonRoof = makeMesh('cabin_hardtop_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 1.94, 0.14 * S, salonRoofLen, 0.045 * S, 2, 2.4, 0.95)), matHull);
    salonRoof.position.set(0, L.cabinTopY, salonRoofZ);
    chassisPivot.add(markNamedPart(salonRoof));

    const windshieldZBot = L.cabinFrontZ + 0.04 * S;
    const windshieldZTop = L.cabinFrontZ - 0.54 * S;
    const windH = L.cabinTopY - (L.deckY + 0.20 * S);
    const windSlopeLen = Math.hypot(windH, windshieldZBot - windshieldZTop);
    const windTiltX = -Math.atan2(windshieldZBot - windshieldZTop, windH);
    const windshield = makeMesh('cabin_front_windshield', makeRoundedBox(L.cabinHalfW * 1.72, windSlopeLen, 0.032 * S, 0.012 * S, 1, 2.6), matGlass, false);
    windshield.position.set(0, (L.deckY + 0.20 * S + L.cabinTopY) * 0.5, (windshieldZBot + windshieldZTop) * 0.5);
    windshield.rotation.x = windTiltX;
    windshield.userData.aoOccluder = false;
    chassisPivot.add(markNamedPart(windshield));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `cabin_a_pillar_${tag}`,
            [sgn * L.cabinHalfW * 0.92, L.deckY + 0.18 * S, windshieldZBot],
            [sgn * L.cabinHalfW * 0.86, L.cabinTopY, windshieldZTop],
            0.044 * S, matTrim, { embed: 0.03 * S, parent: chassisPivot }
        );
        makeStrutBetween(
            `cabin_b_pillar_${tag}`,
            [sgn * L.cabinHalfW * 0.94, L.deckY + 0.18 * S, cabinMidZ],
            [sgn * L.cabinHalfW * 0.88, L.cabinTopY, cabinMidZ - 0.14 * S],
            0.052 * S, matHull, { embed: 0.03 * S, parent: chassisPivot }
        );
        makeStrutBetween(
            `cabin_c_pillar_${tag}`,
            [sgn * L.cabinHalfW * 0.94, L.deckY + 0.18 * S, L.cabinRearZ],
            [sgn * L.cabinHalfW * 0.88, L.cabinTopY, L.cabinRearZ - 0.24 * S],
            0.072 * S, matHull, { embed: 0.04 * S, parent: chassisPivot }
        );

        const sideGlass = makeMesh(`cabin_side_glass_${tag}`, makeRoundedBox(0.03 * S, windH * 0.92, cabinLen * 0.84, 0.010 * S, 1, 2.6), matGlass, false);
        sideGlass.position.set(sgn * L.cabinHalfW * 0.91, (L.deckY + 0.20 * S + L.cabinTopY) * 0.5, cabinMidZ - 0.14 * S);
        sideGlass.rotation.z = sgn * 0.07;
        sideGlass.userData.aoOccluder = false;
        chassisPivot.add(sideGlass);

        const navHousing = makeMesh(`nav_light_housing_${tag}`, makeRoundedBox(0.08 * S, 0.06 * S, 0.14 * S, 0.016 * S, 1, 2.6), matTrim);
        navHousing.position.set(sgn * (L.cabinHalfW * 0.95 + 0.02 * S), L.cabinTopY - 0.02 * S, windshieldZTop + 0.04 * S);
        const navLens = makeMesh(`nav_light_lens_${tag}`, makeRoundedBox(0.04 * S, 0.036 * S, 0.09 * S, 0.008 * S, 1, 2.6), sgn > 0 ? matNavPort : matNavStbd, false);
        navLens.position.set(sgn * (L.cabinHalfW * 0.95 + 0.05 * S), L.cabinTopY - 0.02 * S, windshieldZTop + 0.06 * S);
        chassisPivot.add(navHousing, navLens);

        const courtesyStrip = makeMesh(`deck_courtesy_light_${tag}`, makeRoundedBox(0.028 * S, 0.032 * S, cabinLen * 0.78, 0.006 * S, 1, 2.6), matWarmLamp, false);
        courtesyStrip.position.set(sgn * (L.cabinHalfW * 1.01), L.deckY + 0.07 * S, cabinMidZ);
        chassisPivot.add(courtesyStrip);
    }

    const aftBulkhead = makeMesh('cabin_aft_bulkhead', makeRecessedPanel(L.cabinHalfW * 1.84, windH * 0.98, 0.12 * S, 0.14 * S, 0.06 * S, 0.016 * S, { upAxis: '-z' }), matTrim);
    aftBulkhead.position.set(0, (L.deckY + 0.18 * S + L.cabinTopY) * 0.5, L.cabinRearZ);
    chassisPivot.add(aftBulkhead);

    const salonDoorPivot = markNamedPart(mountPivotAtLocal('salon_door_pivot', chassisPivot, [0, (L.deckY + 0.18 * S + L.cabinTopY) * 0.5, L.cabinRearZ - 0.03 * S], {
        role: 'door_slide', kind: 'prismatic_slide', axes: ['x'], limitsMeters: { x: [0, L.doorSlideMax] }, defaultOpenRatio: openAmount
    }));
    const salonDoorOffset = makeOffsetGroup(salonDoorPivot, 'salon_door_offset', { pos: [openAmount * L.doorSlideMax, 0, 0] });
    const doorFrame = makeMesh('salon_door_frame', makeRecessedPanel(0.76 * S, windH * 0.88, 0.055 * S, 0.055 * S, 0.024 * S, 0.010 * S, { upAxis: '-z' }), matChrome);
    const doorGlass = makeMesh('salon_door_glass', makeRoundedBox(0.66 * S, windH * 0.78, 0.024 * S, 0.006 * S, 1, 2.6), matGlass, false);
    doorGlass.userData.aoOccluder = false;
    salonDoorOffset.add(doorFrame, doorGlass);

    const salonFloor = makeMesh('salon_interior_floor', makeRoundedBox(L.cabinHalfW * 1.66, 0.04 * S, cabinLen * 0.90, 0.010 * S, 1, 2.6), matTeak);
    salonFloor.position.set(0, L.deckY + 0.02 * S, cabinMidZ);
    const helmConsole = makeMesh('interior_helm_console', bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, 0.44 * S, 0.48 * S, 0.035 * S, 2, 2.5)), matTrim);
    helmConsole.position.set(-0.36 * S, L.deckY + 0.42 * S, L.cabinFrontZ - 0.44 * S);
    const helmSeatBase = makeMesh('interior_captain_seat', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.48 * S, 0.44 * S, 0.045 * S, 2, 2.4)), matCushion);
    helmSeatBase.position.set(-0.36 * S, L.deckY + 0.36 * S, L.cabinFrontZ - 1.02 * S);
    const salonLamp = makeMesh('salon_overhead_lamp', makeRoundedBox(0.56 * S, 0.032 * S, 0.14 * S, 0.008 * S, 1, 2.6), matWarmLamp, false);
    salonLamp.position.set(0, L.cabinTopY - 0.09 * S, cabinMidZ);
    chassisPivot.add(salonFloor, markNamedPart(helmConsole), helmSeatBase, salonLamp);

    mountSurfaceDecal('decal_interior_mfd', helmConsole, decalHelmMfd, [0.54 * S, 0.24 * S], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.06 * S], conformToSurface: 'auto', parent: chassisPivot
    });

    const helmWheelPivot = markNamedPart(mountPivotAtLocal('helm_wheel_pivot', chassisPivot, [-0.36 * S, L.deckY + 0.56 * S, L.cabinFrontZ - 0.70 * S], {
        role: 'steering_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const wheelRimGeo = new THREE.TorusGeometry(0.16 * S, 0.018 * S, 6, lodSeg(16, 10));
    const helmWheelRim = makeMesh('helm_wheel_rim', wheelRimGeo, matChrome);
    helmWheelPivot.add(helmWheelRim);
    wheelRimGeo.dispose();
    for (let sp = 0; sp < 3; sp++) {
        const ang = (sp / 3) * Math.PI * 2;
        makeStrutBetween(`helm_spoke_${sp}`, [0, 0, 0], [Math.cos(ang) * 0.15 * S, Math.sin(ang) * 0.15 * S, 0], 0.012 * S, matChrome, { parent: helmWheelPivot });
    }

    const archZ = hasFlybridge ? cabinMidZ - 0.58 * S : cabinMidZ - 0.44 * S;
    if (hasFlybridge) {
        const flyDeck = makeMesh('flybridge_teak_deck', makeRoundedBox(L.cabinHalfW * 1.66, 0.036 * S, salonRoofLen * 0.80, 0.012 * S, 1, 2.6), matTeak);
        flyDeck.position.set(0, L.flybridgeY + 0.02 * S, salonRoofZ - 0.08 * S);
        const flyCoaming = makeMesh('flybridge_coaming', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 1.78, 0.24 * S, salonRoofLen * 0.84, 0.045 * S, 2, 2.4)), matHull);
        flyCoaming.position.set(0, L.flybridgeY + 0.12 * S, salonRoofZ - 0.08 * S);
        const flyWindDeflector = makeMesh('flybridge_windscreen', makeRoundedBox(L.cabinHalfW * 1.54, 0.28 * S, 0.028 * S, 0.010 * S, 1, 2.6), matGlass, false);
        flyWindDeflector.position.set(0, L.flybridgeY + 0.34 * S, salonRoofZ + salonRoofLen * 0.34);
        flyWindDeflector.rotation.x = -0.52;
        flyWindDeflector.userData.aoOccluder = false;

        const flyConsole = makeMesh('flybridge_helm_console', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.42 * S, 0.44 * S, 0.035 * S, 2, 2.5)), matTrim);
        flyConsole.position.set(-0.28 * S, L.flybridgeY + 0.28 * S, salonRoofZ + salonRoofLen * 0.22);
        const flySeatL = makeMesh('flybridge_seat_l', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.38 * S, 0.40 * S, 0.04 * S, 2, 2.4)), matCushion);
        flySeatL.position.set(0.24 * S, L.flybridgeY + 0.26 * S, salonRoofZ + 0.08 * S);
        const flySeatR = makeMesh('flybridge_seat_r', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.38 * S, 0.40 * S, 0.04 * S, 2, 2.4)), matCushion);
        flySeatR.position.set(-0.28 * S, L.flybridgeY + 0.26 * S, salonRoofZ + 0.08 * S);
        const flyLounge = makeMesh('flybridge_aft_lounge', bakeConvexEdgeHighlight(makeRoundedBox(1.42 * S, 0.26 * S, 0.56 * S, 0.045 * S, 2, 2.4)), matCushion);
        flyLounge.position.set(0, L.flybridgeY + 0.18 * S, salonRoofZ - salonRoofLen * 0.28);
        chassisPivot.add(markNamedPart(flyDeck), flyCoaming, flyWindDeflector, flyConsole, flySeatL, flySeatR, flyLounge);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const flyRailPts = [
                [sgn * L.cabinHalfW * 0.84, L.flybridgeY + 0.44 * S, salonRoofZ + salonRoofLen * 0.24],
                [sgn * L.cabinHalfW * 0.84, L.flybridgeY + 0.44 * S, salonRoofZ - salonRoofLen * 0.38]
            ];
            chassisPivot.add(makeMesh(`flybridge_rail_${tag}`, makeTaperedTube(flyRailPts, 0.018 * S, 6, 6), matChrome));
            makeStrutBetween(`flybridge_post_${tag}_f`, [sgn * L.cabinHalfW * 0.84, L.flybridgeY + 0.16 * S, salonRoofZ + salonRoofLen * 0.24], flyRailPts[0], 0.014 * S, matChrome, { parent: chassisPivot });
            makeStrutBetween(`flybridge_post_${tag}_r`, [sgn * L.cabinHalfW * 0.84, L.flybridgeY + 0.16 * S, salonRoofZ - salonRoofLen * 0.38], flyRailPts[1], 0.014 * S, matChrome, { parent: chassisPivot });
        }

        makeStrutBetween('flybridge_ladder_rail_a', [L.cabinHalfW * 0.62, L.deckY - 0.02 * S, L.cabinRearZ - 0.22 * S], [L.cabinHalfW * 0.62, L.flybridgeY + 0.10 * S, L.cabinRearZ - 0.02 * S], 0.018 * S, matChrome, { parent: chassisPivot });
        makeStrutBetween('flybridge_ladder_rail_b', [L.cabinHalfW * 0.88, L.deckY - 0.02 * S, L.cabinRearZ - 0.22 * S], [L.cabinHalfW * 0.88, L.flybridgeY + 0.10 * S, L.cabinRearZ - 0.02 * S], 0.018 * S, matChrome, { parent: chassisPivot });
        for (let r = 0; r < 4; r++) {
            const frac = (r + 1) / 5;
            const ry = L.deckY + (L.flybridgeY - L.deckY) * frac;
            const rz = L.cabinRearZ - 0.22 * S + 0.20 * S * frac;
            makeStrutBetween(`flybridge_ladder_rung_${r}`, [L.cabinHalfW * 0.62, ry, rz], [L.cabinHalfW * 0.88, ry, rz], 0.014 * S, matTeak, { parent: chassisPivot });
        }
    } else {
        for (let sr = 0; sr < 2; sr++) {
            const sunroof = makeMesh(`sport_sunroof_${sr}`, makeRoundedBox(L.cabinHalfW * 1.18, 0.036 * S, 0.56 * S, 0.014 * S, 1, 2.6), matGlass, false);
            sunroof.position.set(0, L.cabinTopY + 0.068 * S, cabinMidZ + 0.36 * S - sr * 0.72 * S);
            sunroof.userData.aoOccluder = false;
            chassisPivot.add(sunroof);
        }
    }

    const archBaseY = hasFlybridge ? L.flybridgeY + 0.14 * S : L.cabinTopY + 0.02 * S;
    const archPts = [
        [-L.cabinHalfW * 0.82, archBaseY, archZ + 0.28 * S],
        [-L.cabinHalfW * 0.72, (archBaseY + L.archTopY) * 0.54, archZ + 0.04 * S],
        [-L.cabinHalfW * 0.42, L.archTopY, archZ - 0.16 * S],
        [0, L.archTopY + 0.06 * S, archZ - 0.20 * S],
        [L.cabinHalfW * 0.42, L.archTopY, archZ - 0.16 * S],
        [L.cabinHalfW * 0.72, (archBaseY + L.archTopY) * 0.54, archZ + 0.04 * S],
        [L.cabinHalfW * 0.82, archBaseY, archZ + 0.28 * S]
    ];
    const radarArch = markNamedPart(makeMesh('yacht_radar_arch', makeTaperedTube(archPts, [0.095 * S, 0.088 * S, 0.080 * S, 0.084 * S, 0.080 * S, 0.088 * S, 0.095 * S], lodSeg(20, 12), 8, { profile: 'd_trim', aspect: 1.55 }), matHull));
    chassisPivot.add(radarArch);

    const satDomeGeo = makeLatheProfile([
        [0, 0], [L.rDome * 0.86, 0], [L.rDome, 0.10 * S], [L.rDome * 0.92, 0.22 * S], [L.rDome * 0.52, 0.32 * S], [0, 0.35 * S]
    ], lodSeg(16, 10));
    const satDome = makeMesh('starboard_sat_dome', satDomeGeo, matHull);
    satDome.position.set(-0.44 * S, L.archTopY + 0.02 * S, archZ - 0.16 * S);
    chassisPivot.add(markNamedPart(satDome));
    satDomeGeo.dispose();

    const mastPole = makeMesh('masthead_anchor_pole', makeTaperedTube([
        [0.42 * S, L.archTopY + 0.02 * S, archZ - 0.16 * S],
        [0.42 * S, L.archTopY + 0.62 * S, archZ - 0.28 * S]
    ], [0.018 * S, 0.010 * S], 6, 6), matChrome);
    const mastLight = makeMesh('masthead_anchor_light', makeRoundedBox(0.048 * S, 0.068 * S, 0.048 * S, 0.016 * S, 1, 2.5), matWarmLamp, false);
    mastLight.position.set(0.42 * S, L.archTopY + 0.64 * S, archZ - 0.28 * S);
    chassisPivot.add(mastPole, mastLight);

    const radarPedestal = makeMesh('radar_pedestal', makeRoundedBox(0.24 * S, 0.12 * S, 0.18 * S, 0.02 * S, 2, 2.5), matTrim);
    radarPedestal.position.set(0, L.archTopY + 0.11 * S, archZ - 0.20 * S);
    chassisPivot.add(radarPedestal);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.archTopY + 0.20 * S, archZ - 0.20 * S], {
        role: 'radar_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.065 * S, 0.11 * S, 0.022 * S, 2, 2.5)), matHull);
    radarPivot.add(radarBar);

    const propHubGeo = makeLatheProfile([[0, -0.08 * S], [0.055 * S, -0.06 * S], [0.062 * S, 0.04 * S], [0.022 * S, 0.10 * S], [0, 0.11 * S]], 10);
    propHubGeo.rotateX(Math.PI * 0.5);
    const propBladeGeo = makeBeveledExtrude([
        [0, 0.02 * S], [0.065 * S, 0.12 * S], [0.048 * S, L.rProp], [-0.032 * S, L.rProp * 0.92], [-0.046 * S, 0.09 * S]
    ], 0.018 * S, 0.005 * S, { axis: 'z' });
    const rudderGeo = makeBeveledExtrude([
        [0, 0], [0, -0.34 * S], [-0.22 * S, -0.30 * S], [-0.24 * S, -0.04 * S]
    ], 0.038 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.02 * S });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pX = sgn * L.propX;
        makeStrutBetween(`prop_shaft_${side}`, [pX, L.propY + 0.18 * S, L.propZ + 0.92 * S], [pX, L.propY, L.propZ], 0.026 * S, matChrome, { embed: 0.04 * S, parent: chassisPivot });
        makeStrutBetween(`prop_pbracket_${side}`, [pX, 0.42 * S, L.propZ + 0.18 * S], [pX, L.propY, L.propZ + 0.12 * S], 0.022 * S, matBronze, { embed: 0.04 * S, parent: chassisPivot });

        const propPivot = markNamedPart(mountPivotAtLocal(`propeller_${side}_pivot`, chassisPivot, [pX, L.propY, L.propZ], {
            role: 'rotor_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 120, spinAxis: 'z' }
        }));
        propPivot.add(makeMesh(`prop_hub_${side}`, propHubGeo, matBronze));
        for (let b = 0; b < 3; b++) {
            const bladeGroup = makeGroup(`prop_blade_holder_${side}_${b}`);
            bladeGroup.rotation.z = (b / 3) * Math.PI * 2;
            const blade = makeMesh(`prop_blade_${side}_${b}`, propBladeGeo, matBronze);
            blade.rotation.y = sgn * 0.42;
            bladeGroup.add(blade);
            propPivot.add(bladeGroup);
        }

        const rudderPivot = markNamedPart(mountPivotAtLocal(`rudder_${side}_pivot`, chassisPivot, [pX, 0.42 * S, L.rudderZ], {
            role: 'rudder_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        }));
        makeStrutBetween(`rudder_post_${side}`, [0, 0.10 * S, 0], [0, -0.14 * S, 0], 0.022 * S, matBronze, { parent: rudderPivot });
        rudderPivot.add(makeMesh(`rudder_blade_${side}`, rudderGeo, matBronze));
    }
    propHubGeo.dispose();
    propBladeGeo.dispose();
    rudderGeo.dispose();

    addSocket('driver_seat', chassisPivot, [-0.36 * S, L.deckY + 0.42 * S, L.cabinFrontZ - 1.00 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0.42 * S, L.deckY + 0.34 * S, L.transomZ + 0.46 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [-0.42 * S, L.deckY + 0.34 * S, L.transomZ + 0.46 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('thruster_fx_1', chassisPivot, [L.propX, L.propY, L.propZ - 0.22 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-L.propX, L.propY, L.propZ - 0.22 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(hullMesh, { name: 'col_yacht_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider([cabinLowerCoaming, salonRoof], { name: 'col_yacht_cabin', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(radarArch, { name: 'col_yacht_arch', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.length * 0.62).toFixed(4)),
            hullLength: Number(L.length.toFixed(4)),
            beamWidth: Number(L.width.toFixed(4))
        }
    });
}