// Asset: modular_fence_gate_frame | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'modular_fence_gate_frame',
    name: 'Modular Fence Gate Frame',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'boundary_fence', 'tiling_wall'],
    sceneTags: ['fence', 'gate', 'modular', 'boundary', 'wrought_iron', 'stone_pillar', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'estate_iron', options: ['estate_iron', 'sandstone_manor', 'verdigris_park'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.6, step: 0.2 },
        picketCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'arched_lantern', options: ['arched_lantern', 'flat_finials', 'crowned_crest'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Estate Arch Gate', values: { colorway: 'estate_iron', accentColor: '', wallHeight: 2.2, picketCount: 5, topTrimStyle: 'arched_lantern', openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Park Gate', values: { colorway: 'estate_iron', accentColor: '', wallHeight: 1.8, picketCount: 3, topTrimStyle: 'flat_finials', openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Manor Crest', values: { colorway: 'sandstone_manor', accentColor: '', wallHeight: 2.6, picketCount: 7, topTrimStyle: 'crowned_crest', openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Lantern Gate', values: { colorway: 'estate_iron', accentColor: '#FF9E2C', wallHeight: 2.4, picketCount: 5, topTrimStyle: 'arched_lantern', openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Verdigris Estate', values: { colorway: 'verdigris_park', accentColor: '#00E5FF', wallHeight: 2.0, picketCount: 7, topTrimStyle: 'flat_finials', openAmount: 0.4, nightMode: false } }
    },
    relatedAssets: ['modular_iron_fence_panel', 'modular_fence_corner_pillar', 'wrought_iron_lamp_post', 'stone_garden_planter_curb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['estate_iron', 'sandstone_manor', 'verdigris_park'], 'estate_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.8, 2.6, 2.2);
    const picketCount = clampInt(options.picketCount, 3, 7, 5);
    const topTrimStyle = pick(options.topTrimStyle, ['arched_lantern', 'flat_finials', 'crowned_crest'], 'arched_lantern');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, picketCount, topTrimStyle, openAmount, nightMode });

    const role = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        estate_iron: { stone: '#78808C', trim: '#59616E', iron: '#353C45', brass: '#D4A24C', glow: '#FF9E2C', plaqueBg: '#272D35' },
        sandstone_manor: { stone: '#C8B08A', trim: '#9B8360', iron: '#3A3E44', brass: '#DCAC52', glow: '#FFB347', plaqueBg: '#3D3125' },
        verdigris_park: { stone: '#6E7A74', trim: '#4F5B55', iron: '#36544E', brass: '#C99A4E', glow: '#00E5FF', plaqueBg: '#223834' }
    };
    const pal = PALETTES[colorway] || PALETTES.estate_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        wallH: wallHeight,
        curbH: 0.28,
        curbD: 0.30,
        curbW: 0.38,
        dadoH: 0.28,
        dadoW: 0.36,
        dadoD: 0.35,
        pierX: 0.76,
        pierW: 0.30,
        pierD: 0.30,
        neckH: 0.08,
        capH: 0.09,
        capW: 0.38,
        capD: 0.38,
        gateOpenW: 1.20,
        sillH: 0.06,
        sillD: 0.26,
        leafW: 1.10,
        leafBotY: 0.11,
        leafH: wallHeight - 0.34,
        leafD: 0.044,
        archRise: topTrimStyle === 'crowned_crest' ? 0.52 : 0.44,
        smooth: role.smoothness || 2.4
    });

    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_fence_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_fence_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: '#D8F0FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_fence_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_fence_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.round(w * 0.04);
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.fillStyle = pal.brass;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(h * 0.26)}px sans-serif`;
        ctx.fillText('ESTATE', w * 0.5, h * 0.35, w * 0.78);
        ctx.font = `bold ${Math.round(h * 0.32)}px sans-serif`;
        ctx.fillText('GATE 04', w * 0.5, h * 0.68, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.estate_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_glow) {
            matByName.mat_fence_glow.color.set(g);
            setDayEmissive(matByName.mat_fence_glow, g, 0.25);
            setNightEmissive(matByName.mat_fence_glow, g, 1.55);
        }
    });

    const pierShaftBotY = L.curbH + L.dadoH;
    const pierShaftTopY = L.wallH - L.capH - L.neckH;
    const pierShaftH = pierShaftTopY - pierShaftBotY;

    const curbGeo = makeRoundedBox(L.curbW, L.curbH, L.curbD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.dadoW, L.dadoH, L.dadoD, 0.014, 1, L.smooth);
    const pierGeo = makeRoundedBox(L.pierW, pierShaftH, L.pierD, 0.014, 1, L.smooth);
    const neckGeo = makeRoundedBox(L.pierW + 0.04, L.neckH, L.pierD + 0.04, 0.010, 1, L.smooth);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.014, 2, L.smooth));
    const railStubGeo = makeRoundedBox(0.10, 0.042, 0.042, 0.006, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });

    const pierGroups = { l: [], r: [] };
    let plaqueHost = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const curb = markNamedPart(makeMesh(`wall_curb_${tag}`, curbGeo, matTrim));
        curb.position.set(sgn * (L.tileW * 0.5 - L.curbW * 0.5), L.curbH * 0.5, 0);
        animGroup.add(curb);

        const dado = makeMesh(`pier_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(sgn * L.pierX, L.curbH + L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pier = markNamedPart(makeMesh(`gate_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * L.pierX, pierShaftBotY + pierShaftH * 0.5, 0);
        animGroup.add(pier);

        const neck = makeMesh(`pier_neck_${tag}`, neckGeo, matTrim);
        neck.position.set(sgn * L.pierX, pierShaftTopY + L.neckH * 0.5, 0);
        animGroup.add(neck);

        const cap = markNamedPart(makeMesh(`pier_cap_${tag}`, capGeo, matTrim));
        cap.position.set(sgn * L.pierX, L.wallH - L.capH * 0.5, 0);
        animGroup.add(cap);

        const stubLow = makeMesh(`rail_stub_low_${tag}`, railStubGeo, matIron);
        stubLow.position.set(sgn * 0.95, L.curbH + 0.16, 0);
        const stubHigh = makeMesh(`rail_stub_high_${tag}`, railStubGeo, matIron);
        stubHigh.position.set(sgn * 0.95, L.wallH * 0.72, 0);
        animGroup.add(stubLow, stubHigh);

        pierGroups[tag].push(curb, dado, pier, cap);

        if (sgn > 0) {
            const plaque = makeMesh('pier_plaque_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.11, 0.018, 0.005, 1, 2.5)), matBrass);
            plaque.position.set(L.pierX, L.curbH + L.dadoH + pierShaftH * 0.58, L.pierD * 0.5 + 0.009);
            animGroup.add(plaque);
            plaqueHost = plaque;
        }
    }
    curbGeo.dispose();
    dadoGeo.dispose();
    pierGeo.dispose();
    neckGeo.dispose();
    capGeo.dispose();
    railStubGeo.dispose();

    if (plaqueHost) {
        mountSurfaceDecal('pier_plaque_decal', plaqueHost, matPlaqueDecal, [0.19, 0.092], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    const ashlarGeo = makeRoundedBox(0.16, 0.11, 0.022, 0.006, 1, L.smooth);
    const ashlarSpecs = [
        [-L.pierX - 0.04, pierShaftBotY + pierShaftH * 0.28, L.pierD * 0.5 + 0.004],
        [-L.pierX + 0.03, pierShaftBotY + pierShaftH * 0.72, -L.pierD * 0.5 - 0.004],
        [L.pierX + 0.04, pierShaftBotY + pierShaftH * 0.24, L.pierD * 0.5 + 0.004],
        [L.pierX - 0.03, pierShaftBotY + pierShaftH * 0.66, -L.pierD * 0.5 - 0.004]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const block = makeMesh(`pier_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    const sill = markNamedPart(makeMesh('gate_threshold_sill', makeRoundedBox(L.gateOpenW, L.sillH, L.sillD, 0.010, 1, L.smooth), matTrim));
    sill.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sill);

    const hingeKnuckleGeo = makeLatheProfile([[0, 0], [0.024, 0], [0.024, 0.08], [0, 0.08]], 10);
    for (const [ki, ky] of [[1, L.leafBotY + 0.22], [2, L.leafBotY + L.leafH - 0.22]]) {
        const knuckle = makeMesh(`hinge_knuckle_${ki}`, hingeKnuckleGeo, matIron);
        knuckle.position.set(-L.gateOpenW * 0.5 + 0.04, ky - 0.04, 0.02);
        const plate = makeMesh(`hinge_mount_${ki}`, makeRoundedBox(0.06, 0.12, 0.06, 0.006, 1, 2.5), matIron);
        plate.position.set(-L.gateOpenW * 0.5 + 0.01, ky, 0.02);
        animGroup.add(knuckle, plate);
    }
    hingeKnuckleGeo.dispose();

    const strikePlate = makeMesh('latch_strike_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.04, 0.16, 0.06, 0.006, 1, 2.5)), matBrass);
    strikePlate.position.set(L.gateOpenW * 0.5 - 0.01, L.leafBotY + L.leafH * 0.48, 0.02);
    animGroup.add(strikePlate);

    const buildLanternAt = (prefix, x, y, z, scaleFactor) => {
        const s = scaleFactor;
        const base = makeMesh(`${prefix}_base`, makeLatheProfile([[0, 0], [0.055 * s, 0], [0.072 * s, 0.03 * s], [0.045 * s, 0.05 * s], [0, 0.05 * s]], 8), matIron);
        base.position.set(x, y, z);
        const glass = makeMesh(`${prefix}_glass`, makeRoundedBox(0.11 * s, 0.16 * s, 0.11 * s, 0.012 * s, 1, 2.4), matGlass, false);
        glass.position.set(x, y + 0.12 * s, z);
        const core = makeMesh(`${prefix}_core`, makeLatheProfile([[0, 0], [0.026 * s, 0.02 * s], [0.032 * s, 0.06 * s], [0.016 * s, 0.10 * s], [0, 0.11 * s]], 8), matGlow, false);
        core.position.set(x, y + 0.065 * s, z);
        const roof = makeMesh(`${prefix}_roof`, makeLatheProfile([[0, 0], [0.095 * s, 0], [0.088 * s, 0.025 * s], [0.035 * s, 0.085 * s], [0.016 * s, 0.12 * s], [0, 0.135 * s]], 8), matIron);
        roof.position.set(x, y + 0.195 * s, z);
        animGroup.add(base, glass, core, roof);
    };

    if (topTrimStyle === 'arched_lantern' || topTrimStyle === 'crowned_crest') {
        const archBaseY = L.wallH - 0.14;
        const outerPts = [];
        const innerPts = [];
        const segs = 12;
        for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const ang = Math.PI * (1 - t);
            const x = Math.cos(ang) * (L.gateOpenW * 0.5 + 0.04);
            const sinA = Math.sin(ang);
            outerPts.push([x, archBaseY + sinA * L.archRise, 0]);
            innerPts.push([x * 0.96, archBaseY - 0.09 + sinA * (L.archRise - 0.04), 0]);
        }
        const archOuter = markNamedPart(makeMesh('gate_arch_outer', makeTaperedTube(outerPts, 0.026, 20, 8, { profile: 'rect', aspect: 1.15 }), matIron));
        const archInner = makeMesh('gate_arch_inner', makeTaperedTube(innerPts, 0.018, 18, 8, { profile: 'rect', aspect: 1.1 }), matIron);
        animGroup.add(archOuter, archInner);

        for (let i = 2; i <= segs - 2; i += 2) {
            makeStrutBetween(`arch_strut_${i}`, outerPts[i], innerPts[i], 0.011, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup });
        }

        const ballFinialGeo = makeLatheProfile([
            [0, 0], [0.11, 0], [0.11, 0.03], [0.065, 0.055], [0.098, 0.11],
            [0.098, 0.17], [0.062, 0.22], [0.018, 0.25], [0, 0.26]
        ], 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const finial = makeMesh(`pier_finial_${tag}`, ballFinialGeo, topTrimStyle === 'crowned_crest' ? matBrass : matTrim);
            finial.position.set(sgn * L.pierX, L.wallH - 0.01, 0);
            animGroup.add(finial);
        }
        ballFinialGeo.dispose();

        if (topTrimStyle === 'arched_lantern') {
            const hangerTop = [0, archBaseY + L.archRise - 0.08, 0];
            const lanternTopY = archBaseY + L.archRise - 0.24;
            makeStrutBetween('arch_lantern_rod', hangerTop, [0, lanternTopY, 0], 0.012, matBrass, { embed: 0.015, radialSeg: 6, parent: animGroup });
            buildLanternAt('arch_lantern', 0, lanternTopY - 0.30, 0, 0.95);
        } else {
            const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0, 0.18], [0.13, 0.10], [0.11, -0.06], [0, -0.16], [-0.11, -0.06], [-0.13, 0.10]
            ], 0.044, 0.010, { axis: 'z', cornerRadius: 0.012 }));
            const crest = markNamedPart(makeMesh('gate_crest_shield', crestGeo, matBrass));
            crest.position.set(0, archBaseY + L.archRise + 0.02, 0);
            animGroup.add(crest);
            crestGeo.dispose();

            for (const sgn of [-1, 1]) {
                const tag = sgn < 0 ? 'l' : 'r';
                const armPtA = [sgn * L.pierX, L.wallH - 0.36, L.pierD * 0.5 - 0.02];
                const armPtB = [sgn * L.pierX, L.wallH - 0.30, L.pierD * 0.5 + 0.13];
                makeStrutBetween(`pier_sconce_arm_${tag}`, armPtA, armPtB, 0.014, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup });
                buildLanternAt(`pier_lantern_${tag}`, sgn * L.pierX, L.wallH - 0.32, L.pierD * 0.5 + 0.13, 0.72);
            }
        }
    } else {
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            buildLanternAt(`pier_cap_lamp_${tag}`, sgn * L.pierX, L.wallH - 0.01, 0, 0.85);
        }
    }

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.gateOpenW * 0.5 + 0.04, 0, 0.02], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    const stileW = 0.048;
    const stileGeo = makeRoundedBox(stileW, L.leafH, L.leafD, 0.008, 1, 2.5);
    const stileHinge = markNamedPart(makeMesh('gate_stile_hinge', stileGeo, matIron));
    stileHinge.position.set(stileW * 0.5 + 0.01, L.leafBotY + L.leafH * 0.5, 0);
    const stileLatch = makeMesh('gate_stile_latch', stileGeo, matIron);
    stileLatch.position.set(L.leafW - stileW * 0.5, L.leafBotY + L.leafH * 0.5, 0);
    doorOff.add(stileHinge, stileLatch);
    stileGeo.dispose();

    const innerSpanW = L.leafW - stileW * 2 - 0.01;
    const midX = 0.01 + stileW + innerSpanW * 0.5;
    const railGeo = makeRoundedBox(innerSpanW + 0.016, 0.044, L.leafD - 0.008, 0.006, 1, 2.5);
    const kickTopY = L.leafBotY + L.leafH * 0.30;
    for (const [ri, ry] of [[1, L.leafBotY + 0.022], [2, kickTopY], [3, L.leafBotY + L.leafH - 0.022]]) {
        const rail = makeMesh(`gate_rail_${ri}`, railGeo, matIron);
        rail.position.set(midX, ry, 0);
        doorOff.add(rail);
    }
    railGeo.dispose();

    const kickH = kickTopY - (L.leafBotY + 0.044);
    const kickPanel = markNamedPart(makeMesh('gate_kickplate', makeRecessedPanel(innerSpanW - 0.004, kickH, 0.026, 0.035, 0.012, 0.005, { face: '+z' }), matIron));
    kickPanel.position.set(midX, L.leafBotY + 0.044 + kickH * 0.5, 0);
    doorOff.add(kickPanel);

    const picketBotY = kickTopY + 0.01;
    const picketTopY = L.leafBotY + L.leafH + 0.08;
    const picketH = picketTopY - picketBotY;
    const rPicket = 0.012;
    const picketGeo = makeRoundedBox(rPicket * 2, picketH, rPicket * 2, 0.004, 1, 2.4);
    const spearGeo = makeLatheProfile([
        [0, 0], [0.016, 0], [0.014, 0.022], [0.028, 0.052], [0.012, 0.11], [0, 0.145]
    ], 8);

    for (let i = 0; i < picketCount; i++) {
        const frac = (i + 1) / (picketCount + 1);
        const px = 0.01 + stileW + frac * innerSpanW;
        const picket = makeMesh(`gate_picket_${i + 1}`, picketGeo, matIron);
        picket.position.set(px, picketBotY + picketH * 0.5, 0);
        const spear = makeMesh(`gate_spear_${i + 1}`, spearGeo, matBrass);
        spear.position.set(px, picketTopY - 0.01, 0);
        doorOff.add(picket, spear);
    }
    picketGeo.dispose();
    spearGeo.dispose();

    const rRing = Math.min(0.16, innerSpanW * 0.18);
    const ringGeo = new THREE.TorusGeometry(rRing, 0.013, 8, 20);
    const centerRing = makeMesh('gate_center_ring', ringGeo, matBrass);
    centerRing.position.set(midX, kickTopY + (L.leafBotY + L.leafH - kickTopY) * 0.5, 0);
    doorOff.add(centerRing);
    ringGeo.dispose();

    const latchY = L.leafBotY + L.leafH * 0.48;
    const latchEscutcheon = makeMesh('gate_latch_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.16, 0.056, 0.006, 1, 2.5)), matBrass);
    latchEscutcheon.position.set(L.leafW - stileW * 0.5, latchY, 0);
    doorOff.add(latchEscutcheon);

    const handleGeo = makeRoundedBox(0.11, 0.022, 0.022, 0.006, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const handle = makeMesh(`gate_handle_${tag}`, handleGeo, matBrass);
        handle.position.set(L.leafW - stileW * 0.5 - 0.04, latchY + 0.01, sgn * 0.046);
        doorOff.add(handle);
    }
    handleGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [L.pierX, pierShaftBotY + pierShaftH * 0.58, L.pierD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierGroups.l, { name: 'col_pier_left', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierGroups.r, { name: 'col_pier_right', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorOff, { name: 'col_gate_leaf', type: 'box', parentNode: doorOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}