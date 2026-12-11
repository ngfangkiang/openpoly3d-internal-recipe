// Asset: baby_crib_frame | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Style: vinyl_chibi cozy_artisan_wood
export const meta = {
    id: 'baby_crib_frame',
    name: 'Baby Crib Frame',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nursery_bed', 'openable_drawer', 'surface_placement'],
    sceneTags: ['crib', 'nursery', 'baby', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'honey_birch', options: ['honey_birch', 'cloud_white', 'walnut_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.34, min: 1.14, max: 1.54, step: 0.10 },
        hasCribMobile: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Honey Birch Nursery Crib', values: { colorway: 'honey_birch', accentColor: '', widthSpan: 1.34, hasCribMobile: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cloud Bassinet', values: { colorway: 'cloud_white', accentColor: '', widthSpan: 1.14, hasCribMobile: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Walnut Crib Open', values: { colorway: 'walnut_sage', accentColor: '', widthSpan: 1.54, hasCribMobile: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Lullaby Nightlight Mode', values: { colorway: 'honey_birch', accentColor: '#FFCC66', widthSpan: 1.34, hasCribMobile: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimal Cloud Frame', values: { colorway: 'cloud_white', accentColor: '#7FD8FF', widthSpan: 1.44, hasCribMobile: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['nursery_changing_table', 'nursery_rocking_chair', 'plush_teddy_bear', 'nursery_toy_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['honey_birch', 'cloud_white', 'walnut_sage'], 'honey_birch');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.14, 1.54, 1.34);
    const hasCribMobile = options.hasCribMobile !== undefined ? Boolean(options.hasCribMobile) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCribMobile, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        honey_birch: { wood: '#C89B67', trim: '#9C6B3F', mattress: '#FBF5EA', blanket: '#7DA8C3', pillow: '#F6E2C8', brass: '#D4A24C', glow: '#FFCC66', plaqueBg: '#8B5E34' },
        cloud_white: { wood: '#EFECE6', trim: '#D8B98E', mattress: '#FFFFFF', blanket: '#E8A598', pillow: '#F2E5D5', brass: '#C9A86A', glow: '#FFF0A8', plaqueBg: '#B89B74' },
        walnut_sage: { wood: '#6E4726', trim: '#4F3219', mattress: '#F5EFE4', blanket: '#6D8F78', pillow: '#E7D8C0', brass: '#D4A24C', glow: '#FFB84D', plaqueBg: '#4A2F18' }
    };
    const pal = PALETTES[colorway] || PALETTES.honey_birch;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cribW = widthSpan * S;
    const cribD = 0.76 * S;
    const rPost = 0.030 * S;
    const apronBotY = 0.145 * S;
    const apronH = 0.215 * S;
    const drawerH = 0.165 * S;
    const mattressH = 0.125 * S;
    const mattressBotY = 0.39 * S;

    const L = strictLayout({
        S,
        cribW,
        cribD,
        halfW: cribW * 0.5,
        halfD: cribD * 0.5,
        rPost,
        postW: rPost * 2,
        postX: cribW * 0.5 - rPost,
        postZ: cribD * 0.5 - rPost,
        footH: 0.145 * S,
        frontPostTopY: 0.93 * S,
        rearPostTopY: 1.00 * S,
        apronBotY,
        apronH,
        apronMidY: apronBotY + apronH * 0.5,
        railBotY: 0.39 * S,
        frontRailTopY: 0.89 * S,
        sideRailTopY: 0.90 * S,
        rSpindle: 0.011 * S,
        drawerW: cribW - 0.18 * S,
        drawerH,
        drawerD: cribD - 0.17 * S,
        drawerCenterY: apronBotY + 0.016 * S + drawerH * 0.5,
        drawerStroke: 0.34 * S,
        mattressBotY,
        mattressH,
        mattressTopY: mattressBotY + mattressH,
        mobileHubY: 1.36 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_crib_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matTrim = makeMat('mat_crib_trim', 'secondary_trim', { color: pal.trim, roughness: 0.68, metalness: 0.02, microKind: 'wood' });
    const matMattress = makeMat('mat_crib_mattress', 'cloth_accent', { color: pal.mattress, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matBlanket = makeMat('mat_crib_blanket', 'primary_surface', { color: pal.blanket, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
    const matPillow = makeMat('mat_crib_pillow', 'cloth_accent', { color: pal.pillow, roughness: 0.87, metalness: 0.0, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_crib_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_crib_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_crib_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8C47A';
        ctx.lineWidth = Math.max(4, w * 0.02);
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF4D6';
        ctx.font = `bold ${Math.round(h * 0.30)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LULLABY CRAFT', w * 0.5, h * 0.38, w * 0.82);
        ctx.font = `${Math.round(h * 0.18)}px sans-serif`;
        ctx.fillStyle = '#E8C47A';
        ctx.fillText('EST. NURSERY STUDIO', w * 0.5, h * 0.68, w * 0.80);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.32, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.honey_birch;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crib_wood) matByName.mat_crib_wood.color.set(p.wood);
        if (matByName.mat_crib_trim) matByName.mat_crib_trim.color.set(p.trim);
        if (matByName.mat_crib_mattress) matByName.mat_crib_mattress.color.set(p.mattress);
        if (matByName.mat_crib_blanket) matByName.mat_crib_blanket.color.set(p.blanket);
        if (matByName.mat_crib_pillow) matByName.mat_crib_pillow.color.set(p.pillow);
        if (matByName.mat_crib_brass) matByName.mat_crib_brass.color.set(p.brass);
        if (matByName.mat_crib_glow) {
            matByName.mat_crib_glow.color.set(g);
            setDayEmissive(matByName.mat_crib_glow, g, 0.22);
            setNightEmissive(matByName.mat_crib_glow, g, 1.55);
        }
    });

    const latheSeg = lodSeg(12, 8);
    const footGeo = makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.022 * S, 0.032 * S],
        [0.028 * S, L.footH * 0.65], [0.032 * S, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
    ], latheSeg);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.0235 * S, 0.042 * S], [0, 0.042 * S]
    ], latheSeg);
    const finialGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.018 * S, 0.014 * S],
        [0.034 * S, 0.038 * S], [0.031 * S, 0.056 * S], [0.015 * S, 0.072 * S], [0, 0.076 * S]
    ], latheSeg);
    const collarGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.035 * S, 0.012 * S], [0.030 * S, 0.016 * S], [0, 0.016 * S]
    ], latheSeg);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * L.postX;
            const pz = sz * L.postZ;
            const postTopY = sz > 0 ? L.frontPostTopY : L.rearPostTopY;
            const shaftH = postTopY - L.footH;

            const foot = markNamedPart(makeMesh(`crib_foot_${tag}`, footGeo, matTrim));
            foot.position.set(px, 0, pz);
            const ferrule = makeMesh(`crib_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(px, 0, pz);
            const post = markNamedPart(makeMesh(`crib_post_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postW, shaftH, L.postW, 0.012 * S, 2, L.smooth)), matWood));
            post.position.set(px, L.footH + shaftH * 0.5, pz);
            const collar = makeMesh(`crib_collar_${tag}`, collarGeo, matBrass);
            collar.position.set(px, postTopY - 0.008 * S, pz);
            const finial = makeMesh(`crib_finial_${tag}`, finialGeo, matTrim);
            finial.position.set(px, postTopY + 0.004 * S, pz);
            animGroup.add(foot, ferrule, post, collar, finial);
        }
    }
    footGeo.dispose(); ferruleGeo.dispose(); finialGeo.dispose(); collarGeo.dispose();

    const apronSpanX = L.cribW - L.postW + 0.020 * S;
    const apronSpanZ = L.cribD - L.postW + 0.020 * S;

    const rearApron = markNamedPart(makeMesh('crib_apron_rear', makeRoundedBox(apronSpanX, L.apronH, 0.040 * S, 0.008 * S, 1, 2.5), matWood));
    rearApron.position.set(0, L.apronMidY, -L.postZ);
    const frontLowerStretcher = makeMesh('crib_front_stretcher', makeRoundedBox(apronSpanX, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.5), matTrim);
    frontLowerStretcher.position.set(0, L.apronBotY + 0.004 * S, L.postZ - 0.012 * S);
    animGroup.add(rearApron, frontLowerStretcher);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`crib_apron_side_${sideTag}`, makeRoundedBox(0.040 * S, L.apronH, apronSpanZ, 0.008 * S, 1, 2.5), matWood);
        sideApron.position.set(sgn * L.postX, L.apronMidY, 0);
        const sideBotRail = makeMesh(`crib_rail_side_bot_${sideTag}`, makeRoundedBox(0.042 * S, 0.044 * S, apronSpanZ, 0.008 * S, 1, 2.5), matTrim);
        sideBotRail.position.set(sgn * L.postX, L.railBotY, 0);
        const sideTopRail = markNamedPart(makeMesh(`crib_rail_side_top_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.048 * S, apronSpanZ, 0.012 * S, 2, L.smooth)), matTrim));
        sideTopRail.position.set(sgn * L.postX, L.sideRailTopY, 0);
        animGroup.add(sideApron, sideBotRail, sideTopRail);

        const sideSpindles = 5;
        for (let i = 0; i < sideSpindles; i++) {
            const frac = (i + 1) / (sideSpindles + 1);
            const szPos = (-L.postZ + 0.045 * S) + frac * (L.cribD - 0.15 * S);
            makeStrutBetween(
                `crib_spindle_side_${sideTag}_${i}`,
                [sgn * L.postX, L.railBotY, szPos],
                [sgn * L.postX, L.sideRailTopY, szPos],
                L.rSpindle, matWood, { parent: animGroup, embed: 0.014 * S, radialSeg: lodSeg(8, 6) }
            );
        }
    }

    const frontBotRail = markNamedPart(makeMesh('crib_rail_front_bot', makeRoundedBox(apronSpanX, 0.044 * S, 0.042 * S, 0.008 * S, 1, 2.5), matTrim));
    frontBotRail.position.set(0, L.railBotY, L.postZ);
    const frontTopRail = markNamedPart(makeMesh('crib_rail_front_top', bakeConvexEdgeHighlight(makeRoundedBox(apronSpanX, 0.048 * S, 0.048 * S, 0.014 * S, 2, L.smooth)), matTrim));
    frontTopRail.position.set(0, L.frontRailTopY, L.postZ);
    animGroup.add(frontBotRail, frontTopRail);

    const frontSpindles = Math.max(7, Math.round((L.cribW - 0.16 * S) / (0.115 * S)));
    for (let i = 0; i < frontSpindles; i++) {
        const frac = (i + 1) / (frontSpindles + 1);
        const sxPos = (-L.postX + 0.05 * S) + frac * (L.cribW - 0.16 * S);
        makeStrutBetween(
            `crib_spindle_front_${i}`,
            [sxPos, L.railBotY, L.postZ],
            [sxPos, L.frontRailTopY, L.postZ],
            L.rSpindle, matWood, { parent: animGroup, embed: 0.014 * S, radialSeg: lodSeg(8, 6) }
        );
    }

    const nightBadge = makeMesh('crib_rail_nightlight', makeRoundedBox(0.056 * S, 0.024 * S, 0.014 * S, 0.006 * S, 1, 2.4), matGlow, false);
    nightBadge.position.set(L.postX - 0.14 * S, L.railBotY, L.postZ + 0.022 * S);
    animGroup.add(nightBadge);

    const headboardW = L.cribW - L.postW + 0.016 * S;
    const headboardH = 0.56 * S;
    const headboardPanel = markNamedPart(makeMesh(
        'crib_headboard_panel',
        makeRecessedPanel(headboardW, headboardH, 0.042 * S, 0.048 * S, 0.016 * S, 0.008 * S, { upAxis: '-z' }),
        matWood
    ));
    headboardPanel.position.set(0, L.railBotY + headboardH * 0.5 - 0.01 * S, -L.postZ);
    animGroup.add(headboardPanel);

    const archHalfW = headboardW * 0.5;
    const archPts = [];
    const archSegs = 12;
    archPts.push([-archHalfW, 0]);
    for (let i = 0; i <= archSegs; i++) {
        const t = i / archSegs;
        const x = -archHalfW + t * headboardW;
        const y = 0.045 * S + Math.sin(t * Math.PI) * 0.095 * S;
        archPts.push([x, y]);
    }
    archPts.push([archHalfW, 0]);
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.050 * S, 0.010 * S, { axis: 'z', bevelSegments: 2 }));
    const headboardCrest = markNamedPart(makeMesh('crib_headboard_crest', crestGeo, matTrim));
    headboardCrest.position.set(0, L.railBotY + headboardH - 0.025 * S, -L.postZ);
    animGroup.add(headboardCrest);

    const plaqueFrame = makeMesh('crib_maker_plaque', makeRoundedBox(0.22 * S, 0.082 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
    mountOnBounds(plaqueFrame, headboardPanel, '-z', 0.003 * S, [0, 0.14 * S, 0], animGroup);
    mountSurfaceDecal('crib_plaque_face', plaqueFrame, matPlaqueDecal, [0.19 * S, 0.064 * S], { face: '-z', surfaceOffset: 0.0045 });

    const frontCrestFrame = makeMesh('crib_inner_crest_plaque', makeRoundedBox(0.24 * S, 0.086 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
    mountOnBounds(frontCrestFrame, headboardPanel, '+z', 0.003 * S, [0, 0.16 * S, 0], animGroup);
    mountSurfaceDecal('crib_inner_crest_face', frontCrestFrame, matPlaqueDecal, [0.205 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.0045 });

    const slatCount = 5;
    for (let i = 0; i < slatCount; i++) {
        const frac = (i + 0.5) / slatCount;
        const sxPos = (-L.halfW + 0.10 * S) + frac * (L.cribW - 0.20 * S);
        const slat = makeMesh(`crib_deck_slat_${i}`, makeRoundedBox(0.068 * S, 0.022 * S, L.cribD - 0.12 * S, 0.005 * S, 1, 2.4), matTrim);
        slat.position.set(sxPos, L.mattressBotY - 0.012 * S, 0);
        animGroup.add(slat);
    }

    const mattressW = L.cribW - 0.115 * S;
    const mattressD = L.cribD - 0.115 * S;
    const mattress = markNamedPart(makeMesh('crib_mattress', makeRoundedBox(mattressW, L.mattressH, mattressD, 0.036 * S, 3, 2.2), matMattress));
    mattress.position.set(0, L.mattressBotY + L.mattressH * 0.5, 0);
    animGroup.add(mattress);

    const blanket = markNamedPart(makeMesh('crib_folded_blanket', makeRoundedBox(mattressW * 0.34, 0.042 * S, mattressD * 0.88, 0.018 * S, 2, 2.2), matBlanket));
    blanket.position.set(mattressW * 0.28, L.mattressTopY + 0.012 * S, 0.01 * S);
    blanket.rotation.y = 0.045;
    animGroup.add(blanket);

    const cloudPillow = markNamedPart(makeMesh('crib_cloud_pillow', makeSmoothBlob(0.115 * S, { wSeg: 14, hSeg: 10, amp: 0.10, freq: 2.2, scaleX: 1.45, scaleY: 0.58, scaleZ: 0.95, seed: 17 }), matPillow));
    cloudPillow.position.set(-mattressW * 0.28, L.mattressTopY + 0.042 * S, -mattressD * 0.16);
    cloudPillow.rotation.set(0.24, 0.22, -0.08);
    animGroup.add(cloudPillow);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.drawerCenterY, L.postZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'crib_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = markNamedPart(makeMesh(
        'crib_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.016 * S, 0.026 * S, 0.008 * S, 2, L.smooth)),
        matTrim
    ));
    drawerFront.position.set(0, 0, 0.010 * S);
    drawerOff.add(drawerBox, drawerFront);

    const knobGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.009 * S, 0.012 * S],
        [0.019 * S, 0.020 * S], [0.018 * S, 0.030 * S], [0, 0.034 * S]
    ], lodSeg(10, 8));
    for (const sgn of [-1, 1]) {
        const knob = makeMesh(`crib_drawer_knob_${sgn > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(sgn * L.drawerW * 0.26, 0.006 * S, 0.020 * S);
        drawerOff.add(knob);
    }
    knobGeo.dispose();

    const foldClothA = makeMesh('crib_drawer_linen_a', makeRoundedBox(L.drawerW * 0.30, 0.055 * S, L.drawerD * 0.48, 0.016 * S, 2, 2.2), matBlanket);
    foldClothA.position.set(-L.drawerW * 0.22, -L.drawerH * 0.16, -L.drawerD * 0.48);
    foldClothA.rotation.y = -0.06;
    const foldClothB = makeMesh('crib_drawer_linen_b', makeRoundedBox(L.drawerW * 0.28, 0.048 * S, L.drawerD * 0.44, 0.015 * S, 2, 2.2), matPillow);
    foldClothB.position.set(L.drawerW * 0.20, -L.drawerH * 0.18, -L.drawerD * 0.44);
    foldClothB.rotation.y = 0.08;
    drawerOff.add(foldClothA, foldClothB);

    if (hasCribMobile) {
        const clampX = -L.cribW * 0.18;
        const clampY = L.railBotY + headboardH - 0.01 * S;
        const clampBlock = markNamedPart(makeMesh('crib_mobile_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.076 * S, 0.078 * S, 0.012 * S, 2, 2.4)), matTrim));
        clampBlock.position.set(clampX, clampY, -L.postZ);
        const clampScrew = makeMesh('crib_mobile_screw', makeRoundedBox(0.028 * S, 0.028 * S, 0.024 * S, 0.008 * S, 1, 2.4), matBrass);
        clampScrew.position.set(clampX, clampY, -L.postZ - 0.042 * S);
        animGroup.add(clampBlock, clampScrew);

        const armPts = [
            [clampX, clampY + 0.02 * S, -L.postZ],
            [clampX * 0.85, clampY + 0.24 * S, -L.postZ * 0.88],
            [clampX * 0.35, L.mobileHubY + 0.09 * S, -L.postZ * 0.32],
            [0, L.mobileHubY + 0.06 * S, 0.02 * S],
            [0, L.mobileHubY - 0.01 * S, 0.02 * S]
        ];
        const armGeo = makeTaperedTube(armPts, [0.016 * S, 0.015 * S, 0.013 * S, 0.012 * S, 0.011 * S], lodSeg(18, 12), lodSeg(8, 6));
        const mobileArm = markNamedPart(makeMesh('crib_mobile_arm', armGeo, matWood));
        animGroup.add(mobileArm);

        const mobilePivot = markNamedPart(mountPivotAtLocal('mobile_pivot', animGroup, [0, L.mobileHubY - 0.01 * S, 0.02 * S], {
            role: 'mobile_spinner', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 6, spinAxis: 'y' }
        }));

        const hubCap = makeMesh('crib_mobile_hub', makeRoundedBox(0.044 * S, 0.032 * S, 0.044 * S, 0.012 * S, 2, 2.4), matBrass);
        mobilePivot.add(hubCap);

        const rRing = 0.145 * S;
        const ringPts = [];
        const ringSegs = 20;
        for (let i = 0; i < ringSegs; i++) {
            const a = (i / ringSegs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rRing, -0.025 * S, Math.sin(a) * rRing]);
        }
        const ringMesh = makeMesh('crib_mobile_ring', makeTaperedTube(ringPts, 0.010 * S, lodSeg(20, 12), lodSeg(8, 6), { closed: true }), matTrim);
        mobilePivot.add(ringMesh);

        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = Math.cos(ang) * rRing;
            const cz = Math.sin(ang) * rRing;
            const dropLen = (i % 2 === 0 ? 0.19 : 0.15) * S;

            makeStrutBetween(`crib_mobile_spoke_${i}`, [0, -0.005 * S, 0], [cx, -0.025 * S, cz], 0.005 * S, matTrim, { parent: mobilePivot, embed: 0.006 * S, radialSeg: 6 });
            makeStrutBetween(`crib_mobile_cord_${i}`, [cx, -0.025 * S, cz], [cx, -0.025 * S - dropLen, cz], 0.0035 * S, matBrass, { parent: mobilePivot, embed: 0.005 * S, radialSeg: 6 });

            const charmMat = i === 0 ? matGlow : (i === 2 ? matBlanket : matPillow);
            const charmGeo = i === 0
                ? makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 3.0, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.55, seed: 31 })
                : makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.4, scaleX: 1.35, scaleY: 0.85, scaleZ: 0.72, seed: 41 + i * 7 });
            const charm = makeMesh(`crib_mobile_charm_${i}`, charmGeo, charmMat, i !== 0);
            charm.position.set(cx, -0.025 * S - dropLen - 0.012 * S, cz);
            mobilePivot.add(charm);
        }
    }

    addSocket('seat_point', animGroup, [0, L.mattressTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.cribW * 0.24, L.mattressTopY, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_crib_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_crib_drawer', type: 'box', parentNode: drawerPivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}