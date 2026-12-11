// Asset: iron_courtyard_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2m modular wrought-iron double courtyard gate with chiseled stone piers, arched scrollwork, and night lanterns.

export const meta = {
    id: 'iron_courtyard_gate',
    name: 'Iron Courtyard Gate',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'double_hinge', 'night_lantern'],
    sceneTags: ['fence', 'gate', 'iron', 'courtyard', 'modular', 'manor', 'boundary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'manor_iron', options: ['manor_iron', 'verdigris_estate', 'gilded_palace'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.4, min: 2.0, max: 2.8, step: 0.2 },
        picketRows: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'lantern_arch', options: ['lantern_arch', 'spear_crest', 'open_piers'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Manor Archway Gate',
            values: { colorway: 'manor_iron', accentColor: '', wallHeight: 2.4, picketRows: 4, topTrimStyle: 'lantern_arch', openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Open-Pier Gate',
            values: { colorway: 'manor_iron', accentColor: '', wallHeight: 2.0, picketRows: 3, topTrimStyle: 'open_piers', openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Gilded Open Gate',
            values: { colorway: 'gilded_palace', accentColor: '', wallHeight: 2.8, picketRows: 5, topTrimStyle: 'lantern_arch', openAmount: 0.7, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Night Gate',
            values: { colorway: 'manor_iron', accentColor: '#FF9E2C', wallHeight: 2.4, picketRows: 4, topTrimStyle: 'spear_crest', openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Verdigris Estate Gate',
            values: { colorway: 'verdigris_estate', accentColor: '#58D68D', wallHeight: 2.6, picketRows: 3, topTrimStyle: 'spear_crest', openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['wrought_iron_fence_panel', 'stone_courtyard_corner_pillar', 'cast_iron_garden_lamp', 'manor_hedge_wall_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['manor_iron', 'verdigris_estate', 'gilded_palace'], 'manor_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.0, 2.8, 2.4);
    const picketRows = clampInt(options.picketRows, 3, 5, 4);
    const topTrimStyle = pick(options.topTrimStyle, ['lantern_arch', 'spear_crest', 'open_piers'], 'lantern_arch');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, picketRows, topTrimStyle, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        manor_iron: {
            stone: '#7B828C',
            stoneTrim: '#5B626D',
            iron: '#2E343D',
            brass: '#D4A24C',
            glass: '#B8E0F2',
            lamp: '#FF9E2C',
            crestBg: '#232830'
        },
        verdigris_estate: {
            stone: '#8B9086',
            stoneTrim: '#636B62',
            iron: '#364F4B',
            brass: '#B89B5E',
            glass: '#C6EFE6',
            lamp: '#58D68D',
            crestBg: '#263835'
        },
        gilded_palace: {
            stone: '#D2C5B0',
            stoneTrim: '#A99981',
            iron: '#262930',
            brass: '#E2B44B',
            glass: '#D6EEFA',
            lamp: '#FFB84D',
            crestBg: '#2A231A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.manor_iron;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        pierW: 0.34,
        pierD: 0.36,
        plinthH: 0.36,
        capH: 0.16,
        openingW: 1.32,
        hingeX: 0.625,
        leafGapHalf: 0.015,
        leafW: 0.61,
        gateBotY: 0.09,
        kickH: 0.36,
        midRailY: 0.96,
        gateOuterH: wallHeight - 0.42,
        gateInnerH: wallHeight - 0.18,
        archPeakY: wallHeight + 0.56,
        frameThick: 0.044,
        railThick: 0.032,
        rPicket: 0.012,
        rArch: 0.018,
        picketCount: picketRows,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matStoneTrim = makeMat('mat_gate_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        microTexture: true, microKind: 'metal'
    });
    const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matLampCore = makeMat('mat_gate_lamp_core', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.05,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('mat_gate_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5'
        });
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.42 });

    const decalPlaqueMat = makeCanvasDecal('mat_gate_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 74px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO. 18', w * 0.5, h * 0.52, w - 48);
    }, { width: 256, height: 128, transparent: false, roughness: 0.42, metalness: 0.36 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.manor_iron;
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_stone_trim) matByName.mat_gate_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
        if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
        if (matByName.mat_gate_glass) matByName.mat_gate_glass.color.set(p.glass);
        if (matByName.mat_gate_lamp_core) {
            matByName.mat_gate_lamp_core.color.set(lHex);
            setDayEmissive(matByName.mat_gate_lamp_core, lHex, 0.25);
            setNightEmissive(matByName.mat_gate_lamp_core, lHex, 1.65);
        }
    });

    // --- 1. Stone Threshold & 2.000m Grid-Locked Masonry Piers ---
    const threshold = markNamedPart(makeMesh(
        'gate_stone_threshold',
        makeRoundedBox(L.openingW - 0.012, 0.044, L.pierD + 0.04, 0.012, 2, L.smoothness),
        matStoneTrim
    ));
    threshold.position.set(0, 0.022, 0);
    animGroup.add(threshold);

    const stopPin = makeMesh(
        'gate_center_stop',
        bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.032, 0.06, 0.008, 1, 2.6)),
        matIron
    );
    stopPin.position.set(0, 0.056, -0.02);
    animGroup.add(stopPin);

    const pierShaftH = L.wallH - L.plinthH - L.capH;
    const pierPlinthGeo = makeRoundedBox(L.pierW, L.plinthH, L.pierD + 0.06, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const pierShaftGeo = makeRoundedBox(L.pierW, pierShaftH, L.pierD, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const pierNeckGeo = makeRoundedBox(L.pierW - 0.012, 0.055, L.pierD + 0.045, 0.010, 1, 2.6);
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.008, L.capH - 0.055, L.pierD + 0.08, 0.014, 1, 2.5));
    const ashlarGeo = makeRoundedBox(0.18, 0.11, 0.018, 0.006, 1, 2.5);
    const pierNodes = {};

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - L.pierW * 0.5);

        const plinth = markNamedPart(makeMesh(`pier_plinth_${tag}`, pierPlinthGeo, matStoneTrim));
        plinth.position.set(px, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const shaft = markNamedPart(makeMesh(`pier_shaft_${tag}`, pierShaftGeo, matStone));
        shaft.position.set(px, L.plinthH + pierShaftH * 0.5, 0);
        animGroup.add(shaft);
        pierNodes[tag] = shaft;

        const neck = makeMesh(`pier_neck_${tag}`, pierNeckGeo, matStoneTrim);
        neck.position.set(px, L.plinthH + pierShaftH + 0.0275, 0);
        animGroup.add(neck);

        const cap = markNamedPart(makeMesh(`pier_cap_${tag}`, pierCapGeo, matStoneTrim));
        cap.position.set(px, L.wallH - (L.capH - 0.055) * 0.5, 0);
        animGroup.add(cap);

        const ashlarRows = [
            [px - sgn * 0.03, L.plinthH + pierShaftH * 0.26, L.pierD * 0.5 + 0.006],
            [px + sgn * 0.02, L.plinthH + pierShaftH * 0.68, L.pierD * 0.5 + 0.006],
            [px - sgn * 0.02, L.plinthH + pierShaftH * 0.44, -(L.pierD * 0.5 + 0.006)]
        ];
        for (let ai = 0; ai < ashlarRows.length; ai++) {
            const block = makeMesh(`pier_ashlar_${tag}_${ai + 1}`, ashlarGeo, matStoneTrim);
            block.position.set(ashlarRows[ai][0], ashlarRows[ai][1], ashlarRows[ai][2]);
            animGroup.add(block);
        }

        const tieRing = makeMesh(`pier_ring_${tag}`, new THREE.TorusGeometry(0.042, 0.009, 6, 12), matBrass);
        tieRing.position.set(px, L.plinthH + 0.46, -(L.pierD * 0.5 + 0.018));
        animGroup.add(tieRing);
    }

    pierPlinthGeo.dispose();
    pierShaftGeo.dispose();
    pierNeckGeo.dispose();
    pierCapGeo.dispose();
    ashlarGeo.dispose();

    const plaqueBase = markNamedPart(makeMesh(
        'pier_estate_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.10, 0.018, 0.005, 1, 2.6)),
        matBrass
    ));
    plaqueBase.position.set(-(L.wallW * 0.5 - L.pierW * 0.5), L.plinthH + pierShaftH * 0.52, L.pierD * 0.5 + 0.008);
    animGroup.add(plaqueBase);
    mountSurfaceDecal('pier_plaque_text', plaqueBase, decalPlaqueMat, [0.184, 0.086], { face: '+z', surfaceOffset: 0.0045 });

    // --- 2. Double-Leaf Hinged Wrought-Iron Gate Assemblies ---
    const spearPts = [[0, 0.095], [0.028, 0.022], [0.014, -0.026], [-0.014, -0.026], [-0.028, 0.022]];
    const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spearPts, 0.014, 0.004, { axis: 'z', cornerRadius: 0.003 }));
    const rivetGeo = new THREE.SphereGeometry(0.013, 8, 6);
    const knobGeo = makeLatheProfile([[0, 0], [0.014, 0], [0.014, 0.018], [0.024, 0.028], [0.024, 0.044], [0.012, 0.056], [0, 0.058]], 10);
    const doorOffsets = {};

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const dir = -sgn;
        const hingePos = [sgn * L.hingeX, 0, -0.02];
        const openRad = sgn > 0 ? -openAmount * 1.48 : openAmount * 1.48;
        const limitsY = sgn > 0 ? [-105, 0] : [0, 105];

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, hingePos, {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openRad, 0] });
        doorOffsets[tag] = doorOff;

        const hingePinYs = [L.gateBotY + 0.24, L.gateOuterH - 0.24];
        for (let hi = 0; hi < hingePinYs.length; hi++) {
            const hy = hingePinYs[hi];
            makeStrutBetween(
                `hinge_anchor_${tag}_${hi + 1}`,
                [sgn * (L.openingW * 0.5 + 0.03), hy, -0.02],
                [sgn * L.hingeX, hy, -0.02],
                [0.016, 0.016], matIron, { embed: 0.012, radialSeg: 8, parent: animGroup }
            );
            const knuckle = makeMesh(
                `hinge_knuckle_${tag}_${hi + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.095, 0.054, 0.012, 1, 2.4)),
                matBrass
            );
            knuckle.position.set(0, hy, 0);
            doorOff.add(knuckle);
        }

        const outerStileH = L.gateOuterH - L.gateBotY;
        const outerStile = markNamedPart(makeMesh(
            `gate_outer_stile_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, outerStileH, L.frameThick, 0.008, 1, 2.6)),
            matIron
        ));
        outerStile.position.set(dir * (L.frameThick * 0.5), L.gateBotY + outerStileH * 0.5, 0);
        doorOff.add(outerStile);

        const innerStileH = L.gateInnerH - L.gateBotY;
        const innerStile = markNamedPart(makeMesh(
            `gate_inner_stile_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, innerStileH, L.frameThick, 0.008, 1, 2.6)),
            matIron
        ));
        innerStile.position.set(dir * (L.leafW - L.frameThick * 0.5), L.gateBotY + innerStileH * 0.5, 0);
        doorOff.add(innerStile);

        const innerSpanW = L.leafW - L.frameThick * 2 + 0.012;
        const midX = dir * (L.leafW * 0.5);

        const botRail = makeMesh(
            `gate_bot_rail_${tag}`,
            makeRoundedBox(innerSpanW, 0.042, L.railThick, 0.006, 1, 2.6),
            matIron
        );
        botRail.position.set(midX, L.gateBotY + 0.021, 0);
        doorOff.add(botRail);

        const kickPanel = markNamedPart(makeMesh(
            `gate_kick_panel_${tag}`,
            makeRecessedPanel(innerSpanW, L.kickH, L.railThick + 0.006, 0.036, 0.012, 0.005, { face: '+z' }),
            matIron
        ));
        kickPanel.position.set(midX, L.gateBotY + 0.042 + L.kickH * 0.5, 0);
        doorOff.add(kickPanel);

        for (const [rx, ry] of [[-innerSpanW * 0.38, 0.14], [innerSpanW * 0.38, 0.14], [-innerSpanW * 0.38, 0.36], [innerSpanW * 0.38, 0.36]]) {
            const rv = makeMesh(`gate_rivet_${tag}`, rivetGeo, matBrass);
            rv.position.set(midX + rx, L.gateBotY + ry, L.railThick * 0.5 + 0.005);
            doorOff.add(rv);
        }

        const midRail = makeMesh(
            `gate_mid_rail_${tag}`,
            makeRoundedBox(innerSpanW, 0.038, L.railThick, 0.006, 1, 2.6),
            matIron
        );
        midRail.position.set(midX, L.midRailY, 0);
        doorOff.add(midRail);

        const friezeRailY = L.midRailY + 0.24;
        const friezeRail = makeMesh(
            `gate_frieze_rail_${tag}`,
            makeRoundedBox(innerSpanW, 0.030, L.railThick, 0.006, 1, 2.6),
            matIron
        );
        friezeRail.position.set(midX, friezeRailY, 0);
        doorOff.add(friezeRail);

        const topCurvePts = [];
        for (let ci = 0; ci <= 6; ci++) {
            const t = ci / 6;
            const cx = dir * (L.frameThick * 0.5 + t * (L.leafW - L.frameThick));
            const cy = L.gateOuterH + (L.gateInnerH - L.gateOuterH) * Math.sin(t * Math.PI * 0.5);
            topCurvePts.push([cx, cy, 0]);
        }
        const topRail = markNamedPart(makeMesh(
            `gate_top_rail_${tag}`,
            makeTaperedTube(topCurvePts, 0.017, 14, 8, { profile: 'rect', squareness: 0.75 }),
            matIron
        ));
        doorOff.add(topRail);

        const picketStartY = L.gateBotY + 0.042 + L.kickH - 0.01;
        for (let pi = 0; pi < L.picketCount; pi++) {
            const u = (pi + 1) / (L.picketCount + 1);
            const pxLocal = dir * (L.frameThick + u * (L.leafW - L.frameThick * 2));
            const topY = L.gateOuterH + (L.gateInnerH - L.gateOuterH) * Math.sin(u * Math.PI * 0.5);
            const pLen = topY - picketStartY;

            const picket = makeMesh(
                `gate_picket_${tag}_${pi + 1}`,
                makeRoundedBox(L.rPicket * 2, pLen, L.rPicket * 2, 0.004, 1, 2.4),
                matIron
            );
            picket.position.set(pxLocal, picketStartY + pLen * 0.5, 0);
            doorOff.add(picket);

            const spear = makeMesh(`gate_spear_${tag}_${pi + 1}`, spearGeo, matBrass);
            spear.position.set(pxLocal, topY + 0.042, 0);
            doorOff.add(spear);
        }

        const scrollR = 0.072;
        for (let si = 0; si < 2; si++) {
            const su = si === 0 ? 0.30 : 0.70;
            const sx = dir * (L.frameThick + su * (L.leafW - L.frameThick * 2));
            const scrollPts = [];
            for (let k = 0; k <= 8; k++) {
                const ang = (k / 8) * Math.PI * 1.65;
                const rad = scrollR * (1 - k * 0.055);
                scrollPts.push([sx + Math.cos(ang) * rad, L.midRailY + 0.12 + Math.sin(ang) * rad, 0]);
            }
            const scroll = makeMesh(
                `gate_scroll_${tag}_${si + 1}`,
                makeTaperedTube(scrollPts, 0.009, 10, 6),
                matIron
            );
            doorOff.add(scroll);
        }

        const latchPlate = makeMesh(
            `gate_latch_plate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.19, L.frameThick + 0.016, 0.007, 1, 2.6)),
            matBrass
        );
        latchPlate.position.set(dir * (L.leafW - L.frameThick * 0.55), L.midRailY, 0);
        doorOff.add(latchPlate);

        for (const zSgn of [1, -1]) {
            const pullKnob = makeMesh(`gate_pull_${tag}_${zSgn > 0 ? 'f' : 'b'}`, knobGeo, matBrass);
            pullKnob.rotation.x = zSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            pullKnob.position.set(dir * (L.leafW - L.frameThick * 0.55), L.midRailY, zSgn * (L.frameThick * 0.5 + 0.004));
            doorOff.add(pullKnob);
        }

        if (sgn > 0) {
            const crestDisc = markNamedPart(makeMesh(
                'gate_heraldic_crest',
                makeLatheProfile([[0, -0.014], [0.115, -0.014], [0.122, 0], [0.115, 0.014], [0, 0.014]], 16),
                matIron
            ));
            crestDisc.rotation.x = Math.PI * 0.5;
            crestDisc.position.set(midX, L.midRailY + 0.56, 0.018);
            doorOff.add(crestDisc);
            mountSurfaceDecal('gate_crest_emblem', crestDisc, decalCrestMat, [0.19, 0.19], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });

            const dropBolt = makeMesh(
                'gate_rear_drop_bolt',
                makeRoundedBox(0.022, 0.34, 0.022, 0.005, 1, 2.4),
                matBrass
            );
            dropBolt.position.set(dir * (L.leafW - L.frameThick * 0.55), L.gateBotY + 0.24, -(L.frameThick * 0.5 + 0.014));
            doorOff.add(dropBolt);
        }
    }

    spearGeo.dispose();
    rivetGeo.dispose();
    knobGeo.dispose();

    // --- 3. Top Trim Variations (Lantern Arch / Spear Crest / Open Piers) ---
    const buildLantern = (name, host, posXYZ, sL) => {
        const base = makeMesh(`${name}_base`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * sL, 0.04 * sL, 0.14 * sL, 0.008 * sL, 1, 2.5)), matIron);
        base.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
        host.add(base);

        const glass = makeMesh(`${name}_glass`, makeRoundedBox(0.11 * sL, 0.17 * sL, 0.11 * sL, 0.012 * sL, 1, 2.4), matGlass, false);
        glass.position.set(posXYZ[0], posXYZ[1] + 0.105 * sL, posXYZ[2]);
        host.add(glass);

        const core = markNamedPart(makeMesh(`${name}_flame`, makeFaceted(new THREE.OctahedronGeometry(0.036 * sL, 0)), matLampCore, false));
        core.position.set(posXYZ[0], posXYZ[1] + 0.105 * sL, posXYZ[2]);
        host.add(core);

        const roof = makeMesh(
            `${name}_roof`,
            makeLatheProfile([[0, 0], [0.115 * sL, 0], [0.095 * sL, 0.035 * sL], [0.032 * sL, 0.10 * sL], [0, 0.135 * sL]], 8),
            matIron
        );
        roof.position.set(posXYZ[0], posXYZ[1] + 0.185 * sL, posXYZ[2]);
        host.add(roof);
    };

    if (topTrimStyle === 'lantern_arch') {
        const archPtsOuter = [];
        const archPtsInner = [];
        const spanX = L.wallW * 0.5 - L.pierW * 0.5;
        for (let ai = 0; ai <= 12; ai++) {
            const u = ai / 12;
            const ang = Math.PI * u;
            const ax = -Math.cos(ang) * spanX;
            const rise = Math.sin(ang);
            archPtsOuter.push([ax, L.wallH - 0.02 + rise * (L.archPeakY - L.wallH), 0]);
            archPtsInner.push([ax * 0.88, L.wallH - 0.02 + rise * (L.archPeakY - L.wallH - 0.14), 0]);
        }
        const archOuter = markNamedPart(makeMesh('gate_arch_outer', makeTaperedTube(archPtsOuter, L.rArch, 20, 8), matIron));
        const archInner = markNamedPart(makeMesh('gate_arch_inner', makeTaperedTube(archPtsInner, L.rArch * 0.75, 18, 8), matIron));
        animGroup.add(archOuter, archInner);

        for (let ri = 1; ri <= 5; ri++) {
            const idx = ri * 2;
            makeStrutBetween(`arch_rung_${ri}`, archPtsInner[idx], archPtsOuter[idx], [0.010, 0.010], matBrass, { embed: 0.008, radialSeg: 6, parent: animGroup });
        }

        const archFinial = makeMesh(
            'gate_arch_finial',
            makeLatheProfile([[0, 0], [0.038, 0], [0.024, 0.055], [0.036, 0.095], [0.014, 0.175], [0, 0.21]], 10),
            matBrass
        );
        archFinial.position.set(0, L.archPeakY - 0.01, 0);
        animGroup.add(archFinial);

        makeStrutBetween('center_lantern_stem', [0, L.archPeakY - 0.14, 0], [0, L.archPeakY - 0.34, 0], [0.010, 0.010], matIron, { embed: 0.01, radialSeg: 6, parent: animGroup });
        buildLantern('arch_center_lantern', animGroup, [0, L.archPeakY - 0.53, 0], 1.0);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            buildLantern(`pier_top_lantern_${tag}`, animGroup, [sgn * spanX, L.wallH + 0.015, 0], 0.92);
        }
    } else if (topTrimStyle === 'spear_crest') {
        const urnGeo = makeLatheProfile([
            [0, 0], [0.105, 0], [0.105, 0.035], [0.055, 0.075],
            [0.095, 0.165], [0.078, 0.235], [0.042, 0.275], [0.052, 0.31], [0, 0.34]
        ], 14);
        const spanX = L.wallW * 0.5 - L.pierW * 0.5;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const urn = markNamedPart(makeMesh(`pier_finial_urn_${tag}`, urnGeo, matStoneTrim));
            urn.position.set(sgn * spanX, L.wallH, 0);
            animGroup.add(urn);

            makeStrutBetween(
                `wall_lantern_arm_${tag}`,
                [sgn * spanX, L.wallH - 0.52, L.pierD * 0.5 - 0.02],
                [sgn * spanX, L.wallH - 0.48, L.pierD * 0.5 + 0.13],
                [0.012, 0.012], matIron, { embed: 0.01, radialSeg: 6, parent: animGroup }
            );
            buildLantern(`pier_sconce_lantern_${tag}`, animGroup, [sgn * spanX, L.wallH - 0.47, L.pierD * 0.5 + 0.13], 0.82);
        }
        urnGeo.dispose();
    } else {
        const capStepGeo = makeRoundedBox(L.pierW - 0.068, 0.064, L.pierD - 0.02, 0.012, 1, 2.5);
        const capBallGeo = makeLatheProfile([[0, 0], [0.058, 0], [0.076, 0.052], [0.064, 0.108], [0, 0.132]], 12);
        const spanX = L.wallW * 0.5 - L.pierW * 0.5;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const stepCap = makeMesh(`pier_cap_tier_${tag}`, capStepGeo, matStoneTrim);
            stepCap.position.set(sgn * spanX, L.wallH + 0.032, 0);
            const orb = markNamedPart(makeMesh(`pier_cap_orb_${tag}`, capBallGeo, matStone));
            orb.position.set(sgn * spanX, L.wallH + 0.064, 0);
            animGroup.add(stepCap, orb);
        }
        capStepGeo.dispose();
        capBallGeo.dispose();
    }

    // --- 4. Modular 2m Snap Sockets & Analytical Colliders ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });

    addAutoCollider(pierNodes.l, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierNodes.r, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorOffsets.l, { name: 'col_gate_leaf_l', type: 'box', parentNode: doorOffsets.l, layer: 'mechanism' });
    addAutoCollider(doorOffsets.r, { name: 'col_gate_leaf_r', type: 'box', parentNode: doorOffsets.r, layer: 'mechanism' });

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