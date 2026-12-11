// Asset: pro_speed_jump_rope | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Sculpted pro speed jump rope with coiled steel-coated cable, twin knurled aluminum handles, ball-bearing swivels, optional smart LCD counter pod, and gym rubber cradle.

export const meta = {
    id: 'pro_speed_jump_rope',
    name: 'Pro Speed Jump Rope',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['fitness_gear', 'cardio_equipment', 'handheld_prop'],
    sceneTags: ['jump_rope', 'gym', 'fitness', 'cardio', 'sport', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pro_crimson', options: ['pro_crimson', 'neon_volt', 'stealth_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 0.170, min: 0.145, max: 0.195, step: 0.010 },
        hasSmartCounter: { type: 'boolean', group: 'structure', default: true },
        hasStorageCradle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Pro Speed', values: { colorway: 'pro_crimson', accentColor: '', handleLength: 0.170, hasSmartCounter: true, hasStorageCradle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Gym Coil', values: { colorway: 'stealth_titanium', accentColor: '', handleLength: 0.145, hasSmartCounter: false, hasStorageCradle: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Volt Pro Studio', values: { colorway: 'neon_volt', accentColor: '', handleLength: 0.195, hasSmartCounter: true, hasStorageCradle: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night LED Session', values: { colorway: 'stealth_titanium', accentColor: '#00E5FF', handleLength: 0.170, hasSmartCounter: true, hasStorageCradle: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Weighted Tray', values: { colorway: 'pro_crimson', accentColor: '#FF9E2C', handleLength: 0.185, hasSmartCounter: false, hasStorageCradle: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['hex_rubber_dumbbell_rack', 'competition_kettlebell_set', 'pro_adjustable_weight_bench', 'gym_foam_roller_mat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pro_crimson', 'neon_volt', 'stealth_titanium'], 'pro_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.145, 0.195, 0.170);
    const hasSmartCounter = options.hasSmartCounter !== undefined ? Boolean(options.hasSmartCounter) : true;
    const hasStorageCradle = options.hasStorageCradle !== undefined ? Boolean(options.hasStorageCradle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, handleLength, hasSmartCounter, hasStorageCradle, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pro_crimson: {
            body: '#C93B4B', grip: '#2B3038', cable: '#D94352', steel: '#C2CDD8',
            rubber: '#262B33', strap: '#3A414A', glow: '#FF9E2C', screenText: '#FFB84D'
        },
        neon_volt: {
            body: '#9CE838', grip: '#252B31', cable: '#8AD92B', steel: '#B8C4D0',
            rubber: '#22272E', strap: '#343B45', glow: '#00E5FF', screenText: '#7CF7FF'
        },
        stealth_titanium: {
            body: '#4A5360', grip: '#1F242B', cable: '#3B82D6', steel: '#D0D8E2',
            rubber: '#232830', strap: '#2E343E', glow: '#00E5FF', screenText: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pro_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cradleH = hasStorageCradle ? 0.026 * S : 0;
    const cradleRecess = hasStorageCradle ? 0.008 * S : 0;
    const L = strictLayout({
        S,
        handleLen: handleLength * S,
        handleHalfL: handleLength * 0.5 * S,
        rHandleCore: 0.0155 * S,
        rHandleGrip: 0.0185 * S,
        rHandleRing: 0.0205 * S,
        swivelLen: 0.028 * S,
        rCable: 0.0052 * S,
        cradleW: 0.48 * S,
        cradleH,
        cradleD: 0.39 * S,
        cradleRecess,
        restY: hasStorageCradle ? cradleH - cradleRecess + 0.002 * S : 0,
        handlePosX: 0.118 * S,
        handlePosZ: 0.092 * S,
        handleYaw: 0.34,
        coilCenterZ: -0.028 * S,
        coilRx: 0.168 * S,
        coilRz: 0.118 * S,
        coilStep: 0.0128 * S,
        podW: 0.030 * S,
        podH: 0.015 * S,
        podL: 0.056 * S
    });

    const matRubber = makeMat('mat_rope_rubber', 'primary_surface', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber',
        weathering: roleProfile.weatheringPreset
    });
    const matGrip = makeMat('mat_rope_grip', 'cloth_accent', {
        color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matBody = makeMat('mat_rope_body', 'secondary_trim', {
        color: pal.body, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86
    });
    const matSteel = makeMat('mat_rope_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCable = makeMat('mat_rope_cable', 'primary_surface', {
        color: pal.cable, roughness: 0.42, metalness: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.24
    });
    const matStrap = makeMat('mat_rope_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_rope_glass', 'glass_clear', {
        color: '#B8E8FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_rope_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matLcd = makeCanvasDecal('mat_rope_lcd', (ctx, w, h) => {
        ctx.fillStyle = '#0F151D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B3A4B';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#7A8DA3';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('JUMPS', 28, 50, 180);
        ctx.textAlign = 'right';
        ctx.fillText('98%', w - 28, 50, 120);
        ctx.fillStyle = pal.screenText;
        ctx.font = 'bold 118px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('0428', w * 0.5, 168, w - 56);
        ctx.fillStyle = '#B8C9DC';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('12:45', 28, 224, 180);
        ctx.textAlign = 'right';
        ctx.fillText('184 KCAL', w - 28, 224, 210);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matBrandDecal = makeCanvasDecal('mat_rope_brand', (ctx, w, h) => {
        ctx.fillStyle = '#1D2229';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.body;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('AERO-SKIP PRO', w * 0.5, 92, w - 64);
        ctx.fillStyle = pal.glow;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('DUAL-BEARING SPEED ROPE', w * 0.5, 132, w - 80);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.40, metalness: 0.12
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pro_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rope_body) matByName.mat_rope_body.color.set(p.body);
        if (matByName.mat_rope_grip) matByName.mat_rope_grip.color.set(p.grip);
        if (matByName.mat_rope_cable) matByName.mat_rope_cable.color.set(p.cable);
        if (matByName.mat_rope_rubber) matByName.mat_rope_rubber.color.set(p.rubber);
        if (matByName.mat_rope_strap) matByName.mat_rope_strap.color.set(p.strap);
        if (matByName.mat_rope_glow) {
            matByName.mat_rope_glow.color.set(g);
            setDayEmissive(matByName.mat_rope_glow, g, 0.22);
            setNightEmissive(matByName.mat_rope_glow, g, 1.55);
        }
        if (matByName.mat_rope_lcd) {
            setDayEmissive(matByName.mat_rope_lcd, g, 0.28);
            setNightEmissive(matByName.mat_rope_lcd, g, 1.15);
        }
    });

    if (hasStorageCradle) {
        const trayMesh = markNamedPart(makeMesh(
            'cradle_tray_base',
            makeRecessedPanel(L.cradleW, L.cradleH, L.cradleD, 0.026 * S, L.cradleRecess, 0.006 * S, { upAxis: '+y' }),
            matRubber
        ));
        trayMesh.position.set(0, L.cradleH * 0.5, 0);
        animGroup.add(trayMesh);

        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.cradleH + 0.004 * S, 0.052 * S, 0.010 * S, 2, 2.45));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const bump = makeMesh(`cradle_corner_bumper_${tag}`, bumperGeo, matStrap);
                bump.position.set(sx * (L.cradleW * 0.5 - 0.024 * S), (L.cradleH + 0.004 * S) * 0.5, sz * (L.cradleD * 0.5 - 0.024 * S));
                animGroup.add(bump);
            }
        }
        bumperGeo.dispose();

        const rearBar = makeMesh('cradle_rear_grip_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.5)), matSteel);
        rearBar.position.set(0, L.cradleH * 0.5, -L.cradleD * 0.5 - 0.004 * S);
        animGroup.add(rearBar);

        const plaqueFrame = markNamedPart(makeMesh('cradle_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.020 * S, 0.010 * S, 0.003 * S, 1, 2.5)), matSteel));
        mountOnBounds(plaqueFrame, trayMesh, '+z', 0.002 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('cradle_brand_decal', plaqueFrame, matBrandDecal, [0.132 * S, 0.015 * S], { face: '+z', surfaceOffset: 0.0018 * S });

        const saddleGeo = makeRoundedBox(0.056 * S, 0.010 * S, 0.022 * S, 0.004 * S, 2, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sad = makeMesh(`cradle_handle_rest_${tag}`, saddleGeo, matStrap);
            sad.position.set(sgn * L.handlePosX, L.restY + 0.003 * S, L.handlePosZ);
            sad.rotation.y = -sgn * L.handleYaw;
            animGroup.add(sad);
        }
        saddleGeo.dispose();
    }

    const coilY = L.restY + L.rCable;
    for (let i = 0; i < 3; i++) {
        const rx = L.coilRx - i * L.coilStep;
        const rz = L.coilRz - i * L.coilStep;
        const pts = [];
        const segs = 36;
        for (let k = 0; k < segs; k++) {
            const th = (k / segs) * Math.PI * 2;
            const px = Math.cos(th) * rx;
            const pz = L.coilCenterZ + Math.sin(th) * rz;
            pts.push([px, coilY, pz]);
        }
        const loopMesh = markNamedPart(makeMesh(
            `cable_coil_loop_${i + 1}`,
            makeTaperedTube(pts, L.rCable, 40, 10, { closed: true }),
            matCable
        ));
        animGroup.add(loopMesh);
    }

    const strapZ = L.coilCenterZ - L.coilRz + L.coilStep;
    const strapHalfD = L.coilStep * 1.48;
    const strapHalfH = L.rCable * 1.35;
    const strapPts = [
        [0, coilY + strapHalfH, strapZ - strapHalfD],
        [0, coilY + strapHalfH, strapZ + strapHalfD],
        [0, coilY - strapHalfH + 0.0015 * S, strapZ + strapHalfD],
        [0, coilY - strapHalfH + 0.0015 * S, strapZ - strapHalfD]
    ];
    const strapBand = markNamedPart(makeMesh(
        'cable_cinch_strap',
        makeTaperedTube(strapPts, 0.0055 * S, 24, 8, { closed: true, profile: 'strap', aspect: 2.8, normalHint: [1, 0, 0] }),
        matStrap
    ));
    const strapBuckle = makeMesh('cable_strap_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.008 * S, 0.016 * S, 0.003 * S, 2, 2.5)), matSteel);
    strapBuckle.position.set(0, coilY + strapHalfH + 0.0045 * S, strapZ - strapHalfD * 0.45);
    const strapTab = makeMesh('cable_strap_tab', makeRoundedBox(0.024 * S, 0.0045 * S, 0.024 * S, 0.002 * S, 1, 2.5), matBody);
    strapTab.position.set(0, coilY + strapHalfH + 0.004 * S, strapZ + strapHalfD * 0.45);
    const strapRivet = makeMesh('cable_strap_rivet', makeLatheProfile([[0, 0], [0.0045 * S, 0], [0.0045 * S, 0.003 * S], [0, 0.0045 * S]], 8), matSteel);
    strapRivet.position.set(0, coilY + strapHalfH + 0.005 * S, strapZ + strapHalfD * 0.55);
    animGroup.add(strapBand, strapBuckle, strapTab, strapRivet);

    const barrelGeo = makeLatheProfile([
        [0, -L.handleHalfL],
        [L.rHandleCore * 0.72, -L.handleHalfL],
        [L.rHandleCore * 0.92, -L.handleHalfL * 0.72],
        [L.rHandleCore, -L.handleHalfL * 0.35],
        [L.rHandleCore * 0.94, 0],
        [L.rHandleCore * 1.04, L.handleHalfL * 0.55],
        [L.rHandleCore * 1.02, L.handleHalfL * 0.88],
        [L.rHandleCore * 0.86, L.handleHalfL],
        [0, L.handleHalfL]
    ], 16);

    const gripGeo = makeLatheProfile([
        [0, -L.handleHalfL * 0.62],
        [L.rHandleGrip * 0.94, -L.handleHalfL * 0.62],
        [L.rHandleGrip, -L.handleHalfL * 0.45],
        [L.rHandleGrip * 0.95, 0],
        [L.rHandleGrip * 1.03, L.handleHalfL * 0.48],
        [L.rHandleGrip * 0.98, L.handleHalfL * 0.68],
        [0, L.handleHalfL * 0.68]
    ], 16);

    const ringGeo = makeLatheProfile([
        [0, -0.005 * S],
        [L.rHandleRing * 0.92, -0.005 * S],
        [L.rHandleRing, 0],
        [L.rHandleRing * 0.92, 0.005 * S],
        [0, 0.005 * S]
    ], 14);

    const buttCapGeo = makeLatheProfile([
        [0, 0],
        [L.rHandleCore * 1.04, 0],
        [L.rHandleCore * 1.06, 0.010 * S],
        [L.rHandleCore * 0.88, 0.018 * S],
        [0, 0.020 * S]
    ], 14);

    const ledCollarGeo = makeLatheProfile([
        [0, -0.0035 * S],
        [L.rHandleCore * 1.07, -0.0035 * S],
        [L.rHandleCore * 1.09, 0],
        [L.rHandleCore * 1.07, 0.0035 * S],
        [0, 0.0035 * S]
    ], 14);

    const noseCollarGeo = makeLatheProfile([
        [0, -0.016 * S],
        [L.rHandleCore * 0.56, -0.016 * S],
        [L.rHandleCore * 0.78, -0.004 * S],
        [L.rHandleCore * 0.96, 0.006 * S],
        [0, 0.006 * S]
    ], 14);

    const swivelHeadGeo = makeLatheProfile([
        [0, -L.swivelLen],
        [0.0065 * S, -L.swivelLen],
        [0.0095 * S, -L.swivelLen * 0.58],
        [0.0075 * S, -L.swivelLen * 0.25],
        [0.0105 * S, 0],
        [0, 0]
    ], 12);

    const cableLockGeo = makeLatheProfile([
        [0, -0.014 * S],
        [0.0082 * S, -0.014 * S],
        [0.0092 * S, -0.007 * S],
        [0.0082 * S, 0],
        [0, 0]
    ], 10);

    const handleCenterY = L.restY + L.rHandleRing;
    const handleGroups = {};

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const yaw = -sgn * L.handleYaw;
        const hx = sgn * L.handlePosX;
        const hz = L.handlePosZ;

        const hGroup = makeGroup(`handle_${tag}_group`);
        hGroup.position.set(hx, handleCenterY, hz);
        hGroup.rotation.y = yaw;
        animGroup.add(hGroup);
        handleGroups[tag] = hGroup;

        const barrel = markNamedPart(makeMesh(`handle_barrel_${tag}`, barrelGeo, matBody));
        barrel.rotation.x = Math.PI * 0.5;
        hGroup.add(barrel);

        const grip = markNamedPart(makeMesh(`handle_grip_${tag}`, gripGeo, matGrip));
        grip.rotation.x = Math.PI * 0.5;
        hGroup.add(grip);

        for (const [idx, zFrac] of [-0.34, 0.24].entries()) {
            const ring = makeMesh(`handle_ring_${idx + 1}_${tag}`, ringGeo, matSteel);
            ring.rotation.x = Math.PI * 0.5;
            ring.position.set(0, 0, L.handleHalfL * zFrac);
            hGroup.add(ring);
        }

        const buttCap = makeMesh(`handle_butt_cap_${tag}`, buttCapGeo, matSteel);
        buttCap.rotation.x = Math.PI * 0.5;
        buttCap.position.set(0, 0, L.handleHalfL - 0.003 * S);
        hGroup.add(buttCap);

        const ledCollar = makeMesh(`handle_led_collar_${tag}`, ledCollarGeo, matGlow, false);
        ledCollar.rotation.x = Math.PI * 0.5;
        ledCollar.position.set(0, 0, L.handleHalfL - 0.006 * S);
        hGroup.add(ledCollar);

        const noseCollar = makeMesh(`handle_nose_collar_${tag}`, noseCollarGeo, matSteel);
        noseCollar.rotation.x = Math.PI * 0.5;
        noseCollar.position.set(0, 0, -L.handleHalfL + 0.004 * S);
        hGroup.add(noseCollar);

        const swivelHead = markNamedPart(makeMesh(`handle_swivel_${tag}`, swivelHeadGeo, matSteel));
        swivelHead.rotation.x = Math.PI * 0.5;
        swivelHead.position.set(0, 0, -L.handleHalfL - 0.008 * S);
        hGroup.add(swivelHead);

        const swivelYoke = makeMesh(`handle_yoke_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, 0.015 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matBody);
        swivelYoke.position.set(0, 0, -L.handleHalfL - L.swivelLen - 0.004 * S);
        hGroup.add(swivelYoke);

        const cableLock = makeMesh(`cable_lock_${tag}`, cableLockGeo, matSteel);
        cableLock.rotation.x = Math.PI * 0.5;
        cableLock.position.set(0, 0, -L.handleHalfL - L.swivelLen - 0.006 * S);
        hGroup.add(cableLock);

        const tipLocalZ = -L.handleHalfL - L.swivelLen - 0.010 * S;
        const tipX = hx + tipLocalZ * Math.sin(yaw);
        const tipZ = hz + tipLocalZ * Math.cos(yaw);
        const leadPts = [
            [tipX, handleCenterY, tipZ],
            [tipX + sgn * 0.020 * S, handleCenterY * 0.72 + coilY * 0.28, tipZ - 0.030 * S],
            [sgn * (L.coilRx * 0.92), coilY + 0.003 * S, L.coilCenterZ + L.coilRz * 0.68],
            [sgn * (L.coilRx * 0.98), coilY, L.coilCenterZ + L.coilRz * 0.16]
        ];
        const leadMesh = markNamedPart(makeMesh(`cable_lead_${tag}`, makeTaperedTube(leadPts, L.rCable, 18, 10), matCable));
        animGroup.add(leadMesh);
    }

    barrelGeo.dispose();
    gripGeo.dispose();
    ringGeo.dispose();
    buttCapGeo.dispose();
    ledCollarGeo.dispose();
    noseCollarGeo.dispose();
    swivelHeadGeo.dispose();
    cableLockGeo.dispose();

    if (hasSmartCounter) {
        const hostH = handleGroups.r;
        const podY = L.rHandleGrip + L.podH * 0.34;
        const podMesh = markNamedPart(makeMesh(
            'smart_counter_pod',
            makeRecessedPanel(L.podW, L.podH, L.podL, 0.005 * S, 0.0038 * S, 0.0035 * S, { upAxis: '+y' }),
            matBody
        ));
        podMesh.position.set(0, podY, -0.006 * S);
        hostH.add(podMesh);

        mountSurfaceDecal('smart_counter_lcd', podMesh, matLcd, [L.podW * 0.76, L.podL * 0.62], {
            face: '+y', surfaceOffset: 0.0012 * S, insideRecess: true, recessDepth: 0.0030 * S, offsetUV: [0, 0.004 * S]
        });

        const lensMesh = makeMesh('smart_counter_glass', makeRoundedBox(L.podW * 0.80, 0.0022 * S, L.podL * 0.66, 0.001 * S, 1, 2.5), matGlass, false);
        lensMesh.position.set(0, podY + L.podH * 0.5 - 0.0012 * S, -0.010 * S);
        hostH.add(lensMesh);

        for (const [bIdx, bx] of [-0.007 * S, 0.007 * S].entries()) {
            const btn = makeMesh(`smart_counter_btn_${bIdx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.5)), matSteel);
            btn.position.set(bx, podY + L.podH * 0.5 + 0.001 * S, 0.014 * S);
            hostH.add(btn);
        }

        const ledPip = makeMesh('smart_counter_led_pip', makeRoundedBox(0.014 * S, 0.0025 * S, 0.0035 * S, 0.001 * S, 1, 2.5), matGlow, false);
        ledPip.position.set(0, podY + L.podH * 0.5 + 0.001 * S, -0.030 * S);
        hostH.add(ledPip);
    }

    addSocket('grip_l', animGroup, [L.handlePosX, handleCenterY, L.handlePosZ], [0, -L.handleYaw, 0], { provides: 'tool' });
    addSocket('grip_r', animGroup, [-L.handlePosX, handleCenterY, L.handlePosZ], [0, L.handleYaw, 0], { provides: 'tool' });
    addSocket('top_stack', animGroup, [0, handleCenterY + L.rHandleRing, L.coilCenterZ], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_jump_rope_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}