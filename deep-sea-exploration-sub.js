// Asset: deep_sea_exploration_sub | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Deep-sea research submersible with acrylic viewport dome, visible cockpit interior,
// hinged conning hatch, vectored thrusters, aft shrouded propeller, and twin manipulator arms.

export const meta = {
    id: 'deep_sea_exploration_sub',
    name: 'Deep Sea Exploration Sub',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_hatch', 'articulated_arms', 'vectored_thrusters'],
    sceneTags: ['vehicle', 'submarine', 'submersible', 'deep_sea', 'exploration', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'expedition_yellow', options: ['expedition_yellow', 'abyssal_orange', 'stealth_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 3.8, min: 3.4, max: 4.25, step: 0.15 },
        hasSampleBasket: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Expedition Yellow', values: { colorway: 'expedition_yellow', accentColor: '', hullLength: 3.8, hasSampleBasket: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scout Sub', values: { colorway: 'abyssal_orange', accentColor: '', hullLength: 3.4, hasSampleBasket: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Research Open', values: { colorway: 'expedition_yellow', accentColor: '', hullLength: 4.25, hasSampleBasket: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Abyssal Night Dive', values: { colorway: 'stealth_navy', accentColor: '#00E5FF', hullLength: 3.95, hasSampleBasket: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rescue Sub Open', values: { colorway: 'abyssal_orange', accentColor: '#FF9E2C', hullLength: 3.65, hasSampleBasket: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['abyssal_hydrothermal_vent', 'deep_sea_diver_rig', 'oceanographic_research_vessel', 'underwater_sonar_buoy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLoftSurface, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['expedition_yellow', 'abyssal_orange', 'stealth_navy'], 'expedition_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.4, 4.25, 3.8);
    const hasSampleBasket = options.hasSampleBasket !== undefined ? Boolean(options.hasSampleBasket) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasSampleBasket, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        expedition_yellow: { hull: '#F2B705', hullSub: '#D99B04', trim: '#2B323C', steel: '#B8C4D0', brass: '#D4A24C', stripe: '#E85D2A', light: '#00E5FF', code: 'DSV-07' },
        abyssal_orange: { hull: '#E65A28', hullSub: '#C94418', trim: '#232D3B', steel: '#C2CDD8', brass: '#D4A24C', stripe: '#EEF5FB', light: '#FF9E2C', code: 'RES-04' },
        stealth_navy: { hull: '#2F3E4E', hullSub: '#222D3A', trim: '#1B2028', steel: '#9AA8B6', brass: '#C79642', stripe: '#00E5FF', light: '#00E5FF', code: 'ABY-09' }
    };
    const pal = PALETTES[colorway] || PALETTES.expedition_yellow;
    const lightHex = resolveHex(accentColor, pal.light);

    const hullLen = hullLength * S;
    const L = strictLayout({
        S,
        hullLen,
        hullHalfW: 0.78 * S,
        hullHalfH: 0.72 * S,
        skidH: 0.24 * S,
        skidHalfX: 0.62 * S,
        skidLen: hullLen * 0.68,
        hullCenterY: 1.02 * S,
        noseRingZ: hullLen * 0.30,
        tailTipZ: -hullLen * 0.44,
        rDome: 0.56 * S,
        domeCenterY: 0.98 * S,
        sailZ: hullLen * 0.04,
        sailBaseY: 1.62 * S,
        sailTopY: 2.26 * S,
        rHatch: 0.30 * S,
        sponsonX: 0.76 * S,
        sponsonY: 0.88 * S,
        sponsonLen: hullLen * 0.48,
        propZ: -hullLen * 0.46,
        rProp: 0.32 * S,
        rNozzle: 0.37 * S,
        rudderZ: -hullLen * 0.48,
        divePlaneZ: -hullLen * 0.34,
        thrusterX: 1.16 * S,
        thrusterY: 1.06 * S,
        thrusterZ: -hullLen * 0.06,
        rThruster: 0.19 * S,
        armBaseX: 0.48 * S,
        armBaseY: 0.58 * S,
        armBaseZ: hullLen * 0.30,
        upperArmLen: 0.52 * S,
        forearmLen: 0.48 * S,
        hasSampleBasket
    });

    const hullPts = [
        [0, L.hullCenterY, L.tailTipZ],
        [0, L.hullCenterY, -L.hullLen * 0.32],
        [0, L.hullCenterY, -L.hullLen * 0.16],
        [0, L.hullCenterY, 0],
        [0, L.hullCenterY, L.hullLen * 0.16],
        [0, L.hullCenterY, L.noseRingZ]
    ];
    const hullStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.16 * S, scaleY: 0.16 * S },
        { t: 0.16, profile: 'circle', scaleX: 0.46 * S, scaleY: 0.44 * S },
        { t: 0.38, profile: 'circle', scaleX: L.hullHalfW * 0.94, scaleY: L.hullHalfH * 0.95 },
        { t: 0.62, profile: 'circle', scaleX: L.hullHalfW, scaleY: L.hullHalfH },
        { t: 0.84, profile: 'circle', scaleX: L.hullHalfW * 0.92, scaleY: L.hullHalfH * 0.92 },
        { t: 1.0, profile: 'circle', scaleX: L.rDome * 1.06, scaleY: L.rDome * 1.06 }
    ];

    const matHull = makeMat('mat_sub_hull', 'primary_surface', { color: pal.hull, roughness: 0.28, metalness: 0.14, hdrClearcoat: 0.65, microKind: 'panel_lines' });
    const matHullSub = makeMat('mat_sub_hull_sub', 'primary_surface', { color: pal.hullSub, roughness: 0.36, metalness: 0.16, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_sub_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'carbon_weave' });
    const matRubber = makeMat('mat_sub_rubber', 'secondary_trim', { color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matSteel = makeMat('mat_sub_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_sub_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matSeat = makeMat('mat_sub_seat', 'cloth_accent', { color: '#39414C', roughness: 0.78, metalness: 0.04, microKind: 'leather' });
    const matGlass = makeMat('mat_sub_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_sub_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_sub_nav_red', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.25, nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_sub_nav_green', 'emissive_core', {
        color: '#2EE67A', roughness: 0.14, metalness: 0.05,
        emissive: '#2EE67A', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#2EE67A', dayEmissiveIntensity: 0.25, nightEmissive: '#2EE67A', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matSpecimen = makeMat('mat_sub_specimen', 'emissive_core', {
        color: '#46F0C8', roughness: 0.18, metalness: 0.10,
        emissive: '#46F0C8', emissiveIntensity: nightMode ? 1.25 : 0.30,
        dayEmissive: '#46F0C8', dayEmissiveIntensity: 0.30, nightEmissive: '#46F0C8', nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matHullDecal = makeCanvasDecal('mat_sub_livery_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(14, 18, 22, h - 36);
        ctx.fillRect(46, 18, 8, h - 36);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 22, w - 36, h - 44);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 68px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, 76, h * 0.42, w - 110);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('ABYSSAL RESEARCH · 6000M', 76, h * 0.72, w - 110);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.08 });

    const matSonarHud = makeCanvasDecal('mat_sub_sonar_hud', (ctx, w, h) => {
        ctx.fillStyle = '#091924';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 3;
        const cx = w * 0.30;
        const cy = h * 0.52;
        for (const r of [28, 56, 84]) {
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx - 90, cy); ctx.lineTo(cx + 90, cy);
        ctx.moveTo(cx, cy - 90); ctx.lineTo(cx, cy + 90);
        ctx.stroke();
        ctx.fillStyle = '#2EE67A';
        ctx.beginPath();
        ctx.arc(cx + 34, cy - 26, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 30px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('DEPTH 4280M', w * 0.56, h * 0.30, w * 0.40);
        ctx.fillText('O2    98%', w * 0.56, h * 0.54, w * 0.40);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('PRESS OK', w * 0.56, h * 0.78, w * 0.40);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.45, nightEmissive: lightHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.expedition_yellow;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_sub_hull) matByName.mat_sub_hull.color.set(p.hull);
        if (matByName.mat_sub_hull_sub) matByName.mat_sub_hull_sub.color.set(p.hullSub);
        if (matByName.mat_sub_trim) matByName.mat_sub_trim.color.set(p.trim);
        if (matByName.mat_sub_steel) matByName.mat_sub_steel.color.set(p.steel);
        if (matByName.mat_sub_brass) matByName.mat_sub_brass.color.set(p.brass);
        if (matByName.mat_sub_light) {
            matByName.mat_sub_light.color.set(lx);
            setDayEmissive(matByName.mat_sub_light, lx, 0.32);
            setNightEmissive(matByName.mat_sub_light, lx, 1.65);
        }
        if (matByName.mat_sub_sonar_hud) {
            setDayEmissive(matByName.mat_sub_sonar_hud, lx, 0.45);
            setNightEmissive(matByName.mat_sub_sonar_hud, lx, 1.15);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-12, 12] }
    }));

    const hullGeo = makeLoftSurface(hullPts, hullStations, {
        tubularSeg: 22, radialSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const mainHullMesh = markNamedPart(makeMesh('sub_pressure_hull', hullGeo, matHull));
    fuselagePivot.add(mainHullMesh);
    hullGeo.dispose();

    const spineFairing = makeMesh('dorsal_spine_fairing', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.24 * S, L.hullLen * 0.56, 0.08 * S, 2, 2.3)), matHullSub);
    spineFairing.position.set(0, L.hullCenterY + L.hullHalfH * 0.88, -L.hullLen * 0.06);
    fuselagePivot.add(spineFairing);

    const bellyKeel = makeMesh('belly_ballast_keel', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.22 * S, L.hullLen * 0.52, 0.05 * S, 2, 2.4)), matTrim);
    bellyKeel.position.set(0, L.hullCenterY - L.hullHalfH * 0.86, -L.hullLen * 0.02);
    fuselagePivot.add(bellyKeel);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sponson = makeMesh(`ballast_sponson_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.44 * S, L.sponsonLen, 0.07 * S, 2, 2.3)), matHull);
        sponson.position.set(sgn * L.sponsonX, L.sponsonY, -L.hullLen * 0.03);
        fuselagePivot.add(sponson);
        mountSurfaceDecal(`hull_livery_${tag}`, sponson, matHullDecal, [L.sponsonLen * 0.58, 0.26 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
        });

        const ventPanel = makeMesh(`ballast_vent_${tag}`, makeRecessedPanel(0.06 * S, 0.16 * S, 0.52 * S, 0.022 * S, 0.028 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        ventPanel.position.set(sgn * (L.sponsonX + 0.155 * S), L.sponsonY + 0.10 * S, -L.hullLen * 0.18);
        fuselagePivot.add(ventPanel);

        const trimBand = makeMesh(`sponson_bumper_${tag}`, makeRoundedBox(0.08 * S, 0.09 * S, L.sponsonLen * 0.92, 0.02 * S, 2, 2.4), matRubber);
        trimBand.position.set(sgn * (L.sponsonX + 0.15 * S), L.sponsonY - 0.13 * S, -L.hullLen * 0.03);
        fuselagePivot.add(trimBand);
    }

    const bezelGeo = makeLatheProfile([
        [L.rDome * 0.88, -0.06 * S], [L.rDome * 1.12, -0.06 * S], [L.rDome * 1.14, 0.02 * S],
        [L.rDome * 1.06, 0.09 * S], [L.rDome * 0.94, 0.09 * S], [L.rDome * 0.88, 0.02 * S], [L.rDome * 0.88, -0.06 * S]
    ], 24);
    bezelGeo.rotateX(Math.PI * 0.5);
    const viewportBezel = markNamedPart(makeMesh('viewport_titanium_bezel', bezelGeo, matSteel));
    viewportBezel.position.set(0, L.domeCenterY, L.noseRingZ);
    fuselagePivot.add(viewportBezel);
    bezelGeo.dispose();

    const boltGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.032 * S], [0.016 * S, 0.042 * S], [0, 0.042 * S]], 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const bolt = makeMesh(`bezel_bolt_${i}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * L.rDome * 1.03, L.domeCenterY + Math.sin(ang) * L.rDome * 1.03, L.noseRingZ + 0.075 * S);
        fuselagePivot.add(bolt);
    }
    boltGeo.dispose();

    const domePairs = [];
    for (let i = 0; i <= 14; i++) {
        const th = (i / 14) * Math.PI * 0.5;
        domePairs.push([Math.cos(th) * L.rDome, Math.sin(th) * L.rDome]);
    }
    const domeGeo = makeLatheProfile(domePairs, 24);
    domeGeo.rotateX(Math.PI * 0.5);
    const acrylicDome = markNamedPart(makeMesh('viewport_acrylic_dome', domeGeo, matGlass, false));
    acrylicDome.position.set(0, L.domeCenterY, L.noseRingZ + 0.02 * S);
    fuselagePivot.add(acrylicDome);
    domeGeo.dispose();

    const bulkheadGeo = makeLatheProfile([[0, 0], [L.rDome * 0.90, 0], [L.rDome * 0.90, 0.08 * S], [0, 0.08 * S]], 20);
    bulkheadGeo.rotateX(Math.PI * 0.5);
    const cockpitBulkhead = makeMesh('cockpit_inner_bulkhead', bulkheadGeo, matTrim);
    cockpitBulkhead.position.set(0, L.domeCenterY, L.noseRingZ - 0.04 * S);
    fuselagePivot.add(cockpitBulkhead);
    bulkheadGeo.dispose();

    const cockpitFloor = makeMesh('cockpit_floor_deck', makeRoundedBox(L.rDome * 1.32, 0.06 * S, 0.42 * S, 0.015 * S, 1, 2.4), matTrim);
    cockpitFloor.position.set(0, L.domeCenterY - L.rDome * 0.56, L.noseRingZ + 0.16 * S);
    fuselagePivot.add(cockpitFloor);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const seatBase = makeMesh(`pilot_seat_${tag}`, makeRoundedBox(0.24 * S, 0.10 * S, 0.24 * S, 0.025 * S, 2, 2.4), matSeat);
        seatBase.position.set(sgn * 0.18 * S, L.domeCenterY - 0.24 * S, L.noseRingZ + 0.14 * S);
        const seatBack = makeMesh(`pilot_seat_back_${tag}`, makeRoundedBox(0.23 * S, 0.34 * S, 0.07 * S, 0.024 * S, 2, 2.4), matSeat);
        seatBack.position.set(sgn * 0.18 * S, L.domeCenterY - 0.04 * S, L.noseRingZ + 0.04 * S);
        seatBack.rotation.x = -0.14;
        const headrest = makeMesh(`pilot_headrest_${tag}`, makeRoundedBox(0.16 * S, 0.11 * S, 0.065 * S, 0.022 * S, 2, 2.4), matHull);
        headrest.position.set(sgn * 0.18 * S, L.domeCenterY + 0.18 * S, L.noseRingZ + 0.02 * S);
        fuselagePivot.add(seatBase, seatBack, headrest);
    }

    const consoleBox = makeMesh('cockpit_control_console', makeRoundedBox(0.58 * S, 0.16 * S, 0.18 * S, 0.026 * S, 2, 2.4), matTrim);
    consoleBox.position.set(0, L.domeCenterY - 0.18 * S, L.noseRingZ + 0.34 * S);
    consoleBox.rotation.x = -0.35;
    fuselagePivot.add(consoleBox);
    mountSurfaceDecal('cockpit_sonar_screen', consoleBox, matSonarHud, [0.42 * S, 0.11 * S], {
        face: '+y', surfaceOffset: 0.004 * S, conformToSurface: 'auto'
    });

    const joystickGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.014 * S, 0.04 * S], [0.018 * S, 0.13 * S], [0.026 * S, 0.15 * S], [0, 0.15 * S]], 8);
    const joystick = makeMesh('cockpit_joystick', joystickGeo, matBrass);
    joystick.position.set(0, L.domeCenterY - 0.16 * S, L.noseRingZ + 0.25 * S);
    fuselagePivot.add(joystick);
    joystickGeo.dispose();

    const sailPts = [
        [0, L.sailBaseY, L.sailZ],
        [0, (L.sailBaseY + L.sailTopY) * 0.52, L.sailZ - 0.03 * S],
        [0, L.sailTopY, L.sailZ - 0.06 * S]
    ];
    const sailStations = [
        { t: 0.0, profile: 'airfoil', thickness: 0.72 * S, chord: 1.24 * S },
        { t: 0.55, profile: 'airfoil', thickness: 0.62 * S, chord: 1.08 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.52 * S, chord: 0.92 * S }
    ];
    const sailGeo = makeLoftSurface(sailPts, sailStations, {
        tubularSeg: 12, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const conningSail = markNamedPart(makeMesh('conning_tower_sail', sailGeo, matHull));
    fuselagePivot.add(conningSail);
    sailGeo.dispose();

    const coamingGeo = makeLatheProfile([
        [L.rHatch * 0.84, 0], [L.rHatch * 1.08, 0], [L.rHatch * 1.08, 0.11 * S],
        [L.rHatch * 0.94, 0.13 * S], [L.rHatch * 0.84, 0.11 * S], [L.rHatch * 0.84, 0]
    ], 18);
    const hatchCoaming = makeMesh('hatch_coaming_ring', coamingGeo, matSteel);
    hatchCoaming.position.set(0, L.sailTopY - 0.02 * S, L.sailZ - 0.04 * S);
    fuselagePivot.add(hatchCoaming);
    coamingGeo.dispose();

    const hatchWellGeo = makeLatheProfile([[0, 0], [L.rHatch * 0.84, 0], [L.rHatch * 0.84, 0.04 * S], [0, 0.04 * S]], 16);
    const hatchWell = makeMesh('hatch_inner_well', hatchWellGeo, matRubber);
    hatchWell.position.set(0, L.sailTopY + 0.02 * S, L.sailZ - 0.04 * S);
    fuselagePivot.add(hatchWell);
    hatchWellGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', fuselagePivot, [0, L.sailTopY + 0.11 * S, L.sailZ - 0.04 * S - L.rHatch * 0.96], {
        role: 'hatch_hinge', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 1.25, 0, 0] });
    const hatchLidGeo = makeLatheProfile([
        [0, 0], [L.rHatch * 0.98, 0], [L.rHatch * 0.98, 0.055 * S], [L.rHatch * 0.72, 0.105 * S], [0, 0.115 * S]
    ], 18);
    const hatchLid = makeMesh('conning_hatch_lid', hatchLidGeo, matHullSub);
    hatchLid.position.set(0, 0, L.rHatch * 0.96);
    hatchOffset.add(hatchLid);
    hatchLidGeo.dispose();

    const wheelRimGeo = new THREE.TorusGeometry(0.11 * S, 0.018 * S, 8, 16);
    wheelRimGeo.rotateX(Math.PI * 0.5);
    const hatchWheel = makeMesh('hatch_lock_wheel', wheelRimGeo, matBrass);
    hatchWheel.position.set(0, 0.145 * S, L.rHatch * 0.96);
    hatchOffset.add(hatchWheel);
    wheelRimGeo.dispose();
    makeStrutBetween('hatch_wheel_stem', [0, 0.09 * S, L.rHatch * 0.96], [0, 0.15 * S, L.rHatch * 0.96], 0.02 * S, matSteel, { parent: hatchOffset });
    makeStrutBetween('hatch_wheel_spoke_x', [-0.105 * S, 0.145 * S, L.rHatch * 0.96], [0.105 * S, 0.145 * S, L.rHatch * 0.96], 0.012 * S, matBrass, { parent: hatchOffset });
    makeStrutBetween('hatch_wheel_spoke_z', [0, 0.145 * S, L.rHatch * 0.96 - 0.105 * S], [0, 0.145 * S, L.rHatch * 0.96 + 0.105 * S], 0.012 * S, matBrass, { parent: hatchOffset });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const navHousing = makeMesh(`sail_nav_pod_${tag}`, makeRoundedBox(0.10 * S, 0.09 * S, 0.18 * S, 0.02 * S, 2, 2.4), matTrim);
        navHousing.position.set(sgn * 0.30 * S, L.sailBaseY + 0.38 * S, L.sailZ + 0.12 * S);
        const navLens = makeMesh(`sail_nav_lens_${tag}`, makeRoundedBox(0.055 * S, 0.052 * S, 0.06 * S, 0.014 * S, 1, 2.5), sgn > 0 ? matNavRed : matNavGreen, false);
        navLens.position.set(sgn * 0.32 * S, L.sailBaseY + 0.38 * S, L.sailZ + 0.19 * S);
        fuselagePivot.add(navHousing, navLens);

        const railGeo = makeTaperedTube([
            [sgn * 0.28 * S, L.sailBaseY + 0.14 * S, L.sailZ + 0.24 * S],
            [sgn * 0.34 * S, L.sailBaseY + 0.16 * S, L.sailZ + 0.24 * S],
            [sgn * 0.34 * S, L.sailBaseY + 0.44 * S, L.sailZ - 0.16 * S],
            [sgn * 0.25 * S, L.sailBaseY + 0.44 * S, L.sailZ - 0.16 * S]
        ], 0.016 * S, 12, 8);
        fuselagePivot.add(makeMesh(`sail_grab_rail_${tag}`, railGeo, matSteel));
        railGeo.dispose();
    }

    // Asymmetric focal accents: Starboard sonar/camera mast (-X) & Port pressurized O2 tank rack (+X)
    const mastBase = makeMesh('sonar_mast_base', makeRoundedBox(0.14 * S, 0.16 * S, 0.16 * S, 0.026 * S, 2, 2.4), matTrim);
    mastBase.position.set(-0.24 * S, L.sailTopY + 0.02 * S, L.sailZ - 0.28 * S);
    fuselagePivot.add(mastBase);
    makeStrutBetween('sonar_mast_pole', [-0.24 * S, L.sailTopY + 0.04 * S, L.sailZ - 0.28 * S], [-0.24 * S, L.sailTopY + 0.48 * S, L.sailZ - 0.28 * S], [0.032 * S, 0.024 * S], matSteel, { parent: fuselagePivot });
    const sonarHead = makeMesh('sonar_mast_head', makeRoundedBox(0.14 * S, 0.12 * S, 0.20 * S, 0.028 * S, 2, 2.4), matTrim);
    sonarHead.position.set(-0.24 * S, L.sailTopY + 0.50 * S, L.sailZ - 0.25 * S);
    const strobeLens = makeMesh('dorsal_strobe_lens', makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.05 * S], [0.018 * S, 0.07 * S], [0, 0.07 * S]], 10), matLight, false);
    strobeLens.position.set(-0.24 * S, L.sailTopY + 0.55 * S, L.sailZ - 0.28 * S);
    fuselagePivot.add(sonarHead, strobeLens);

    const rTank = 0.095 * S;
    const tankGeo = makeLatheProfile([
        [0, 0], [rTank * 0.65, 0.02 * S], [rTank, 0.08 * S], [rTank, 0.56 * S],
        [rTank * 0.62, 0.64 * S], [0.028 * S, 0.67 * S], [0.028 * S, 0.72 * S], [0, 0.72 * S]
    ], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    for (const [idx, yOff] of [0, 0.21 * S].entries()) {
        const tank = makeMesh(`port_o2_tank_${idx}`, tankGeo, matBrass);
        tank.position.set(L.sponsonX + 0.04 * S, L.sponsonY + 0.28 * S + yOff, -L.hullLen * 0.16);
        fuselagePivot.add(tank);
    }
    tankGeo.dispose();
    const tankBracket = makeMesh('port_o2_bracket', makeRoundedBox(0.18 * S, 0.44 * S, 0.12 * S, 0.02 * S, 2, 2.4), matTrim);
    tankBracket.position.set(L.sponsonX - 0.02 * S, L.sponsonY + 0.38 * S, -L.hullLen * 0.02);
    fuselagePivot.add(tankBracket);

    // Twin Landing Skids & Struts (Grounded firmly on y = 0)
    const skidCrossGeo = makeRoundedBox(0.18 * S, 0.11 * S, L.skidLen, 0.03 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skid = markNamedPart(makeMesh(`landing_skid_${tag}`, skidCrossGeo, matTrim));
        skid.position.set(sgn * L.skidHalfX, 0.068 * S, L.hullLen * 0.02);
        fuselagePivot.add(skid);

        const skidTip = makeMesh(`skid_bow_curl_${tag}`, makeRoundedBox(0.17 * S, 0.095 * S, 0.26 * S, 0.026 * S, 2, 2.4), matTrim);
        skidTip.position.set(sgn * L.skidHalfX, 0.11 * S, L.hullLen * 0.02 + L.skidLen * 0.5 + 0.06 * S);
        skidTip.rotation.x = -0.38;
        fuselagePivot.add(skidTip);

        for (const [pIdx, zOff] of [-L.skidLen * 0.34, L.skidLen * 0.34].entries()) {
            const pad = makeMesh(`skid_pad_${tag}_${pIdx}`, makeRoundedBox(0.19 * S, 0.036 * S, 0.32 * S, 0.01 * S, 1, 2.5), matRubber);
            pad.position.set(sgn * L.skidHalfX, 0.018 * S, L.hullLen * 0.02 + zOff);
            fuselagePivot.add(pad);
            makeStrutBetween(
                `skid_strut_${tag}_${pIdx}`,
                [sgn * L.skidHalfX, 0.09 * S, L.hullLen * 0.02 + zOff],
                [sgn * 0.42 * S, L.hullCenterY - L.hullHalfH * 0.65, L.hullLen * 0.02 + zOff * 0.86],
                0.042 * S, matSteel, { embed: 0.03 * S, parent: fuselagePivot }
            );
        }
    }
    skidCrossGeo.dispose();
    makeStrutBetween('skid_crossbar_aft', [-L.skidHalfX, 0.08 * S, -L.skidLen * 0.26], [L.skidHalfX, 0.08 * S, -L.skidLen * 0.26], 0.032 * S, matSteel, { embed: 0.02 * S, parent: fuselagePivot });

    // Optional Front Specimen Collection Basket (Structure Knob)
    if (L.hasSampleBasket) {
        const basketZ = L.noseRingZ + 0.36 * S;
        const basketBase = markNamedPart(makeMesh('sample_basket_tray', makeRecessedPanel(0.92 * S, 0.18 * S, 0.42 * S, 0.045 * S, 0.11 * S, 0.014 * S, { upAxis: '+y' }), matSteel));
        basketBase.position.set(0, 0.17 * S, basketZ);
        fuselagePivot.add(basketBase);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`basket_mount_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.skidHalfX, 0.10 * S, L.hullLen * 0.02 + L.skidLen * 0.44], [sgn * 0.40 * S, 0.16 * S, basketZ], 0.028 * S, matTrim, { embed: 0.025 * S, parent: fuselagePivot });
        }
        const coreCanister = makeMesh('sample_core_canister', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.20 * S], [0.048 * S, 0.23 * S], [0, 0.23 * S]], 10), matBrass);
        coreCanister.position.set(-0.22 * S, 0.12 * S, basketZ);
        const crystalGeo = makeLatheProfile([[0, 0], [0.065 * S, 0.04 * S], [0.055 * S, 0.14 * S], [0, 0.22 * S]], 6);
        const sampleCrystal = makeMesh('sample_abyssal_crystal', crystalGeo, matSpecimen, false);
        sampleCrystal.position.set(0.14 * S, 0.12 * S, basketZ + 0.02 * S);
        sampleCrystal.rotation.z = -0.22;
        fuselagePivot.add(coreCanister, sampleCrystal);
        crystalGeo.dispose();
    }

    // Bow LED Floodlight Bar
    const lightBar = makeMesh('bow_floodlight_bar', makeRoundedBox(0.86 * S, 0.065 * S, 0.08 * S, 0.02 * S, 2, 2.4), matSteel);
    lightBar.position.set(0, L.domeCenterY + L.rDome * 1.12, L.noseRingZ + 0.12 * S);
    fuselagePivot.add(lightBar);
    makeStrutBetween('lightbar_mount_l', [0.34 * S, L.domeCenterY + L.rDome * 0.90, L.noseRingZ + 0.04 * S], [0.34 * S, L.domeCenterY + L.rDome * 1.12, L.noseRingZ + 0.12 * S], 0.024 * S, matTrim, { embed: 0.02 * S, parent: fuselagePivot });
    makeStrutBetween('lightbar_mount_r', [-0.34 * S, L.domeCenterY + L.rDome * 0.90, L.noseRingZ + 0.04 * S], [-0.34 * S, L.domeCenterY + L.rDome * 1.12, L.noseRingZ + 0.12 * S], 0.024 * S, matTrim, { embed: 0.02 * S, parent: fuselagePivot });

    const lampGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.086 * S, 0.09 * S], [0.072 * S, 0.12 * S], [0, 0.12 * S]], 12);
    lampGeo.rotateX(Math.PI * 0.5);
    const lensGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.056 * S, 0.022 * S], [0, 0.026 * S]], 12);
    lensGeo.rotateX(Math.PI * 0.5);
    for (const [idx, xPos] of [-0.30 * S, 0, 0.30 * S].entries()) {
        const pod = makeMesh(`bow_lamp_pod_${idx}`, lampGeo, matTrim);
        pod.position.set(xPos, L.domeCenterY + L.rDome * 1.16, L.noseRingZ + 0.14 * S);
        const lens = makeMesh(`bow_lamp_lens_${idx}`, lensGeo, matLight, false);
        lens.position.set(xPos, L.domeCenterY + L.rDome * 1.16, L.noseRingZ + 0.255 * S);
        fuselagePivot.add(pod, lens);
    }
    lampGeo.dispose();
    lensGeo.dispose();

    // Aft Kort Nozzle, Main Shrouded Propeller, Rudder & Dive Planes
    const nozzleGeo = makeLatheProfile([
        [L.rNozzle * 0.94, -0.14 * S], [L.rNozzle * 1.12, -0.11 * S], [L.rNozzle * 1.14, 0.10 * S],
        [L.rNozzle * 1.00, 0.15 * S], [L.rNozzle * 0.92, 0.08 * S], [L.rNozzle * 0.94, -0.14 * S]
    ], 22);
    nozzleGeo.rotateX(Math.PI * 0.5);
    const kortNozzle = markNamedPart(makeMesh('aft_kort_nozzle', nozzleGeo, matHullSub));
    kortNozzle.position.set(0, L.hullCenterY, L.propZ);
    fuselagePivot.add(kortNozzle);
    nozzleGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        makeStrutBetween(
            `nozzle_stator_${i}`,
            [Math.cos(ang) * 0.08 * S, L.hullCenterY + Math.sin(ang) * 0.08 * S, L.propZ + 0.08 * S],
            [Math.cos(ang) * L.rNozzle * 0.96, L.hullCenterY + Math.sin(ang) * L.rNozzle * 0.96, L.propZ + 0.06 * S],
            0.022 * S, matSteel, { embed: 0.02 * S, parent: fuselagePivot }
        );
    }

    const rotorMainPivot = markNamedPart(mountPivotAtLocal('rotor_main_pivot', fuselagePivot, [0, L.hullCenterY, L.propZ], {
        role: 'rotor_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'z' }
    }));
    const propHubGeo = makeLatheProfile([[0, -0.14 * S], [0.055 * S, -0.09 * S], [0.088 * S, 0.02 * S], [0.082 * S, 0.12 * S], [0, 0.12 * S]], 14);
    propHubGeo.rotateX(Math.PI * 0.5);
    rotorMainPivot.add(makeMesh('main_prop_hub', propHubGeo, matBrass));
    propHubGeo.dispose();

    const mainBladeGeo = makeRoundedBox(0.085 * S, L.rProp * 0.88, 0.022 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`main_prop_blade_${i}`, mainBladeGeo, matBrass);
        blade.position.set(0, L.rProp * 0.46, 0);
        blade.rotation.y = 0.42;
        bladeHolder.add(blade);
        rotorMainPivot.add(bladeHolder);
    }
    mainBladeGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.hullCenterY, L.rudderZ], {
        role: 'rudder_yaw', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderGeo = makeLoftSurface(
        [[0, -0.34 * S, -0.08 * S], [0, 0.34 * S, -0.08 * S]],
        [{ t: 0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.26 * S }, { t: 1, profile: 'airfoil', thickness: 0.055 * S, chord: 0.26 * S }],
        { tubularSeg: 6, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    rudderPivot.add(makeMesh('aft_rudder_blade', rudderGeo, matHull));
    rudderGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const dpPivot = markNamedPart(mountPivotAtLocal(`dive_plane_${side}_pivot`, fuselagePivot, [sgn * 0.38 * S, L.hullCenterY, L.divePlaneZ], {
            role: 'dive_plane', axes: ['x'], limitsDeg: { x: [-30, 30] }
        }));
        const dpGeo = makeLoftSurface(
            [[0, 0, 0], [sgn * 0.44 * S, 0, -0.08 * S]],
            [{ t: 0, profile: 'airfoil', thickness: 0.065 * S, chord: 0.36 * S }, { t: 1, profile: 'airfoil', thickness: 0.042 * S, chord: 0.22 * S }],
            { tubularSeg: 6, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        dpPivot.add(makeMesh(`dive_plane_${side}`, dpGeo, matHullSub));
        dpGeo.dispose();
    }

    // Twin Lateral Vectored Thruster Pods (Pitch Pivot -> Spinning Impeller)
    const thrustShroudGeo = makeLatheProfile([
        [L.rThruster * 0.92, -0.14 * S], [L.rThruster * 1.15, -0.10 * S], [L.rThruster * 1.15, 0.10 * S],
        [L.rThruster * 0.98, 0.14 * S], [L.rThruster * 0.90, 0.06 * S], [L.rThruster * 0.92, -0.14 * S]
    ], 18);
    thrustShroudGeo.rotateX(Math.PI * 0.5);
    const smallBladeGeo = makeRoundedBox(0.052 * S, L.rThruster * 0.82, 0.016 * S, 0.006 * S, 1, 2.4);

    const thrusterOffsets = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`thruster_pylon_${side}`, [sgn * L.hullHalfW * 0.82, L.thrusterY, L.thrusterZ], [sgn * L.thrusterX, L.thrusterY, L.thrusterZ], 0.068 * S, matSteel, { embed: 0.04 * S, parent: fuselagePivot });
        const tPivot = markNamedPart(mountPivotAtLocal(`thruster_${side}_pivot`, fuselagePivot, [sgn * L.thrusterX, L.thrusterY, L.thrusterZ], {
            role: 'thruster_vector', axes: ['x'], limitsDeg: { x: [-45, 45] }
        }));
        const tOffset = makeOffsetGroup(tPivot, `thruster_${side}_offset`, { rot: [openAmount * 0.26, 0, 0] });
        thrusterOffsets[side] = tOffset;
        tOffset.add(makeMesh(`thruster_shroud_${side}`, thrustShroudGeo, matTrim));
        const motorPod = makeMesh(`thruster_motor_${side}`, makeRoundedBox(0.11 * S, 0.11 * S, 0.24 * S, 0.045 * S, 2, 2.4), matHull);
        tOffset.add(motorPod);

        const rPivot = markNamedPart(mountPivotAtLocal(`rotor_${side}_pivot`, tOffset, [0, 0, -0.02 * S], {
            role: 'rotor_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 220, spinAxis: 'z' }
        }));
        for (let i = 0; i < 4; i++) {
            const bh = new THREE.Group();
            bh.rotation.z = (i / 4) * Math.PI * 2;
            const b = makeMesh(`thruster_blade_${side}_${i}`, smallBladeGeo, matBrass);
            b.position.set(0, L.rThruster * 0.44, 0);
            b.rotation.y = 0.45;
            bh.add(b);
            rPivot.add(bh);
        }
    }
    thrustShroudGeo.dispose();
    smallBladeGeo.dispose();

    // Twin Articulated Robotic Manipulator Arms (Shoulder -> Forearm -> Claw)
    let forearmOffsetL = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const armMount = makeMesh(`arm_shoulder_housing_${side}`, makeRoundedBox(0.16 * S, 0.15 * S, 0.18 * S, 0.03 * S, 2, 2.4), matTrim);
        armMount.position.set(sgn * L.armBaseX, L.armBaseY, L.armBaseZ - 0.04 * S);
        fuselagePivot.add(armMount);

        const armPivot = markNamedPart(mountPivotAtLocal(`arm_${side}_pivot`, fuselagePivot, [sgn * L.armBaseX, L.armBaseY, L.armBaseZ], {
            role: 'manipulator_shoulder', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-40, 45], y: [-35, 35] }, defaultOpenRatio: openAmount
        }));
        const armOffset = makeOffsetGroup(armPivot, `arm_${side}_offset`, { rot: [0.35 - openAmount * 0.48, -sgn * (0.24 - openAmount * 0.16), 0] });
        const upperBoom = makeMesh(`arm_upper_boom_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.095 * S, L.upperArmLen, 0.022 * S, 2, 2.4)), matSteel);
        upperBoom.position.set(0, 0, L.upperArmLen * 0.5);
        const elbowClevis = makeMesh(`arm_elbow_knuckle_${side}`, makeRoundedBox(0.115 * S, 0.115 * S, 0.12 * S, 0.035 * S, 2, 2.4), matBrass);
        elbowClevis.position.set(0, 0, L.upperArmLen);
        armOffset.add(upperBoom, elbowClevis);

        const forearmPivot = markNamedPart(mountPivotAtLocal(`forearm_${side}_pivot`, armOffset, [0, 0, L.upperArmLen], {
            role: 'manipulator_elbow', axes: ['x'], limitsDeg: { x: [-85, 25] }, defaultOpenRatio: openAmount
        }));
        const forearmOffset = makeOffsetGroup(forearmPivot, `forearm_${side}_offset`, { rot: [-0.55 + openAmount * 0.42, 0, 0] });
        if (side === 'l') forearmOffsetL = forearmOffset;

        const lowerBoom = makeMesh(`arm_forearm_boom_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.078 * S, L.forearmLen, 0.018 * S, 2, 2.4)), matHull);
        lowerBoom.position.set(0, 0, L.forearmLen * 0.5);
        const wristCollar = makeMesh(`arm_wrist_${side}`, makeRoundedBox(0.095 * S, 0.095 * S, 0.085 * S, 0.022 * S, 2, 2.4), matTrim);
        wristCollar.position.set(0, 0, L.forearmLen);
        forearmOffset.add(lowerBoom, wristCollar);

        const jawSpread = 0.032 * S + openAmount * 0.028 * S;
        for (const jSgn of [-1, 1]) {
            const jaw = makeMesh(`claw_jaw_${side}_${jSgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.048 * S, 0.17 * S, 0.008 * S, 1, 2.4), matSteel);
            jaw.position.set(jSgn * jawSpread, 0, L.forearmLen + 0.095 * S);
            jaw.rotation.y = -jSgn * (0.18 - openAmount * 0.16);
            forearmOffset.add(jaw);
        }
    }

    // Standard Sockets & Analytical Colliders
    addSocket('driver_seat', fuselagePivot, [0.18 * S, L.domeCenterY - 0.18 * S, L.noseRingZ + 0.14 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', forearmOffsetL || fuselagePivot, [0, 0, L.forearmLen + 0.16 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('thruster_fx_1', thrusterOffsets.l || fuselagePivot, [0, 0, -0.18 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', thrusterOffsets.r || fuselagePivot, [0, 0, -0.18 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_3', fuselagePivot, [0, L.hullCenterY, L.propZ - 0.22 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(fuselagePivot, { name: 'col_sub_hull', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({ name: 'col_sub_sail', type: 'box', parentNode: fuselagePivot, center: [0, (L.sailBaseY + L.sailTopY) * 0.5, L.sailZ], halfExtents: [0.36 * S, 0.36 * S, 0.62 * S], layer: 'vehicle' });
    addCollider({ name: 'col_sub_skids', type: 'box', parentNode: fuselagePivot, center: [0, 0.12 * S, L.hullLen * 0.02], halfExtents: [L.skidHalfX + 0.12 * S, 0.12 * S, L.skidLen * 0.54], layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            envelopeLength: Number(L.hullLen.toFixed(4)),
            cabinClearance: Number(L.skidH.toFixed(4)),
            wingSpan: Number((L.thrusterX * 2 + L.rThruster * 2).toFixed(4))
        }
    });
}