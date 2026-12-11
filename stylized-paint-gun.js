// Asset: stylized_paint_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi HVLP spray paint gun with gravity/siphon feed, reciprocating needle slide, hinged trigger & pressure gauge.
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)

export const meta = {
    id: 'stylized_paint_gun',
    name: 'Stylized Spray Paint Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'tool_sprayer', 'energy_core'],
    sceneTags: ['paint_gun', 'sprayer', 'tool', 'weapon', 'workshop', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        paintTheme: { type: 'select', group: 'style', default: 'electric_cyan', options: ['electric_cyan', 'racing_red', 'safety_amber', 'neon_lime'] },
        barrelLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.34, step: 0.04 },
        tankCapacity: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.11 },
        feedType: { type: 'select', group: 'structure', default: 'gravity_top', options: ['gravity_top', 'siphon_bottom'] },
        hasPressureGauge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro HVLP Gravity', values: { paintTheme: 'electric_cyan', barrelLength: 0.24, tankCapacity: 1.0, feedType: 'gravity_top', hasPressureGauge: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Detail Mini Sprayer', values: { paintTheme: 'safety_amber', barrelLength: 0.18, tankCapacity: 0.75, feedType: 'gravity_top', hasPressureGauge: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Jumbo Industrial', values: { paintTheme: 'racing_red', barrelLength: 0.34, tankCapacity: 1.30, feedType: 'gravity_top', hasPressureGauge: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'UV Glow Coat', values: { paintTheme: 'neon_lime', barrelLength: 0.26, tankCapacity: 1.05, feedType: 'gravity_top', hasPressureGauge: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Siphon Canister Gun', values: { paintTheme: 'racing_red', barrelLength: 0.28, tankCapacity: 1.15, feedType: 'siphon_bottom', hasPressureGauge: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['air_compressor_cart', 'paint_bucket_stack', 'workshop_spray_booth', 'protective_respirator_mask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const paintTheme = pick(options.paintTheme, ['electric_cyan', 'racing_red', 'safety_amber', 'neon_lime'], 'electric_cyan');
    const barrelLength = clamp(options.barrelLength, 0.18, 0.34, 0.24);
    const tankCapacity = clamp(options.tankCapacity, 0.75, 1.30, 1.0);
    const feedType = pick(options.feedType, ['gravity_top', 'siphon_bottom'], 'gravity_top');
    const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ paintTheme, barrelLength, tankCapacity, feedType, hasPressureGauge, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        electric_cyan: { body: '#DCE4EC', paint: '#18B8E8', glow: '#00E5FF', dark: '#323944', steel: '#B8C4D0', brass: '#D4A24C', grip: '#2D323B' },
        racing_red: { body: '#E6E2DC', paint: '#D63848', glow: '#FF4B5C', dark: '#30343C', steel: '#BDC8D4', brass: '#D6A44E', grip: '#2A2D34' },
        safety_amber: { body: '#CFD6DE', paint: '#E89224', glow: '#FFB038', dark: '#2E343D', steel: '#B4C0CC', brass: '#CC9A42', grip: '#2B3038' },
        neon_lime: { body: '#D4DCE4', paint: '#58C43A', glow: '#78FF4A', dark: '#2A3038', steel: '#BAC6D2', brass: '#CFA04A', grip: '#262B32' }
    };
    const pal = PALETTES[paintTheme] || PALETTES.electric_cyan;

    const L = strictLayout({
        S,
        gripH: 0.165 * S,
        gripW: 0.044 * S,
        gripD: 0.056 * S,
        receiverW: 0.068 * S,
        receiverH: 0.098 * S,
        receiverZRear: -0.072 * S,
        receiverZFront: 0.108 * S,
        receiverY: 0.118 * S,
        barrelY: 0.130 * S,
        barrelLen: barrelLength * S,
        rBarrel: 0.024 * S,
        rNozzle: 0.032 * S,
        muzzleZ: 0.108 * S + barrelLength * S + 0.036 * S,
        rTank: 0.058 * S * Math.sqrt(tankCapacity),
        tankH: 0.145 * S * tankCapacity,
        rGauge: 0.034 * S,
        rKnob: 0.019 * S,
        recoilStroke: 0.022 * S
    });

    const matBody = makeMat('mat_pg_body', 'primary_surface', { color: pal.body, roughness: 0.44, metalness: 0.16, weathering: roleProfile.weatheringPreset });
    const matDark = makeMat('mat_pg_dark', 'metal_hardware', { color: pal.dark, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.80 });
    const matSteel = makeMat('mat_pg_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_pg_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matGrip = makeMat('mat_pg_grip', 'secondary_trim', { color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip' });
    const matPaint = makeMat('mat_pg_paint', 'cloth_accent', { color: pal.paint, roughness: 0.18, metalness: 0.08 });
    const matGlass = makeMat('mat_pg_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_pg_core', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.30, nightEmissive: pal.glow, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const gaugeDecalMat = makeCanvasDecal('mat_pg_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx2d.fillStyle = '#F7F4EC';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.lineWidth = 10;
        ctx2d.strokeStyle = '#2B313A';
        ctx2d.stroke();
        ctx2d.lineWidth = 14;
        ctx2d.strokeStyle = '#28A86B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.74, Math.PI * 0.75, Math.PI * 1.55);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#D93B48';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.74, Math.PI * 1.55, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#242930';
        ctx2d.lineWidth = 5;
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * (0.75 + (i / 8) * 1.40);
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r * 0.56, cy + Math.sin(ang) * r * 0.56);
            ctx2d.lineTo(cx + Math.cos(ang) * r * 0.80, cy + Math.sin(ang) * r * 0.80);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#D63848';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + Math.cos(Math.PI * 1.42) * r * 0.66, cy + Math.sin(Math.PI * 1.42) * r * 0.66);
        ctx2d.stroke();
        ctx2d.fillStyle = '#2B313A';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + r * 0.52, r * 0.9);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: '#FFF2CC', nightEmissiveIntensity: 0.65
    });

    const badgeDecalMat = makeCanvasDecal('mat_pg_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A3038';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.paint;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.paint;
        ctx2d.fillRect(22, 22, w - 44, 34);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HVLP-01', w * 0.5, h * 0.62, w - 44);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('2.5 BAR PRO', w * 0.5, h * 0.84, w - 44);
    }, { width: 256, height: 160, roughness: 0.30, metalness: 0.20, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.paintTheme] || PALETTES.electric_cyan;
        if (matByName.mat_pg_body) matByName.mat_pg_body.color.set(p.body);
        if (matByName.mat_pg_paint) matByName.mat_pg_paint.color.set(p.paint);
        if (matByName.mat_pg_core) {
            matByName.mat_pg_core.color.set(p.glow);
            setDayEmissive(matByName.mat_pg_core, p.glow, 0.30);
            setNightEmissive(matByName.mat_pg_core, p.glow, 1.50);
        }
        if (matByName.mat_pg_gauge_dial) {
            setDayEmissive(matByName.mat_pg_gauge_dial, '#000000', 0.0);
            setNightEmissive(matByName.mat_pg_gauge_dial, '#FFF2CC', 0.65);
        }
    });

    // 1. Ergonomic Pistol Grip (locked around [0, 0, 0]) & Pneumatic Air Inlet Base
    const gripProfilePts = [
        [-0.032 * S, -0.090 * S], [0.022 * S, -0.090 * S],
        [0.034 * S, -0.032 * S], [0.028 * S, 0.025 * S],
        [0.036 * S, 0.088 * S], [-0.022 * S, 0.088 * S],
        [-0.034 * S, 0.022 * S], [-0.038 * S, -0.038 * S]
    ];
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gripProfilePts, L.gripW, 0.010 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.10);
    const gripMesh = markNamedPart(makeMesh('paintgun_grip', gripGeo, matGrip));
    gripMesh.position.set(0, 0.0, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 0.62, 0.145 * S, 0.022 * S, 0.008 * S, 2, 2.4));
    const gripSpine = makeMesh('paintgun_grip_backstrap', gripSpineGeo, matBody);
    gripSpine.position.set(0, -0.002 * S, -0.028 * S);
    gripSpine.rotation.x = 0.06;
    animGroup.add(gripSpine);
    gripSpineGeo.dispose();

    const gripHeelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.18, 0.026 * S, L.gripD * 1.16, 0.008 * S, 2, 2.4));
    const gripHeel = markNamedPart(makeMesh('paintgun_grip_heel', gripHeelGeo, matDark));
    gripHeel.position.set(0, -0.088 * S, -0.004 * S);
    animGroup.add(gripHeel);
    gripHeelGeo.dispose();

    const couplerGeo = makeLatheProfile([
        [0, -0.042 * S], [0.012 * S, -0.042 * S], [0.012 * S, -0.030 * S],
        [0.016 * S, -0.028 * S], [0.016 * S, -0.014 * S], [0.020 * S, -0.010 * S],
        [0.020 * S, 0.006 * S], [0, 0.006 * S]
    ], 16);
    const airCoupler = markNamedPart(makeMesh('paintgun_air_coupler', couplerGeo, matBrass));
    airCoupler.position.set(0, -0.098 * S, -0.004 * S);
    animGroup.add(airCoupler);
    couplerGeo.dispose();

    // 2. Main Die-Cast Receiver Body & Recessed Side Flanks
    const recLen = L.receiverZFront - L.receiverZRear;
    const recMidZ = (L.receiverZFront + L.receiverZRear) * 0.5;
    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, recLen, 0.014 * S, 2, 2.45), 0.14);
    const receiverMesh = markNamedPart(makeMesh('paintgun_receiver', receiverGeo, matBody));
    receiverMesh.position.set(0, L.receiverY, recMidZ);
    animGroup.add(receiverMesh);
    receiverGeo.dispose();

    const upperBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.78, 0.026 * S, recLen * 0.86, 0.009 * S, 2, 2.4), 0.12);
    const upperBridge = makeMesh('paintgun_top_spine', upperBridgeGeo, matDark);
    upperBridge.position.set(0, L.receiverY + L.receiverH * 0.48, recMidZ);
    animGroup.add(upperBridge);
    upperBridgeGeo.dispose();

    const accentStripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 1.04, 0.018 * S, recLen * 0.68, 0.006 * S, 2, 2.4), 0.10);
    const accentStripe = makeMesh('paintgun_accent_stripe', accentStripeGeo, matPaint);
    accentStripe.position.set(0, L.receiverY + 0.024 * S, recMidZ + 0.008 * S);
    animGroup.add(accentStripe);
    accentStripeGeo.dispose();

    for (const sx of [-1, 1]) {
        const panelFace = sx > 0 ? '+x' : '-x';
        const flankGeo = makeRecessedPanel(0.012 * S, 0.044 * S, 0.095 * S, 0.008 * S, 0.005 * S, 0.003 * S, { upAxis: panelFace });
        const flank = makeMesh(`paintgun_flank_${sx > 0 ? 'l' : 'r'}`, flankGeo, matDark);
        flank.position.set(sx * (L.receiverW * 0.50 + 0.002 * S), L.receiverY - 0.010 * S, recMidZ + 0.005 * S);
        animGroup.add(flank);
        flankGeo.dispose();
    }

    mountSurfaceDecal('paintgun_spec_badge', receiverMesh, badgeDecalMat, [0.072 * S, 0.042 * S], {
        face: '-x', offsetUV: [0.005 * S, -0.010 * S], surfaceOffset: 0.010 * S, parent: animGroup
    });

    // Hanger hook loop at rear top of receiver
    const hookGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 8, 14, Math.PI * 1.35);
    const hangerHook = makeMesh('paintgun_hanger_hook', hookGeo, matSteel);
    hangerHook.position.set(0, L.receiverY + L.receiverH * 0.56, L.receiverZRear + 0.012 * S);
    hangerHook.rotation.y = Math.PI * 0.5;
    hangerHook.rotation.z = 0.35;
    animGroup.add(hangerHook);
    hookGeo.dispose();

    // 3. Rear Fluid & Fan-Pattern Adjustment Knobs (strictly Z < 0)
    const knobGeo = makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.013 * S, 0.018 * S],
        [L.rKnob, 0.022 * S], [L.rKnob, 0.040 * S], [L.rKnob * 0.78, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const fluidKnob = markNamedPart(makeMesh('paintgun_fluid_knob', knobGeo, matBrass));
    fluidKnob.position.set(0, L.barrelY, L.receiverZRear + 0.006 * S);
    fluidKnob.rotation.x = -Math.PI * 0.5;
    animGroup.add(fluidKnob);

    const fanKnob = markNamedPart(makeMesh('paintgun_fan_knob', knobGeo, matSteel));
    fanKnob.position.set(0, L.receiverY - 0.026 * S, L.receiverZRear + 0.006 * S);
    fanKnob.rotation.x = -Math.PI * 0.5;
    fanKnob.scale.set(0.84, 0.84, 0.84);
    animGroup.add(fanKnob);
    knobGeo.dispose();

    // 4. Trigger Guard & Articulated Trigger Pivot
    const guardPts = [
        [0, L.receiverY - L.receiverH * 0.42, 0.098 * S],
        [0, 0.028 * S, 0.096 * S],
        [0, -0.014 * S, 0.072 * S],
        [0, -0.022 * S, 0.022 * S]
    ];
    const guardGeo = makeTaperedTube(guardPts, [0.011 * S, 0.010 * S, 0.010 * S, 0.011 * S], 14, 8, {
        profile: 'rect', aspect: 0.75, normalHint: [0, 1, 0]
    });
    const triggerGuard = markNamedPart(makeMesh('paintgun_trigger_guard', guardGeo, matDark));
    animGroup.add(triggerGuard);
    guardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, L.receiverY - L.receiverH * 0.36, 0.058 * S], {
        role: 'trigger_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    }));
    const triggerPts = [
        [-0.006 * S, 0.008 * S], [0.014 * S, 0.008 * S],
        [0.018 * S, -0.036 * S], [0.008 * S, -0.068 * S],
        [-0.008 * S, -0.068 * S], [0.002 * S, -0.034 * S]
    ];
    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triggerPts, 0.016 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.12);
    const triggerMesh = makeMesh('paintgun_trigger_lever', triggerGeo, matPaint);
    triggerPivot.add(triggerMesh);
    triggerGeo.dispose();

    // 5. Front Barrel, Reciprocating Needle Slide & Atomizing Air-Cap Nozzle (+Z bore unobstructed)
    const barrelCollarGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.38, 0], [L.rBarrel * 1.44, 0.012 * S],
        [L.rBarrel * 1.32, 0.036 * S], [L.rBarrel * 1.02, 0.044 * S], [0, 0.044 * S]
    ], 18);
    const barrelCollar = markNamedPart(makeMesh('paintgun_barrel_collar', barrelCollarGeo, matDark));
    barrelCollar.position.set(0, L.barrelY, L.receiverZFront - 0.012 * S);
    barrelCollar.rotation.x = Math.PI * 0.5;
    animGroup.add(barrelCollar);
    barrelCollarGeo.dispose();

    const barrelTubeGeo = makeLatheProfile([
        [0, 0], [L.rBarrel, 0], [L.rBarrel, L.barrelLen * 0.72],
        [L.rBarrel * 0.88, L.barrelLen * 0.78], [L.rBarrel * 0.88, L.barrelLen],
        [0, L.barrelLen]
    ], 18);
    const barrelTube = markNamedPart(makeMesh('paintgun_barrel_tube', barrelTubeGeo, matSteel));
    barrelTube.position.set(0, L.barrelY, L.receiverZFront + 0.010 * S);
    barrelTube.rotation.x = Math.PI * 0.5;
    animGroup.add(barrelTube);
    barrelTubeGeo.dispose();

    // Reciprocating needle sleeve / atomizing collar (slides backward -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.receiverZFront + L.barrelLen * 0.55], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', [0, 0, 0], [0, 0, 0]);
    const sleeveGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rBarrel * 1.24, -0.022 * S], [L.rBarrel * 1.30, -0.010 * S],
        [L.rBarrel * 1.30, 0.016 * S], [L.rBarrel * 1.18, 0.024 * S], [0, 0.024 * S]
    ], 18);
    const sleeveMesh = makeMesh('paintgun_slide_collar', sleeveGeo, matPaint);
    sleeveMesh.rotation.x = Math.PI * 0.5;
    recoilOffset.add(sleeveMesh);
    sleeveGeo.dispose();

    // Atomizing Air-Cap & Twin Air Horns (horizontally flanking +Z bore with clear central corridor)
    const capZ = L.receiverZFront + L.barrelLen;
    const airCapGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rNozzle * 1.16, -0.010 * S], [L.rNozzle * 1.22, 0.008 * S],
        [L.rNozzle * 0.96, 0.022 * S], [L.rNozzle * 0.52, 0.034 * S], [0, 0.034 * S]
    ], 20);
    const airCap = markNamedPart(makeMesh('paintgun_air_cap', airCapGeo, matBrass));
    airCap.position.set(0, L.barrelY, capZ);
    airCap.rotation.x = Math.PI * 0.5;
    animGroup.add(airCap);
    airCapGeo.dispose();

    const nozzleTipGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.007 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const nozzleTip = makeMesh('paintgun_nozzle_tip', nozzleTipGeo, matSteel);
    nozzleTip.position.set(0, L.barrelY, capZ + 0.022 * S);
    nozzleTip.rotation.x = Math.PI * 0.5;
    animGroup.add(nozzleTip);
    nozzleTipGeo.dispose();

    const hornGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.016 * S, 0.028 * S, 0.005 * S, 2, 2.4), 0.12);
    for (const sx of [-1, 1]) {
        const horn = makeMesh(`paintgun_air_horn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matBrass);
        horn.position.set(sx * (L.rNozzle * 0.88), L.barrelY, capZ + 0.020 * S);
        horn.rotation.y = -sx * 0.22;
        animGroup.add(horn);
    }
    hornGeo.dispose();

    // 6. Status Core Pivot (Top Rear Crest Pressure Indicator)
    const coreBezelGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.022 * S, 0.010 * S], [0.016 * S, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const coreBezel = makeMesh('paintgun_core_bezel', coreBezelGeo, matBrass);
    coreBezel.position.set(0, L.receiverY + L.receiverH * 0.54, recMidZ - 0.028 * S);
    animGroup.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.receiverY + L.receiverH * 0.64, recMidZ - 0.028 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    corePivot.add(makeMesh('paintgun_status_crystal', coreGemGeo, matCore, false));
    coreGemGeo.dispose();

    // 7. Paint Feed Hopper (Gravity Top vs Siphon Bottom)
    if (feedType === 'gravity_top') {
        const cupBaseY = L.receiverY + L.receiverH * 0.50 + 0.036 * S;
        const cupZ = L.receiverZFront - 0.020 * S;
        makeStrutBetween('paintgun_feed_neck', [0, L.receiverY + L.receiverH * 0.42, cupZ - 0.012 * S], [0, cupBaseY + 0.010 * S, cupZ], [0.018 * S, 0.016 * S], matBrass, {
            embed: 0.010 * S, radialSeg: 14, parent: animGroup
        });

        const cupCollarGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.46, 0], [L.rTank * 0.52, 0.014 * S], [L.rTank * 0.42, 0.024 * S], [0, 0.024 * S]
        ], 16);
        const cupCollar = makeMesh('paintgun_cup_collar', cupCollarGeo, matDark);
        cupCollar.position.set(0, cupBaseY - 0.008 * S, cupZ);
        animGroup.add(cupCollar);
        cupCollarGeo.dispose();

        const cupShellGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.36, 0], [L.rTank * 0.72, L.tankH * 0.24],
            [L.rTank, L.tankH * 0.88], [L.rTank * 1.04, L.tankH], [0, L.tankH]
        ], 22);
        const cupShell = markNamedPart(makeMesh('paintgun_gravity_cup', cupShellGeo, matGlass));
        cupShell.position.set(0, cupBaseY, cupZ);
        animGroup.add(cupShell);
        cupShellGeo.dispose();

        const liquidGeo = makeLatheProfile([
            [0, 0.008 * S], [L.rTank * 0.32, 0.008 * S], [L.rTank * 0.64, L.tankH * 0.24],
            [L.rTank * 0.86, L.tankH * 0.72], [0, L.tankH * 0.72]
        ], 18);
        const liquidSlug = makeMesh('paintgun_paint_liquid', liquidGeo, matPaint);
        liquidSlug.position.set(0, cupBaseY, cupZ);
        animGroup.add(liquidSlug);
        liquidGeo.dispose();

        const lidGeo = makeLatheProfile([
            [0, 0], [L.rTank * 1.12, 0], [L.rTank * 1.12, 0.020 * S],
            [L.rTank * 0.96, 0.028 * S], [L.rTank * 0.34, 0.032 * S],
            [L.rTank * 0.26, 0.048 * S], [0, 0.048 * S]
        ], 22);
        const cupLid = markNamedPart(makeMesh('paintgun_cup_lid', lidGeo, matPaint));
        cupLid.position.set(0, cupBaseY + L.tankH - 0.006 * S, cupZ);
        animGroup.add(cupLid);
        lidGeo.dispose();

        const bandGeo = new THREE.TorusGeometry(L.rTank * 0.92, 0.006 * S, 8, 22);
        const cupBand = makeMesh('paintgun_cup_band', bandGeo, matSteel);
        cupBand.position.set(0, cupBaseY + L.tankH * 0.74, cupZ);
        cupBand.rotation.x = Math.PI * 0.5;
        animGroup.add(cupBand);
        bandGeo.dispose();
    } else {
        const canZ = L.receiverZFront + L.barrelLen * 0.44;
        const canTopY = L.barrelY - L.rBarrel - 0.024 * S;
        makeStrutBetween('paintgun_siphon_stem', [0, L.barrelY - L.rBarrel * 0.6, canZ], [0, canTopY - 0.010 * S, canZ], [0.017 * S, 0.017 * S], matBrass, {
            embed: 0.010 * S, radialSeg: 14, parent: animGroup
        });

        const lidGeo = makeLatheProfile([
            [0, 0], [L.rTank * 1.08, 0], [L.rTank * 1.08, 0.022 * S],
            [L.rTank * 0.88, 0.030 * S], [0, 0.030 * S]
        ], 20);
        const canLid = markNamedPart(makeMesh('paintgun_siphon_lid', lidGeo, matDark));
        canLid.position.set(0, canTopY - 0.022 * S, canZ);
        animGroup.add(canLid);
        lidGeo.dispose();

        const canGeo = makeLatheProfile([
            [0, -L.tankH], [L.rTank * 0.90, -L.tankH], [L.rTank, -L.tankH + 0.014 * S],
            [L.rTank, -0.018 * S], [L.rTank * 0.94, 0], [0, 0]
        ], 22);
        const siphonCan = markNamedPart(makeMesh('paintgun_siphon_canister', canGeo, matSteel));
        siphonCan.position.set(0, canTopY - 0.016 * S, canZ);
        animGroup.add(siphonCan);
        canGeo.dispose();

        const stripeGeo = makeLatheProfile([
            [0, -L.tankH * 0.68], [L.rTank * 1.03, -L.tankH * 0.68],
            [L.rTank * 1.03, -L.tankH * 0.34], [0, -L.tankH * 0.34]
        ], 22);
        const canStripe = makeMesh('paintgun_canister_band', stripeGeo, matPaint);
        canStripe.position.set(0, canTopY - 0.016 * S, canZ);
        animGroup.add(canStripe);
        stripeGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(`paintgun_siphon_clip_${sx > 0 ? 'l' : 'r'}`,
                [sx * (L.rTank * 1.04), canTopY + 0.004 * S, canZ],
                [sx * (L.rTank * 1.04), canTopY - 0.056 * S, canZ],
                0.006 * S, matBrass, { embed: 0.006 * S, radialSeg: 8, parent: animGroup });
        }
    }

    // 8. Optional Side Pressure Gauge & Regulator Manifold
    if (hasPressureGauge) {
        const gaugePos = [L.gripW * 0.5 + 0.044 * S, -0.068 * S, -0.004 * S];
        makeStrutBetween('paintgun_gauge_arm', [0, -0.088 * S, -0.004 * S], [gaugePos[0] - 0.008 * S, gaugePos[1], gaugePos[2]], [0.013 * S, 0.011 * S], matBrass, {
            embed: 0.010 * S, radialSeg: 12, parent: animGroup
        });

        const gaugeGeo = makeLatheProfile([
            [0, -0.014 * S], [L.rGauge * 0.88, -0.014 * S], [L.rGauge, -0.008 * S],
            [L.rGauge, 0.012 * S], [L.rGauge * 0.92, 0.016 * S], [0, 0.016 * S]
        ], 20);
        const gaugeBody = markNamedPart(makeMesh('paintgun_pressure_gauge', gaugeGeo, matBrass));
        gaugeBody.position.set(gaugePos[0], gaugePos[1], gaugePos[2]);
        gaugeBody.rotation.z = -Math.PI * 0.5;
        animGroup.add(gaugeBody);
        gaugeGeo.dispose();

        mountSurfaceDecal('paintgun_gauge_dial', gaugeBody, gaugeDecalMat, [L.rGauge * 1.62, L.rGauge * 1.62], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const regKnobGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.016 * S, 0.016 * S], [0.012 * S, 0.020 * S], [0, 0.020 * S]
        ], 12);
        const regKnob = makeMesh('paintgun_regulator_valve', regKnobGeo, matDark);
        regKnob.position.set(gaugePos[0] - 0.012 * S, gaugePos[1] - L.rGauge - 0.004 * S, gaugePos[2]);
        regKnob.rotation.x = Math.PI;
        animGroup.add(regKnob);
        regKnobGeo.dispose();
    }

    // 9. Tertiary Domed Rivets on Receiver
    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const zOff of [-0.048 * S, 0.068 * S]) {
            const riv = makeMesh(`paintgun_rivet_${sx > 0 ? 'l' : 'r'}_${zOff > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.receiverW * 0.49), L.receiverY + 0.032 * S, zOff);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 10. Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('custom_air_inlet', animGroup, [0, -0.140 * S, -0.004 * S], [Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_paintgun_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}