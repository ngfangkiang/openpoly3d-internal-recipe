// Asset: dungeon_archway | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m-locked hollow stone dungeon archway with radial voussoirs, twin hinged iron gates, and optional torch sconces.
export const meta = {
    id: 'dungeon_archway',
    name: 'Dungeon Archway',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'walkthrough_arch', 'tiling_wall'],
    sceneTags: ['dungeon', 'archway', 'modular', 'gate', 'stone', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'mossy_catacomb', 'obsidian_keep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'battlement', options: ['battlement', 'cornice', 'iron_crest'] },
        hasTorchSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Battlement Arch',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, topTrimStyle: 'battlement', hasTorchSconces: true, openAmount: 0.2, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Cornice Arch',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, topTrimStyle: 'cornice', hasTorchSconces: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Obsidian Spiked Gate',
            values: { colorway: 'obsidian_keep', accentColor: '#FF5E3A', wallHeight: 3.4, topTrimStyle: 'iron_crest', hasTorchSconces: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Torchlit Crypt Night',
            values: { colorway: 'crypt_slate', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'iron_crest', hasTorchSconces: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Catacomb Arch',
            values: { colorway: 'mossy_catacomb', accentColor: '#3FB950', wallHeight: 3.2, topTrimStyle: 'battlement', hasTorchSconces: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_stone_wall', 'dungeon_corner_pillar', 'dungeon_portcullis_gate', 'dungeon_wall_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'mossy_catacomb', 'obsidian_keep'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['battlement', 'cornice', 'iron_crest'], 'battlement');
    const hasTorchSconces = options.hasTorchSconces !== undefined ? Boolean(options.hasTorchSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasTorchSconces, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#6D7684', trim: '#4D5563', accentStone: '#5B6370', iron: '#323842', brass: '#C89B4B', wood: '#6A4628', flame: '#FF9E2C' },
        mossy_catacomb: { stone: '#627067', trim: '#46524A', accentStone: '#536258', iron: '#2F363C', brass: '#B69352', wood: '#57402A', flame: '#3FB950' },
        obsidian_keep: { stone: '#454954', trim: '#2E323B', accentStone: '#3B3F4A', iron: '#242830', brass: '#D4A24C', wood: '#4E321E', flame: '#FF5E3A' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const wallW = 2.0;
    const archW = 1.16;
    const rArch = archW * 0.5;
    const archSpringY = 1.48;
    const corniceH = 0.22;
    const corniceBotY = wallHeight - corniceH;
    const sidePierW = (wallW - archW) * 0.5;

    const L = strictLayout({
        wallW,
        wallH: wallHeight,
        wallD: 0.38,
        dadoH: 0.44,
        corniceH,
        corniceBotY,
        archW,
        rArch,
        archSpringY,
        archCrownY: archSpringY + rArch,
        sidePierW,
        thresholdH: 0.044,
        leafW: rArch - 0.036,
        gateThick: 0.036
    });

    const smoothVal = roleProfile.smoothness || 2.5;
    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_arch_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_arch_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_arch_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matFlame = makeMat('mat_arch_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_keystone_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim, primaryColor: pal.brass, accentColor: flameHex, transparentBg: true
        });
    }, { size: 256, roughness: 0.45, metalness: 0.25, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_iron) matByName.mat_arch_iron.color.set(p.iron);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_arch_wood) matByName.mat_arch_wood.color.set(p.wood);
        if (matByName.mat_arch_flame) {
            matByName.mat_arch_flame.color.set(f);
            setDayEmissive(matByName.mat_arch_flame, f, 0.35);
            setNightEmissive(matByName.mat_arch_flame, f, 1.65);
        }
    });

    const pierGeo = makeRoundedBox(L.sidePierW, L.corniceBotY, L.wallD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const dadoW = L.sidePierW - 0.008;
    const dadoGeo = makeRoundedBox(dadoW, L.dadoH, L.wallD + 0.048, 0.014, 1, smoothVal);
    const jambH = L.archSpringY - L.dadoH;
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, jambH, L.wallD + 0.036, 0.012, 1, smoothVal));
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.095, L.wallD + 0.068, 0.014, 1, smoothVal));

    const pierMeshes = { l: [], r: [] };
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, L.corniceBotY * 0.5, 0);
        animGroup.add(pier);
        pierMeshes[tag].push(pier);

        const dadoX = sgn * (L.wallW * 0.5 - 0.004 - dadoW * 0.5);
        const dado = markNamedPart(makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim));
        dado.position.set(dadoX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const jamb = makeMesh(`arch_jamb_${tag}`, jambGeo, matTrim);
        jamb.position.set(sgn * (L.rArch + 0.065), L.dadoH + jambH * 0.5, 0);
        animGroup.add(jamb);

        const impost = markNamedPart(makeMesh(`arch_impost_${tag}`, impostGeo, matTrim));
        impost.position.set(sgn * (L.rArch + 0.075), L.archSpringY, 0);
        animGroup.add(impost);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    jambGeo.dispose();
    impostGeo.dispose();

    const thresholdGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.archW - 0.004, L.thresholdH, L.wallD + 0.08, 0.012, 1, smoothVal));
    const thresholdMesh = markNamedPart(makeMesh('arch_threshold_sill', thresholdGeo, matTrim));
    thresholdMesh.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(thresholdMesh);
    thresholdGeo.dispose();

    const spandrelPts = [];
    const arcSegs = 16;
    spandrelPts.push([-L.rArch, L.corniceBotY]);
    spandrelPts.push([L.rArch, L.corniceBotY]);
    for (let i = 0; i <= arcSegs; i++) {
        const ang = (i / arcSegs) * Math.PI;
        spandrelPts.push([Math.cos(ang) * L.rArch, L.archSpringY + Math.sin(ang) * L.rArch]);
    }
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.008, 0.006, { axis: 'z', bevelSegments: 2 });
    const spandrelMesh = markNamedPart(makeMesh('wall_arch_spandrel', spandrelGeo, matStone));
    animGroup.add(spandrelMesh);
    spandrelGeo.dispose();

    const voussoirCount = 9;
    const rVInner = L.rArch - 0.012;
    const rVOuter = L.rArch + 0.145;
    let keystoneMesh = null;
    for (let i = 0; i < voussoirCount; i++) {
        const isKey = i === Math.floor(voussoirCount * 0.5);
        const a0 = (i / voussoirCount) * Math.PI + 0.018;
        const a1 = ((i + 1) / voussoirCount) * Math.PI - 0.018;
        const rOut = isKey ? rVOuter + 0.065 : rVOuter;
        const vDepth = isKey ? L.wallD + 0.095 : L.wallD + 0.056;
        const pts = [
            [Math.cos(a0) * rVInner, L.archSpringY + Math.sin(a0) * rVInner],
            [Math.cos(a0) * rOut, L.archSpringY + Math.sin(a0) * rOut],
            [Math.cos(a1) * rOut, L.archSpringY + Math.sin(a1) * rOut],
            [Math.cos(a1) * rVInner, L.archSpringY + Math.sin(a1) * rVInner]
        ];
        const vGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, vDepth, 0.010, { axis: 'z', cornerRadius: 0.008, bevelSegments: 2 }));
        const vName = isKey ? 'wall_arch_keystone' : `arch_voussoir_${i + 1}`;
        const vMesh = makeMesh(vName, vGeo, matTrim);
        if (isKey) {
            markNamedPart(vMesh);
            keystoneMesh = vMesh;
        }
        animGroup.add(vMesh);
        vGeo.dispose();
    }

    if (keystoneMesh) {
        mountSurfaceDecal('keystone_crest_decal', keystoneMesh, matCrestDecal, [0.16, 0.16], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.072, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const corniceMesh = markNamedPart(makeMesh('wall_cornice', corniceGeo, matTrim));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);
    corniceGeo.dispose();

    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.04, 0.06], [0.04, 0.06], [0.025, -0.06], [-0.025, -0.06]], 0.075, 0.008, { axis: 'z', cornerRadius: 0.008 }));
    const corbelXs = [-0.82, -0.42, 0.0, 0.42, 0.82];
    for (let i = 0; i < corbelXs.length; i++) {
        const cf = makeMesh(`cornice_corbel_f_${i + 1}`, corbelGeo, matTrim);
        cf.position.set(corbelXs[i], L.corniceBotY - 0.045, L.wallD * 0.5 + 0.022);
        animGroup.add(cf);
        if (i % 2 === 0) {
            const cb = makeMesh(`cornice_corbel_b_${i + 1}`, corbelGeo, matTrim);
            cb.position.set(corbelXs[i], L.corniceBotY - 0.045, -(L.wallD * 0.5 + 0.022));
            animGroup.add(cb);
        }
    }
    corbelGeo.dispose();

    const headerColliderNodes = [spandrelMesh, corniceMesh];
    if (topTrimStyle === 'battlement') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.24, L.wallD + 0.02, 0.014, 1, smoothVal));
        const capGeo = makeRoundedBox(0.50, 0.055, L.wallD + 0.055, 0.010, 1, smoothVal);
        const merlonXs = [-0.68, 0.0, 0.68];
        for (let i = 0; i < merlonXs.length; i++) {
            const m = markNamedPart(makeMesh(`top_merlon_${i + 1}`, merlonGeo, matStone));
            m.position.set(merlonXs[i], L.wallH + 0.11, 0);
            const cap = makeMesh(`top_merlon_cap_${i + 1}`, capGeo, matTrim);
            cap.position.set(merlonXs[i], L.wallH + 0.245, 0);
            animGroup.add(m, cap);
            headerColliderNodes.push(m);
        }
        merlonGeo.dispose();
        capGeo.dispose();
    } else if (topTrimStyle === 'iron_crest') {
        const railGeo = makeRoundedBox(1.82, 0.045, 0.045, 0.008, 1, 2.6);
        const rail = markNamedPart(makeMesh('top_iron_crest_rail', railGeo, matIron));
        rail.position.set(0, L.wallH + 0.08, 0);
        animGroup.add(rail);
        railGeo.dispose();

        const spearGeo = bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [0.018, 0.02], [0.018, 0.14], [0.036, 0.18], [0.014, 0.26], [0, 0.30]], 6));
        const postGeo = makeRoundedBox(0.05, 0.12, 0.05, 0.008, 1, 2.5);
        for (let i = 0; i < 7; i++) {
            const sx = -0.84 + i * 0.28;
            const spear = makeMesh(`top_iron_spear_${i + 1}`, spearGeo, matIron);
            spear.position.set(sx, L.wallH - 0.01, 0);
            animGroup.add(spear);
            if (i === 0 || i === 3 || i === 6) {
                const post = makeMesh(`top_iron_post_${i + 1}`, postGeo, matTrim);
                post.position.set(sx, L.wallH + 0.045, 0);
                animGroup.add(post);
            }
        }
        spearGeo.dispose();
        postGeo.dispose();
    } else {
        const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.075, L.wallD + 0.03, 0.012, 1, smoothVal));
        const crown = markNamedPart(makeMesh('top_crown_molding', crownGeo, matTrim));
        crown.position.set(0, L.wallH + 0.032, 0);
        animGroup.add(crown);
        crownGeo.dispose();
    }

    const ashlarSpecs = [
        [-0.80, 0.88, 1, 0.22, 0.13],
        [0.80, 1.18, 1, 0.24, 0.14],
        [-0.78, 1.98, 1, 0.22, 0.13],
        [0.79, 2.12, 1, 0.20, 0.12],
        [-0.79, 1.10, -1, 0.24, 0.14],
        [0.78, 1.72, -1, 0.22, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, zSgn, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.022, 0.007, 1, 2.4);
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, aGeo, matTrim);
        aMesh.position.set(ax, ay, zSgn * (L.wallD * 0.5 + 0.004));
        aMesh.rotation.z = (rand() - 0.5) * 0.045;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    const hingeBarrelGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.095, 8);
    const ringGeo = new THREE.TorusGeometry(0.052, 0.011, 6, 12);
    const bossGeo = new THREE.CylinderGeometry(0.032, 0.038, 0.022, 8);
    bossGeo.rotateX(Math.PI * 0.5);

    const buildGateLeaf = (side) => {
        const isLeft = side === 'l';
        const sgn = isLeft ? 1 : -1;
        const dirX = isLeft ? -1 : 1;
        const pivotX = sgn * (L.rArch - 0.026);
        const limitsY = isLeft ? [0, 105] : [-105, 0];
        const openAngleY = isLeft ? openAmount * 1.55 : -openAmount * 1.55;

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [pivotX, 0, 0], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, { rot: [0, openAngleY, 0] });

        for (const [hi, hy] of [[1, 0.36], [2, 1.24]]) {
            const barrel = makeMesh(`gate_hinge_${side}_${hi}`, hingeBarrelGeo, matIron);
            barrel.position.set(0, hy, 0);
            doorOff.add(barrel);
        }

        const stileH = L.archSpringY - L.thresholdH - 0.015;
        const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, stileH, L.gateThick + 0.01, 0.008, 1, 2.6));
        const outerStile = markNamedPart(makeMesh(`gate_outer_stile_${side}`, stileGeo, matIron));
        outerStile.position.set(dirX * 0.024, L.thresholdH + stileH * 0.5, 0);
        doorOff.add(outerStile);
        stileGeo.dispose();

        const innerStileH = L.archCrownY - L.thresholdH - 0.04;
        const innerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, innerStileH, L.gateThick + 0.01, 0.008, 1, 2.6));
        const innerStile = makeMesh(`gate_inner_stile_${side}`, innerGeo, matIron);
        innerStile.position.set(dirX * (L.leafW - 0.022), L.thresholdH + innerStileH * 0.5, 0);
        doorOff.add(innerStile);
        innerGeo.dispose();

        const kickGeo = makeRoundedBox(L.leafW - 0.02, 0.22, L.gateThick, 0.008, 1, 2.6);
        const kickPlate = makeMesh(`gate_kickplate_${side}`, kickGeo, matIron);
        kickPlate.position.set(dirX * (L.leafW * 0.5), L.thresholdH + 0.125, 0);
        doorOff.add(kickPlate);
        kickGeo.dispose();

        const midRailGeo = makeRoundedBox(L.leafW - 0.02, 0.056, L.gateThick + 0.008, 0.008, 1, 2.6);
        const midRail = makeMesh(`gate_mid_rail_${side}`, midRailGeo, matIron);
        midRail.position.set(dirX * (L.leafW * 0.5), 0.96, 0);
        doorOff.add(midRail);
        midRailGeo.dispose();

        const barCount = 4;
        for (let b = 0; b < barCount; b++) {
            const frac = (b + 1) / (barCount + 1);
            const localX = dirX * (L.leafW * frac);
            const worldXFromCenter = Math.abs(pivotX + localX);
            const rLim = L.rArch - 0.045;
            const archTopY = worldXFromCenter < rLim
                ? L.archSpringY + Math.sqrt(Math.max(0.001, rLim * rLim - worldXFromCenter * worldXFromCenter))
                : L.archSpringY;
            const barH = archTopY - (L.thresholdH + 0.20);
            const barGeo = new THREE.CylinderGeometry(0.013, 0.013, barH, 6);
            const bar = makeMesh(`gate_bar_${side}_${b + 1}`, barGeo, matIron);
            bar.position.set(localX, L.thresholdH + 0.20 + barH * 0.5, 0);
            doorOff.add(bar);
            barGeo.dispose();
        }

        const archPts = [];
        const segs = 10;
        const rGateOut = L.rArch - 0.026;
        const rGateIn = L.rArch - 0.072;
        for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const ang = isLeft ? t * (Math.PI * 0.5 - 0.03) : Math.PI - t * (Math.PI * 0.5 - 0.03);
            archPts.push([Math.cos(ang) * rGateOut - pivotX, L.archSpringY + Math.sin(ang) * rGateOut]);
        }
        for (let i = segs; i >= 0; i--) {
            const t = i / segs;
            const ang = isLeft ? t * (Math.PI * 0.5 - 0.03) : Math.PI - t * (Math.PI * 0.5 - 0.03);
            archPts.push([Math.cos(ang) * rGateIn - pivotX, L.archSpringY + Math.sin(ang) * rGateIn]);
        }
        const archRailGeo = makeBeveledExtrude(archPts, L.gateThick + 0.008, 0.005, { axis: 'z', bevelSegments: 1 });
        const archRail = makeMesh(`gate_arch_rail_${side}`, archRailGeo, matIron);
        doorOff.add(archRail);
        archRailGeo.dispose();

        const handleX = dirX * (L.leafW - 0.09);
        for (const zSgn of [-1, 1]) {
            const boss = makeMesh(`gate_boss_${side}_${zSgn > 0 ? 'f' : 'b'}`, bossGeo, matBrass);
            boss.position.set(handleX, 0.96, zSgn * (L.gateThick * 0.5 + 0.010));
            const ring = makeMesh(`gate_ring_${side}_${zSgn > 0 ? 'f' : 'b'}`, ringGeo, matBrass);
            ring.position.set(handleX, 0.90, zSgn * (L.gateThick * 0.5 + 0.022));
            doorOff.add(boss, ring);
        }
    };

    buildGateLeaf('l');
    buildGateLeaf('r');
    hingeBarrelGeo.dispose();
    bossGeo.dispose();

    if (hasTorchSconces) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.22, 0.032, 0.010, 1, 2.6));
        const armGeo = makeRoundedBox(0.032, 0.032, 0.14, 0.008, 1, 2.5);
        const torchHandleGeo = makeLatheProfile([[0, 0], [0.016, 0.02], [0.024, 0.22], [0.044, 0.28], [0.036, 0.30], [0, 0.30]], 8);
        const cupGeo = makeLatheProfile([[0, 0], [0.038, 0.01], [0.056, 0.07], [0.046, 0.075], [0, 0.03]], 8);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.062, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.80;
            const sy = 1.62;
            const sz = L.wallD * 0.5 + 0.012;

            const plate = markNamedPart(makeMesh(`sconce_plate_${tag}`, plateGeo, matIron));
            plate.position.set(sx, sy, sz);
            const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matIron);
            arm.position.set(sx, sy - 0.02, sz + 0.065);
            const handle = makeMesh(`sconce_torch_${tag}`, torchHandleGeo, matWood);
            handle.position.set(sx, sy - 0.10, sz + 0.115);
            handle.rotation.x = 0.20;
            const cup = makeMesh(`sconce_cup_${tag}`, cupGeo, matBrass);
            cup.position.set(sx, sy + 0.16, sz + 0.168);
            const flame = markNamedPart(makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false));
            flame.position.set(sx, sy + 0.26, sz + 0.172);
            flame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(plate, arm, handle, cup, flame);
        }
        plateGeo.dispose();
        armGeo.dispose();
        torchHandleGeo.dispose();
        cupGeo.dispose();
        flameGeo.dispose();
    }

    const backMountGeo = makeRoundedBox(0.075, 0.075, 0.03, 0.010, 1, 2.6);
    const backMount = makeMesh('back_chain_mount', backMountGeo, matIron);
    backMount.position.set(-0.78, 1.48, -(L.wallD * 0.5 + 0.012));
    const backRing = makeMesh('back_chain_ring', ringGeo, matIron);
    backRing.position.set(-0.78, 1.42, -(L.wallD * 0.5 + 0.030));
    animGroup.add(backMount, backRing);
    backMountGeo.dispose();
    ringGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + 0.05], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierMeshes.l, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes.r, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(headerColliderNodes, { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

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