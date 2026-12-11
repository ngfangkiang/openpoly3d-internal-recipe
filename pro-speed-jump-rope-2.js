// Asset: pro_speed_jump_rope | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Pro speed jump rope with 360° CNC swivel heads, continuous coiled cable, optional LCD pod, ballast weights & gym dock.
// Archetype: ergonomic_furniture | Rig: static_diorama | Shading: hybrid

export const meta = {
    id: 'pro_speed_jump_rope',
    name: 'Pro Speed Jump Rope',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['fitness_cardio', 'handheld_training', 'digital_counter', 'coiled_storage'],
    sceneTags: ['jump_rope', 'skipping_rope', 'gym', 'fitness', 'cardio', 'sports', 'equipment', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_carbon', options: ['crimson_carbon', 'volt_titanium', 'cobalt_rubber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilRadius: { type: 'number', group: 'proportion', default: 0.17, min: 0.14, max: 0.21, step: 0.01 },
        handleStyle: { type: 'select', group: 'structure', default: 'digital_pro', options: ['digital_pro', 'weighted_alloy', 'classic_slim'] },
        hasCarryingCradle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Digital Pro',
            values: { colorway: 'crimson_carbon', accentColor: '', coilRadius: 0.17, handleStyle: 'digital_pro', hasCarryingCradle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Slim Rope',
            values: { colorway: 'cobalt_rubber', accentColor: '', coilRadius: 0.14, handleStyle: 'classic_slim', hasCarryingCradle: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Weighted Alloy Studio',
            values: { colorway: 'volt_titanium', accentColor: '', coilRadius: 0.21, handleStyle: 'weighted_alloy', hasCarryingCradle: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Cardio Telemetry',
            values: { colorway: 'crimson_carbon', accentColor: '#00E5FF', coilRadius: 0.18, handleStyle: 'digital_pro', hasCarryingCradle: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Free-Coil Weighted Set',
            values: { colorway: 'volt_titanium', accentColor: '#FF9E2C', coilRadius: 0.16, handleStyle: 'weighted_alloy', hasCarryingCradle: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['adjustable_gym_dumbbell', 'pro_kettlebell_set', 'fitness_weight_bench', 'gym_storage_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_carbon', 'volt_titanium', 'cobalt_rubber'], 'crimson_carbon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilRadius = clamp(options.coilRadius, 0.14, 0.21, 0.17);
    const handleStyle = pick(options.handleStyle, ['digital_pro', 'weighted_alloy', 'classic_slim'], 'digital_pro');
    const hasCarryingCradle = options.hasCarryingCradle !== undefined ? Boolean(options.hasCarryingCradle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, coilRadius, handleStyle, hasCarryingCradle, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_carbon: { body: '#2C323B', grip: '#1E2229', accent: '#C93B4B', cable: '#D64550', steel: '#BCC8D4', cradle: '#262B33', glow: '#00E5FF' },
        volt_titanium: { body: '#47505C', grip: '#252930', accent: '#B8D432', cable: '#A5C92A', steel: '#C4CFD9', cradle: '#2B3038', glow: '#B8FF3B' },
        cobalt_rubber: { body: '#2B5EA8', grip: '#1F242C', accent: '#E09F3E', cable: '#2F6FD6', steel: '#B6C2CE', cradle: '#242932', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_carbon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isDigital = handleStyle === 'digital_pro';
    const isWeighted = handleStyle === 'weighted_alloy';

    const rCable = 0.0048 * S;
    const rHandle = (isWeighted ? 0.0175 : handleStyle === 'classic_slim' ? 0.0145 : 0.0165) * S;
    const handleLen = (isWeighted ? 0.178 : handleStyle === 'classic_slim' ? 0.152 : 0.168) * S;
    const cradleH = hasCarryingCradle ? 0.024 * S : 0.0;
    const rCoil = coilRadius * S;

    const L = strictLayout({
        S,
        rCoil,
        rCable,
        rHandle,
        handleLen,
        swivelLen: 0.036 * S,
        ballastLen: isWeighted ? 0.026 * S : 0.0,
        cradleH,
        cradleW: rCoil * 2.38,
        cradleD: rCoil * 2.28,
        coilCenterY: hasCarryingCradle ? cradleH + rCable * 1.05 : rCable * 1.05,
        coilCenterZ: -0.015 * S,
        handleX: Math.min(rCoil * 0.42, 0.068 * S),
        handleY: hasCarryingCradle ? cradleH + 0.026 * S + rHandle : rHandle + rCable * 1.9,
        handleZ: rCoil * 0.18,
        handleTiltX: hasCarryingCradle ? 0.18 : 0.06,
        handleYawY: 0.16,
        lcdW: 0.024 * S,
        lcdH: 0.044 * S,
        badgeD: 0.042 * S,
        hasCradle: hasCarryingCradle,
        isDigital,
        isWeighted,
        smoothness: roleProfile.smoothness
    });

    const matBody = makeMat('mat_rope_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.40, hdrMetalness: 0.72, weathering: 'subtle'
    });
    const matGrip = makeMat('mat_rope_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matAccent = makeMat('mat_rope_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_rope_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCable = makeMat('mat_rope_cable', 'cloth_accent', {
        color: pal.cable, roughness: 0.46, metalness: 0.04, microKind: 'rubber'
    });
    const matCradle = makeMat('mat_rope_cradle', 'stone_mineral', {
        color: pal.cradle, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_rope_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.30, depthWrite: false
    });
    const matGlow = makeMat('mat_rope_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matLcd = makeCanvasDecal('mat_rope_lcd', (ctx, w, h) => {
        ctx.fillStyle = '#0B141E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3A54';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 58px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('0428', w * 0.5, h * 0.38, w - 28);
        ctx.fillStyle = '#9EC8E0';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('JUMPS', w * 0.5, h * 0.54, w - 28);
        ctx.fillStyle = '#E8F4FA';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('142 BPM', w * 0.5, h * 0.74, w - 28);
        ctx.fillStyle = '#6FA2BF';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('03:45', w * 0.5, h * 0.90, w - 28);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.20,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matBadge = makeCanvasDecal('mat_rope_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1D222A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#EEF4FA';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PRO', w * 0.5, h * 0.44, w * 0.70);
        ctx.fillStyle = pal.accent;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('SPEED 360', w * 0.5, h * 0.66, w * 0.72);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_carbon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rope_body) matByName.mat_rope_body.color.set(p.body);
        if (matByName.mat_rope_grip) matByName.mat_rope_grip.color.set(p.grip);
        if (matByName.mat_rope_accent) matByName.mat_rope_accent.color.set(p.accent);
        if (matByName.mat_rope_steel) matByName.mat_rope_steel.color.set(p.steel);
        if (matByName.mat_rope_cable) matByName.mat_rope_cable.color.set(p.cable);
        if (matByName.mat_rope_cradle) matByName.mat_rope_cradle.color.set(p.cradle);
        if (matByName.mat_rope_glow) {
            matByName.mat_rope_glow.color.set(g);
            setDayEmissive(matByName.mat_rope_glow, g, 0.22);
            setNightEmissive(matByName.mat_rope_glow, g, 1.55);
        }
    });

    // 1. Optional Studio Gym Carrying Cradle / Display Dock
    if (L.hasCradle) {
        const cradleDeck = markNamedPart(makeMesh(
            'rope_cradle_base',
            bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.012 * S, 2, 2.5)),
            matCradle
        ));
        cradleDeck.position.set(0, L.cradleH * 0.5, L.coilCenterZ);
        animGroup.add(cradleDeck);

        const recessTray = makeMesh(
            'rope_cradle_recess',
            makeRecessedPanel(L.cradleW * 0.88, 0.014 * S, L.cradleD * 0.88, 0.018 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' }),
            matGrip
        );
        recessTray.position.set(0, L.cradleH + 0.003 * S, L.coilCenterZ);
        animGroup.add(recessTray);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const saddleBlock = markNamedPart(makeMesh(
                `rope_cradle_saddle_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.030 * S, 0.092 * S, 0.008 * S, 2, 2.4)),
                matBody
            ));
            saddleBlock.position.set(sgn * L.handleX, L.cradleH + 0.013 * S, L.handleZ + 0.006 * S);
            saddleBlock.rotation.y = sgn * L.handleYawY;
            animGroup.add(saddleBlock);

            const bracketA = [sgn * (L.cradleW * 0.44), L.cradleH * 0.5, L.coilCenterZ - L.cradleD * 0.34];
            const bracketB = [sgn * (L.cradleW * 0.44), L.cradleH * 0.5, L.coilCenterZ + L.cradleD * 0.34];
            makeStrutBetween(`rope_cradle_rail_${tag}`, bracketA, bracketB, 0.006 * S, matSteel, { parent: animGroup, embed: 0.008 * S });

            for (const bz of [-1, 1]) {
                const bolt = makeMesh(`rope_cradle_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.008 * S, 6), matAccent);
                bolt.position.set(sgn * (L.cradleW * 0.40), L.cradleH + 0.003 * S, L.coilCenterZ + bz * (L.cradleD * 0.38));
                animGroup.add(bolt);
            }
        }

        // Front studio badge medallion (circular decal cleanly fitted inside bezel)
        const badgeDiskGeo = makeLatheProfile([[0, 0], [L.badgeD * 0.54, 0], [L.badgeD * 0.52, 0.008 * S], [0, 0.008 * S]], 16);
        const badgeDisk = markNamedPart(makeMesh('rope_cradle_badge_bezel', badgeDiskGeo, matSteel));
        badgeDisk.rotation.x = Math.PI * 0.5;
        mountOnBounds(badgeDisk, cradleDeck, '+z', 0.003 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('rope_cradle_badge_decal', badgeDisk, matBadge, [L.badgeD * 0.88, L.badgeD * 0.88], {
            face: '+z', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
        });
        badgeDiskGeo.dispose();

        // Back 3/4 polish: rear cord-management cleat on -Z
        const rearCleat = markNamedPart(makeMesh(
            'rope_cradle_rear_cleat',
            bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.016 * S, 0.020 * S, 0.005 * S, 2, 2.4)),
            matSteel
        ));
        mountOnBounds(rearCleat, cradleDeck, '-z', 0.004 * S, [0, 0, 0], animGroup);
    }

    // 2. Left & Right Ergonomic Speed-Rope Handles (with 360° Bearing Swivels)
    const halfH = L.handleLen * 0.5;
    const handleBodyGeo = makeLatheProfile([
        [0, -halfH],
        [L.rHandle * 0.78, -halfH],
        [L.rHandle * 0.96, -halfH + 0.012 * S],
        [L.rHandle * 1.04, -halfH * 0.25],
        [L.rHandle * 0.94, halfH * 0.45],
        [L.rHandle * 0.84, halfH - 0.010 * S],
        [L.rHandle * 0.72, halfH],
        [0, halfH]
    ], 16);

    const gripSleeveGeo = makeLatheProfile([
        [0, -halfH * 0.68],
        [L.rHandle * 1.08, -halfH * 0.64],
        [L.rHandle * 1.12, -halfH * 0.15],
        [L.rHandle * 1.06, halfH * 0.42],
        [L.rHandle * 0.96, halfH * 0.52],
        [0, halfH * 0.54]
    ], 16);

    const accentRingGeo = new THREE.TorusGeometry(L.rHandle * 1.04, 0.0034 * S, 8, 18);
    accentRingGeo.rotateX(Math.PI * 0.5);

    const bearingCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rHandle * 0.78, 0],
        [L.rHandle * 0.80, 0.011 * S],
        [L.rHandle * 0.62, 0.018 * S],
        [0, 0.018 * S]
    ], 14);

    const swivelHeadGeo = makeLatheProfile([
        [0, 0],
        [L.rHandle * 0.46, 0],
        [L.rHandle * 0.52, 0.010 * S],
        [L.rHandle * 0.34, 0.022 * S],
        [0, 0.022 * S]
    ], 12);

    const pommelCapGeo = makeLatheProfile([
        [0, 0],
        [L.rHandle * 0.86, 0],
        [L.rHandle * 0.90, 0.012 * S],
        [L.rHandle * 0.74, 0.018 * S],
        [0, 0.018 * S]
    ], 14);

    const ballastGeo = L.isWeighted ? makeLatheProfile([
        [0, 0],
        [L.rHandle * 0.88, 0],
        [L.rHandle * 0.96, 0.006 * S],
        [L.rHandle * 0.96, L.ballastLen - 0.005 * S],
        [L.rHandle * 0.76, L.ballastLen],
        [0, L.ballastLen]
    ], 14) : null;

    const swivelWorldAnchors = {};
    const handleGroups = {};

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hGrp = markNamedPart(makeGroup(`rope_handle_${tag}`));
        hGrp.position.set(sgn * L.handleX, L.handleY, L.handleZ);
        hGrp.rotation.set(-Math.PI * 0.5 + L.handleTiltX, sgn * L.handleYawY, 0);
        animGroup.add(hGrp);
        handleGroups[tag] = hGrp;

        const bodyMesh = markNamedPart(makeMesh(`rope_handle_body_${tag}`, handleBodyGeo, matBody));
        const gripMesh = markNamedPart(makeMesh(`rope_handle_grip_${tag}`, gripSleeveGeo, matGrip));
        const ringTop = makeMesh(`rope_handle_ring_top_${tag}`, accentRingGeo, matAccent);
        ringTop.position.set(0, halfH * 0.54, 0);
        const ringBot = makeMesh(`rope_handle_ring_bot_${tag}`, accentRingGeo, matAccent);
        ringBot.position.set(0, -halfH * 0.68, 0);

        const collar = makeMesh(`rope_bearing_collar_${tag}`, bearingCollarGeo, matSteel);
        collar.position.set(0, halfH - 0.004 * S, 0);

        const swivel = markNamedPart(makeMesh(`rope_swivel_head_${tag}`, swivelHeadGeo, matSteel));
        swivel.position.set(0, halfH + 0.012 * S, 0);

        const yoke = makeMesh(`rope_swivel_yoke_${tag}`, makeRoundedBox(0.012 * S, 0.014 * S, 0.009 * S, 0.003 * S, 1, 2.4), matAccent);
        yoke.position.set(0, halfH + 0.034 * S, 0);

        const yokePin = makeMesh(`rope_swivel_pin_${tag}`, new THREE.CylinderGeometry(0.0026 * S, 0.0026 * S, 0.015 * S, 8), matSteel);
        yokePin.rotation.z = Math.PI * 0.5;
        yokePin.position.set(0, halfH + 0.036 * S, 0);

        const pommel = makeMesh(`rope_pommel_cap_${tag}`, pommelCapGeo, matSteel);
        pommel.rotation.x = Math.PI;
        pommel.position.set(0, -halfH + 0.004 * S, 0);

        const endBolt = makeMesh(`rope_end_bolt_${tag}`, new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.006 * S, 6), matAccent);
        endBolt.position.set(0, -halfH - 0.015 * S, 0);

        hGrp.add(bodyMesh, gripMesh, ringTop, ringBot, collar, swivel, yoke, yokePin, pommel, endBolt);

        // Weighted alloy ballast extension on both handles
        if (L.isWeighted && ballastGeo) {
            const ballast = markNamedPart(makeMesh(`rope_ballast_weight_${tag}`, ballastGeo, matAccent));
            ballast.rotation.x = Math.PI;
            ballast.position.set(0, -halfH - 0.010 * S, 0);
            const ballastRing = makeMesh(`rope_ballast_collar_${tag}`, accentRingGeo, matSteel);
            ballastRing.scale.set(0.88, 0.88, 0.88);
            ballastRing.position.set(0, -halfH - 0.012 * S - L.ballastLen * 0.5, 0);
            endBolt.position.set(0, -halfH - 0.010 * S - L.ballastLen - 0.002 * S, 0);
            hGrp.add(ballast, ballastRing);
        }

        // Digital Pro LCD telemetry pod (asymmetric hero detail on Right handle + ergonomic thumb pad on Left)
        if (L.isDigital && tag === 'r') {
            const pod = markNamedPart(makeMesh(
                'rope_lcd_pod',
                bakeConvexEdgeHighlight(makeRoundedBox(L.lcdW + 0.008 * S, L.lcdH + 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.4)),
                matBody
            ));
            pod.position.set(0, halfH * 0.04, L.rHandle * 0.92);
            hGrp.add(pod);

            mountSurfaceDecal('rope_lcd_screen_decal', pod, matLcd, [L.lcdW * 0.92, L.lcdH * 0.88], {
                face: '+z', shape: 'rect', surfaceOffset: 0.002 * S, parent: hGrp
            });

            const lcdLens = makeMesh('rope_lcd_glass_lens', makeRoundedBox(L.lcdW * 0.96, L.lcdH * 0.92, 0.0025 * S, 0.001 * S, 1, 2.4), matGlass, false);
            lcdLens.position.set(0, halfH * 0.04, L.rHandle * 0.92 + 0.0082 * S);

            const btnMode = makeMesh('rope_btn_mode', makeRoundedBox(0.007 * S, 0.005 * S, 0.005 * S, 0.0015 * S, 1, 2.2), matAccent);
            btnMode.position.set(-0.006 * S, halfH * 0.04 - L.lcdH * 0.58, L.rHandle * 0.92 + 0.005 * S);
            const btnReset = makeMesh('rope_btn_reset', makeRoundedBox(0.007 * S, 0.005 * S, 0.005 * S, 0.0015 * S, 1, 2.2), matSteel);
            btnReset.position.set(0.006 * S, halfH * 0.04 - L.lcdH * 0.58, L.rHandle * 0.92 + 0.005 * S);
            hGrp.add(lcdLens, btnMode, btnReset);
        } else if (L.isDigital && tag === 'l') {
            const thumbPad = makeMesh(
                'rope_thumb_rest_l',
                makeRoundedBox(0.016 * S, 0.036 * S, 0.007 * S, 0.003 * S, 2, 2.4),
                matAccent
            );
            thumbPad.position.set(0, halfH * 0.08, L.rHandle * 0.96);
            hGrp.add(thumbPad);
        }

        // Localized LED cadence ring on right swivel neck (<= 10% emissive budget)
        if (tag === 'r') {
            const ledRing = makeMesh('rope_cadence_led_ring', new THREE.TorusGeometry(L.rHandle * 0.78, 0.0022 * S, 8, 16), matGlow, false);
            ledRing.rotation.x = Math.PI * 0.5;
            ledRing.position.set(0, halfH + 0.008 * S, 0);
            hGrp.add(ledRing);
        }

        hGrp.updateMatrix();
        const tipLocal = new THREE.Vector3(0, halfH + 0.036 * S, 0).applyMatrix4(hGrp.matrix);
        swivelWorldAnchors[tag] = [tipLocal.x, tipLocal.y, tipLocal.z];
    }

    handleBodyGeo.dispose();
    gripSleeveGeo.dispose();
    accentRingGeo.dispose();
    bearingCollarGeo.dispose();
    swivelHeadGeo.dispose();
    pommelCapGeo.dispose();
    if (ballastGeo) ballastGeo.dispose();

    // 3. Continuous Multi-Turn Coiled Speed Cable (Physically Anchored Inside Both Swivel Eyelets)
    const pL = swivelWorldAnchors.l;
    const pR = swivelWorldAnchors.r;
    const cablePts = [];

    // Smooth lead-in from Left swivel (+X) down into coil
    cablePts.push(pL);
    cablePts.push([pL[0] + 0.035 * S, (pL[1] + L.coilCenterY) * 0.58, pL[2] - 0.038 * S]);

    const coilTurns = 2.25;
    const coilSteps = 64;
    const startAng = Math.PI * 0.72;
    const endAng = startAng + Math.PI * 2.0 * coilTurns;

    for (let i = 0; i <= coilSteps; i++) {
        const u = i / coilSteps;
        const ang = startAng + (endAng - startAng) * u;
        const radialStep = (u - 0.5) * L.rCable * 4.4;
        const rHere = L.rCoil + radialStep;
        const yStack = L.coilCenterY + Math.sin(u * Math.PI) * L.rCable * 1.45;
        const x = Math.sin(ang) * rHere;
        const z = L.coilCenterZ + Math.cos(ang) * rHere * 0.94;
        cablePts.push([x, yStack, z]);
    }

    // Smooth lead-out from coil up into Right swivel (-X)
    cablePts.push([pR[0] - 0.035 * S, (pR[1] + L.coilCenterY) * 0.58, pR[2] - 0.038 * S]);
    cablePts.push(pR);

    const mainCableGeo = makeTaperedTube(cablePts, L.rCable, 96, 10, { capEnds: true });
    const mainCableMesh = markNamedPart(makeMesh('rope_main_cable', mainCableGeo, matCable));
    animGroup.add(mainCableMesh);

    // Protective anti-wear street guard sleeve around front-outer coil arc
    const wearPts = [];
    for (let i = 0; i <= 14; i++) {
        const u = i / 14;
        const ang = -0.58 + u * 1.16;
        const rOuter = L.rCoil + L.rCable * 2.2;
        wearPts.push([Math.sin(ang) * rOuter, L.coilCenterY + L.rCable * 0.72, L.coilCenterZ + Math.cos(ang) * rOuter * 0.94]);
    }
    const wearSleeveMesh = markNamedPart(makeMesh('rope_wear_sleeve', makeTaperedTube(wearPts, L.rCable * 1.48, 22, 10, { capEnds: true }), matGrip));
    animGroup.add(wearSleeveMesh);

    // CNC cable length-adjuster crimp stops near both swivels
    const crimpGeo = makeLatheProfile([[0, 0], [L.rCable * 1.75, 0], [L.rCable * 1.75, 0.012 * S], [0, 0.012 * S]], 10);
    for (const tag of ['l', 'r']) {
        const anchor = swivelWorldAnchors[tag];
        const nextPt = tag === 'l' ? cablePts[1] : cablePts[cablePts.length - 2];
        const dir = new THREE.Vector3(nextPt[0] - anchor[0], nextPt[1] - anchor[1], nextPt[2] - anchor[2]).normalize();
        const crimp = makeMesh(`rope_cable_crimp_${tag}`, crimpGeo, matSteel);
        crimp.position.set(anchor[0] + dir.x * 0.010 * S, anchor[1] + dir.y * 0.010 * S, anchor[2] + dir.z * 0.010 * S);
        crimp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        animGroup.add(crimp);
    }
    crimpGeo.dispose();

    // Rear Velcro/Rubber Cinch Keeper Strap + Buckle binding the coiled cable on -Z (back_34 focal detail)
    const rearCoilZ = L.coilCenterZ - L.rCoil * 0.94;
    const cinchStrap = markNamedPart(makeMesh(
        'rope_cinch_strap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.rCable * 3.8, L.rCable * 7.2, 0.004 * S, 2, 2.4)),
        matCradle
    ));
    cinchStrap.position.set(0, L.coilCenterY + L.rCable * 0.75, rearCoilZ);
    const cinchBuckle = makeMesh(
        'rope_cinch_buckle',
        makeRoundedBox(0.030 * S, 0.008 * S, 0.016 * S, 0.0025 * S, 1, 2.4),
        matAccent
    );
    cinchBuckle.position.set(0, L.coilCenterY + L.rCable * 2.55, rearCoilZ);
    animGroup.add(cinchStrap, cinchBuckle);

    // 4. Sockets & Colliders
    addSocket('grip_l', handleGroups.l, [0, 0, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('grip_r', handleGroups.r, [0, 0, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('top_stack', animGroup, [0, L.handleY + L.rHandle * 1.4, L.coilCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_jump_rope_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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