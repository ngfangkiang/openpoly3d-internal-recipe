// Asset: minimalist_white_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (seating_lounge) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'minimalist_white_chair',
    name: 'Minimalist White Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'interior_decor', 'minimalist_furniture'],
    sceneTags: ['chair', 'minimalist', 'white', 'nordic', 'furniture', 'interior', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_white', options: ['nordic_white', 'gallery_ivory', 'monochrome_snow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backHeight: { type: 'number', group: 'proportion', default: 0.82, min: 0.74, max: 0.92, step: 0.03 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        hasCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nordic White Hero', values: { colorway: 'nordic_white', accentColor: '', backHeight: 0.82, hasArmrests: true, hasCushion: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Armless Cafe Shell', values: { colorway: 'monochrome_snow', accentColor: '', backHeight: 0.74, hasArmrests: false, hasCushion: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'High-Back Gallery', values: { colorway: 'gallery_ivory', accentColor: '', backHeight: 0.92, hasArmrests: true, hasCushion: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Lounge Glow', values: { colorway: 'nordic_white', accentColor: '#FF9E2C', backHeight: 0.85, hasArmrests: true, hasCushion: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armless Cushioned', values: { colorway: 'gallery_ivory', accentColor: '#00E5FF', backHeight: 0.80, hasArmrests: false, hasCushion: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['nordic_round_dining_table', 'minimalist_floor_lamp', 'scandinavian_sideboard_cabinet', 'sculpted_bar_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_white', 'gallery_ivory', 'monochrome_snow'], 'nordic_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backHeight = clamp(options.backHeight, 0.74, 0.92, 0.82);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, backHeight, hasArmrests, hasCushion, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nordic_white: { shell: '#F5F6F8', cushion: '#EBE5DC', leg: '#D7BE9C', hardware: '#C8D0D8', glide: '#383E47', glow: '#FF9E2C' },
        gallery_ivory: { shell: '#F8F4EC', cushion: '#DDD3C5', leg: '#B58E63', hardware: '#D4A24C', glide: '#3A3530', glow: '#FFD07B' },
        monochrome_snow: { shell: '#F2F5F8', cushion: '#DCE2EA', leg: '#E3E7EC', hardware: '#A9B4C2', glide: '#2E333B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = clamp(roleProfile?.smoothness, 2.25, 2.65, 2.48);
    const seatShellTopY = 0.45 * S;
    const seatThick = 0.044 * S;
    const cushionH = 0.036 * S;
    const totalH = backHeight * S;
    const backH = Math.max(0.22 * S, totalH - (seatShellTopY + 0.11 * S));

    const L = strictLayout({
        S,
        seatW: 0.48 * S,
        seatD: 0.46 * S,
        seatThick,
        seatShellTopY,
        seatCenterY: seatShellTopY - seatThick * 0.5,
        seatTopY: hasCushion ? seatShellTopY + cushionH * 0.82 : seatShellTopY,
        cushionH,
        hubW: 0.34 * S,
        hubH: 0.032 * S,
        hubD: 0.32 * S,
        hubY: seatShellTopY - seatThick - 0.012 * S,
        glideH: 0.014 * S,
        legTopX: 0.165 * S,
        legTopZ: 0.150 * S,
        legBotX: 0.225 * S,
        legBotZ: 0.215 * S,
        rLegTop: 0.020 * S,
        rLegBot: 0.0125 * S,
        rStretcher: 0.0085 * S,
        rSpine: 0.014 * S,
        rArm: 0.017 * S,
        totalH,
        backH,
        backCenterY: totalH - backH * 0.5,
        backZ: -0.225 * S,
        armY: seatShellTopY + 0.195 * S
    });

    const matShell = makeMat('mat_chair_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.40, metalness: 0.04,
        aoMode: 'warm', weathering: 'none'
    });
    const matCushion = makeMat('mat_chair_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.86, metalness: 0.0,
        microKind: 'cloth_fold', aoMode: 'warm', weathering: 'none'
    });
    const matLegs = makeMat('mat_chair_legs', 'wood_natural', {
        color: pal.leg, roughness: 0.72, metalness: 0.02,
        microKind: 'wood', aoMode: 'warm', weathering: 'none'
    });
    const matHardware = makeMat('mat_chair_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlide = makeMat('mat_chair_glide', 'secondary_trim', {
        color: pal.glide, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_chair_maker_badge', (ctx, w, h) => {
        ctx.fillStyle = '#F2F4F7';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8C96A4';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2E3440';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NORDIC · 01', w * 0.5, h * 0.42, w - 44);
        ctx.fillStyle = '#6B7482';
        ctx.font = '600 20px sans-serif';
        ctx.fillText('STUDIO EDITION', w * 0.5, h * 0.72, w - 44);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_shell) matByName.mat_chair_shell.color.set(p.shell);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(p.cushion);
        if (matByName.mat_chair_legs) matByName.mat_chair_legs.color.set(p.leg);
        if (matByName.mat_chair_hardware) matByName.mat_chair_hardware.color.set(p.hardware);
        if (matByName.mat_chair_glide) matByName.mat_chair_glide.color.set(p.glide);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.08);
            setNightEmissive(matByName.mat_chair_glow, g, 1.45);
        }
    });

    // Primary: Sculpted waterfall white seat pan + structural under-frame cradle
    const seatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.020 * S, 3, smooth));
    const seatMesh = markNamedPart(makeMesh('chair_seat_shell', seatGeo, matShell));
    seatMesh.position.set(0, L.seatCenterY, 0);
    animGroup.add(seatMesh);

    const lipPts = [
        [-L.seatW * 0.44, L.seatCenterY - 0.004 * S, L.seatD * 0.47],
        [-L.seatW * 0.22, L.seatCenterY - 0.002 * S, L.seatD * 0.50],
        [0, L.seatCenterY - 0.002 * S, L.seatD * 0.505],
        [L.seatW * 0.22, L.seatCenterY - 0.002 * S, L.seatD * 0.50],
        [L.seatW * 0.44, L.seatCenterY - 0.004 * S, L.seatD * 0.47]
    ];
    const seatLip = makeMesh('chair_seat_waterfall_lip', makeTaperedTube(lipPts, 0.019 * S, 12, 10), matShell);
    animGroup.add(seatLip);

    const hubMesh = markNamedPart(makeMesh(
        'chair_underframe_hub',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.010 * S, 2, 2.5)),
        matHardware
    ));
    hubMesh.position.set(0, L.hubY, -0.005 * S);
    animGroup.add(hubMesh);

    const underTrim = makeMesh(
        'chair_underseat_trim_ring',
        makeRoundedBox(L.seatW * 0.82, 0.014 * S, L.seatD * 0.80, 0.007 * S, 2, 2.6),
        matShell
    );
    underTrim.position.set(0, L.seatCenterY - L.seatThick * 0.5 + 0.002 * S, 0);
    animGroup.add(underTrim);

    // Localized subtle under-seat ambient light bar (<= 5% surface accent)
    const glowBar = markNamedPart(makeMesh(
        'chair_underseat_glow_bar',
        makeRoundedBox(L.hubW * 0.62, 0.009 * S, 0.014 * S, 0.004 * S, 1, 2.5),
        matGlow,
        false
    ));
    glowBar.position.set(0, L.hubY - L.hubH * 0.5 - 0.002 * S, L.hubD * 0.46);
    animGroup.add(glowBar);

    // Secondary: 4 Splayed Turned Legs (makeLatheProfile) + Ferrules + Glides + Upper Collars + H-Stretchers
    const upAxis = new THREE.Vector3(0, 1, 0);
    const sampleDir = new THREE.Vector3(L.legTopX - L.legBotX, L.hubY - L.glideH, L.legTopZ - L.legBotZ);
    const legLen = sampleDir.length() + 0.012 * S;

    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot, 0],
        [L.rLegBot * 1.08, legLen * 0.16],
        [L.rLegTop * 0.86, legLen * 0.65],
        [L.rLegTop, legLen],
        [0, legLen]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot * 1.06, 0],
        [L.rLegBot * 1.15, 0.062 * S],
        [0, 0.062 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, legLen - 0.056 * S],
        [L.rLegTop * 1.18, legLen - 0.056 * S],
        [L.rLegTop * 1.28, legLen - 0.008 * S],
        [0, legLen - 0.008 * S]
    ], 12);
    const glideGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot * 1.24, 0],
        [L.rLegBot * 1.18, L.glideH + 0.004 * S],
        [0, L.glideH + 0.004 * S]
    ], 12);

    const stretchPts = {};
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pBot = new THREE.Vector3(sx * L.legBotX, L.glideH, sz * L.legBotZ);
            const pTop = new THREE.Vector3(sx * L.legTopX, L.hubY + 0.006 * S, sz * L.legTopZ);
            const dir = pTop.clone().sub(pBot).normalize();
            const q = new THREE.Quaternion().setFromUnitVectors(upAxis, dir);

            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matLegs));
            leg.position.copy(pBot);
            leg.quaternion.copy(q);

            const ferrule = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matHardware);
            ferrule.position.copy(pBot);
            ferrule.quaternion.copy(q);

            const collar = makeMesh(`chair_leg_collar_${tag}`, collarGeo, matHardware);
            collar.position.copy(pBot);
            collar.quaternion.copy(q);

            const glide = makeMesh(`chair_glide_${tag}`, glideGeo, matGlide);
            glide.position.set(pBot.x, 0, pBot.z);

            animGroup.add(leg, ferrule, collar, glide);

            const pMid = pBot.clone().addScaledVector(dir, legLen * 0.34);
            stretchPts[tag] = [pMid.x, pMid.y, pMid.z];
        }
        const side = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `chair_stretcher_${side}`,
            stretchPts[`${side}_b`],
            stretchPts[`${side}_f`],
            L.rStretcher,
            matHardware,
            { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    collarGeo.dispose();
    glideGeo.dispose();

    const crossL = [
        (stretchPts.l_b[0] + stretchPts.l_f[0]) * 0.5,
        (stretchPts.l_b[1] + stretchPts.l_f[1]) * 0.5,
        (stretchPts.l_b[2] + stretchPts.l_f[2]) * 0.5
    ];
    const crossR = [
        (stretchPts.r_b[0] + stretchPts.r_f[0]) * 0.5,
        (stretchPts.r_b[1] + stretchPts.r_f[1]) * 0.5,
        (stretchPts.r_b[2] + stretchPts.r_f[2]) * 0.5
    ];
    makeStrutBetween('chair_stretcher_cross', crossL, crossR, L.rStretcher * 0.95, matHardware, {
        parent: animGroup, embed: 0.012 * S, radialSeg: 10
    });

    // Secondary: Swept Rear Backrest Support Spines (visible structural detail from BACK 3/4)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const spinePts = [
            [sx * L.hubW * 0.34, L.hubY, -L.hubD * 0.30],
            [sx * L.seatW * 0.25, L.seatCenterY - 0.008 * S, -L.seatD * 0.45],
            [sx * L.seatW * 0.23, L.seatShellTopY + 0.08 * S, L.backZ - 0.024 * S],
            [sx * L.seatW * 0.21, L.backCenterY + L.backH * 0.14, L.backZ - 0.022 * S]
        ];
        const spine = markNamedPart(makeMesh(
            `chair_back_upright_${tag}`,
            makeTaperedTube(spinePts, [L.rSpine * 1.15, L.rSpine, L.rSpine * 0.92, L.rSpine * 0.80], 14, 10),
            matHardware
        ));
        animGroup.add(spine);
    }

    // Primary + Tertiary: Curved Ergonomic Backrest Shell, Top Crest Trim, Rear Spine Plate & Maker Badge
    const backGroup = makeGroup('chair_backrest_group');
    backGroup.position.set(0, L.backCenterY, L.backZ);
    backGroup.rotation.x = -0.10;
    animGroup.add(backGroup);

    const backShellGeo = makeCurvedPatch(L.seatW * 0.96, L.backH, 0.028 * S, -0.34, -0.05, { segX: 14, segY: 8, oval: 0.18 });
    const backShell = markNamedPart(makeMesh('chair_backrest_shell', backShellGeo, matShell));
    backGroup.add(backShell);

    const crestPts = [];
    for (let i = 0; i <= 6; i++) {
        const u = (i / 6) * 2 - 1;
        const x = u * L.seatW * 0.44;
        const z = (u * u) * 0.052 * S;
        const y = L.backH * 0.47 - (u * u) * 0.010 * S;
        crestPts.push([x, y, z]);
    }
    const backCrest = makeMesh('chair_backrest_crest_trim', makeTaperedTube(crestPts, 0.011 * S, 14, 8), matShell);
    backGroup.add(backCrest);

    const spinePlate = markNamedPart(makeMesh(
        'chair_back_spine_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.56, L.backH * 0.44, 0.022 * S, 0.008 * S, 2, 2.5)),
        matHardware
    ));
    spinePlate.position.set(0, -L.backH * 0.04, -0.018 * S);
    backGroup.add(spinePlate);

    const boltGeo = makeLatheProfile([
        [0, 0],
        [0.011 * S, 0],
        [0.011 * S, 0.009 * S],
        [0.007 * S, 0.013 * S],
        [0, 0.013 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const bolt = makeMesh(`chair_back_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matHardware);
        bolt.rotation.x = -Math.PI * 0.5;
        bolt.position.set(sx * L.seatW * 0.21, -L.backH * 0.04, -0.027 * S);
        backGroup.add(bolt);
    }
    boltGeo.dispose();

    const badgeFrame = makeMesh(
        'chair_rear_badge_frame',
        makeRoundedBox(0.104 * S, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.5),
        matHardware
    );
    badgeFrame.position.set(0, -L.backH * 0.04, -0.031 * S);
    backGroup.add(badgeFrame);

    mountSurfaceDecal('chair_rear_badge_decal', badgeFrame, matBadgeDecal, [0.092 * S, 0.034 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: backGroup
    });

    // Optional Structure Knob 1: Plush Seat Cushion + Piping + Contoured Lumbar Pad
    if (hasCushion) {
        const cushionMesh = markNamedPart(makeMesh(
            'chair_seat_cushion',
            makeRoundedBox(L.seatW * 0.88, L.cushionH, L.seatD * 0.86, 0.018 * S, 3, 2.2),
            matCushion
        ));
        cushionMesh.position.set(0, L.seatShellTopY + L.cushionH * 0.40, 0.008 * S);
        animGroup.add(cushionMesh);

        const cw = L.seatW * 0.42;
        const cd = L.seatD * 0.41;
        const py = L.seatShellTopY + L.cushionH * 0.36;
        const pipingPts = [
            [-cw * 0.82, py, cd], [0, py, cd * 1.02], [cw * 0.82, py, cd],
            [cw, py, cd * 0.72], [cw, py, -cd * 0.72],
            [cw * 0.82, py, -cd], [0, py, -cd * 1.02], [-cw * 0.82, py, -cd],
            [-cw, py, -cd * 0.72], [-cw, py, cd * 0.72]
        ];
        const piping = makeMesh(
            'chair_cushion_piping',
            makeTaperedTube(pipingPts, 0.0055 * S, 24, 6, { closed: true }),
            matShell
        );
        animGroup.add(piping);

        const lumbarPad = markNamedPart(makeMesh(
            'chair_lumbar_pad',
            makeCurvedPatch(L.seatW * 0.78, L.backH * 0.72, 0.020 * S, -0.32, -0.04, { segX: 12, segY: 6, oval: 0.22 }),
            matCushion
        ));
        lumbarPad.position.set(0, 0, 0.016 * S);
        backGroup.add(lumbarPad);
    }

    // Optional Structure Knob 2: Swept Cantilevered Armrests + Front Support Posts + Collars
    if (hasArmrests) {
        const armCollarGeo = makeLatheProfile([
            [0, 0],
            [0.016 * S, 0],
            [0.014 * S, 0.024 * S],
            [0, 0.024 * S]
        ], 10);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const armX = sx * (L.seatW * 0.48);
            const armPts = [
                [sx * (L.seatW * 0.42), L.armY + 0.020 * S, L.backZ + 0.036 * S],
                [armX, L.armY + 0.012 * S, -L.seatD * 0.16],
                [armX, L.armY, 0.06 * S],
                [armX, L.armY - 0.006 * S, L.seatD * 0.36]
            ];
            const armMesh = markNamedPart(makeMesh(
                `chair_armrest_${tag}`,
                makeTaperedTube(armPts, [L.rArm * 0.88, L.rArm, L.rArm * 1.05, L.rArm * 0.90], 14, 10, { profile: 'strap', aspect: 0.55 }),
                matShell
            ));
            animGroup.add(armMesh);

            makeStrutBetween(
                `chair_arm_post_${tag}`,
                [sx * (L.seatW * 0.44), L.seatCenterY, L.seatD * 0.28],
                [armX, L.armY - 0.005 * S, L.seatD * 0.30],
                0.010 * S,
                matHardware,
                { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
            );

            const armCollar = makeMesh(`chair_arm_collar_${tag}`, armCollarGeo, matHardware);
            armCollar.position.set(sx * (L.seatW * 0.44), L.seatShellTopY - 0.004 * S, L.seatD * 0.28);
            animGroup.add(armCollar);
        }
        armCollarGeo.dispose();
    }

    // Standard Furniture Seating Socket & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addAutoCollider([seatMesh, hubMesh], { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backGroup, { name: 'col_chair_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });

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