// Asset: modular_stone_wall_arch | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m Grid-Locked Modular Stone Wall Arch with Sculpted Voussoirs, 3-Tier Masonry & Optional Lantern Sconces
// Rig: static_diorama | Align: locked | Navigable 3-Collider Hollow Archway

export const meta = {
    id: 'modular_stone_wall_arch',
    name: 'Modular Stone Wall Arch',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall'],
    sceneTags: ['dungeon', 'stone', 'wall', 'arch', 'modular', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'castle_granite', options: ['castle_granite', 'sandstone_keep', 'mossy_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archSpan: { type: 'number', group: 'proportion', default: 1.16, min: 0.96, max: 1.28, step: 0.08 },
        hasLanternSconces: { type: 'boolean', group: 'structure', default: true },
        topTrimStyle: { type: 'select', group: 'structure', default: 'cornice', options: ['cornice', 'battlement', 'plain'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Granite Archway', values: { colorway: 'castle_granite', accentColor: '', wallHeight: 3.0, archSpan: 1.16, hasLanternSconces: true, topTrimStyle: 'cornice', nightMode: false } },
        compact_min: { label: 'Low Bare Arch', values: { colorway: 'castle_granite', accentColor: '', wallHeight: 2.6, archSpan: 0.96, hasLanternSconces: false, topTrimStyle: 'plain', nightMode: false } },
        grand_max: { label: 'Tall Keep Battlement', values: { colorway: 'sandstone_keep', accentColor: '', wallHeight: 3.4, archSpan: 1.28, hasLanternSconces: true, topTrimStyle: 'battlement', nightMode: false } },
        night_or_state: { label: 'Lit Night Arch', values: { colorway: 'castle_granite', accentColor: '#FF9E2C', wallHeight: 3.0, archSpan: 1.16, hasLanternSconces: true, topTrimStyle: 'battlement', nightMode: true } },
        alt_silhouette: { label: 'Mossy Crypt Arch', values: { colorway: 'mossy_crypt', accentColor: '#3FB950', wallHeight: 3.2, archSpan: 1.04, hasLanternSconces: false, topTrimStyle: 'cornice', nightMode: false } }
    },
    relatedAssets: ['modular_stone_wall_solid', 'modular_stone_wall_corner', 'modular_dungeon_floor_tile', 'iron_portcullis_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['castle_granite', 'sandstone_keep', 'mossy_crypt'], 'castle_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archSpan = clamp(options.archSpan, 0.96, 1.28, 1.16);
    const hasLanternSconces = options.hasLanternSconces !== undefined ? Boolean(options.hasLanternSconces) : true;
    const topTrimStyle = pick(options.topTrimStyle, ['cornice', 'battlement', 'plain'], 'cornice');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archSpan, hasLanternSconces, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        castle_granite: { stone: '#767E8A', trim: '#545B66', ashlar: '#636B78', iron: '#353C45', brass: '#C99A48', flame: '#FF9E2C' },
        sandstone_keep: { stone: '#C4A67C', trim: '#967A56', ashlar: '#AE9068', iron: '#3B3F47', brass: '#D4A24C', flame: '#FF9E2C' },
        mossy_crypt: { stone: '#5E6D63', trim: '#414D45', ashlar: '#4F5E54', iron: '#2E343B', brass: '#A38B52', flame: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.castle_granite;
    const flameHex = resolveHex(accentColor, pal.flame);

    const topBlockH = topTrimStyle === 'battlement' ? 0.36 : (topTrimStyle === 'cornice' ? 0.22 : 0.16);
    const rArchVal = archSpan * 0.5;
    const spandrelTop = wallHeight - topBlockH;
    const archTop = Math.min(spandrelTop - 0.30, 2.24);
    const springYVal = Math.max(1.18, archTop - rArchVal);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.42,
        dadoCapH: 0.06,
        topH: topBlockH,
        spandrelTopY: spandrelTop,
        archSpan,
        rArch: rArchVal,
        archTopY: archTop,
        springY: springYVal,
        pierW: (2.0 - archSpan) * 0.5,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_arch_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.03,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matAshlar = makeMat('mat_arch_ashlar', 'secondary_trim', {
        color: pal.ashlar, roughness: 0.87, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_arch_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_arch_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matKeystoneDecal = makeCanvasDecal('mat_arch_keystone_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim, primaryColor: pal.brass, accentColor: pal.stone, transparentBg: true
        });
    }, { size: 256, roughness: 0.62, metalness: 0.18, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.castle_granite;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_ashlar) matByName.mat_arch_ashlar.color.set(p.ashlar);
        if (matByName.mat_arch_iron) matByName.mat_arch_iron.color.set(p.iron);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_arch_flame) {
            matByName.mat_arch_flame.color.set(f);
            setDayEmissive(matByName.mat_arch_flame, f, 0.35);
            setNightEmissive(matByName.mat_arch_flame, f, 1.65);
        }
    });

    const pierGeo = makeRoundedBox(L.pierW, L.springY, L.wallD, 0.010, {
        segments: 1, smoothness: L.smooth, flatAxes: ['x', 'y']
    });
    const dadoW = L.pierW - 0.008;
    const dadoGeo = makeRoundedBox(dadoW, L.dadoH, L.wallD + 0.072, 0.012, 1, L.smooth);
    const dadoCapGeo = makeRoundedBox(dadoW - 0.012, L.dadoCapH, L.wallD + 0.052, 0.010, 1, L.smooth);
    const pilasterH = L.springY - L.dadoH - L.dadoCapH - 0.08;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, Math.max(0.4, pilasterH), L.wallD + 0.056, 0.012, 1, L.smooth));
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.095, L.wallD + 0.092, 0.014, 2, L.smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, L.springY * 0.5, 0);
        animGroup.add(pier);

        const dadoX = sgn * (L.wallW * 0.5 - 0.004 - dadoW * 0.5);
        const dado = markNamedPart(makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim));
        dado.position.set(dadoX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(`wall_dado_cap_${tag}`, dadoCapGeo, matAshlar);
        dadoCap.position.set(dadoX, L.dadoH + L.dadoCapH * 0.5, 0);
        animGroup.add(dadoCap);

        const pilasterX = sgn * (L.rArch + 0.068);
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilasterX, L.dadoH + L.dadoCapH + pilasterH * 0.5, 0);
        animGroup.add(pilaster);

        const impost = markNamedPart(makeMesh(`wall_impost_${tag}`, impostGeo, matTrim));
        impost.position.set(sgn * (L.rArch + 0.082), L.springY - 0.042, 0);
        animGroup.add(impost);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    pilasterGeo.dispose();
    impostGeo.dispose();

    const spandrelPts = [[-1.0, L.springY], [-L.rArch, L.springY]];
    const archSegs = 14;
    for (let i = 1; i < archSegs; i++) {
        const ang = Math.PI - (i / archSegs) * Math.PI;
        spandrelPts.push([Math.cos(ang) * L.rArch, L.springY + Math.sin(ang) * L.rArch]);
    }
    spandrelPts.push([L.rArch, L.springY], [1.0, L.springY], [1.0, L.spandrelTopY], [-1.0, L.spandrelTopY]);
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD, 0, { axis: 'z', creaseDeg: 40 });
    const spandrel = markNamedPart(makeMesh('wall_arch_spandrel', spandrelGeo, matStone));
    animGroup.add(spandrel);
    spandrelGeo.dispose();

    const voussoirCount = 8;
    const vThick = 0.145;
    const vStepAng = Math.PI / (voussoirCount + 1);
    const vHalfArc = vStepAng * 0.44;
    for (let i = 0; i < voussoirCount; i++) {
        const idx = i < 4 ? i : i + 1;
        const midAng = (idx + 0.5) * vStepAng;
        const innerR = L.rArch - 0.012;
        const outerR = L.rArch + vThick + (i % 2 === 0 ? 0.012 : -0.004);
        const wInner = innerR * Math.sin(vHalfArc);
        const wOuter = outerR * Math.sin(vHalfArc);
        const vPts = [
            [-wInner, -vThick * 0.5],
            [wInner, -vThick * 0.5],
            [wOuter, vThick * 0.5],
            [-wOuter, vThick * 0.5]
        ];
        const vDepth = L.wallD + (i % 2 === 0 ? 0.068 : 0.054);
        const vGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vPts, vDepth, 0.008, { axis: 'z', cornerRadius: 0.008 }));
        const vMesh = makeMesh(`arch_voussoir_${i + 1}`, vGeo, i % 2 === 0 ? matTrim : matAshlar);
        const rCenter = (innerR + outerR) * 0.5;
        vMesh.position.set(Math.cos(midAng) * rCenter, L.springY + Math.sin(midAng) * rCenter, 0);
        vMesh.rotation.z = midAng - Math.PI * 0.5;
        animGroup.add(vMesh);
        vGeo.dispose();
    }

    const keyPts = [[-0.088, -0.115], [0.088, -0.115], [0.128, 0.125], [-0.128, 0.125]];
    const keyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keyPts, L.wallD + 0.104, 0.012, { axis: 'z', cornerRadius: 0.012 }));
    const keystone = markNamedPart(makeMesh('arch_keystone', keyGeo, matTrim));
    keystone.position.set(0, L.springY + L.rArch + 0.085, 0);
    animGroup.add(keystone);
    keyGeo.dispose();

    mountSurfaceDecal('arch_keystone_decal', keystone, matKeystoneDecal, [0.15, 0.15], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: false
    });

    if (topTrimStyle === 'cornice') {
        const friezeH = 0.14;
        const copingH = L.topH - friezeH;
        const frieze = markNamedPart(makeMesh('wall_cornice_frieze', makeRoundedBox(L.wallW, friezeH, L.wallD + 0.056, 0.010, {
            segments: 1, smoothness: L.smooth, flatAxes: ['x', 'y']
        }), matTrim));
        frieze.position.set(0, L.spandrelTopY + friezeH * 0.5, 0);
        animGroup.add(frieze);

        const coping = markNamedPart(makeMesh('wall_cornice_coping', makeRoundedBox(L.wallW, copingH, L.wallD + 0.096, 0.012, {
            segments: 1, smoothness: L.smooth, flatAxes: ['x']
        }), matAshlar));
        coping.position.set(0, L.spandrelTopY + friezeH + copingH * 0.5, 0);
        animGroup.add(coping);

        const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.10, 0.075, 0.010, 1, L.smooth));
        const corbelXs = [-0.82, -0.41, 0.0, 0.41, 0.82];
        for (let i = 0; i < corbelXs.length; i++) {
            for (const zSgn of [-1, 1]) {
                const cTag = zSgn > 0 ? 'f' : 'b';
                const corbel = makeMesh(`cornice_corbel_${cTag}_${i + 1}`, corbelGeo, matTrim);
                corbel.position.set(corbelXs[i], L.spandrelTopY - 0.035, zSgn * (L.wallD * 0.5 + 0.028));
                animGroup.add(corbel);
            }
        }
        corbelGeo.dispose();
    } else if (topTrimStyle === 'battlement') {
        const ledgeH = 0.12;
        const merlonH = L.topH - ledgeH;
        const ledge = markNamedPart(makeMesh('wall_battlement_ledge', makeRoundedBox(L.wallW, ledgeH, L.wallD + 0.064, 0.010, {
            segments: 1, smoothness: L.smooth, flatAxes: ['x', 'y']
        }), matTrim));
        ledge.position.set(0, L.spandrelTopY + ledgeH * 0.5, 0);
        animGroup.add(ledge);

        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, merlonH, L.wallD + 0.024, 0.014, 1, L.smooth));
        const merlonCapGeo = makeRoundedBox(0.44, 0.048, L.wallD + 0.048, 0.010, 1, L.smooth);
        for (const [mi, mx] of [[-0.68], [0.0], [0.68]].entries()) {
            const m = markNamedPart(makeMesh(`battlement_merlon_${mi + 1}`, merlonGeo, matStone));
            m.position.set(mx[0], L.spandrelTopY + ledgeH + merlonH * 0.5, 0);
            const mc = makeMesh(`battlement_cap_${mi + 1}`, merlonCapGeo, matTrim);
            mc.position.set(mx[0], L.spandrelTopY + ledgeH + merlonH - 0.024, 0);
            animGroup.add(m, mc);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else {
        const plainCap = markNamedPart(makeMesh('wall_top_cap', makeRoundedBox(L.wallW, L.topH, L.wallD + 0.028, 0.010, {
            segments: 1, smoothness: L.smooth, flatAxes: ['x']
        }), matTrim));
        plainCap.position.set(0, L.spandrelTopY + L.topH * 0.5, 0);
        animGroup.add(plainCap);
    }

    const ashlarSpecs = [
        [-0.84, 0.72, 1, 0.20, 0.12],
        [0.83, 0.96, 1, 0.21, 0.13],
        [-0.82, 1.32, 1, 0.19, 0.11],
        [0.84, 2.34, 1, 0.22, 0.12],
        [-0.81, 2.28, -1, 0.22, 0.12],
        [0.82, 0.84, -1, 0.20, 0.13],
        [-0.83, 1.18, -1, 0.19, 0.11],
        [0.81, 1.54, -1, 0.18, 0.12]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, azSgn, aw, ah] = ashlarSpecs[i];
        if (ay + ah * 0.5 >= L.spandrelTopY - 0.06) continue;
        const clampedX = Math.sign(ax) * Math.min(Math.abs(ax), 0.992 - aw * 0.5);
        const aGeo = makeRoundedBox(aw, ah, 0.024, 0.006, 1, L.smooth);
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, aGeo, i % 2 === 0 ? matAshlar : matTrim);
        aMesh.position.set(clampedX, ay, azSgn * (L.wallD * 0.5 + 0.008));
        aMesh.rotation.z = (rand() - 0.5) * 0.045;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.22, 0.022, 0.006, 1, 2.6));
    const pinGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.036, 8);
    pinGeo.rotateX(Math.PI * 0.5);
    const backAnchorX = Math.min(0.84, L.rArch + L.pierW * 0.56);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plate = makeMesh(`back_tie_plate_${tag}`, plateGeo, matIron);
        plate.position.set(sgn * backAnchorX, L.springY + 0.34, -(L.wallD * 0.5 + 0.008));
        const pin = makeMesh(`back_tie_pin_${tag}`, pinGeo, matBrass);
        pin.position.set(sgn * backAnchorX, L.springY + 0.34, -(L.wallD * 0.5 + 0.016));
        animGroup.add(plate, pin);
    }
    plateGeo.dispose();
    pinGeo.dispose();

    if (hasLanternSconces) {
        const sconceX = Math.min(0.84, L.rArch + Math.max(0.18, L.pierW * 0.56));
        const sconceY = Math.min(L.springY - 0.06, 1.56);
        const zWallF = L.wallD * 0.5;

        const bpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.20, 0.026, 0.008, 1, 2.6));
        const hoodGeo = makeFaceted(new THREE.ConeGeometry(0.088, 0.09, 6));
        const baseGeo = makeFaceted(new THREE.CylinderGeometry(0.064, 0.044, 0.042, 6));
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.046, 0));
        const ringGeo = new THREE.TorusGeometry(0.052, 0.011, 6, 12);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * sconceX;

            const bp = markNamedPart(makeMesh(`sconce_plate_${tag}`, bpGeo, matIron));
            bp.position.set(sx, sconceY, zWallF + 0.010);
            animGroup.add(bp);

            makeStrutBetween(`sconce_arm_${tag}`, [sx, sconceY + 0.05, zWallF + 0.008], [sx, sconceY + 0.06, zWallF + 0.19], [0.014, 0.012], matIron, { embed: 0.012, parent: animGroup });
            makeStrutBetween(`sconce_brace_${tag}`, [sx, sconceY - 0.07, zWallF + 0.008], [sx, sconceY + 0.055, zWallF + 0.14], [0.011, 0.010], matIron, { embed: 0.012, parent: animGroup });

            const lx = sx;
            const lz = zWallF + 0.185;
            const hood = markNamedPart(makeMesh(`lantern_hood_${tag}`, hoodGeo, matIron));
            hood.position.set(lx, sconceY + 0.015, lz);
            const lBase = makeMesh(`lantern_base_${tag}`, baseGeo, matBrass);
            lBase.position.set(lx, sconceY - 0.145, lz);
            const flame = markNamedPart(makeMesh(`lantern_core_${tag}`, coreGeo, matFlame, false));
            flame.position.set(lx, sconceY - 0.078, lz);
            flame.scale.set(0.95, 1.35, 0.95);
            animGroup.add(hood, lBase, flame);

            const backRing = makeMesh(`back_wall_ring_${tag}`, ringGeo, matIron);
            backRing.position.set(sx, sconceY - 0.08, -(zWallF + 0.024));
            backRing.rotation.x = 0.25;
            animGroup.add(backRing);
        }
        bpGeo.dispose();
        hoodGeo.dispose();
        baseGeo.dispose();
        coreGeo.dispose();
        ringGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [L.wallW * 0.5 - L.pierW * 0.5, L.archTopY * 0.5, 0],
        halfExtents: [L.pierW * 0.5, L.archTopY * 0.5, L.wallD * 0.5]
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [-(L.wallW * 0.5 - L.pierW * 0.5), L.archTopY * 0.5, 0],
        halfExtents: [L.pierW * 0.5, L.archTopY * 0.5, L.wallD * 0.5]
    });
    const lintelH = L.wallH - L.archTopY;
    addCollider({
        name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.archTopY + lintelH * 0.5, 0],
        halfExtents: [L.wallW * 0.5, lintelH * 0.5, L.wallD * 0.5]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}