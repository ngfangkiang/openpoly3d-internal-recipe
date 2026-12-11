// Asset: urban_luxury_yacht | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Urban marina luxury motor yacht with deep-V chined hull, open-pillar glazed wheelhouse,
// flybridge lounge, twin spinning brass propellers/rudders, sliding salon door, and aft gangway.

export const meta = {
    id: 'urban_luxury_yacht',
    name: 'Urban Luxury Yacht',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'marine_vessel'],
    sceneTags: ['yacht', 'boat', 'marina', 'luxury', 'urban', 'watercraft', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'riviera_ivory', options: ['riviera_ivory', 'monaco_navy', 'obsidian_sport'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.4, max: 7.4, step: 0.5 },
        hasFlybridgeBimini: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Riviera Cruiser',
            values: { colorway: 'riviera_ivory', accentColor: '', hullLength: 6.4, hasFlybridgeBimini: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Harbor Express',
            values: { colorway: 'monaco_navy', accentColor: '', hullLength: 5.4, hasFlybridgeBimini: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Superyacht Open',
            values: { colorway: 'riviera_ivory', accentColor: '', hullLength: 7.4, hasFlybridgeBimini: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Marina',
            values: { colorway: 'obsidian_sport', accentColor: '#00E5FF', hullLength: 6.9, hasFlybridgeBimini: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Sport Deck',
            values: { colorway: 'obsidian_sport', accentColor: '#FF9E2C', hullLength: 6.4, hasFlybridgeBimini: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['marina_floating_dock', 'harbor_control_tower', 'coastal_jet_ski', 'vinyl_yacht_captain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['riviera_ivory', 'monaco_navy', 'obsidian_sport'], 'riviera_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 5.4, 7.4, 6.4);
    const hasFlybridgeBimini = options.hasFlybridgeBimini !== undefined ? Boolean(options.hasFlybridgeBimini) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasFlybridgeBimini, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        riviera_ivory: {
            hull: '#F4F7FA', hullLower: '#1F3A56', stripe: '#D4A24C',
            superstructure: '#FAFBFD', cushion: '#FFF6E5', trim: '#2A313C',
            accent: '#00E5FF', registry: 'RIVIERA 64'
        },
        monaco_navy: {
            hull: '#1E3654', hullLower: '#122236', stripe: '#E2C285',
            superstructure: '#EEF4FA', cushion: '#F8EFE0', trim: '#232A34',
            accent: '#FF9E2C', registry: 'MONACO GT'
        },
        obsidian_sport: {
            hull: '#2B313B', hullLower: '#191D24', stripe: '#C93B4B',
            superstructure: '#3E4652', cushion: '#E9E2D4', trim: '#1C2028',
            accent: '#00E5FF', registry: 'OBSIDIAN X'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.riviera_ivory;
    const ledHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        width: 2.34 * S,
        halfW: 1.17 * S,
        keelY: 0.24 * S,
        chineY: 0.58 * S,
        deckY: 1.08 * S,
        cabinBeltY: 1.48 * S,
        flyDeckY: 2.18 * S,
        biminiY: 3.12 * S,
        cabinFrontZ: hullLength * 0.17 * S,
        cabinRearZ: -hullLength * 0.26 * S,
        cabinHalfW: 0.94 * S,
        swimPlatformLen: 0.54 * S,
        rProp: 0.16 * S,
        propOffsetX: 0.42 * S,
        propZ: -hullLength * 0.36 * S,
        rudderZ: -hullLength * 0.44 * S,
        rHelmWheel: 0.17 * S,
        cabinClearance: 0.70 * S,
        hasFlybridgeBimini: hasFlybridgeBimini ? 1 : 0
    });

    const matHull = makeMat('mat_yacht_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.18, metalness: 0.12, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08
    });
    const matHullLower = makeMat('mat_yacht_hull_lower', 'secondary_trim', {
        color: pal.hullLower, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.65
    });
    const matSuper = makeMat('mat_yacht_super', 'primary_surface', {
        color: pal.superstructure, roughness: 0.22, metalness: 0.10, hdrClearcoat: 0.72
    });
    const matStripe = makeMat('mat_yacht_stripe', 'metal_hardware', {
        color: pal.stripe, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matTeak = makeMat('mat_yacht_teak', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matTeakDark = makeMat('mat_yacht_teak_dark', 'wood_natural', {
        color: '#6E4726', roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matCushion = makeMat('mat_yacht_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'leather'
    });
    const matTrim = makeMat('mat_yacht_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.64, metalness: 0.12, microTexture: true, microKind: 'carbon_weave'
    });
    const matChrome = makeMat('mat_yacht_chrome', 'metal_hardware', {
        color: '#D8E2EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_yacht_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matBuoy = makeMat('mat_yacht_buoy', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.46, metalness: 0.04
    });
    const matGlass = makeMat('mat_yacht_glass', 'glass_clear', {
        color: '#68B4D8', roughness: 0.08, metalness: 0.18,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLedAccent = makeMat('mat_yacht_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWarmLight = makeMat('mat_yacht_warm_light', 'emissive_core', {
        color: '#FFE0A3', roughness: 0.16, metalness: 0.04,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.14,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });
    const matNavPort = makeMat('mat_yacht_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.6 : 0.3,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.3,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_yacht_nav_stbd', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.6 : 0.3,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.3,
        nightEmissive: '#00E676', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });

    const decalRegistry = makeCanvasDecal('decal_yacht_registry', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(18, 30, 46, 0.86)';
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 5;
        ctx.strokeRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.registry, w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 128, roughness: 0.25, metalness: 0.15 });

    const decalChart = makeCanvasDecal('decal_helm_chart', (ctx, w, h) => {
        ctx.fillStyle = '#0D1B2A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E4A6E';
        ctx.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 32) {
            ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
        }
        for (let gy = 24; gy < h; gy += 24) {
            ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
        }
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(w * 0.36, h * 0.52, 34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.36, h * 0.52);
        ctx.lineTo(w * 0.36 + 24, h * 0.52 - 20);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(w * 0.64, 22, w * 0.28, 16);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('24.8 KN', w * 0.64, 68, w * 0.32);
        ctx.fillStyle = '#A8DADC';
        ctx.font = '16px monospace';
        ctx.fillText('HDG 042', w * 0.64, 96, w * 0.32);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.85 : 0.28,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.riviera_ivory;
        const lx = rHex(applied.accentColor, p.accent);
        if (matByName.mat_yacht_hull) matByName.mat_yacht_hull.color.set(p.hull);
        if (matByName.mat_yacht_hull_lower) matByName.mat_yacht_hull_lower.color.set(p.hullLower);
        if (matByName.mat_yacht_super) matByName.mat_yacht_super.color.set(p.superstructure);
        if (matByName.mat_yacht_stripe) matByName.mat_yacht_stripe.color.set(p.stripe);
        if (matByName.mat_yacht_cushion) matByName.mat_yacht_cushion.color.set(p.cushion);
        if (matByName.mat_yacht_trim) matByName.mat_yacht_trim.color.set(p.trim);
        if (matByName.mat_yacht_led) {
            matByName.mat_yacht_led.color.set(lx);
            setDayEmissive(matByName.mat_yacht_led, lx, 0.22);
            setNightEmissive(matByName.mat_yacht_led, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-8, 8] },
        idleMotion: { bobAmpMeters: 0.03, bobHz: 0.45, swayAmpDeg: 1.2, swayHz: 0.32 }
    }));

    const makeHullSection = (halfW, topY, chineY, keelY, chineRatio = 0.84) => {
        const cw = halfW * chineRatio;
        const bW = halfW * 0.44;
        const mY = (topY + chineY) * 0.5;
        return [
            [0, topY],
            [halfW * 0.94, topY],
            [halfW, mY],
            [cw, chineY],
            [bW, keelY + (chineY - keelY) * 0.34],
            [0, keelY],
            [-bW, keelY + (chineY - keelY) * 0.34],
            [-cw, chineY],
            [-halfW, mY],
            [-halfW * 0.94, topY]
        ];
    };

    const hullPts = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.62],
        [0, 0, -L.halfL * 0.12],
        [0, 0, L.halfL * 0.38],
        [0, 0, L.halfL * 0.78],
        [0, 0, L.halfL]
    ];
    const hullStations = [
        { t: 0.0, profile: makeHullSection(L.halfW * 0.84, L.deckY - 0.06 * S, L.chineY + 0.04 * S, L.keelY + 0.06 * S, 0.86) },
        { t: 0.22, profile: makeHullSection(L.halfW * 0.96, L.deckY, L.chineY, L.keelY, 0.86) },
        { t: 0.50, profile: makeHullSection(L.halfW, L.deckY + 0.03 * S, L.chineY - 0.02 * S, L.keelY - 0.02 * S, 0.85) },
        { t: 0.72, profile: makeHullSection(L.halfW * 0.80, L.deckY + 0.10 * S, L.chineY + 0.04 * S, L.keelY + 0.05 * S, 0.78) },
        { t: 0.90, profile: makeHullSection(L.halfW * 0.36, L.deckY + 0.17 * S, L.chineY + 0.18 * S, L.keelY + 0.26 * S, 0.65) },
        { t: 1.0, profile: makeHullSection(0.05 * S, L.deckY + 0.23 * S, L.deckY - 0.10 * S, L.chineY + 0.24 * S, 0.55) }
    ];
    const hullGeo = makeLoftSurface(hullPts, hullStations, {
        tubularSeg: lodSeg(22, 14), radialSeg: 10, closed: false,
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const hullMesh = markNamedPart(makeMesh('yacht_main_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const lowerHullStations = [
        { t: 0.0, profile: makeHullSection(L.halfW * 0.76, L.chineY + 0.08 * S, L.chineY + 0.01 * S, L.keelY + 0.03 * S, 0.88) },
        { t: 0.25, profile: makeHullSection(L.halfW * 0.88, L.chineY + 0.04 * S, L.chineY - 0.03 * S, L.keelY - 0.03 * S, 0.88) },
        { t: 0.55, profile: makeHullSection(L.halfW * 0.86, L.chineY + 0.02 * S, L.chineY - 0.05 * S, L.keelY - 0.05 * S, 0.86) },
        { t: 0.82, profile: makeHullSection(L.halfW * 0.52, L.chineY + 0.09 * S, L.chineY + 0.04 * S, L.keelY + 0.06 * S, 0.74) },
        { t: 1.0, profile: makeHullSection(0.045 * S, L.chineY + 0.24 * S, L.chineY + 0.20 * S, L.chineY + 0.14 * S, 0.6) }
    ];
    const lowerHullGeo = makeLoftSurface([
        [0, 0, -L.halfL + 0.03 * S], [0, 0, -L.halfL * 0.4], [0, 0, L.halfL * 0.15],
        [0, 0, L.halfL * 0.65], [0, 0, L.halfL * 0.94]
    ], lowerHullStations, {
        tubularSeg: lodSeg(16, 10), radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    chassisPivot.add(makeMesh('yacht_lower_boot_hull', lowerHullGeo, matHullLower));
    lowerHullGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sheerPts = [
            [sgn * L.halfW * 0.83, L.deckY - 0.05 * S, -L.halfL + 0.02 * S],
            [sgn * L.halfW * 0.96, L.deckY + 0.01 * S, -L.halfL * 0.52],
            [sgn * L.halfW * 1.005, L.deckY + 0.04 * S, 0],
            [sgn * L.halfW * 0.81, L.deckY + 0.11 * S, L.halfL * 0.42],
            [sgn * L.halfW * 0.36, L.deckY + 0.18 * S, L.halfL * 0.78],
            [sgn * 0.05 * S, L.deckY + 0.24 * S, L.halfL - 0.02 * S]
        ];
        const rubGeo = makeTaperedTube(sheerPts, [0.034 * S, 0.038 * S, 0.038 * S, 0.034 * S, 0.030 * S, 0.026 * S], lodSeg(18, 12), 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        chassisPivot.add(makeMesh(`hull_rub_rail_${tag}`, rubGeo, matChrome));
        rubGeo.dispose();

        const stripePts = sheerPts.map(([x, y, z]) => [x * 0.985, y - 0.16 * S, z]);
        const stripeGeo = makeTaperedTube(stripePts, 0.026 * S, lodSeg(16, 10), 6, { profile: 'strap', normalHint: [sgn, 0, 0], aspect: 1.5 });
        chassisPivot.add(makeMesh(`hull_gold_stripe_${tag}`, stripeGeo, matStripe));
        stripeGeo.dispose();

        const hullWin = makeMesh(
            `hull_side_window_${tag}`,
            makeRecessedPanel(0.08 * S, 0.22 * S, 1.38 * S, 0.028 * S, 0.036 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        hullWin.position.set(sgn * (L.halfW * 0.945), L.deckY - 0.26 * S, -0.08 * S);
        const hullGlass = makeMesh(`hull_side_glass_${tag}`, makeRoundedBox(0.022 * S, 0.15 * S, 1.24 * S, 0.006 * S, 1, 2.6), matGlass, false);
        hullGlass.userData.aoOccluder = false;
        hullGlass.position.set(sgn * (L.halfW * 0.955), L.deckY - 0.26 * S, -0.08 * S);
        chassisPivot.add(hullWin, hullGlass);
    }

    const teakMainDeck = makeMesh(
        'teak_main_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.055 * S, L.length * 0.72, 0.018 * S, 2, 2.5)),
        matTeak
    );
    teakMainDeck.position.set(0, L.deckY + 0.028 * S, -L.halfL * 0.16);
    chassisPivot.add(teakMainDeck);

    const foredeckPts = [
        [-L.halfW * 0.74, 0], [L.halfW * 0.74, 0],
        [L.halfW * 0.44, L.halfL * 0.40], [0, L.halfL * 0.64],
        [-L.halfW * 0.44, L.halfL * 0.40]
    ];
    const foredeckGeo = makeBeveledExtrude(foredeckPts, 0.055 * S, 0.014 * S, { axis: 'y', cornerRadius: 0.04 * S });
    const foredeck = makeMesh('teak_foredeck_inlay', foredeckGeo, matTeak);
    foredeck.position.set(0, L.deckY + 0.095 * S, L.halfL * 0.30);
    foredeck.rotation.x = -0.065;
    chassisPivot.add(foredeck);
    foredeckGeo.dispose();

    const swimPlatform = markNamedPart(makeMesh(
        'aft_swim_platform',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.11 * S, L.swimPlatformLen, 0.024 * S, 2, 2.5)),
        matSuper
    ));
    swimPlatform.position.set(0, L.chineY + 0.10 * S, -L.halfL - L.swimPlatformLen * 0.44);
    const swimTeak = makeMesh(
        'aft_swim_teak',
        makeRoundedBox(L.width * 0.72, 0.032 * S, L.swimPlatformLen * 0.84, 0.010 * S, 1, 2.6),
        matTeak
    );
    swimTeak.position.set(0, L.chineY + 0.162 * S, -L.halfL - L.swimPlatformLen * 0.44);
    const transomLed = makeMesh(
        'underwater_transom_led',
        makeRoundedBox(L.width * 0.56, 0.048 * S, 0.036 * S, 0.012 * S, 1, 2.6),
        matLedAccent, false
    );
    transomLed.position.set(0, L.chineY + 0.015 * S, -L.halfL - L.swimPlatformLen * 0.90);
    chassisPivot.add(swimPlatform, swimTeak, transomLed);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stepX = sgn * L.halfW * 0.66;
        for (let i = 0; i < 3; i++) {
            const tread = makeMesh(`aft_step_${tag}_${i}`, makeRoundedBox(0.32 * S, 0.048 * S, 0.16 * S, 0.010 * S, 1, 2.6), matTeakDark);
            tread.position.set(stepX, L.chineY + 0.22 * S + i * 0.11 * S, -L.halfL - 0.12 * S + i * 0.11 * S);
            chassisPivot.add(tread);
        }
    }

    const cabinLen = L.cabinFrontZ - L.cabinRearZ;
    const cabinMidZ = (L.cabinFrontZ + L.cabinRearZ) * 0.5;
    const cabinBase = markNamedPart(makeMesh(
        'salon_lower_trunk',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 2.0, L.cabinBeltY - L.deckY + 0.06 * S, cabinLen, 0.05 * S, 2, 2.4)),
        matSuper
    ));
    cabinBase.position.set(0, (L.deckY + L.cabinBeltY) * 0.5, cabinMidZ);
    chassisPivot.add(cabinBase);

    const salonFloor = makeMesh(
        'salon_interior_floor',
        makeRoundedBox(L.cabinHalfW * 1.82, 0.05 * S, cabinLen * 0.92, 0.012 * S, 1, 2.6),
        matTeakDark
    );
    salonFloor.position.set(0, L.cabinBeltY - 0.02 * S, cabinMidZ);
    chassisPivot.add(salonFloor);

    const flySlabLen = cabinLen * 1.14;
    const flyDeck = markNamedPart(makeMesh(
        'flybridge_deck_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 1.94, 0.11 * S, flySlabLen, 0.036 * S, 2, 2.4)),
        matSuper
    ));
    flyDeck.position.set(0, L.flyDeckY, cabinMidZ - 0.14 * S);
    const flyTeak = makeMesh(
        'flybridge_teak_floor',
        makeRoundedBox(L.cabinHalfW * 1.72, 0.032 * S, flySlabLen * 0.86, 0.012 * S, 1, 2.6),
        matTeak
    );
    flyTeak.position.set(0, L.flyDeckY + 0.062 * S, cabinMidZ - 0.14 * S);
    chassisPivot.add(flyDeck, flyTeak);

    const wsFrontBotZ = L.cabinFrontZ - 0.04 * S;
    const wsFrontTopZ = L.cabinFrontZ - 0.42 * S;
    const wsRearBotZ = L.cabinRearZ + 0.04 * S;
    const wsRearTopZ = L.cabinRearZ - 0.14 * S;
    const pW = L.cabinHalfW * 0.90;
    const pTopW = L.cabinHalfW * 0.82;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`pillar_a_${tag}`, [sgn * pW, L.cabinBeltY - 0.03 * S, wsFrontBotZ], [sgn * pTopW, L.flyDeckY + 0.02 * S, wsFrontTopZ], 0.042 * S, matTrim, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`pillar_b_${tag}`, [sgn * pW, L.cabinBeltY - 0.03 * S, cabinMidZ], [sgn * pTopW, L.flyDeckY + 0.02 * S, cabinMidZ - 0.08 * S], 0.036 * S, matTrim, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`pillar_c_${tag}`, [sgn * pW, L.cabinBeltY - 0.03 * S, wsRearBotZ], [sgn * pTopW, L.flyDeckY + 0.02 * S, wsRearTopZ], 0.056 * S, matSuper, { embed: 0.025 * S, parent: chassisPivot });

        const sideWinLen = (wsFrontTopZ - wsRearBotZ) * 0.94;
        const sideGlass = makeMesh(`wheelhouse_side_glass_${tag}`, makeRoundedBox(0.022 * S, L.cabinClearance * 0.86, sideWinLen, 0.008 * S, 1, 2.6), matGlass, false);
        sideGlass.userData.aoOccluder = false;
        sideGlass.position.set(sgn * (pW * 0.96), (L.cabinBeltY + L.flyDeckY) * 0.5, (wsFrontTopZ + wsRearBotZ) * 0.5);
        chassisPivot.add(sideGlass);

        const navHousing = makeMesh(`nav_light_housing_${tag}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.15 * S, 0.015 * S, 1, 2.6), matTrim);
        navHousing.position.set(sgn * (L.cabinHalfW * 0.98), L.flyDeckY - 0.02 * S, wsFrontTopZ - 0.16 * S);
        const navLens = makeMesh(`nav_light_lens_${tag}`, makeRoundedBox(0.045 * S, 0.042 * S, 0.08 * S, 0.010 * S, 1, 2.6), sgn > 0 ? matNavPort : matNavStbd, false);
        navLens.position.set(sgn * (L.cabinHalfW * 1.015), L.flyDeckY - 0.02 * S, wsFrontTopZ - 0.14 * S);
        chassisPivot.add(navHousing, navLens);
    }

    const wsTilt = Math.atan2(wsFrontBotZ - wsFrontTopZ, L.flyDeckY - L.cabinBeltY);
    const wsLen = Math.hypot(wsFrontBotZ - wsFrontTopZ, L.flyDeckY - L.cabinBeltY);
    const frontGlass = makeMesh('wheelhouse_windshield', makeRoundedBox(pTopW * 1.94, wsLen * 0.96, 0.026 * S, 0.012 * S, 1, 2.6), matGlass, false);
    frontGlass.userData.aoOccluder = false;
    frontGlass.position.set(0, (L.cabinBeltY + L.flyDeckY) * 0.5, (wsFrontBotZ + wsFrontTopZ) * 0.5);
    frontGlass.rotation.x = -wsTilt;
    chassisPivot.add(frontGlass);

    const helmConsole = markNamedPart(makeMesh(
        'helm_dash_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.34 * S, 0.44 * S, 0.03 * S, 2, 2.4)),
        matTrim
    ));
    helmConsole.position.set(0.20 * S, L.cabinBeltY + 0.14 * S, L.cabinFrontZ - 0.32 * S);
    chassisPivot.add(helmConsole);
    mountSurfaceDecal('helm_chart_screen', helmConsole, decalChart, [0.46 * S, 0.22 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: chassisPivot });

    const helmWheel = makeMesh('helm_steering_wheel', new THREE.TorusGeometry(L.rHelmWheel, 0.020 * S, 8, 18), matChrome);
    helmWheel.position.set(0.24 * S, L.cabinBeltY + 0.24 * S, L.cabinFrontZ - 0.58 * S);
    helmWheel.rotation.x = 0.35;
    makeStrutBetween('helm_column', [0.24 * S, L.cabinBeltY + 0.16 * S, L.cabinFrontZ - 0.38 * S], [0.24 * S, L.cabinBeltY + 0.24 * S, L.cabinFrontZ - 0.58 * S], 0.026 * S, matChrome, { parent: chassisPivot });
    chassisPivot.add(helmWheel);

    const helmSeatBase = makeMesh('helm_seat_pedestal', makeRoundedBox(0.14 * S, 0.26 * S, 0.14 * S, 0.02 * S, 1, 2.5), matChrome);
    helmSeatBase.position.set(0.24 * S, L.cabinBeltY + 0.11 * S, L.cabinFrontZ - 0.94 * S);
    const helmSeatCushion = makeMesh('helm_seat_cushion', makeRoundedBox(0.46 * S, 0.10 * S, 0.44 * S, 0.03 * S, 2, 2.5), matCushion);
    helmSeatCushion.position.set(0.24 * S, L.cabinBeltY + 0.26 * S, L.cabinFrontZ - 0.94 * S);
    const helmSeatBack = makeMesh('helm_seat_backrest', makeRoundedBox(0.44 * S, 0.42 * S, 0.10 * S, 0.03 * S, 2, 2.5), matCushion);
    helmSeatBack.position.set(0.24 * S, L.cabinBeltY + 0.46 * S, L.cabinFrontZ - 1.12 * S);
    helmSeatBack.rotation.x = -0.12;
    chassisPivot.add(helmSeatBase, helmSeatCushion, helmSeatBack);

    const cabinLight = makeMesh('salon_ceiling_light', makeRoundedBox(0.68 * S, 0.028 * S, 0.14 * S, 0.008 * S, 1, 2.6), matWarmLight, false);
    cabinLight.position.set(0, L.flyDeckY - 0.068 * S, cabinMidZ);
    chassisPivot.add(cabinLight);

    const aftBulkheadFrame = makeMesh(
        'aft_salon_door_frame',
        makeRecessedPanel(L.cabinHalfW * 1.72, L.cabinClearance * 0.94, 0.14 * S, 0.08 * S, 0.08 * S, 0.012 * S),
        matTrim
    );
    aftBulkheadFrame.rotation.y = Math.PI;
    aftBulkheadFrame.position.set(0, (L.cabinBeltY + L.flyDeckY) * 0.5, L.cabinRearZ + 0.02 * S);
    chassisPivot.add(aftBulkheadFrame);

    const cabinDoorPivot = markNamedPart(mountPivotAtLocal('cabin_door_pivot', chassisPivot, [0.16 * S, (L.cabinBeltY + L.flyDeckY) * 0.5, L.cabinRearZ - 0.015 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-0.46 * S, 0] }, defaultOpenRatio: openAmount
    }));
    const cabinDoorOffset = makeOffsetGroup(cabinDoorPivot, 'cabin_door_offset', [0, 0, 0], [-openAmount * 0.44 * S, 0, 0]);
    const doorFrame = makeMesh('salon_sliding_door_frame', makeRecessedPanel(0.74 * S, L.cabinClearance * 0.86, 0.045 * S, 0.048 * S, 0.02 * S, 0.008 * S), matTrim);
    const doorGlass = makeMesh('salon_sliding_door_glass', makeRoundedBox(0.62 * S, L.cabinClearance * 0.76, 0.018 * S, 0.006 * S, 1, 2.6), matGlass, false);
    doorGlass.userData.aoOccluder = false;
    const doorHandle = makeMesh('salon_door_handle', makeRoundedBox(0.028 * S, 0.24 * S, 0.055 * S, 0.008 * S, 1, 2.6), matChrome);
    doorHandle.position.set(0.28 * S, -0.02 * S, -0.025 * S);
    cabinDoorOffset.add(doorFrame, doorGlass, doorHandle);

    const flyWindscreen = makeMesh(
        'flybridge_wind_deflector',
        makeCurvedPatch(L.cabinHalfW * 1.62, 0.34 * S, 0.022 * S, 0.35, 0.08, { segX: 12, segY: 4 }),
        matGlass, false
    );
    flyWindscreen.userData.aoOccluder = false;
    flyWindscreen.position.set(0, L.flyDeckY + 0.20 * S, cabinMidZ + flySlabLen * 0.36);
    flyWindscreen.rotation.x = -0.42;
    const flyHelm = makeMesh('flybridge_helm_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.36 * S, 0.38 * S, 0.032 * S, 2, 2.4)), matSuper);
    flyHelm.position.set(0.22 * S, L.flyDeckY + 0.22 * S, cabinMidZ + flySlabLen * 0.18);
    const flySofaBack = makeMesh('flybridge_sofa_back', makeRoundedBox(L.cabinHalfW * 1.44, 0.30 * S, 0.14 * S, 0.036 * S, 2, 2.5), matCushion);
    flySofaBack.position.set(0, L.flyDeckY + 0.30 * S, cabinMidZ - flySlabLen * 0.36);
    const flySofaSeat = makeMesh('flybridge_sofa_seat', makeRoundedBox(L.cabinHalfW * 1.44, 0.14 * S, 0.44 * S, 0.036 * S, 2, 2.5), matCushion);
    flySofaSeat.position.set(0, L.flyDeckY + 0.14 * S, cabinMidZ - flySlabLen * 0.24);
    const flyTable = makeMesh('flybridge_teak_table', makeRoundedBox(0.66 * S, 0.042 * S, 0.40 * S, 0.018 * S, 2, 2.5), matTeakDark);
    flyTable.position.set(-0.08 * S, L.flyDeckY + 0.36 * S, cabinMidZ - 0.12 * S);
    makeStrutBetween('flybridge_table_leg', [-0.08 * S, L.flyDeckY + 0.04 * S, cabinMidZ - 0.12 * S], [-0.08 * S, L.flyDeckY + 0.36 * S, cabinMidZ - 0.12 * S], 0.032 * S, matChrome, { parent: chassisPivot });
    chassisPivot.add(flyWindscreen, flyHelm, flySofaBack, flySofaSeat, flyTable);

    const stairX = L.cabinHalfW * 0.78;
    const stairZ0 = L.cabinRearZ - 0.74 * S;
    const stairZ1 = L.cabinRearZ - 0.08 * S;
    makeStrutBetween('fly_stair_stringer_l', [stairX + 0.15 * S, L.deckY + 0.02 * S, stairZ0], [stairX + 0.15 * S, L.flyDeckY + 0.04 * S, stairZ1], 0.026 * S, matChrome, { embed: 0.02 * S, parent: chassisPivot });
    makeStrutBetween('fly_stair_stringer_r', [stairX - 0.15 * S, L.deckY + 0.02 * S, stairZ0], [stairX - 0.15 * S, L.flyDeckY + 0.04 * S, stairZ1], 0.026 * S, matChrome, { embed: 0.02 * S, parent: chassisPivot });
    for (let i = 0; i < 4; i++) {
        const t = (i + 0.5) / 4;
        const step = makeMesh(`fly_stair_tread_${i}`, makeRoundedBox(0.32 * S, 0.038 * S, 0.16 * S, 0.010 * S, 1, 2.6), matTeak);
        step.position.set(stairX, L.deckY + 0.08 * S + t * (L.flyDeckY - L.deckY - 0.12 * S), stairZ0 + t * (stairZ1 - stairZ0));
        chassisPivot.add(step);
    }

    const lifeBuoy = makeMesh('starboard_life_buoy', new THREE.TorusGeometry(0.18 * S, 0.052 * S, 10, 18), matBuoy);
    lifeBuoy.rotation.y = Math.PI * 0.5;
    lifeBuoy.position.set(-L.cabinHalfW - 0.038 * S, L.deckY + 0.42 * S, L.cabinRearZ + 0.28 * S);
    const vhfWhip = makeStrutBetween('starboard_vhf_antenna', [-L.cabinHalfW * 0.90, L.flyDeckY + 0.02 * S, cabinMidZ - 0.32 * S], [-L.cabinHalfW * 0.96, L.flyDeckY + 1.12 * S, cabinMidZ - 0.52 * S], [0.018 * S, 0.007 * S], matChrome, { embed: 0.02 * S, parent: chassisPivot });
    chassisPivot.add(lifeBuoy);
    void vhfWhip;

    if (hasFlybridgeBimini) {
        const archZ = cabinMidZ - 0.22 * S;
        const archPts = [
            [-L.cabinHalfW * 0.86, L.flyDeckY + 0.02 * S, archZ],
            [-L.cabinHalfW * 0.80, L.biminiY - 0.14 * S, archZ - 0.18 * S],
            [-L.cabinHalfW * 0.48, L.biminiY, archZ - 0.22 * S],
            [0, L.biminiY + 0.04 * S, archZ - 0.24 * S],
            [L.cabinHalfW * 0.48, L.biminiY, archZ - 0.22 * S],
            [L.cabinHalfW * 0.80, L.biminiY - 0.14 * S, archZ - 0.18 * S],
            [L.cabinHalfW * 0.86, L.flyDeckY + 0.02 * S, archZ]
        ];
        const archGeo = makeTaperedTube(archPts, [0.072 * S, 0.068 * S, 0.062 * S, 0.064 * S, 0.062 * S, 0.068 * S, 0.072 * S], lodSeg(18, 12), 8, { profile: 'd_trim', normalHint: [0, 0, -1] });
        chassisPivot.add(markNamedPart(makeMesh('flybridge_radar_arch', archGeo, matSuper)));
        archGeo.dispose();

        const biminiTop = markNamedPart(makeMesh(
            'flybridge_bimini_hardtop',
            bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 1.66, 0.075 * S, flySlabLen * 0.68, 0.028 * S, 2, 2.5)),
            matSuper
        ));
        biminiTop.position.set(0, L.biminiY + 0.05 * S, cabinMidZ - 0.10 * S);
        chassisPivot.add(biminiTop);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`bimini_front_strut_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.cabinHalfW * 0.76, L.flyDeckY + 0.04 * S, cabinMidZ + flySlabLen * 0.20], [sgn * L.cabinHalfW * 0.72, L.biminiY + 0.02 * S, cabinMidZ + flySlabLen * 0.16], 0.024 * S, matChrome, { embed: 0.02 * S, parent: chassisPivot });
        }

        const mastPod = makeMesh('radar_mast_pedestal', makeRoundedBox(0.24 * S, 0.22 * S, 0.30 * S, 0.03 * S, 2, 2.4), matSuper);
        mastPod.position.set(0, L.biminiY + 0.18 * S, archZ - 0.14 * S);
        const satDomeGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.01 * S], [0.19 * S, 0.09 * S], [0.16 * S, 0.19 * S], [0.08 * S, 0.24 * S], [0, 0.26 * S]
        ], lodSeg(14, 10));
        const satDome = makeMesh('satcom_radome', satDomeGeo, matSuper);
        satDome.position.set(-0.34 * S, L.biminiY + 0.07 * S, archZ - 0.18 * S);
        satDomeGeo.dispose();
        const mastLight = makeMesh('masthead_anchor_light', makeRoundedBox(0.055 * S, 0.075 * S, 0.055 * S, 0.016 * S, 1, 2.6), matWarmLight, false);
        mastLight.position.set(0.34 * S, L.biminiY + 0.26 * S, archZ - 0.18 * S);
        makeStrutBetween('masthead_post', [0.34 * S, L.biminiY + 0.06 * S, archZ - 0.18 * S], [0.34 * S, L.biminiY + 0.24 * S, archZ - 0.18 * S], 0.016 * S, matChrome, { parent: chassisPivot });
        chassisPivot.add(mastPod, satDome, mastLight);

        const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.biminiY + 0.31 * S, archZ - 0.14 * S], {
            role: 'rotor_spin', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        }));
        const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.062 * S, 0.095 * S, 0.022 * S, 2, 2.5)), matSuper);
        const radarStripe = makeMesh('radar_scanner_stripe', makeRoundedBox(0.68 * S, 0.020 * S, 0.102 * S, 0.006 * S, 1, 2.6), matStripe);
        radarPivot.add(radarBar, radarStripe);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pad = makeMesh(`foredeck_sunpad_${tag}`, makeRoundedBox(0.50 * S, 0.10 * S, 1.08 * S, 0.036 * S, 2, 2.4), matCushion);
        pad.position.set(sgn * 0.30 * S, L.deckY + 0.16 * S, L.cabinFrontZ + 0.72 * S);
        pad.rotation.x = -0.065;
        const pillow = makeMesh(`foredeck_pillow_${tag}`, makeRoundedBox(0.44 * S, 0.12 * S, 0.22 * S, 0.036 * S, 2, 2.4), matCushion);
        pillow.position.set(sgn * 0.30 * S, L.deckY + 0.22 * S, L.cabinFrontZ + 0.24 * S);
        pillow.rotation.x = 0.24;
        chassisPivot.add(pad, pillow);

        const railPts = [
            [sgn * L.halfW * 0.88, L.deckY + 0.34 * S, L.cabinFrontZ - 0.12 * S],
            [sgn * L.halfW * 0.76, L.deckY + 0.38 * S, L.halfL * 0.44],
            [sgn * L.halfW * 0.40, L.deckY + 0.44 * S, L.halfL * 0.76],
            [sgn * 0.12 * S, L.deckY + 0.48 * S, L.halfL - 0.08 * S]
        ];
        const railGeo = makeTaperedTube(railPts, 0.018 * S, lodSeg(14, 10), 6);
        chassisPivot.add(makeMesh(`bow_pulpit_rail_${tag}`, railGeo, matChrome));
        railGeo.dispose();

        for (let i = 0; i < railPts.length; i++) {
            const [rx, ry, rz] = railPts[i];
            makeStrutBetween(`bow_stanchion_${tag}_${i}`, [rx, ry - 0.29 * S, rz], [rx, ry, rz], 0.013 * S, matChrome, { embed: 0.02 * S, parent: chassisPivot });
        }

        for (const [cTag, cz, cxScale] of [['bow', L.halfL * 0.68, 0.46], ['stern', -L.halfL + 0.24 * S, 0.78]]) {
            const cleat = makeMesh(`cleat_${cTag}_${tag}`, makeRoundedBox(0.05 * S, 0.045 * S, 0.16 * S, 0.012 * S, 1, 2.6), matChrome);
            cleat.position.set(sgn * L.halfW * cxScale, L.deckY + (cTag === 'bow' ? 0.19 * S : 0.04 * S), cz);
            chassisPivot.add(cleat);
        }
    }

    const bowRoller = makeMesh('bow_anchor_roller', makeRoundedBox(0.14 * S, 0.09 * S, 0.34 * S, 0.018 * S, 1, 2.6), matChrome);
    bowRoller.position.set(0, L.deckY + 0.24 * S, L.halfL - 0.02 * S);
    const anchorFluke = makeMesh('bow_anchor_fluke', makeBeveledExtrude([[0, 0], [0.12 * S, -0.18 * S], [0, -0.26 * S], [-0.12 * S, -0.18 * S]], 0.045 * S, 0.010 * S, { axis: 'z' }), matChrome);
    anchorFluke.position.set(0, L.deckY + 0.14 * S, L.halfL + 0.06 * S);
    chassisPivot.add(bowRoller, anchorFluke);

    const aftLoungeSeat = makeMesh('aft_cockpit_bench', makeRoundedBox(L.width * 0.54, 0.16 * S, 0.46 * S, 0.036 * S, 2, 2.5), matCushion);
    aftLoungeSeat.position.set(-0.14 * S, L.deckY + 0.16 * S, -L.halfL + 0.46 * S);
    const aftLoungeBack = makeMesh('aft_cockpit_backrest', makeRoundedBox(L.width * 0.54, 0.30 * S, 0.14 * S, 0.036 * S, 2, 2.5), matCushion);
    aftLoungeBack.position.set(-0.14 * S, L.deckY + 0.34 * S, -L.halfL + 0.26 * S);
    const aftDeckLed = makeMesh('aft_cockpit_led_strip', makeRoundedBox(L.width * 0.50, 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.6), matLedAccent, false);
    aftDeckLed.position.set(-0.14 * S, L.deckY + 0.072 * S, -L.halfL + 0.70 * S);
    chassisPivot.add(aftLoungeSeat, aftLoungeBack, aftDeckLed);

    const gangwayPivot = markNamedPart(mountPivotAtLocal('gangway_pivot', chassisPivot, [-0.52 * S, L.chineY + 0.18 * S, -L.halfL - L.swimPlatformLen * 0.86], {
        role: 'door_hinge', axes: ['x'], limitsDeg: { x: [0, 72] }, defaultOpenRatio: openAmount
    }));
    const gangwayOffset = makeOffsetGroup(gangwayPivot, 'gangway_offset', [openAmount * 1.12, 0, 0], [0, 0, 0]);
    const gangwayDeck = makeMesh('boarding_gangway_plank', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.055 * S, 0.78 * S, 0.016 * S, 2, 2.5)), matTeak);
    gangwayDeck.position.set(0, 0.39 * S, -0.02 * S);
    gangwayDeck.rotation.x = Math.PI * 0.5;
    const gangwayFrame = makeMesh('boarding_gangway_frame', makeRoundedBox(0.46 * S, 0.78 * S, 0.042 * S, 0.012 * S, 1, 2.6), matChrome);
    gangwayFrame.position.set(0, 0.39 * S, 0.015 * S);
    gangwayOffset.add(gangwayDeck, gangwayFrame);

    const propHubGeo = makeLatheProfile([
        [0, -0.08 * S], [0.042 * S, -0.06 * S], [0.048 * S, 0.02 * S], [0.032 * S, 0.07 * S], [0, 0.09 * S]
    ], lodSeg(12, 8));
    propHubGeo.rotateX(Math.PI * 0.5);
    const bladeGeo = makeBeveledExtrude([
        [0, 0], [0.045 * S, 0.06 * S], [0.052 * S, L.rProp], [0.012 * S, L.rProp * 0.96], [-0.024 * S, 0.05 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'z' });
    const rudderGeo = makeBeveledExtrude([
        [0, 0], [0.22 * S, -0.04 * S], [0.18 * S, -0.32 * S], [0, -0.30 * S]
    ], 0.034 * S, 0.008 * S, { axis: 'x' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.propOffsetX;
        const propY = L.keelY + 0.02 * S;
        makeStrutBetween(`prop_drive_shaft_${tag}`, [px, L.chineY - 0.04 * S, L.propZ + 0.64 * S], [px, propY, L.propZ], 0.024 * S, matChrome, { embed: 0.03 * S, parent: chassisPivot });
        makeStrutBetween(`prop_p_bracket_${tag}`, [px, L.chineY - 0.02 * S, L.propZ + 0.10 * S], [px, propY, L.propZ + 0.06 * S], 0.020 * S, matBrass, { embed: 0.03 * S, parent: chassisPivot });

        const propPivot = markNamedPart(mountPivotAtLocal(`prop_${tag}_pivot`, chassisPivot, [px, propY, L.propZ], {
            role: 'rotor_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: sgn > 0 ? 180 : -180, spinAxis: 'z' }
        }));
        propPivot.add(makeMesh(`prop_hub_${tag}`, propHubGeo, matBrass));
        for (let b = 0; b < 3; b++) {
            const blade = makeMesh(`prop_blade_${tag}_${b}`, bladeGeo, matBrass);
            const ang = (b * Math.PI * 2) / 3;
            blade.rotation.z = ang;
            blade.rotation.y = sgn * 0.42;
            propPivot.add(blade);
        }

        const rudderPivot = markNamedPart(mountPivotAtLocal(`rudder_${tag}_pivot`, chassisPivot, [px, L.chineY - 0.04 * S, L.rudderZ], {
            role: 'rudder_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
        }));
        const rudderMesh = makeMesh(`rudder_blade_${tag}`, rudderGeo, matBrass);
        rudderMesh.rotation.y = Math.PI;
        rudderPivot.add(rudderMesh);
    }
    propHubGeo.dispose();
    bladeGeo.dispose();
    rudderGeo.dispose();

    const nameplateHost = makeMesh('transom_nameplate_pad', makeRoundedBox(0.92 * S, 0.24 * S, 0.032 * S, 0.008 * S, 1, 2.6), matHullLower);
    nameplateHost.position.set(0, L.deckY - 0.20 * S, -L.halfL - 0.005 * S);
    chassisPivot.add(nameplateHost);
    mountSurfaceDecal('yacht_transom_registry', nameplateHost, decalRegistry, [0.84 * S, 0.20 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: chassisPivot });

    addSocket('driver_seat', chassisPivot, [0.24 * S, L.cabinBeltY + 0.31 * S, L.cabinFrontZ - 0.94 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [-0.14 * S, L.deckY + 0.24 * S, -L.halfL + 0.46 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_2', chassisPivot, [0.30 * S, L.deckY + 0.22 * S, L.cabinFrontZ + 0.72 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', chassisPivot, [L.propOffsetX, L.keelY + 0.02 * S, L.propZ - 0.16 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-L.propOffsetX, L.keelY + 0.02 * S, L.propZ - 0.16 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(hullMesh, { name: 'col_yacht_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_yacht_superstructure',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, (L.deckY + (hasFlybridgeBimini ? L.biminiY : L.flyDeckY)) * 0.5, cabinMidZ],
        halfExtents: [L.cabinHalfW, ((hasFlybridgeBimini ? L.biminiY : L.flyDeckY) - L.deckY) * 0.52, flySlabLen * 0.52],
        layer: 'vehicle'
    });

    void roleProfile;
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
            envelopeLength: Number(L.length.toFixed(4)),
            cabinClearance: Number(L.cabinClearance.toFixed(4)),
            beamWidth: Number(L.width.toFixed(4)),
            propellerRadius: Number(L.rProp.toFixed(4))
        }
    });
}