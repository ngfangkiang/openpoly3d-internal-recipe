// Asset: urban_jet_ski | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Urban street-racer personal watercraft with V-chine hull, openable dry-storage bay,
// articulated handlebars, thrust-vectoring jet nozzle, spinning impeller & optional wake tower.

export const meta = {
    id: 'urban_jet_ski',
    name: 'Urban Jet Ski',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_hatch', 'watercraft_propulsion'],
    sceneTags: ['vehicle', 'watercraft', 'jet_ski', 'urban', 'racing', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'urban_volt', options: ['urban_volt', 'coastal_crimson', 'stealth_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 3.28, min: 2.96, max: 3.60, step: 0.16 },
        hasWakeTower: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Urban Volt', values: { colorway: 'urban_volt', accentColor: '', hullLength: 3.28, hasWakeTower: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Racer', values: { colorway: 'coastal_crimson', accentColor: '', hullLength: 2.96, hasWakeTower: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Touring Open', values: { colorway: 'urban_volt', accentColor: '#FF9E2C', hullLength: 3.60, hasWakeTower: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Stealth', values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', hullLength: 3.12, hasWakeTower: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sport Hatch Open', values: { colorway: 'coastal_crimson', accentColor: '#00E5FF', hullLength: 3.44, hasWakeTower: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_floating_dock', 'waterfront_launch_trailer', 'neon_racing_buoy', 'urban_watercraft_rider'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeLatheProfile, makeBeveledExtrude, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['urban_volt', 'coastal_crimson', 'stealth_carbon'], 'urban_volt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 2.96, 3.60, 3.28);
    const hasWakeTower = options.hasWakeTower !== undefined ? Boolean(options.hasWakeTower) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasWakeTower, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        urban_volt: { hull: '#EEF4F8', lower: '#252B36', accent: '#C8F024', seat: '#262A32', trim: '#1E222A', light: '#00E5FF' },
        coastal_crimson: { hull: '#D63848', lower: '#1F242D', accent: '#F4F7FA', seat: '#242830', trim: '#1B1F26', light: '#FF9E2C' },
        stealth_carbon: { hull: '#2B313C', lower: '#181C22', accent: '#00E5FF', seat: '#1E222A', trim: '#14171D', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.urban_volt;
    const accentHex = resolveHex(accentColor, pal.accent);
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        hullLen: hullLength * S,
        halfL: hullLength * 0.5 * S,
        beamW: 1.24 * S,
        halfW: 0.62 * S,
        keelY: 0.0 * S,
        chineY: 0.24 * S,
        deckY: 0.52 * S,
        browY: 0.88 * S,
        seatY: 0.74 * S,
        transomZ: -hullLength * 0.5 * S,
        bowZ: hullLength * 0.5 * S,
        hatchRearZ: 0.58 * S,
        hatchFrontZ: 1.18 * S,
        hatchW: 0.54 * S,
        consoleZ: 0.42 * S,
        steerY: 0.96 * S,
        steerZ: 0.24 * S,
        nozzleY: 0.19 * S,
        rBar: 0.022 * S,
        rNozzle: 0.088 * S,
        rImpeller: 0.068 * S,
        rSpeaker: 0.095 * S,
        rCleat: 0.024 * S,
        hasWakeTower
    });

    const sRear = [
        [0, -0.02 * S],
        [L.halfW * 0.84, 0.14 * S],
        [L.halfW * 0.94, 0.30 * S],
        [L.halfW * 0.86, 0.48 * S],
        [0, 0.50 * S],
        [-L.halfW * 0.86, 0.48 * S],
        [-L.halfW * 0.94, 0.30 * S],
        [-L.halfW * 0.84, 0.14 * S]
    ];
    const sMid = [
        [0, -0.04 * S],
        [L.halfW * 0.88, 0.16 * S],
        [L.halfW * 1.0, 0.36 * S],
        [L.halfW * 0.92, 0.54 * S],
        [0, 0.56 * S],
        [-L.halfW * 0.92, 0.54 * S],
        [-L.halfW * 1.0, 0.36 * S],
        [-L.halfW * 0.88, 0.16 * S]
    ];
    const sBow = [
        [0, 0.18 * S],
        [L.halfW * 0.28, 0.30 * S],
        [L.halfW * 0.36, 0.44 * S],
        [L.halfW * 0.24, 0.56 * S],
        [0, 0.60 * S],
        [-L.halfW * 0.24, 0.56 * S],
        [-L.halfW * 0.36, 0.44 * S],
        [-L.halfW * 0.28, 0.30 * S]
    ];
    const sTip = [
        [0, 0.34 * S],
        [0.045 * S, 0.40 * S],
        [0.055 * S, 0.48 * S],
        [0.032 * S, 0.55 * S],
        [0, 0.58 * S],
        [-0.032 * S, 0.55 * S],
        [-0.055 * S, 0.48 * S],
        [-0.045 * S, 0.40 * S]
    ];

    const matHullMain = makeMat('mat_js_hull_main', 'primary_surface', {
        color: pal.hull, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.20, metalness: 0.14, hdrClearcoat: 0.85
    });
    const matHullLower = makeMat('mat_js_hull_lower', 'secondary_trim', {
        color: pal.lower, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
    });
    const matAccent = makeMat('mat_js_accent', 'primary_surface', {
        color: accentHex, roughness: 0.24, metalness: 0.16, hdrClearcoat: 0.72
    });
    const matCarbon = makeMat('mat_js_carbon', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_js_rubber', 'secondary_trim', {
        color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_js_grip', 'secondary_trim', {
        color: '#22262E', roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matSeat = makeMat('mat_js_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.68, metalness: 0.03, microKind: 'leather'
    });
    const matChrome = makeMat('mat_js_chrome', 'metal_hardware', {
        color: '#D2DCE6', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDarkMetal = makeMat('mat_js_dark_metal', 'metal_hardware', {
        color: '#3B424D', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_js_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_js_glass', 'glass_clear', {
        color: '#6BB8DB', roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matMirror = makeMat('mat_js_mirror', 'glass_clear', {
        color: '#B8E3F7', roughness: 0.08, metalness: 0.42, hdrMetalness: 0.88
    });
    const matHeadlight = makeMat('mat_js_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSternLight = makeMat('mat_js_stern_light', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matLiveryDecal = makeCanvasDecal('mat_js_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1D222B';
        ctx.beginPath();
        ctx.moveTo(w * 0.06, h * 0.78);
        ctx.lineTo(w * 0.88, h * 0.20);
        ctx.lineTo(w * 0.96, h * 0.34);
        ctx.lineTo(w * 0.16, h * 0.90);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.56);
        ctx.lineTo(w * 0.72, h * 0.12);
        ctx.lineTo(w * 0.78, h * 0.22);
        ctx.lineTo(w * 0.14, h * 0.66);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('UJS-09', w * 0.92, h * 0.76, w * 0.44);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('URBAN HYDRO', w * 0.92, h * 0.92, w * 0.44);
    }, { width: 512, height: 192, roughness: 0.30, metalness: 0.08, alphaTest: 0.25 });

    const matHudDecal = makeCanvasDecal('mat_js_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0D141C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(w * 0.32, h * 0.56, h * 0.34, Math.PI * 0.75, Math.PI * 2.05);
        ctx.stroke();
        ctx.fillStyle = '#EEF6FF';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('54', w * 0.32, h * 0.64, w * 0.26);
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('KTS', w * 0.32, h * 0.80, w * 0.22);
        ctx.fillStyle = '#1E2C3A';
        ctx.fillRect(w * 0.58, h * 0.22, w * 0.34, h * 0.18);
        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.58, h * 0.22, w * 0.26, h * 0.18);
        ctx.fillStyle = '#9FB7CC';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('SPORT MODE', w * 0.58, h * 0.60, w * 0.36);
        ctx.fillText('TRIM: +2', w * 0.58, h * 0.78, w * 0.36);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.06,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.22,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85, nightUseAccent: false
    });

    const matBowBadge = makeCanvasDecal('mat_js_bow_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1D222B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 76px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('09', w * 0.5, h * 0.52, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.20, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.urban_volt;
        const ax = rHex(applied.accentColor, p.accent);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_js_hull_main) matByName.mat_js_hull_main.color.set(p.hull);
        if (matByName.mat_js_hull_lower) matByName.mat_js_hull_lower.color.set(p.lower);
        if (matByName.mat_js_accent) matByName.mat_js_accent.color.set(ax);
        if (matByName.mat_js_seat) matByName.mat_js_seat.color.set(p.seat);
        if (matByName.mat_js_carbon) matByName.mat_js_carbon.color.set(p.trim);
        if (matByName.mat_js_headlight) {
            matByName.mat_js_headlight.color.set(lx);
            setDayEmissive(matByName.mat_js_headlight, lx, 0.35);
            setNightEmissive(matByName.mat_js_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-18, 18] }
    }));

    const hullGeo = makeLoftSurface(
        [
            [0, 0, L.transomZ],
            [0, 0, -L.halfL * 0.45],
            [0, 0, L.halfL * 0.18],
            [0, 0, L.halfL * 0.72],
            [0, 0, L.bowZ]
        ],
        [
            { t: 0.0, profile: sRear },
            { t: 0.28, profile: sMid },
            { t: 0.60, profile: sMid },
            { t: 0.86, profile: sBow },
            { t: 1.0, profile: sTip }
        ],
        { tubularSeg: 18, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    const hullLowerMesh = markNamedPart(makeMesh('hull_lower_body', hullGeo, matHullLower));
    chassisPivot.add(hullLowerMesh);
    hullGeo.dispose();

    const upperDeckGeo = makeLoftSurface(
        [
            [0, 0.44 * S, L.transomZ + 0.04 * S],
            [0, 0.48 * S, -L.halfL * 0.30],
            [0, 0.56 * S, L.halfL * 0.24],
            [0, 0.56 * S, L.halfL * 0.76],
            [0, 0.48 * S, L.bowZ - 0.02 * S]
        ],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.18 * S, scaleY: L.halfW * 0.84 },
            { t: 0.30, profile: 'd_trim', scaleX: 0.26 * S, scaleY: L.halfW * 0.92 },
            { t: 0.62, profile: 'd_trim', scaleX: 0.30 * S, scaleY: L.halfW * 0.88 },
            { t: 0.86, profile: 'd_trim', scaleX: 0.22 * S, scaleY: L.halfW * 0.46 },
            { t: 1.0, profile: 'd_trim', scaleX: 0.09 * S, scaleY: 0.07 * S }
        ],
        { tubularSeg: 16, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true }
    );
    const upperDeckMesh = markNamedPart(makeMesh('hull_upper_deck', upperDeckGeo, matHullMain));
    chassisPivot.add(upperDeckMesh);
    upperDeckGeo.dispose();

    const bowBumper = makeMesh('bow_nose_bumper', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.18 * S, 0.04 * S, 2, 2.4)), matRubber);
    bowBumper.position.set(0, 0.48 * S, L.bowZ - 0.02 * S);
    chassisPivot.add(bowBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rubPts = [
            [sgn * L.halfW * 0.89, 0.46 * S, L.transomZ + 0.04 * S],
            [sgn * L.halfW * 0.98, 0.50 * S, -L.halfL * 0.35],
            [sgn * L.halfW * 0.98, 0.52 * S, L.halfL * 0.22],
            [sgn * L.halfW * 0.60, 0.52 * S, L.halfL * 0.72],
            [sgn * 0.10 * S, 0.48 * S, L.bowZ - 0.03 * S]
        ];
        const rubGeo = makeTaperedTube(rubPts, [0.042 * S, 0.046 * S, 0.046 * S, 0.040 * S, 0.034 * S], 18, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        chassisPivot.add(makeMesh(`rub_rail_${tag}`, rubGeo, matRubber));
        rubGeo.dispose();

        const sideFairing = makeMesh(`side_fairing_panel_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 1.48 * S, 0.028 * S, 2, 2.5)), matHullMain);
        sideFairing.position.set(sgn * (L.halfW * 0.84), 0.56 * S, 0.10 * S);
        sideFairing.rotation.z = sgn * 0.14;
        chassisPivot.add(sideFairing);

        const accentStripe = makeMesh(`side_accent_blade_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.10 * S, 1.18 * S, 0.016 * S, 2, 2.5)), matAccent);
        accentStripe.position.set(sgn * (L.halfW * 0.90), 0.59 * S, 0.14 * S);
        accentStripe.rotation.z = sgn * 0.14;
        chassisPivot.add(accentStripe);

        const footwellPad = makeMesh(`footwell_eva_pad_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.04 * S, 1.32 * S, 0.012 * S, 2, 2.6)), matRubber);
        footwellPad.position.set(sgn * (L.halfW * 0.62), 0.56 * S, -0.34 * S);
        chassisPivot.add(footwellPad);

        const sponson = makeMesh(`rear_sponson_${tag}`, makeBeveledExtrude([[0, 0], [0.64 * S, 0.02 * S], [0.58 * S, 0.12 * S], [0.06 * S, 0.14 * S]], 0.075 * S, 0.012 * S, { axis: 'x' }), matCarbon);
        sponson.position.set(sgn * (L.halfW * 0.87), 0.18 * S, L.transomZ + 0.14 * S);
        chassisPivot.add(sponson);

        const strake = makeMesh(`chine_strake_${tag}`, makeRoundedBox(0.06 * S, 0.04 * S, 1.54 * S, 0.012 * S, 2, 2.6), matDarkMetal);
        strake.position.set(sgn * (L.halfW * 0.58), 0.10 * S, -0.10 * S);
        chassisPivot.add(strake);

        const intakeScoop = makeMesh(`side_intake_scoop_${tag}`, makeRecessedPanel(0.075 * S, 0.12 * S, 0.36 * S, 0.016 * S, 0.036 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matCarbon);
        intakeScoop.position.set(sgn * (L.halfW * 0.89), 0.64 * S, 0.54 * S);
        chassisPivot.add(intakeScoop);

        mountSurfaceDecal(`livery_side_${tag}`, sideFairing, matLiveryDecal, [1.08 * S, 0.18 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot
        });
    }

    const storageBay = markNamedPart(makeMesh('front_storage_bay', makeRecessedPanel(L.hatchW, 0.18 * S, L.hatchFrontZ - L.hatchRearZ, 0.036 * S, 0.13 * S, 0.012 * S, { upAxis: '+y' }), matCarbon));
    storageBay.position.set(0, 0.66 * S, (L.hatchRearZ + L.hatchFrontZ) * 0.5);
    chassisPivot.add(storageBay);

    const dryBagInside = makeMesh('storage_dry_pack', makeRoundedBox(L.hatchW * 0.62, 0.085 * S, 0.32 * S, 0.024 * S, 2, 2.3), matAccent);
    dryBagInside.position.set(0, 0.62 * S, (L.hatchRearZ + L.hatchFrontZ) * 0.5);
    chassisPivot.add(dryBagInside);

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', chassisPivot, [0, 0.76 * S, L.hatchRearZ], {
        role: 'lid_hinge', axes: ['x'], limitsDeg: { x: [-62, 0] }, defaultOpenRatio: 0
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_open_offset', { rot: [-openAmount * 0.92, 0, 0] });
    const hatchLen = L.hatchFrontZ - L.hatchRearZ;
    const hatchLid = markNamedPart(makeMesh('front_hatch_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW * 1.02, 0.08 * S, hatchLen * 1.02, 0.026 * S, 2, 2.4, 0.82)), matHullMain));
    hatchLid.position.set(0, 0.03 * S, hatchLen * 0.5);
    const hatchSpine = makeMesh('front_hatch_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.045 * S, hatchLen * 0.84, 0.014 * S, 2, 2.4)), matAccent);
    hatchSpine.position.set(0, 0.072 * S, hatchLen * 0.48);
    const hatchLatch = makeMesh('front_hatch_latch', makeRoundedBox(0.09 * S, 0.028 * S, 0.055 * S, 0.008 * S, 2, 2.6), matChrome);
    hatchLatch.position.set(0, 0.068 * S, hatchLen * 0.94);
    hatchOffset.add(hatchLid, hatchSpine, hatchLatch);

    mountSurfaceDecal('bow_emblem_decal', hatchLid, matBowBadge, [0.16 * S, 0.16 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, offsetUV: [0, -0.06 * S], conformToSurface: 'auto', parent: hatchOffset
    });

    const consoleCowling = markNamedPart(makeMesh('console_cowling', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.34 * S, 0.56 * S, 0.065 * S, 2, 2.35, 0.78)), matHullMain));
    consoleCowling.position.set(0, 0.78 * S, L.consoleZ);
    consoleCowling.rotation.x = -0.22;
    chassisPivot.add(consoleCowling);

    const consoleBrow = makeMesh('console_visor_brow', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.10 * S, 0.28 * S, 0.028 * S, 2, 2.4)), matCarbon);
    consoleBrow.position.set(0, 0.96 * S, L.consoleZ + 0.08 * S);
    consoleBrow.rotation.x = -0.32;
    chassisPivot.add(consoleBrow);

    const dashPanel = makeMesh('console_hud_bezel', makeRecessedPanel(0.32 * S, 0.16 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.008 * S, { upAxis: '-z' }), matCarbon);
    dashPanel.position.set(0, 0.90 * S, L.consoleZ - 0.18 * S);
    dashPanel.rotation.x = 0.42;
    chassisPivot.add(dashPanel);

    mountSurfaceDecal('dash_hud_decal', dashPanel, matHudDecal, [0.27 * S, 0.125 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.024 * S, parent: chassisPivot
    });

    const windscreenGeo = makeBeveledExtrude(
        [[-0.24 * S, 0], [0.24 * S, 0], [0.18 * S, 0.28 * S], [0, 0.34 * S], [-0.18 * S, 0.28 * S]],
        0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.04 * S }
    );
    const windscreen = markNamedPart(makeMesh('sport_windscreen', windscreenGeo, matGlass, false));
    windscreen.position.set(0, 0.95 * S, L.consoleZ + 0.18 * S);
    windscreen.rotation.x = -0.56;
    chassisPivot.add(windscreen);
    windscreenGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mirrorHousing = makeMesh(`side_mirror_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.10 * S, 0.18 * S, 0.03 * S, 2, 2.3)), matHullMain);
        mirrorHousing.position.set(sgn * 0.34 * S, 0.84 * S, L.consoleZ + 0.04 * S);
        mirrorHousing.rotation.y = sgn * -0.22;
        const mirrorLens = makeMesh(`side_mirror_glass_${tag}`, makeRoundedBox(0.115 * S, 0.068 * S, 0.018 * S, 0.008 * S, 1, 2.6), matMirror, false);
        mirrorLens.position.set(sgn * 0.34 * S, 0.84 * S, L.consoleZ - 0.052 * S);
        mirrorLens.rotation.y = sgn * -0.22;
        chassisPivot.add(mirrorHousing, mirrorLens);
    }

    const steerPivot = markNamedPart(mountPivotAtLocal('steer_handlebar_pivot', chassisPivot, [0, L.steerY, L.steerZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const steerOffset = makeOffsetGroup(steerPivot, 'handlebar_rake_offset', { rot: [-0.26, 0, 0] });
    const stemBase = makeMesh('handlebar_stem', makeRoundedBox(0.12 * S, 0.16 * S, 0.11 * S, 0.024 * S, 2, 2.5), matDarkMetal);
    stemBase.position.set(0, 0.02 * S, 0);
    const stemPad = makeMesh('handlebar_center_pad', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.085 * S, 0.10 * S, 0.022 * S, 2, 2.4)), matCarbon);
    stemPad.position.set(0, 0.11 * S, -0.01 * S);
    const stemEmblem = makeMesh('handlebar_pad_accent', makeRoundedBox(0.11 * S, 0.028 * S, 0.016 * S, 0.006 * S, 1, 2.6), matAccent);
    stemEmblem.position.set(0, 0.11 * S, -0.058 * S);
    steerOffset.add(stemBase, stemPad, stemEmblem);

    const barPts = [
        [-0.38 * S, 0.07 * S, -0.10 * S],
        [-0.22 * S, 0.10 * S, -0.03 * S],
        [0, 0.10 * S, 0.0],
        [0.22 * S, 0.10 * S, -0.03 * S],
        [0.38 * S, 0.07 * S, -0.10 * S]
    ];
    const barGeo = makeTaperedTube(barPts, L.rBar, 14, 10, { capEnds: true });
    steerOffset.add(markNamedPart(makeMesh('handlebar_tube', barGeo, matChrome)));
    barGeo.dispose();

    const gripGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.030 * S, 0.02 * S], [0.030 * S, 0.14 * S], [0.026 * S, 0.16 * S], [0, 0.16 * S]], 10);
    gripGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handlebar_grip_${tag}`, gripGeo, matGrip);
        grip.position.set(sgn * 0.30 * S, 0.08 * S, -0.07 * S);
        grip.rotation.y = sgn * -0.34;
        const lever = makeMesh(`handlebar_lever_${tag}`, makeRoundedBox(0.085 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.6), matChrome);
        lever.position.set(sgn * 0.28 * S, 0.055 * S, -0.02 * S);
        lever.rotation.y = sgn * -0.24;
        const barCap = makeMesh(`handlebar_cap_${tag}`, makeRoundedBox(0.032 * S, 0.044 * S, 0.044 * S, 0.012 * S, 2, 2.4), matAccent);
        barCap.position.set(sgn * 0.40 * S, 0.068 * S, -0.108 * S);
        steerOffset.add(grip, lever, barCap);
    }
    gripGeo.dispose();

    const saddleTunnel = makeMesh('engine_saddle_tunnel', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.24 * S, 1.38 * S, 0.055 * S, 2, 2.35)), matHullMain);
    saddleTunnel.position.set(0, 0.62 * S, -0.44 * S);
    const riderSeat = markNamedPart(makeMesh('seat_rider_bolster', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.16 * S, 0.68 * S, 0.055 * S, 2, 2.25, 0.88)), matSeat));
    riderSeat.position.set(0, L.seatY, -0.22 * S);
    const lumbarStep = makeMesh('seat_lumbar_bolster', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.14 * S, 0.18 * S, 0.04 * S, 2, 2.25)), matAccent);
    lumbarStep.position.set(0, L.seatY + 0.05 * S, -0.54 * S);
    const passengerSeat = markNamedPart(makeMesh('seat_passenger_pad', bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.15 * S, 0.56 * S, 0.05 * S, 2, 2.25, 0.92)), matSeat));
    passengerSeat.position.set(0, L.seatY + 0.04 * S, -0.84 * S);
    chassisPivot.add(saddleTunnel, riderSeat, lumbarStep, passengerSeat);

    const grabRailPts = [
        [-0.20 * S, 0.72 * S, -1.04 * S],
        [-0.20 * S, 0.80 * S, -1.16 * S],
        [0, 0.82 * S, -1.20 * S],
        [0.20 * S, 0.80 * S, -1.16 * S],
        [0.20 * S, 0.72 * S, -1.04 * S]
    ];
    const grabGeo = makeTaperedTube(grabRailPts, 0.020 * S, 12, 8, { capEnds: true });
    chassisPivot.add(makeMesh('rear_grab_rail', grabGeo, matDarkMetal));
    grabGeo.dispose();

    const swimDeck = markNamedPart(makeMesh('rear_swim_platform', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.82, 0.065 * S, 0.44 * S, 0.02 * S, 2, 2.5)), matRubber));
    swimDeck.position.set(0, 0.49 * S, L.transomZ + 0.24 * S);
    const towEye = makeMesh('stern_tow_eye', makeRoundedBox(0.08 * S, 0.06 * S, 0.06 * S, 0.015 * S, 2, 2.5), matChrome);
    towEye.position.set(0, 0.58 * S, L.transomZ + 0.04 * S);
    const boardingStep = makeMesh('rear_boarding_step', makeRoundedBox(0.32 * S, 0.032 * S, 0.12 * S, 0.01 * S, 2, 2.6), matDarkMetal);
    boardingStep.position.set(0, 0.36 * S, L.transomZ - 0.05 * S);
    chassisPivot.add(swimDeck, towEye, boardingStep);

    const pumpHousing = markNamedPart(makeMesh('jet_pump_housing', makeRecessedPanel(0.28 * S, 0.24 * S, 0.18 * S, 0.028 * S, 0.12 * S, 0.01 * S, { upAxis: '-z' }), matDarkMetal));
    pumpHousing.position.set(0, L.nozzleY, L.transomZ + 0.06 * S);
    chassisPivot.add(pumpHousing);

    const impellerPivot = markNamedPart(mountPivotAtLocal('impeller_pivot', chassisPivot, [0, L.nozzleY, L.transomZ + 0.05 * S], {
        role: 'rotor_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 120, spinAxis: 'z' }
    }));
    const impHubGeo = makeLatheProfile([[0, -0.05 * S], [0.026 * S, -0.05 * S], [0.026 * S, 0.05 * S], [0, 0.05 * S]], 10);
    impHubGeo.rotateX(Math.PI * 0.5);
    impellerPivot.add(makeMesh('impeller_hub', impHubGeo, matChrome));
    impHubGeo.dispose();
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3;
        const blade = makeMesh(`impeller_blade_${i + 1}`, makeRoundedBox(0.024 * S, L.rImpeller, 0.042 * S, 0.005 * S, 1, 2.6), matChrome);
        blade.position.set(Math.sin(ang) * L.rImpeller * 0.48, Math.cos(ang) * L.rImpeller * 0.48, 0);
        blade.rotation.z = -ang;
        blade.rotation.y = 0.42;
        impellerPivot.add(blade);
    }

    const jetNozzlePivot = markNamedPart(mountPivotAtLocal('jet_nozzle_pivot', chassisPivot, [0, L.nozzleY, L.transomZ - 0.02 * S], {
        role: 'rudder_yaw', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const nozzleGeo = makeLatheProfile([
        [L.rNozzle * 0.82, 0],
        [L.rNozzle, 0.02 * S],
        [L.rNozzle * 0.86, 0.22 * S],
        [L.rNozzle * 0.68, 0.22 * S],
        [L.rNozzle * 0.72, 0.02 * S]
    ], 14);
    nozzleGeo.rotateX(-Math.PI * 0.5);
    const nozzleMesh = markNamedPart(makeMesh('jet_steering_nozzle', nozzleGeo, matDarkMetal));
    const reverseBucket = makeMesh('jet_reverse_bucket', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.095 * S, 0.16 * S, 0.02 * S, 2, 2.5)), matChrome);
    reverseBucket.position.set(0, 0.095 * S, -0.09 * S);
    reverseBucket.rotation.x = 0.18;
    jetNozzlePivot.add(nozzleMesh, reverseBucket);
    nozzleGeo.dispose();

    const camPodBase = makeMesh('telemetry_cam_mount_r', makeRoundedBox(0.075 * S, 0.065 * S, 0.095 * S, 0.014 * S, 2, 2.5), matDarkMetal);
    camPodBase.position.set(-0.26 * S, 0.96 * S, L.consoleZ + 0.12 * S);
    const camLensGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.036 * S], [0, 0.036 * S]], 10);
    camLensGeo.rotateX(Math.PI * 0.5);
    const camLens = makeMesh('telemetry_cam_lens_r', camLensGeo, matChrome);
    camLens.position.set(-0.26 * S, 0.96 * S, L.consoleZ + 0.17 * S);
    chassisPivot.add(camPodBase, camLens);
    camLensGeo.dispose();

    const cleatL = makeMesh('mooring_cleat_l', makeRoundedBox(0.05 * S, 0.045 * S, 0.14 * S, 0.012 * S, 2, 2.5), matBrass);
    cleatL.position.set(L.halfW * 0.78, 0.68 * S, -0.78 * S);
    const ropeCoilGeo = new THREE.TorusGeometry(0.065 * S, 0.016 * S, 8, 14);
    ropeCoilGeo.rotateY(Math.PI * 0.5);
    const ropeCoil = makeMesh('mooring_rope_coil_l', ropeCoilGeo, matAccent);
    ropeCoil.position.set(L.halfW * 0.84, 0.64 * S, -0.78 * S);
    chassisPivot.add(cleatL, ropeCoil);
    ropeCoilGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBlade = makeMesh(`headlight_blade_${tag}`, makeRoundedBox(0.055 * S, 0.042 * S, 0.34 * S, 0.012 * S, 1, 2.6), matHeadlight, false);
        hlBlade.position.set(sgn * 0.28 * S, 0.68 * S, L.bowZ - 0.42 * S);
        hlBlade.rotation.y = sgn * 0.36;
        hlBlade.rotation.x = 0.14;
        const sideLed = makeMesh(`hull_accent_led_${tag}`, makeRoundedBox(0.024 * S, 0.022 * S, 0.52 * S, 0.006 * S, 1, 2.6), matHeadlight, false);
        sideLed.position.set(sgn * (L.halfW * 0.94), 0.58 * S, 0.24 * S);
        chassisPivot.add(hlBlade, sideLed);
    }
    const sternBar = makeMesh('stern_nav_light', makeRoundedBox(0.36 * S, 0.036 * S, 0.032 * S, 0.008 * S, 1, 2.6), matSternLight, false);
    sternBar.position.set(0, 0.54 * S, L.transomZ + 0.02 * S);
    chassisPivot.add(sternBar);

    let wakeArchMesh = null;
    if (L.hasWakeTower) {
        const towerPts = [
            [-L.halfW * 0.80, 0.56 * S, -0.68 * S],
            [-L.halfW * 0.72, 1.08 * S, -0.92 * S],
            [-L.halfW * 0.46, 1.48 * S, -1.04 * S],
            [0, 1.54 * S, -1.06 * S],
            [L.halfW * 0.46, 1.48 * S, -1.04 * S],
            [L.halfW * 0.72, 1.08 * S, -0.92 * S],
            [L.halfW * 0.80, 0.56 * S, -0.68 * S]
        ];
        const towerGeo = makeTaperedTube(towerPts, 0.032 * S, 20, 10, { capEnds: true });
        wakeArchMesh = markNamedPart(makeMesh('wake_tower_arch', towerGeo, matDarkMetal));
        chassisPivot.add(wakeArchMesh);
        towerGeo.dispose();

        const towPylon = makeMesh('wake_tow_pylon', makeRoundedBox(0.10 * S, 0.09 * S, 0.09 * S, 0.02 * S, 2, 2.5), matChrome);
        towPylon.position.set(0, 1.59 * S, -1.06 * S);
        const navBeacon = makeMesh('wake_nav_beacon', makeRoundedBox(0.055 * S, 0.045 * S, 0.055 * S, 0.012 * S, 1, 2.6), matHeadlight, false);
        navBeacon.position.set(0, 1.65 * S, -1.06 * S);
        chassisPivot.add(towPylon, navBeacon);

        const spkGeo = makeLatheProfile([
            [0, 0], [L.rSpeaker * 0.52, 0], [L.rSpeaker * 0.92, 0.06 * S],
            [L.rSpeaker, 0.16 * S], [L.rSpeaker * 0.82, 0.18 * S], [0, 0.18 * S]
        ], 12);
        spkGeo.rotateX(-Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`wake_brace_${tag}`, [sgn * L.halfW * 0.78, 0.58 * S, -0.96 * S], [sgn * L.halfW * 0.70, 1.04 * S, -0.92 * S], 0.022 * S, matDarkMetal, { parent: chassisPivot });
            const spkPod = makeMesh(`wake_speaker_pod_${tag}`, spkGeo, matCarbon);
            spkPod.position.set(sgn * 0.30 * S, 1.44 * S, -1.04 * S);
            const spkRing = makeMesh(`wake_speaker_ring_${tag}`, makeRoundedBox(L.rSpeaker * 1.35, L.rSpeaker * 1.35, 0.022 * S, 0.03 * S, 2, 2.4), matAccent);
            spkRing.position.set(sgn * 0.30 * S, 1.44 * S, -1.21 * S);
            chassisPivot.add(spkPod, spkRing);
        }
        spkGeo.dispose();
    }

    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.09 * S, -0.22 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat', chassisPivot, [0, L.seatY + 0.13 * S, -0.84 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('thruster_fx', jetNozzlePivot, [0, 0, -0.23 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('top_stack', chassisPivot, [0, 0.525 * S, L.transomZ + 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_jetski_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (wakeArchMesh) {
        addAutoCollider(wakeArchMesh, { name: 'col_wake_tower', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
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
            wheelRadius: 0,
            wheelbase: Number((L.hullLen * 0.62).toFixed(4)),
            hullLength: Number(L.hullLen.toFixed(4)),
            beamWidth: Number(L.beamW.toFixed(4))
        }
    });
}