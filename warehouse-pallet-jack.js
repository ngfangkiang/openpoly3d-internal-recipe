// Asset: warehouse_pallet_jack | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Manual hydraulic warehouse pallet jack with articulated steering turret, pumping tiller, telescoping plunger & prismatic lifting forks.
// Sub-archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'warehouse_pallet_jack',
    name: 'Warehouse Pallet Jack',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['material_handling', 'hydraulic_lift', 'steerable_tiller'],
    sceneTags: ['warehouse', 'pallet_jack', 'logistics', 'factory', 'machinery', 'hydraulic', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'logistics_orange', 'industrial_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        forkLength: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.35, step: 0.1 },
        hasLoadBackrest: { type: 'boolean', group: 'structure', default: true },
        liftHeight: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 0.12, step: 0.02 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Safety Yellow Standard', values: { colorway: 'safety_yellow', accentColor: '', forkLength: 1.15, hasLoadBackrest: true, liftHeight: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Short-Fork', values: { colorway: 'logistics_orange', accentColor: '', forkLength: 0.95, hasLoadBackrest: false, liftHeight: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Long-Fork Raised', values: { colorway: 'industrial_blue', accentColor: '', forkLength: 1.35, hasLoadBackrest: true, liftHeight: 0.12, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Active', values: { colorway: 'safety_yellow', accentColor: '#00E5FF', forkLength: 1.15, hasLoadBackrest: true, liftHeight: 0.06, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Back Express Lift', values: { colorway: 'logistics_orange', accentColor: '#FF9E2C', forkLength: 1.25, hasLoadBackrest: false, liftHeight: 0.08, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['warehouse_wooden_pallet', 'warehouse_storage_rack', 'factory_scissor_lift', 'factory_forklift_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'logistics_orange', 'industrial_blue'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const forkLength = clamp(options.forkLength, 0.95, 1.35, 1.15);
    const hasLoadBackrest = options.hasLoadBackrest !== undefined ? Boolean(options.hasLoadBackrest) : true;
    const liftHeight = clamp(options.liftHeight, 0.0, 0.12, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, forkLength, hasLoadBackrest, liftHeight, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        safety_yellow: { paint: '#E8A825', cast: '#333A44', poly: '#C84B31', beacon: '#FF9E2C', stripeBg: '#E8A825', stripeInk: '#1A1E24' },
        logistics_orange: { paint: '#DF5A28', cast: '#2E343D', poly: '#D49A2A', beacon: '#00E5FF', stripeBg: '#DF5A28', stripeInk: '#1A1E24' },
        industrial_blue: { paint: '#2A63A8', cast: '#323942', poly: '#D9534F', beacon: '#3FB950', stripeBg: '#2A63A8', stripeInk: '#EEF5FB' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        forkLen: forkLength * S,
        forkW: 0.165 * S,
        forkH: 0.052 * S,
        forkSpreadX: 0.255 * S,
        forkBaseBotY: 0.036 * S,
        liftY: liftHeight * S,
        zShoulder: -0.44 * S,
        zForkStart: -0.40 * S,
        zForkTip: -0.40 * S + forkLength * S,
        zPump: -0.63 * S,
        rSteerWheel: 0.095 * S,
        steerWheelW: 0.054 * S,
        steerHalfX: 0.086 * S,
        rLoadWheel: 0.040 * S,
        loadWheelW: 0.068 * S,
        rEntryRoller: 0.022 * S,
        rPump: 0.064 * S,
        rRam: 0.028 * S,
        tillerHingeY: 0.255 * S,
        tillerLen: 0.86 * S,
        tillerRestRad: 0.28 + (liftHeight / 0.12) * 0.22,
        backrestH: 0.56 * S,
        hasLoadBackrest
    });

    const matPaint = makeMat('mat_jack_paint', 'primary_surface', {
        color: pal.paint, roughness: 0.34, metalness: 0.18, hdrClearcoat: 0.48,
        weathering: roleProfile.weatheringPreset, microKind: 'panel_lines'
    });
    const matCast = makeMat('mat_jack_cast', 'metal_hardware', {
        color: pal.cast, roughness: 0.46, metalness: 0.50, hdrMetalness: 0.82,
        weathering: roleProfile.weatheringPreset, microKind: 'metal'
    });
    const matChrome = makeMat('mat_jack_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matPoly = makeMat('mat_jack_poly', 'secondary_trim', {
        color: pal.poly, roughness: 0.72, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matHub = makeMat('mat_jack_hub', 'metal_hardware', {
        color: '#8E98A4', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_jack_rubber', 'secondary_trim', {
        color: '#20242B', roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_jack_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBeacon = makeMat('mat_jack_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCapacityDecal = makeCanvasDecal('mat_jack_capacity_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripeBg;
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 20, 0);
            ctx2d.lineTo(i - 16, 46); ctx2d.lineTo(i - 36, 46);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 68px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('2500 KG', w * 0.5, 134, w - 40);
        ctx2d.fillStyle = '#E8A825';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('MAX HYDRAULIC LOAD', w * 0.5, 186, w - 44);
        ctx2d.strokeStyle = '#E8A825';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
    }, { width: 512, height: 256, roughness: 0.42 });

    const matGaugeDecal = makeCanvasDecal('mat_jack_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.85, Math.PI * 1.65); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 1.68, Math.PI * 2.15); ctx2d.stroke();
        ctx2d.strokeStyle = beaconHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.18,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matSerialDecal = makeCanvasDecal('mat_jack_serial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#C8D1DC';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#242933';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#1C212A';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OP3D-PJ25', w * 0.5, 58, w - 32);
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('CE · ISO 3691', w * 0.5, 98, w - 32);
    }, { width: 256, height: 128, roughness: 0.36 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_jack_paint) matByName.mat_jack_paint.color.set(p.paint);
        if (matByName.mat_jack_cast) matByName.mat_jack_cast.color.set(p.cast);
        if (matByName.mat_jack_poly) matByName.mat_jack_poly.color.set(p.poly);
        if (matByName.mat_jack_beacon) {
            matByName.mat_jack_beacon.color.set(b);
            setDayEmissive(matByName.mat_jack_beacon, b, 0.28);
            setNightEmissive(matByName.mat_jack_beacon, b, 1.55);
        }
        if (matByName.mat_jack_gauge_decal) {
            setDayEmissive(matByName.mat_jack_gauge_decal, b, 0.22);
            setNightEmissive(matByName.mat_jack_gauge_decal, b, 1.15);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // --- 1. Prismatic Fork Lift Assembly (Lifts Vertically via liftHeight) ---
    const forkLiftPivot = markNamedPart(mountPivotAtLocal('fork_lift_pivot', chassisPivot, [0, 0, 0], {
        role: 'hydraulic_fork_lift', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, 0.12 * S] }, defaultOpenRatio: Number((liftHeight / 0.12).toFixed(3))
    }));
    const forkLiftOffset = makeOffsetGroup(forkLiftPivot, 'fork_lift_offset', { pos: [0, L.liftY, 0] });

    const shoulderApron = markNamedPart(makeMesh('jack_shoulder_apron', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.34 * S, 0.14 * S, 0.022 * S, 2, 2.45)), matPaint));
    shoulderApron.position.set(0, L.forkBaseBotY + 0.20 * S, L.zShoulder);
    forkLiftOffset.add(shoulderApron);

    const topCapBar = makeMesh('jack_shoulder_top_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.056 * S, 0.18 * S, 0.016 * S, 2, 2.5)), matCast);
    topCapBar.position.set(0, L.forkBaseBotY + 0.385 * S, L.zShoulder - 0.055 * S);
    forkLiftOffset.add(topCapBar);

    mountSurfaceDecal('jack_capacity_stencil', shoulderApron, matCapacityDecal, [0.36 * S, 0.18 * S], {
        face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.005 * S, parent: forkLiftOffset
    });

    const beaconBase = makeMesh('jack_beacon_base', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.022 * S], [0.026 * S, 0.032 * S], [0, 0.032 * S]], 12), matCast);
    beaconBase.position.set(0.24 * S, L.forkBaseBotY + 0.368 * S, L.zShoulder);
    const beaconDome = makeMesh('jack_status_beacon', new THREE.SphereGeometry(0.028 * S, 12, 8), matBeacon, false);
    beaconDome.position.set(0.24 * S, L.forkBaseBotY + 0.405 * S, L.zShoulder);
    forkLiftOffset.add(beaconBase, beaconDome);

    const forkBodyLen = L.forkLen - 0.13 * S;
    const forkTipLen = 0.14 * S;
    const forkTipPts = [[0, 0], [forkTipLen, 0.010 * S], [forkTipLen, 0.028 * S], [0, L.forkH]];
    const forkTipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(forkTipPts, L.forkW - 0.008 * S, 0.007 * S, { axis: 'x', bevelSegments: 1 }));
    const gussetPts = [[0, 0], [0.16 * S, 0], [0.02 * S, 0.24 * S], [0, 0.24 * S]];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.028 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }));
    const entryRollerGeo = makeLatheProfile([[0, -0.026 * S], [L.rEntryRoller, -0.026 * S], [L.rEntryRoller, 0.026 * S], [0, 0.026 * S]], 12);
    entryRollerGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.forkSpreadX;

        const forkBlade = markNamedPart(makeMesh(`jack_fork_blade_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.forkW, L.forkH, forkBodyLen, 0.012 * S, 2, 2.55)), matPaint));
        forkBlade.position.set(fx, L.forkBaseBotY + L.forkH * 0.5, L.zForkStart + forkBodyLen * 0.5);
        forkLiftOffset.add(forkBlade);

        const forkTip = makeMesh(`jack_fork_tip_${tag}`, forkTipGeo, matPaint);
        forkTip.position.set(fx, L.forkBaseBotY, L.zForkStart + forkBodyLen - 0.008 * S);
        forkLiftOffset.add(forkTip);

        const forkRail = makeMesh(`jack_fork_reinforce_${tag}`, makeRoundedBox(0.032 * S, 0.016 * S, forkBodyLen * 0.88, 0.005 * S, 1, 2.6), matCast);
        forkRail.position.set(fx, L.forkBaseBotY + L.forkH + 0.005 * S, L.zForkStart + forkBodyLen * 0.48);
        forkLiftOffset.add(forkRail);

        const gusset = makeMesh(`jack_shoulder_gusset_${tag}`, gussetGeo, matPaint);
        gusset.position.set(fx + sgn * (L.forkW * 0.36), L.forkBaseBotY + L.forkH - 0.008 * S, L.zShoulder + 0.055 * S);
        forkLiftOffset.add(gusset);

        const entryRoller = makeMesh(`jack_entry_roller_${tag}`, entryRollerGeo, matRubber);
        entryRoller.position.set(fx, L.forkBaseBotY - 0.004 * S, L.zForkTip - 0.036 * S);
        forkLiftOffset.add(entryRoller);
    }
    forkTipGeo.dispose();
    gussetGeo.dispose();
    entryRollerGeo.dispose();

    // --- 2. Optional Load Backrest Guard (Structure Knob) ---
    if (L.hasLoadBackrest) {
        const brBaseY = L.forkBaseBotY + 0.34 * S;
        const brZ = L.zShoulder + 0.025 * S;
        const postGeo = makeRoundedBox(0.038 * S, L.backrestH, 0.038 * S, 0.009 * S, 2, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`jack_backrest_post_${tag}`, postGeo, matCast));
            post.position.set(sgn * 0.31 * S, brBaseY + L.backrestH * 0.5 - 0.015 * S, brZ);
            forkLiftOffset.add(post);
        }
        postGeo.dispose();

        const topBar = makeMesh('jack_backrest_top_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.040 * S, 0.042 * S, 0.010 * S, 2, 2.5)), matCast);
        topBar.position.set(0, brBaseY + L.backrestH - 0.018 * S, brZ);
        forkLiftOffset.add(topBar);

        const slatGeo = makeRoundedBox(0.60 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.6);
        for (let r = 0; r < 3; r++) {
            const slat = makeMesh(`jack_backrest_rail_${r + 1}`, slatGeo, matPaint);
            slat.position.set(0, brBaseY + 0.12 * S + r * 0.145 * S, brZ);
            forkLiftOffset.add(slat);
        }
        slatGeo.dispose();
    }

    // --- 3. Front Tandem Load Rollers & Under-Fork Linkage (Grounded at y = 0) ---
    const loadTireGeo = makeLatheProfile([
        [0, -L.loadWheelW * 0.5], [L.rLoadWheel * 0.92, -L.loadWheelW * 0.5],
        [L.rLoadWheel, -L.loadWheelW * 0.38], [L.rLoadWheel, L.loadWheelW * 0.38],
        [L.rLoadWheel * 0.92, L.loadWheelW * 0.5], [0, L.loadWheelW * 0.5]
    ], 16);
    loadTireGeo.rotateZ(Math.PI * 0.5);
    const loadHubGeo = makeLatheProfile([[0, -L.loadWheelW * 0.54], [L.rLoadWheel * 0.48, -L.loadWheelW * 0.54], [L.rLoadWheel * 0.48, L.loadWheelW * 0.54], [0, L.loadWheelW * 0.54]], 12);
    loadHubGeo.rotateZ(Math.PI * 0.5);

    const zLoadFront = L.zForkTip - 0.17 * S;
    const zLoadRear = L.zForkTip - 0.285 * S;
    const rockerGeo = makeRoundedBox(0.115 * S, 0.032 * S, 0.16 * S, 0.008 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.forkSpreadX;

        const rocker = makeMesh(`jack_load_rocker_${tag}`, rockerGeo, matCast);
        rocker.position.set(fx, L.rLoadWheel + 0.018 * S, (zLoadFront + zLoadRear) * 0.5);
        chassisPivot.add(rocker);

        makeStrutBetween(`jack_pushrod_${tag}`, [fx, L.rLoadWheel + 0.018 * S, zLoadRear], [fx, L.forkBaseBotY + 0.02 * S, L.zShoulder], 0.014 * S, matCast, { embed: 0.015 * S, parent: chassisPivot });
        makeStrutBetween(`jack_lift_link_${tag}`, [fx, L.rLoadWheel + 0.024 * S, (zLoadFront + zLoadRear) * 0.5], [fx, L.forkBaseBotY + L.liftY + 0.014 * S, (zLoadFront + zLoadRear) * 0.5], 0.016 * S, matChrome, { embed: 0.012 * S, parent: chassisPivot });

        for (const [rIdx, rz] of [['f', zLoadFront], ['b', zLoadRear]]) {
            const lrPivot = mountPivotAtLocal(`wheel_load_${rIdx}${tag}_pivot`, chassisPivot, [fx, L.rLoadWheel, rz], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            lrPivot.add(makeMesh(`jack_load_tire_${rIdx}${tag}`, loadTireGeo, matPoly));
            lrPivot.add(makeMesh(`jack_load_hub_${rIdx}${tag}`, loadHubGeo, matHub));
        }
    }
    loadTireGeo.dispose();
    loadHubGeo.dispose();
    rockerGeo.dispose();

    // --- 4. Hydraulic Pump Assembly & Steering Turret (`turret_yaw_pivot`) ---
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, 0, L.zPump], {
        role: 'steering_turret', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-85, 85] }
    }));

    const pumpBlock = markNamedPart(makeMesh('jack_pump_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.16 * S, 0.18 * S, 0.024 * S, 2, 2.45)), matCast));
    pumpBlock.position.set(0, 0.19 * S, 0);
    turretYawPivot.add(pumpBlock);

    mountSurfaceDecal('jack_serial_plate', pumpBlock, matSerialDecal, [0.13 * S, 0.065 * S], {
        face: '-z', offsetUV: [0, 0.01 * S], surfaceOffset: 0.0045 * S, parent: turretYawPivot
    });

    const cylGeo = makeLatheProfile([
        [0, 0], [L.rPump * 1.12, 0], [L.rPump * 1.12, 0.028 * S],
        [L.rPump, 0.036 * S], [L.rPump, 0.24 * S], [L.rPump * 0.84, 0.26 * S], [0, 0.26 * S]
    ], 18);
    const pumpCyl = markNamedPart(makeMesh('jack_hydraulic_cylinder', cylGeo, matCast));
    pumpCyl.position.set(0, 0.20 * S, 0.045 * S);
    turretYawPivot.add(pumpCyl);
    cylGeo.dispose();

    const ramHeight = 0.16 * S + L.liftY;
    const ramGeo = makeLatheProfile([[0, 0], [L.rRam, 0], [L.rRam, ramHeight], [0, ramHeight]], 14);
    const liftRam = markNamedPart(makeMesh('jack_hydraulic_ram', ramGeo, matChrome));
    liftRam.position.set(0, 0.40 * S, 0.045 * S);
    turretYawPivot.add(liftRam);
    ramGeo.dispose();

    const sealGeo = makeLatheProfile([[0, 0], [L.rRam * 1.48, 0], [L.rRam * 1.48, 0.022 * S], [L.rRam * 1.24, 0.032 * S], [0, 0.032 * S]], 14);
    const ramSeal = makeMesh('jack_ram_wiper_seal', sealGeo, matBrass);
    ramSeal.position.set(0, 0.44 * S, 0.045 * S);
    turretYawPivot.add(ramSeal);
    sealGeo.dispose();

    const thrustBridge = makeMesh('jack_thrust_bridge', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.055 * S, 0.15 * S, 0.014 * S, 2, 2.5)), matCast);
    thrustBridge.position.set(0, 0.42 * S + L.liftY, 0.105 * S);
    turretYawPivot.add(thrustBridge);

    // Side Hydraulic Pressure Gauge (Asymmetric Focal Detail on +X Side)
    const gaugePodGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.056 * S, 0.014 * S], [0.056 * S, 0.042 * S], [0.048 * S, 0.046 * S], [0, 0.046 * S]], 16);
    gaugePodGeo.rotateZ(-Math.PI * 0.5);
    const gaugePod = makeMesh('jack_pressure_gauge_housing', gaugePodGeo, matBrass);
    gaugePod.position.set(0.095 * S, 0.25 * S, 0.02 * S);
    turretYawPivot.add(gaugePod);
    gaugePodGeo.dispose();

    mountSurfaceDecal('jack_pressure_gauge_face', gaugePod, matGaugeDecal, [0.082 * S, 0.082 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYawPivot
    });

    // Asymmetric Foot-Release Pedal on -X Side
    const pedalArm = makeStrutBetween('jack_release_pedal_arm', [-0.085 * S, 0.145 * S, -0.02 * S], [-0.175 * S, 0.115 * S, -0.03 * S], 0.013 * S, matChrome, { embed: 0.014 * S, parent: turretYawPivot });
    const pedalPad = makeMesh('jack_release_pedal_pad', makeRoundedBox(0.055 * S, 0.018 * S, 0.075 * S, 0.006 * S, 1, 2.6), matRubber);
    pedalPad.position.set(-0.185 * S, 0.118 * S, -0.03 * S);
    turretYawPivot.add(pedalArm, pedalPad);

    // Twin Rear Steer Wheels (Grounded at y = 0)
    const steerYoke = makeMesh('jack_steer_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.11 * S, 0.016 * S, 2, 2.5)), matCast);
    steerYoke.position.set(0, L.rSteerWheel + 0.035 * S, 0);
    turretYawPivot.add(steerYoke);
    makeStrutBetween('jack_steer_axle', [-L.steerHalfX - 0.025 * S, L.rSteerWheel, 0], [L.steerHalfX + 0.025 * S, L.rSteerWheel, 0], 0.018 * S, matChrome, { embed: 0.01 * S, parent: turretYawPivot });

    const steerTireGeo = makeLatheProfile([
        [0, -L.steerWheelW * 0.5], [L.rSteerWheel * 0.90, -L.steerWheelW * 0.5],
        [L.rSteerWheel, -L.steerWheelW * 0.36], [L.rSteerWheel, L.steerWheelW * 0.36],
        [L.rSteerWheel * 0.90, L.steerWheelW * 0.5], [0, L.steerWheelW * 0.5]
    ], 18);
    steerTireGeo.rotateZ(Math.PI * 0.5);
    const steerHubGeo = makeLatheProfile([
        [0, -L.steerWheelW * 0.54], [L.rSteerWheel * 0.58, -L.steerWheelW * 0.54],
        [L.rSteerWheel * 0.58, L.steerWheelW * 0.54], [0, L.steerWheelW * 0.54]
    ], 14);
    steerHubGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const swPivot = markNamedPart(mountPivotAtLocal(`wheel_steer_${tag}_pivot`, turretYawPivot, [sgn * L.steerHalfX, L.rSteerWheel, 0], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        swPivot.add(makeMesh(`jack_steer_tire_${tag}`, steerTireGeo, matPoly));
        swPivot.add(makeMesh(`jack_steer_hub_${tag}`, steerHubGeo, matHub));
    }
    steerTireGeo.dispose();
    steerHubGeo.dispose();

    // --- 5. Hinged Tiller Handlebar & Telescoping Pump Plunger ---
    const tillerPivot = markNamedPart(mountPivotAtLocal('tiller_pivot', turretYawPivot, [0, L.tillerHingeY, -0.055 * S], {
        role: 'pump_tiller_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-72, 0] }
    }));
    const tillerOffset = makeOffsetGroup(tillerPivot, 'tiller_offset', { rot: [-L.tillerRestRad, 0, 0] });

    const clevisBase = makeMesh('jack_tiller_clevis', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.11 * S, 0.082 * S, 0.016 * S, 2, 2.5)), matCast);
    clevisBase.position.set(0, 0.042 * S, 0);
    tillerOffset.add(clevisBase);

    const hingePinGeo = makeLatheProfile([[0, -0.072 * S], [0.016 * S, -0.072 * S], [0.016 * S, 0.072 * S], [0, 0.072 * S]], 10);
    hingePinGeo.rotateZ(Math.PI * 0.5);
    tillerOffset.add(makeMesh('jack_tiller_hinge_pin', hingePinGeo, matChrome));
    hingePinGeo.dispose();

    const shaftGeo = makeTaperedTube([[0, 0.075 * S, 0], [0, L.tillerLen * 0.52, -0.012 * S], [0, L.tillerLen, -0.025 * S]], [0.032 * S, 0.026 * S, 0.022 * S], 12, 12, { capEnds: true });
    tillerOffset.add(markNamedPart(makeMesh('jack_tiller_shaft', shaftGeo, matPaint)));
    shaftGeo.dispose();

    const collarGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.055 * S], [0.030 * S, 0.070 * S], [0, 0.070 * S]], 12);
    const gripCollar = makeMesh('jack_tiller_collar', collarGeo, matCast);
    gripCollar.position.set(0, L.tillerLen - 0.02 * S, -0.025 * S);
    tillerOffset.add(gripCollar);
    collarGeo.dispose();

    // Sculpted Ergonomic D-Loop Handle
    const dLoopPts = [
        [0, L.tillerLen + 0.025 * S, -0.025 * S],
        [0.125 * S, L.tillerLen + 0.055 * S, -0.025 * S],
        [0.145 * S, L.tillerLen + 0.145 * S, -0.025 * S],
        [0.105 * S, L.tillerLen + 0.195 * S, -0.025 * S],
        [0, L.tillerLen + 0.200 * S, -0.025 * S],
        [-0.105 * S, L.tillerLen + 0.195 * S, -0.025 * S],
        [-0.145 * S, L.tillerLen + 0.145 * S, -0.025 * S],
        [-0.125 * S, L.tillerLen + 0.055 * S, -0.025 * S],
        [0, L.tillerLen + 0.025 * S, -0.025 * S]
    ];
    const dLoopGeo = makeTaperedTube(dLoopPts, 0.019 * S, 28, 10, { closed: true });
    tillerOffset.add(markNamedPart(makeMesh('jack_tiller_dloop', dLoopGeo, matRubber)));
    dLoopGeo.dispose();

    const gripSleeveGeo = makeLatheProfile([[0, -0.105 * S], [0.023 * S, -0.105 * S], [0.024 * S, 0], [0.023 * S, 0.105 * S], [0, 0.105 * S]], 12);
    gripSleeveGeo.rotateZ(Math.PI * 0.5);
    const gripSleeve = makeMesh('jack_tiller_top_grip', gripSleeveGeo, matRubber);
    gripSleeve.position.set(0, L.tillerLen + 0.200 * S, -0.025 * S);
    tillerOffset.add(gripSleeve);
    gripSleeveGeo.dispose();

    // 3-Position Hydraulic Release Trigger Lever Inside D-Loop
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', tillerOffset, [0, L.tillerLen + 0.088 * S, -0.025 * S], {
        role: 'release_trigger', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 18] }
    }));
    const triggerBar = makeMesh('jack_release_trigger', makeRoundedBox(0.115 * S, 0.022 * S, 0.026 * S, 0.007 * S, 1, 2.5), matPaint);
    triggerBar.position.set(0, 0.048 * S, 0.012 * S);
    const triggerStem = makeStrutBetween('jack_trigger_stem', [0, 0, 0], [0, 0.048 * S, 0.010 * S], 0.009 * S, matChrome, { embed: 0.008 * S, parent: leverPivot });
    leverPivot.add(triggerBar, triggerStem);

    // Coupled Hydraulic Pump Plunger (`look_at_pair`) bridging turret pump block <-> tiller clevis
    buildTelescopingPiston(
        'pump_plunger',
        turretYawPivot, [0, 0.205 * S, 0.018 * S],
        tillerOffset, [0, 0.095 * S, 0.048 * S],
        [0.020 * S, 0.013 * S],
        { cylinder: matCast, rod: matChrome },
        { embed: 0.012 * S, maxStrokeRatio: 1.9 }
    );

    // --- 6. Standard Sockets & Analytical Colliders ---
    addSocket('top_stack', forkLiftOffset, [0, L.forkBaseBotY + L.forkH, L.zForkStart + L.forkLen * 0.48], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('port_a', turretYawPivot, [0, 0.24 * S, -0.095 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(forkLiftOffset, { name: 'col_pallet_forks', type: 'box', parentNode: forkLiftOffset, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_pump_tiller', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}