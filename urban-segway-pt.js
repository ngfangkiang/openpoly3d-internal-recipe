// Asset: urban_segway_pt | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Two-wheeled self-balancing personal transporter with LeanSteer mast, InfoKey dash & optional cargo caddy.
export const meta = {
    id: 'urban_segway_pt',
    name: 'Urban Segway PT',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'lean_steer', 'deployable_kickstand'],
    sceneTags: ['vehicle', 'segway', 'scooter', 'urban', 'electric', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'urban_white', options: ['urban_white', 'patrol_stealth', 'adventure_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handlebarHeight: { type: 'number', group: 'proportion', default: 1.12, min: 1.00, max: 1.24, step: 0.04 },
        hasCargoBag: { type: 'boolean', group: 'structure', default: true },
        leanAmount: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Urban Commuter', values: { colorway: 'urban_white', accentColor: '', handlebarHeight: 1.12, hasCargoBag: true, leanAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Agile', values: { colorway: 'adventure_amber', accentColor: '', handlebarHeight: 1.00, hasCargoBag: false, leanAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tall Touring Lean', values: { colorway: 'urban_white', accentColor: '', handlebarHeight: 1.24, hasCargoBag: true, leanAmount: 0.5, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Patrol', values: { colorway: 'patrol_stealth', accentColor: '#00E5FF', handlebarHeight: 1.16, hasCargoBag: true, leanAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sport Trail', values: { colorway: 'adventure_amber', accentColor: '#FF9E2C', handlebarHeight: 1.08, hasCargoBag: false, leanAmount: -0.5, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['electric_charging_dock', 'urban_commuter_helmet', 'city_bike_lane_bollard', 'patrol_traffic_cone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, buildVehicleWheel,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['urban_white', 'patrol_stealth', 'adventure_amber'], 'urban_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handlebarHeight = clamp(options.handlebarHeight, 1.00, 1.24, 1.12);
    const hasCargoBag = options.hasCargoBag !== undefined ? Boolean(options.hasCargoBag) : true;
    const leanAmount = clamp(options.leanAmount, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, handlebarHeight, hasCargoBag, leanAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        urban_white: { body: '#EEF5FB', trim: '#2B313C', mast: '#C4CFD9', caliper: '#2F6FD6', bag: '#39424E', light: '#00E5FF' },
        patrol_stealth: { body: '#2E3440', trim: '#1B1F27', mast: '#7B8594', caliper: '#00E5FF', bag: '#232832', light: '#00E5FF' },
        adventure_amber: { body: '#E08B2C', trim: '#262B33', mast: '#B8C4D0', caliper: '#C93B4B', bag: '#4A3A2C', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.urban_white;
    const lightHex = resolveHex(accentColor, pal.light);
    const sm = roleProfile?.smoothness || 2.45;

    const L = strictLayout({
        S,
        rWheel: 0.245 * S,
        tireW: 0.125 * S,
        trackHalfW: 0.345 * S,
        deckW: 0.48 * S,
        deckD: 0.46 * S,
        deckY: 0.285 * S,
        deckThick: 0.075 * S,
        batteryH: 0.125 * S,
        stemZ: 0.145 * S,
        handleH: handlebarHeight * S,
        handleW: 0.56 * S,
        rFender: 0.288 * S,
        rMast: 0.030 * S,
        rGrip: 0.022 * S,
        leanRollRad: -leanAmount * 0.16,
        leanPitchRad: Math.abs(leanAmount) * 0.04
    });

    const matBody = makeMat('mat_seg_body', 'primary_surface', {
        color: pal.body, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.80, hdrClearcoatRoughness: 0.12
    });
    const matTrim = makeMat('mat_seg_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_seg_rubber', 'secondary_trim', {
        color: '#20242B', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_seg_grip', 'secondary_trim', {
        color: '#252931', roughness: 0.84, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matTire = makeMat('mat_seg_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_seg_rim', 'metal_hardware', {
        color: pal.mast, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_seg_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_seg_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matMast = makeMat('mat_seg_mast', 'metal_hardware', {
        color: pal.mast, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92
    });
    const matChrome = makeMat('mat_seg_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBag = makeMat('mat_seg_bag', 'cloth_accent', {
        color: pal.bag, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matLight = makeMat('mat_seg_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_seg_taillight', 'emissive_core', {
        color: '#FF2E43', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E43', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF2E43', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2E43', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmber = makeMat('mat_seg_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.06,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const dashDecalMat = makeCanvasDecal('mat_seg_dash_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D131D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('18', w * 0.34, h * 0.62, w * 0.42);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillStyle = '#B8C4D0';
        ctx.fillText('KM/H', w * 0.34, h * 0.82, w * 0.40);
        for (let i = 0; i < 5; i++) {
            ctx.fillStyle = i < 4 ? '#38E58C' : '#2E3746';
            ctx.fillRect(w * 0.62 + i * 28, h * 0.30, 20, 44);
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('BALANCED', w * 0.76, h * 0.76, w * 0.36);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.06,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const badgeDecalMat = makeCanvasDecal('mat_seg_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1B2029';
        ctx.fillRect(24, 36, w - 48, h - 72);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 36, w - 48, h - 72);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PT-i2 URBAN', w * 0.5, h * 0.62, w - 96);
    }, { width: 512, height: 256, transparent: true, roughness: 0.32, metalness: 0.12 });

    const rearDecalMat = makeCanvasDecal('mat_seg_rear_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#202630';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = lightHex;
        ctx.fillRect(28, 28, 36, h - 56);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ZERO EMISSION', w * 0.54, h * 0.66, w - 120);
    }, { width: 512, height: 128, transparent: true, roughness: 0.36, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.urban_white;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_seg_body) matByName.mat_seg_body.color.set(p.body);
        if (matByName.mat_seg_trim) matByName.mat_seg_trim.color.set(p.trim);
        if (matByName.mat_seg_mast) matByName.mat_seg_mast.color.set(p.mast);
        if (matByName.mat_seg_rim) matByName.mat_seg_rim.color.set(p.mast);
        if (matByName.mat_seg_caliper) matByName.mat_seg_caliper.color.set(p.caliper);
        if (matByName.mat_seg_bag) matByName.mat_seg_bag.color.set(p.bag);
        if (matByName.mat_seg_light) {
            matByName.mat_seg_light.color.set(lx);
            setDayEmissive(matByName.mat_seg_light, lx, 0.32);
            setNightEmissive(matByName.mat_seg_light, lx, 1.55);
        }
        if (matByName.mat_seg_dash_decal) {
            setDayEmissive(matByName.mat_seg_dash_decal, lx, 0.28);
            setNightEmissive(matByName.mat_seg_dash_decal, lx, 1.15);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-14, 14], z: [-10, 10] }
    }));

    // ---- 1. Lower Battery Pack, Gearbox & Standing Platform ----
    const batteryPack = makeMesh('battery_pack_core', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.84, L.batteryH, L.deckD * 0.82, 0.022 * S, 2, sm, 0.92)), matTrim);
    batteryPack.position.set(0, L.deckY - L.deckThick * 0.5 - L.batteryH * 0.44, -0.01 * S);
    const skidPlate = makeMesh('underbody_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.72, 0.022 * S, L.deckD * 0.70, 0.008 * S, 2, sm)), matMast);
    skidPlate.position.set(0, L.deckY - L.deckThick * 0.5 - L.batteryH * 0.92, -0.01 * S);
    const platformDeck = markNamedPart(makeMesh('platform_deck_top', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckD, 0.022 * S, 2, sm)), matBody));
    platformDeck.position.set(0, L.deckY, 0);
    chassisPivot.add(batteryPack, skidPlate, platformDeck);

    const frontBumper = makeMesh('deck_front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.88, 0.056 * S, 0.072 * S, 0.016 * S, 2, sm)), matTrim);
    frontBumper.position.set(0, L.deckY - 0.010 * S, L.deckD * 0.5 + 0.016 * S);
    const rearBumper = makeMesh('deck_rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.90, 0.068 * S, 0.078 * S, 0.016 * S, 2, sm)), matTrim);
    rearBumper.position.set(0, L.deckY - 0.006 * S, -L.deckD * 0.5 - 0.016 * S);
    chassisPivot.add(frontBumper, rearBumper);
    mountSurfaceDecal('deck_rear_decal', rearBumper, rearDecalMat, [0.24 * S, 0.048 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    const grabHandle = makeMesh('rear_grab_handle', makeTaperedTube([
        [-0.10 * S, L.deckY + 0.018 * S, -L.deckD * 0.5 - 0.01 * S],
        [-0.08 * S, L.deckY + 0.024 * S, -L.deckD * 0.5 - 0.075 * S],
        [0.08 * S, L.deckY + 0.024 * S, -L.deckD * 0.5 - 0.075 * S],
        [0.10 * S, L.deckY + 0.018 * S, -L.deckD * 0.5 - 0.01 * S]
    ], 0.012 * S, 14, 8), matChrome);
    const chargeCap = makeMesh('charge_port_cap', makeRoundedBox(0.052 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.4), matRubber);
    chargeCap.position.set(-0.14 * S, L.deckY - 0.065 * S, -L.deckD * 0.41);
    const chargeLed = makeMesh('charge_status_led', makeRoundedBox(0.028 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4), matLight, false);
    chargeLed.position.set(-0.14 * S, L.deckY - 0.040 * S, -L.deckD * 0.41 - 0.006 * S);
    chassisPivot.add(grabHandle, chargeCap, chargeLed);

    const motorGeo = makeLatheProfile([
        [0, 0], [0.078 * S, 0], [0.082 * S, 0.02 * S], [0.082 * S, 0.065 * S], [0.062 * S, 0.085 * S], [0, 0.085 * S]
    ], 14);
    const finGeo = makeRoundedBox(0.022 * S, 0.058 * S, 0.16 * S, 0.005 * S, 1, 2.5);
    const footpadGeo = makeRecessedPanel(0.175 * S, 0.022 * S, 0.30 * S, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' });
    const ribGeo = makeRoundedBox(0.125 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fp = makeMesh(`footpad_${tag}`, footpadGeo, matRubber);
        fp.position.set(sgn * 0.125 * S, L.deckY + L.deckThick * 0.5 + 0.006 * S, -0.02 * S);
        chassisPivot.add(fp);

        for (const [idx, zOff] of [-0.07 * S, 0.05 * S].entries()) {
            const rib = makeMesh(`footpad_rib_${tag}${idx + 1}`, ribGeo, matTrim);
            rib.position.set(sgn * 0.125 * S, L.deckY + L.deckThick * 0.5 + 0.014 * S, -0.02 * S + zOff);
            chassisPivot.add(rib);
        }

        const mHousing = makeMesh(`motor_housing_${tag}`, motorGeo, matTrim);
        mHousing.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        mHousing.position.set(sgn * (L.deckW * 0.40), L.rWheel, 0);
        const fin = makeMesh(`cooling_fin_${tag}`, finGeo, matMast);
        fin.position.set(sgn * (L.deckW * 0.43), L.deckY - 0.070 * S, 0);
        chassisPivot.add(mHousing, fin);

        makeStrutBetween(`axle_shaft_${tag}`, [sgn * 0.16 * S, L.rWheel, 0], [sgn * L.trackHalfW, L.rWheel, 0], 0.028 * S, matChrome, { embed: 0.025 * S, parent: chassisPivot });

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRoundedBox(0.088 * S, 0.036 * S, 0.028 * S, 0.006 * S, 1, 2.4), matRubber);
        tlBezel.position.set(sgn * 0.155 * S, L.deckY + 0.004 * S, -L.deckD * 0.5 - 0.048 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.072 * S, 0.020 * S, 0.014 * S, 0.004 * S, 1, 2.4), matTailLight, false);
        tlLens.position.set(sgn * 0.155 * S, L.deckY + 0.004 * S, -L.deckD * 0.5 - 0.058 * S);
        chassisPivot.add(tlBezel, tlLens);
    }
    motorGeo.dispose();
    finGeo.dispose();
    footpadGeo.dispose();
    ribGeo.dispose();

    // ---- 2. Wraparound Sculpted Wheel Fenders & Coaxial Wheels ----
    const fenderArcPts = [];
    for (let i = 0; i <= 12; i++) {
        const ang = (0.08 + (i / 12) * 0.84) * Math.PI;
        fenderArcPts.push([0, L.rWheel + Math.sin(ang) * L.rFender, Math.cos(ang) * L.rFender]);
    }
    const fenderGeo = makeLoftSurface(fenderArcPts, [
        { t: 0.0, profile: 'rect', scaleX: L.tireW * 0.56, scaleY: 0.012 * S },
        { t: 0.5, profile: 'rect', scaleX: L.tireW * 0.62, scaleY: 0.015 * S },
        { t: 1.0, profile: 'rect', scaleX: L.tireW * 0.56, scaleY: 0.012 * S }
    ], { tubularSeg: 18, radialSeg: 10, normalHint: [1, 0, 0] });
    const mudflapGeo = makeRoundedBox(L.tireW * 1.04, 0.072 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    const markerGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.068 * S, 0.004 * S, 1, 2.4);
    const hubCapGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.050 * S, 0.018 * S], [0.028 * S, 0.024 * S], [0, 0.024 * S]], 12);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fender = markNamedPart(makeMesh(`fender_arch_${side}`, fenderGeo, matBody));
        fender.position.set(sgn * L.trackHalfW, 0, 0);
        const mudflap = makeMesh(`fender_mudflap_${side}`, mudflapGeo, matRubber);
        mudflap.position.set(sgn * L.trackHalfW, L.rWheel + 0.032 * S, -L.rFender * 0.94);
        mudflap.rotation.x = 0.24;
        const marker = makeMesh(`side_marker_${side}`, markerGeo, matAmber, false);
        marker.position.set(sgn * (L.trackHalfW + L.tireW * 0.60), L.rWheel + L.rFender * 0.88, 0.05 * S);
        chassisPivot.add(fender, mudflap, marker);

        makeStrutBetween(`fender_strut_f${side}`, [sgn * (L.deckW * 0.46), L.deckY, 0.14 * S], [sgn * (L.trackHalfW - L.tireW * 0.42), L.rWheel + L.rFender * 0.68, 0.18 * S], 0.012 * S, matTrim, { embed: 0.016 * S, parent: chassisPivot });
        makeStrutBetween(`fender_strut_r${side}`, [sgn * (L.deckW * 0.46), L.deckY, -0.14 * S], [sgn * (L.trackHalfW - L.tireW * 0.42), L.rWheel + L.rFender * 0.68, -0.18 * S], 0.012 * S, matTrim, { embed: 0.016 * S, parent: chassisPivot });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, 0], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${side}`, wPivot, {
            scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

        const hubCap = makeMesh(`hub_cap_${side}`, hubCapGeo, matChrome);
        hubCap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        hubCap.position.set(sgn * (L.tireW * 0.44), 0, 0);
        wPivot.add(hubCap);
    }
    fenderGeo.dispose();
    mudflapGeo.dispose();
    markerGeo.dispose();
    hubCapGeo.dispose();

    // ---- 3. Articulated Kickstand ----
    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [-0.14 * S, L.deckY - L.deckThick * 0.5 - 0.03 * S, 0.13 * S], {
        role: 'kickstand', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 78] }
    }));
    const ksBracket = makeMesh('kickstand_bracket', makeRoundedBox(0.044 * S, 0.036 * S, 0.056 * S, 0.006 * S, 1, 2.4), matTrim);
    chassisPivot.add(ksBracket);
    ksBracket.position.set(-0.14 * S, L.deckY - L.deckThick * 0.5 - 0.018 * S, 0.13 * S);

    const kickstandOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', { rot: [0.95, 0, 0] });
    const ksLeg = makeMesh('kickstand_leg', makeTaperedTube([[0, 0, 0], [-0.018 * S, -0.175 * S, 0.018 * S]], [0.011 * S, 0.009 * S], 8, 8), matChrome);
    const ksFoot = makeMesh('kickstand_foot_pad', makeRoundedBox(0.034 * S, 0.014 * S, 0.048 * S, 0.004 * S, 1, 2.4), matRubber);
    ksFoot.position.set(-0.018 * S, -0.180 * S, 0.022 * S);
    kickstandOffset.add(ksLeg, ksFoot);

    // ---- 4. LeanSteer Gimbal, Telescoping Mast, InfoKey Console & Handlebar ----
    const stemBaseFlange = makeMesh('stem_base_flange', makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.088 * S, 0.018 * S], [0.068 * S, 0.030 * S], [0, 0.030 * S]
    ], 16), matMast);
    stemBaseFlange.position.set(0, L.deckY + L.deckThick * 0.5 - 0.008 * S, L.stemZ);
    chassisPivot.add(stemBaseFlange);

    const steerPivot = markNamedPart(mountPivotAtLocal('steer_pivot', chassisPivot, [0, L.deckY + L.deckThick * 0.5 + 0.016 * S, L.stemZ], {
        role: 'lean_steer', order: 'YXZ', axes: ['z', 'x'], limitsDeg: { z: [-18, 18], x: [-12, 12] }
    }));
    const steerOffset = makeOffsetGroup(steerPivot, 'steer_offset', { rot: [L.leanPitchRad, 0, L.leanRollRad] });

    const mastTotalH = Math.max(0.62 * S, L.handleH - (L.deckY + L.deckThick * 0.5 + 0.016 * S));
    const lowerMastH = mastTotalH * 0.52;
    const upperMastH = mastTotalH - lowerMastH;

    const gimbalBoot = makeMesh('stem_gimbal_boot', makeLatheProfile([
        [0, 0], [0.064 * S, 0], [0.056 * S, 0.025 * S], [0.062 * S, 0.045 * S], [0.048 * S, 0.072 * S], [0.040 * S, 0.095 * S], [0, 0.095 * S]
    ], 14), matRubber);
    const lowerMast = markNamedPart(makeMesh('stem_lower_mast', bakeConvexEdgeHighlight(makeRoundedBox(L.rMast * 2.2, lowerMastH, L.rMast * 2.8, 0.014 * S, 2, sm, 0.88)), matBody));
    lowerMast.position.set(0, lowerMastH * 0.5 + 0.03 * S, 0);
    const clampCollar = makeMesh('stem_clamp_collar', makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.046 * S, 0.016 * S], [0.046 * S, 0.048 * S], [0.038 * S, 0.060 * S], [0, 0.060 * S]
    ], 14), matTrim);
    clampCollar.position.set(0, lowerMastH + 0.01 * S, 0);
    const clampLever = makeMesh('stem_clamp_lever', makeRoundedBox(0.018 * S, 0.054 * S, 0.026 * S, 0.005 * S, 1, 2.4), matCaliper);
    clampLever.position.set(0.046 * S, lowerMastH + 0.038 * S, -0.012 * S);
    clampLever.rotation.z = -0.22;

    const upperMast = markNamedPart(makeMesh('stem_upper_mast', bakeConvexEdgeHighlight(makeRoundedBox(L.rMast * 1.7, upperMastH + 0.04 * S, L.rMast * 2.0, 0.011 * S, 2, sm)), matMast));
    upperMast.position.set(0, lowerMastH + upperMastH * 0.5 + 0.01 * S, -0.006 * S);

    // Asymmetric hero details: coiled telemetry cable on right (-X), slim water-bottle cage on left (+X)
    const stemCable = makeMesh('stem_cable_r', makeTaperedTube([
        [-0.036 * S, 0.08 * S, -0.020 * S],
        [-0.052 * S, lowerMastH * 0.55, -0.032 * S],
        [-0.044 * S, lowerMastH + 0.04 * S, -0.028 * S],
        [-0.034 * S, mastTotalH - 0.06 * S, -0.018 * S]
    ], 0.0075 * S, 16, 6), matRubber);
    const bottleCage = makeMesh('stem_bottle_cage_l', makeRecessedPanel(0.066 * S, 0.145 * S, 0.068 * S, 0.010 * S, 0.045 * S, 0.004 * S, { upAxis: '+y' }), matTrim);
    bottleCage.position.set(0.064 * S, lowerMastH * 0.68, -0.010 * S);
    steerOffset.add(gimbalBoot, lowerMast, clampCollar, clampLever, upperMast, stemCable, bottleCage);

    // Front Headlight Pod & Rider-Facing InfoKey Dashboard Console
    const headY = mastTotalH - 0.03 * S;
    const stemHead = makeMesh('handlebar_stem_head', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.095 * S, 0.115 * S, 0.018 * S, 2, sm)), matTrim);
    stemHead.position.set(0, headY, -0.008 * S);
    const hlBezel = makeMesh('headlight_bezel', makeRecessedPanel(0.092 * S, 0.064 * S, 0.048 * S, 0.011 * S, 0.022 * S, 0.005 * S), matTrim);
    hlBezel.position.set(0, headY - 0.010 * S, 0.056 * S);
    const hlLens = makeMesh('headlight_lens', makeRoundedBox(0.068 * S, 0.040 * S, 0.016 * S, 0.006 * S, 1, 2.6), matLight, false);
    hlLens.position.set(0, headY - 0.010 * S, 0.076 * S);

    const dashBody = markNamedPart(makeMesh('dash_console_body', bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.072 * S, 0.036 * S, 0.008 * S, 2, sm)), matTrim));
    dashBody.position.set(0, headY + 0.046 * S, -0.052 * S);
    dashBody.rotation.x = 0.42;
    steerOffset.add(stemHead, hlBezel, hlLens, dashBody);

    mountSurfaceDecal('dash_screen_decal', dashBody, dashDecalMat, [0.112 * S, 0.052 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: steerOffset
    });

    // Swept Handlebar, Knurled Grips, Bar Ends & Asymmetric Controls
    const barPts = [
        [-L.handleW * 0.5, headY + 0.006 * S, -0.048 * S],
        [-L.handleW * 0.28, headY + 0.016 * S, -0.018 * S],
        [0, headY + 0.012 * S, -0.008 * S],
        [L.handleW * 0.28, headY + 0.016 * S, -0.018 * S],
        [L.handleW * 0.5, headY + 0.006 * S, -0.048 * S]
    ];
    const crossbar = markNamedPart(makeMesh('handlebar_crossbar', makeTaperedTube(barPts, 0.016 * S, 18, 10), matMast));
    steerOffset.add(crossbar);

    const gripGeo = makeLatheProfile([
        [0, 0], [L.rGrip * 1.06, 0], [L.rGrip * 0.96, 0.02 * S], [L.rGrip * 1.05, 0.075 * S], [L.rGrip * 0.95, 0.13 * S], [0, 0.13 * S]
    ], 14);
    const barEndGeo = makeLatheProfile([[0, 0], [L.rGrip * 0.96, 0], [L.rGrip * 0.88, 0.018 * S], [0, 0.024 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handgrip_${tag}`, gripGeo, matGrip);
        grip.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        grip.rotation.y = sgn > 0 ? -0.14 : 0.14;
        grip.position.set(sgn * (L.handleW * 0.28), headY + 0.011 * S, -0.026 * S);
        const barEnd = makeMesh(`bar_end_${tag}`, barEndGeo, matChrome);
        barEnd.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        barEnd.rotation.y = sgn > 0 ? -0.14 : 0.14;
        barEnd.position.set(sgn * (L.handleW * 0.51), headY + 0.006 * S, -0.049 * S);
        steerOffset.add(grip, barEnd);
    }
    gripGeo.dispose();
    barEndGeo.dispose();

    const hornBell = makeMesh('horn_bell_r', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.022 * S, 0.016 * S], [0.012 * S, 0.024 * S], [0, 0.024 * S]], 12), matChrome);
    hornBell.position.set(-0.135 * S, headY + 0.026 * S, -0.016 * S);
    const modeSwitch = makeMesh('mode_switch_l', makeRoundedBox(0.036 * S, 0.028 * S, 0.032 * S, 0.006 * S, 1, 2.4), matCaliper);
    modeSwitch.position.set(0.135 * S, headY + 0.018 * S, -0.020 * S);
    steerOffset.add(hornBell, modeSwitch);

    // ---- 5. Optional Front Hard-Shell Cargo Caddy (Structure Knob) ----
    if (hasCargoBag) {
        const bagY = mastTotalH * 0.64;
        const bagBracket = makeMesh('cargo_mount_bracket', makeRoundedBox(0.11 * S, 0.16 * S, 0.052 * S, 0.008 * S, 1, 2.4), matTrim);
        bagBracket.position.set(0, bagY, 0.048 * S);
        const bagBody = markNamedPart(makeMesh('cargo_bag_body', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.28 * S, 0.14 * S, 0.026 * S, 2, sm, 0.94)), matBag));
        bagBody.position.set(0, bagY, 0.132 * S);
        const bagLid = makeMesh('cargo_bag_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.272 * S, 0.056 * S, 0.152 * S, 0.018 * S, 2, sm)), matBody);
        bagLid.position.set(0, bagY + 0.138 * S, 0.132 * S);
        const bagClasp = makeMesh('cargo_clasp', makeRoundedBox(0.042 * S, 0.036 * S, 0.022 * S, 0.005 * S, 1, 2.4), matChrome);
        bagClasp.position.set(0, bagY + 0.112 * S, 0.208 * S);
        steerOffset.add(bagBracket, bagBody, bagLid, bagClasp);

        for (const sgn of [-1, 1]) {
            const strap = makeMesh(`cargo_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.25 * S, 0.152 * S, 0.005 * S, 1, 2.4), matTrim);
            strap.position.set(sgn * 0.075 * S, bagY + 0.01 * S, 0.132 * S);
            steerOffset.add(strap);
        }

        mountSurfaceDecal('cargo_badge_decal', bagBody, badgeDecalMat, [0.16 * S, 0.08 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: steerOffset
        });
    }

    // ---- 6. Sockets & Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.deckY + L.deckThick * 0.5 + 0.02 * S, -0.02 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('cargo_mount', steerOffset, [0, mastTotalH * 0.64, 0.08 * S], [0, 0, 0], {
        accepts: ['backpack', 'prop_small']
    });

    addAutoCollider(chassisPivot, { name: 'col_segway_base', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(steerOffset, { name: 'col_segway_column', type: 'box', parentNode: steerOffset, layer: 'vehicle' });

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
            wheelbase: Number((L.trackHalfW * 2).toFixed(4)),
            trackWidth: Number((L.trackHalfW * 2).toFixed(4))
        }
    });
}