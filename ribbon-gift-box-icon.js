// Asset: ribbon_gift_box_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Style: vinyl_chibi

export const meta = {
    id: 'ribbon_gift_box_icon',
    name: 'Ribbon Gift Box Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'reward_icon', 'gift_box'],
    sceneTags: ['ui', 'icon', 'gift', 'ribbon', 'reward', 'ecommerce', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_gold', options: ['crimson_gold', 'mint_coral', 'royal_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boxRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitSparkles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Gold Gift',
            values: { colorway: 'crimson_gold', accentColor: '', boxRatio: 1.0, hasPedestal: true, hasOrbitSparkles: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Mint Icon',
            values: { colorway: 'mint_coral', accentColor: '', boxRatio: 0.85, hasPedestal: false, hasOrbitSparkles: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Royal Present',
            values: { colorway: 'royal_violet', accentColor: '', boxRatio: 1.2, hasPedestal: true, hasOrbitSparkles: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Glow Reward',
            values: { colorway: 'crimson_gold', accentColor: '#FF9E2C', boxRatio: 1.05, hasPedestal: true, hasOrbitSparkles: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Floating Mint Sparkle',
            values: { colorway: 'mint_coral', accentColor: '#00E5FF', boxRatio: 1.15, hasPedestal: false, hasOrbitSparkles: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['shopping_bag_icon', 'promo_coupon_tag_icon', 'star_reward_badge_icon', 'mystery_loot_cube_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_gold', 'mint_coral', 'royal_violet'], 'crimson_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boxRatio = clamp(options.boxRatio, 0.85, 1.25, 1.0);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitSparkles = options.hasOrbitSparkles !== undefined ? Boolean(options.hasOrbitSparkles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, boxRatio, hasPedestal, hasOrbitSparkles, nightMode, scale: S });

    const PALETTES = {
        crimson_gold: { box: '#C93B4B', lid: '#DC4C5C', ribbon: '#E8B85C', metal: '#D4A24C', plinth: '#262A34', tag: '#FFF6E5', glow: '#FF9E2C' },
        mint_coral: { box: '#3B9C7C', lid: '#4CB391', ribbon: '#FF7A6B', metal: '#E2C285', plinth: '#243038', tag: '#FFF6E5', glow: '#00E5FF' },
        royal_violet: { box: '#5E46B8', lid: '#735BD1', ribbon: '#F2C14E', metal: '#D4A24C', plinth: '#222030', tag: '#F5EFE6', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        boxRatio,
        hasPedestal,
        hasOrbitSparkles,
        plinthW: 0.78 * S,
        plinthH: 0.14 * S,
        plinthD: 0.78 * S,
        riserH: 0.055 * S,
        boxW: 0.62 * S,
        boxH: 0.48 * boxRatio * S,
        boxD: 0.62 * S,
        baseRimH: 0.042 * S,
        lidW: 0.70 * S,
        lidH: 0.155 * S,
        lidD: 0.70 * S,
        ribbonW: 0.115 * S,
        ribbonThickX: 0.018 * S,
        ribbonThickZ: 0.028 * S,
        bowH: 0.22 * S,
        bowSpan: 0.27 * S,
        rSeal: 0.068 * S,
        rGem: 0.062 * S,
        rOrbit: 0.56 * S,
        rSparkle: 0.042 * S
    });

    const matBox = makeMat('mat_gift_box', 'primary_surface', {
        color: pal.box, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.62, clearcoat: 0.42
    });
    const matLid = makeMat('mat_gift_lid', 'primary_surface', {
        color: pal.lid, roughness: 0.32, metalness: 0.08, hdrClearcoat: 0.68, clearcoat: 0.48
    });
    const matRibbon = makeMat('mat_gift_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.42, metalness: 0.14, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_gift_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_gift_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matTag = makeMat('mat_gift_tag', 'secondary_trim', {
        color: pal.tag, roughness: 0.76, metalness: 0.02
    });
    const matGlow = makeMat('mat_gift_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gift_box) matByName.mat_gift_box.color.set(p.box);
        if (matByName.mat_gift_lid) matByName.mat_gift_lid.color.set(p.lid);
        if (matByName.mat_gift_ribbon) matByName.mat_gift_ribbon.color.set(p.ribbon);
        if (matByName.mat_gift_metal) matByName.mat_gift_metal.color.set(p.metal);
        if (matByName.mat_gift_plinth) matByName.mat_gift_plinth.color.set(p.plinth);
        if (matByName.mat_gift_tag) matByName.mat_gift_tag.color.set(p.tag);
        if (matByName.mat_gift_glow) {
            matByName.mat_gift_glow.color.set(g);
            setDayEmissive(matByName.mat_gift_glow, g, 0.32);
            setNightEmissive(matByName.mat_gift_glow, g, 1.45);
        }
    });

    let baseSupportY = 0;

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5 + 0.016 * S, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.014 * S, sz * (L.plinthD * 0.39));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const riserCollar = makeMesh('showcase_riser_collar', makeRoundedBox(L.boxW * 0.86, L.riserH, L.boxD * 0.86, 0.018 * S, 2, 2.55), matMetal);
        riserCollar.position.set(0, L.plinthH + 0.016 * S + L.riserH * 0.42, 0);
        animGroup.add(riserCollar);

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.32 * S, 0.088 * S, 0.042 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_gift_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#151822';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('BONUS GIFT', w * 0.5, h * 0.52, w - 64);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
            nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        baseSupportY = L.plinthH + 0.016 * S + L.riserH * 0.78;
    }

    const baseRim = makeMesh('box_base_rim', makeRoundedBox(L.boxW * 0.94, L.baseRimH, L.boxD * 0.94, 0.016 * S, 2, 2.55), matMetal);
    baseRim.position.set(0, baseSupportY + L.baseRimH * 0.5, 0);
    animGroup.add(baseRim);

    const boxBottomY = baseSupportY + L.baseRimH * 0.80;
    const boxCenterY = boxBottomY + L.boxH * 0.5;
    const boxTopY = boxBottomY + L.boxH;

    const boxBody = markNamedPart(makeMesh('gift_box_body', makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.052 * S, 3, 2.55), matBox));
    boxBody.position.set(0, boxCenterY, 0);
    animGroup.add(boxBody);

    const cornerGeo = makeRoundedBox(0.082 * S, 0.088 * S, 0.082 * S, 0.020 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const corner = makeMesh(`box_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matMetal);
            corner.position.set(sx * (L.boxW * 0.5 - 0.026 * S), boxBottomY + 0.048 * S, sz * (L.boxD * 0.5 - 0.026 * S));
            animGroup.add(corner);
        }
    }
    cornerGeo.dispose();

    const ribbonWrapX = markNamedPart(makeMesh(
        'box_ribbon_wrap_x',
        makeRoundedBox(L.boxW + L.ribbonThickX * 2, L.boxH - 0.012 * S, L.ribbonW, 0.012 * S, 2, 2.5),
        matRibbon
    ));
    ribbonWrapX.position.set(0, boxCenterY, 0);
    const ribbonWrapZ = markNamedPart(makeMesh(
        'box_ribbon_wrap_z',
        makeRoundedBox(L.ribbonW, L.boxH - 0.004 * S, L.boxD + L.ribbonThickZ * 2, 0.012 * S, 2, 2.5),
        matRibbon
    ));
    ribbonWrapZ.position.set(0, boxCenterY, 0);
    animGroup.add(ribbonWrapX, ribbonWrapZ);

    const lidCollar = makeMesh('lid_inner_collar', makeRoundedBox(L.boxW * 0.92, 0.048 * S, L.boxD * 0.92, 0.018 * S, 2, 2.5), matMetal);
    lidCollar.position.set(0, boxTopY + 0.012 * S, 0);
    animGroup.add(lidCollar);

    const lidCenterY = boxTopY + 0.018 * S + L.lidH * 0.5;
    const lidTopY = lidCenterY + L.lidH * 0.5;

    const lidBody = markNamedPart(makeMesh('gift_box_lid', makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.042 * S, 3, 2.6), matLid));
    lidBody.position.set(0, lidCenterY, 0);
    const lidLipTrim = makeMesh('lid_lip_trim', makeRoundedBox(L.lidW + 0.014 * S, 0.024 * S, L.lidD + 0.014 * S, 0.010 * S, 2, 2.5), matMetal);
    lidLipTrim.position.set(0, lidCenterY - L.lidH * 0.36, 0);
    animGroup.add(lidBody, lidLipTrim);

    const lidRibbonX = makeMesh(
        'lid_ribbon_x',
        makeRoundedBox(L.lidW + L.ribbonThickX * 2, L.lidH + 0.016 * S, L.ribbonW * 1.04, 0.014 * S, 2, 2.5),
        matRibbon
    );
    lidRibbonX.position.set(0, lidCenterY + 0.004 * S, 0);
    const lidRibbonZ = makeMesh(
        'lid_ribbon_z',
        makeRoundedBox(L.ribbonW * 1.04, L.lidH + 0.026 * S, L.lidD + L.ribbonThickZ * 2, 0.014 * S, 2, 2.5),
        matRibbon
    );
    lidRibbonZ.position.set(0, lidCenterY + 0.009 * S, 0);
    animGroup.add(lidRibbonX, lidRibbonZ);

    const bowBaseY = lidTopY + 0.012 * S;
    const bowLoopDefs = [
        { name: 'bow_loop_fl', ang: Math.PI * 0.24, lift: 1.04, span: 1.02 },
        { name: 'bow_loop_fr', ang: -Math.PI * 0.26, lift: 0.96, span: 0.98 },
        { name: 'bow_loop_bl', ang: Math.PI * 0.76, lift: 1.00, span: 1.00 },
        { name: 'bow_loop_br', ang: -Math.PI * 0.74, lift: 1.06, span: 0.96 }
    ];
    for (const ld of bowLoopDefs) {
        const ca = Math.cos(ld.ang);
        const sa = Math.sin(ld.ang);
        const sp = L.bowSpan * ld.span;
        const bh = L.bowH * ld.lift;
        const pts = [
            [ca * 0.02 * S, bowBaseY + 0.010 * S, sa * 0.02 * S],
            [ca * sp * 0.42, bowBaseY + bh * 0.92, sa * sp * 0.42],
            [ca * sp * 0.96, bowBaseY + bh * 0.86, sa * sp * 0.96],
            [ca * sp * 1.04, bowBaseY + bh * 0.34, sa * sp * 1.04],
            [ca * sp * 0.46, bowBaseY + 0.016 * S, sa * sp * 0.46],
            [ca * 0.02 * S, bowBaseY + 0.004 * S, sa * 0.02 * S]
        ];
        const loopGeo = makeTaperedTube(
            pts,
            [0.028 * S, 0.048 * S, 0.056 * S, 0.052 * S, 0.040 * S, 0.026 * S],
            18,
            8,
            { profile: 'ribbon', aspect: 0.32, normalHint: [0, 1, 0], capEnds: true }
        );
        animGroup.add(markNamedPart(makeMesh(ld.name, loopGeo, matRibbon)));
    }

    const tailDefs = [
        { name: 'bow_tail_r', ang: -Math.PI * 0.36, reach: 0.36 * S, drop: 0.065 * S },
        { name: 'bow_tail_l', ang: Math.PI * 0.68, reach: 0.34 * S, drop: 0.058 * S }
    ];
    for (const td of tailDefs) {
        const ca = Math.cos(td.ang);
        const sa = Math.sin(td.ang);
        const pts = [
            [ca * 0.03 * S, bowBaseY + 0.016 * S, sa * 0.03 * S],
            [ca * td.reach * 0.48, bowBaseY + 0.042 * S, sa * td.reach * 0.48],
            [ca * td.reach * 0.86, bowBaseY + 0.008 * S, sa * td.reach * 0.86],
            [ca * td.reach, bowBaseY - td.drop, sa * td.reach]
        ];
        const tailGeo = makeTaperedTube(
            pts,
            [0.032 * S, 0.046 * S, 0.052 * S, 0.044 * S],
            14,
            8,
            { profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0], capEnds: true }
        );
        animGroup.add(makeMesh(td.name, tailGeo, matRibbon));
    }

    const bowKnot = markNamedPart(makeMesh('bow_knot_collar', makeRoundedBox(0.14 * S, 0.088 * S, 0.14 * S, 0.032 * S, 3, 2.55), matRibbon));
    bowKnot.position.set(0, bowBaseY + 0.036 * S, 0);
    const broochBezelGeo = makeLatheProfile([
        [0, 0],
        [0.064 * S, 0],
        [0.072 * S, 0.012 * S],
        [0.068 * S, 0.028 * S],
        [0.050 * S, 0.028 * S],
        [0.046 * S, 0.014 * S],
        [0, 0.014 * S]
    ], 16);
    const broochBezel = makeMesh('bow_brooch_bezel', broochBezelGeo, matMetal);
    broochBezel.position.set(0, bowBaseY + 0.072 * S, 0);
    animGroup.add(bowKnot, broochBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bowBaseY + 0.135 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const coreGem = makeMesh('bow_core_gem', gemGeo, matGlow, false);
    coreGem.scale.set(1.0, 1.25, 1.0);
    corePivot.add(coreGem);

    const tagGroup = makeGroup('gift_tag_assembly');
    tagGroup.position.set(-L.lidW * 0.28, lidCenterY - L.lidH * 0.42, L.lidD * 0.5 + 0.022 * S);
    tagGroup.rotation.set(-0.08, -0.18, 0.16);
    animGroup.add(tagGroup);

    const tagCordGeo = makeTaperedTube([
        [0, 0.072 * S, -0.028 * S],
        [0, 0.068 * S, 0.002 * S],
        [0, 0.032 * S, 0.002 * S]
    ], 0.006 * S, 10, 6, { profile: 'round', capEnds: true });
    const tagCord = makeMesh('gift_tag_cord', tagCordGeo, matMetal);
    const tagCard = markNamedPart(makeMesh('gift_tag_card', makeRoundedBox(0.145 * S, 0.195 * S, 0.018 * S, 0.012 * S, 2, 2.55), matTag));
    tagCard.position.set(0, -0.058 * S, 0);
    const tagGrommetGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 14);
    const tagGrommet = makeMesh('gift_tag_grommet', tagGrommetGeo, matMetal);
    tagGrommet.position.set(0, 0.018 * S, 0.004 * S);
    tagGrommetGeo.dispose();
    tagGroup.add(tagCord, tagCard, tagGrommet);

    const matTagDecal = makeCanvasDecal('mat_gift_tag_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.box;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.box;
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FOR', w * 0.5, h * 0.36, w - 72);
        ctx2d.fillText('YOU', w * 0.5, h * 0.56, w - 72);
        ctx2d.fillStyle = pal.metal;
        ctx2d.fillRect(w * 0.24, h * 0.74, w * 0.52, 16);
    }, { width: 256, height: 340, roughness: 0.72, metalness: 0.02 });
    mountSurfaceDecal('gift_tag_face', tagCard, matTagDecal, [0.122 * S, 0.155 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: tagGroup
    });

    const rearSealGeo = makeLatheProfile([
        [0, 0],
        [L.rSeal, 0],
        [L.rSeal * 1.04, 0.010 * S],
        [L.rSeal * 0.94, 0.022 * S],
        [0, 0.022 * S]
    ], 18);
    rearSealGeo.rotateX(-Math.PI * 0.5);
    const rearSeal = markNamedPart(makeMesh('rear_seal_bezel', rearSealGeo, matMetal));
    mountOnBounds(rearSeal, boxBody, '-z', 0.008 * S, [0, 0, 0], animGroup);

    const matSealDecal = makeCanvasDecal('mat_rear_seal_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.box;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 76px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VIP', cx, cy + 4, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.18 });
    mountSurfaceDecal('rear_seal_face', rearSeal, matSealDecal, [L.rSeal * 1.56, L.rSeal * 1.56], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    if (hasOrbitSparkles) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, boxCenterY + L.boxH * 0.16, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.014 * S, 8, 28);
        const ringMesh = makeMesh('showcase_orbit_ring', ringGeo, matMetal, false);
        ringMesh.rotation.set(Math.PI * 0.5 + 0.28, 0, 0.18);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const sparkleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSparkle, 0)));
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const sp = makeMesh(`orbit_sparkle_${i}`, sparkleGeo, matGlow, false);
            sp.position.set(Math.cos(ang) * L.rOrbit, Math.sin(ang) * 0.14 * S, Math.sin(ang) * L.rOrbit);
            sp.scale.set(0.8, 1.35, 0.8);
            sp.userData.allowFloat = true;
            ringPivot.add(sp);
        }
        sparkleGeo.dispose();
    }

    const bowTopY = bowBaseY + L.bowH + 0.10 * S;
    addSocket('label_anchor', animGroup, [0, bowTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_gift_box_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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