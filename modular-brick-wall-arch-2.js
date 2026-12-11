// Asset: modular_brick_wall_arch | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular brick archway with sculpted voussoirs, 3-tier masonry trim, and passable arch colliders.

export const meta = {
    id: 'modular_brick_wall_arch',
    name: 'Modular Brick Wall Arch',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_archway', 'tiling_wall'],
    sceneTags: ['brick', 'wall', 'arch', 'modular', 'building', 'masonry', 'courtyard'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_red', options: ['terracotta_red', 'aged_ochre', 'charcoal_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archSpan: { type: 'number', group: 'proportion', default: 1.16, min: 0.96, max: 1.28, step: 0.08 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'dentil_cornice', options: ['dentil_cornice', 'stepped_parapet', 'flat_cap'] },
        hasLanternSconce: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Terracotta Dentil Arch',
            values: { colorway: 'terracotta_red', accentColor: '', wallHeight: 3.0, archSpan: 1.16, topTrimStyle: 'dentil_cornice', hasLanternSconce: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Brick Arch',
            values: { colorway: 'terracotta_red', accentColor: '', wallHeight: 2.6, archSpan: 0.96, topTrimStyle: 'flat_cap', hasLanternSconce: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Ochre Parapet Arch',
            values: { colorway: 'aged_ochre', accentColor: '', wallHeight: 3.4, archSpan: 1.28, topTrimStyle: 'stepped_parapet', hasLanternSconce: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Courtyard Night',
            values: { colorway: 'terracotta_red', accentColor: '#FF9E2C', wallHeight: 3.2, archSpan: 1.12, topTrimStyle: 'dentil_cornice', hasLanternSconce: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Charcoal Parapet Arch',
            values: { colorway: 'charcoal_slate', accentColor: '#00E5FF', wallHeight: 3.2, archSpan: 1.20, topTrimStyle: 'stepped_parapet', hasLanternSconce: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_brick_wall_straight', 'modular_brick_wall_window', 'modular_brick_wall_corner', 'modular_brick_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_red', 'aged_ochre', 'charcoal_slate'], 'terracotta_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archSpan = clamp(options.archSpan, 0.96, 1.28, 1.16);
    const topTrimStyle = pick(options.topTrimStyle, ['dentil_cornice', 'stepped_parapet', 'flat_cap'], 'dentil_cornice');
    const hasLanternSconce = options.hasLanternSconce !== undefined ? Boolean(options.hasLanternSconce) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archSpan, topTrimStyle, hasLanternSconce, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        terracotta_red: { brick: '#A94D3A', brickDark: '#873A2B', trim: '#C8BEB0', iron: '#343A42', glow: '#FF9E2C', crest: '#D4A24C' },
        aged_ochre: { brick: '#B98A4E', brickDark: '#946B38', trim: '#D6CBB8', iron: '#3A3D42', glow: '#FFAD42', crest: '#C98A3A' },
        charcoal_slate: { brick: '#565D68', brickDark: '#414750', trim: '#9DA5B0', iron: '#2A2F36', glow: '#00E5FF', crest: '#8FD3F4' }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = 2.0;
    const wallD = 0.34;
    const corniceH = 0.20;
    const bodyH = wallHeight - corniceH;
    const rArch = archSpan * 0.5;
    const sidePierW = (wallW - archSpan) * 0.5;
    const springY = clamp(bodyH - rArch - 0.34, 1.48, 2.08);
    const spandrelH = bodyH - springY;

    const L = strictLayout({
        wallW,
        wallH: wallHeight,
        wallD,
        corniceH,
        bodyH,
        dadoH: 0.44,
        dadoCapH: 0.064,
        archSpan,
        rArch,
        sidePierW,
        springY,
        spandrelH,
        jambW: 0.12,
        impostH: 0.088,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.5)
    });

    const aoRange = [0, L.wallH];
    const matBrick = makeMat('mat_brick_main', 'primary_surface', {
        color: pal.brick, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: aoRange
    });
    const matBrickDark = makeMat('mat_brick_accent', 'primary_surface', {
        color: pal.brickDark, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: aoRange
    });
    const matStoneTrim = makeMat('mat_stone_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: aoRange
    });
    const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_arch_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim,
            primaryColor: pal.brickDark,
            accentColor: pal.crest,
            transparentBg: true
        });
    }, { size: 256, roughness: 0.78, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_brick_main) matByName.mat_brick_main.color.set(p.brick);
        if (matByName.mat_brick_accent) matByName.mat_brick_accent.color.set(p.brickDark);
        if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.trim);
        if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // Primary side piers (flush at x = +/-1.000m, flat mating faces)
    const pierGeo = makeRoundedBox(L.sidePierW, L.bodyH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'y'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.012, L.dadoH, L.wallD + 0.048, 0.012, 1, L.smooth);
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.016, L.dadoCapH, L.wallD + 0.072, 0.012, 1, L.smooth));
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambW, L.springY - L.impostH * 0.5, L.wallD + 0.036, 0.012, 1, L.smooth));
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambW + 0.06, L.impostH, L.wallD + 0.088, 0.014, 1, L.smooth));

    let pierL = null;
    let pierR = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierCenterX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matBrick));
        pier.position.set(pierCenterX, L.bodyH * 0.5, 0);
        animGroup.add(pier);
        if (sgn > 0) pierL = pier;
        else pierR = pier;

        const dado = markNamedPart(makeMesh(`wall_dado_${tag}`, dadoGeo, matStoneTrim));
        dado.position.set(pierCenterX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(`wall_dado_cap_${tag}`, dadoCapGeo, matStoneTrim);
        dadoCap.position.set(pierCenterX, L.dadoH + L.dadoCapH * 0.5, 0);
        animGroup.add(dadoCap);

        const jambX = sgn * (L.rArch + L.jambW * 0.5 - 0.008);
        const jamb = markNamedPart(makeMesh(`arch_jamb_${tag}`, jambGeo, matBrickDark));
        jamb.position.set(jambX, (L.springY - L.impostH * 0.5) * 0.5, 0);
        animGroup.add(jamb);

        const impost = markNamedPart(makeMesh(`arch_impost_${tag}`, impostGeo, matStoneTrim));
        impost.position.set(sgn * (L.rArch + L.jambW * 0.5), L.springY, 0);
        animGroup.add(impost);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    jambGeo.dispose();
    impostGeo.dispose();

    // Central arch spandrel wall above the semicircular opening
    const spandrelInset = 0.004;
    const spandrelPts = [[-L.rArch + spandrelInset, L.spandrelH - spandrelInset]];
    const arcSteps = 16;
    for (let i = 0; i <= arcSteps; i++) {
        const ang = Math.PI * (1 - i / arcSteps);
        spandrelPts.push([
            Math.cos(ang) * (L.rArch - spandrelInset),
            Math.max(spandrelInset, Math.sin(ang) * (L.rArch - spandrelInset))
        ]);
    }
    spandrelPts.push([L.rArch - spandrelInset, L.spandrelH - spandrelInset]);

    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.008, spandrelInset, {
        axis: 'z', bevelSegments: 1, smoothBevel: false
    });
    const spandrelMesh = markNamedPart(makeMesh('wall_arch_spandrel', spandrelGeo, matBrick));
    spandrelMesh.position.set(0, L.springY, 0);
    animGroup.add(spandrelMesh);
    spandrelGeo.dispose();

    // Sculpted brick voussoir arch ring (11 wedges wrapping front, back, and soffit) + carved stone keystone
    const voussoirCount = 11;
    const rInner = L.rArch - 0.012;
    const rOuter = L.rArch + 0.132;
    const stepAng = Math.PI / voussoirCount;
    for (let i = 0; i < voussoirCount; i++) {
        const isKeystone = i === Math.floor(voussoirCount * 0.5);
        const a0 = stepAng * i + 0.012;
        const a1 = stepAng * (i + 1) - 0.012;
        const rIn = isKeystone ? rInner - 0.010 : rInner;
        const rOut = isKeystone ? rOuter + 0.042 : rOuter + (i % 2 === 0 ? 0.012 : 0.0);
        const vPts = [
            [Math.cos(a0) * rIn, Math.sin(a0) * rIn],
            [Math.cos(a0) * rOut, Math.sin(a0) * rOut],
            [Math.cos(a1) * rOut, Math.sin(a1) * rOut],
            [Math.cos(a1) * rIn, Math.sin(a1) * rIn]
        ];
        const vDepth = isKeystone ? L.wallD + 0.092 : L.wallD + 0.052;
        const vGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vPts, vDepth, 0.010, {
            axis: 'z', cornerRadius: 0.008, bevelSegments: 1
        }));
        const vMat = isKeystone ? matStoneTrim : (i % 2 === 0 ? matBrickDark : matBrick);
        const vMesh = makeMesh(isKeystone ? 'arch_keystone' : `arch_voussoir_${i + 1}`, vGeo, vMat);
        if (isKeystone) markNamedPart(vMesh);
        vMesh.position.set(0, L.springY, 0);
        animGroup.add(vMesh);
        vGeo.dispose();
    }

    // Recessed heraldic stone plaque on upper spandrel (+Z hero face)
    const plaqueY = Math.min(L.bodyH - 0.12, L.springY + rOuter + 0.12);
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.18, 0.036, 0.010, 1, L.smooth));
    const plaqueMesh = markNamedPart(makeMesh('spandrel_plaque', plaqueGeo, matStoneTrim));
    plaqueMesh.position.set(0, plaqueY, L.wallD * 0.5 + 0.012);
    animGroup.add(plaqueMesh);
    mountSurfaceDecal('spandrel_crest_decal', plaqueMesh, matCrestDecal, [0.22, 0.14], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    plaqueGeo.dispose();

    // Anti-tiling sculpted brick relief clusters on both front (+Z) and back (-Z) faces
    const reliefBrickGeo = makeRoundedBox(0.19, 0.082, 0.026, 0.008, 1, 2.4);
    const reliefSpecs = [
        [-0.80, 0.72, 1], [-0.74, 1.18, 1], [-0.82, 2.12, 1],
        [0.78, 0.86, 1], [0.82, 1.44, 1], [0.76, 2.24, 1],
        [-0.78, 0.94, -1], [-0.80, 1.88, -1], [0.80, 0.76, -1], [0.76, 2.02, -1]
    ];
    for (let i = 0; i < reliefSpecs.length; i++) {
        const [bx, by, bzSgn] = reliefSpecs[i];
        if (by > L.bodyH - 0.14) continue;
        const bMat = i % 2 === 0 ? matBrickDark : matBrick;
        const bMesh = makeMesh(`brick_relief_${i + 1}`, reliefBrickGeo, bMat);
        bMesh.position.set(bx, by, bzSgn * (L.wallD * 0.5 + 0.008));
        bMesh.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(bMesh);
    }
    reliefBrickGeo.dispose();

    // Wrought-iron structural masonry star tie-plates on front & back upper spandrel
    const tiePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.075], [0.024, 0.024], [0.075, 0], [0.024, -0.024],
        [0, -0.075], [-0.024, -0.024], [-0.075, 0], [-0.024, 0.024]
    ], 0.024, 0.005, { axis: 'z', bevelSegments: 1 }));
    const tieY = L.bodyH - 0.26;
    const tieX = Math.min(0.84, L.rArch + L.sidePierW * 0.42);
    for (const zSgn of [-1, 1]) {
        for (const xSgn of [-1, 1]) {
            const sideTag = `${zSgn > 0 ? 'f' : 'b'}_${xSgn > 0 ? 'l' : 'r'}`;
            const plate = makeMesh(`wall_tie_plate_${sideTag}`, tiePlateGeo, matIron);
            plate.position.set(xSgn * tieX, tieY, zSgn * (L.wallD * 0.5 + 0.010));
            animGroup.add(plate);
        }
    }
    tiePlateGeo.dispose();

    // Tier 3: Top cornice & parametric topTrimStyle
    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStoneTrim
    ));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    if (topTrimStyle === 'dentil_cornice') {
        const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.095, 0.056, 0.008, 1, L.smooth));
        const dentilCount = 6;
        for (const zSgn of [-1, 1]) {
            for (let i = 0; i < dentilCount; i++) {
                const dx = -0.80 + (1.60 / (dentilCount - 1)) * i;
                const dMesh = makeMesh(`cornice_dentil_${zSgn > 0 ? 'f' : 'b'}_${i + 1}`, dentilGeo, matStoneTrim);
                dMesh.position.set(dx, L.bodyH - 0.042, zSgn * (L.wallD * 0.5 + 0.024));
                animGroup.add(dMesh);
            }
        }
        dentilGeo.dispose();
    } else if (topTrimStyle === 'stepped_parapet') {
        const merlonGeo = makeRoundedBox(0.46, 0.22, L.wallD + 0.024, 0.012, 1, L.smooth);
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50, 0.052, L.wallD + 0.068, 0.010, 1, L.smooth));
        for (const [idx, mx] of [[-0.71], [0.0], [0.71]].map((v, k) => [k + 1, v[0]])) {
            const merlon = makeMesh(`parapet_merlon_${idx}`, merlonGeo, matBrick);
            merlon.position.set(mx, L.wallH + 0.11, 0);
            const cap = makeMesh(`parapet_cap_${idx}`, capGeo, matStoneTrim);
            cap.position.set(mx, L.wallH + 0.246, 0);
            animGroup.add(merlon, cap);
        }
        merlonGeo.dispose();
        capGeo.dispose();
    } else {
        const flatCap = markNamedPart(makeMesh(
            'cornice_flat_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(1.988, 0.054, L.wallD + 0.104, 0.010, 1, L.smooth)),
            matStoneTrim
        ));
        flatCap.position.set(0, L.wallH + 0.027, 0);
        animGroup.add(flatCap);
    }

    // Optional wrought-iron wall lantern sconces on front piers
    if (hasLanternSconce) {
        const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.20, 0.028, 0.008, 1, L.smooth));
        const capGeo = makeLatheProfile([
            [0.0, 0.082], [0.024, 0.072], [0.068, 0.026], [0.074, 0.0], [0.0, 0.0]
        ], 10);
        const baseGeo = makeLatheProfile([
            [0.0, 0.0], [0.054, 0.0], [0.044, -0.028], [0.014, -0.052], [0.0, -0.058]
        ], 10);
        const glowGeo = makeRoundedBox(0.082, 0.128, 0.082, 0.016, 1, 2.3);

        const sconceY = Math.min(L.springY - 0.10, 1.72);
        const sconceX = L.wallW * 0.5 - L.sidePierW * 0.5;
        const sconceZ = L.wallD * 0.5 + 0.012;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * sconceX;
            const plate = markNamedPart(makeMesh(`lantern_plate_${tag}`, backplateGeo, matIron));
            plate.position.set(sx, sconceY, sconceZ);
            animGroup.add(plate);

            makeStrutBetween(`lantern_arm_${tag}`, [sx, sconceY + 0.05, sconceZ], [sx, sconceY + 0.05, sconceZ + 0.16], 0.014, matIron, {
                embed: 0.012, radialSeg: 8, parent: animGroup
            });
            makeStrutBetween(`lantern_brace_${tag}`, [sx, sconceY - 0.06, sconceZ], [sx, sconceY + 0.05, sconceZ + 0.11], 0.011, matIron, {
                embed: 0.012, radialSeg: 8, parent: animGroup
            });

            const lz = sconceZ + 0.15;
            const ly = sconceY - 0.06;
            const cap = makeMesh(`lantern_cap_${tag}`, capGeo, matIron);
            cap.position.set(sx, ly + 0.066, lz);
            const base = makeMesh(`lantern_base_${tag}`, baseGeo, matIron);
            base.position.set(sx, ly - 0.066, lz);
            const glow = markNamedPart(makeMesh(`lantern_glow_${tag}`, glowGeo, matLanternGlow, false));
            glow.position.set(sx, ly, lz);
            animGroup.add(cap, base, glow);
        }
        backplateGeo.dispose();
        capGeo.dispose();
        baseGeo.dispose();
        glowGeo.dispose();
    }

    // Standard 2.000m modular snap sockets + front entry socket
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + 0.05], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    // Passable archway colliders (left pier, right pier, upper arch header)
    addAutoCollider(pierL, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierR, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([spandrelMesh, corniceMesh], { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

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