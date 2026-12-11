// Asset: luxury_motor_yacht | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Stylized Hero Motor Yacht
// Deep-V planing hull, 3-sided glazed wheelhouse, toggleable flybridge, twin brass props, rudder & rotating radar.

export const meta = {
    id: 'luxury_motor_yacht',
    name: 'Luxury Motor Yacht',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'marine_watercraft'],
    sceneTags: ['vehicle', 'yacht', 'boat', 'marine', 'luxury', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'riviera_white', options: ['riviera_white', 'navy_admiral', 'champagne_sport'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 6.2, min: 5.4, max: 7.2, step: 0.3 },
        hasFlybridge: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Riviera Flybridge', values: { colorway: 'riviera_white', accentColor: '', hullLength: 6.2, hasFlybridge: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Express Sport Cruiser', values: { colorway: 'champagne_sport', accentColor: '', hullLength: 5.4, hasFlybridge: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Superyacht Open', values: { colorway: 'navy_admiral', accentColor: '', hullLength: 7.2, hasFlybridge: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Harbor Night Cruise', values: { colorway: 'navy_admiral', accentColor: '#00E5FF', hullLength: 6.5, hasFlybridge: true, openAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mediterranean Hardtop', values: { colorway: 'riviera_white', accentColor: '#FF9E2C', hullLength: 6.0, hasFlybridge: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_marina_dock', 'coastal_lighthouse_tower', 'jet_ski_watercraft', 'marina_sailor_captain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeLatheProfile, makeStrutBetween, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['riviera_white', 'navy_admiral', 'champagne_sport'], 'riviera_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 5.4, 7.2, 6.2);
    const hasFlybridge = options.hasFlybridge !== undefined ? Boolean(options.hasFlybridge) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasFlybridge, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        riviera_white: { hull: '#F3F7FB', lower: '#1F3A5F', stripe: '#D4A24C', cabin: '#FAFBFD', cushion: '#F4EDE1', trim: '#232832', light: '#FF9E2C' },
        navy_admiral: { hull: '#1C2E4A', lower: '#132033', stripe: '#E0B25A', cabin: '#EEF4FA', cushion: '#EDE4D3', trim: '#1C2129', light: '#00E5FF' },
        champagne_sport: { hull: '#E8DCCB', lower: '#3A3E47', stripe: '#C93B4B', cabin: '#F6F2EC', cushion: '#323741', trim: '#22262E', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.riviera_white;
    const lightHex = resolveHex(accentColor, pal.light);

    const lenM = hullLength * S;
    const halfL = lenM * 0.5;
    const beamM = 2.34 * S;
    const halfB = beamM * 0.5;

    const L = strictLayout({
        S,
        lenM,
        halfL,
        beamM,
        halfB,
        keelY: 0.16 * S,
        chineY: 0.52 * S,
        deckY: 1.06 * S,
        bowSheerY: 1.30 * S,
        sternDeckY: 0.94 * S,
        swimPlatY: 0.44 * S,
        swimPlatLen: 0.62 * S,
        cabinFrontZ: halfL * 0.34,
        cabinRearZ: -halfL * 0.44,
        cabinHalfW: halfB * 0.78,
        cabinRoofY: 2.18 * S,
        flyFloorY: 2.24 * S,
        flyRailY: 2.66 * S,
        archTopY: hasFlybridge ? 3.52 * S : 2.86 * S,
        rProp: 0.17 * S,
        rHelm: 0.21 * S,
        propX: 0.42 * S,
        propY: 0.24 * S,
        propZ: -halfL * 0.74,
        rudderY: 0.25 * S,
        rudderZ: -halfL * 0.88,
        doorW: 0.72 * S,
        doorH: 0.96 * S,
        hasFlybridge: hasFlybridge ? 1 : 0
    });

    const makeHullCrossSection = (hw, chineW, keelYVal, chineYVal, sheerYVal, deckCrown) => [
        [0, keelYVal],
        [chineW * 0.55, keelYVal + (chineYVal - keelYVal) * 0.42],
        [chineW, chineYVal],
        [hw * 0.96, chineYVal + (sheerYVal - chineYVal) * 0.48],
        [hw, sheerYVal],
        [hw * 0.55, sheerYVal + deckCrown * 0.7],
        [0, sheerYVal + deckCrown],
        [-hw * 0.55, sheerYVal + deckCrown * 0.7],
        [-hw, sheerYVal],
        [-hw * 0.96, chineYVal + (sheerYVal - chineYVal) * 0.48],
        [-chineW, chineYVal],
        [-chineW * 0.55, keelYVal + (chineYVal - keelYVal) * 0.42]
    ];

    const sStern = makeHullCrossSection(L.halfB * 0.82, L.halfB * 0.72, L.keelY + 0.14 * S, L.chineY + 0.04 * S, L.sternDeckY, 0.02 * S);
    const sAft = makeHullCrossSection(L.halfB * 0.94, L.halfB * 0.82, L.keelY + 0.05 * S, L.chineY, L.deckY - 0.04 * S, 0.03 * S);
    const sMid = makeHullCrossSection(L.halfB, L.halfB * 0.86, L.keelY, L.chineY, L.deckY, 0.04 * S);
    const sFwd = makeHullCrossSection(L.halfB * 0.86, L.halfB * 0.68, L.keelY + 0.04 * S, L.chineY + 0.06 * S, L.deckY + 0.09 * S, 0.05 * S);
    const sBowMid = makeHullCrossSection(L.halfB * 0.48, L.halfB * 0.30, L.keelY + 0.16 * S, L.chineY + 0.18 * S, L.bowSheerY - 0.06 * S, 0.04 * S);
    const sBowTip = makeHullCrossSection(0.055 * S, 0.035 * S, L.keelY + 0.42 * S, L.chineY + 0.38 * S, L.bowSheerY, 0.015 * S);

    const matHull = makeMat('mat_yacht_hull', 'primary_surface', { color: pal.hull, roughness: 0.18, metalness: 0.10, hdrClearcoat: 0.88, clearcoat: 0.45 });
    const matHullLower = makeMat('mat_yacht_lower', 'secondary_trim', { color: pal.lower, roughness: 0.28, metalness: 0.14, hdrClearcoat: 0.55 });
    const matStripe = makeMat('mat_yacht_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.26, metalness: 0.28, hdrClearcoat: 0.60 });
    const matCabin = makeMat('mat_yacht_cabin', 'primary_surface', { color: pal.cabin, roughness: 0.20, metalness: 0.08, hdrClearcoat: 0.82 });
    const matTeak = makeMat('mat_yacht_teak', 'wood_natural', { color: '#A87544', roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matCushion = makeMat('mat_yacht_cushion', 'cloth_accent', { color: pal.cushion, roughness: 0.64, metalness: 0.02, microKind: 'leather' });
    const matTrim = makeMat('mat_yacht_trim', 'secondary_trim', { color: pal.trim, roughness: 0.80, metalness: 0.05, microKind: 'rubber' });
    const matChrome = makeMat('mat_yacht_chrome', 'metal_hardware', { color: '#DCE5EE', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matBrass = makeMat('mat_yacht_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z' });
    const matBuoy = makeMat('mat_yacht_buoy', 'cloth_accent', { color: '#E85D2A', roughness: 0.46, metalness: 0.03 });
    const matGlass = makeMat('mat_yacht_glass', 'glass_clear', { color: '#6CC4E8', roughness: 0.08, metalness: 0.18, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matNavPort = makeMat('mat_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.04,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_nav_stbd', 'emissive_core', {
        color: '#22E568', roughness: 0.14, metalness: 0.04,
        emissive: '#22E568', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#22E568', dayEmissiveIntensity: 0.25, nightEmissive: '#22E568', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matDeckGlow = makeMat('mat_yacht_glow', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.04,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.22, nightEmissive: lightHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalMfd = makeCanvasDecal('decal_helm_mfd', (ctx, w, h) => {
        ctx.fillStyle = '#0B1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E4A6E';
        ctx.lineWidth = 3;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        const cx = w * 0.34, cy = h * 0.52, rad = h * 0.34;
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 2;
        for (const f of [0.35, 0.68, 1.0]) {
            ctx.beginPath();
            ctx.arc(cx, cy, rad * f, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.85, cy - rad * 0.5);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('HDG 042', w * 0.62, h * 0.36, w * 0.32);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('24.8 KN', w * 0.62, h * 0.62, w * 0.32);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('DEPTH 18.4M', w * 0.62, h * 0.82, w * 0.32);
    }, { width: 512, height: 256, transparent: false, roughness: 0.16, emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.9 : 0.35, dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.9 });

    const decalTransom = makeCanvasDecal('decal_transom_name', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(36, h * 0.72, w - 72, 6);
        ctx.font = 'bold 58px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('S.Y. AZURE', w * 0.5, h * 0.42, w - 64);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillStyle = '#EEF5FB';
        ctx.fillText('MONACO · OP-16A', w * 0.5, h * 0.86, w - 80);
    }, { width: 512, height: 160, roughness: 0.32, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.riviera_white;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_yacht_hull) matByName.mat_yacht_hull.color.set(p.hull);
        if (matByName.mat_yacht_lower) matByName.mat_yacht_lower.color.set(p.lower);
        if (matByName.mat_yacht_stripe) matByName.mat_yacht_stripe.color.set(p.stripe);
        if (matByName.mat_yacht_cabin) matByName.mat_yacht_cabin.color.set(p.cabin);
        if (matByName.mat_yacht_cushion) matByName.mat_yacht_cushion.color.set(p.cushion);
        if (matByName.mat_yacht_glow) {
            matByName.mat_yacht_glow.color.set(lx);
            setDayEmissive(matByName.mat_yacht_glow, lx, 0.22);
            setNightEmissive(matByName.mat_yacht_glow, lx, 1.45);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-8, 8] }
    }));

    // 1. Primary Deep-V Planing Hull & Anti-Fouling Keel
    const hullPath = [
        [0, 0, -L.halfL + L.swimPlatLen * 0.45],
        [0, 0, -L.halfL * 0.45],
        [0, 0, 0],
        [0, 0, L.halfL * 0.42],
        [0, 0, L.halfL * 0.78],
        [0, 0, L.halfL]
    ];
    const hullStations = [
        { t: 0.0, profile: sStern },
        { t: 0.22, profile: sAft },
        { t: 0.46, profile: sMid },
        { t: 0.68, profile: sFwd },
        { t: 0.87, profile: sBowMid },
        { t: 1.0, profile: sBowTip }
    ];
    const hullGeo = makeLoftSurface(hullPath, hullStations, { tubularSeg: 18, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false });
    const hullMesh = markNamedPart(makeMesh('yacht_hull_main', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const keelSkeg = makeMesh('hull_keel_skeg', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.20 * S, L.lenM * 0.62, 0.028 * S, 2, 2.4)), matHullLower);
    keelSkeg.position.set(0, L.keelY - 0.04 * S, -0.18 * S);
    chassisPivot.add(keelSkeg);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bilgeKeel = makeMesh(`bilge_stabilizer_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.14 * S, L.lenM * 0.36, 0.015 * S, 2, 2.4)), matHullLower);
        bilgeKeel.position.set(sgn * L.halfB * 0.48, L.keelY + 0.04 * S, -0.12 * S);
        bilgeKeel.rotation.z = sgn * 0.35;
        chassisPivot.add(bilgeKeel);

        const rubPts = [
            [sgn * L.halfB * 0.83, L.sternDeckY - 0.03 * S, -L.halfL + L.swimPlatLen * 0.46],
            [sgn * L.halfB * 0.95, L.deckY - 0.06 * S, -L.halfL * 0.45],
            [sgn * (L.halfB + 0.012 * S), L.deckY - 0.02 * S, 0],
            [sgn * L.halfB * 0.87, L.deckY + 0.07 * S, L.halfL * 0.42],
            [sgn * L.halfB * 0.49, L.bowSheerY - 0.07 * S, L.halfL * 0.78],
            [sgn * 0.05 * S, L.bowSheerY - 0.02 * S, L.halfL - 0.02 * S]
        ];
        const rubMesh = makeMesh(`hull_rubrail_${tag}`, makeTaperedTube(rubPts, 0.036 * S, 16, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }), matTrim);
        chassisPivot.add(rubMesh);

        const stripePts = [
            [sgn * L.halfB * 0.78, L.chineY + 0.09 * S, -L.halfL + L.swimPlatLen * 0.48],
            [sgn * L.halfB * 0.88, L.chineY + 0.06 * S, -L.halfL * 0.42],
            [sgn * L.halfB * 0.92, L.chineY + 0.07 * S, 0.0],
            [sgn * L.halfB * 0.76, L.chineY + 0.14 * S, L.halfL * 0.42],
            [sgn * L.halfB * 0.38, L.chineY + 0.28 * S, L.halfL * 0.76]
        ];
        chassisPivot.add(makeMesh(`hull_accent_stripe_${tag}`, makeTaperedTube(stripePts, 0.028 * S, 14, 6, { profile: 'strap', normalHint: [sgn, 0, 0] }), matStripe));

        // Recessed Hull Porthole Windows (3 per side)
        const portZs = [-L.halfL * 0.24, 0.08 * S, L.halfL * 0.26];
        for (const [i, pz] of portZs.entries()) {
            const px = sgn * (L.halfB * (i === 2 ? 0.89 : 0.96));
            const py = L.deckY - 0.23 * S + (i === 2 ? 0.04 * S : 0);
            const pBezel = makeMesh(`hull_porthole_${tag}_${i}`, makeRecessedPanel(0.08 * S, 0.17 * S, 0.34 * S, 0.022 * S, 0.036 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
            pBezel.position.set(px, py, pz);
            const pGlass = makeMesh(`hull_porthole_glass_${tag}_${i}`, makeRoundedBox(0.022 * S, 0.12 * S, 0.28 * S, 0.008 * S, 1, 2.5), matGlass, false);
            pGlass.position.set(px + sgn * 0.012 * S, py, pz);
            chassisPivot.add(pBezel, pGlass);
        }
    }

    // 2. Transom Swim Platform, Boarding Ladder & Nameplate
    const transomBulkhead = makeMesh('stern_transom_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.beamM * 0.78, 0.56 * S, 0.16 * S, 0.025 * S, 2, 2.5)), matHull);
    transomBulkhead.position.set(0, L.swimPlatY + 0.28 * S, -L.halfL + L.swimPlatLen * 0.44);
    chassisPivot.add(transomBulkhead);
    mountSurfaceDecal('yacht_transom_nameplate', transomBulkhead, decalTransom, [1.15 * S, 0.34 * S], { face: '-z', surfaceOffset: 0.005 * S });

    const swimPlat = markNamedPart(makeMesh('stern_swim_platform', bakeConvexEdgeHighlight(makeRoundedBox(L.beamM * 0.82, 0.12 * S, L.swimPlatLen, 0.026 * S, 2, 2.4)), matTeak));
    swimPlat.position.set(0, L.swimPlatY, -L.halfL + L.swimPlatLen * 0.05);
    chassisPivot.add(swimPlat);

    // Underwater Transom Night LEDs
    for (const sgn of [-1, 1]) {
        const uwLed = makeMesh(`transom_led_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.24 * S, 0.045 * S, 0.03 * S, 0.01 * S, 1, 2.6), matDeckGlow, false);
        uwLed.position.set(sgn * 0.46 * S, L.swimPlatY - 0.08 * S, -L.halfL + L.swimPlatLen * 0.36);
        chassisPivot.add(uwLed);
    }

    // Boarding Ladder on Starboard Swim Platform
    const ladX = -0.58 * S;
    const ladZ = -L.halfL - L.swimPlatLen * 0.42;
    for (const dx of [-0.14 * S, 0.14 * S]) {
        makeStrutBetween(`swim_ladder_rail_${dx > 0 ? 'l' : 'r'}`, [ladX + dx, L.swimPlatY - 0.18 * S, ladZ], [ladX + dx, L.swimPlatY + 0.32 * S, ladZ + 0.12 * S], 0.016 * S, matChrome, { parent: chassisPivot });
    }
    for (let r = 0; r < 3; r++) {
        const ry = L.swimPlatY - 0.12 * S + r * 0.16 * S;
        const rz = ladZ + r * 0.035 * S;
        makeStrutBetween(`swim_ladder_rung_${r}`, [ladX - 0.14 * S, ry, rz], [ladX + 0.14 * S, ry, rz], 0.012 * S, matChrome, { parent: chassisPivot });
    }

    // 3. Teak Main Deck, Foredeck Sunpad & Aft Cockpit Lounge
    const mainTeakDeck = makeMesh('main_teak_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beamM * 0.84, 0.06 * S, L.lenM * 0.64, 0.018 * S, 2, 2.5)), matTeak);
    mainTeakDeck.position.set(0, L.deckY + 0.025 * S, -0.22 * S);
    chassisPivot.add(mainTeakDeck);

    const foreTeakDeck = makeMesh('fore_teak_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beamM * 0.56, 0.06 * S, L.lenM * 0.24, 0.018 * S, 2, 2.4, 0.62)), matTeak);
    foreTeakDeck.position.set(0, L.deckY + 0.11 * S, L.halfL * 0.54);
    foreTeakDeck.rotation.x = -0.10;
    chassisPivot.add(foreTeakDeck);

    const sunpad = markNamedPart(makeMesh('foredeck_sunpad', bakeConvexEdgeHighlight(makeRoundedBox(L.beamM * 0.50, 0.11 * S, L.lenM * 0.22, 0.038 * S, 2, 2.2)), matCushion));
    sunpad.position.set(0, L.deckY + 0.17 * S, L.halfL * 0.50);
    sunpad.rotation.x = -0.09;
    chassisPivot.add(sunpad);

    const sunpadPillow = makeMesh('foredeck_pillow', makeRoundedBox(L.beamM * 0.44, 0.09 * S, 0.22 * S, 0.035 * S, 2, 2.2), matCushion);
    sunpadPillow.position.set(0, L.deckY + 0.22 * S, L.halfL * 0.37);
    chassisPivot.add(sunpadPillow);

    // Aft Cockpit Sofa & Teak Table
    const aftSofaBase = makeMesh('aft_sofa_base', bakeConvexEdgeHighlight(makeRoundedBox(L.beamM * 0.66, 0.34 * S, 0.48 * S, 0.03 * S, 2, 2.4)), matCabin);
    aftSofaBase.position.set(0, L.deckY + 0.18 * S, -L.halfL * 0.66);
    const aftSofaSeat = makeMesh('aft_sofa_cushion', makeRoundedBox(L.beamM * 0.62, 0.11 * S, 0.44 * S, 0.036 * S, 2, 2.2), matCushion);
    aftSofaSeat.position.set(0, L.deckY + 0.38 * S, -L.halfL * 0.65);
    const aftSofaBack = makeMesh('aft_sofa_backrest', makeRoundedBox(L.beamM * 0.62, 0.28 * S, 0.12 * S, 0.034 * S, 2, 2.2), matCushion);
    aftSofaBack.position.set(0, L.deckY + 0.54 * S, -L.halfL * 0.72);
    chassisPivot.add(aftSofaBase, aftSofaSeat, aftSofaBack);

    const cockpitTableTop = makeMesh('aft_cockpit_table', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.055 * S, 0.44 * S, 0.018 * S, 2, 2.5)), matTeak);
    cockpitTableTop.position.set(0, L.deckY + 0.56 * S, -L.halfL * 0.51);
    makeStrutBetween('aft_table_pedestal', [0, L.deckY + 0.02 * S, -L.halfL * 0.51], [0, L.deckY + 0.55 * S, -L.halfL * 0.51], 0.036 * S, matChrome, { parent: chassisPivot });
    chassisPivot.add(cockpitTableTop);

    // 4. Open-Pillar 3-Sided Glazed Main Saloon / Wheelhouse
    const cabinLen = L.cabinFrontZ - L.cabinRearZ;
    const cabinMidZ = (L.cabinFrontZ + L.cabinRearZ) * 0.5;
    const coamingH = 0.36 * S;
    const coamingY = L.deckY + coamingH * 0.5;

    // Lower Coaming Walls (Left, Right, Front, and Split Aft Bulkhead leaving Openable Doorway)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = makeMesh(`saloon_coaming_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, coamingH, cabinLen, 0.02 * S, 2, 2.5)), matCabin);
        sideWall.position.set(sgn * (L.cabinHalfW - 0.06 * S), coamingY, cabinMidZ);
        chassisPivot.add(sideWall);

        // Aft Bulkhead Side Piers flanking the openable sliding/hinged door
        const pierW = L.cabinHalfW - L.doorW * 0.5;
        const aftPier = makeMesh(`saloon_aft_pier_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(pierW, L.cabinRoofY - L.deckY - 0.08 * S, 0.12 * S, 0.018 * S, 2, 2.5)), matCabin);
        aftPier.position.set(sgn * (L.doorW * 0.5 + pierW * 0.5), (L.deckY + L.cabinRoofY) * 0.5, L.cabinRearZ);
        chassisPivot.add(aftPier);

        // Raked A-Pillars, B-Pillars, C-Pillars (open-pillar framing)
        makeStrutBetween(`cabin_apillar_${tag}`, [sgn * (L.cabinHalfW - 0.06 * S), L.deckY + coamingH - 0.04 * S, L.cabinFrontZ - 0.04 * S], [sgn * (L.cabinHalfW - 0.14 * S), L.cabinRoofY - 0.02 * S, L.cabinFrontZ - 0.56 * S], 0.038 * S, matCabin, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`cabin_bpillar_${tag}`, [sgn * (L.cabinHalfW - 0.06 * S), L.deckY + coamingH - 0.04 * S, cabinMidZ], [sgn * (L.cabinHalfW - 0.12 * S), L.cabinRoofY - 0.02 * S, cabinMidZ - 0.10 * S], 0.036 * S, matTrim, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`cabin_cpillar_${tag}`, [sgn * (L.cabinHalfW - 0.06 * S), L.deckY + coamingH - 0.04 * S, L.cabinRearZ + 0.04 * S], [sgn * (L.cabinHalfW - 0.12 * S), L.cabinRoofY - 0.02 * S, L.cabinRearZ - 0.08 * S], 0.042 * S, matCabin, { embed: 0.025 * S, parent: chassisPivot });

        // Side Panoramic Glazing (aoOccluder = false so interior stays illuminated)
        const sideGlass = makeMesh(`saloon_glass_${tag}`, makeRoundedBox(0.024 * S, L.cabinRoofY - L.deckY - coamingH - 0.06 * S, cabinLen * 0.84, 0.008 * S, 1, 2.6), matGlass, false);
        sideGlass.position.set(sgn * (L.cabinHalfW - 0.09 * S), L.deckY + coamingH + (L.cabinRoofY - L.deckY - coamingH) * 0.48, cabinMidZ - 0.14 * S);
        sideGlass.userData.aoOccluder = false;
        chassisPivot.add(sideGlass);
    }

    const frontCoaming = makeMesh('saloon_front_coaming', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 1.94, coamingH, 0.24 * S, 0.03 * S, 2, 2.4)), matCabin);
    frontCoaming.position.set(0, coamingY, L.cabinFrontZ - 0.06 * S);
    chassisPivot.add(frontCoaming);

    // Raked Front Windshield (3-sided glazed wheelhouse)
    const wsH = Math.hypot(L.cabinRoofY - (L.deckY + coamingH), 0.52 * S);
    const wsAngle = Math.atan2(0.52 * S, L.cabinRoofY - (L.deckY + coamingH));
    const windshield = markNamedPart(makeMesh('wheelhouse_windshield', makeRoundedBox(L.cabinHalfW * 1.82, wsH, 0.026 * S, 0.008 * S, 1, 2.6), matGlass, false));
    windshield.position.set(0, (L.deckY + coamingH + L.cabinRoofY) * 0.5, L.cabinFrontZ - 0.30 * S);
    windshield.rotation.x = -wsAngle;
    windshield.userData.aoOccluder = false;
    chassisPivot.add(windshield);

    // Center Windshield Mullion & Wiper Blades
    makeStrutBetween('windshield_center_mullion', [0, L.deckY + coamingH - 0.03 * S, L.cabinFrontZ - 0.04 * S], [0, L.cabinRoofY - 0.02 * S, L.cabinFrontZ - 0.56 * S], 0.022 * S, matTrim, { embed: 0.025 * S, parent: chassisPivot });

    // Articulated Aft Saloon Door (Zeroed Rest Pose + makeOffsetGroup preview)
    const saloonDoorPivot = markNamedPart(mountPivotAtLocal('saloon_door_pivot', chassisPivot, [L.doorW * 0.5, L.deckY + 0.05 * S, L.cabinRearZ], {
        role: 'door_hinge', axes: ['y'], limitsDeg: { y: [0, 95] }, defaultOpenRatio: openAmount
    }));
    const saloonDoorOffset = makeOffsetGroup(saloonDoorPivot, 'saloon_door_offset', { rot: [0, openAmount * 1.48, 0] });
    const doorFrame = makeMesh('saloon_door_frame', makeRecessedPanel(L.doorW - 0.03 * S, L.doorH, 0.055 * S, 0.065 * S, 0.028 * S, 0.008 * S), matChrome);
    doorFrame.position.set(-L.doorW * 0.5, L.doorH * 0.5, 0);
    const doorGlass = makeMesh('saloon_door_glass', makeRoundedBox(L.doorW - 0.16 * S, L.doorH - 0.14 * S, 0.018 * S, 0.006 * S, 1, 2.6), matGlass, false);
    doorGlass.position.set(-L.doorW * 0.5, L.doorH * 0.5, 0);
    doorGlass.userData.aoOccluder = false;
    const doorHandle = makeMesh('saloon_door_handle', makeRoundedBox(0.028 * S, 0.16 * S, 0.05 * S, 0.008 * S, 1, 2.5), matChrome);
    doorHandle.position.set(-L.doorW + 0.08 * S, L.doorH * 0.48, -0.035 * S);
    saloonDoorOffset.add(doorFrame, doorGlass, doorHandle);

    // Wheelhouse Roof / Overhang Slab
    const roofLen = cabinLen * 0.96;
    const roofMesh = markNamedPart(makeMesh('saloon_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 1.92, 0.13 * S, roofLen, 0.035 * S, 2, 2.4)), matCabin));
    roofMesh.position.set(0, L.cabinRoofY + 0.03 * S, cabinMidZ - 0.34 * S);
    chassisPivot.add(roofMesh);

    // 5. Visible Wheelhouse Helm Console, Steering Wheel & Captain's Seat
    const helmZ = L.cabinFrontZ - 0.42 * S;
    const helmX = -0.28 * S;
    const helmConsole = markNamedPart(makeMesh('helm_console', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.56 * S, 0.44 * S, 0.03 * S, 2, 2.4)), matTrim));
    helmConsole.position.set(helmX, L.deckY + 0.30 * S, helmZ);
    chassisPivot.add(helmConsole);
    mountSurfaceDecal('helm_chartplotter_mfd', helmConsole, decalMfd, [0.46 * S, 0.22 * S], { face: '-z', surfaceOffset: 0.005 * S, offsetUV: [0.16 * S, 0.10 * S] });

    const helmWheelPivot = markNamedPart(mountPivotAtLocal('helm_wheel_pivot', chassisPivot, [helmX - 0.16 * S, L.deckY + 0.56 * S, helmZ - 0.28 * S], {
        role: 'steering_wheel', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const helmRimGeo = new THREE.TorusGeometry(L.rHelm, 0.018 * S, 6, 16);
    helmWheelPivot.add(makeMesh('helm_wheel_rim', helmRimGeo, matChrome));
    helmRimGeo.dispose();
    const helmHubGeo = makeLatheProfile([[0, -0.02 * S], [0.045 * S, -0.02 * S], [0.045 * S, 0.04 * S], [0, 0.04 * S]], 10);
    helmHubGeo.rotateX(Math.PI * 0.5);
    helmWheelPivot.add(makeMesh('helm_wheel_hub', helmHubGeo, matBrass));
    helmHubGeo.dispose();
    for (let sp = 0; sp < 5; sp++) {
        const ang = (sp / 5) * Math.PI * 2;
        makeStrutBetween(`helm_spoke_${sp}`, [0, 0, 0], [Math.cos(ang) * L.rHelm, Math.sin(ang) * L.rHelm, 0], 0.011 * S, matChrome, { parent: helmWheelPivot });
    }

    // Captain's Bolstered Helm Seat
    const seatZ = helmZ - 0.62 * S;
    const seatBase = makeMesh('captain_seat_cushion', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.12 * S, 0.44 * S, 0.032 * S, 2, 2.2)), matCushion);
    seatBase.position.set(helmX - 0.16 * S, L.deckY + 0.44 * S, seatZ);
    const seatBack = makeMesh('captain_seat_back', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.54 * S, 0.12 * S, 0.032 * S, 2, 2.2)), matCushion);
    seatBack.position.set(helmX - 0.16 * S, L.deckY + 0.72 * S, seatZ - 0.18 * S);
    makeStrutBetween('captain_seat_pedestal', [helmX - 0.16 * S, L.deckY + 0.02 * S, seatZ], [helmX - 0.16 * S, L.deckY + 0.42 * S, seatZ], 0.042 * S, matChrome, { parent: chassisPivot });
    chassisPivot.add(seatBase, seatBack);

    // 6. Toggleable Upper Flybridge Deck vs. Sleek Express Hardtop (`hasFlybridge` structure knob)
    const archZ = cabinMidZ - 0.54 * S;
    if (hasFlybridge) {
        const flyFloor = markNamedPart(makeMesh('flybridge_teak_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 1.66, 0.05 * S, roofLen * 0.84, 0.016 * S, 2, 2.5)), matTeak));
        flyFloor.position.set(0, L.flyFloorY, cabinMidZ - 0.36 * S);
        chassisPivot.add(flyFloor);

        // Wrap-around Flybridge Coaming & Tinted Wind Deflector
        const flyFrontCoam = makeMesh('flybridge_front_coaming', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 1.70, 0.32 * S, 0.16 * S, 0.026 * S, 2, 2.4)), matCabin);
        flyFrontCoam.position.set(0, L.flyFloorY + 0.16 * S, cabinMidZ + roofLen * 0.40 - 0.36 * S);
        const flyDeflector = makeMesh('flybridge_wind_deflector', makeRoundedBox(L.cabinHalfW * 1.64, 0.24 * S, 0.024 * S, 0.008 * S, 1, 2.6), matGlass, false);
        flyDeflector.position.set(0, L.flyFloorY + 0.38 * S, cabinMidZ + roofLen * 0.37 - 0.36 * S);
        flyDeflector.rotation.x = -0.45;
        chassisPivot.add(flyFrontCoam, flyDeflector);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sideRail = makeMesh(`flybridge_coaming_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.28 * S, roofLen * 0.82, 0.02 * S, 2, 2.4)), matCabin);
            sideRail.position.set(sgn * (L.cabinHalfW * 0.84), L.flyFloorY + 0.14 * S, cabinMidZ - 0.36 * S);
            chassisPivot.add(sideRail);
        }

        // Flybridge Upper Helm & Sun Lounger
        const upperHelm = makeMesh('flybridge_helm_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.42 * S, 0.34 * S, 0.03 * S, 2, 2.4)), matTrim);
        upperHelm.position.set(-0.22 * S, L.flyFloorY + 0.22 * S, cabinMidZ + 0.22 * S);
        const flyLounger = makeMesh('flybridge_sun_lounger', makeRoundedBox(0.92 * S, 0.14 * S, 0.88 * S, 0.038 * S, 2, 2.2), matCushion);
        flyLounger.position.set(0.24 * S, L.flyFloorY + 0.10 * S, cabinMidZ - 0.62 * S);
        chassisPivot.add(upperHelm, flyLounger);

        // Asymmetric Port-Side Flybridge Access Ladder
        const fLadX = L.cabinHalfW * 0.72;
        const fLadZBot = L.cabinRearZ - 0.38 * S;
        const fLadZTop = L.cabinRearZ - 0.14 * S;
        for (const dx of [-0.15 * S, 0.15 * S]) {
            makeStrutBetween(`fly_ladder_rail_${dx > 0 ? 'l' : 'r'}`, [fLadX + dx, L.deckY + 0.02 * S, fLadZBot], [fLadX + dx, L.flyFloorY + 0.26 * S, fLadZTop], 0.018 * S, matChrome, { parent: chassisPivot });
        }
        for (let s = 0; s < 4; s++) {
            const frac = (s + 0.6) / 4.4;
            const sy = L.deckY + frac * (L.flyFloorY - L.deckY);
            const sz = fLadZBot + frac * (fLadZTop - fLadZBot);
            const step = makeMesh(`fly_ladder_step_${s}`, makeRoundedBox(0.32 * S, 0.028 * S, 0.09 * S, 0.008 * S, 1, 2.5), matTeak);
            step.position.set(fLadX, sy, sz);
            chassisPivot.add(step);
        }
    } else {
        // Express Hardtop Sunroof & Sleek Skylights
        const skylight = makeMesh('hardtop_skylight', makeRoundedBox(L.cabinHalfW * 1.15, 0.04 * S, roofLen * 0.44, 0.012 * S, 1, 2.6), matGlass, false);
        skylight.position.set(0, L.cabinRoofY + 0.11 * S, cabinMidZ - 0.18 * S);
        chassisPivot.add(skylight);
    }

    // Swept Radar Arch & Rotating Marine Radar Scanner (`radar_pivot`)
    const archBaseY = hasFlybridge ? L.flyFloorY + 0.14 * S : L.cabinRoofY + 0.06 * S;
    const archPts = [
        [L.cabinHalfW * 0.82, archBaseY, archZ + 0.16 * S],
        [L.cabinHalfW * 0.70, L.archTopY - 0.16 * S, archZ - 0.06 * S],
        [0, L.archTopY, archZ - 0.14 * S],
        [-L.cabinHalfW * 0.70, L.archTopY - 0.16 * S, archZ - 0.06 * S],
        [-L.cabinHalfW * 0.82, archBaseY, archZ + 0.16 * S]
    ];
    const radarArch = markNamedPart(makeMesh('yacht_radar_arch', makeTaperedTube(archPts, 0.075 * S, 16, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matCabin));
    chassisPivot.add(radarArch);

    const radarPedestalGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.09 * S, 0.12 * S], [0, 0.12 * S]], 12);
    const radarPedestal = makeMesh('radar_pedestal', radarPedestalGeo, matCabin);
    radarPedestal.position.set(0, L.archTopY + 0.04 * S, archZ - 0.14 * S);
    chassisPivot.add(radarPedestal);
    radarPedestalGeo.dispose();

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.archTopY + 0.17 * S, archZ - 0.14 * S], {
        role: 'radar_spinner', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    radarPivot.add(makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.065 * S, 0.11 * S, 0.018 * S, 2, 2.4)), matCabin));

    // Masthead Anchor Light & Dual VHF Whip Antennas
    makeStrutBetween('masthead_pole', [0, L.archTopY + 0.02 * S, archZ - 0.24 * S], [0, L.archTopY + 0.44 * S, archZ - 0.28 * S], 0.014 * S, matChrome, { parent: chassisPivot });
    const mastLight = makeMesh('masthead_anchor_light', makeRoundedBox(0.055 * S, 0.065 * S, 0.055 * S, 0.016 * S, 1, 2.5), matDeckGlow, false);
    mastLight.position.set(0, L.archTopY + 0.46 * S, archZ - 0.28 * S);
    chassisPivot.add(mastLight);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`vhf_antenna_${tag}`, [sgn * 0.46 * S, L.archTopY - 0.04 * S, archZ - 0.12 * S], [sgn * 0.56 * S, L.archTopY + 0.68 * S, archZ - 0.34 * S], [0.012 * S, 0.005 * S], matChrome, { parent: chassisPivot });
        // Port (Red, +X) & Starboard (Green, -X) Navigation Lights
        const navLight = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.06 * S, 0.055 * S, 0.12 * S, 0.014 * S, 1, 2.5), sgn > 0 ? matNavPort : matNavStbd, false);
        navLight.position.set(sgn * (L.cabinHalfW - 0.04 * S), L.cabinRoofY + 0.02 * S, L.cabinFrontZ - 0.52 * S);
        chassisPivot.add(navLight);
    }

    // 7. Bow Pulpit Safety Railings, Anchor Roller & Asymmetric Marine Accents
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railY = L.deckY + 0.54 * S;
        const railPts = [
            [sgn * L.halfB * 0.90, railY - 0.04 * S, L.cabinFrontZ - 0.24 * S],
            [sgn * L.halfB * 0.80, railY + 0.04 * S, L.halfL * 0.46],
            [sgn * L.halfB * 0.46, L.bowSheerY + 0.40 * S, L.halfL * 0.78],
            [sgn * 0.10 * S, L.bowSheerY + 0.44 * S, L.halfL - 0.06 * S]
        ];
        chassisPivot.add(makeMesh(`bow_rail_${tag}`, makeTaperedTube(railPts, 0.016 * S, 12, 6), matChrome));
        for (const [idx, rp] of railPts.entries()) {
            const baseY = idx === 3 ? L.bowSheerY - 0.04 * S : idx === 2 ? L.bowSheerY - 0.08 * S : L.deckY + 0.02 * S;
            makeStrutBetween(`bow_stanchion_${tag}_${idx}`, [rp[0], baseY, rp[2]], [rp[0], rp[1], rp[2]], 0.013 * S, matChrome, { embed: 0.02 * S, parent: chassisPivot });
        }
        // Mooring Cleats (Bow & Stern)
        for (const [cTag, cx, cy, cz] of [['bow', sgn * L.halfB * 0.36, L.bowSheerY - 0.03 * S, L.halfL * 0.80], ['stern', sgn * L.halfB * 0.78, L.sternDeckY + 0.03 * S, -L.halfL + L.swimPlatLen * 0.52]]) {
            const cleat = makeMesh(`cleat_${cTag}_${tag}`, makeRoundedBox(0.05 * S, 0.045 * S, 0.18 * S, 0.012 * S, 1, 2.4), matChrome);
            cleat.position.set(cx, cy, cz);
            chassisPivot.add(cleat);
        }
    }
    // Bow Anchor Roller & Sculpted Fluke Anchor
    const bowRoller = makeMesh('bow_anchor_roller', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.09 * S, 0.32 * S, 0.016 * S, 2, 2.4)), matChrome);
    bowRoller.position.set(0, L.bowSheerY + 0.02 * S, L.halfL + 0.04 * S);
    const anchorFluke = makeMesh('bow_anchor_fluke', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.08 * S, 0.018 * S, 2, 2.4, 0.45)), matChrome);
    anchorFluke.position.set(0, L.bowSheerY - 0.14 * S, L.halfL + 0.12 * S);
    anchorFluke.rotation.x = 0.28;
    chassisPivot.add(bowRoller, anchorFluke);

    // Hero Asymmetry 1: Port-side (+X) Safety Lifebuoy Ring on Aft Quarter
    const buoyGeo = new THREE.TorusGeometry(0.21 * S, 0.055 * S, 8, 16);
    buoyGeo.rotateY(Math.PI * 0.5);
    const lifebuoy = markNamedPart(makeMesh('port_lifebuoy_ring', buoyGeo, matBuoy));
    lifebuoy.position.set(L.halfB * 0.84, L.deckY + 0.34 * S, -L.halfL * 0.58);
    chassisPivot.add(lifebuoy);
    buoyGeo.dispose();

    // Hero Asymmetry 2: Starboard-side (-X) Stern Ensign Flagstaff & Burgee Pennant
    const flagBase = [-L.halfB * 0.72, L.sternDeckY - 0.02 * S, -L.halfL + L.swimPlatLen * 0.48];
    const flagTop = [-L.halfB * 0.76, L.sternDeckY + 0.86 * S, -L.halfL + L.swimPlatLen * 0.24];
    makeStrutBetween('stern_ensign_staff', flagBase, flagTop, 0.013 * S, matChrome, { embed: 0.02 * S, parent: chassisPivot });
    const pennantGeo = makeSubdividedSheet(0.38 * S, 0.22 * S, 0.010 * S, { segX: 6, segY: 2, bottomWidthRatio: 0.35, curveZ: 0.04 * S, pleatAmp: 0.018 * S, pleatCount: 2 });
    const pennant = makeMesh('stern_ensign_pennant', pennantGeo, matStripe);
    pennant.position.set(flagTop[0], flagTop[1] - 0.14 * S, flagTop[2] - 0.18 * S);
    pennant.rotation.y = Math.PI * 0.5;
    chassisPivot.add(pennant);
    pennantGeo.dispose();

    // 8. Underwater Running Gear: Twin Articulated Brass Propellers & Hydrofoil Rudder
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.rudderY, L.rudderZ], {
        role: 'rudder_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    makeStrutBetween('rudder_stock', [0, 0.04 * S, 0], [0, 0.34 * S, 0], 0.026 * S, matChrome, { parent: rudderPivot });
    const rudderGeo = makeLoftSurface([[0, -0.14 * S, 0], [0, 0.16 * S, 0]], [
        { t: 0, profile: 'airfoil', thickness: 0.042 * S, chord: 0.24 * S },
        { t: 1, profile: 'airfoil', thickness: 0.052 * S, chord: 0.30 * S }
    ], { tubularSeg: 4, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    rudderPivot.add(makeMesh('rudder_blade', rudderGeo, matBrass));
    rudderGeo.dispose();

    const propHubGeo = makeLatheProfile([[0, -0.06 * S], [0.042 * S, -0.05 * S], [0.046 * S, 0.04 * S], [0, 0.07 * S]], 10);
    propHubGeo.rotateX(Math.PI * 0.5);
    const bladeGeo = makeRoundedBox(0.068 * S, L.rProp * 0.92, 0.018 * S, 0.008 * S, 1, 2.4, 0.72);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.propX;
        makeStrutBetween(`prop_shaft_${tag}`, [px, L.propY + 0.18 * S, L.propZ + 0.78 * S], [px, L.propY, L.propZ], 0.022 * S, matChrome, { embed: 0.03 * S, parent: chassisPivot });
        makeStrutBetween(`prop_pbracket_${tag}`, [px, L.propY + 0.24 * S, L.propZ + 0.10 * S], [px, L.propY, L.propZ + 0.06 * S], 0.020 * S, matBrass, { embed: 0.03 * S, parent: chassisPivot });

        const propPivot = markNamedPart(mountPivotAtLocal(`propeller_${tag}_pivot`, chassisPivot, [px, L.propY, L.propZ], {
            role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        propPivot.add(makeMesh(`prop_hub_${tag}`, propHubGeo, matBrass));
        for (let b = 0; b < 3; b++) {
            const bGroup = makeGroup(`prop_blade_grp_${tag}_${b}`);
            bGroup.rotation.z = (b / 3) * Math.PI * 2;
            const blade = makeMesh(`prop_blade_${tag}_${b}`, bladeGeo, matBrass);
            blade.position.set(0, L.rProp * 0.52, 0);
            blade.rotation.y = sgn * 0.42;
            bGroup.add(blade);
            propPivot.add(bGroup);
        }
    }
    propHubGeo.dispose();
    bladeGeo.dispose();

    // 9. Sockets & Analytical Physics Colliders
    addSocket('driver_seat', chassisPivot, [helmX - 0.16 * S, L.deckY + 0.48 * S, seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0.36 * S, L.deckY + 0.44 * S, -L.halfL * 0.65], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [-0.36 * S, L.deckY + 0.44 * S, -L.halfL * 0.65], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('vfx_wake_l', chassisPivot, [L.propX, L.propY, L.propZ - 0.16 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addSocket('vfx_wake_r', chassisPivot, [-L.propX, L.propY, L.propZ - 0.16 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });

    addAutoCollider(chassisPivot, { name: 'col_yacht_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_yacht_superstructure',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, (L.deckY + L.archTopY) * 0.5, cabinMidZ - 0.25 * S],
        halfExtents: [L.cabinHalfW, (L.archTopY - L.deckY) * 0.48, roofLen * 0.52],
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
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.lenM * 0.62).toFixed(4)),
            hullLength: Number(L.lenM.toFixed(4)),
            beamWidth: Number(L.beamM.toFixed(4)),
            propRadius: Number(L.rProp.toFixed(4))
        }
    });
}