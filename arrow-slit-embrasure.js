// Asset: arrow_slit_embrasure | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2m fortified curtain wall with true hollow cruciform arrow slit, splayed interior embrasure, and twin hinged oak-and-iron shutters.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | Grid-locked 2.000m seamless tiling.

export const meta = {
    id: 'arrow_slit_embrasure',
    name: 'Arrow Slit Embrasure',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutter', 'tiling_wall', 'archer_firing_port'],
    sceneTags: ['dungeon', 'castle', 'fortress', 'wall', 'modular', 'arrow_slit', 'embrasure', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fortress_granite', options: ['fortress_granite', 'sandstone_bastion', 'mossy_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'machicolation', options: ['machicolation', 'beveled_cornice', 'battlement_merlon'] },
        hasArcherGear: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.75, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Granite Machicolation Embrasure',
            values: { colorway: 'fortress_granite', accentColor: '', wallHeight: 3.0, topTrimStyle: 'machicolation', hasArcherGear: true, openAmount: 0.75, nightMode: false }
        },
        compact_min: {
            label: 'Low Shuttered Curtain Wall',
            values: { colorway: 'fortress_granite', accentColor: '', wallHeight: 2.6, topTrimStyle: 'beveled_cornice', hasArcherGear: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Sandstone Battlement',
            values: { colorway: 'sandstone_bastion', accentColor: '', wallHeight: 3.4, topTrimStyle: 'battlement_merlon', hasArcherGear: true, openAmount: 1.0, nightMode: false }
        },
        night_or_state: {
            label: 'Night Watch Embrasure',
            values: { colorway: 'fortress_granite', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'battlement_merlon', hasArcherGear: true, openAmount: 0.5, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Citadel Watchwall',
            values: { colorway: 'mossy_citadel', accentColor: '#3FB950', wallHeight: 3.2, topTrimStyle: 'machicolation', hasArcherGear: false, openAmount: 0.25, nightMode: false }
        }
    },
    relatedAssets: ['castle_crenellated_wall', 'fortress_portcullis_gate', 'medieval_longbow_rack', 'iron_wall_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fortress_granite', 'sandstone_bastion', 'mossy_citadel'], 'fortress_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['machicolation', 'beveled_cornice', 'battlement_merlon'], 'machicolation');
    const hasArcherGear = options.hasArcherGear !== undefined ? Boolean(options.hasArcherGear) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasArcherGear, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fortress_granite: { stone: '#737B87', trim: '#525965', wood: '#6E4726', iron: '#353C46', brass: '#D4A24C', cloth: '#B83A4B', flame: '#FF9E2C' },
        sandstone_bastion: { stone: '#C6AA7E', trim: '#947956', wood: '#7A4F2B', iron: '#3C3F46', brass: '#D9A74A', cloth: '#2F6FD6', flame: '#FF9E2C' },
        mossy_citadel: { stone: '#627066', trim: '#465249', wood: '#573B25', iron: '#2F363D', brass: '#C49A48', cloth: '#3B8C5A', flame: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.fortress_granite;
    const flameHex = resolveHex(accentColor, pal.flame);
    const smooth = roleProfile.smoothness || 2.5;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.44,
        dadoH: 0.44,
        sillY: 0.92,
        slitH: 1.12,
        lintelY: 2.04,
        crownH: topTrimStyle === 'battlement_merlon' ? 0.30 : 0.22,
        bayHalfW: 0.42,
        slitHalfW: 0.055,
        crossHalfW: 0.25,
        crossCenterY: 1.56,
        crossHalfH: 0.055,
        shutterFrameHalfW: 0.365,
        shutterLeafW: 0.355,
        shutterLeafH: 1.10,
        shutterLeafD: 0.048,
        stepH: 0.24,
        stepD: 0.26,
        rOil: 0.072,
        rRivet: 0.014
    });

    const matStone = makeMat('mat_emb_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_emb_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matWood = makeMat('mat_emb_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_emb_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_emb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_emb_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.64, metalness: 0.02,
        microTexture: true, microKind: 'cloth'
    });
    const matFlame = makeMat('mat_emb_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const heraldryDecalMat = makeCanvasDecal('mat_emb_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim, primaryColor: pal.cloth, accentColor: pal.brass, transparentBg: false
        });
    }, { size: 256, roughness: 0.66, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fortress_granite;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_emb_stone) matByName.mat_emb_stone.color.set(p.stone);
        if (matByName.mat_emb_trim) matByName.mat_emb_trim.color.set(p.trim);
        if (matByName.mat_emb_wood) matByName.mat_emb_wood.color.set(p.wood);
        if (matByName.mat_emb_iron) matByName.mat_emb_iron.color.set(p.iron);
        if (matByName.mat_emb_brass) matByName.mat_emb_brass.color.set(p.brass);
        if (matByName.mat_emb_cloth) matByName.mat_emb_cloth.color.set(p.cloth);
        if (matByName.mat_emb_flame) {
            matByName.mat_emb_flame.color.set(f);
            setDayEmissive(matByName.mat_emb_flame, f, 0.35);
            setNightEmissive(matByName.mat_emb_flame, f, 1.65);
        }
    });

    // 1. Primary Curtain Wall Massing (Strictly 2.000m flat X mating faces, zero overlap between tiers)
    const lowerWall = markNamedPart(makeMesh(
        'wall_lower_course',
        makeRoundedBox(L.wallW, L.sillY, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    lowerWall.position.set(0, L.sillY * 0.5, 0);
    animGroup.add(lowerWall);

    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW - 0.008, L.dadoH - 0.05, L.wallD + 0.05, 0.012, 1, smooth),
        matTrim
    ));
    dadoBase.position.set(0, (L.dadoH - 0.05) * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoCap = makeMesh(
        'wall_dado_cap',
        makeRoundedBox(L.wallW - 0.012, 0.056, L.wallD + 0.072, 0.012, 1, smooth, 0.94),
        matTrim
    );
    dadoCap.position.set(0, L.dadoH - 0.022, 0);
    animGroup.add(dadoCap);

    // Side piers flanking the 0.84m central embrasure bay (y in [sillY, lintelY])
    const sidePierW = L.wallW * 0.5 - L.bayHalfW;
    const pierGeo = makeRoundedBox(sidePierW, L.slitH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const wallColliderParts = [lowerWall];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.bayHalfW + sidePierW * 0.5), L.sillY + L.slitH * 0.5, 0);
        animGroup.add(pier);
        wallColliderParts.push(pier);
    }
    pierGeo.dispose();

    // 2. True Hollow Cruciform Arrow Slit & Splayed Stone Embrasure
    const slitFaceD = 0.15;
    const slitFaceZ = L.wallD * 0.5 - slitFaceD * 0.5;
    const upperCheekH = L.lintelY - (L.crossCenterY + L.crossHalfH);
    const lowerCheekH = (L.crossCenterY - L.crossHalfH) - L.sillY;
    const cheekW = L.bayHalfW - L.slitHalfW;
    const crossEndW = L.bayHalfW - L.crossHalfW;
    const crossH = L.crossHalfH * 2;

    const upperCheekGeo = makeRoundedBox(cheekW, upperCheekH, slitFaceD, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const lowerCheekGeo = makeRoundedBox(cheekW, lowerCheekH, slitFaceD, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const crossEndGeo = makeRoundedBox(crossEndW, crossH, slitFaceD, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const splayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.slitH - 0.016, 0.34, 0.010, 1, smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const uCheek = makeMesh(`slit_cheek_upper_${tag}`, upperCheekGeo, matStone);
        uCheek.position.set(sgn * (L.slitHalfW + cheekW * 0.5), L.crossCenterY + L.crossHalfH + upperCheekH * 0.5, slitFaceZ);
        animGroup.add(uCheek);

        const lCheek = makeMesh(`slit_cheek_lower_${tag}`, lowerCheekGeo, matStone);
        lCheek.position.set(sgn * (L.slitHalfW + cheekW * 0.5), L.sillY + lowerCheekH * 0.5, slitFaceZ);
        animGroup.add(lCheek);

        const cEnd = makeMesh(`slit_cross_end_${tag}`, crossEndGeo, matStone);
        cEnd.position.set(sgn * (L.crossHalfW + crossEndW * 0.5), L.crossCenterY, slitFaceZ);
        animGroup.add(cEnd);

        // Angled interior splayed embrasure cheeks flaring toward -Z archer bay
        const splay = markNamedPart(makeMesh(`embrasure_splay_${tag}`, splayGeo, matTrim));
        splay.position.set(sgn * 0.315, L.sillY + L.slitH * 0.5, -0.055);
        splay.rotation.y = -sgn * 0.66;
        animGroup.add(splay);
    }
    upperCheekGeo.dispose();
    lowerCheekGeo.dispose();
    crossEndGeo.dispose();
    splayGeo.dispose();

    // Oillet chamfer rings at the 4 crosslet terminals (exterior +Z)
    const oilletGeo = new THREE.TorusGeometry(L.rOil, 0.018, 6, 12);
    const oilletCoords = [
        ['top', 0, L.lintelY - 0.07],
        ['bot', 0, L.sillY + 0.07],
        ['l', L.crossHalfW - 0.01, L.crossCenterY],
        ['r', -L.crossHalfW + 0.01, L.crossCenterY]
    ];
    for (const [otag, ox, oy] of oilletCoords) {
        const oillet = makeMesh(`slit_oillet_${otag}`, oilletGeo, matTrim);
        oillet.position.set(ox, oy, L.wallD * 0.5 + 0.006);
        animGroup.add(oillet);
    }
    oilletGeo.dispose();

    // Exterior stone surround jambs, drip hood, and sloped sill
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092, L.slitH + 0.04, 0.072, 0.012, 1, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = markNamedPart(makeMesh(`surround_jamb_${tag}`, jambGeo, matTrim));
        jamb.position.set(sgn * (L.bayHalfW + 0.015), L.sillY + L.slitH * 0.5, L.wallD * 0.5 + 0.026);
        animGroup.add(jamb);
    }
    jambGeo.dispose();

    const outerSill = markNamedPart(makeMesh(
        'slit_outer_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayHalfW * 2 + 0.18, 0.088, 0.11, 0.014, 1, smooth)),
        matTrim
    ));
    outerSill.position.set(0, L.sillY - 0.044, L.wallD * 0.5 + 0.036);
    animGroup.add(outerSill);

    const dripHood = markNamedPart(makeMesh(
        'slit_drip_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayHalfW * 2 + 0.22, 0.105, 0.12, 0.014, 1, smooth)),
        matTrim
    ));
    dripHood.position.set(0, L.lintelY + 0.052, L.wallD * 0.5 + 0.042);
    animGroup.add(dripHood);

    // 3. Upper Header & 3-Option Top Crown Trim
    const headerH = L.wallH - L.crownH - L.lintelY;
    const upperHeader = markNamedPart(makeMesh(
        'wall_upper_header',
        makeRoundedBox(L.wallW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    upperHeader.position.set(0, L.lintelY + headerH * 0.5, 0);
    animGroup.add(upperHeader);
    wallColliderParts.push(upperHeader);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.11, 0.12], [0.11, 0.12], [0.075, -0.11], [-0.075, -0.11]],
        0.13, 0.012, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.lintelY + 0.06, L.wallD * 0.5 + 0.038);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    if (topTrimStyle === 'machicolation') {
        const cornice = markNamedPart(makeMesh(
            'wall_cornice_machicolation',
            makeRoundedBox(L.wallW, L.crownH, L.wallD + 0.14, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matTrim
        ));
        cornice.position.set(0, L.wallH - L.crownH * 0.5, 0.03);
        animGroup.add(cornice);

        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.055, 0.11], [0.055, 0.11], [0.042, -0.11], [-0.042, -0.11]],
            0.14, 0.010, { axis: 'z', cornerRadius: 0.010 }
        ));
        for (let i = 0; i < 5; i++) {
            const cx = -0.80 + i * 0.40;
            const corbel = makeMesh(`machicolation_corbel_${i + 1}`, corbelGeo, matTrim);
            corbel.position.set(cx, L.wallH - L.crownH - 0.095, L.wallD * 0.5 + 0.045);
            animGroup.add(corbel);
        }
        corbelGeo.dispose();
    } else if (topTrimStyle === 'battlement_merlon') {
        const stringH = 0.09;
        const merlonH = L.crownH - stringH;
        const stringCourse = markNamedPart(makeMesh(
            'wall_string_course',
            makeRoundedBox(L.wallW, stringH, L.wallD + 0.08, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matTrim
        ));
        stringCourse.position.set(0, L.wallH - L.crownH + stringH * 0.5, 0);
        animGroup.add(stringCourse);

        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68, merlonH, L.wallD + 0.04, 0.016, 1, smooth));
        const copingGeo = makeRoundedBox(0.71, 0.044, L.wallD + 0.072, 0.012, 1, smooth);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const merlon = markNamedPart(makeMesh(`battlement_merlon_${tag}`, merlonGeo, matStone));
            merlon.position.set(sgn * 0.60, L.wallH - merlonH * 0.5, 0);
            animGroup.add(merlon);

            const coping = makeMesh(`battlement_coping_${tag}`, copingGeo, matTrim);
            coping.position.set(sgn * 0.60, L.wallH - 0.022, 0);
            animGroup.add(coping);
        }
        merlonGeo.dispose();
        copingGeo.dispose();
    } else {
        const corniceLower = markNamedPart(makeMesh(
            'wall_cornice_lower',
            makeRoundedBox(L.wallW, L.crownH * 0.45, L.wallD + 0.05, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matTrim
        ));
        corniceLower.position.set(0, L.wallH - L.crownH + L.crownH * 0.225, 0);
        animGroup.add(corniceLower);

        const corniceUpper = markNamedPart(makeMesh(
            'wall_cornice_upper',
            makeRoundedBox(L.wallW, L.crownH * 0.55, L.wallD + 0.10, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matTrim
        ));
        corniceUpper.position.set(0, L.wallH - L.crownH * 0.275, 0);
        animGroup.add(corniceUpper);
    }

    // 4. Twin Hinged Oak-and-Iron Defense Shutters (door_l_pivot, door_r_pivot)
    const shutterZ = L.wallD * 0.5 + 0.026;
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterLeafW * 0.88, 0.056, L.shutterLeafD + 0.016, 0.008, 1, 2.6));
    const pintleGeo = makeRoundedBox(0.036, 0.064, 0.052, 0.008, 1, 2.5);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 6, 6);
    const leafGeo = makeRoundedBox(L.shutterLeafW, L.shutterLeafH, L.shutterLeafD, 0.010, 2, smooth);
    const plankGrooveGeo = makeRoundedBox(0.012, L.shutterLeafH - 0.04, L.shutterLeafD + 0.006, 0.004, 1, 2.5);
    const ringGeo = new THREE.TorusGeometry(0.042, 0.010, 6, 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivotName = `door_${tag}_pivot`;
        const limits = sgn > 0 ? { y: [0, 110] } : { y: [-110, 0] };
        const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.shutterFrameHalfW, L.sillY + 0.01, shutterZ], {
            role: 'shutter_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: limits, defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `door_${tag}_open_offset`, { rot: [0, sgn * openAmount * 1.85, 0] });

        const leafX = -sgn * (L.shutterLeafW * 0.5);
        const leaf = markNamedPart(makeMesh(`shutter_leaf_${tag}`, leafGeo, matWood));
        leaf.position.set(leafX, L.shutterLeafH * 0.5, 0);
        off.add(leaf);

        const plankSeam = makeMesh(`shutter_plank_seam_${tag}`, plankGrooveGeo, matIron);
        plankSeam.position.set(leafX, L.shutterLeafH * 0.5, 0);
        off.add(plankSeam);

        for (const [si, sy] of [[1, 0.24], [2, 0.86]]) {
            const strap = makeMesh(`shutter_strap_${tag}_${si}`, strapGeo, matIron);
            strap.position.set(leafX, sy, 0);
            off.add(strap);

            const pintle = makeMesh(`shutter_pintle_${tag}_${si}`, pintleGeo, matIron);
            pintle.position.set(sgn * (L.shutterFrameHalfW + 0.018), L.sillY + 0.01 + sy, shutterZ - 0.008);
            animGroup.add(pintle);

            for (const [ri, rx] of [[1, -sgn * 0.08], [2, -sgn * 0.28]]) {
                const rivet = makeMesh(`shutter_rivet_${tag}_${si}_${ri}`, rivetGeo, matBrass);
                rivet.position.set(rx, sy, L.shutterLeafD * 0.5 + 0.008);
                off.add(rivet);
            }
        }

        const pullRing = makeMesh(`shutter_ring_${tag}`, ringGeo, matIron);
        pullRing.position.set(-sgn * (L.shutterLeafW - 0.055), L.shutterLeafH * 0.5, L.shutterLeafD * 0.5 + 0.016);
        off.add(pullRing);
    }
    strapGeo.dispose();
    pintleGeo.dispose();
    rivetGeo.dispose();
    leafGeo.dispose();
    plankGrooveGeo.dispose();
    ringGeo.dispose();

    // 5. Interior (-Z) Archer's Firing Bay, Step, & Elbow Sill
    const interiorStep = markNamedPart(makeMesh(
        'interior_firing_step',
        bakeConvexEdgeHighlight(makeRoundedBox(1.74, L.stepH, L.stepD, 0.014, 1, smooth)),
        matTrim
    ));
    interiorStep.position.set(0, L.stepH * 0.5, -L.wallD * 0.5 - L.stepD * 0.5 + 0.015);
    animGroup.add(interiorStep);

    const interiorSill = markNamedPart(makeMesh(
        'interior_elbow_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92, 0.072, 0.18, 0.012, 1, smooth)),
        matTrim
    ));
    interiorSill.position.set(0, L.sillY - 0.02, -L.wallD * 0.5 - 0.02);
    animGroup.add(interiorSill);

    // Anti-tiling deterministic protruding ashlar stones (front & back, strictly inboard of |x| <= 0.84)
    const ashlarSpecs = [
        [-0.78, 0.68, L.wallD * 0.5 + 0.008, 0.24, 0.13],
        [0.74, 1.32, L.wallD * 0.5 + 0.008, 0.26, 0.14],
        [-0.74, 1.76, L.wallD * 0.5 + 0.008, 0.22, 0.12],
        [0.76, 0.66, -L.wallD * 0.5 - 0.008, 0.24, 0.13],
        [-0.72, 1.44, -L.wallD * 0.5 - 0.008, 0.25, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.022, 0.006, 1, smooth), matTrim);
        aMesh.position.set(ax, ay, az);
        animGroup.add(aMesh);
    }

    // 6. Optional Archer Gear, Heraldic Plaque, Quiver Rack & Torch Sconces
    if (hasArcherGear) {
        // Exterior heraldic stone tablet above drip hood
        const plaqueY = Math.min(L.wallH - L.crownH - 0.16, L.lintelY + 0.34);
        if (plaqueY > L.lintelY + 0.16) {
            const plaqueMesh = markNamedPart(makeMesh(
                'heraldry_plaque',
                bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.28, 0.044, 0.010, 1, smooth)),
                matTrim
            ));
            plaqueMesh.position.set(0, plaqueY, L.wallD * 0.5 + 0.022);
            animGroup.add(plaqueMesh);
            mountSurfaceDecal('heraldry_decal', plaqueMesh, heraldryDecalMat, [0.24, 0.22], {
                face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
            });
        }

        // Exterior & interior iron wall cresset sconces (placed clear of shutter sweep)
        const cressetCoords = [
            ['ext', -0.78, 2.02, L.wallD * 0.5 + 0.06, 1],
            ['int', 0.76, 1.94, -L.wallD * 0.5 - 0.06, -1]
        ];
        const cupGeo = makeLatheProfile([[0, 0], [0.032, 0.01], [0.062, 0.085], [0.052, 0.092], [0, 0.065]], 10);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 0));
        for (const [ctag, cx, cy, cz, zDir] of cressetCoords) {
            const plate = makeMesh(`sconce_plate_${ctag}`, makeRoundedBox(0.068, 0.18, 0.024, 0.006, 1, 2.6), matIron);
            plate.position.set(cx, cy, zDir * (L.wallD * 0.5 + 0.010));
            animGroup.add(plate);

            const arm = makeMesh(`sconce_arm_${ctag}`, makeRoundedBox(0.030, 0.030, 0.11, 0.006, 1, 2.6), matIron);
            arm.position.set(cx, cy - 0.02, cz);
            animGroup.add(arm);

            const cup = markNamedPart(makeMesh(`sconce_cup_${ctag}`, cupGeo, matIron));
            cup.position.set(cx, cy - 0.01, cz + zDir * 0.042);
            animGroup.add(cup);

            const flame = makeMesh(`sconce_flame_${ctag}`, flameGeo, matFlame, false);
            flame.position.set(cx, cy + 0.12, cz + zDir * 0.042);
            flame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(flame);
        }
        cupGeo.dispose();
        flameGeo.dispose();

        // Interior oak quiver bucket + 3 feathered war arrows seated onto the firing step
        const qx = -0.62;
        const qz = -L.wallD * 0.5 - L.stepD * 0.5 + 0.015;
        const qy = L.stepH - 0.01;
        const quiverGeo = makeLatheProfile([[0, 0], [0.095, 0.008], [0.115, 0.42], [0.102, 0.425], [0.085, 0.04], [0, 0.035]], 12);
        const quiver = markNamedPart(makeMesh('archer_quiver_bucket', quiverGeo, matWood));
        quiver.position.set(qx, qy, qz);
        animGroup.add(quiver);
        quiverGeo.dispose();

        const hoopGeo = new THREE.TorusGeometry(0.110, 0.010, 6, 14);
        for (const [hi, hy] of [[1, 0.12], [2, 0.34]]) {
            const hoop = makeMesh(`quiver_hoop_${hi}`, hoopGeo, matIron);
            hoop.rotation.x = Math.PI * 0.5;
            hoop.position.set(qx, qy + hy, qz);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        const shaftGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.62, 6);
        const fletchGeo = makeRoundedBox(0.046, 0.095, 0.008, 0.002, 1, 2.4);
        const arrowSpecs = [[-0.03, 0.02, 0.08, -0.06], [0.025, -0.02, -0.07, 0.05], [0.005, 0.035, 0.03, 0.09]];
        for (let i = 0; i < arrowSpecs.length; i++) {
            const [ox, oz, rx, rz] = arrowSpecs[i];
            const arrowGrp = new THREE.Group();
            arrowGrp.position.set(qx + ox, qy + 0.34, qz + oz);
            arrowGrp.rotation.set(rx, i * 0.9, rz);
            const shaft = makeMesh(`quiver_arrow_shaft_${i + 1}`, shaftGeo, matWood);
            const fletch = makeMesh(`quiver_arrow_fletch_${i + 1}`, fletchGeo, matCloth);
            fletch.position.set(0, 0.25, 0);
            arrowGrp.add(shaft, fletch);
            animGroup.add(arrowGrp);
        }
        shaftGeo.dispose();
        fletchGeo.dispose();
    }

    // 7. Mandatory 2m Modular Snap Sockets, Semantic Sockets & Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.lintelY + 0.16, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.sillY + 0.02, -L.wallD * 0.5 + 0.04], [0, Math.PI, 0], { accepts: ['pickup', 'prop_small', 'weapon_ranged'] });

    addAutoCollider(wallColliderParts, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(interiorStep, { name: 'col_interior_step', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}