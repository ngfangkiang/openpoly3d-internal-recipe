// Asset: sport_jet_ski | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sculpted deep-V personal watercraft with articulated bow hatch, telescoping strut, steering bars & jet nozzle
// Zero-dependency modular recipe targeting 16A_wheeled_aircraft / wheeled_vehicle hardware contracts

export const meta = {
    id: 'sport_jet_ski',
    name: 'Sport Jet Ski',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'watercraft', 'openable_hatch'],
    sceneTags: ['vehicle', 'watercraft', 'jet_ski', 'personal_watercraft', 'sport', 'marine'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_aqua', options: ['apex_aqua', 'racing_crimson', 'coast_rescue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 3.15, min: 2.8, max: 3.45, step: 0.05 },
        hasWakePylon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apex Aqua Sport', values: { colorway: 'apex_aqua', accentColor: '', hullLength: 3.15, hasWakePylon: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Racer', values: { colorway: 'racing_crimson', accentColor: '', hullLength: 2.8, hasWakePylon: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Rescue Patrol Open', values: { colorway: 'coast_rescue', accentColor: '', hullLength: 3.45, hasWakePylon: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Harbor Run', values: { colorway: 'apex_aqua', accentColor: '#00E5FF', hullLength: 3.2, hasWakePylon: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Open Hatch', values: { colorway: 'racing_crimson', accentColor: '#FF9E2C', hullLength: 3.0, hasWakePylon: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_floating_dock', 'marine_buoy_marker', 'lifeguard_beach_tower', 'watercraft_trailer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_aqua', 'racing_crimson', 'coast_rescue'], 'apex_aqua');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 2.8, 3.45, 3.15);
    const hasWakePylon = options.hasWakePylon !== undefined ? Boolean(options.hasWakePylon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasWakePylon, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_aqua: {
            hull: '#0EA5B8', deck: '#F2F6FA', trim: '#232830', seat: '#1F242B',
            stripe: '#FF6B35', metal: '#C6D0DA', light: '#00E5FF', badge: '74'
        },
        racing_crimson: {
            hull: '#C93B4B', deck: '#242933', trim: '#191D24', seat: '#20242C',
            stripe: '#FFB703', metal: '#D4A24C', light: '#FF9E2C', badge: '09'
        },
        coast_rescue: {
            hull: '#F4A226', deck: '#EEF5FB', trim: '#252B36', seat: '#222730',
            stripe: '#D9383A', metal: '#B8C4D0', light: '#FFE14D', badge: 'R1'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_aqua;
    const lightHex = resolveHex(accentColor, pal.light);

    const hullLen = hullLength * S;
    const halfL = hullLen * 0.5;
    const hullW = 1.24 * S;
    const halfW = hullW * 0.5;

    const L = strictLayout({
        S, hullLen, halfL, hullW, halfW,
        chineY: 0.24 * S, rubRailY: 0.42 * S, deckY: 0.54 * S,
        footwellY: 0.34 * S, seatBaseY: 0.56 * S, seatTopY: 0.74 * S,
        cowlTopY: 0.88 * S, barY: 0.96 * S, barZ: 0.34 * S,
        hatchHingeZ: halfL * 0.34, hatchHingeY: 0.75 * S,
        nozzleZ: -halfL + 0.04 * S, nozzleY: 0.22 * S,
        rNozzle: 0.095 * S, rImpeller: 0.072 * S, rBar: 0.017 * S,
        hasWakePylon: hasWakePylon ? 1 : 0
    });

    const smooth = roleProfile.smoothness || 2.4;

    const matHull = makeMat('mat_ski_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.22, metalness: 0.12, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.14
    });
    const matDeck = makeMat('mat_ski_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.26, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.18
    });
    const matTrim = makeMat('mat_ski_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.04, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_ski_rubber', 'secondary_trim', {
        color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSeat = makeMat('mat_ski_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matStripe = makeMat('mat_ski_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.34, metalness: 0.10
    });
    const matMetal = makeMat('mat_ski_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_ski_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_ski_glass', 'glass_clear', {
        color: '#2A4E68', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.58, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_ski_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_nav_port', 'emissive_core', {
        color: '#FF3344', roughness: 0.14, metalness: 0.04,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF3344', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_nav_stbd', 'emissive_core', {
        color: '#2CE67A', roughness: 0.14, metalness: 0.04,
        emissive: '#2CE67A', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#2CE67A', dayEmissiveIntensity: 0.22,
        nightEmissive: '#2CE67A', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_nav_beacon', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.04,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.6 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });

    const dashDecalMat = makeCanvasDecal('decal_marine_dash', (ctx, w, h) => {
        ctx.fillStyle = '#0D1520';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3A54';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        const cx = w * 0.30, cy = h * 0.56, r = h * 0.34;
        ctx.beginPath();
        ctx.arc(cx, cy, r, Math.PI * 0.78, Math.PI * 2.22);
        ctx.strokeStyle = '#1C354D';
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, r, Math.PI * 0.78, Math.PI * 1.82);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('48', cx, cy + 16, r * 1.4);
        ctx.fillStyle = '#7FB4D8';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('KTS', cx, cy + 42, r * 1.2);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#9BC2DF';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('SPORT MODE', w * 0.56, h * 0.30, w * 0.38);
        ctx.fillStyle = '#2CE67A';
        ctx.fillRect(w * 0.56, h * 0.42, w * 0.30, 18);
        ctx.fillStyle = '#1C354D';
        ctx.fillRect(w * 0.86, h * 0.42, w * 0.08, 18);
        ctx.fillStyle = '#E8F2FA';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('TRIM +2  |  FUEL 82%', w * 0.56, h * 0.72, w * 0.40);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.56, h * 0.82, w * 0.38, 8);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const liveryDecalMat = makeCanvasDecal('decal_hull_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(24, h * 0.24);
        ctx.lineTo(w * 0.68, h * 0.24);
        ctx.lineTo(w * 0.60, h * 0.52);
        ctx.lineTo(14, h * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1A2029';
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.58);
        ctx.lineTo(w * 0.88, h * 0.58);
        ctx.lineTo(w * 0.82, h * 0.76);
        ctx.lineTo(w * 0.04, h * 0.76);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'italic bold 78px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(pal.badge, w * 0.94, h * 0.54, w * 0.30);
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('HYDRO-X 300', w * 0.12, h * 0.72, w * 0.62);
    }, { width: 512, height: 192, transparent: true, alphaTest: 0.25, roughness: 0.26, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_aqua;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_ski_hull) matByName.mat_ski_hull.color.set(p.hull);
        if (matByName.mat_ski_deck) matByName.mat_ski_deck.color.set(p.deck);
        if (matByName.mat_ski_trim) matByName.mat_ski_trim.color.set(p.trim);
        if (matByName.mat_ski_seat) matByName.mat_ski_seat.color.set(p.seat);
        if (matByName.mat_ski_stripe) matByName.mat_ski_stripe.color.set(p.stripe);
        if (matByName.mat_ski_metal) matByName.mat_ski_metal.color.set(p.metal);
        if (matByName.mat_ski_light) {
            matByName.mat_ski_light.color.set(lx);
            setDayEmissive(matByName.mat_ski_light, lx, 0.28);
            setNightEmissive(matByName.mat_ski_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-18, 18] }
    }));

    const makeHullCrossSection = (wMul, keelY, chineY, railY, topY, crownY) => {
        const hw = L.halfW * wMul;
        return [
            [0, keelY],
            [hw * 0.48, keelY + (chineY - keelY) * 0.62],
            [hw * 0.96, chineY],
            [hw * 1.02, railY],
            [hw * 0.84, topY],
            [0, crownY],
            [-hw * 0.84, topY],
            [-hw * 1.02, railY],
            [-hw * 0.96, chineY],
            [-hw * 0.48, keelY + (chineY - keelY) * 0.62]
        ];
    };

    const hullPath = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.52],
        [0, 0, L.halfL * 0.08],
        [0, 0, L.halfL * 0.56],
        [0, 0, L.halfL * 0.86],
        [0, 0, L.halfL]
    ];
    const hullStations = [
        { t: 0.0, profile: makeHullCrossSection(0.90, 0.04 * S, 0.22 * S, 0.40 * S, 0.46 * S, 0.48 * S), scaleX: 1, scaleY: 1 },
        { t: 0.24, profile: makeHullCrossSection(1.00, 0.0, 0.23 * S, 0.42 * S, 0.49 * S, 0.51 * S), scaleX: 1, scaleY: 1 },
        { t: 0.54, profile: makeHullCrossSection(1.00, 0.0, 0.24 * S, 0.43 * S, 0.52 * S, 0.55 * S), scaleX: 1, scaleY: 1 },
        { t: 0.78, profile: makeHullCrossSection(0.76, 0.07 * S, 0.28 * S, 0.46 * S, 0.58 * S, 0.63 * S), scaleX: 1, scaleY: 1 },
        { t: 0.93, profile: makeHullCrossSection(0.36, 0.22 * S, 0.36 * S, 0.50 * S, 0.58 * S, 0.62 * S), scaleX: 1, scaleY: 1 },
        { t: 1.0, profile: makeHullCrossSection(0.08, 0.44 * S, 0.48 * S, 0.53 * S, 0.56 * S, 0.58 * S), scaleX: 1, scaleY: 1 }
    ];
    const hullGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: lodSeg(22, 14), radialSeg: 10, closed: false,
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const hullMesh = markNamedPart(makeMesh('hull_lower_v', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const bowBumper = makeMesh('bow_nose_bumper', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.22 * S, 0.045 * S, 2, 2.5)), matRubber);
    bowBumper.position.set(0, 0.52 * S, L.halfL - 0.03 * S);
    bowBumper.rotation.x = -0.32;
    chassisPivot.add(bowBumper);

    const bowEyeGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 6, 12);
    const bowEye = makeMesh('bow_tow_eye', bowEyeGeo, matChrome);
    bowEye.position.set(0, 0.36 * S, L.halfL - 0.11 * S);
    bowEye.rotation.y = Math.PI * 0.5;
    chassisPivot.add(bowEye);
    bowEyeGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPts = [
            [sgn * (L.halfW * 0.90), 0.40 * S, -L.halfL + 0.02 * S],
            [sgn * (L.halfW * 1.02), 0.42 * S, -L.halfL * 0.50],
            [sgn * (L.halfW * 1.03), 0.43 * S, L.halfL * 0.08],
            [sgn * (L.halfW * 0.78), 0.46 * S, L.halfL * 0.56],
            [sgn * (L.halfW * 0.38), 0.50 * S, L.halfL * 0.86],
            [sgn * 0.07 * S, 0.53 * S, L.halfL - 0.02 * S]
        ];
        const railGeo = makeTaperedTube(railPts, [0.034 * S, 0.038 * S, 0.038 * S, 0.034 * S, 0.030 * S, 0.026 * S], lodSeg(18, 12), 8, {
            profile: 'd_trim', aspect: 1.15, normalHint: [sgn, 0, 0]
        });
        chassisPivot.add(makeMesh(`rub_rail_${tag}`, railGeo, matRubber));
        railGeo.dispose();

        const gunwale = makeMesh(`deck_gunwale_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, L.hullLen * 0.54, 0.035 * S, 2, smooth)), matDeck);
        gunwale.position.set(sgn * (L.halfW * 0.80), 0.53 * S, -0.14 * S);
        chassisPivot.add(gunwale);

        const footMat = makeMesh(`footwell_mat_${tag}`, makeRoundedBox(0.24 * S, 0.035 * S, L.hullLen * 0.42, 0.008 * S, 1, 2.6), matRubber);
        footMat.position.set(sgn * (L.halfW * 0.56), 0.49 * S, -0.22 * S);
        chassisPivot.add(footMat);

        const sideFairing = makeMesh(`side_fairing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.15 * S, 0.92 * S, 0.018 * S, 2, smooth)), matDeck);
        sideFairing.position.set(sgn * (L.halfW * 0.86), 0.56 * S, 0.22 * S);
        sideFairing.rotation.y = -sgn * 0.12;
        chassisPivot.add(sideFairing);

        mountSurfaceDecal(`livery_decal_${tag}`, sideFairing, liveryDecalMat, [0.80 * S, 0.12 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const sponsonShape = [
            [-0.26 * S, -0.05 * S], [0.24 * S, -0.05 * S],
            [0.30 * S, 0.02 * S], [-0.20 * S, 0.06 * S]
        ];
        const sponsonGeo = makeBeveledExtrude(sponsonShape, 0.055 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S });
        const sponson = makeMesh(`hull_sponson_${tag}`, sponsonGeo, matTrim);
        sponson.position.set(sgn * (L.halfW * 0.94), 0.24 * S, -L.halfL * 0.62);
        chassisPivot.add(sponson);
        sponsonGeo.dispose();

        const bumperCorner = makeMesh(`stern_bumper_${tag}`, makeRoundedBox(0.14 * S, 0.12 * S, 0.12 * S, 0.028 * S, 2, 2.5), matRubber);
        bumperCorner.position.set(sgn * (L.halfW * 0.78), 0.44 * S, -L.halfL + 0.02 * S);
        chassisPivot.add(bumperCorner);
    }

    const deckSpine = makeMesh('seat_pedestal_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.26 * S, L.hullLen * 0.50, 0.048 * S, 2, smooth, 0.84)), matDeck);
    deckSpine.position.set(0, 0.58 * S, -0.24 * S);
    chassisPivot.add(deckSpine);

    const sternPad = makeMesh('stern_swim_deck_mat', makeRoundedBox(L.hullW * 0.76, 0.028 * S, 0.42 * S, 0.008 * S, 1, 2.6), matRubber);
    sternPad.position.set(0, 0.48 * S, -L.halfL + 0.24 * S);
    chassisPivot.add(sternPad);

    const bowTub = makeMesh('bow_storage_tub', makeRecessedPanel(0.54 * S, 0.18 * S, 0.58 * S, 0.04 * S, 0.13 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
    bowTub.position.set(0, 0.61 * S, L.hatchHingeZ + 0.30 * S);
    chassisPivot.add(bowTub);

    const dryBag = makeMesh('storage_dry_bag', makeRoundedBox(0.28 * S, 0.09 * S, 0.32 * S, 0.03 * S, 2, 2.4), matStripe);
    dryBag.position.set(-0.04 * S, 0.59 * S, L.hatchHingeZ + 0.32 * S);
    dryBag.rotation.y = 0.14;
    chassisPivot.add(dryBag);

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', chassisPivot, [0, L.hatchHingeY, L.hatchHingeZ], {
        role: 'storage_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 0] }, defaultOpenRatio: 0
    }));
    const hatchHost = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * (42 * Math.PI / 180), 0, 0] });

    const hatchHood = makeMesh('bow_hatch_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.12 * S, 0.66 * S, 0.042 * S, 2, smooth, 0.78)), matDeck);
    hatchHood.position.set(0, 0.02 * S, 0.31 * S);
    hatchHood.rotation.x = 0.16;
    hatchHost.add(hatchHood);

    const hoodCenterStripe = makeMesh('hood_accent_ridge', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.045 * S, 0.56 * S, 0.015 * S, 2, 2.5, 0.76)), matStripe);
    hoodCenterStripe.position.set(0, 0.078 * S, 0.30 * S);
    hoodCenterStripe.rotation.x = 0.16;
    hatchHost.add(hoodCenterStripe);

    const windScreenGeo = makeCurvedPatch(0.46 * S, 0.24 * S, 0.016 * S, 1.35 / S, 0.45 / S, { segX: 12, segY: 8, oval: 0.35 });
    const windScreen = makeMesh('sport_windscreen', windScreenGeo, matGlass, false);
    windScreen.position.set(0, 0.16 * S, 0.06 * S);
    windScreen.rotation.x = -0.68;
    hatchHost.add(windScreen);
    windScreenGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vent = makeMesh(`hood_intake_vent_${tag}`, makeRecessedPanel(0.11 * S, 0.05 * S, 0.22 * S, 0.015 * S, 0.025 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
        vent.position.set(sgn * 0.21 * S, 0.06 * S, 0.34 * S);
        vent.rotation.x = 0.16;
        hatchHost.add(vent);

        const mirrorPod = makeMesh(`mirror_pod_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.08 * S, 0.12 * S, 0.024 * S, 2, 2.5)), matHull);
        mirrorPod.position.set(sgn * 0.33 * S, 0.08 * S, 0.07 * S);
        mirrorPod.rotation.y = sgn * 0.26;
        const mirrorGlass = makeMesh(`mirror_glass_${tag}`, makeRoundedBox(0.10 * S, 0.055 * S, 0.014 * S, 0.006 * S, 1, 2.6), matChrome, false);
        mirrorGlass.position.set(sgn * 0.33 * S, 0.08 * S, 0.01 * S);
        mirrorGlass.rotation.y = sgn * 0.26;
        hatchHost.add(mirrorPod, mirrorGlass);

        const hlHousing = makeMesh(`bow_headlight_bezel_${tag}`, makeRecessedPanel(0.14 * S, 0.07 * S, 0.07 * S, 0.014 * S, 0.028 * S, 0.006 * S), matTrim);
        hlHousing.position.set(sgn * 0.22 * S, 0.62 * S, L.halfL * 0.72);
        hlHousing.rotation.y = sgn * 0.34;
        const hlLens = makeMesh(`bow_headlight_lens_${tag}`, makeRoundedBox(0.10 * S, 0.036 * S, 0.022 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.23 * S, 0.62 * S, L.halfL * 0.735);
        hlLens.rotation.y = sgn * 0.34;
        chassisPivot.add(hlHousing, hlLens);

        const navHousing = makeMesh(`nav_light_housing_${tag}`, makeRoundedBox(0.05 * S, 0.04 * S, 0.09 * S, 0.012 * S, 1, 2.5), matTrim);
        navHousing.position.set(sgn * 0.36 * S, 0.56 * S, L.halfL * 0.64);
        const navLens = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.028 * S, 0.024 * S, 0.05 * S, 0.006 * S, 1, 2.6), sgn > 0 ? matNavPort : matNavStbd, false);
        navLens.position.set(sgn * 0.382 * S, 0.56 * S, L.halfL * 0.65);
        chassisPivot.add(navHousing, navLens);
    }

    buildTelescopingPiston(
        'hatch_strut', chassisPivot, [0.16 * S, 0.56 * S, L.hatchHingeZ + 0.14 * S],
        hatchHost, [0.16 * S, -0.02 * S, 0.32 * S],
        [0.014 * S, 0.008 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.2 }
    );

    const dashGroup = makeGroup('dash_console_group');
    dashGroup.position.set(0, 0.80 * S, L.barZ + 0.14 * S);
    dashGroup.rotation.x = 0.52;
    chassisPivot.add(dashGroup);

    const dashHousing = makeMesh('dash_cluster_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.18 * S, 0.12 * S, 0.024 * S, 2, 2.5)), matTrim);
    dashGroup.add(dashHousing);
    mountSurfaceDecal('dash_screen_decal', dashHousing, dashDecalMat, [0.34 * S, 0.13 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    const steerColGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.046 * S, 0.22 * S], [0, 0.22 * S]], 10);
    const steerCol = makeMesh('steer_column_post', steerColGeo, matTrim);
    steerCol.position.set(0, 0.72 * S, L.barZ + 0.04 * S);
    steerCol.rotation.x = -0.32;
    chassisPivot.add(steerCol);
    steerColGeo.dispose();

    const steerBarPivot = markNamedPart(mountPivotAtLocal('steer_bar_pivot', chassisPivot, [0, L.barY - 0.03 * S, L.barZ], {
        role: 'handlebar_steer', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-32, 32] }
    }));

    const barPts = [
        [-0.36 * S, -0.02 * S, -0.07 * S],
        [-0.22 * S, 0.01 * S, -0.02 * S],
        [-0.08 * S, 0.01 * S, 0.0],
        [0.08 * S, 0.01 * S, 0.0],
        [0.22 * S, 0.01 * S, -0.02 * S],
        [0.36 * S, -0.02 * S, -0.07 * S]
    ];
    const barGeo = makeTaperedTube(barPts, L.rBar, lodSeg(16, 10), 8);
    steerBarPivot.add(markNamedPart(makeMesh('handlebar_tube', barGeo, matMetal)));
    barGeo.dispose();

    const barPad = makeMesh('handlebar_center_pad', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.068 * S, 0.072 * S, 0.020 * S, 2, 2.5)), matTrim);
    barPad.position.set(0, 0.02 * S, 0.0);
    steerBarPivot.add(barPad);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gripGeo = makeLatheProfile([[0, -0.08 * S], [0.026 * S, -0.08 * S], [0.024 * S, 0.08 * S], [0, 0.08 * S]], 10);
        gripGeo.rotateZ(-sgn * Math.PI * 0.5);
        const grip = makeMesh(`handlebar_grip_${tag}`, gripGeo, matRubber);
        grip.position.set(sgn * 0.30 * S, -0.008 * S, -0.048 * S);
        grip.rotation.y = -sgn * 0.30;
        steerBarPivot.add(grip);
        gripGeo.dispose();

        const lever = makeMesh(`control_lever_${tag}`, makeRoundedBox(0.10 * S, 0.016 * S, 0.028 * S, 0.005 * S, 1, 2.6), matChrome);
        lever.position.set(sgn * 0.27 * S, -0.025 * S, 0.004 * S);
        lever.rotation.y = -sgn * 0.24;
        steerBarPivot.add(lever);
    }

    const lanyardPts = [
        [0.20 * S, -0.02 * S, -0.02 * S],
        [0.19 * S, -0.10 * S, -0.03 * S],
        [0.22 * S, -0.16 * S, -0.05 * S],
        [0.16 * S, -0.22 * S, -0.08 * S]
    ];
    const lanyardGeo = makeTaperedTube(lanyardPts, 0.011 * S, 10, 6);
    steerBarPivot.add(makeMesh('safety_lanyard_coil', lanyardGeo, matStripe));
    lanyardGeo.dispose();

    const camMount = makeMesh('starboard_action_cam', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.055 * S, 0.062 * S, 0.012 * S, 1, 2.5)), matTrim);
    camMount.position.set(-0.24 * S, 0.77 * S, L.barZ + 0.14 * S);
    camMount.rotation.y = -0.18;
    const camLensGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.022 * S], [0, 0.022 * S]], 8);
    camLensGeo.rotateX(Math.PI * 0.5);
    const camLens = makeMesh('starboard_cam_lens', camLensGeo, matChrome);
    camLens.position.set(-0.24 * S, 0.77 * S, L.barZ + 0.175 * S);
    chassisPivot.add(camMount, camLens);
    camLensGeo.dispose();

    const seatFront = makeMesh('seat_front_saddle', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.16 * S, 0.58 * S, 0.055 * S, 2, smooth, 0.86)), matSeat);
    seatFront.position.set(0, L.seatTopY - 0.04 * S, -0.02 * S);
    const seatBolster = makeMesh('seat_lumbar_bolster', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.15 * S, 0.18 * S, 0.048 * S, 2, smooth)), matStripe);
    seatBolster.position.set(0, L.seatTopY + 0.02 * S, -0.34 * S);
    const seatRear = makeMesh('seat_rear_cushion', bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.17 * S, 0.54 * S, 0.052 * S, 2, smooth, 0.90)), matSeat);
    seatRear.position.set(0, L.seatTopY + 0.03 * S, -0.66 * S);
    chassisPivot.add(seatFront, seatBolster, seatRear);

    const grabPts = [
        [-0.17 * S, L.seatTopY - 0.02 * S, -0.90 * S],
        [-0.16 * S, L.seatTopY + 0.03 * S, -1.03 * S],
        [0.0, L.seatTopY + 0.04 * S, -1.06 * S],
        [0.16 * S, L.seatTopY + 0.03 * S, -1.03 * S],
        [0.17 * S, L.seatTopY - 0.02 * S, -0.90 * S]
    ];
    const grabGeo = makeTaperedTube(grabPts, 0.018 * S, 12, 8);
    chassisPivot.add(makeMesh('rear_passenger_grab_bar', grabGeo, matMetal));
    grabGeo.dispose();

    const jetTunnel = makeMesh('stern_jet_tunnel', makeRecessedPanel(0.38 * S, 0.24 * S, 0.18 * S, 0.038 * S, 0.11 * S, 0.010 * S), matTrim);
    jetTunnel.rotation.y = Math.PI;
    jetTunnel.position.set(0, L.nozzleY, -L.halfL + 0.08 * S);
    chassisPivot.add(jetTunnel);

    const impellerPivot = markNamedPart(mountPivotAtLocal('impeller_pivot', chassisPivot, [0, L.nozzleY, -L.halfL + 0.09 * S], {
        role: 'jet_impeller', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'z' }
    }));
    const impHubGeo = makeLatheProfile([[0, -0.04 * S], [0.026 * S, -0.04 * S], [0.022 * S, 0.04 * S], [0, 0.04 * S]], 8);
    impHubGeo.rotateX(Math.PI * 0.5);
    impellerPivot.add(makeMesh('impeller_hub', impHubGeo, matChrome));
    impHubGeo.dispose();
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const blade = makeMesh(`impeller_blade_${i}`, makeRoundedBox(0.014 * S, L.rImpeller * 0.85, 0.038 * S, 0.004 * S, 1, 2.5), matMetal);
        blade.position.set(Math.cos(ang) * L.rImpeller * 0.48, Math.sin(ang) * L.rImpeller * 0.48, 0);
        blade.rotation.z = ang;
        blade.rotation.y = 0.42;
        impellerPivot.add(blade);
    }

    const jetNozzlePivot = markNamedPart(mountPivotAtLocal('jet_nozzle_pivot', chassisPivot, [0, L.nozzleY, L.nozzleZ], {
        role: 'jet_nozzle_steer', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const nozzleGeo = makeLatheProfile([
        [0.072 * S, 0], [L.rNozzle, 0.01 * S], [L.rNozzle * 0.86, 0.16 * S],
        [L.rNozzle * 0.68, 0.16 * S], [0.056 * S, 0.01 * S]
    ], 12);
    nozzleGeo.rotateX(-Math.PI * 0.5);
    jetNozzlePivot.add(markNamedPart(makeMesh('jet_venturi_nozzle', nozzleGeo, matMetal)));
    nozzleGeo.dispose();

    const revBucket = makeMesh('reverse_gate_shroud', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.14 * S, 0.11 * S, 0.020 * S, 2, 2.5)), matTrim);
    revBucket.position.set(0, 0.05 * S, -0.09 * S);
    jetNozzlePivot.add(revBucket);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tab = makeMesh(`stern_trim_tab_${tag}`, makeRoundedBox(0.18 * S, 0.022 * S, 0.14 * S, 0.006 * S, 1, 2.6), matMetal);
        tab.position.set(sgn * 0.34 * S, 0.16 * S, -L.halfL - 0.03 * S);
        tab.rotation.x = 0.10;
        const sternLight = makeMesh(`stern_accent_light_${tag}`, makeRoundedBox(0.16 * S, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.6), matLight, false);
        sternLight.position.set(sgn * 0.34 * S, 0.36 * S, -L.halfL + 0.005 * S);
        chassisPivot.add(tab, sternLight);
    }

    if (hasWakePylon) {
        const pylonPts = [
            [-0.44 * S, 0.50 * S, -0.82 * S],
            [-0.40 * S, 0.86 * S, -0.94 * S],
            [-0.22 * S, 1.06 * S, -1.00 * S],
            [0.0, 1.10 * S, -1.02 * S],
            [0.22 * S, 1.06 * S, -1.00 * S],
            [0.40 * S, 0.86 * S, -0.94 * S],
            [0.44 * S, 0.50 * S, -0.82 * S]
        ];
        const pylonGeo = makeTaperedTube(pylonPts, 0.024 * S, lodSeg(18, 12), 8);
        chassisPivot.add(markNamedPart(makeMesh('wake_tow_pylon_arch', pylonGeo, matMetal)));
        pylonGeo.dispose();

        const towSpoolGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.026 * S, 0.03 * S], [0.038 * S, 0.06 * S], [0, 0.06 * S]], 10);
        const towSpool = makeMesh('wake_tow_spool', towSpoolGeo, matChrome);
        towSpool.position.set(0, 1.11 * S, -1.02 * S);
        chassisPivot.add(towSpool);
        towSpoolGeo.dispose();

        const beaconStem = makeStrutBetween('nav_beacon_stem', [0, 1.15 * S, -1.02 * S], [0, 1.28 * S, -1.04 * S], 0.011 * S, matTrim, { parent: chassisPivot });
        void beaconStem;
        const beaconLens = makeMesh('nav_beacon_lens', makeRoundedBox(0.044 * S, 0.056 * S, 0.044 * S, 0.014 * S, 1, 2.5), matBeacon, false);
        beaconLens.position.set(0, 1.30 * S, -1.04 * S);
        chassisPivot.add(beaconLens);

        const stepPivot = markNamedPart(mountPivotAtLocal('boarding_step_pivot', chassisPivot, [0, 0.34 * S, -L.halfL + 0.02 * S], {
            role: 'boarding_step', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 85] }, defaultOpenRatio: 0
        }));
        const stepHost = makeOffsetGroup(stepPivot, 'boarding_step_offset', { rot: [openAmount * (72 * Math.PI / 180), 0, 0] });
        const stepPts = [
            [-0.20 * S, 0.0, 0.0],
            [-0.20 * S, -0.18 * S, -0.04 * S],
            [0.20 * S, -0.18 * S, -0.04 * S],
            [0.20 * S, 0.0, 0.0]
        ];
        const stepGeo = makeTaperedTube(stepPts, 0.016 * S, 10, 8);
        stepHost.add(makeMesh('reboarding_step_bar', stepGeo, matRubber));
        stepGeo.dispose();
    }

    addSocket('driver_seat', chassisPivot, [0, L.seatTopY + 0.02 * S, -0.04 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0, L.seatTopY + 0.08 * S, -0.64 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('thruster_fx', jetNozzlePivot, [0, 0, -0.18 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_ski_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            hullLength: Number(L.hullLen.toFixed(4)),
            beamWidth: Number(L.hullW.toFixed(4)),
            impellerRadius: Number(L.rImpeller.toFixed(4))
        }
    });
}