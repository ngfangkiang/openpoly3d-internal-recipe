// Asset: modular_ruin_arch_broken | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m Grid-Locked Broken Ruin Arch
export const meta = {
    id: 'modular_ruin_arch_broken',
    name: 'Modular Broken Ruin Arch',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall', 'ruin_cover'],
    sceneTags: ['dungeon', 'ruin', 'arch', 'broken', 'modular', 'stone', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_ruin', options: ['mossy_ruin', 'crypt_slate', 'sandstone_relic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        collapseStyle: { type: 'select', group: 'structure', default: 'asymmetric_breach', options: ['asymmetric_breach', 'crown_collapse', 'twin_stumps'] },
        hasRubbleAndVines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Mossy Breached Arch', values: { colorway: 'mossy_ruin', accentColor: '', wallHeight: 3.0, collapseStyle: 'asymmetric_breach', hasRubbleAndVines: true, nightMode: false } },
        compact_min: { label: 'Low Eroded Stumps', values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, collapseStyle: 'twin_stumps', hasRubbleAndVines: false, nightMode: false } },
        grand_max: { label: 'Tall Shattered Crown', values: { colorway: 'sandstone_relic', accentColor: '', wallHeight: 3.4, collapseStyle: 'crown_collapse', hasRubbleAndVines: true, nightMode: false } },
        night_or_state: { label: 'Runic Crypt Night', values: { colorway: 'crypt_slate', accentColor: '#00E5FF', wallHeight: 3.0, collapseStyle: 'crown_collapse', hasRubbleAndVines: true, nightMode: true } },
        alt_silhouette: { label: 'Desert Breach Bare', values: { colorway: 'sandstone_relic', accentColor: '#FF9E2C', wallHeight: 3.2, collapseStyle: 'asymmetric_breach', hasRubbleAndVines: false, nightMode: false } }
    },
    relatedAssets: ['modular_ruin_wall_breached', 'modular_ruin_pillar_broken', 'modular_crypt_floor_cracked', 'dungeon_stone_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeSmoothBlob, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_ruin', 'crypt_slate', 'sandstone_relic'], 'mossy_ruin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const collapseStyle = pick(options.collapseStyle, ['asymmetric_breach', 'crown_collapse', 'twin_stumps'], 'asymmetric_breach');
    const hasRubbleAndVines = options.hasRubbleAndVines !== undefined ? Boolean(options.hasRubbleAndVines) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, collapseStyle, hasRubbleAndVines, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        mossy_ruin: { stone: '#68746B', trim: '#4B574E', core: '#3D453F', moss: '#4C8A4B', iron: '#353C44', rune: '#3FB950' },
        crypt_slate: { stone: '#6A7380', trim: '#4B5360', core: '#383F49', moss: '#3B6E5C', iron: '#2F3640', rune: '#00E5FF' },
        sandstone_relic: { stone: '#C4A77D', trim: '#947855', core: '#725B3F', moss: '#6B7D48', iron: '#433B36', rune: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_ruin;
    const runeHex = resolveHex(accentColor, pal.rune);

    const springY = clamp(wallHeight * 0.56, 1.48, 1.92, 1.68);
    const leftPierH = collapseStyle === 'twin_stumps'
        ? springY + 0.44
        : (collapseStyle === 'crown_collapse' ? wallHeight - 0.16 : wallHeight - 0.12);
    const rightPierH = collapseStyle === 'twin_stumps'
        ? springY + 0.28
        : (collapseStyle === 'crown_collapse' ? wallHeight - 0.24 : springY + 0.36);
    const leftVoussoirs = collapseStyle === 'asymmetric_breach' ? 6 : (collapseStyle === 'crown_collapse' ? 4 : 2);
    const rightVoussoirs = collapseStyle === 'asymmetric_breach' ? 2 : (collapseStyle === 'crown_collapse' ? 3 : 2);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.42,
        plinthH: 0.14,
        archSpan: 1.12,
        archR: 0.56,
        sidePierW: 0.44,
        springY,
        jambW: 0.12,
        impostH: 0.13,
        voussoirThick: 0.23,
        leftPierH,
        rightPierH,
        leftVoussoirs,
        rightVoussoirs,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_ruin_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matCore = makeMat('mat_ruin_core', 'stone_mineral', {
        color: pal.core,
        roughness: 0.91,
        metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matMoss = makeMat('mat_ruin_moss', 'cloth_accent', {
        color: pal.moss,
        roughness: 0.82,
        metalness: 0.01,
        microTexture: true,
        microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_ruin_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        weathering: 'subtle'
    });
    const matRune = makeMat('mat_ruin_rune', 'emissive_core', {
        color: runeHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: runeHex,
        emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_ruin_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#2B3138';
        ctx.lineWidth = w * 0.045;
        ctx.strokeRect(w * 0.12, h * 0.12, w * 0.76, h * 0.76);
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.2);
        ctx.lineTo(w * 0.72, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.8);
        ctx.lineTo(w * 0.28, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.26);
        ctx.lineTo(w * 0.5, h * 0.74);
        ctx.moveTo(w * 0.36, h * 0.42);
        ctx.lineTo(w * 0.64, h * 0.42);
        ctx.stroke();
    }, {
        size: 256,
        roughness: 0.42,
        metalness: 0.08,
        emissive: runeHex,
        emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.15,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_ruin;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_core) matByName.mat_ruin_core.color.set(p.core);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_iron) matByName.mat_ruin_iron.color.set(p.iron);
        if (matByName.mat_ruin_rune) {
            matByName.mat_ruin_rune.color.set(r);
            setDayEmissive(matByName.mat_ruin_rune, r, 0.25);
            setNightEmissive(matByName.mat_ruin_rune, r, 1.65);
        }
        if (matByName.mat_ruin_rune_decal) {
            setDayEmissive(matByName.mat_ruin_rune_decal, r, 0.15);
            setNightEmissive(matByName.mat_ruin_rune_decal, r, 1.35);
        }
    });

    const leftColGroup = makeGroup('ruin_pier_l_group');
    const rightColGroup = makeGroup('ruin_pier_r_group');
    animGroup.add(leftColGroup, rightColGroup);

    const sides = [
        { sgn: 1, tag: 'l', pierH: L.leftPierH, voussoirs: L.leftVoussoirs, grp: leftColGroup },
        { sgn: -1, tag: 'r', pierH: L.rightPierH, voussoirs: L.rightVoussoirs, grp: rightColGroup }
    ];

    const ringGeo = new THREE.TorusGeometry(0.052, 0.011, 6, 12);
    const barGeo = makeRoundedBox(0.11, 0.024, 0.024, 0.006, 1, 2.4);
    const ashlarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.12, 0.024, 0.008, 1, 2.4));

    for (const side of sides) {
        const { sgn, tag, pierH, voussoirs, grp } = side;
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

        const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
        const pierMesh = markNamedPart(makeMesh(`ruin_pier_${tag}`, pierGeo, matStone));
        pierMesh.position.set(pierX, pierH * 0.5, 0);
        grp.add(pierMesh);
        pierGeo.dispose();

        const plinthMesh = markNamedPart(makeMesh(
            `ruin_plinth_${tag}`,
            makeRoundedBox(L.sidePierW - 0.008, L.plinthH, L.wallD + 0.09, 0.012, 1, L.smooth),
            matTrim
        ));
        plinthMesh.position.set(pierX - sgn * 0.004, L.plinthH * 0.5, 0);
        grp.add(plinthMesh);

        const dadoMesh = makeMesh(
            `ruin_dado_${tag}`,
            makeRoundedBox(L.sidePierW - 0.014, L.dadoH - L.plinthH, L.wallD + 0.05, 0.012, 1, L.smooth),
            matTrim
        );
        dadoMesh.position.set(pierX - sgn * 0.004, L.plinthH + (L.dadoH - L.plinthH) * 0.5, 0);
        grp.add(dadoMesh);

        const jambX = sgn * (L.archR + L.jambW * 0.5);
        const jambH = L.springY - L.impostH * 0.5;
        const jambMesh = markNamedPart(makeMesh(
            `ruin_jamb_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.jambW, jambH, L.wallD + 0.044, 0.014, 1, L.smooth)),
            matTrim
        ));
        jambMesh.position.set(jambX, jambH * 0.5, 0);
        grp.add(jambMesh);

        const impostW = L.jambW + 0.09;
        const impostMesh = markNamedPart(makeMesh(
            `ruin_impost_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(impostW, L.impostH, L.wallD + 0.09, 0.014, 1, L.smooth)),
            matTrim
        ));
        impostMesh.position.set(jambX + sgn * 0.018, L.springY - L.impostH * 0.32, 0);
        grp.add(impostMesh);

        const decalFront = mountSurfaceDecal(`ruin_rune_plaque_f_${tag}`, impostMesh, matRuneDecal, [0.11, 0.095], {
            face: '+z', surfaceOffset: 0.0045, fitRatio: 0.82
        });
        if (decalFront) grp.add(decalFront);
        const decalBack = mountSurfaceDecal(`ruin_rune_plaque_b_${tag}`, impostMesh, matRuneDecal, [0.11, 0.095], {
            face: '-z', surfaceOffset: 0.0045, fitRatio: 0.82
        });
        if (decalBack) grp.add(decalBack);

        for (const zDir of [1, -1]) {
            const zTag = zDir > 0 ? 'f' : 'b';
            const niche = makeMesh(
                `ruin_niche_${zTag}_${tag}`,
                makeRecessedPanel(0.22, 0.52, 0.048, 0.036, 0.026, 0.008, { upAxis: zDir > 0 ? '+z' : '-z' }),
                matTrim
            );
            niche.position.set(pierX + sgn * 0.02, L.dadoH + 0.44, zDir * (L.wallD * 0.5 + 0.012));
            grp.add(niche);
        }

        const ashlarRows = [
            { y: L.dadoH + 0.86, z: L.wallD * 0.5 + 0.008, dx: 0.03 },
            { y: L.dadoH + 1.24, z: -(L.wallD * 0.5 + 0.008), dx: -0.02 },
            { y: Math.min(pierH - 0.24, L.springY + 0.22), z: L.wallD * 0.5 + 0.008, dx: 0.04 }
        ];
        for (let ai = 0; ai < ashlarRows.length; ai++) {
            const r = ashlarRows[ai];
            const ax = clamp(pierX + sgn * r.dx, -0.88, 0.88, pierX);
            const block = makeMesh(`ruin_ashlar_${tag}_${ai + 1}`, ashlarGeo, ai === 1 ? matCore : matTrim);
            block.position.set(ax, r.y, r.z);
            block.rotation.z = (rand() - 0.5) * 0.045;
            grp.add(block);
        }

        const ringMount = makeMesh(`ruin_tie_plate_${tag}`, makeRoundedBox(0.064, 0.064, 0.026, 0.008, 1, 2.4), matIron);
        ringMount.position.set(pierX, L.dadoH + 0.88, L.wallD * 0.5 + 0.012);
        grp.add(ringMount);
        const tieRing = makeMesh(`ruin_tie_ring_${tag}`, ringGeo, matIron);
        tieRing.position.set(pierX, L.dadoH + 0.84, L.wallD * 0.5 + 0.038);
        tieRing.rotation.x = 0.22;
        grp.add(tieRing);

        const barStub = makeMesh(`ruin_grate_stub_${tag}`, barGeo, matIron);
        barStub.position.set(sgn * (L.archR - 0.035), L.springY - 0.36, 0.02);
        barStub.rotation.z = sgn * 0.14;
        grp.add(barStub);

        const runeShard = makeMesh(
            `ruin_rune_crystal_${tag}`,
            makeFaceted(new THREE.OctahedronGeometry(0.042, 0)),
            matRune,
            false
        );
        runeShard.position.set(pierX + sgn * 0.02, L.dadoH + 0.34, L.wallD * 0.5 + 0.018);
        runeShard.scale.set(0.75, 1.35, 0.65);
        grp.add(runeShard);

        const stepAng = Math.PI / 9;
        for (let vi = 0; vi < voussoirs; vi++) {
            const a0 = vi * stepAng;
            const a1 = (vi + 1) * stepAng - 0.028;
            const aMid = (a0 + a1) * 0.5;
            const isTerminal = vi === voussoirs - 1;
            const rIn = L.archR - 0.015;
            const rOut = L.archR + L.voussoirThick + (isTerminal ? 0.03 : 0);
            const halfSpan = (a1 - a0) * 0.5;
            const vPts = [
                [rIn * Math.cos(-halfSpan), rIn * Math.sin(-halfSpan)],
                [rOut * Math.cos(-halfSpan), rOut * Math.sin(-halfSpan)],
                [rOut * Math.cos(halfSpan), rOut * Math.sin(halfSpan)],
                [rIn * Math.cos(halfSpan), rIn * Math.sin(halfSpan)]
            ];
            const vDepth = L.wallD + (vi % 2 === 0 ? 0.056 : 0.034);
            const vGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vPts, vDepth, 0.012, { axis: 'z', cornerRadius: 0.010 }));
            const vMesh = markNamedPart(makeMesh(`ruin_voussoir_${tag}_${vi + 1}`, vGeo, vi % 2 === 0 ? matTrim : matStone));
            vMesh.position.set(0, L.springY, 0);
            vMesh.rotation.z = sgn > 0 ? aMid : Math.PI - aMid;
            if (isTerminal) {
                vMesh.rotation.x = (rand() - 0.5) * 0.05;
            }
            grp.add(vMesh);
            vGeo.dispose();

            if (isTerminal) {
                const breakAng = sgn > 0 ? a1 : Math.PI - a1;
                const rMid = (rIn + rOut) * 0.5;
                const coreGeo = makeFaceted(makeSmoothBlob(0.105, {
                    wSeg: 6, hSeg: 5, amp: 0.24, freq: 2.2, scaleX: 0.9, scaleY: 1.05, scaleZ: 1.45, seed: 31 + vi * 7 + (sgn > 0 ? 0 : 19)
                }));
                const breakCore = makeMesh(`ruin_arch_fracture_${tag}`, coreGeo, matCore);
                breakCore.position.set(Math.cos(breakAng) * rMid, L.springY + Math.sin(breakAng) * rMid, 0);
                breakCore.rotation.z = breakAng;
                grp.add(breakCore);
                coreGeo.dispose();
            }
        }

        const capCount = 2;
        for (let ci = 0; ci < capCount; ci++) {
            const capW = ci === 0 ? 0.22 : 0.17;
            const capH = ci === 0 ? 0.14 : 0.10;
            const capD = L.wallD - 0.03 - ci * 0.04;
            const rawX = pierX + sgn * (ci === 0 ? 0.06 : -0.09);
            const clampedX = clamp(rawX, -0.992 + capW * 0.5, 0.992 - capW * 0.5, pierX);
            const capMesh = makeMesh(
                `ruin_cap_stone_${tag}_${ci + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(capW, capH, capD, 0.014, 1, 2.3)),
                ci === 0 ? matStone : matCore
            );
            capMesh.position.set(clampedX, pierH + capH * 0.42 - 0.02, (ci === 0 ? -0.01 : 0.02));
            capMesh.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.08, sgn * (ci === 0 ? 0.04 : -0.09));
            grp.add(capMesh);
        }
    }

    ringGeo.dispose();
    barGeo.dispose();
    ashlarGeo.dispose();

    if (collapseStyle === 'asymmetric_breach') {
        const spandrelW = 0.58;
        const spandrelH = Math.max(0.28, L.leftPierH - (L.springY + L.archR + 0.08));
        const spandrelX = clamp(0.46, -0.994 + spandrelW * 0.5, 0.994 - spandrelW * 0.5, 0.46);
        const spandrel = markNamedPart(makeMesh(
            'ruin_spandrel_l',
            bakeConvexEdgeHighlight(makeRoundedBox(spandrelW, spandrelH, L.wallD - 0.02, 0.012, 1, L.smooth)),
            matStone
        ));
        spandrel.position.set(spandrelX, L.leftPierH - spandrelH * 0.5 - 0.06, 0);
        leftColGroup.add(spandrel);

        const corniceStubW = 0.68;
        const corniceStub = markNamedPart(makeMesh(
            'ruin_cornice_stub_l',
            bakeConvexEdgeHighlight(makeRoundedBox(corniceStubW, 0.16, L.wallD + 0.07, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })),
            matTrim
        ));
        corniceStub.position.set(1.0 - corniceStubW * 0.5, L.leftPierH - 0.02, 0);
        leftColGroup.add(corniceStub);

        const keystoneStubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.10, 0.14], [0.11, 0.13], [0.07, -0.12], [-0.08, -0.11]],
            L.wallD + 0.08, 0.012, { axis: 'z', cornerRadius: 0.010 }
        ));
        const keystoneStub = markNamedPart(makeMesh('ruin_keystone_stub', keystoneStubGeo, matTrim));
        keystoneStub.position.set(0.06, L.springY + L.archR + 0.13, 0);
        keystoneStub.rotation.z = 0.18;
        leftColGroup.add(keystoneStub);
        keystoneStubGeo.dispose();
    }

    if (collapseStyle === 'crown_collapse') {
        for (const [sgn, tag, hTop] of [[1, 'l', L.leftPierH], [-1, 'r', L.rightPierH]]) {
            const stubW = 0.48;
            const cStub = makeMesh(
                `ruin_cornice_edge_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(stubW, 0.15, L.wallD + 0.06, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })),
                matTrim
            );
            cStub.position.set(sgn * (1.0 - stubW * 0.5), hTop - 0.02, 0);
            (sgn > 0 ? leftColGroup : rightColGroup).add(cStub);
        }
    }

    if (hasRubbleAndVines) {
        const fallenKeyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.11, 0.13], [0.11, 0.13], [0.08, -0.12], [-0.08, -0.12]],
            0.32, 0.012, { axis: 'z', cornerRadius: 0.010 }
        ));
        const fallenKey = markNamedPart(makeMesh('ruin_fallen_keystone', fallenKeyGeo, matTrim));
        fallenKey.position.set(-0.44, 0.11, 0.25);
        fallenKey.rotation.set(0.32, 0.58, -0.45);
        rightColGroup.add(fallenKey);
        fallenKeyGeo.dispose();

        const rubbleSpecs = [
            { x: -0.64, z: 0.30, r: 0.11, sy: 0.68, mat: matStone, grp: rightColGroup },
            { x: -0.34, z: -0.26, r: 0.095, sy: 0.62, mat: matCore, grp: rightColGroup },
            { x: 0.56, z: 0.29, r: 0.10, sy: 0.65, mat: matStone, grp: leftColGroup },
            { x: 0.42, z: -0.25, r: 0.085, sy: 0.60, mat: matTrim, grp: leftColGroup }
        ];
        for (let ri = 0; ri < rubbleSpecs.length; ri++) {
            const rb = rubbleSpecs[ri];
            const rbGeo = makeFaceted(makeSmoothBlob(rb.r, {
                wSeg: 6, hSeg: 5, amp: 0.22, freq: 2.0, scaleX: 1.25, scaleY: rb.sy, scaleZ: 1.05, seed: 71 + ri * 13
            }));
            const rbMesh = makeMesh(`ruin_rubble_${ri + 1}`, rbGeo, rb.mat);
            rbMesh.position.set(rb.x, rb.r * rb.sy * 0.72, rb.z);
            rbMesh.rotation.y = rand() * Math.PI;
            rb.grp.add(rbMesh);
            rbGeo.dispose();
        }

        const mossSpecs = [
            { x: 0.72, y: L.leftPierH + 0.04, z: 0.06, r: 0.13, sx: 1.35, sy: 0.52, sz: 1.15, grp: leftColGroup },
            { x: -0.70, y: L.rightPierH + 0.03, z: -0.04, r: 0.12, sx: 1.28, sy: 0.50, sz: 1.10, grp: rightColGroup },
            { x: 0.62, y: L.springY + 0.04, z: L.wallD * 0.5 + 0.03, r: 0.09, sx: 1.2, sy: 0.55, sz: 0.75, grp: leftColGroup },
            { x: -0.66, y: L.dadoH + 0.02, z: -(L.wallD * 0.5 + 0.02), r: 0.095, sx: 1.3, sy: 0.50, sz: 0.75, grp: rightColGroup }
        ];
        for (let mi = 0; mi < mossSpecs.length; mi++) {
            const ms = mossSpecs[mi];
            const msGeo = makeSmoothBlob(ms.r, {
                wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.3, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: 109 + mi * 17
            });
            const msMesh = makeMesh(`ruin_moss_patch_${mi + 1}`, msGeo, matMoss);
            msMesh.position.set(ms.x, ms.y, ms.z);
            ms.grp.add(msMesh);
            msGeo.dispose();
        }

        const vineLGeo = makeTaperedTube([
            [0.74, L.leftPierH, 0.12],
            [0.64, L.springY + 0.42, 0.21],
            [0.54, L.springY - 0.06, 0.22],
            [0.62, L.dadoH + 0.48, 0.20],
            [0.58, 0.12, 0.24]
        ], [0.026, 0.024, 0.022, 0.018, 0.012], 14, 6);
        const vineL = markNamedPart(makeMesh('ruin_vine_l', vineLGeo, matMoss));
        leftColGroup.add(vineL);
        vineLGeo.dispose();

        const vineRGeo = makeTaperedTube([
            [-0.72, L.rightPierH - 0.02, -0.10],
            [-0.62, L.springY + 0.06, -0.21],
            [-0.58, L.dadoH + 0.52, -0.20],
            [-0.64, 0.14, -0.23]
        ], [0.024, 0.021, 0.017, 0.011], 12, 6);
        const vineR = markNamedPart(makeMesh('ruin_vine_r', vineRGeo, matMoss));
        rightColGroup.add(vineR);
        vineRGeo.dispose();

        if (L.leftVoussoirs >= 4) {
            const spikeA = makeStrutBetween('ruin_portcullis_spike_1', [0.30, L.springY + 0.48, 0], [0.28, L.springY + 0.18, 0.01], [0.016, 0.008], matIron, { embedA: 0.04, embedB: 0, parent: leftColGroup });
            const spikeB = makeStrutBetween('ruin_portcullis_spike_2', [0.14, L.springY + 0.56, 0], [0.16, L.springY + 0.30, -0.01], [0.015, 0.008], matIron, { embedA: 0.04, embedB: 0, parent: leftColGroup });
            markNamedPart(spikeA);
            markNamedPart(spikeB);
        }
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(leftColGroup, { name: 'col_ruin_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rightColGroup, { name: 'col_ruin_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });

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