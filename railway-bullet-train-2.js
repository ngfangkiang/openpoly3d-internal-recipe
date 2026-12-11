// Asset: railway_bullet_train | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | High-Speed Bullet Train Lead Car
// Features: Lofted duckbill nose, twin yawing rail bogies, sliding plug doors, articulated pantograph

export const meta = {
    id: 'railway_bullet_train',
    name: 'High-Speed Bullet Train',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transit', 'retractable_pantograph'],
    sceneTags: ['vehicle', 'train', 'bullet_train', 'railway', 'transit', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shinkansen_pearl', options: ['shinkansen_pearl', 'sakura_express', 'night_maglev'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carLength: { type: 'number', group: 'proportion', default: 8.6, min: 7.4, max: 9.8, step: 0.4 },
        hasPantograph: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shinkansen Pearl', values: { colorway: 'shinkansen_pearl', accentColor: '', carLength: 8.6, hasPantograph: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Express', values: { colorway: 'sakura_express', accentColor: '', carLength: 7.4, hasPantograph: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Express Open', values: { colorway: 'shinkansen_pearl', accentColor: '', carLength: 9.8, hasPantograph: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Maglev', values: { colorway: 'night_maglev', accentColor: '#00E5FF', carLength: 9.0, hasPantograph: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sakura Boarding', values: { colorway: 'sakura_express', accentColor: '#FF3B6B', carLength: 8.2, hasPantograph: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['railway_passenger_coach', 'railway_straight_track', 'railway_station_platform', 'railway_overhead_catenary'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shinkansen_pearl', 'sakura_express', 'night_maglev'], 'shinkansen_pearl');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carLength = clamp(options.carLength, 7.4, 9.8, 8.6);
    const hasPantograph = options.hasPantograph !== undefined ? Boolean(options.hasPantograph) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carLength, hasPantograph, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        shinkansen_pearl: { body: '#EEF5FB', stripe: '#2F6FD6', roof: '#D6E0EA', trim: '#282F3A', light: '#00E5FF', code: 'E7-01' },
        sakura_express: { body: '#FFF6F4', stripe: '#C93B4B', roof: '#E5DCE0', trim: '#2C2832', light: '#FF9E2C', code: 'S5-08' },
        night_maglev: { body: '#2E3542', stripe: '#00B8D9', roof: '#222832', trim: '#191D24', light: '#00E5FF', code: 'M9-00' }
    };
    const pal = PALETTES[colorway] || PALETTES.shinkansen_pearl;
    const lightHex = resolveHex(accentColor, pal.light);
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const lenM = carLength * S;
    const halfL = lenM * 0.5;
    const L = strictLayout({
        S,
        length: lenM,
        halfL,
        width: 2.66 * S,
        halfW: 1.33 * S,
        skirtY: 0.44 * S,
        floorY: 0.78 * S,
        beltlineY: 1.56 * S,
        shoulderY: 2.38 * S,
        roofY: 2.86 * S,
        noseLen: 2.38 * S,
        noseBaseZ: halfL - 2.38 * S,
        rWheel: 0.34 * S,
        tireW: 0.14 * S,
        trackHalfW: 0.72 * S,
        bogieAxleHalfSpan: 0.68 * S,
        frontBogieZ: halfL - 2.68 * S,
        rearBogieZ: -halfL + 1.58 * S,
        doorZ: -halfL + 0.96 * S,
        doorW: 0.86 * S,
        doorH: 1.62 * S,
        doorSlideMax: 0.74 * S,
        hasPantograph
    });

    const makeTrainProfile = (hw, by, sy, ry, crownFrac) => {
        const cw = hw * crownFrac;
        const bw = hw * 0.82;
        const midY = by + (sy - by) * 0.48;
        const archY = sy + (ry - sy) * 0.68;
        return [
            [-bw, by],
            [bw, by],
            [hw * 0.98, by + (sy - by) * 0.16],
            [hw, midY],
            [hw * 0.95, sy],
            [cw, archY],
            [cw * 0.46, ry],
            [-cw * 0.46, ry],
            [-cw, archY],
            [-hw * 0.95, sy],
            [-hw, midY],
            [-hw * 0.98, by + (sy - by) * 0.16]
        ];
    };

    const sRear = makeTrainProfile(L.halfW, L.floorY, L.shoulderY, L.roofY, 0.76);
    const sMid = makeTrainProfile(L.halfW, L.floorY, L.shoulderY, L.roofY, 0.76);
    const sCab = makeTrainProfile(L.halfW * 0.95, L.floorY - 0.04 * S, L.shoulderY - 0.12 * S, L.roofY - 0.18 * S, 0.70);
    const sNoseMid = makeTrainProfile(L.halfW * 0.76, L.skirtY + 0.14 * S, L.beltlineY + 0.20 * S, L.beltlineY + 0.42 * S, 0.64);
    const sNoseFront = makeTrainProfile(L.halfW * 0.46, L.skirtY + 0.08 * S, L.skirtY + 0.56 * S, L.skirtY + 0.74 * S, 0.58);
    const sNoseTip = makeTrainProfile(L.halfW * 0.16, L.skirtY + 0.12 * S, L.skirtY + 0.28 * S, L.skirtY + 0.36 * S, 0.52);

    const matBody = makeMat('mat_train_body', 'primary_surface', {
        color: pal.body, roughness: 0.18, metalness: 0.14, hdrClearcoat: 0.84
    });
    const matRoof = makeMat('mat_train_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.34, metalness: 0.18, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_train_stripe', 'cloth_accent', {
        color: stripeHex, roughness: 0.22, metalness: 0.16, hdrClearcoat: 0.68
    });
    const matTrim = makeMat('mat_train_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'panel_lines'
    });
    const matBogie = makeMat('mat_train_bogie', 'metal_hardware', {
        color: '#3A414A', roughness: 0.52, metalness: 0.44, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matWheel = makeMat('mat_train_wheel', 'metal_hardware', {
        color: '#9AA6B4', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_train_chrome', 'metal_hardware', {
        color: '#D4DEE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_train_rubber', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matCeramic = makeMat('mat_train_ceramic', 'stone_mineral', {
        color: '#8C4E3C', roughness: 0.36, metalness: 0.06
    });
    const matSeat = makeMat('mat_train_seat', 'cloth_accent', {
        color: '#39557A', roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_train_glass', 'glass_clear', {
        color: '#7EC4E8', roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_train_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_train_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matLiveryDecal = makeCanvasDecal('mat_train_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = stripeHex;
        ctx.beginPath();
        ctx.moveTo(0, h * 0.22);
        ctx.lineTo(w * 0.94, h * 0.22);
        ctx.lineTo(w, h * 0.56);
        ctx.lineTo(0, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(0, h * 0.62, w * 0.92, h * 0.10);
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(w * 0.05, h * 0.14, w * 0.28, h * 0.52);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('EXPRESS 01', w * 0.075, h * 0.48, w * 0.23);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText(pal.code, w * 0.72, h * 0.46, w * 0.18);
    }, { width: 512, height: 128, roughness: 0.26, metalness: 0.12 });

    const matNoseEmblem = makeCanvasDecal('mat_train_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2530';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = stripeHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.56);
        ctx.lineTo(w * 0.50, h * 0.26);
        ctx.lineTo(w * 0.76, h * 0.56);
        ctx.lineTo(w * 0.62, h * 0.56);
        ctx.lineTo(w * 0.50, h * 0.41);
        ctx.lineTo(w * 0.38, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('HSR', w * 0.5, h * 0.78, w * 0.52);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.24 });

    const matAtcScreen = makeCanvasDecal('mat_train_atc', (ctx, w, h) => {
        ctx.fillStyle = '#0D1724';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 58px monospace';
        ctx.fillText('320', 34, 118, 170);
        ctx.font = 'bold 22px monospace';
        ctx.fillText('KM/H  ATC-OK', 34, 158, 220);
        ctx.fillStyle = '#38D996';
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(280 + i * 32, 160 - i * 18, 22, 34 + i * 18);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.05,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.45,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shinkansen_pearl;
        const lx = rHex(applied.accentColor, p.light);
        const sx = rHex(applied.accentColor, p.stripe);
        if (matByName.mat_train_body) matByName.mat_train_body.color.set(p.body);
        if (matByName.mat_train_roof) matByName.mat_train_roof.color.set(p.roof);
        if (matByName.mat_train_stripe) matByName.mat_train_stripe.color.set(sx);
        if (matByName.mat_train_trim) matByName.mat_train_trim.color.set(p.trim);
        if (matByName.mat_train_light) {
            matByName.mat_train_light.color.set(lx);
            setDayEmissive(matByName.mat_train_light, lx, 0.32);
            setNightEmissive(matByName.mat_train_light, lx, 1.55);
        }
    });

    // Single-root kinematic tree: anim_root -> chassis_pivot
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-5, 5] }
    }));

    // 1. Primary aerodynamic train fuselage & duckbill bullet nose (lofted surface)
    const hullPath = [
        [0, 0, -L.halfL + 0.06 * S],
        [0, 0, 0],
        [0, 0, L.noseBaseZ],
        [0, 0, L.noseBaseZ + L.noseLen * 0.34],
        [0, 0, L.noseBaseZ + L.noseLen * 0.72],
        [0, 0, L.halfL - 0.04 * S]
    ];
    const hullStations = [
        { t: 0.0, profile: sRear },
        { t: 0.45, profile: sMid },
        { t: 0.72, profile: sCab },
        { t: 0.84, profile: sNoseMid },
        { t: 0.94, profile: sNoseFront },
        { t: 1.0, profile: sNoseTip }
    ];
    const bodyGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: lodSeg(26, 16), radialSeg: 12,
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const bodyShell = markNamedPart(makeMesh('train_body_shell', bodyGeo, matBody));
    chassisPivot.add(bodyShell);
    bodyGeo.dispose();

    // Rounded aerodynamic nose cap & lower nose snowplow / obstacle deflector
    const noseCapGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0.04 * S],
        [0.34 * S, 0.14 * S],
        [0.26 * S, 0.24 * S],
        [0, 0.27 * S]
    ], lodSeg(14, 10), [1.0, 0.68, 1.0]);
    noseCapGeo.rotateX(Math.PI * 0.5);
    const noseCap = makeMesh('nose_cone_cap', noseCapGeo, matBody);
    noseCap.position.set(0, L.skirtY + 0.24 * S, L.halfL - 0.16 * S);
    chassisPivot.add(noseCap);
    noseCapGeo.dispose();

    const noseDeflector = makeMesh(
        'front_obstacle_deflector',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.74, 0.22 * S, 0.46 * S, 0.04 * S, 2, 2.4, 0.76)),
        matTrim
    );
    noseDeflector.position.set(0, L.skirtY + 0.08 * S, L.halfL - 0.48 * S);
    chassisPivot.add(noseDeflector);

    const noseBadgePlate = makeMesh(
        'nose_emblem_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.05 * S, 0.32 * S, 0.012 * S, 2, 2.4)),
        matTrim
    );
    noseBadgePlate.position.set(0, L.skirtY + 0.84 * S, L.noseBaseZ + L.noseLen * 0.56);
    noseBadgePlate.rotation.x = 0.42;
    chassisPivot.add(noseBadgePlate);
    mountSurfaceDecal('nose_emblem_decal', noseBadgePlate, matNoseEmblem, [0.28 * S, 0.28 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Swept aerodynamic express accent stripes along nose & flanks
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stripePts = [
            [sgn * (L.halfW + 0.008 * S), L.beltlineY - 0.10 * S, -L.halfL + 0.14 * S],
            [sgn * (L.halfW + 0.008 * S), L.beltlineY - 0.10 * S, L.noseBaseZ - 0.06 * S],
            [sgn * (L.halfW * 0.88 + 0.008 * S), L.beltlineY - 0.26 * S, L.noseBaseZ + L.noseLen * 0.34],
            [sgn * (L.halfW * 0.56 + 0.008 * S), L.skirtY + 0.44 * S, L.noseBaseZ + L.noseLen * 0.74],
            [sgn * (L.halfW * 0.24 + 0.008 * S), L.skirtY + 0.24 * S, L.halfL - 0.12 * S]
        ];
        const stripeGeo = makeTaperedTube(stripePts, [0.065 * S, 0.065 * S, 0.058 * S, 0.044 * S, 0.026 * S], {
            tubularSeg: lodSeg(20, 12), radialSeg: 6, profile: 'strap', aspect: 0.32, normalHint: [sgn, 0, 0]
        });
        chassisPivot.add(makeMesh(`express_stripe_${tag}`, stripeGeo, matStripe));
        stripeGeo.dispose();

        // Recessed wraparound LED headlight pod on nose cheek
        const hlBezel = makeMesh(
            `headlight_bezel_${tag}`,
            makeRecessedPanel(0.32 * S, 0.15 * S, 0.14 * S, 0.022 * S, 0.04 * S, 0.01 * S),
            matTrim
        );
        hlBezel.position.set(sgn * 0.64 * S, L.skirtY + 0.66 * S, L.noseBaseZ + L.noseLen * 0.58);
        hlBezel.rotation.set(-0.24, sgn * 0.34, 0);
        const hlLens = makeMesh(
            `headlight_lens_${tag}`,
            makeRoundedBox(0.24 * S, 0.08 * S, 0.04 * S, 0.012 * S, 1, 2.6),
            matLight,
            false
        );
        hlLens.position.set(sgn * 0.64 * S, L.skirtY + 0.66 * S, L.noseBaseZ + L.noseLen * 0.58 + 0.04 * S);
        hlLens.rotation.set(-0.24, sgn * 0.34, 0);
        chassisPivot.add(hlBezel, hlLens);
    }

    // 2. Cockpit canopy, wraparound windshield, wipers & visible interior
    const cabWindowZ = L.noseBaseZ + 0.18 * S;
    const cabGlass = markNamedPart(makeMesh(
        'cockpit_windshield_glass',
        makeRoundedBox(L.width * 0.72, 0.62 * S, 1.06 * S, 0.14 * S, 3, 2.3, 0.82),
        matGlass,
        false
    ));
    cabGlass.userData.aoOccluder = false;
    cabGlass.position.set(0, L.shoulderY - 0.14 * S, cabWindowZ);
    cabGlass.rotation.x = 0.54;
    chassisPivot.add(cabGlass);

    const cabFrame = makeMesh(
        'cockpit_window_surround',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.14 * S, 1.12 * S, 0.03 * S, 2, 2.5)),
        matTrim
    );
    cabFrame.position.set(0, L.shoulderY - 0.42 * S, cabWindowZ + 0.14 * S);
    cabFrame.rotation.x = 0.54;
    chassisPivot.add(cabFrame);

    // Center windshield divider & dual wiper arms
    makeStrutBetween(
        'cockpit_center_pillar',
        [0, L.shoulderY - 0.44 * S, cabWindowZ + 0.46 * S],
        [0, L.shoulderY + 0.14 * S, cabWindowZ - 0.28 * S],
        0.026 * S,
        matTrim,
        { parent: chassisPivot }
    );
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `cockpit_wiper_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.24 * S, L.shoulderY - 0.38 * S, cabWindowZ + 0.44 * S],
            [sgn * 0.52 * S, L.shoulderY - 0.08 * S, cabWindowZ + 0.12 * S],
            0.012 * S,
            matRubber,
            { parent: chassisPivot }
        );
    }

    // Cockpit interior console, ATC screen & driver bucket seat
    const cabConsole = makeMesh(
        'cockpit_dash_console',
        bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.44 * S, 0.52 * S, 0.04 * S, 2, 2.4)),
        matTrim
    );
    cabConsole.position.set(0, L.beltlineY + 0.12 * S, cabWindowZ + 0.18 * S);
    chassisPivot.add(cabConsole);
    mountSurfaceDecal('cockpit_atc_display', cabConsole, matAtcScreen, [0.46 * S, 0.22 * S], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.06 * S]
    });

    const driverSeatPos = [0, L.floorY + 0.42 * S, cabWindowZ - 0.48 * S];
    const driverSeatBase = makeMesh(
        'driver_seat_cushion',
        makeRoundedBox(0.52 * S, 0.18 * S, 0.48 * S, 0.04 * S, 2, 2.4),
        matSeat
    );
    driverSeatBase.position.set(driverSeatPos[0], driverSeatPos[1], driverSeatPos[2]);
    const driverSeatBack = makeMesh(
        'driver_seat_backrest',
        makeRoundedBox(0.50 * S, 0.68 * S, 0.14 * S, 0.04 * S, 2, 2.4),
        matSeat
    );
    driverSeatBack.position.set(driverSeatPos[0], driverSeatPos[1] + 0.36 * S, driverSeatPos[2] - 0.18 * S);
    driverSeatBack.rotation.x = -0.14;
    chassisPivot.add(driverSeatBase, driverSeatBack);

    // 3. Recessed passenger window bays, mullions & side livery decals
    const winStartZ = L.doorZ + L.doorW * 0.5 + 0.52 * S;
    const winEndZ = L.noseBaseZ - 0.36 * S;
    const winSpanZ = Math.max(2.2 * S, winEndZ - winStartZ);
    const winBayCount = 3;
    const bayStepZ = winSpanZ / winBayCount;
    const bayLenZ = bayStepZ - 0.18 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const upAxis = sgn > 0 ? '+x' : '-x';
        const bandX = sgn * (L.halfW - 0.04 * S);

        for (let i = 0; i < winBayCount; i++) {
            const bz = winStartZ + (i + 0.5) * bayStepZ;
            const winFrame = makeMesh(
                `cabin_window_frame_${tag}_${i + 1}`,
                makeRecessedPanel(0.12 * S, 0.66 * S, bayLenZ, 0.045 * S, 0.055 * S, 0.012 * S, { upAxis }),
                matTrim
            );
            winFrame.position.set(bandX, L.beltlineY + 0.38 * S, bz);
            const winPane = makeMesh(
                `cabin_window_glass_${tag}_${i + 1}`,
                makeRoundedBox(0.03 * S, 0.54 * S, bayLenZ - 0.10 * S, 0.01 * S, 1, 2.5),
                matGlass,
                false
            );
            winPane.userData.aoOccluder = false;
            winPane.position.set(sgn * (L.halfW - 0.015 * S), L.beltlineY + 0.38 * S, bz);
            chassisPivot.add(winFrame, winPane);
        }

        // Livery plate & 512px decal mounted cleanly below the window beltline
        const liveryPlate = makeMesh(
            `side_livery_panel_${tag}`,
            makeRoundedBox(0.04 * S, 0.34 * S, winSpanZ * 0.72, 0.01 * S, 1, 2.5),
            matBody
        );
        liveryPlate.position.set(sgn * (L.halfW - 0.008 * S), L.beltlineY - 0.22 * S, (winStartZ + winEndZ) * 0.5);
        chassisPivot.add(liveryPlate);
        mountSurfaceDecal(`side_livery_decal_${tag}`, liveryPlate, matLiveryDecal, [winSpanZ * 0.68, 0.30 * S], {
            face: upAxis, surfaceOffset: 0.0045
        });
    }

    // Interior passenger seat rows (visible through cabin glazing) + 8 transit sockets
    let seatIdx = 1;
    for (let r = 0; r < 4; r++) {
        const sz = winStartZ + (r + 0.35) * (winSpanZ / 4.2);
        for (const sgn of [-1, 1]) {
            const sx = sgn * 0.66 * S;
            const pSeat = makeMesh(
                `cabin_seat_row_${seatIdx}`,
                makeRoundedBox(0.56 * S, 0.64 * S, 0.42 * S, 0.05 * S, 1, 2.4),
                matSeat
            );
            pSeat.position.set(sx, L.floorY + 0.42 * S, sz);
            chassisPivot.add(pSeat);
            addSocket(`passenger_seat_${seatIdx}`, chassisPivot, [sx, L.floorY + 0.38 * S, sz + 0.04 * S], [0, 0, 0], {
                accepts: ['character_rider']
            });
            seatIdx++;
        }
    }

    // 4. Openable sliding plug doors with recessed vestibule alcoves (Zero BLIND_SEALED_DOOR)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const upAxis = side === 'l' ? '+x' : '-x';
        const vestibule = makeMesh(
            `door_vestibule_${side}`,
            makeRecessedPanel(0.22 * S, L.doorH + 0.12 * S, L.doorW + 0.14 * S, 0.06 * S, 0.16 * S, 0.014 * S, { upAxis }),
            matTrim
        );
        vestibule.position.set(sgn * (L.halfW - 0.08 * S), L.floorY + L.doorH * 0.5 + 0.04 * S, L.doorZ);
        chassisPivot.add(vestibule);

        const stepPlate = makeMesh(
            `door_step_sill_${side}`,
            makeRoundedBox(0.18 * S, 0.05 * S, L.doorW, 0.01 * S, 1, 2.5),
            matChrome
        );
        stepPlate.position.set(sgn * (L.halfW - 0.06 * S), L.floorY + 0.04 * S, L.doorZ);
        const stepGlow = makeMesh(
            `door_threshold_led_${side}`,
            makeRoundedBox(0.03 * S, 0.025 * S, L.doorW * 0.84, 0.006 * S, 1, 2.6),
            matLight,
            false
        );
        stepGlow.position.set(sgn * (L.halfW + 0.005 * S), L.floorY + 0.045 * S, L.doorZ);
        chassisPivot.add(stepPlate, stepGlow);

        const doorPivot = markNamedPart(mountPivotAtLocal(
            `door_${side}_pivot`,
            chassisPivot,
            [sgn * (L.halfW + 0.018 * S), L.floorY + L.doorH * 0.5 + 0.04 * S, L.doorZ],
            {
                role: 'door_slide',
                kind: 'prismatic_slide',
                axes: ['z'],
                limitsMeters: { z: [-L.doorSlideMax, 0] },
                defaultOpenRatio: openAmount
            }
        ));
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, {
            rot: [0, 0, 0],
            pos: [sgn * (openAmount > 0.02 ? 0.036 * S : 0), 0, -openAmount * L.doorSlideMax]
        });

        const doorLeaf = makeMesh(
            `door_leaf_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, L.doorH, L.doorW, 0.016 * S, 2, 2.5)),
            matBody
        );
        const doorStripe = makeMesh(
            `door_stripe_${side}`,
            makeRoundedBox(0.072 * S, 0.16 * S, L.doorW - 0.04 * S, 0.008 * S, 1, 2.5),
            matStripe
        );
        doorStripe.position.set(0, -0.18 * S, 0);
        const doorGlass = makeMesh(
            `door_glass_${side}`,
            makeRoundedBox(0.076 * S, 0.64 * S, L.doorW * 0.56, 0.012 * S, 1, 2.5),
            matGlass,
            false
        );
        doorGlass.userData.aoOccluder = false;
        doorGlass.position.set(0, 0.30 * S, 0);
        const doorGasket = makeMesh(
            `door_gasket_${side}`,
            makeRoundedBox(0.070 * S, L.doorH - 0.02 * S, 0.04 * S, 0.008 * S, 1, 2.5),
            matRubber
        );
        doorGasket.position.set(0, 0, L.doorW * 0.5);
        doorHost.add(doorLeaf, doorStripe, doorGlass, doorGasket);
    }

    // 5. Underbody aerodynamic skirts & equipment cabinets (clear of bogie wheel wells)
    const midCabinZ = (L.frontBogieZ + L.rearBogieZ) * 0.5;
    const midCabinLen = Math.max(1.2 * S, (L.frontBogieZ - L.rearBogieZ) - 2.38 * S);
    const underCore = makeMesh(
        'underbody_equipment_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.42 * S, midCabinLen, 0.04 * S, 2, 2.4)),
        matTrim
    );
    underCore.position.set(0, L.skirtY + 0.19 * S, midCabinZ);
    chassisPivot.add(underCore);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const upAxis = sgn > 0 ? '+x' : '-x';
        const inverterBay = makeMesh(
            `underbody_inverter_vent_${tag}`,
            makeRecessedPanel(0.14 * S, 0.32 * S, midCabinLen * 0.78, 0.03 * S, 0.04 * S, 0.008 * S, { upAxis }),
            matBogie
        );
        inverterBay.position.set(sgn * (L.width * 0.43), L.skirtY + 0.19 * S, midCabinZ);
        chassisPivot.add(inverterBay);
    }

    // 6. Roof aerodynamic fairing, HVAC unit, asymmetric HV busbar + optional articulated pantograph
    const roofDeck = makeMesh(
        'roof_aero_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.58, 0.14 * S, L.length * 0.56, 0.04 * S, 2, 2.4)),
        matRoof
    );
    roofDeck.position.set(0, L.roofY + 0.02 * S, -0.82 * S);
    chassisPivot.add(roofDeck);

    const hvacShroud = makeMesh(
        'roof_hvac_unit',
        bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.20 * S, 1.54 * S, 0.06 * S, 2, 2.3, 0.88)),
        matRoof
    );
    hvacShroud.position.set(0, L.roofY + 0.14 * S, 0.54 * S);
    const hvacVent = makeMesh(
        'roof_hvac_grille',
        makeRecessedPanel(0.84 * S, 0.08 * S, 0.96 * S, 0.04 * S, 0.035 * S, 0.008 * S, { upAxis: '+y' }),
        matTrim
    );
    hvacVent.position.set(0, L.roofY + 0.22 * S, 0.54 * S);
    chassisPivot.add(hvacShroud, hvacVent);

    // Hero macro asymmetry on top-down view: off-center HV cable conduit (+X) & ATC dorsal fin (-X)
    const hvConduitPts = [
        [0.44 * S, L.roofY + 0.11 * S, -L.halfL + 0.24 * S],
        [0.44 * S, L.roofY + 0.11 * S, -1.65 * S],
        [0.24 * S, L.roofY + 0.12 * S, -1.10 * S]
    ];
    const hvConduitGeo = makeTaperedTube(hvConduitPts, 0.032 * S, { tubularSeg: 10, radialSeg: 8 });
    chassisPivot.add(makeMesh('roof_hv_busbar', hvConduitGeo, matCeramic));
    hvConduitGeo.dispose();

    const atcFin = makeMesh(
        'roof_atc_antenna_fin',
        bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.22 * S, 0.42 * S, 0.016 * S, 2, 2.4, 0.62)),
        matTrim
    );
    atcFin.position.set(-0.36 * S, L.roofY + 0.16 * S, L.noseBaseZ - 0.62 * S);
    chassisPivot.add(atcFin);

    if (L.hasPantograph) {
        const pantoZ = -1.68 * S;
        const pantoBaseY = L.roofY + 0.10 * S;

        // Aerodynamic acoustic shields flanking pantograph
        for (const sgn of [-1, 1]) {
            const shield = makeMesh(
                `panto_aero_shield_${sgn > 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.28 * S, 1.48 * S, 0.03 * S, 2, 2.4, 0.72)),
                matBody
            );
            shield.position.set(sgn * 0.66 * S, pantoBaseY + 0.12 * S, pantoZ);
            chassisPivot.add(shield);
        }

        // Ribbed ceramic insulators (closed watertight lathe)
        const rIns = 0.068 * S;
        const insGeo = makeLatheProfile([
            [0, 0],
            [rIns, 0],
            [rIns, 0.04 * S],
            [rIns * 0.68, 0.055 * S],
            [rIns * 0.96, 0.08 * S],
            [rIns * 0.68, 0.105 * S],
            [rIns * 0.92, 0.13 * S],
            [rIns * 0.65, 0.16 * S],
            [0, 0.16 * S]
        ], 10);
        for (const [ix, iz, itag] of [[-0.28 * S, -0.26 * S, 'rl'], [0.28 * S, -0.26 * S, 'rr'], [0, 0.28 * S, 'f']]) {
            const ins = makeMesh(`panto_insulator_${itag}`, insGeo, matCeramic);
            ins.position.set(ix, pantoBaseY, pantoZ + iz);
            chassisPivot.add(ins);
        }
        insGeo.dispose();

        const pantoFrame = makeMesh(
            'panto_base_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.07 * S, 0.68 * S, 0.015 * S, 1, 2.5)),
            matBogie
        );
        pantoFrame.position.set(0, pantoBaseY + 0.17 * S, pantoZ);
        chassisPivot.add(pantoFrame);

        const raiseT = 0.35 + openAmount * 0.55;
        const lowerPitch = -0.34 - raiseT * 0.42;
        const upperPitch = 0.72 + raiseT * 0.78;
        const armLen = 0.88 * S;

        const pantoLowerPivot = markNamedPart(mountPivotAtLocal('pantograph_lower_pivot', chassisPivot, [0, pantoBaseY + 0.20 * S, pantoZ - 0.18 * S], {
            role: 'pantograph_lower', axes: ['x'], limitsDeg: { x: [-55, -10] }
        }));
        const pantoLowerHost = makeOffsetGroup(pantoLowerPivot, 'pantograph_lower_offset', { rot: [lowerPitch, 0, 0] });
        makeStrutBetween('panto_lower_arm', [0, 0, 0], [0, 0, armLen], 0.036 * S, matChrome, { parent: pantoLowerHost });

        const pantoUpperPivot = markNamedPart(mountPivotAtLocal('pantograph_upper_pivot', pantoLowerHost, [0, 0, armLen], {
            role: 'pantograph_upper', axes: ['x'], limitsDeg: { x: [20, 110] }
        }));
        const pantoUpperHost = makeOffsetGroup(pantoUpperPivot, 'pantograph_upper_offset', { rot: [upperPitch, 0, 0] });
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `panto_upper_arm_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.08 * S, 0, 0],
                [sgn * 0.22 * S, 0, -armLen * 0.94],
                0.022 * S,
                matChrome,
                { parent: pantoUpperHost }
            );
        }

        const pantoHeadPivot = markNamedPart(mountPivotAtLocal('pantograph_head_pivot', pantoUpperHost, [0, 0, -armLen * 0.94], {
            role: 'pantograph_collector', axes: ['x'], limitsDeg: { x: [-45, 45] }
        }));
        const pantoHeadHost = makeOffsetGroup(pantoHeadPivot, 'pantograph_head_offset', { rot: [-(lowerPitch + upperPitch), 0, 0] });
        const collectorBow = makeMesh(
            'panto_collector_bow',
            bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.055 * S, 0.16 * S, 0.015 * S, 2, 2.5)),
            matBogie
        );
        const carbonStrip = makeMesh(
            'panto_carbon_strip',
            makeRoundedBox(0.96 * S, 0.024 * S, 0.09 * S, 0.006 * S, 1, 2.5),
            matRubber
        );
        carbonStrip.position.set(0, 0.034 * S, 0);
        pantoHeadHost.add(collectorBow, carbonStrip);
    }

    // 7. Detailed rear car-end (back-3/4 view): gangway bellows, end door, yaw dampers, taillights & coupler
    const rearZ = -L.halfL + 0.04 * S;
    const gangway = makeMesh(
        'rear_gangway_bellows',
        bakeConvexEdgeHighlight(makeRoundedBox(1.22 * S, 1.88 * S, 0.24 * S, 0.04 * S, 2, 2.4)),
        matRubber
    );
    gangway.position.set(0, L.floorY + 0.96 * S, rearZ - 0.10 * S);
    const gangwayDoor = makeMesh(
        'rear_gangway_door',
        makeRecessedPanel(0.84 * S, 1.62 * S, 0.10 * S, 0.06 * S, 0.045 * S, 0.01 * S, { upAxis: '-z' }),
        matTrim
    );
    gangwayDoor.position.set(0, L.floorY + 0.92 * S, rearZ - 0.20 * S);
    const rearCoupler = makeMesh(
        'rear_scharfenberg_coupler',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.42 * S, 0.03 * S, 2, 2.4)),
        matBogie
    );
    rearCoupler.position.set(0, L.skirtY + 0.22 * S, rearZ - 0.20 * S);
    chassisPivot.add(gangway, gangwayDoor, rearCoupler);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(
            `taillight_bezel_${tag}`,
            makeRecessedPanel(0.28 * S, 0.14 * S, 0.08 * S, 0.02 * S, 0.03 * S, 0.008 * S, { upAxis: '-z' }),
            matTrim
        );
        tlBezel.position.set(sgn * 0.92 * S, L.beltlineY - 0.24 * S, rearZ - 0.02 * S);
        const tlLens = makeMesh(
            `taillight_lens_${tag}`,
            makeRoundedBox(0.22 * S, 0.08 * S, 0.03 * S, 0.01 * S, 1, 2.6),
            matTailLight,
            false
        );
        tlLens.position.set(sgn * 0.92 * S, L.beltlineY - 0.24 * S, rearZ - 0.055 * S);
        const damper = makeMesh(
            `rear_intercar_damper_${tag}`,
            makeRoundedBox(0.10 * S, 0.10 * S, 0.26 * S, 0.02 * S, 1, 2.5),
            matChrome
        );
        damper.position.set(sgn * 0.84 * S, L.floorY + 0.18 * S, rearZ - 0.12 * S);
        chassisPivot.add(tlBezel, tlLens, damper);
    }

    // 8. Twin articulated railway bogies with flanged steel lathe wheels (aoAxis: 'radial_y')
    const rW = L.rWheel;
    const tW = L.tireW;
    const wheelProfile = [
        [0, -tW * 0.5],
        [rW * 0.96, -tW * 0.5],
        [rW, -tW * 0.36],
        [rW, tW * 0.26],
        [rW * 1.11, tW * 0.34],
        [rW * 1.11, tW * 0.48],
        [rW * 0.82, tW * 0.5],
        [0, tW * 0.5]
    ];
    const wheelGeoL = makeLatheProfile(wheelProfile, lodSeg(18, 12));
    wheelGeoL.rotateZ(Math.PI * 0.5); // +Y (flange) -> -X (inboard for +X left wheel)
    const wheelGeoR = makeLatheProfile(wheelProfile, lodSeg(18, 12));
    wheelGeoR.rotateZ(-Math.PI * 0.5); // +Y (flange) -> +X (inboard for -X right wheel)

    const rSpring = 0.09 * S;
    const springGeo = makeLatheProfile([
        [0, 0],
        [rSpring, 0],
        [rSpring, 0.06 * S],
        [rSpring * 0.78, 0.11 * S],
        [rSpring, 0.16 * S],
        [rSpring * 0.78, 0.21 * S],
        [rSpring, 0.26 * S],
        [0, 0.26 * S]
    ], 10);

    for (const [bTag, bz] of [['f', L.frontBogieZ], ['r', L.rearBogieZ]]) {
        const bogiePivot = markNamedPart(mountPivotAtLocal(`bogie_${bTag}_pivot`, chassisPivot, [0, L.rWheel, bz], {
            role: 'bogie_yaw', axes: ['y'], limitsDeg: { y: [-12, 12] }
        }));

        // Bolster beam connecting bogie to chassis floor (zero floating gap)
        const bolster = makeMesh(
            `bogie_bolster_${bTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 2.18, 0.24 * S, 0.46 * S, 0.03 * S, 2, 2.4)),
            matBogie
        );
        bolster.position.set(0, 0.26 * S, 0);
        bogiePivot.add(bolster);

        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const sideBeam = makeMesh(
                `bogie_sideframe_${bTag}${sTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.26 * S, L.bogieAxleHalfSpan * 2.55, 0.03 * S, 2, 2.4)),
                matBogie
            );
            sideBeam.position.set(sgn * (L.trackHalfW + 0.16 * S), 0.08 * S, 0);
            const spring = makeMesh(`bogie_spring_${bTag}${sTag}`, springGeo, matTrim);
            spring.position.set(sgn * (L.trackHalfW + 0.16 * S), 0.14 * S, 0);
            bogiePivot.add(sideBeam, spring);
        }

        for (const [aIdx, az] of [[1, L.bogieAxleHalfSpan], [2, -L.bogieAxleHalfSpan]]) {
            makeStrutBetween(
                `bogie_axle_${bTag}${aIdx}`,
                [-L.trackHalfW - 0.14 * S, 0, az],
                [L.trackHalfW + 0.14 * S, 0, az],
                0.058 * S,
                matBogie,
                { parent: bogiePivot }
            );
            const motor = makeMesh(
                `traction_motor_${bTag}${aIdx}`,
                makeRoundedBox(0.68 * S, 0.24 * S, 0.26 * S, 0.03 * S, 1, 2.5),
                matTrim
            );
            motor.position.set(0, 0.04 * S, az);
            bogiePivot.add(motor);

            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const wPivot = mountPivotAtLocal(
                    `wheel_${bTag}${aIdx}${side}_pivot`,
                    bogiePivot,
                    [sgn * L.trackHalfW, 0, az],
                    { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
                );
                const wMesh = makeMesh(`rail_wheel_${bTag}${aIdx}${side}`, side === 'l' ? wheelGeoL : wheelGeoR, matWheel);
                const hub = makeMesh(`wheel_hub_${bTag}${aIdx}${side}`, makeRoundedBox(tW * 1.18, 0.16 * S, 0.16 * S, 0.02 * S, 1, 2.5), matBogie);
                wPivot.add(wMesh, hub);
            }
        }
    }
    wheelGeoL.dispose();
    wheelGeoR.dispose();
    springGeo.dispose();

    // 9. Sockets & analytical colliders
    addSocket('driver_seat', chassisPivot, driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('coupler_rear', chassisPivot, [0, L.skirtY + 0.22 * S, rearZ - 0.42 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(bodyShell, { name: 'col_train_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_train_nose',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, L.skirtY + 0.56 * S, L.noseBaseZ + L.noseLen * 0.52],
        rot: [0.24, 0, 0],
        halfExtents: [L.halfW * 0.72, 0.52 * S, L.noseLen * 0.48],
        layer: 'vehicle'
    });
    if (L.hasPantograph) {
        addCollider({
            name: 'col_train_pantograph',
            type: 'box',
            parentNode: chassisPivot,
            center: [0, L.roofY + 0.52 * S, -1.68 * S],
            halfExtents: [0.72 * S, 0.44 * S, 0.82 * S],
            layer: 'vehicle'
        });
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
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontBogieZ - L.rearBogieZ).toFixed(4))
        }
    });
}