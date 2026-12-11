// Asset: stone_arch | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'stone_arch',
    name: 'Ancient Stone Arch',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'walkthrough_portal', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['arch', 'stone', 'ruin', 'gateway', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_granite', options: ['mossy_granite', 'warm_sandstone', 'obsidian_rune'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 4.0, step: 0.2 },
        archHeight: { type: 'number', group: 'proportion', default: 3.8, min: 3.2, max: 4.6, step: 0.2 },
        hasLanternAndFlora: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mossy Granite Arch', values: { colorway: 'mossy_granite', accentColor: '', archSpan: 3.2, archHeight: 3.8, hasLanternAndFlora: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Gate', values: { colorway: 'mossy_granite', accentColor: '', archSpan: 2.6, archHeight: 3.2, hasLanternAndFlora: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sandstone Portal', values: { colorway: 'warm_sandstone', accentColor: '', archSpan: 4.0, archHeight: 4.6, hasLanternAndFlora: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Night Portal', values: { colorway: 'obsidian_rune', accentColor: '#00E5FF', archSpan: 3.4, archHeight: 4.0, hasLanternAndFlora: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Ruined Span', values: { colorway: 'warm_sandstone', accentColor: '#FF9E2C', archSpan: 3.8, archHeight: 3.4, hasLanternAndFlora: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_medieval_tavern', 'stone_well', 'cobblestone_bridge', 'iron_street_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_granite', 'warm_sandstone', 'obsidian_rune'], 'mossy_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 2.6, 4.0, 3.2);
    const archHeight = clamp(options.archHeight, 3.2, 4.6, 3.8);
    const hasLanternAndFlora = options.hasLanternAndFlora !== undefined ? Boolean(options.hasLanternAndFlora) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, archHeight, hasLanternAndFlora, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_granite: { stone: '#7C8592', stoneDark: '#555E6A', stoneTrim: '#9AA3AE', moss: '#4E9A44', wood: '#6E4726', glow: '#FF9E2C', crestBg: '#46505C', crestFg: '#E0B24C' },
        warm_sandstone: { stone: '#C9AE86', stoneDark: '#9A7F5A', stoneTrim: '#DFCAA6', moss: '#649246', wood: '#7C512D', glow: '#FF9E2C', crestBg: '#7A5E3E', crestFg: '#F2C96B' },
        obsidian_rune: { stone: '#4B5260', stoneDark: '#303642', stoneTrim: '#6A7385', moss: '#367A5E', wood: '#4E3828', glow: '#00E5FF', crestBg: '#262C38', crestFg: '#64E6FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = (archSpan * 0.5) * S;
    const pierW = 0.88 * S;
    const pierD = 1.08 * S;
    const archThick = 0.64 * S;
    const rInner = halfSpan;
    const rOuter = halfSpan + archThick;
    const plinthBaseH = 0.22 * S;
    const plinthTopH = 0.18 * S;
    const pierBaseY = plinthBaseH + plinthTopH - 0.02 * S;
    const pierH = Math.max(1.18 * S, archHeight * S - rOuter - 0.52 * S);
    const springY = pierBaseY + pierH + 0.12 * S;
    const copingBaseY = springY + rOuter + 0.04 * S;
    const copingTopY = copingBaseY + 0.30 * S;

    const L = strictLayout({
        S,
        span: archSpan * S,
        halfSpan,
        pierW,
        pierD,
        pierCenterX: halfSpan + pierW * 0.5,
        totalW: archSpan * S + pierW * 2,
        plinthBaseW: pierW + 0.72 * S,
        plinthBaseH,
        plinthBaseD: pierD + 0.62 * S,
        plinthTopW: pierW + 0.28 * S,
        plinthTopH,
        plinthTopD: pierD + 0.28 * S,
        pierBaseY,
        pierH,
        archThick,
        rInner,
        rOuter,
        archD: pierD * 0.90,
        springY,
        copingBaseY,
        copingTopY
    });

    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_arch_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneTrim = makeMat('mat_arch_stone_trim', 'secondary_trim', {
        color: pal.stoneTrim, roughness: 0.80, metalness: 0.04, microKind: 'stone'
    });
    const matMoss = makeMat('mat_arch_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matWood = makeMat('mat_arch_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matIron = makeMat('mat_arch_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_arch_glass', 'glass_clear', {
        color: '#B8E8FA', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_arch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_stone_dark) matByName.mat_arch_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_arch_stone_trim) matByName.mat_arch_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_arch_moss) matByName.mat_arch_moss.color.set(p.moss);
        if (matByName.mat_arch_wood) matByName.mat_arch_wood.color.set(p.wood);
        if (matByName.mat_arch_glow) {
            matByName.mat_arch_glow.color.set(g);
            setDayEmissive(matByName.mat_arch_glow, g, 0.22);
            setNightEmissive(matByName.mat_arch_glow, g, 1.55);
        }
    });

    const thresholdPad = markNamedPart(makeMesh('arch_threshold_pad', makeRoundedBox(L.span + 0.12 * S, 0.08 * S, L.pierD + 0.22 * S, 0.03 * S, 2, 2.4), matStoneDark));
    thresholdPad.position.set(0, 0.04 * S, 0);
    animGroup.add(thresholdPad);

    const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.06 * S, 0.44 * S, 0.022 * S, 1, 2.5));
    for (let i = 0; i < 6; i++) {
        const fx = -L.halfSpan * 0.72 + (i / 5) * (L.halfSpan * 1.44);
        const fz = (i % 2 === 0 ? 0.20 : -0.20) * S + (rand() - 0.5) * 0.08 * S;
        const flag = makeMesh(`arch_flagstone_${i + 1}`, flagGeo, i % 3 === 0 ? matStoneTrim : matStone);
        flag.position.set(fx, 0.095 * S, fz);
        flag.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.03);
        animGroup.add(flag);
    }
    flagGeo.dispose();

    const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBaseW, L.plinthBaseH, L.plinthBaseD, 0.06 * S, 2, 2.45));
    const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.05 * S, 2, 2.45));
    const pierGeo = makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.06 * S, 2, 2.45, 0.94);
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, L.pierH * 0.62, L.pierD * 0.72, 0.05 * S, 2, 2.45, 0.76));
    const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.14 * S, 0.10 * S, L.pierD + 0.14 * S, 0.03 * S, 2, 2.5));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.28 * S, 0.14 * S, L.pierD + 0.28 * S, 0.04 * S, 2, 2.5));
    const quoinLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.20 * S, 0.22 * S, 0.03 * S, 1, 2.5));
    const quoinShortGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.20 * S, 0.26 * S, 0.03 * S, 1, 2.5));
    const strapGeo = makeRoundedBox(L.pierW + 0.06 * S, 0.07 * S, L.pierD + 0.06 * S, 0.016 * S, 1, 2.6);
    const rivetGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.04 * S, 6);

    let pierMeshL = null;
    let pierMeshR = null;
    let plinthMeshL = null;
    let plinthMeshR = null;

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierCenterX;

        const pBase = markNamedPart(makeMesh(`arch_plinth_base_${tag}`, plinthBaseGeo, matStoneDark));
        pBase.position.set(px + sgn * 0.06 * S, L.plinthBaseH * 0.5, 0);
        const pTop = makeMesh(`arch_plinth_top_${tag}`, plinthTopGeo, matStone);
        pTop.position.set(px, L.plinthBaseH + L.plinthTopH * 0.5 - 0.01 * S, 0);
        const pier = markNamedPart(makeMesh(`arch_pier_${tag}`, pierGeo, matStone));
        pier.position.set(px, L.pierBaseY + L.pierH * 0.5, 0);

        const buttress = makeMesh(`arch_buttress_${tag}`, buttressGeo, matStoneDark);
        buttress.position.set(px + sgn * (L.pierW * 0.5 + 0.10 * S), L.plinthBaseH + L.pierH * 0.30, 0);

        const neck = makeMesh(`arch_impost_neck_${tag}`, neckGeo, matStoneDark);
        neck.position.set(px, L.pierBaseY + L.pierH - 0.01 * S, 0);
        const cap = markNamedPart(makeMesh(`arch_impost_cap_${tag}`, capGeo, matStoneTrim));
        cap.position.set(px, L.pierBaseY + L.pierH + 0.08 * S, 0);

        const strapY = L.pierBaseY + L.pierH * 0.72;
        const strap = makeMesh(`arch_iron_strap_${tag}`, strapGeo, matIron);
        strap.position.set(px, strapY, 0);

        animGroup.add(pBase, pTop, pier, buttress, neck, cap, strap);

        for (const sz of [-1, 1]) {
            for (const rx of [-0.26 * S, 0.26 * S]) {
                const riv = makeMesh(`arch_rivet_${tag}_${sz > 0 ? 'f' : 'b'}_${rx > 0 ? '1' : '2'}`, rivetGeo, matBrass);
                riv.rotation.x = Math.PI * 0.5;
                riv.position.set(px + rx, strapY, sz * (L.pierD * 0.5 + 0.035 * S));
                animGroup.add(riv);
            }
        }

        for (let q = 0; q < 4; q++) {
            const qFrac = (q + 0.5) / 4;
            const qY = L.pierBaseY + qFrac * (L.pierH - 0.14 * S);
            const taperAtQ = 1 - 0.06 * qFrac;
            const isAlt = q % 2 === 0;
            const qGeo = isAlt ? quoinLongGeo : quoinShortGeo;
            const qMat = isAlt ? matStoneTrim : matStoneDark;
            for (const sz of [-1, 1]) {
                const quoin = makeMesh(`arch_quoin_${tag}_${q + 1}_${sz > 0 ? 'f' : 'b'}`, qGeo, qMat);
                quoin.position.set(
                    px + sgn * (L.pierW * 0.5 * taperAtQ - 0.05 * S),
                    qY,
                    sz * (L.pierD * 0.5 * taperAtQ - 0.04 * S)
                );
                quoin.rotation.y = (rand() - 0.5) * 0.03;
                animGroup.add(quoin);
            }
        }

        if (sgn > 0) { pierMeshL = pier; plinthMeshL = pBase; }
        else { pierMeshR = pier; plinthMeshR = pBase; }
    }
    plinthBaseGeo.dispose(); plinthTopGeo.dispose(); pierGeo.dispose(); buttressGeo.dispose();
    neckGeo.dispose(); capGeo.dispose(); quoinLongGeo.dispose(); quoinShortGeo.dispose();
    strapGeo.dispose(); rivetGeo.dispose();

    const voussoirCount = 9;
    let keystoneMesh = null;
    for (let i = 0; i < voussoirCount; i++) {
        const isKeystone = i === 4;
        const a0 = (i / voussoirCount) * Math.PI - (i > 0 ? 0.010 : 0);
        const a1 = ((i + 1) / voussoirCount) * Math.PI + (i < voussoirCount - 1 ? 0.010 : 0);
        const aMid = (a0 + a1) * 0.5;
        const rInV = isKeystone ? L.rInner - 0.04 * S : L.rInner;
        const rOutV = isKeystone ? L.rOuter + 0.15 * S : L.rOuter + (i % 2 === 0 ? 0.035 * S : -0.015 * S);
        const depthV = isKeystone ? L.pierD + 0.20 * S : (i % 2 === 0 ? L.archD + 0.05 * S : L.archD - 0.02 * S);

        const pts = [
            [Math.cos(a0) * rInV, Math.sin(a0) * rInV],
            [Math.cos(a0) * rOutV, Math.sin(a0) * rOutV],
            [Math.cos(aMid) * (rOutV + 0.02 * S), Math.sin(aMid) * (rOutV + 0.02 * S)],
            [Math.cos(a1) * rOutV, Math.sin(a1) * rOutV],
            [Math.cos(a1) * rInV, Math.sin(a1) * rInV]
        ];
        const vGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, depthV, 0.032 * S, {
            axis: 'z', cornerRadius: 0.028 * S, bevelSegments: 2
        }));
        const vMat = isKeystone ? matStoneTrim : (i % 2 === 0 ? matStone : matStoneTrim);
        const vMesh = makeMesh(isKeystone ? 'arch_keystone' : `arch_voussoir_${i + 1}`, vGeo, vMat);
        vMesh.position.set(0, L.springY, 0);
        if (!isKeystone) vMesh.rotation.z = (rand() - 0.5) * 0.018;
        animGroup.add(vMesh);
        if (isKeystone) {
            keystoneMesh = markNamedPart(vMesh);
        }
    }

    const soffitPts = [];
    for (let k = 0; k <= 14; k++) {
        const ang = (k / 14) * Math.PI;
        soffitPts.push([Math.cos(ang) * (L.rInner + 0.02 * S), L.springY + Math.sin(ang) * (L.rInner + 0.02 * S), 0]);
    }
    const soffitRib = makeMesh('arch_soffit_rib', makeTaperedTube(soffitPts, 0.055 * S, 18, 8, { profile: 'd_trim', normalHint: [0, 0, 1] }), matStoneDark);
    animGroup.add(soffitRib);

    const spandrelTopY = L.rOuter + 0.04 * S;
    const spandrelOuterX = L.halfSpan + L.pierW - 0.06 * S;
    const spandrelDepth = L.pierD * 0.72;
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rawPts = [
            [sgn * spandrelOuterX, -0.02 * S],
            [sgn * spandrelOuterX, spandrelTopY],
            [sgn * (0.24 * S), spandrelTopY]
        ];
        for (let k = 0; k <= 6; k++) {
            const ang = (Math.PI * 0.44) * (1 - k / 6);
            const rArc = L.rOuter - 0.08 * S;
            rawPts.push([sgn * Math.cos(ang) * rArc, Math.sin(ang) * rArc]);
        }
        const pts2D = sgn > 0 ? rawPts : rawPts.slice().reverse();
        const spGeo = makeBeveledExtrude(pts2D, spandrelDepth, 0.025 * S, { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2 });
        const spMesh = makeMesh(`arch_spandrel_${tag}`, spGeo, matStoneDark);
        spMesh.position.set(0, L.springY, 0);
        animGroup.add(spMesh);
    }

    const copingLower = makeMesh('arch_coping_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.14 * S, 0.14 * S, L.pierD + 0.10 * S, 0.035 * S, 2, 2.5)), matStone);
    copingLower.position.set(0, L.copingBaseY + 0.07 * S, 0);
    const copingTop = markNamedPart(makeMesh('arch_coping_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.30 * S, 0.16 * S, L.pierD + 0.26 * S, 0.045 * S, 2, 2.5)), matStoneTrim));
    copingTop.position.set(0, L.copingBaseY + 0.22 * S, 0);
    animGroup.add(copingLower, copingTop);

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.24 * S, 0.34 * S, 0.05 * S, 2, 2.4, 0.78));
    for (const sgn of [1, -1]) {
        const fin = makeMesh(`arch_coping_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matStoneDark);
        fin.position.set(sgn * L.pierCenterX, L.copingTopY + 0.10 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const heraldryMat = makeCanvasDecal('mat_arch_keystone_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg, primaryColor: pal.crestFg, accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    if (keystoneMesh) {
        mountSurfaceDecal('arch_keystone_crest', keystoneMesh, heraldryMat, [0.40 * S, 0.40 * S], {
            face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.008 * S, parent: animGroup
        });
        const runeGem = markNamedPart(makeMesh('arch_keystone_rune_gem', makeRoundedBox(0.11 * S, 0.16 * S, 0.06 * S, 0.025 * S, 2, 2.2), matGlow, false));
        runeGem.position.set(0, L.springY + L.rOuter + 0.06 * S, (L.pierD + 0.20 * S) * 0.5 + 0.01 * S);
        animGroup.add(runeGem);
    }

    if (hasLanternAndFlora) {
        const bracketY = L.pierBaseY + L.pierH - 0.12 * S;
        const bracketPierX = -L.pierCenterX + L.pierW * 0.46;
        const lanternX = -L.halfSpan + 0.44 * S;
        const lanternZ = L.pierD * 0.36;

        makeStrutBetween('lantern_bracket_arm', [bracketPierX - 0.04 * S, bracketY, lanternZ], [lanternX - 0.06 * S, bracketY, lanternZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_bracket_brace', [bracketPierX - 0.04 * S, bracketY - 0.38 * S, lanternZ], [lanternX + 0.12 * S, bracketY, lanternZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_chain', [lanternX, bracketY, lanternZ], [lanternX, bracketY - 0.26 * S, lanternZ], 0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanternTopY = bracketY - 0.26 * S;
        const lanternCapGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.01 * S], [0.11 * S, 0.10 * S], [0.04 * S, 0.16 * S], [0, 0.18 * S]
        ], 8);
        const lanternCap = markNamedPart(makeMesh('arch_lantern_cap', lanternCapGeo, matIron));
        lanternCap.position.set(lanternX, lanternTopY - 0.16 * S, lanternZ);

        const lanternBaseGeo = makeLatheProfile([
            [0, 0], [0.06 * S, 0.02 * S], [0.14 * S, 0.07 * S], [0.15 * S, 0.11 * S], [0, 0.11 * S]
        ], 8);
        const lanternBase = makeMesh('arch_lantern_base', lanternBaseGeo, matIron);
        lanternBase.position.set(lanternX, lanternTopY - 0.56 * S, lanternZ);

        const lanternGlass = makeMesh('arch_lantern_glass', makeRoundedBox(0.20 * S, 0.28 * S, 0.20 * S, 0.03 * S, 1, 2.4), matGlass, false);
        lanternGlass.position.set(lanternX, lanternTopY - 0.31 * S, lanternZ);

        const lanternCore = markNamedPart(makeMesh('arch_lantern_core', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 1.45 }), matGlow, false));
        lanternCore.position.set(lanternX, lanternTopY - 0.32 * S, lanternZ);

        const lanternFinial = makeMesh('arch_lantern_finial', makeRoundedBox(0.05 * S, 0.08 * S, 0.05 * S, 0.018 * S, 1, 2.4), matBrass);
        lanternFinial.position.set(lanternX, lanternTopY - 0.58 * S, lanternZ);

        animGroup.add(lanternCap, lanternBase, lanternGlass, lanternCore, lanternFinial);
        for (const cx of [-0.095 * S, 0.095 * S]) {
            for (const cz of [-0.095 * S, 0.095 * S]) {
                makeStrutBetween(`lantern_bar_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`,
                    [lanternX + cx, lanternTopY - 0.16 * S, lanternZ + cz],
                    [lanternX + cx, lanternTopY - 0.46 * S, lanternZ + cz],
                    0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
            }
        }

        const brazierX = L.pierCenterX + 0.06 * S + (L.plinthBaseW * 0.5 - 0.28 * S);
        const brazierZ = L.plinthBaseD * 0.5 - 0.28 * S;
        const brazierBaseY = L.plinthBaseH - 0.015 * S;
        const brazierPed = markNamedPart(makeMesh('arch_brazier_pedestal', makeRoundedBox(0.32 * S, 0.44 * S, 0.32 * S, 0.04 * S, 2, 2.45, 0.84), matStoneDark));
        brazierPed.position.set(brazierX, brazierBaseY + 0.22 * S, brazierZ);
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0.02 * S], [0.22 * S, 0.14 * S], [0.24 * S, 0.20 * S], [0.19 * S, 0.20 * S], [0.14 * S, 0.11 * S], [0, 0.10 * S]
        ], 10);
        const brazierBowl = makeMesh('arch_brazier_bowl', bowlGeo, matIron);
        brazierBowl.position.set(brazierX, brazierBaseY + 0.42 * S, brazierZ);
        const brazierEmber = makeMesh('arch_brazier_ember', makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleY: 0.65 }), matGlow, false);
        brazierEmber.position.set(brazierX, brazierBaseY + 0.56 * S, brazierZ);
        animGroup.add(brazierPed, brazierBowl, brazierEmber);

        const mossSpecs = [
            { name: 'arch_moss_crown_1', r: 0.28 * S, sx: 1.55, sy: 0.55, sz: 1.15, pos: [L.pierCenterX * 0.72, L.copingTopY + 0.06 * S, 0.10 * S] },
            { name: 'arch_moss_crown_2', r: 0.22 * S, sx: 1.35, sy: 0.52, sz: 1.05, pos: [L.pierCenterX * 0.32, L.copingTopY + 0.05 * S, -0.14 * S] },
            { name: 'arch_moss_impost_l', r: 0.20 * S, sx: 1.20, sy: 0.60, sz: 1.10, pos: [L.pierCenterX + L.pierW * 0.42, L.pierBaseY + L.pierH + 0.16 * S, L.pierD * 0.36] },
            { name: 'arch_moss_plinth_r', r: 0.24 * S, sx: 1.30, sy: 0.65, sz: 1.15, pos: [-L.pierCenterX - L.pierW * 0.36, L.plinthBaseH + 0.08 * S, L.pierD * 0.38] }
        ];
        for (const ms of mossSpecs) {
            const mGeo = makeSmoothBlob(ms.r, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz });
            const mMesh = makeMesh(ms.name, mGeo, matMoss);
            mMesh.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
            animGroup.add(mMesh);
        }

        const vinePts = [
            [L.pierCenterX + L.pierW * 0.44, L.plinthBaseH + 0.04 * S, L.pierD * 0.44],
            [L.pierCenterX + L.pierW * 0.48, L.pierBaseY + L.pierH * 0.35, L.pierD * 0.47],
            [L.pierCenterX + L.pierW * 0.36, L.pierBaseY + L.pierH * 0.72, L.pierD * 0.48],
            [L.pierCenterX + L.pierW * 0.18, L.pierBaseY + L.pierH + 0.14 * S, L.pierD * 0.46],
            [L.pierCenterX * 0.76, L.copingTopY + 0.02 * S, L.pierD * 0.34]
        ];
        const vineMesh = makeMesh('arch_creeping_vine', makeTaperedTube(vinePts, [0.05 * S, 0.045 * S, 0.038 * S, 0.03 * S, 0.02 * S], 14, 6), matWood);
        animGroup.add(vineMesh);
    }

    addSocket('front_entry', animGroup, [0, 0.08 * S, L.pierD * 0.5 + 0.20 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.copingTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.pierCenterX, L.pierBaseY + L.pierH * 0.58, L.pierD * 0.5 + 0.03 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([pierMeshL, plinthMeshL], { name: 'col_arch_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pierMeshR, plinthMeshR], { name: 'col_arch_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([keystoneMesh, copingTop], { name: 'col_arch_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}