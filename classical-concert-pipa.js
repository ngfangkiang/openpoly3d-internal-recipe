// Asset: classical_concert_pipa | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Traditional Chinese 4-stringed pear-shaped lute on a rosewood concert display plinth
// with sliding plectrum drawer, turned tuning pegs, Xiang/Pin frets, and optional silk tassel & stage uplight.

export const meta = {
    id: 'classical_concert_pipa',
    name: 'Classical Concert Pipa',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument_display', 'openable_drawer', 'stage_fixture'],
    sceneTags: ['pipa', 'lute', 'instrument', 'music', 'stage', 'chinese', 'wood', 'display_stand', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_rosewood', options: ['imperial_rosewood', 'ebony_jade', 'autumn_sandalwood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plinthWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.48, max: 0.68, step: 0.04 },
        ornamentSet: { type: 'select', group: 'structure', default: 'full_concert', options: ['full_concert', 'tassel_only', 'minimal_studio'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Rosewood Concert', values: { colorway: 'imperial_rosewood', accentColor: '', plinthWidth: 0.56, ornamentSet: 'full_concert', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Studio Practice', values: { colorway: 'autumn_sandalwood', accentColor: '', plinthWidth: 0.48, ornamentSet: 'minimal_studio', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Ebony Showcase', values: { colorway: 'ebony_jade', accentColor: '', plinthWidth: 0.68, ornamentSet: 'full_concert', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Recital Spotlight', values: { colorway: 'imperial_rosewood', accentColor: '#FF9E2C', plinthWidth: 0.60, ornamentSet: 'full_concert', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jade Tassel Salon', values: { colorway: 'ebony_jade', accentColor: '#00E5FF', plinthWidth: 0.52, ornamentSet: 'tassel_only', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['classical_guzheng_stand', 'concert_erhu_stand', 'rosewood_music_lectern', 'bamboo_dizi_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_rosewood', 'ebony_jade', 'autumn_sandalwood'], 'imperial_rosewood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plinthWidth = clamp(options.plinthWidth, 0.48, 0.68, 0.56);
    const ornamentSet = pick(options.ornamentSet, ['full_concert', 'tassel_only', 'minimal_studio'], 'full_concert');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    const hasSilkTassel = ornamentSet === 'full_concert' || ornamentSet === 'tassel_only';
    const hasStageLamp = ornamentSet === 'full_concert';

    setAppliedOptions({ colorway, accentColor, plinthWidth, ornamentSet, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_rosewood: {
            rosewood: '#5C221B', soundboard: '#E5C896', velvet: '#A62832',
            ivory: '#F5EBD6', brass: '#D4A24C', ebony: '#272226',
            stringMetal: '#D0DAE3', glow: '#FF9E2C', decalAccent: '#C93B4B'
        },
        ebony_jade: {
            rosewood: '#2B2B32', soundboard: '#DFC9A2', velvet: '#2E7A62',
            ivory: '#EFECE2', brass: '#C7B07A', ebony: '#1A1B20',
            stringMetal: '#D6E0EA', glow: '#5CE6C8', decalAccent: '#2E8B70'
        },
        autumn_sandalwood: {
            rosewood: '#824724', soundboard: '#EBD3A7', velvet: '#8C3B2B',
            ivory: '#FAF1DF', brass: '#DFB15B', ebony: '#3B281E',
            stringMetal: '#D8DFE8', glow: '#FFB84D', decalAccent: '#B84B2A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_rosewood;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        plinthW: plinthWidth * S,
        plinthH: 0.21 * S,
        plinthD: 0.36 * S,
        footH: 0.055 * S,
        topMoldH: 0.028 * S,
        drawerW: (plinthWidth * 0.62) * S,
        drawerH: 0.085 * S,
        drawerD: 0.26 * S,
        drawerStroke: 0.17 * S,
        pipaBaseY: 0.345 * S,
        pipaBaseZ: 0.032 * S,
        pipaTiltX: -0.17,
        bodyH: 0.56 * S,
        bodyHalfW: 0.155 * S,
        bodyDepth: 0.072 * S,
        boardThick: 0.015 * S,
        neckLen: 0.23 * S,
        neckHalfW: 0.025 * S,
        neckTopHalfW: 0.019 * S,
        pegboxLen: 0.135 * S,
        bridgeY: 0.115 * S,
        rEndpin: 0.011 * S,
        rLampBulb: 0.018 * S,
        rTassel: 0.015 * S,
        hasSilkTassel,
        hasStageLamp
    });
    const plinthBodyBotY = L.footH;
    const plinthTopY = L.footH + L.plinthH + L.topMoldH;
    const boardFrontZ = L.boardThick - 0.004 * S;
    const nutY = L.bodyH + L.neckLen;

    const matRosewood = makeMat('mat_pipa_rosewood', 'wood_natural', {
        color: pal.rosewood, roughness: 0.38, metalness: 0.04, clearcoat: 0.42, clearcoatRoughness: 0.24,
        microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matSoundboard = makeMat('mat_pipa_soundboard', 'primary_surface', {
        color: pal.soundboard, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_pipa_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matIvory = makeMat('mat_pipa_ivory', 'secondary_trim', {
        color: pal.ivory, roughness: 0.44, metalness: 0.02, microKind: 'horn_bone'
    });
    const matEbony = makeMat('mat_pipa_ebony', 'secondary_trim', {
        color: pal.ebony, roughness: 0.48, metalness: 0.04, microKind: 'wood'
    });
    const matBrass = makeMat('mat_pipa_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matString = makeMat('mat_pipa_strings', 'metal_hardware', {
        color: pal.stringMetal, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_stage_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalFloral = makeCanvasDecal('decal_pipa_floral', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.78);
        ctx.bezierCurveTo(w * 0.34, h * 0.62, w * 0.58, h * 0.48, w * 0.84, h * 0.24);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.44, h * 0.56);
        ctx.quadraticCurveTo(w * 0.58, h * 0.68, w * 0.76, h * 0.62);
        ctx.stroke();
        const blossoms = [[0.28, 0.66, 0.065], [0.50, 0.48, 0.075], [0.72, 0.32, 0.06], [0.68, 0.62, 0.052]];
        for (const [bx, by, br] of blossoms) {
            ctx.fillStyle = pal.decalAccent;
            for (let k = 0; k < 5; k++) {
                const ang = (k / 5) * Math.PI * 2;
                ctx.beginPath();
                ctx.arc(w * (bx + Math.cos(ang) * br * 0.62), h * (by + Math.sin(ang) * br * 0.62), w * br * 0.42, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.fillStyle = '#F7D774';
            ctx.beginPath();
            ctx.arc(w * bx, h * by, w * br * 0.28, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.010;
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
    }, { width: 256, height: 256, roughness: 0.55, metalness: 0.12, alphaTest: 0.35, transparent: true });

    const decalPlaque = makeCanvasDecal('decal_pipa_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#241412';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2CF78';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 34px serif';
        ctx.fillText('CONCERT PIPA', w * 0.5, h * 0.42, w * 0.82);
        ctx.fillStyle = '#E5C896';
        ctx.font = '20px sans-serif';
        ctx.fillText('CLASSICAL 4-STRING LUTE', w * 0.5, h * 0.72, w * 0.84);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_rosewood;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pipa_rosewood) matByName.mat_pipa_rosewood.color.set(p.rosewood);
        if (matByName.mat_pipa_soundboard) matByName.mat_pipa_soundboard.color.set(p.soundboard);
        if (matByName.mat_pipa_velvet) matByName.mat_pipa_velvet.color.set(p.velvet);
        if (matByName.mat_pipa_ivory) matByName.mat_pipa_ivory.color.set(p.ivory);
        if (matByName.mat_pipa_ebony) matByName.mat_pipa_ebony.color.set(p.ebony);
        if (matByName.mat_pipa_brass) matByName.mat_pipa_brass.color.set(p.brass);
        if (matByName.mat_stage_lamp_glow) {
            matByName.mat_stage_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_stage_lamp_glow, g, 0.22);
            setNightEmissive(matByName.mat_stage_lamp_glow, g, 1.55);
        }
    });

    const pearHalfW = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const s = Math.sin(Math.pow(t, 0.58) * Math.PI);
        const pearFactor = s * (1 - 0.36 * t * t);
        return L.bodyHalfW * pearFactor + L.neckHalfW * Math.pow(t, 2.8);
    };

    // ---- 1. Rosewood Stage Plinth & Sliding Plectrum Drawer ----
    const plinthGroup = makeGroup('pipa_stand_plinth_group');
    animGroup.add(plinthGroup);

    const plinthBody = markNamedPart(makeMesh(
        'stand_plinth_body',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, L.smooth),
        matRosewood
    ));
    plinthBody.position.set(0, plinthBodyBotY + L.plinthH * 0.5, 0);
    plinthGroup.add(plinthBody);

    const plinthTopCap = markNamedPart(makeMesh(
        'stand_plinth_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.036 * S, L.topMoldH, L.plinthD + 0.036 * S, 0.010 * S, 2, L.smooth)),
        matRosewood
    ));
    plinthTopCap.position.set(0, plinthBodyBotY + L.plinthH + L.topMoldH * 0.5 - 0.003 * S, 0);
    plinthGroup.add(plinthTopCap);

    const rearPanel = makeMesh(
        'stand_rear_service_panel',
        makeRecessedPanel(L.plinthW * 0.78, L.plinthH * 0.64, 0.022 * S, 0.018 * S, 0.012 * S, 0.005 * S),
        matRosewood
    );
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, plinthBodyBotY + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.004 * S);
    plinthGroup.add(rearPanel);

    const footGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.016 * S], [0.022 * S, 0.036 * S],
        [0.034 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
    ], lodSeg(12, 8));
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.025 * S, 0], [0.029 * S, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(12, 8));
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.plinthW * 0.5 - 0.055 * S);
            const fz = sz * (L.plinthD * 0.5 - 0.055 * S);
            const foot = markNamedPart(makeMesh(`stand_foot_${tag}`, footGeo, matRosewood));
            foot.position.set(fx, 0, fz);
            const fer = makeMesh(`stand_foot_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(fx, 0, fz);
            const brk = makeMesh(`stand_corner_bracket_${tag}`, cornerGeo, matBrass);
            brk.position.set(sx * (L.plinthW * 0.5 - 0.006 * S), plinthBodyBotY + L.plinthH - 0.022 * S, sz * (L.plinthD * 0.5 - 0.006 * S));
            plinthGroup.add(foot, fer, brk);
        }
    }
    footGeo.dispose(); ferruleGeo.dispose(); cornerGeo.dispose();

    const plaqueFrame = markNamedPart(makeMesh(
        'stand_front_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.048 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, plinthTopCap, '+z', 0.002 * S, [0, -0.002 * S, 0], plinthGroup);
    mountSurfaceDecal('stand_front_plaque_decal', plaqueFrame, decalPlaque, [0.162 * S, 0.038 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: plinthGroup
    });

    const drawerY = plinthBodyBotY + L.plinthH * 0.44;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_plectrum_pivot', animGroup, [0, drawerY, L.plinthD * 0.5 - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'drawer_plectrum_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matRosewood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerLiner = makeMesh(
        'drawer_velvet_liner',
        makeRoundedBox(L.drawerW - 0.036 * S, 0.012 * S, L.drawerD - 0.036 * S, 0.004 * S, 1, 2.5),
        matVelvet
    );
    drawerLiner.position.set(0, -L.drawerH * 0.28, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'drawer_plectrum_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.020 * S, 0.006 * S, 2, 2.5)),
        matRosewood
    );
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh(
        'drawer_brass_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.024 * S);
    drawerOff.add(drawerBox, drawerLiner, drawerFront, drawerPull);

    const pickGeo = makeBeveledExtrude([
        [-0.009 * S, -0.016 * S], [0.009 * S, -0.016 * S], [0.006 * S, 0.010 * S],
        [0, 0.020 * S], [-0.006 * S, 0.010 * S]
    ], 0.004 * S, 0.0015 * S, { axis: 'y', bevelSegments: 1 });
    for (let i = 0; i < 4; i++) {
        const px = (-0.066 + i * 0.044) * S;
        const pickMesh = makeMesh(`drawer_yijia_pick_${i + 1}`, pickGeo, matIvory);
        pickMesh.position.set(px, -L.drawerH * 0.20, -L.drawerD * 0.42);
        pickMesh.rotation.y = (i - 1.5) * 0.14;
        drawerOff.add(pickMesh);
    }
    pickGeo.dispose();

    // ---- 2. Sculpted Rosewood Cradle & Back Neck-Rest Stand ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armBase = [sgn * 0.135 * S, plinthTopY - 0.012 * S, 0.015 * S];
        const armMid = [sgn * 0.125 * S, plinthTopY + 0.095 * S, 0.026 * S];
        const armTip = [sgn * 0.105 * S, plinthTopY + 0.165 * S, 0.040 * S];
        const armMesh = markNamedPart(makeMesh(
            `stand_cradle_arm_${tag}`,
            makeTaperedTube([armBase, armMid, armTip], [0.022 * S, 0.019 * S, 0.016 * S], lodSeg(10, 6), lodSeg(10, 6), { profile: 'rect', aspect: 1.2 }),
            matRosewood
        ));
        const padMesh = makeMesh(
            `stand_cradle_pad_${tag}`,
            makeRoundedBox(0.036 * S, 0.044 * S, 0.052 * S, 0.012 * S, 2, 2.2),
            matVelvet
        );
        padMesh.position.set(sgn * 0.102 * S, plinthTopY + 0.158 * S, 0.036 * S);
        padMesh.rotation.z = sgn * 0.28;
        animGroup.add(armMesh, padMesh);
    }

    const backPillar = markNamedPart(makeMesh(
        'stand_back_support_pillar',
        makeTaperedTube([
            [0, plinthTopY - 0.014 * S, -0.132 * S],
            [0, plinthTopY + 0.34 * S, -0.145 * S],
            [0, plinthTopY + 0.69 * S, -0.118 * S]
        ], [0.028 * S, 0.022 * S, 0.018 * S], lodSeg(12, 8), lodSeg(10, 6), { profile: 'rect', aspect: 1.15 }),
        matRosewood
    ));
    animGroup.add(backPillar);

    makeStrutBetween('stand_lower_brace_l', [-0.13 * S, plinthTopY + 0.06 * S, 0.02 * S], [0, plinthTopY + 0.12 * S, -0.135 * S], 0.013 * S, matRosewood, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('stand_lower_brace_r', [0.13 * S, plinthTopY + 0.06 * S, 0.02 * S], [0, plinthTopY + 0.12 * S, -0.135 * S], 0.013 * S, matRosewood, { parent: animGroup, embed: 0.015 * S });

    const yokeY = plinthTopY + 0.685 * S;
    const yokeZ = -0.108 * S;
    const neckYoke = markNamedPart(makeMesh(
        'stand_neck_yoke',
        makeTaperedTube([
            [-0.036 * S, yokeY + 0.018 * S, yokeZ + 0.032 * S],
            [-0.028 * S, yokeY, yokeZ + 0.004 * S],
            [0, yokeY - 0.004 * S, yokeZ - 0.012 * S],
            [0.028 * S, yokeY, yokeZ + 0.004 * S],
            [0.036 * S, yokeY + 0.018 * S, yokeZ + 0.032 * S]
        ], 0.012 * S, lodSeg(12, 8), lodSeg(8, 6)),
        matVelvet
    ));
    animGroup.add(neckYoke);

    // ---- 3. Classical Concert Pipa Instrument ----
    const pipaGroup = makeGroup('pipa_instrument_group');
    pipaGroup.position.set(0, L.pipaBaseY, L.pipaBaseZ);
    pipaGroup.rotation.x = L.pipaTiltX;
    animGroup.add(pipaGroup);

    const dProfile = [];
    const halfPts = 8;
    dProfile.push([1.0, 0]);
    dProfile.push([-1.0, 0]);
    for (let i = 1; i < halfPts; i++) {
        const ang = Math.PI - (i / halfPts) * Math.PI;
        dProfile.push([Math.cos(ang), -Math.sin(ang)]);
    }

    const loftPath = [];
    const loftStations = [];
    const stCount = 15;
    for (let i = 0; i < stCount; i++) {
        const u = 0.01 + (i / (stCount - 1)) * 0.98;
        const hw = Math.max(0.012 * S, pearHalfW(u));
        const depth = Math.max(0.016 * S, L.bodyDepth * Math.sin(Math.pow(u, 0.64) * Math.PI * 0.94) + 0.014 * S * u);
        loftPath.push([0, u * L.bodyH, 0]);
        loftStations.push({ t: i / (stCount - 1), profile: dProfile, scaleX: hw, scaleY: depth });
    }
    const bodyBackMesh = markNamedPart(makeMesh(
        'pipa_body_back',
        makeLoftSurface(loftPath, loftStations, {
            tubularSeg: lodSeg(18, 12), radialSeg: lodSeg(14, 10),
            normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        }),
        matRosewood
    ));
    pipaGroup.add(bodyBackMesh);

    const pearPts = [];
    const outlineSteps = 14;
    for (let i = 0; i <= outlineSteps; i++) {
        const u = i / outlineSteps;
        const hw = Math.max(0.004 * S, pearHalfW(u));
        pearPts.push([hw, u * L.bodyH]);
    }
    for (let i = outlineSteps - 1; i >= 1; i--) {
        const u = i / outlineSteps;
        const hw = Math.max(0.004 * S, pearHalfW(u));
        pearPts.push([-hw, u * L.bodyH]);
    }
    const soundboardMesh = markNamedPart(makeMesh(
        'pipa_soundboard',
        makeBeveledExtrude(pearPts, L.boardThick, 0.004 * S, { axis: 'z', bevelSegments: 2 }),
        matSoundboard
    ));
    soundboardMesh.position.set(0, 0, L.boardThick * 0.5 - 0.004 * S);
    pipaGroup.add(soundboardMesh);

    const rimPts = [];
    for (let i = 0; i <= outlineSteps; i++) {
        const u = i / outlineSteps;
        rimPts.push([pearHalfW(u) + 0.002 * S, u * L.bodyH, 0.001 * S]);
    }
    for (let i = outlineSteps - 1; i >= 0; i--) {
        const u = i / outlineSteps;
        rimPts.push([-(pearHalfW(u) + 0.002 * S), u * L.bodyH, 0.001 * S]);
    }
    const bindingRim = makeMesh(
        'pipa_ivory_binding_rim',
        makeTaperedTube(rimPts, 0.0045 * S, lodSeg(26, 16), 6, { closed: true }),
        matIvory
    );
    pipaGroup.add(bindingRim);

    mountSurfaceDecal('pipa_soundboard_floral_decal', soundboardMesh, decalFloral, [L.bodyHalfW * 1.12, L.bodyH * 0.34], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -L.bodyH * 0.04], parent: pipaGroup
    });

    const endpinGeo = makeLatheProfile([
        [0, 0], [L.rEndpin * 0.65, 0], [L.rEndpin, 0.012 * S], [L.rEndpin * 0.85, 0.024 * S], [0, 0.026 * S]
    ], lodSeg(10, 6));
    const endpin = makeMesh('pipa_bottom_endpin', endpinGeo, matBrass);
    endpin.rotation.x = Math.PI;
    endpin.position.set(0, 0.008 * S, -0.012 * S);
    pipaGroup.add(endpin);
    endpinGeo.dispose();

    const bridgeMesh = markNamedPart(makeMesh(
        'pipa_bridge_fushou',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.028 * S, 0.018 * S, 0.005 * S, 2, 2.4)),
        matEbony
    ));
    bridgeMesh.position.set(0, L.bridgeY, boardFrontZ + 0.007 * S);
    const bridgeSaddle = makeMesh(
        'pipa_bridge_saddle',
        makeRoundedBox(0.072 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5),
        matIvory
    );
    bridgeSaddle.position.set(0, L.bridgeY + 0.009 * S, boardFrontZ + 0.015 * S);
    pipaGroup.add(bridgeMesh, bridgeSaddle);

    const neckMesh = markNamedPart(makeMesh(
        'pipa_neck',
        makeLoftSurface(
            [[0, L.bodyH - 0.022 * S, 0], [0, L.bodyH + L.neckLen * 0.5, 0], [0, nutY + 0.012 * S, 0]],
            [
                { t: 0, profile: dProfile, scaleX: L.neckHalfW, scaleY: 0.024 * S },
                { t: 0.5, profile: dProfile, scaleX: (L.neckHalfW + L.neckTopHalfW) * 0.5, scaleY: 0.021 * S },
                { t: 1, profile: dProfile, scaleX: L.neckTopHalfW, scaleY: 0.019 * S }
            ],
            { tubularSeg: lodSeg(10, 6), radialSeg: lodSeg(10, 8), normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
        ),
        matRosewood
    ));
    const fingerboard = makeMesh(
        'pipa_fingerboard',
        makeRoundedBox(L.neckHalfW * 1.72, L.neckLen + 0.028 * S, 0.010 * S, 0.003 * S, 1, 2.5, 0.80),
        matEbony
    );
    fingerboard.position.set(0, L.bodyH + L.neckLen * 0.5 - 0.004 * S, 0.004 * S);
    pipaGroup.add(neckMesh, fingerboard);

    for (let i = 0; i < 6; i++) {
        const frac = 0.14 + (i / 5) * 0.76;
        const fy = L.bodyH + L.neckLen * frac;
        const fw = (L.neckHalfW * (1 - frac) + L.neckTopHalfW * frac) * 1.85;
        const xiang = makeMesh(
            `pipa_xiang_fret_${i + 1}`,
            makeRoundedBox(fw, 0.0075 * S, 0.013 * S, 0.002 * S, 1, 2.5),
            matIvory
        );
        xiang.position.set(0, fy, 0.011 * S);
        pipaGroup.add(xiang);
    }

    for (let i = 0; i < 10; i++) {
        const frac = i / 9;
        const fy = L.bodyH * (0.94 - Math.pow(frac, 1.18) * 0.44);
        const fw = (0.044 + frac * 0.030) * S;
        const pinFret = makeMesh(
            `pipa_pin_fret_${i + 1}`,
            makeRoundedBox(fw, 0.0045 * S, 0.007 * S, 0.0015 * S, 1, 2.5),
            matIvory
        );
        pinFret.position.set(0, fy, boardFrontZ + 0.003 * S);
        pipaGroup.add(pinFret);
    }

    const nutBar = makeMesh(
        'pipa_string_nut',
        makeRoundedBox(L.neckTopHalfW * 2.1, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5),
        matIvory
    );
    nutBar.position.set(0, nutY + 0.004 * S, 0.010 * S);
    pipaGroup.add(nutBar);

    const pegboxTopY = nutY + L.pegboxLen;
    const pegboxTopZ = -0.056 * S;
    const pegboxMesh = markNamedPart(makeMesh(
        'pipa_pegbox',
        makeTaperedTube([
            [0, nutY - 0.008 * S, -0.006 * S],
            [0, nutY + L.pegboxLen * 0.48, -0.024 * S],
            [0, pegboxTopY, pegboxTopZ]
        ], [0.020 * S, 0.022 * S, 0.018 * S], lodSeg(10, 6), lodSeg(10, 6), { profile: 'rect', aspect: 1.25 }),
        matRosewood
    ));
    pipaGroup.add(pegboxMesh);

    const finialPts = [
        [-0.016 * S, 0], [0.016 * S, 0], [0.028 * S, 0.026 * S], [0.036 * S, 0.052 * S],
        [0.024 * S, 0.076 * S], [0, 0.088 * S], [-0.024 * S, 0.076 * S],
        [-0.036 * S, 0.052 * S], [-0.028 * S, 0.026 * S]
    ];
    const finialMesh = markNamedPart(makeMesh(
        'pipa_headstock_finial',
        bakeConvexEdgeHighlight(makeBeveledExtrude(finialPts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 })),
        matRosewood
    ));
    finialMesh.position.set(0, pegboxTopY - 0.010 * S, pegboxTopZ - 0.002 * S);
    finialMesh.rotation.x = -0.46;
    const finialMedallion = makeMesh(
        'pipa_finial_medallion',
        makeLatheProfile([[0, 0], [0.016 * S, 0], [0.015 * S, 0.006 * S], [0, 0.007 * S]], lodSeg(12, 8)),
        matBrass
    );
    finialMedallion.rotation.x = Math.PI * 0.5 - 0.46;
    finialMedallion.position.set(0, pegboxTopY + 0.034 * S, pegboxTopZ - 0.014 * S);
    pipaGroup.add(finialMesh, finialMedallion);

    const pegGeo = makeLatheProfile([
        [0, 0], [0.0065 * S, 0], [0.0075 * S, 0.032 * S], [0.0125 * S, 0.068 * S],
        [0.0145 * S, 0.095 * S], [0.010 * S, 0.104 * S], [0, 0.106 * S]
    ], lodSeg(10, 6));
    const pegCapGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.011 * S, 0.010 * S], [0, 0.012 * S]
    ], lodSeg(10, 6));
    const pegOffsets = [
        { tag: 'l1', sgn: 1, t: 0.34 },
        { tag: 'l2', sgn: 1, t: 0.72 },
        { tag: 'r1', sgn: -1, t: 0.34 },
        { tag: 'r2', sgn: -1, t: 0.72 }
    ];
    for (const p of pegOffsets) {
        const py = nutY + L.pegboxLen * p.t;
        const pz = -0.008 * S - p.t * 0.040 * S;
        const peg = markNamedPart(makeMesh(`pipa_tuning_peg_${p.tag}`, pegGeo, matEbony));
        peg.position.set(p.sgn * 0.008 * S, py, pz);
        peg.rotation.z = -p.sgn * Math.PI * 0.5;
        const cap = makeMesh(`pipa_peg_cap_${p.tag}`, pegCapGeo, matIvory);
        cap.position.set(p.sgn * 0.104 * S, py, pz);
        cap.rotation.z = -p.sgn * Math.PI * 0.5;
        pipaGroup.add(peg, cap);
    }
    pegGeo.dispose(); pegCapGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const u = (i - 1.5) / 1.5;
        const xBot = u * 0.022 * S;
        const xTop = u * 0.011 * S;
        makeStrutBetween(
            `pipa_string_${i + 1}`,
            [xBot, L.bridgeY + 0.008 * S, boardFrontZ + 0.017 * S],
            [xTop, nutY + 0.008 * S, 0.016 * S],
            0.0018 * S,
            matString,
            { parent: pipaGroup, embed: 0.004 * S, radialSeg: 6, shadow: false }
        );
    }

    // ---- 4. Optional Structure Ornaments (Silk Tassel & Brass Stage Uplight) ----
    if (L.hasSilkTassel) {
        const knotAnchorX = 0.024 * S;
        const knotAnchorY = pegboxTopY + 0.018 * S;
        const knotAnchorZ = pegboxTopZ - 0.018 * S;
        const tasselCord = makeMesh(
            'pipa_tassel_cord',
            makeTaperedTube([
                [knotAnchorX, knotAnchorY, knotAnchorZ],
                [knotAnchorX + 0.028 * S, knotAnchorY - 0.055 * S, knotAnchorZ - 0.006 * S],
                [knotAnchorX + 0.036 * S, knotAnchorY - 0.125 * S, knotAnchorZ - 0.002 * S]
            ], 0.0035 * S, 8, 6),
            matVelvet
        );
        const knotBody = markNamedPart(makeMesh(
            'pipa_chinese_knot',
            bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.034 * S, 0.014 * S, 0.006 * S, 2, 2.3)),
            matVelvet
        ));
        knotBody.position.set(knotAnchorX + 0.036 * S, knotAnchorY - 0.138 * S, knotAnchorZ - 0.002 * S);
        knotBody.rotation.z = Math.PI * 0.25;
        const tasselBead = makeMesh(
            'pipa_tassel_bead',
            makeLatheProfile([[0, 0], [0.009 * S, 0.006 * S], [0.009 * S, 0.012 * S], [0, 0.018 * S]], 8),
            matBrass
        );
        tasselBead.position.set(knotAnchorX + 0.036 * S, knotAnchorY - 0.172 * S, knotAnchorZ - 0.002 * S);
        const tasselSkirt = makeMesh(
            'pipa_tassel_skirt',
            makeLatheProfile([
                [0, 0], [L.rTassel, 0.008 * S], [L.rTassel * 0.85, 0.075 * S], [0.006 * S, 0.115 * S], [0, 0.118 * S]
            ], lodSeg(10, 6)),
            matVelvet
        );
        tasselSkirt.position.set(knotAnchorX + 0.036 * S, knotAnchorY - 0.286 * S, knotAnchorZ - 0.002 * S);
        pipaGroup.add(tasselCord, knotBody, tasselBead, tasselSkirt);
    }

    if (L.hasStageLamp) {
        const lx = -L.plinthW * 0.40;
        const lz = L.plinthD * 0.28;
        const lampBase = markNamedPart(makeMesh(
            'stage_lamp_base',
            makeLatheProfile([[0, 0], [0.036 * S, 0], [0.034 * S, 0.016 * S], [0.020 * S, 0.024 * S], [0, 0.024 * S]], lodSeg(12, 8)),
            matBrass
        ));
        lampBase.position.set(lx, plinthTopY - 0.004 * S, lz);
        animGroup.add(lampBase);
        makeStrutBetween('stage_lamp_stem', [lx, plinthTopY + 0.016 * S, lz], [lx + 0.018 * S, plinthTopY + 0.095 * S, lz - 0.018 * S], 0.0065 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
        const hoodGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.026 * S, 0.044 * S], [0.022 * S, 0.044 * S], [0.012 * S, 0.008 * S], [0, 0.008 * S]
        ], lodSeg(12, 8));
        const lampHood = makeMesh('stage_lamp_hood', hoodGeo, matEbony);
        lampHood.position.set(lx + 0.020 * S, plinthTopY + 0.090 * S, lz - 0.020 * S);
        lampHood.rotation.set(-0.55, 0, -0.48);
        const lampLens = makeMesh('stage_lamp_lens', new THREE.SphereGeometry(L.rLampBulb, 8, 6), matGlow, false);
        lampLens.position.set(lx + 0.034 * S, plinthTopY + 0.112 * S, lz - 0.034 * S);
        animGroup.add(lampHood, lampLens);
        hoodGeo.dispose();
    }

    // ---- 5. Sockets, Colliders & Finalize ----
    addSocket('tabletop_center', animGroup, [L.plinthW * 0.34, plinthTopY, L.plinthD * 0.22], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, plinthTopY + 1.08 * S, -0.10 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinthGroup, { name: 'col_pipa_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pipaGroup, { name: 'col_pipa_instrument', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}