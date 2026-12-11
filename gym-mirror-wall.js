// Asset: gym_mirror_wall | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Commercial-grade multi-panel studio gym mirror wall with heavy rubberized kick-plinth,
// cantilevered hardwood stretch barre, overhead LED valance, HIIT timer display, and rear steel bracing.

export const meta = {
    id: 'gym_mirror_wall',
    name: 'Gym Mirror Wall',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wall_mirror', 'stretch_barre', 'studio_lighting', 'modular_snap'],
    sceneTags: ['gym', 'fitness', 'mirror', 'wall', 'barre', 'studio', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_studio', options: ['iron_studio', 'boutique_oak', 'pro_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panelCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasBarreRail: { type: 'boolean', group: 'structure', default: true },
        hasLightValance: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Studio 3-Panel', values: { colorway: 'iron_studio', accentColor: '', panelCount: 3, hasBarreRail: true, hasLightValance: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Panel Mirror', values: { colorway: 'boutique_oak', accentColor: '', panelCount: 2, hasBarreRail: false, hasLightValance: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Pro 4-Panel Gym Wall', values: { colorway: 'pro_crimson', accentColor: '', panelCount: 4, hasBarreRail: true, hasLightValance: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Studio Glow', values: { colorway: 'iron_studio', accentColor: '#00E5FF', panelCount: 3, hasBarreRail: true, hasLightValance: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Boutique Barre Mirror', values: { colorway: 'boutique_oak', accentColor: '#FF9E2C', panelCount: 2, hasBarreRail: true, hasLightValance: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dumbbell_rack_tier', 'adjustable_weight_bench', 'gym_locker_bank', 'smart_treadmill_pro'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeCanvasDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_studio', 'boutique_oak', 'pro_crimson'], 'iron_studio');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panelCount = clampInt(options.panelCount, 2, 4, 3);
    const hasBarreRail = options.hasBarreRail !== undefined ? Boolean(options.hasBarreRail) : true;
    const hasLightValance = options.hasLightValance !== undefined ? Boolean(options.hasLightValance) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, panelCount, hasBarreRail, hasLightValance, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_studio: { frame: '#2E343D', hardware: '#B8C4D0', rubber: '#23262C', wood: '#9C6B3F', mirror: '#C8DFF0', accent: '#3B8C5A', glow: '#00E5FF' },
        boutique_oak: { frame: '#3C3530', hardware: '#D4A24C', rubber: '#33363C', wood: '#C49562', mirror: '#D6E4EE', accent: '#7A5434', glow: '#FF9E2C' },
        pro_crimson: { frame: '#2A2F38', hardware: '#C4CDD8', rubber: '#1E2126', wood: '#6E4726', mirror: '#C2DCF0', accent: '#C93B4B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_studio;
    const glowHex = resolveHex(accentColor, pal.glow);

    const panelW = 0.74 * S;
    const mullionW = 0.046 * S;
    const frameSideW = 0.068 * S;
    const totalW = panelCount * panelW + (panelCount - 1) * mullionW + 2 * frameSideW;
    const footH = 0.022 * S;
    const plinthH = 0.145 * S;
    const plinthTopY = footH + plinthH;
    const totalH = 2.18 * S;
    const botRailH = 0.065 * S;
    const topRailH = 0.095 * S;
    const mirrorBotY = plinthTopY + botRailH;
    const mirrorTopY = totalH - topRailH;

    const L = strictLayout({
        S,
        panelCount,
        panelW,
        mullionW,
        frameSideW,
        totalW,
        totalH,
        footH,
        plinthH,
        plinthTopY,
        plinthD: 0.34 * S,
        frameD: 0.116 * S,
        backingD: 0.080 * S,
        botRailH,
        topRailH,
        mirrorBotY,
        mirrorTopY,
        mirrorH: mirrorTopY - mirrorBotY,
        barreY: 1.02 * S,
        barreZ: 0.21 * S,
        rBarre: 0.024 * S,
        valanceH: 0.072 * S,
        valanceD: 0.28 * S
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matFrame = makeMat('mat_gym_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'metal', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_gym_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_gym_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matWood = makeMat('mat_gym_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matAccent = makeMat('mat_gym_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.46, metalness: 0.08
    });
    const matMirror = makeMat('mat_gym_mirror', 'glass_clear', {
        color: pal.mirror, roughness: 0.08, metalness: 0.58, hdrMetalness: 0.92,
        clearcoat: 1.0, clearcoatRoughness: 0.05
    });
    const matGlow = makeMat('mat_gym_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matTimerScreen = makeCanvasDecal('mat_gym_timer_screen', (ctx, w, h) => {
        ctx.fillStyle = '#141921';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8F4FA';
        ctx.font = 'bold 96px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('00:45', w * 0.5, h * 0.44, w - 48);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('HIIT · ZONE 4', w * 0.5, h * 0.78, w - 48);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.06,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.22,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_studio;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gym_frame) matByName.mat_gym_frame.color.set(p.frame);
        if (matByName.mat_gym_hardware) matByName.mat_gym_hardware.color.set(p.hardware);
        if (matByName.mat_gym_rubber) matByName.mat_gym_rubber.color.set(p.rubber);
        if (matByName.mat_gym_wood) matByName.mat_gym_wood.color.set(p.wood);
        if (matByName.mat_gym_accent) matByName.mat_gym_accent.color.set(p.accent);
        if (matByName.mat_gym_mirror) matByName.mat_gym_mirror.color.set(p.mirror);
        if (matByName.mat_gym_glow) {
            matByName.mat_gym_glow.color.set(g);
            setDayEmissive(matByName.mat_gym_glow, g, 0.24);
            setNightEmissive(matByName.mat_gym_glow, g, 1.45);
        }
    });

    // 1. Heavy Anti-Vibration Plinth & Dumbbell Kick-Bumper Base
    const plinthMesh = markNamedPart(makeMesh(
        'mirror_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.08 * S, L.plinthH, L.plinthD, 0.020 * S, 2, smooth)),
        matFrame
    ));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0.02 * S);
    animGroup.add(plinthMesh);

    const kickBumper = markNamedPart(makeMesh(
        'mirror_kick_bumper',
        makeRoundedBox(L.totalW + 0.02 * S, 0.072 * S, 0.044 * S, 0.014 * S, 2, 2.4),
        matRubber
    ));
    kickBumper.position.set(0, L.footH + 0.068 * S, L.plinthD * 0.5 + 0.032 * S);
    animGroup.add(kickBumper);

    const plinthAccentStrip = makeMesh(
        'mirror_plinth_accent',
        makeRoundedBox(L.totalW - 0.08 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.5),
        matAccent
    );
    plinthAccentStrip.position.set(0, L.plinthTopY - 0.022 * S, L.plinthD * 0.5 + 0.024 * S);
    animGroup.add(plinthAccentStrip);

    const footGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.046 * S, 0.012 * S], [0.034 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], 10);
    const footCountX = L.panelCount >= 4 ? 3 : 2;
    for (let ix = 0; ix < footCountX; ix++) {
        const fx = footCountX === 2
            ? (ix === 0 ? -1 : 1) * (L.totalW * 0.5 - 0.09 * S)
            : (ix - 1) * (L.totalW * 0.5 - 0.09 * S);
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${ix}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(fx, 0, 0.02 * S + sz * (L.plinthD * 0.5 - 0.055 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Structural Wall Chassis & Perimeter Steel Frame (Non-Overlapping Coplanar-Safe Steps)
    const wallCoreH = L.totalH - L.plinthTopY - 0.04 * S;
    const wallCore = markNamedPart(makeMesh(
        'mirror_wall_backing',
        makeRoundedBox(L.totalW - 0.04 * S, wallCoreH, L.backingD, 0.010 * S, 1, 2.5),
        matFrame
    ));
    wallCore.position.set(0, L.plinthTopY + wallCoreH * 0.5 + 0.01 * S, -0.030 * S);
    animGroup.add(wallCore);

    const frameH = L.totalH - L.plinthTopY;
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameSideW, frameH, L.frameD, 0.014 * S, 2, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.totalW * 0.5 - L.frameSideW * 0.5);
        const stile = markNamedPart(makeMesh(`frame_stile_${tag}`, stileGeo, matFrame));
        stile.position.set(sx, L.plinthTopY + frameH * 0.5, 0);
        animGroup.add(stile);

        const sideTrim = makeMesh(
            `frame_wood_trim_${tag}`,
            makeRoundedBox(0.018 * S, frameH - 0.14 * S, 0.088 * S, 0.006 * S, 1, 2.5),
            matWood
        );
        sideTrim.position.set(sgn * (L.totalW * 0.5 + 0.006 * S), L.plinthTopY + frameH * 0.5, -0.002 * S);
        animGroup.add(sideTrim);
    }
    stileGeo.dispose();

    const innerSpanW = L.totalW - 2 * L.frameSideW;
    const botRail = markNamedPart(makeMesh(
        'frame_rail_bottom',
        bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, L.botRailH, L.frameD, 0.012 * S, 2, smooth)),
        matFrame
    ));
    botRail.position.set(0, L.plinthTopY + L.botRailH * 0.5, 0);
    const topRail = markNamedPart(makeMesh(
        'frame_rail_top',
        bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, L.topRailH, L.frameD, 0.012 * S, 2, smooth)),
        matFrame
    ));
    topRail.position.set(0, L.totalH - L.topRailH * 0.5, 0);
    animGroup.add(botRail, topRail);

    const topCrownCap = makeMesh(
        'frame_top_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.036 * S, 0.028 * S, L.frameD + 0.036 * S, 0.010 * S, 2, smooth)),
        matHardware
    );
    topCrownCap.position.set(0, L.totalH + 0.014 * S, 0);
    animGroup.add(topCrownCap);

    // 3. Multi-Panel Beveled Studio Mirrors, Mullions & Safety J-Clamps
    const mirrorGeo = makeRoundedBox(L.panelW - 0.014 * S, L.mirrorH - 0.014 * S, 0.022 * S, 0.006 * S, 2, 2.6);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.032 * S, 0.026 * S, 0.006 * S, 1, 2.5));
    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mullionW, L.mirrorH, 0.106 * S, 0.010 * S, 2, smooth));
    const startX = -innerSpanW * 0.5;
    const mullionXs = [];

    for (let i = 0; i < L.panelCount; i++) {
        const px = startX + i * (L.panelW + L.mullionW) + L.panelW * 0.5;
        const mirror = markNamedPart(makeMesh(`mirror_panel_${i + 1}`, mirrorGeo, matMirror));
        mirror.position.set(px, L.mirrorBotY + L.mirrorH * 0.5, 0.036 * S);
        animGroup.add(mirror);

        for (const cxSign of [-1, 1]) {
            for (const cySign of [-1, 1]) {
                const clip = makeMesh(`mirror_clamp_${i + 1}_${cxSign > 0 ? 'l' : 'r'}_${cySign > 0 ? 't' : 'b'}`, clampGeo, matHardware);
                clip.position.set(
                    px + cxSign * (L.panelW * 0.30),
                    cySign > 0 ? (L.mirrorTopY - 0.012 * S) : (L.mirrorBotY + 0.012 * S),
                    0.050 * S
                );
                animGroup.add(clip);
            }
        }

        if (i < L.panelCount - 1) {
            const mx = startX + (i + 1) * L.panelW + (i + 0.5) * L.mullionW;
            mullionXs.push(mx);
            const mullion = markNamedPart(makeMesh(`mirror_mullion_${i + 1}`, mullionGeo, matFrame));
            mullion.position.set(mx, L.mirrorBotY + L.mirrorH * 0.5, 0.013 * S);
            animGroup.add(mullion);
        }
    }
    mirrorGeo.dispose();
    clampGeo.dispose();
    mullionGeo.dispose();

    // 4. Asymmetric Hero Focal Accent: Digital HIIT Workout Timer Module
    const timerW = 0.28 * S;
    const timerH = 0.145 * S;
    const timerX = L.totalW * 0.5 - L.frameSideW - timerW * 0.5 - 0.04 * S;
    const timerY = L.totalH - L.topRailH * 0.5;
    const timerBody = markNamedPart(makeMesh(
        'gym_hiit_timer_box',
        bakeConvexEdgeHighlight(makeRoundedBox(timerW, timerH, 0.044 * S, 0.012 * S, 2, 2.5)),
        matFrame
    ));
    timerBody.position.set(timerX, timerY, 0.072 * S);
    animGroup.add(timerBody);
    mountSurfaceDecal('gym_hiit_timer_decal', timerBody, matTimerScreen, [timerW * 0.86, timerH * 0.78], {
        face: '+z', surfaceOffset: 0.0045
    });

    // 5. Optional Hardwood Stretch / Ballet Barre & Cantilevered Brackets (Structure Knob 1)
    if (hasBarreRail) {
        const barreLen = L.totalW - 0.06 * S;
        const barreGeo = makeLatheProfile([
            [0, -barreLen * 0.5], [L.rBarre, -barreLen * 0.5],
            [L.rBarre, barreLen * 0.5], [0, barreLen * 0.5]
        ], 12);
        const barreMesh = markNamedPart(makeMesh('stretch_barre_rail', barreGeo, matWood));
        barreMesh.rotation.z = -Math.PI * 0.5;
        barreMesh.position.set(0, L.barreY, L.barreZ);
        animGroup.add(barreMesh);
        barreGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0], [L.rBarre * 1.15, 0], [L.rBarre * 1.15, 0.028 * S],
            [L.rBarre * 0.85, 0.038 * S], [0, 0.038 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const cap = makeMesh(`barre_endcap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matHardware);
            cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            cap.position.set(sgn * (barreLen * 0.5 - 0.008 * S), L.barreY, L.barreZ);
            animGroup.add(cap);
        }
        capGeo.dispose();

        const bracketXs = [
            -(L.totalW * 0.5 - L.frameSideW * 0.5),
            ...mullionXs,
            (L.totalW * 0.5 - L.frameSideW * 0.5)
        ];
        const flangeGeo = makeRoundedBox(0.040 * S, 0.095 * S, 0.018 * S, 0.005 * S, 1, 2.5);
        const collarGeo = makeLatheProfile([[0, -0.018 * S], [L.rBarre * 1.28, -0.018 * S], [L.rBarre * 1.28, 0.018 * S], [0, 0.018 * S]], 10);
        for (let b = 0; b < bracketXs.length; b++) {
            const bx = bracketXs[b];
            const isOuter = (b === 0 || b === bracketXs.length - 1);
            const wallZ = isOuter ? 0.056 * S : 0.064 * S;

            const flange = makeMesh(`barre_flange_${b + 1}`, flangeGeo, matHardware);
            flange.position.set(bx, L.barreY - 0.048 * S, wallZ + 0.006 * S);
            animGroup.add(flange);

            makeStrutBetween(
                `barre_arm_h_${b + 1}`,
                [bx, L.barreY - 0.048 * S, wallZ],
                [bx, L.barreY - 0.048 * S, L.barreZ],
                0.011 * S, matHardware, { parent: animGroup, embed: 0.012 * S }
            );
            makeStrutBetween(
                `barre_arm_v_${b + 1}`,
                [bx, L.barreY - 0.052 * S, L.barreZ],
                [bx, L.barreY - 0.006 * S, L.barreZ],
                0.011 * S, matHardware, { parent: animGroup, embed: 0.010 * S }
            );

            const collar = makeMesh(`barre_collar_${b + 1}`, collarGeo, matHardware);
            collar.rotation.z = -Math.PI * 0.5;
            collar.position.set(bx, L.barreY, L.barreZ);
            animGroup.add(collar);
        }
        flangeGeo.dispose();
        collarGeo.dispose();
    }

    // 6. Optional Overhead Studio LED Light Valance & Spot Pods (Structure Knob 2)
    if (hasLightValance) {
        const valanceW = L.totalW + 0.05 * S;
        const valanceY = L.totalH + L.valanceH * 0.5 + 0.022 * S;
        const valanceZ = L.valanceD * 0.5 - 0.02 * S;
        const valanceHood = markNamedPart(makeMesh(
            'studio_light_valance',
            bakeConvexEdgeHighlight(makeRoundedBox(valanceW, L.valanceH, L.valanceD, 0.016 * S, 2, smooth)),
            matFrame
        ));
        valanceHood.position.set(0, valanceY, valanceZ);
        animGroup.add(valanceHood);

        const ledStrip = markNamedPart(makeMesh(
            'valance_led_strip',
            makeRoundedBox(L.totalW - 0.14 * S, 0.016 * S, 0.032 * S, 0.005 * S, 1, 2.5),
            matGlow, false
        ));
        ledStrip.position.set(0, valanceY - L.valanceH * 0.5 - 0.002 * S, valanceZ + 0.02 * S);
        animGroup.add(ledStrip);

        const spotBodyGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.034 * S, 0.065 * S], [0.028 * S, 0.072 * S], [0, 0.072 * S]
        ], 10);
        const spotLensGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.008 * S], [0, 0.008 * S]], 10);
        for (let i = 0; i < L.panelCount; i++) {
            const px = startX + i * (L.panelW + L.mullionW) + L.panelW * 0.5;
            const spot = makeMesh(`valance_spot_${i + 1}`, spotBodyGeo, matHardware);
            spot.position.set(px, valanceY - L.valanceH * 0.5 - 0.032 * S, valanceZ + L.valanceD * 0.5 - 0.045 * S);
            spot.rotation.x = 0.36;
            const lens = makeMesh(`valance_spot_lens_${i + 1}`, spotLensGeo, matGlow, false);
            lens.position.set(px, valanceY - L.valanceH * 0.5 - 0.060 * S, valanceZ + L.valanceD * 0.5 - 0.032 * S);
            lens.rotation.x = 0.36;
            animGroup.add(spot, lens);
        }
        spotBodyGeo.dispose();
        spotLensGeo.dispose();
    }

    // 7. Rear Structural Engineering (-Z Face: Wall Cleats, H-Frame Ribs, Service Box & Conduit)
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.10 * S, 0.078 * S, 0.030 * S, 0.008 * S, 1, 2.5));
    for (const [idx, cy] of [L.plinthTopY + 0.34 * S, L.totalH - 0.32 * S].entries()) {
        const cleat = markNamedPart(makeMesh(`rear_wall_cleat_${idx + 1}`, cleatGeo, matHardware));
        cleat.position.set(0, cy, -0.084 * S);
        animGroup.add(cleat);
    }
    cleatGeo.dispose();

    const rearRibXs = [-(L.totalW * 0.5 - 0.14 * S), ...mullionXs, (L.totalW * 0.5 - 0.14 * S)];
    const ribGeo = makeRoundedBox(0.038 * S, wallCoreH - 0.08 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    for (let r = 0; r < rearRibXs.length; r++) {
        const rib = makeMesh(`rear_spine_rib_${r + 1}`, ribGeo, matFrame);
        rib.position.set(rearRibXs[r], L.plinthTopY + wallCoreH * 0.5 + 0.01 * S, -0.074 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const rearBox = markNamedPart(makeMesh(
        'rear_power_junction',
        makeRecessedPanel(0.24 * S, 0.18 * S, 0.048 * S, 0.022 * S, 0.018 * S, 0.006 * S),
        matFrame
    ));
    rearBox.rotation.y = Math.PI;
    rearBox.position.set(-L.totalW * 0.24, L.plinthTopY + 0.86 * S, -0.092 * S);
    animGroup.add(rearBox);

    makeStrutBetween(
        'rear_power_conduit',
        [-L.totalW * 0.24, L.plinthTopY + 0.78 * S, -0.088 * S],
        [-L.totalW * 0.24, L.plinthTopY - 0.02 * S, -0.088 * S],
        0.012 * S, matHardware, { parent: animGroup, embed: 0.015 * S }
    );

    // 8. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.25 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('wall_mount', animGroup, [0, L.totalH * 0.55, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('snap_left', animGroup, [L.totalW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [-L.totalW * 0.5, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider([wallCore, topRail, botRail], { name: 'col_mirror_wall_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([plinthMesh, kickBumper], { name: 'col_mirror_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}