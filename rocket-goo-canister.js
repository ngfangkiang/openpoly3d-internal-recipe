// Asset: rocket_goo_canister | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi retro-rocket goo fuel canister with borosilicate sight chamber, opaque glowing goo, stabilizer fins, and analog pressure gauge.
// Rig: handheld_showcase (anim_root + core_pivot idle churn) | Socket: pickup_center (provides: pickup)

export const meta = {
    id: 'rocket_goo_canister',
    name: 'Rocket Goo Canister',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'fuel_powerup', 'consumable_canister'],
    sceneTags: ['rocket', 'goo', 'canister', 'fuel', 'powerup', 'pickup', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nitro_lime', options: ['nitro_lime', 'plasma_cyan', 'solar_amber', 'hyper_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gooLevel: { type: 'number', group: 'proportion', default: 0.74, min: 0.40, max: 0.90, step: 0.05 },
        hasStabilizerFins: { type: 'boolean', group: 'structure', default: true },
        hasPressureGauge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nitro Lime Canister', values: { colorway: 'nitro_lime', accentColor: '', gooLevel: 0.74, hasStabilizerFins: true, hasPressureGauge: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Reserve Cell', values: { colorway: 'plasma_cyan', accentColor: '', gooLevel: 0.45, hasStabilizerFins: false, hasPressureGauge: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Supercharged Hyper Tank', values: { colorway: 'hyper_magenta', accentColor: '', gooLevel: 0.90, hasStabilizerFins: true, hasPressureGauge: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Overclocked Night Glow', values: { colorway: 'nitro_lime', accentColor: '#39FF14', gooLevel: 0.78, hasStabilizerFins: true, hasPressureGauge: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Field-Stripped Amber', values: { colorway: 'solar_amber', accentColor: '', gooLevel: 0.65, hasStabilizerFins: false, hasPressureGauge: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['plasma_boost_pad', 'jetpack_fuel_pack', 'retro_rocket_launcher', 'hazard_goo_barrel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeTaperedTube, makeSmoothBlob, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nitro_lime', 'plasma_cyan', 'solar_amber', 'hyper_magenta'], 'nitro_lime');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gooLevel = clamp(options.gooLevel, 0.40, 0.90, 0.74);
    const hasStabilizerFins = options.hasStabilizerFins !== undefined ? Boolean(options.hasStabilizerFins) : true;
    const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, gooLevel, hasStabilizerFins, hasPressureGauge, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        nitro_lime: { hull: '#DCE4EE', trim: '#2F3640', brass: '#D4A24C', goo: '#4CE62E', gooBright: '#9BFF5C', capAccent: '#E0483E', labelCode: 'MK-IV' },
        plasma_cyan: { hull: '#D8E3F0', trim: '#293240', brass: '#C8A85A', goo: '#00D8FF', gooBright: '#7AF0FF', capAccent: '#2F6FD6', labelCode: 'MK-VI' },
        solar_amber: { hull: '#EAE2D6', trim: '#342E2B', brass: '#D89B3C', goo: '#FF9E2C', gooBright: '#FFD166', capAccent: '#C93B4B', labelCode: 'MK-IX' },
        hyper_magenta: { hull: '#E3DCEB', trim: '#2D2738', brass: '#DFAC54', goo: '#FF3B8B', gooBright: '#FF85B8', capAccent: '#7C3AED', labelCode: 'MK-X' }
    };
    const pal = PALETTES[colorway] || PALETTES.nitro_lime;
    const gooHex = resolveHex(accentColor, pal.goo);

    const chamberBotY = 0.072 * S;
    const chamberH = 0.258 * S;
    const chamberTopY = chamberBotY + chamberH;
    const gooBotY = chamberBotY + 0.014 * S;
    const gooTopY = gooBotY + (chamberH - 0.030 * S) * gooLevel;

    const L = strictLayout({
        S,
        rBody: 0.116 * S,
        rCap: 0.142 * S,
        rCage: 0.132 * S,
        rGoo: 0.098 * S,
        rNozzle: 0.052 * S,
        rGauge: 0.036 * S,
        chamberBotY,
        chamberH,
        chamberTopY,
        domeH: 0.082 * S,
        nozzleH: 0.068 * S,
        gooBotY,
        gooTopY,
        centerY: chamberBotY + chamberH * 0.5
    });

    const matHull = makeMat('mat_canister_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.10, weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'warm'
    });
    const matRubber = makeMat('mat_canister_rubber', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_canister_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_canister_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matAccentCap = makeMat('mat_canister_accent', 'cloth_accent', {
        color: pal.capAccent, roughness: 0.46, metalness: 0.08
    });
    const matGlass = makeMat('mat_canister_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matGoo = makeMat('mat_canister_goo', 'emissive_core', {
        color: gooHex, roughness: 0.14, metalness: 0.04,
        emissive: gooHex, emissiveIntensity: nightMode ? 1.35 : 0.38,
        dayEmissive: gooHex, dayEmissiveIntensity: 0.38,
        nightEmissive: gooHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matGooBubble = makeMat('mat_canister_bubble', 'emissive_core', {
        color: pal.gooBright, roughness: 0.10, metalness: 0.02,
        emissive: gooHex, emissiveIntensity: nightMode ? 1.55 : 0.52,
        dayEmissive: gooHex, dayEmissiveIntensity: 0.52,
        nightEmissive: gooHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_canister_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#242A33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5B82E';
        ctx.fillRect(24, 24, w - 48, 46);
        ctx.fillStyle = '#1E232A';
        for (let sx = -40; sx < w; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 24);
            ctx.lineTo(sx + 20, 24);
            ctx.lineTo(sx - 2, 70);
            ctx.lineTo(sx - 22, 70);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ROCKET GOO', w * 0.5, 140, w - 56);
        ctx.fillStyle = pal.gooBright;
        ctx.font = 'bold 34px monospace';
        ctx.fillText(`FUEL ${pal.labelCode}`, w * 0.5, 192, w - 64);
        ctx.fillStyle = '#8FA0B5';
        ctx.fillRect(42, 214, w - 84, 14);
        ctx.fillStyle = pal.goo;
        ctx.fillRect(42, 214, Math.round((w - 84) * gooLevel), 14);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12, transparent: false });

    const matGaugeDial = makeCanvasDecal('mat_canister_gauge_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#F6F2E8';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 14;
        ctx.strokeStyle = '#38B000';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, Math.PI * 0.75, Math.PI * 1.45);
        ctx.stroke();
        ctx.strokeStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, Math.PI * 1.45, Math.PI * 1.88);
        ctx.stroke();
        ctx.strokeStyle = '#D92D20';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, Math.PI * 1.88, Math.PI * 2.25);
        ctx.stroke();
        const needleAng = Math.PI * (0.80 + gooLevel * 1.35);
        ctx.strokeStyle = '#1E232A';
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(needleAng) * r * 0.66, cy + Math.sin(needleAng) * r * 0.66);
        ctx.stroke();
        ctx.fillStyle = '#D92D20';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2B313B';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + r * 0.52, r * 0.9);
    }, { width: 256, height: 256, roughness: 0.22, metalness: 0.08, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nitro_lime;
        const g = rHex(applied.accentColor, p.goo);
        if (matByName.mat_canister_hull) matByName.mat_canister_hull.color.set(p.hull);
        if (matByName.mat_canister_rubber) matByName.mat_canister_rubber.color.set(p.trim);
        if (matByName.mat_canister_brass) matByName.mat_canister_brass.color.set(p.brass);
        if (matByName.mat_canister_accent) matByName.mat_canister_accent.color.set(p.capAccent);
        if (matByName.mat_canister_goo) {
            matByName.mat_canister_goo.color.set(g);
            setDayEmissive(matByName.mat_canister_goo, g, 0.38);
            setNightEmissive(matByName.mat_canister_goo, g, 1.35);
        }
        if (matByName.mat_canister_bubble) {
            matByName.mat_canister_bubble.color.set(p.gooBright);
            setDayEmissive(matByName.mat_canister_bubble, g, 0.52);
            setNightEmissive(matByName.mat_canister_bubble, g, 1.55);
        }
    });

    // Primary: Lower rocket base plinth & rubber bumper
    const basePlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCap * 0.92, 0],
        [L.rCap * 0.98, 0.012 * S],
        [L.rCap, 0.032 * S],
        [L.rCap, L.chamberBotY - 0.008 * S],
        [L.rCap * 0.92, L.chamberBotY + 0.006 * S],
        [0, L.chamberBotY + 0.006 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('canister_base_plinth', basePlinthGeo, matHull)));
    basePlinthGeo.dispose();

    const baseBumperGeo = makeLatheProfile([
        [L.rCap * 0.96, 0.016 * S],
        [L.rCap + 0.009 * S, 0.022 * S],
        [L.rCap + 0.009 * S, 0.044 * S],
        [L.rCap * 0.96, 0.050 * S]
    ], 20);
    animGroup.add(makeMesh('canister_base_rubber_ring', baseBumperGeo, matRubber));
    baseBumperGeo.dispose();

    // Primary: Outer glass chamber (FrontSide, depthWrite: false) & opaque glossy/emissive inner rocket goo
    const glassGeo = makeLatheProfile([
        [0, L.chamberBotY],
        [L.rBody * 0.95, L.chamberBotY],
        [L.rBody, L.chamberBotY + 0.014 * S],
        [L.rBody, L.chamberTopY - 0.014 * S],
        [L.rBody * 0.95, L.chamberTopY],
        [0, L.chamberTopY]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('canister_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const gooSpan = Math.max(0.04 * S, L.gooTopY - L.gooBotY);
    const gooGeo = makeLatheProfile([
        [0, L.gooBotY],
        [L.rGoo * 0.88, L.gooBotY],
        [L.rGoo * 1.02, L.gooBotY + gooSpan * 0.22],
        [L.rGoo * 0.97, L.gooBotY + gooSpan * 0.58],
        [L.rGoo * 1.03, L.gooTopY - 0.012 * S],
        [L.rGoo * 0.82, L.gooTopY],
        [0, L.gooTopY - 0.006 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('canister_goo_column', gooGeo, matGoo, false)));
    gooGeo.dispose();

    // Energy core pivot inside goo chamber for suspended catalyst & churning bubbles
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.gooBotY + gooSpan * 0.5, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 1.1 }
    });
    const corePts = [];
    const helixH = Math.max(0.03 * S, gooSpan * 0.66);
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const a = t * Math.PI * 2.4;
        const r = 0.022 * S * Math.sin(t * Math.PI);
        corePts.push([Math.cos(a) * r, (t - 0.5) * helixH, Math.sin(a) * r]);
    }
    const catalystGeo = makeTaperedTube(corePts, [0.008 * S, 0.013 * S, 0.008 * S], 14, 8);
    corePivot.add(markNamedPart(makeMesh('goo_catalyst_core', catalystGeo, matGooBubble, false)));
    catalystGeo.dispose();

    const bubbleGeo = makeSmoothBlob(0.015 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2, seed: 17 });
    const bubbleSeeds = [
        [0.044, -0.26, 0.028, 1.05],
        [-0.048, -0.06, 0.030, 0.88],
        [0.032, 0.16, -0.042, 0.96],
        [-0.036, 0.28, -0.028, 0.78],
        [0.014, -0.14, -0.052, 0.84],
        [-0.018, 0.08, 0.050, 0.72]
    ];
    for (let i = 0; i < bubbleSeeds.length; i++) {
        const [bx, byF, bz, bs] = bubbleSeeds[i];
        const bub = makeMesh(`goo_bubble_${i + 1}`, bubbleGeo, matGooBubble, false);
        const jitter = (rand() - 0.5) * 0.006 * S;
        bub.position.set(bx * S + jitter, byF * helixH, bz * S - jitter);
        bub.scale.setScalar(bs);
        corePivot.add(bub);
    }
    bubbleGeo.dispose();

    // Primary: Upper bulkhead shoulder cap, rubber bumper, and retro-rocket filler nozzle
    const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.chamberTopY - 0.006 * S],
        [L.rCap * 0.92, L.chamberTopY - 0.006 * S],
        [L.rCap, L.chamberTopY + 0.008 * S],
        [L.rCap, L.chamberTopY + 0.038 * S],
        [L.rCap * 0.84, L.chamberTopY + 0.068 * S],
        [L.rNozzle * 1.25, L.chamberTopY + L.domeH],
        [0, L.chamberTopY + L.domeH]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('canister_top_bulkhead', topCapGeo, matHull)));
    topCapGeo.dispose();

    const topBumperGeo = makeLatheProfile([
        [L.rCap * 0.96, L.chamberTopY + 0.006 * S],
        [L.rCap + 0.009 * S, L.chamberTopY + 0.012 * S],
        [L.rCap + 0.009 * S, L.chamberTopY + 0.034 * S],
        [L.rCap * 0.96, L.chamberTopY + 0.040 * S]
    ], 20);
    animGroup.add(makeMesh('canister_top_rubber_ring', topBumperGeo, matRubber));
    topBumperGeo.dispose();

    const nozzleBaseY = L.chamberTopY + L.domeH - 0.006 * S;
    const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, nozzleBaseY],
        [L.rNozzle * 1.18, nozzleBaseY],
        [L.rNozzle * 1.22, nozzleBaseY + 0.016 * S],
        [L.rNozzle * 0.88, nozzleBaseY + 0.024 * S],
        [L.rNozzle * 0.78, nozzleBaseY + 0.048 * S],
        [L.rNozzle * 0.96, nozzleBaseY + 0.056 * S],
        [0, nozzleBaseY + 0.056 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('canister_rocket_nozzle', nozzleGeo, matSteel)));
    nozzleGeo.dispose();

    const capDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, nozzleBaseY + 0.050 * S],
        [L.rNozzle * 0.86, nozzleBaseY + 0.050 * S],
        [L.rNozzle * 0.72, nozzleBaseY + L.nozzleH + 0.012 * S],
        [L.rNozzle * 0.34, nozzleBaseY + L.nozzleH + 0.028 * S],
        [0, nozzleBaseY + L.nozzleH + 0.032 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('canister_nozzle_cap', capDomeGeo, matAccentCap)));
    capDomeGeo.dispose();

    // Top-down detail: pressure release mini valve wheel & glowing status LED
    const wheelRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0045 * S, 8, 16);
    const valveWheel = makeMesh('canister_valve_wheel', wheelRingGeo, matBrass);
    valveWheel.rotation.x = Math.PI * 0.5;
    valveWheel.position.set(0.066 * S, L.chamberTopY + L.domeH - 0.004 * S, 0.042 * S);
    animGroup.add(valveWheel);
    wheelRingGeo.dispose();

    const valveStemGeo = new THREE.CylinderGeometry(0.005 * S, 0.006 * S, 0.022 * S, 8);
    const valveStem = makeMesh('canister_valve_stem', valveStemGeo, matSteel);
    valveStem.position.set(0.066 * S, L.chamberTopY + L.domeH - 0.014 * S, 0.042 * S);
    animGroup.add(valveStem);
    valveStemGeo.dispose();

    const ledBezelGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.014 * S, 8);
    const ledBezel = makeMesh('canister_led_bezel', ledBezelGeo, matBrass);
    ledBezel.position.set(-0.064 * S, L.chamberTopY + L.domeH - 0.012 * S, 0.044 * S);
    animGroup.add(ledBezel);
    ledBezelGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const statusLed = makeMesh('canister_status_led', ledGeo, matGooBubble, false);
    statusLed.position.set(-0.064 * S, L.chamberTopY + L.domeH - 0.004 * S, 0.044 * S);
    animGroup.add(statusLed);
    ledGeo.dispose();

    // Secondary: 4 external steel protection cage bars + brass collars (staggered at 45° + 90°k, clear of glass)
    const collarGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.022 * S, 8));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const cx = Math.cos(ang) * L.rCage;
        const cz = Math.sin(ang) * L.rCage;
        const barPts = [
            [cx, L.chamberBotY - 0.014 * S, cz],
            [cx * 1.015, L.centerY, cz * 1.015],
            [cx, L.chamberTopY + 0.014 * S, cz]
        ];
        const barGeo = makeTaperedTube(barPts, 0.0075 * S, 10, 8);
        animGroup.add(makeMesh(`canister_cage_bar_${i + 1}`, barGeo, matSteel));
        barGeo.dispose();

        const colBot = makeMesh(`canister_cage_collar_${i + 1}`, collarGeo, matBrass);
        colBot.position.set(cx, L.chamberBotY + 0.012 * S, cz);
        animGroup.add(colBot);
    }
    collarGeo.dispose();

    // Secondary: Front telemetry hazard plaque (+Z) with 512px canvas decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.116 * S, 0.058 * S, 0.014 * S, 0.004 * S, 2, 2.3));
    const frontPlate = makeMesh('canister_front_plate', plaqueGeo, matSteel);
    frontPlate.position.set(0, L.chamberBotY - 0.018 * S, L.rCap + 0.006 * S);
    animGroup.add(markNamedPart(frontPlate));
    plaqueGeo.dispose();

    mountSurfaceDecal('canister_hazard_decal', frontPlate, matHazardDecal, [0.104 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Secondary: Back-3/4 detail (-Z recessed exhaust manifold, twin vents & braided transfer hose)
    const manifoldGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.092 * S, 0.072 * S, 0.026 * S, 0.012 * S, 0.010 * S, 0.003 * S, { face: '-z' }));
    const rearManifold = makeMesh('canister_rear_manifold', manifoldGeo, matSteel);
    rearManifold.position.set(0, L.chamberTopY + 0.018 * S, -(L.rCap + 0.005 * S));
    animGroup.add(markNamedPart(rearManifold));
    manifoldGeo.dispose();

    const ventGeo = new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.024 * S, 8);
    for (const [vi, vx] of [[1, -0.022], [2, 0.022]]) {
        const vent = makeMesh(`canister_rear_vent_${vi}`, ventGeo, matBrass);
        vent.rotation.x = Math.PI * 0.5;
        vent.position.set(vx * S, L.chamberTopY + 0.018 * S, -(L.rCap + 0.016 * S));
        animGroup.add(vent);
    }
    ventGeo.dispose();

    const hosePts = [
        [0, L.chamberTopY - 0.008 * S, -(L.rCap + 0.006 * S)],
        [-0.018 * S, L.centerY + 0.045 * S, -(L.rCap + 0.026 * S)],
        [0.016 * S, L.centerY - 0.045 * S, -(L.rCap + 0.026 * S)],
        [0, L.chamberBotY - 0.018 * S, -(L.rCap - 0.004 * S)]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.009 * S, 14, 8);
    animGroup.add(markNamedPart(makeMesh('canister_rear_hose', hoseGeo, matRubber)));
    hoseGeo.dispose();

    // Conditional Structure 1: 4 chunky retro-rocket stabilizer fins aligned with cage ribs (zero floor lift)
    if (hasStabilizerFins) {
        const finPts = [
            [0, 0.008 * S],
            [0.068 * S, 0.008 * S],
            [0.074 * S, 0.036 * S],
            [0.046 * S, 0.118 * S],
            [0, 0.150 * S]
        ];
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.016 * S, 0.003 * S, {
            axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
        }));
        const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.024 * S, 0.004 * S, 1, 2.2));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const finGroup = new THREE.Group();
            finGroup.name = `canister_fin_mount_${i + 1}`;
            finGroup.rotation.y = -ang;

            const finMesh = makeMesh(`canister_fin_${i + 1}`, finGeo, matAccentCap);
            finMesh.position.set(L.rCap - 0.016 * S, 0, 0);
            finGroup.add(finMesh);

            const gusset = makeMesh(`canister_fin_bracket_${i + 1}`, gussetGeo, matBrass);
            gusset.position.set(L.rCap - 0.004 * S, 0.048 * S, 0);
            finGroup.add(gusset);

            animGroup.add(finGroup);
        }
        finGeo.dispose();
        gussetGeo.dispose();
    }

    // Conditional Structure 2: Analog side pressure gauge (+X, facing +Z) & asymmetric steel carry bail (-X)
    if (hasPressureGauge) {
        const gx = L.rCap + 0.044 * S;
        const gy = L.chamberTopY - 0.042 * S;
        const pipePts = [
            [L.rCap - 0.012 * S, L.chamberTopY + 0.018 * S, 0],
            [gx, L.chamberTopY + 0.016 * S, 0],
            [gx, gy + L.rGauge * 0.72, 0]
        ];
        const pipeGeo = makeTaperedTube(pipePts, 0.008 * S, 10, 8);
        animGroup.add(makeMesh('canister_gauge_pipe', pipeGeo, matBrass));
        pipeGeo.dispose();

        const discPts = [];
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            discPts.push([Math.cos(a) * L.rGauge, Math.sin(a) * L.rGauge]);
        }
        const gaugeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(discPts, 0.024 * S, 0.004 * S, {
            axis: 'z', bevelSegments: 2
        }));
        const gaugeMesh = makeMesh('canister_gauge_body', gaugeGeo, matBrass);
        gaugeMesh.position.set(gx, gy, 0);
        animGroup.add(markNamedPart(gaugeMesh));
        gaugeGeo.dispose();

        const dialD = L.rGauge * 1.72;
        mountSurfaceDecal('canister_gauge_dial', gaugeMesh, matGaugeDial, [dialD, dialD], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        const handlePts = [
            [-(L.rCap - 0.014 * S), L.chamberTopY + 0.026 * S, 0.044 * S],
            [-(L.rCap + 0.036 * S), L.chamberTopY + 0.032 * S, 0.036 * S],
            [-(L.rCap + 0.042 * S), L.chamberTopY + 0.032 * S, 0],
            [-(L.rCap + 0.036 * S), L.chamberTopY + 0.032 * S, -0.036 * S],
            [-(L.rCap - 0.014 * S), L.chamberTopY + 0.026 * S, -0.044 * S]
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.0085 * S, 14, 8);
        animGroup.add(markNamedPart(makeMesh('canister_carry_handle', handleGeo, matSteel)));
        handleGeo.dispose();
    }

    // Tertiary: 8 chunky brass rivets ringing upper and lower bulkheads
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const rx = Math.cos(ang) * (L.rCap * 0.88);
        const rz = Math.sin(ang) * (L.rCap * 0.88);
        const rTop = makeMesh(`canister_rivet_top_${i + 1}`, rivetGeo, matBrass);
        rTop.position.set(rx, L.chamberTopY + 0.056 * S, rz);
        animGroup.add(rTop);

        const rBot = makeMesh(`canister_rivet_bot_${i + 1}`, rivetGeo, matBrass);
        rBot.position.set(Math.cos(ang + Math.PI * 0.25) * (L.rCap + 0.002 * S), 0.056 * S, Math.sin(ang + Math.PI * 0.25) * (L.rCap + 0.002 * S));
        animGroup.add(rBot);
    }
    rivetGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_canister_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}