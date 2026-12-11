// Asset: construction_steamroller | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Articulated Heavy Road Compactor
// Features: Wide steel vibratory drum, center articulation yoke + dual telescoping steering rams, ROPS/enclosed cab toggle

export const meta = {
    id: 'construction_steamroller',
    name: 'Heavy Road Steamroller',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'road_compactor', 'articulated_steering'],
    sceneTags: ['construction', 'steamroller', 'road_roller', 'heavy_machinery', 'vehicle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'industrial_orange', 'municipal_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drumWidth: { type: 'number', group: 'proportion', default: 1.96, min: 1.66, max: 2.26, step: 0.15 },
        cabStyle: { type: 'select', group: 'structure', default: 'rops_canopy', options: ['rops_canopy', 'enclosed_cab'] },
        hasWarningBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow ROPS',
            values: { colorway: 'hazard_yellow', accentColor: '', drumWidth: 1.96, cabStyle: 'rops_canopy', hasWarningBeacon: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Asphalt Roller',
            values: { colorway: 'industrial_orange', accentColor: '', drumWidth: 1.66, cabStyle: 'rops_canopy', hasWarningBeacon: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Highway Cab',
            values: { colorway: 'hazard_yellow', accentColor: '', drumWidth: 2.26, cabStyle: 'enclosed_cab', hasWarningBeacon: true, nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Night Paving Crew',
            values: { colorway: 'municipal_olive', accentColor: '#FF9E2C', drumWidth: 1.96, cabStyle: 'enclosed_cab', hasWarningBeacon: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Drum Open Cage',
            values: { colorway: 'industrial_orange', accentColor: '#00E5FF', drumWidth: 2.11, cabStyle: 'rops_canopy', hasWarningBeacon: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'construction_excavator',
        'construction_dump_truck',
        'construction_traffic_barricade',
        'construction_site_trailer'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        buildVehicleWheel, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'industrial_orange', 'municipal_olive'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drumWidth = clamp(options.drumWidth, 1.66, 2.26, 1.96);
    const cabStyle = pick(options.cabStyle, ['rops_canopy', 'enclosed_cab'], 'rops_canopy');
    const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, drumWidth, cabStyle, hasWarningBeacon, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { body: '#E8A81E', trim: '#262B33', yoke: '#2E343E', rim: '#D69A1A', drum: '#9AA4B0', beacon: '#FF9E2C', work: '#FFF1D0' },
        industrial_orange: { body: '#D95D24', trim: '#23272E', yoke: '#2D323A', rim: '#C8521E', drum: '#939DA8', beacon: '#FF9E2C', work: '#FFF1D0' },
        municipal_olive: { body: '#5C6F4E', trim: '#24292E', yoke: '#30363C', rim: '#708260', drum: '#8F9AA6', beacon: '#FF9E2C', work: '#E8F6FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const workHex = resolveHex(accentColor, pal.work);

    const L = strictLayout({
        S,
        rDrum: 0.64 * S,
        drumW: drumWidth * S,
        halfDrumW: drumWidth * 0.5 * S,
        rRearWheel: 0.64 * S,
        rearTireW: 0.44 * S,
        rearTrackHalfW: 0.88 * S,
        frontAxleZ: 1.38 * S,
        rearAxleZ: -1.24 * S,
        articY: 0.68 * S,
        articZ: 0.14 * S,
        frameY: 0.68 * S,
        deckY: 1.24 * S,
        roofY: 2.62 * S,
        rearBodyHalfW: 0.58 * S,
        cabHalfW: 0.72 * S,
        cabFrontZ: 0.36 * S,
        cabRearZ: -0.38 * S,
        hoodFrontZ: -0.36 * S,
        hoodRearZ: -2.02 * S
    });

    const matBody = makeMat('mat_roller_body', 'primary_surface', {
        color: pal.body, roughness: 0.30, metalness: 0.14, hdrClearcoat: 0.55,
        weathering: roleProfile.weatheringPreset, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_roller_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'panel_lines'
    });
    const matYoke = makeMat('mat_roller_yoke', 'secondary_trim', {
        color: pal.yoke, roughness: 0.62, metalness: 0.24, weathering: roleProfile.weatheringPreset
    });
    const matDrum = makeMat('mat_roller_drum', 'metal_hardware', {
        color: pal.drum, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_roller_steel', 'metal_hardware', {
        color: '#8E99A6', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_roller_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_roller_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_roller_rim', 'primary_surface', {
        color: pal.rim, roughness: 0.32, metalness: 0.36, hdrMetalness: 0.62, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_roller_rotor', 'metal_hardware', {
        color: '#5C646E', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_x'
    });
    const matSeat = makeMat('mat_roller_seat', 'cloth_accent', {
        color: '#2B3038', roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matGlass = makeMat('mat_roller_glass', 'glass_clear', {
        color: '#9AD6F2', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matWorkLight = makeMat('mat_roller_worklight', 'emissive_core', {
        color: workHex, roughness: 0.14, metalness: 0.05,
        emissive: workHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: workHex, dayEmissiveIntensity: 0.22, nightEmissive: workHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_roller_taillight', 'emissive_core', {
        color: '#FF2D3A', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2D3A', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2D3A', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2D3A', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_roller_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.45, nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const liveryDecalMat = makeCanvasDecal('decal_roller_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(16, 18, w - 32, h - 36);
        ctx.fillStyle = '#E8A81E';
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, h - 18);
            ctx.lineTo(i + 22, h - 18);
            ctx.lineTo(i + 58, h - 66);
            ctx.lineTo(i + 36, h - 66);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F4F7FA';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('RD-880', 42, h * 0.38, w - 84);
        ctx.fillStyle = '#E8A81E';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('VIBRATORY COMPACTOR', 42, h * 0.62, w - 84);
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.06 });

    const chevronDecalMat = makeCanvasDecal('decal_roller_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#1C2026';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B418';
        for (let x = -h; x < w + h; x += 56) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 28, h);
            ctx.lineTo(x + 28 + h * 0.65, 0);
            ctx.lineTo(x + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#1C2026';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 512, height: 128, roughness: 0.50, metalness: 0.04, transparent: false });

    const dashDecalMat = makeCanvasDecal('decal_roller_dash', (ctx, w, h) => {
        ctx.fillStyle = '#151920';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#384252';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        const drawGauge = (cx, cy, r, frac, col, label) => {
            ctx.beginPath();
            ctx.arc(cx, cy, r, Math.PI * 0.78, Math.PI * 2.22);
            ctx.strokeStyle = '#2E3744';
            ctx.lineWidth = 12;
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx, cy, r, Math.PI * 0.78, Math.PI * (0.78 + 1.44 * frac));
            ctx.strokeStyle = col;
            ctx.lineWidth = 12;
            ctx.stroke();
            ctx.fillStyle = '#E6EEF8';
            ctx.font = 'bold 24px monospace';
            ctx.textAlign = 'center';
            ctx.fillText(label, cx, cy + r * 0.55, r * 1.6);
        };
        drawGauge(130, 128, 68, 0.72, '#00E5FF', 'RPM');
        drawGauge(382, 128, 68, 0.58, '#FF9E2C', 'HZ');
        ctx.fillStyle = '#202A36';
        ctx.fillRect(216, 56, 80, 136);
        ctx.fillStyle = '#56D364';
        ctx.fillRect(228, 72, 56, 22);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(228, 108, 42, 22);
        ctx.fillStyle = '#E6EEF8';
        ctx.font = 'bold 18px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('HYD OK', 256, 168, 72);
    }, {
        width: 512, height: 256, roughness: 0.24, metalness: 0.05, transparent: false,
        emissive: '#38B6FF', emissiveIntensity: nightMode ? 0.85 : 0.14,
        dayEmissive: '#38B6FF', dayEmissiveIntensity: 0.14, nightEmissive: '#38B6FF', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const bx = rHex(applied.accentColor, p.beacon);
        const wx = rHex(applied.accentColor, p.work);
        if (matByName.mat_roller_body) matByName.mat_roller_body.color.set(p.body);
        if (matByName.mat_roller_rim) matByName.mat_roller_rim.color.set(p.rim);
        if (matByName.mat_roller_yoke) matByName.mat_roller_yoke.color.set(p.yoke);
        if (matByName.mat_roller_drum) matByName.mat_roller_drum.color.set(p.drum);
        if (matByName.mat_roller_beacon) {
            matByName.mat_roller_beacon.color.set(bx);
            setDayEmissive(matByName.mat_roller_beacon, bx, 0.45);
            setNightEmissive(matByName.mat_roller_beacon, bx, 1.65);
        }
        if (matByName.mat_roller_worklight) {
            matByName.mat_roller_worklight.color.set(wx);
            setDayEmissive(matByName.mat_roller_worklight, wx, 0.22);
            setNightEmissive(matByName.mat_roller_worklight, wx, 1.55);
        }
    });

    // ---- 1. Single-Root Vehicle Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Rear tractor lower steel frame
    const lowerFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearBodyHalfW * 1.96, 0.44 * S, 2.18 * S, 0.032 * S, 2, 2.35));
    const lowerFrame = markNamedPart(makeMesh('rear_tractor_frame', lowerFrameGeo, matTrim));
    lowerFrame.position.set(0, L.frameY, -0.96 * S);
    chassisPivot.add(lowerFrame);
    lowerFrameGeo.dispose();

    // Central articulation clevis knuckle (rear half welded to chassis)
    const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.48 * S, 0.36 * S, 0.026 * S, 2, 2.4));
    const clevisRear = makeMesh('articulation_clevis_rear', clevisGeo, matYoke);
    clevisRear.position.set(0, L.articY, L.articZ - 0.14 * S);
    chassisPivot.add(clevisRear);
    clevisGeo.dispose();

    const kingpinGeo = makeLatheProfile([[0, -0.30 * S], [0.095 * S, -0.30 * S], [0.095 * S, 0.30 * S], [0, 0.30 * S]], 12);
    const kingpin = makeMesh('articulation_kingpin', kingpinGeo, matSteel);
    kingpin.position.set(0, L.articY, L.articZ);
    chassisPivot.add(kingpin);
    kingpinGeo.dispose();

    // Sloped rear engine hood (extruded along X so u->+Z, v->+Y)
    const hoodPts = [
        [L.hoodRearZ, 0.88 * S],
        [L.hoodRearZ, 1.44 * S],
        [L.hoodRearZ + 0.16 * S, 1.56 * S],
        [L.hoodFrontZ - 0.12 * S, 1.72 * S],
        [L.hoodFrontZ, 1.72 * S],
        [L.hoodFrontZ, 0.88 * S]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.rearBodyHalfW * 2.0, 0.038 * S, { axis: 'x', cornerRadius: 0.045 * S, bevelSegments: 2 }));
    const engineHood = markNamedPart(makeMesh('engine_hood_body', hoodGeo, matBody));
    chassisPivot.add(engineHood);
    hoodGeo.dispose();

    // Hood side decals & recessed radiator louvers
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louverGeo = makeRecessedPanel(0.06 * S, 0.36 * S, 0.72 * S, 0.028 * S, 0.034 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
        const louver = makeMesh(`hood_louver_${tag}`, louverGeo, matTrim);
        louver.position.set(sgn * (L.rearBodyHalfW + 0.012 * S), 1.16 * S, -1.36 * S);
        chassisPivot.add(louver);
        louverGeo.dispose();

        mountSurfaceDecal(`livery_hood_${tag}`, engineHood, liveryDecalMat, [0.84 * S, 0.34 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005, offsetUV: [sgn * 0.24 * S, 0.16 * S]
        });
    }

    // Rear radiator grille & counterweight bumper
    const rearGrilleGeo = makeRecessedPanel(0.88 * S, 0.44 * S, 0.07 * S, 0.032 * S, 0.040 * S, 0.008 * S, { upAxis: '-z' });
    const rearGrille = makeMesh('rear_radiator_grille', rearGrilleGeo, matTrim);
    rearGrille.position.set(0, 1.16 * S, L.hoodRearZ - 0.012 * S);
    chassisPivot.add(rearGrille);
    rearGrilleGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.32 * S, 0.24 * S, 0.028 * S, 2, 2.4));
    const rearBumper = markNamedPart(makeMesh('rear_counterweight_bumper', bumperGeo, matYoke));
    rearBumper.position.set(0, 0.62 * S, L.hoodRearZ - 0.08 * S);
    chassisPivot.add(rearBumper);
    bumperGeo.dispose();

    mountSurfaceDecal('rear_chevron_stripe', rearBumper, chevronDecalMat, [0.84 * S, 0.18 * S], {
        face: '-z', surfaceOffset: 0.005
    });

    // Rear tail/brake lights + tow shackles
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezelGeo = makeRecessedPanel(0.22 * S, 0.11 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S, { upAxis: '-z' });
        const tlBezel = makeMesh(`rear_taillight_bezel_${tag}`, tlBezelGeo, matTrim);
        tlBezel.position.set(sgn * 0.42 * S, 0.90 * S, L.hoodRearZ - 0.012 * S);
        const tlLensGeo = makeRoundedBox(0.16 * S, 0.065 * S, 0.022 * S, 0.008 * S, 1, 2.6);
        const tlLens = makeMesh(`rear_taillight_lens_${tag}`, tlLensGeo, matTailLight, false);
        tlLens.position.set(sgn * 0.42 * S, 0.90 * S, L.hoodRearZ - 0.036 * S);
        chassisPivot.add(tlBezel, tlLens);
        tlBezelGeo.dispose();
        tlLensGeo.dispose();
    }

    // Asymmetric Right-Side (-X) Vertical Chrome Exhaust Stack + Perforated Heat Shield
    const exhaustBaseGeo = makeRoundedBox(0.16 * S, 0.18 * S, 0.16 * S, 0.02 * S, 2, 2.4);
    const exhaustBase = makeMesh('exhaust_manifold_base', exhaustBaseGeo, matTrim);
    exhaustBase.position.set(-0.44 * S, 1.66 * S, -0.82 * S);
    chassisPivot.add(exhaustBase);
    exhaustBaseGeo.dispose();

    const stackPts = [
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.14 * S], [0.088 * S, 0.18 * S],
        [0.088 * S, 0.62 * S], [0.052 * S, 0.66 * S], [0.052 * S, 0.96 * S], [0, 0.96 * S]
    ];
    const stackGeo = makeLatheProfile(stackPts, 14);
    const exhaustStack = markNamedPart(makeMesh('exhaust_stack_r', stackGeo, matChrome));
    exhaustStack.position.set(-0.44 * S, 1.68 * S, -0.82 * S);
    chassisPivot.add(exhaustStack);
    stackGeo.dispose();

    const exhaustTipGeo = makeRoundedBox(0.08 * S, 0.14 * S, 0.14 * S, 0.016 * S, 2, 2.4);
    const exhaustTip = makeMesh('exhaust_rain_cap', exhaustTipGeo, matTrim);
    exhaustTip.position.set(-0.44 * S, 2.65 * S, -0.86 * S);
    exhaustTip.rotation.x = -0.35;
    chassisPivot.add(exhaustTip);
    exhaustTipGeo.dispose();

    // ---- 2. Rear Axle, Mudguards & Giant Tractor Wheels ----
    makeStrutBetween('rear_axle_housing', [-L.rearTrackHalfW, L.rRearWheel, L.rearAxleZ], [L.rearTrackHalfW, L.rRearWheel, L.rearAxleZ], 0.095 * S, matTrim, { parent: chassisPivot });

    const fenderArcGeo = new THREE.TorusGeometry(L.rRearWheel + 0.085 * S, 0.042 * S, 6, 16, Math.PI * 0.78);
    fenderArcGeo.rotateY(Math.PI * 0.5);
    fenderArcGeo.rotateX(Math.PI * 0.11);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.rearTrackHalfW, L.rRearWheel, L.rearAxleZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_r${side}`, wPivot, {
            scale: S, wheelR: L.rRearWheel, tireW: L.rearTireW, side, spokeCount: 6
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matTrim });

        // Curved steel mudguard fender clear above rear tire
        const fenderPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearTireW + 0.08 * S, 0.055 * S, 0.96 * S, 0.018 * S, 2, 2.4));
        const fenderTop = makeMesh(`rear_fender_top_${side}`, fenderPlateGeo, matBody);
        fenderTop.position.set(sgn * L.rearTrackHalfW, L.rRearWheel * 2 + 0.095 * S, L.rearAxleZ);
        chassisPivot.add(fenderTop);
        fenderPlateGeo.dispose();

        const fenderLip = makeMesh(`rear_fender_lip_${side}`, fenderArcGeo, matTrim);
        fenderLip.position.set(sgn * (L.rearTrackHalfW + sgn * (L.rearTireW * 0.5 + 0.02 * S)), L.rRearWheel, L.rearAxleZ);
        chassisPivot.add(fenderLip);

        makeStrutBetween(`fender_brace_f_${side}`, [sgn * L.rearBodyHalfW, 1.12 * S, L.rearAxleZ + 0.28 * S], [sgn * L.rearTrackHalfW, L.rRearWheel * 2 + 0.08 * S, L.rearAxleZ + 0.28 * S], 0.032 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween(`fender_brace_r_${side}`, [sgn * L.rearBodyHalfW, 1.12 * S, L.rearAxleZ - 0.28 * S], [sgn * L.rearTrackHalfW, L.rRearWheel * 2 + 0.08 * S, L.rearAxleZ - 0.28 * S], 0.032 * S, matTrim, { parent: chassisPivot });
    }
    fenderArcGeo.dispose();

    // ---- 3. Operator Platform, Seat, Controls, Asymmetric Boarding Ladder & ROPS/Cab ----
    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 2.04, 0.14 * S, 0.84 * S, 0.024 * S, 2, 2.4));
    const deck = markNamedPart(makeMesh('operator_platform_deck', deckGeo, matTrim));
    deck.position.set(0, L.deckY - 0.07 * S, 0.0);
    chassisPivot.add(deck);
    deckGeo.dispose();

    // Pedestal supporting operator deck onto rear tractor frame
    const deckPedestalGeo = makeRoundedBox(0.96 * S, 0.42 * S, 0.68 * S, 0.024 * S, 2, 2.4);
    const deckPedestal = makeMesh('operator_deck_pedestal', deckPedestalGeo, matYoke);
    deckPedestal.position.set(0, L.deckY - 0.30 * S, -0.04 * S);
    chassisPivot.add(deckPedestal);
    deckPedestalGeo.dispose();

    // Asymmetric Left-Side (+X) Boarding Steps & Safety Handrail
    const ladderX = L.cabHalfW + 0.06 * S;
    makeStrutBetween('ladder_rail_f', [ladderX, 0.42 * S, 0.16 * S], [ladderX, L.deckY + 0.44 * S, 0.16 * S], 0.024 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('ladder_rail_r', [ladderX, 0.42 * S, -0.22 * S], [ladderX, L.deckY + 0.44 * S, -0.22 * S], 0.024 * S, matTrim, { parent: chassisPivot });
    for (let i = 0; i < 3; i++) {
        const stepY = (0.48 + i * 0.28) * S;
        const stepGeo = makeRoundedBox(0.14 * S, 0.036 * S, 0.36 * S, 0.008 * S, 1, 2.4);
        const step = makeMesh(`boarding_step_${i + 1}`, stepGeo, matSteel);
        step.position.set(ladderX - 0.04 * S, stepY, -0.03 * S);
        chassisPivot.add(step);
        stepGeo.dispose();
    }

    // Operator Suspension Bucket Seat
    const seatBaseGeo = makeRoundedBox(0.36 * S, 0.24 * S, 0.36 * S, 0.02 * S, 2, 2.4);
    const seatBase = makeMesh('operator_seat_pedestal', seatBaseGeo, matTrim);
    seatBase.position.set(0, L.deckY + 0.12 * S, -0.10 * S);
    const seatCushGeo = makeRoundedBox(0.46 * S, 0.12 * S, 0.44 * S, 0.032 * S, 2, 2.4);
    const seatCush = makeMesh('operator_seat_cushion', seatCushGeo, matSeat);
    seatCush.position.set(0, L.deckY + 0.28 * S, -0.08 * S);
    const seatBackGeo = makeRoundedBox(0.44 * S, 0.50 * S, 0.11 * S, 0.030 * S, 2, 2.4);
    const seatBack = makeMesh('operator_seat_backrest', seatBackGeo, matSeat);
    seatBack.position.set(0, L.deckY + 0.56 * S, -0.26 * S);
    seatBack.rotation.x = -0.12;
    chassisPivot.add(seatBase, seatCush, seatBack);
    seatBaseGeo.dispose();
    seatCushGeo.dispose();
    seatBackGeo.dispose();

    // Steering Console, Tilted Column, Wheel, Throttle Levers & 512px Dash Decal
    const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.56 * S, 0.26 * S, 0.028 * S, 2, 2.4));
    const dashConsole = markNamedPart(makeMesh('operator_dash_console', consoleGeo, matBody));
    dashConsole.position.set(0, L.deckY + 0.30 * S, 0.24 * S);
    chassisPivot.add(dashConsole);
    consoleGeo.dispose();

    mountSurfaceDecal('operator_dash_gauges', dashConsole, dashDecalMat, [0.50 * S, 0.24 * S], {
        face: '-z', surfaceOffset: 0.005, offsetUV: [0, 0.10 * S]
    });

    makeStrutBetween('steering_column', [0, L.deckY + 0.52 * S, 0.24 * S], [0, L.deckY + 0.78 * S, 0.10 * S], 0.032 * S, matTrim, { parent: chassisPivot });
    const wheelRimGeo = new THREE.TorusGeometry(0.16 * S, 0.024 * S, 8, 18);
    const steerWheel = makeMesh('operator_steering_wheel', wheelRimGeo, matTrim);
    steerWheel.position.set(0, L.deckY + 0.78 * S, 0.10 * S);
    steerWheel.rotation.x = 0.85;
    chassisPivot.add(steerWheel);
    wheelRimGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`control_lever_${tag}`, [sgn * 0.26 * S, L.deckY + 0.50 * S, 0.20 * S], [sgn * 0.28 * S, L.deckY + 0.70 * S, 0.14 * S], 0.014 * S, matChrome, { parent: chassisPivot });
        const knobGeo = makeRoundedBox(0.055 * S, 0.065 * S, 0.055 * S, 0.018 * S, 2, 2.4);
        const knob = makeMesh(`control_knob_${tag}`, knobGeo, matTrim);
        knob.position.set(sgn * 0.28 * S, L.deckY + 0.71 * S, 0.14 * S);
        chassisPivot.add(knob);
        knobGeo.dispose();
    }

    // ROPS 4-Post Frame + Roof Canopy (shared skeleton) + Optional Enclosed Cab Glazing
    const postCorners = [
        [L.cabHalfW - 0.05 * S, L.cabFrontZ - 0.05 * S, 'fl'],
        [-(L.cabHalfW - 0.05 * S), L.cabFrontZ - 0.05 * S, 'fr'],
        [L.cabHalfW - 0.05 * S, L.cabRearZ + 0.05 * S, 'rl'],
        [-(L.cabHalfW - 0.05 * S), L.cabRearZ + 0.05 * S, 'rr']
    ];
    for (const [px, pz, tag] of postCorners) {
        const topX = px * 0.90;
        const topZ = pz * 0.94;
        makeStrutBetween(`rops_post_${tag}`, [px, L.deckY - 0.02 * S, pz], [topX, L.roofY - 0.05 * S, topZ], 0.046 * S, matTrim, { parent: chassisPivot });
    }

    const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 1.98, 0.11 * S, 0.94 * S, 0.028 * S, 2, 2.4));
    const cabRoof = markNamedPart(makeMesh('rops_canopy_roof', roofGeo, matBody));
    cabRoof.position.set(0, L.roofY, -0.01 * S);
    chassisPivot.add(cabRoof);
    roofGeo.dispose();

    const roofTrimGeo = makeRoundedBox(L.cabHalfW * 1.84, 0.05 * S, 0.80 * S, 0.018 * S, 2, 2.4);
    const roofTrim = makeMesh('rops_roof_crown', roofTrimGeo, matTrim);
    roofTrim.position.set(0, L.roofY + 0.068 * S, -0.01 * S);
    chassisPivot.add(roofTrim);
    roofTrimGeo.dispose();

    if (cabStyle === 'enclosed_cab') {
        const cabH = L.roofY - L.deckY - 0.14 * S;
        const cabMidY = L.deckY + cabH * 0.5 + 0.04 * S;
        const frontGlassGeo = makeRoundedBox(L.cabHalfW * 1.72, cabH, 0.024 * S, 0.008 * S, 1, 2.4);
        const frontGlass = makeMesh('cab_windshield_front', frontGlassGeo, matGlass, false);
        frontGlass.position.set(0, cabMidY, L.cabFrontZ - 0.05 * S);
        const rearGlass = makeMesh('cab_windshield_rear', frontGlassGeo, matGlass, false);
        rearGlass.position.set(0, cabMidY, L.cabRearZ + 0.05 * S);
        chassisPivot.add(frontGlass, rearGlass);
        frontGlassGeo.dispose();

        const sideGlassGeo = makeRoundedBox(0.024 * S, cabH * 0.62, 0.64 * S, 0.008 * S, 1, 2.4);
        const lowerDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, cabH * 0.36, 0.68 * S, 0.014 * S, 2, 2.4));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sGlass = makeMesh(`cab_side_glass_${tag}`, sideGlassGeo, matGlass, false);
            sGlass.position.set(sgn * (L.cabHalfW - 0.06 * S), cabMidY + cabH * 0.17, -0.01 * S);
            const sDoor = makeMesh(`cab_lower_panel_${tag}`, lowerDoorGeo, matBody);
            sDoor.position.set(sgn * (L.cabHalfW - 0.05 * S), L.deckY + cabH * 0.20, -0.01 * S);
            chassisPivot.add(sGlass, sDoor);

            // Cab exterior side mirrors
            makeStrutBetween(`cab_mirror_arm_${tag}`, [sgn * (L.cabHalfW - 0.05 * S), L.roofY - 0.26 * S, L.cabFrontZ - 0.04 * S], [sgn * (L.cabHalfW + 0.18 * S), L.roofY - 0.24 * S, L.cabFrontZ + 0.06 * S], 0.016 * S, matTrim, { parent: chassisPivot });
            const mirGeo = makeRoundedBox(0.05 * S, 0.22 * S, 0.11 * S, 0.012 * S, 2, 2.4);
            const mir = makeMesh(`cab_mirror_head_${tag}`, mirGeo, matTrim);
            mir.position.set(sgn * (L.cabHalfW + 0.19 * S), L.roofY - 0.24 * S, L.cabFrontZ + 0.06 * S);
            chassisPivot.add(mir);
            mirGeo.dispose();
        }
        sideGlassGeo.dispose();
        lowerDoorGeo.dispose();
    } else {
        // Open ROPS safety hip guardrails
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`rops_guardrail_${sgn > 0 ? 'l' : 'r'}`, [sgn * (L.cabHalfW - 0.05 * S), L.deckY + 0.42 * S, L.cabFrontZ - 0.05 * S], [sgn * (L.cabHalfW - 0.05 * S), L.deckY + 0.42 * S, L.cabRearZ + 0.05 * S], 0.024 * S, matTrim, { parent: chassisPivot });
        }
    }

    // Optional Rotating Amber Warning Beacon & Roof Floodlights
    if (hasWarningBeacon) {
        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.085 * S, 0.06 * S], [0, 0.06 * S]], 12);
        const beaconBase = makeMesh('roof_beacon_pedestal', beaconBaseGeo, matTrim);
        beaconBase.position.set(0, L.roofY + 0.09 * S, 0.08 * S);
        chassisPivot.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_pivot', chassisPivot, [0, L.roofY + 0.15 * S, 0.08 * S], {
            role: 'warning_beacon', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 48, spinAxis: 'y' }
        }));
        const domeGeo = makeLatheProfile([[0, 0], [0.078 * S, 0], [0.074 * S, 0.11 * S], [0.052 * S, 0.155 * S], [0, 0.165 * S]], 14);
        const beaconDome = makeMesh('roof_beacon_dome', domeGeo, matBeacon, false);
        beaconPivot.add(beaconDome);
        domeGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const podGeo = makeRoundedBox(0.15 * S, 0.095 * S, 0.09 * S, 0.016 * S, 2, 2.4);
            const podF = makeMesh(`roof_flood_housing_f${tag}`, podGeo, matTrim);
            podF.position.set(sgn * 0.46 * S, L.roofY + 0.02 * S, 0.48 * S);
            const lensGeo = makeRoundedBox(0.11 * S, 0.065 * S, 0.022 * S, 0.008 * S, 1, 2.6);
            const lensF = makeMesh(`roof_flood_lens_f${tag}`, lensGeo, matWorkLight, false);
            lensF.position.set(sgn * 0.46 * S, L.roofY + 0.02 * S, 0.525 * S);
            chassisPivot.add(podF, lensF);
            podGeo.dispose();
            lensGeo.dispose();
        }
    }

    // ---- 4. Articulated Front Steering Yoke & Massive Steel Compactor Drum ----
    const steerFrontPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.articY, L.articZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
    }));

    const drumLocalY = L.rDrum - L.articY;
    const drumLocalZ = L.frontAxleZ - L.articZ;
    const yokeArmX = L.halfDrumW + 0.095 * S;

    // Front articulation nose + heavy transverse yoke bridge
    const yokeNoseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.42 * S, 0.44 * S, 0.026 * S, 2, 2.4));
    const yokeNose = makeMesh('front_yoke_clevis', yokeNoseGeo, matYoke);
    yokeNose.position.set(0, 0, 0.22 * S);
    steerFrontPivot.add(yokeNose);
    yokeNoseGeo.dispose();

    const yokeCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox((yokeArmX + 0.06 * S) * 2, 0.34 * S, 0.28 * S, 0.028 * S, 2, 2.4));
    const yokeCross = markNamedPart(makeMesh('front_yoke_crossbeam', yokeCrossGeo, matBody));
    yokeCross.position.set(0, 0.06 * S, 0.44 * S);
    steerFrontPivot.add(yokeCross);
    yokeCrossGeo.dispose();

    // Front steel bumper beam ahead of drum + twin recessed work headlights
    const frontBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox((yokeArmX + 0.08 * S) * 2, 0.24 * S, 0.20 * S, 0.026 * S, 2, 2.4));
    const frontBumper = markNamedPart(makeMesh('front_drum_bumper', frontBumperGeo, matBody));
    frontBumper.position.set(0, drumLocalY + 0.16 * S, drumLocalZ + L.rDrum + 0.16 * S);
    steerFrontPivot.add(frontBumper);
    frontBumperGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        // Heavy side yoke cheek beam wrapping around drum end
        const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.34 * S, drumLocalZ + L.rDrum - 0.14 * S, 0.024 * S, 2, 2.4));
        const arm = makeMesh(`yoke_side_arm_${tag}`, armGeo, matBody);
        arm.position.set(sgn * yokeArmX, drumLocalY + 0.10 * S, (0.44 * S + drumLocalZ + L.rDrum + 0.16 * S) * 0.5);
        steerFrontPivot.add(arm);
        armGeo.dispose();

        // Cylindrical drum axle bearing housing bridging side arm into drum center
        const bearingGeo = makeLatheProfile([[0, -0.10 * S], [0.19 * S, -0.10 * S], [0.19 * S, 0.10 * S], [0, 0.10 * S]], 16);
        bearingGeo.rotateZ(-Math.PI * 0.5);
        const bearing = makeMesh(`drum_bearing_cap_${tag}`, bearingGeo, matYoke);
        bearing.position.set(sgn * (L.halfDrumW + 0.04 * S), drumLocalY, drumLocalZ);
        steerFrontPivot.add(bearing);
        bearingGeo.dispose();

        // Front bumper headlights
        const hlBezelGeo = makeRecessedPanel(0.24 * S, 0.13 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S, { upAxis: '+z' });
        const hlBezel = makeMesh(`front_headlight_bezel_${tag}`, hlBezelGeo, matTrim);
        hlBezel.position.set(sgn * (L.halfDrumW * 0.58), drumLocalY + 0.16 * S, drumLocalZ + L.rDrum + 0.25 * S);
        const hlLensGeo = makeRoundedBox(0.18 * S, 0.08 * S, 0.022 * S, 0.008 * S, 1, 2.6);
        const hlLens = makeMesh(`front_headlight_lens_${tag}`, hlLensGeo, matWorkLight, false);
        hlLens.position.set(sgn * (L.halfDrumW * 0.58), drumLocalY + 0.16 * S, drumLocalZ + L.rDrum + 0.275 * S);
        steerFrontPivot.add(hlBezel, hlLens);
        hlBezelGeo.dispose();
        hlLensGeo.dispose();
    }

    // Rear drum mud scraper blade & water sprinkler spray bar
    const scraperGeo = makeRoundedBox(L.drumW * 0.98, 0.08 * S, 0.05 * S, 0.010 * S, 1, 2.4);
    const scraperBlade = makeMesh('drum_scraper_blade', scraperGeo, matTrim);
    scraperBlade.position.set(0, drumLocalY + 0.24 * S, drumLocalZ - L.rDrum - 0.05 * S);
    scraperBlade.rotation.x = 0.35;
    steerFrontPivot.add(scraperBlade);
    scraperGeo.dispose();

    makeStrutBetween('drum_water_spray_bar', [-yokeArmX, drumLocalY + 0.38 * S, drumLocalZ - L.rDrum - 0.08 * S], [yokeArmX, drumLocalY + 0.38 * S, drumLocalZ - L.rDrum - 0.08 * S], 0.024 * S, matSteel, { parent: steerFrontPivot });

    // Twin Telescoping Hydraulic Steering Cylinders (chassisPivot -> steerFrontPivot)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `steer_ram_${tag}`,
            chassisPivot, [sgn * 0.44 * S, L.articY, L.articZ - 0.52 * S],
            steerFrontPivot, [sgn * 0.46 * S, 0, 0.44 * S],
            [0.052 * S, 0.032 * S],
            { cylinder: matYoke, rod: matChrome },
            { maxStrokeRatio: 1.8 }
        );
    }

    // Rolling Steel Vibratory Compactor Drum Pivot
    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerFrontPivot, [0, drumLocalY, drumLocalZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));

    const drumPts = [
        [0, -L.halfDrumW + 0.09 * S],
        [L.rDrum * 0.84, -L.halfDrumW + 0.09 * S],
        [L.rDrum * 0.84, -L.halfDrumW],
        [L.rDrum * 0.95, -L.halfDrumW],
        [L.rDrum, -L.halfDrumW + 0.04 * S],
        [L.rDrum, L.halfDrumW - 0.04 * S],
        [L.rDrum * 0.95, L.halfDrumW],
        [L.rDrum * 0.84, L.halfDrumW],
        [L.rDrum * 0.84, L.halfDrumW - 0.09 * S],
        [0, L.halfDrumW - 0.09 * S]
    ];
    const drumGeo = makeLatheProfile(drumPts, 28);
    drumGeo.rotateZ(-Math.PI * 0.5);
    const steelDrum = markNamedPart(makeMesh('compactor_steel_drum', drumGeo, matDrum));
    wheelFrontPivot.add(steelDrum);
    drumGeo.dispose();

    // Recessed drum end hubs + bolted vibration isolators so drum roll is clearly visible
    const hubGeo = makeLatheProfile([[0, -0.06 * S], [0.24 * S, -0.06 * S], [0.22 * S, 0.06 * S], [0, 0.06 * S]], 16);
    hubGeo.rotateZ(-Math.PI * 0.5);
    const boltGeo = makeRoundedBox(0.05 * S, 0.055 * S, 0.055 * S, 0.010 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hub = makeMesh(`drum_inner_hub_${tag}`, hubGeo, matRim);
        hub.position.set(sgn * (L.halfDrumW - 0.07 * S), 0, 0);
        wheelFrontPivot.add(hub);
        for (let b = 0; b < 6; b++) {
            const ang = (b / 6) * Math.PI * 2;
            const bolt = makeMesh(`drum_bolt_${tag}_${b + 1}`, boltGeo, matTrim);
            bolt.position.set(sgn * (L.halfDrumW - 0.055 * S), Math.sin(ang) * 0.36 * S, Math.cos(ang) * 0.36 * S);
            wheelFrontPivot.add(bolt);
        }
    }
    hubGeo.dispose();
    boltGeo.dispose();

    // ---- 5. Sockets & Analytical Physics Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.34 * S, -0.08 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('roof_mount', chassisPivot, [0, L.roofY + 0.11 * S, -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(chassisPivot, { name: 'col_roller_rear_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_roller_front_drum',
        type: 'box',
        parentNode: steerFrontPivot,
        center: [0, drumLocalY, drumLocalZ],
        halfExtents: [L.halfDrumW + 0.14 * S, L.rDrum, L.rDrum + 0.22 * S],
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
            wheelRadius: Number(L.rDrum.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}