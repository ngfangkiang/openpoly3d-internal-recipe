// Asset: wrought_filigree_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2m modular double-wing wrought-iron filigree gate with stone piers, scrollwork & hinge rig.

export const meta = {
    id: 'wrought_filigree_gate',
    name: 'Wrought Filigree Gate',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'double_wing_gate', 'night_lanterns'],
    sceneTags: ['gate', 'wrought_iron', 'filigree', 'fence', 'modular', 'estate', 'gothic', 'victorian'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'estate_obsidian', options: ['estate_obsidian', 'gilded_manor', 'verdigris_garden'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.0, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'scroll_arch', options: ['scroll_arch', 'lantern_piers', 'spear_crest'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Estate Scroll Arch', values: { colorway: 'estate_obsidian', accentColor: '', wallHeight: 2.6, topTrimStyle: 'scroll_arch', openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Garden Spear Gate', values: { colorway: 'verdigris_garden', accentColor: '', wallHeight: 2.2, topTrimStyle: 'spear_crest', openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Manor Lanterns', values: { colorway: 'gilded_manor', accentColor: '', wallHeight: 3.0, topTrimStyle: 'lantern_piers', openAmount: 0.6, nightMode: false } },
        night_or_state: { label: 'Midnight Lantern Gate', values: { colorway: 'estate_obsidian', accentColor: '#FF9E2C', wallHeight: 2.6, topTrimStyle: 'lantern_piers', openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Open Gilded Arch', values: { colorway: 'gilded_manor', accentColor: '#00E5FF', wallHeight: 2.8, topTrimStyle: 'scroll_arch', openAmount: 0.8, nightMode: false } }
    },
    relatedAssets: ['wrought_filigree_fence_2m', 'wrought_filigree_corner_pier', 'victorian_cast_iron_lamp', 'stone_garden_wall_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['estate_obsidian', 'gilded_manor', 'verdigris_garden'], 'estate_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.2, 3.0, 2.6);
    const topTrimStyle = pick(options.topTrimStyle, ['scroll_arch', 'lantern_piers', 'spear_crest'], 'scroll_arch');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        estate_obsidian: { stone: '#7D848E', trim: '#565E6A', iron: '#2B3038', brass: '#D4A24C', glass: '#A8D8EA', glow: '#FF9E2C' },
        gilded_manor: { stone: '#CBB89D', trim: '#998366', iron: '#30343C', brass: '#E3B448', glass: '#C6E7F5', glow: '#FFB347' },
        verdigris_garden: { stone: '#6B786E', trim: '#4A564D', iron: '#3E5C57', brass: '#B8864B', glass: '#A2E3D4', glow: '#4CE8B8' }
    };
    const pal = PALETTES[colorway] || PALETTES.estate_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        wallH: wallHeight,
        pierW: 0.28,
        pierD: 0.30,
        pierCenterX: 0.86,
        plinthH: 0.30,
        capH: 0.16,
        openW: 1.44,
        sillH: 0.06,
        sillD: 0.24,
        hingeX: 0.695,
        leafW: 0.678,
        leafBaseY: 0.09,
        leafOuterH: wallHeight - 0.56,
        leafInnerH: wallHeight - 0.24,
        stileThick: 0.036,
        railH: 0.034,
        kickH: 0.36,
        midRailY: 1.04,
        archRise: 0.48
    });

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matStoneTrim = makeMat('mat_gate_stone_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_gate_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_gate_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 22, w - 36, h - 44);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 58px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EST. 1894', w * 0.5, h * 0.52, w - 64);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.48, transparent: true });

    const matCrestDecal = makeCanvasDecal('mat_gate_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: '#252A32', primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.50 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.estate_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_stone_trim) matByName.mat_gate_stone_trim.color.set(p.trim);
        if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
        if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
        if (matByName.mat_gate_glass) matByName.mat_gate_glass.color.set(p.glass);
        if (matByName.mat_gate_glow) {
            matByName.mat_gate_glow.color.set(g);
            setDayEmissive(matByName.mat_gate_glow, g, 0.30);
            setNightEmissive(matByName.mat_gate_glow, g, 1.65);
        }
    });

    // 1. Threshold sill & flanking 2.000m grid-locked stone piers
    const sillMesh = markNamedPart(makeMesh('gate_threshold_sill', makeRoundedBox(L.openW + 0.02, L.sillH, L.sillD, 0.010, 1, 2.5), matStoneTrim));
    sillMesh.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sillMesh);

    const pierShaftH = L.wallH - L.capH;
    const pierShaftGeo = makeRoundedBox(L.pierW, pierShaftH, L.pierD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const pierPlinthGeo = makeRoundedBox(L.pierW - 0.008, L.plinthH, L.pierD + 0.044, 0.014, 1, 2.4);
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.008, L.capH, L.pierD + 0.064, 0.016, 1, 2.4));
    const pierPanelH = Math.max(0.70, pierShaftH - L.plinthH - 0.28);
    const pierPanelGeo = makeRecessedPanel(0.16, pierPanelH, 0.036, 0.028, 0.020, 0.006);
    const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.056, 0.052, 0.008, 1, 2.6));
    const knuckleGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.072, lodSeg(8, 6));
    const rivetGeo = new THREE.SphereGeometry(0.011, 6, 5);

    const pierMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.pierCenterX;
        const insetX = sgn * (L.pierCenterX - 0.004);

        const shaft = markNamedPart(makeMesh(`gate_pier_${tag}`, pierShaftGeo, matStone));
        shaft.position.set(px, pierShaftH * 0.5, 0);
        animGroup.add(shaft);
        pierMeshes[tag] = shaft;

        const plinth = makeMesh(`gate_pier_plinth_${tag}`, pierPlinthGeo, matStoneTrim);
        plinth.position.set(insetX, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const cap = markNamedPart(makeMesh(`gate_pier_cap_${tag}`, pierCapGeo, matStoneTrim));
        cap.position.set(insetX, L.wallH - L.capH * 0.5, 0);
        animGroup.add(cap);

        const panelY = L.plinthH + 0.14 + pierPanelH * 0.5;
        for (const zSgn of [1, -1]) {
            const pFace = makeMesh(`gate_pier_panel_${tag}_${zSgn > 0 ? 'f' : 'b'}`, pierPanelGeo, matStoneTrim);
            pFace.position.set(insetX, panelY, zSgn * (L.pierD * 0.5 + 0.006));
            if (zSgn < 0) pFace.rotation.y = Math.PI;
            animGroup.add(pFace);
        }

        const hingeYs = [L.leafBaseY + L.kickH + 0.06, L.leafBaseY + L.leafOuterH - 0.18];
        for (let hi = 0; hi < hingeYs.length; hi++) {
            const hy = hingeYs[hi];
            const strap = makeMesh(`pier_hinge_strap_${tag}_${hi + 1}`, hingeStrapGeo, matIron);
            strap.position.set(sgn * (L.hingeX + 0.036), hy, 0);
            animGroup.add(strap);

            const knuckle = makeMesh(`pier_hinge_knuckle_${tag}_${hi + 1}`, knuckleGeo, matBrass);
            knuckle.position.set(sgn * L.hingeX, hy, 0);
            animGroup.add(knuckle);

            for (const zSgn of [1, -1]) {
                const riv = makeMesh(`pier_hinge_rivet_${tag}_${hi + 1}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                riv.position.set(sgn * (L.hingeX + 0.048), hy, zSgn * 0.026);
                animGroup.add(riv);
            }
        }
    }
    pierShaftGeo.dispose();
    pierPlinthGeo.dispose();
    pierCapGeo.dispose();
    pierPanelGeo.dispose();
    hingeStrapGeo.dispose();
    knuckleGeo.dispose();

    // Asymmetric hero detail: estate brass plaque on front of left pier
    const plaqueHost = makeMesh('gate_estate_plaque_plate', makeRoundedBox(0.18, 0.09, 0.018, 0.005, 1, 2.5), matBrass);
    plaqueHost.position.set(-L.pierCenterX + 0.004, L.plinthH + 0.24, L.pierD * 0.5 + 0.022);
    animGroup.add(plaqueHost);
    mountSurfaceDecal('gate_estate_plaque_decal', plaqueHost, matPlaqueDecal, [0.16, 0.078], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: false
    });

    // 2. Shared spearhead finial geometry for gate pickets
    const spearPts = [
        [0, 0.115], [0.026, 0.055], [0.014, 0.030], [0.030, 0.016],
        [0.012, -0.006], [-0.012, -0.006], [-0.030, 0.016], [-0.014, 0.030], [-0.026, 0.055]
    ];
    const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spearPts, 0.016, 0.004, { axis: 'z', cornerRadius: 0.003 }));
    const picketGeo = new THREE.CylinderGeometry(0.011, 0.011, 1.0, lodSeg(8, 6));
    const collarGeo = makeRoundedBox(0.032, 0.022, 0.030, 0.005, 1, 2.4);
    const rosetteGeo = new THREE.TorusGeometry(0.052, 0.010, 6, lodSeg(12, 8));
    const ringHandleGeo = new THREE.TorusGeometry(0.052, 0.011, 6, lodSeg(12, 8));

    // Helper curve evaluator for sweeping top rail height from hinge (u=0) to center meeting stile (u=1)
    const evalTopRailY = (u) => {
        const s = u * u * (3 - 2 * u);
        return L.leafBaseY + L.leafOuterH + (L.leafInnerH - L.leafOuterH) * s;
    };

    // 3. Articulated Double Gate Leaves (door_l_pivot on -X, door_r_pivot on +X)
    const doorOffsets = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const dir = -sgn; // +1 for left leaf (-X -> 0), -1 for right leaf (+X -> 0)
        const maxRad = 1.48;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * L.hingeX, 0, 0], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: tag === 'l' ? { y: [-105, 0] } : { y: [0, 105] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
            rot: [0, sgn < 0 ? -openAmount * maxRad : openAmount * maxRad, 0]
        });
        doorOffsets[tag] = doorOff;

        // Outer hinge stile & taller center meeting stile
        const outerStile = markNamedPart(makeMesh(`gate_leaf_${tag}_outer_stile`, makeRoundedBox(L.stileThick, L.leafOuterH, L.stileThick, 0.006, 1, 2.5), matIron));
        outerStile.position.set(dir * (L.stileThick * 0.5), L.leafBaseY + L.leafOuterH * 0.5, 0);
        doorOff.add(outerStile);

        const innerStile = markNamedPart(makeMesh(`gate_leaf_${tag}_inner_stile`, makeRoundedBox(L.stileThick, L.leafInnerH, L.stileThick, 0.006, 1, 2.5), matIron));
        innerStile.position.set(dir * (L.leafW - L.stileThick * 0.5), L.leafBaseY + L.leafInnerH * 0.5, 0);
        doorOff.add(innerStile);

        // Horizontal bottom, kick-top, and mid lock rails
        const spanW = L.leafW - L.stileThick * 0.8;
        const spanMidX = dir * (L.leafW * 0.5);
        const railYs = [
            ['bot', L.leafBaseY + L.railH * 0.5],
            ['kick', L.leafBaseY + L.kickH],
            ['mid', L.midRailY]
        ];
        for (const [rKey, ry] of railYs) {
            const rail = makeMesh(`gate_leaf_${tag}_rail_${rKey}`, makeRoundedBox(spanW, L.railH, L.stileThick - 0.004, 0.006, 1, 2.5), matIron);
            rail.position.set(spanMidX, ry, 0);
            doorOff.add(rail);
        }

        // Solid recessed kick panel with brass medallion rosette
        const kickPanel = makeMesh(`gate_leaf_${tag}_kick_panel`, makeRoundedBox(spanW - 0.02, L.kickH - L.railH, 0.016, 0.004, 1, 2.4), matIron);
        kickPanel.position.set(spanMidX, L.leafBaseY + L.kickH * 0.5 + 0.006, 0);
        doorOff.add(kickPanel);

        const kickRosette = makeMesh(`gate_leaf_${tag}_kick_rosette`, rosetteGeo, matBrass);
        kickRosette.position.set(spanMidX, L.leafBaseY + L.kickH * 0.5 + 0.006, 0);
        doorOff.add(kickRosette);

        const kickBoss = makeMesh(`gate_leaf_${tag}_kick_boss`, new THREE.SphereGeometry(0.022, 8, 6), matBrass);
        kickBoss.position.set(spanMidX, L.leafBaseY + L.kickH * 0.5 + 0.006, 0);
        doorOff.add(kickBoss);

        // Sweeping S-curved top rail (makeTaperedTube)
        const topRailPts = [];
        for (let i = 0; i <= 8; i++) {
            const u = i / 8;
            topRailPts.push([dir * (L.stileThick * 0.5 + u * (L.leafW - L.stileThick)), evalTopRailY(u), 0]);
        }
        const topRailGeo = makeTaperedTube(topRailPts, 0.017, { tubularSeg: 14, radialSeg: 6, profile: 'rect', aspect: 1.05, capEnds: true });
        const topRail = markNamedPart(makeMesh(`gate_leaf_${tag}_top_rail`, topRailGeo, matIron));
        doorOff.add(topRail);

        // Secondary parallel frieze rail below sweeping top rail
        const friezePts = topRailPts.map(([x, y, z]) => [x, y - 0.16, z]);
        const friezeGeo = makeTaperedTube(friezePts, 0.011, { tubularSeg: 14, radialSeg: 6, profile: 'rect', capEnds: true });
        doorOff.add(makeMesh(`gate_leaf_${tag}_frieze_rail`, friezeGeo, matIron));

        // 4 vertical pickets + sculpted spearhead finials
        const picketUs = [0.20, 0.40, 0.60, 0.80];
        for (let pi = 0; pi < picketUs.length; pi++) {
            const u = picketUs[pi];
            const px = dir * (L.stileThick * 0.5 + u * (L.leafW - L.stileThick));
            const topY = evalTopRailY(u);
            const botY = L.leafBaseY + L.kickH;
            const pLen = topY - botY + 0.05;
            const picket = makeMesh(`gate_leaf_${tag}_picket_${pi + 1}`, picketGeo, matIron);
            picket.scale.set(1, pLen, 1);
            picket.position.set(px, botY + pLen * 0.5, 0);
            doorOff.add(picket);

            const spear = makeMesh(`gate_leaf_${tag}_spear_${pi + 1}`, spearGeo, topTrimStyle === 'spear_crest' ? matBrass : matIron);
            spear.position.set(px, topY + 0.05, 0);
            doorOff.add(spear);

            const pCollar = makeMesh(`gate_leaf_${tag}_picket_collar_${pi + 1}`, collarGeo, matBrass);
            pCollar.position.set(px, L.midRailY, 0);
            doorOff.add(pCollar);
        }

        // Tall finial on inner meeting stile
        const innerSpear = makeMesh(`gate_leaf_${tag}_inner_spear`, spearGeo, matBrass);
        innerSpear.scale.set(1.25, 1.35, 1.25);
        innerSpear.position.set(dir * (L.leafW - L.stileThick * 0.5), L.leafBaseY + L.leafInnerH + 0.02, 0);
        doorOff.add(innerSpear);

        // True 3D Wrought-Iron Filigree S-Scrolls & C-Scrolls in upper & lower bays
        const midYLo = L.leafBaseY + L.kickH + 0.04;
        const midYHi = L.midRailY - 0.04;
        const loScrollPts = [
            [dir * 0.10, midYLo + 0.08, 0],
            [dir * 0.18, midYLo + 0.02, 0],
            [dir * 0.30, (midYLo + midYHi) * 0.5, 0],
            [dir * 0.44, midYHi - 0.02, 0],
            [dir * 0.56, midYHi - 0.10, 0],
            [dir * 0.50, midYHi - 0.18, 0]
        ];
        doorOff.add(makeMesh(`gate_leaf_${tag}_scroll_lo_a`, makeTaperedTube(loScrollPts, 0.009, { tubularSeg: 14, radialSeg: 6, capEnds: true }), matIron));

        const loScrollMirrPts = loScrollPts.map(([x, y, z]) => [x, midYLo + midYHi - y, z]);
        doorOff.add(makeMesh(`gate_leaf_${tag}_scroll_lo_b`, makeTaperedTube(loScrollMirrPts, 0.009, { tubularSeg: 14, radialSeg: 6, capEnds: true }), matIron));

        const hiYLo = L.midRailY + 0.06;
        const hiYHi = evalTopRailY(0.5) - 0.20;
        const hiMidY = (hiYLo + hiYHi) * 0.5;
        const hiScrollPts = [
            [dir * 0.12, hiYLo + 0.10, 0],
            [dir * 0.24, hiYLo + 0.02, 0],
            [dir * 0.36, hiMidY, 0],
            [dir * 0.48, hiYHi - 0.02, 0],
            [dir * 0.58, hiYHi - 0.12, 0],
            [dir * 0.50, hiYHi - 0.20, 0]
        ];
        doorOff.add(makeMesh(`gate_leaf_${tag}_scroll_hi_a`, makeTaperedTube(hiScrollPts, 0.009, { tubularSeg: 14, radialSeg: 6, capEnds: true }), matIron));

        // Central filigree heart-scroll medallion on each leaf
        const heartPts = [
            [dir * 0.34, hiMidY - 0.14, 0],
            [dir * 0.22, hiMidY - 0.06, 0],
            [dir * 0.24, hiMidY + 0.09, 0],
            [dir * 0.34, hiMidY + 0.14, 0],
            [dir * 0.44, hiMidY + 0.09, 0],
            [dir * 0.46, hiMidY - 0.06, 0],
            [dir * 0.34, hiMidY - 0.14, 0]
        ];
        doorOff.add(makeMesh(`gate_leaf_${tag}_filigree_medallion`, makeTaperedTube(heartPts, 0.0085, { tubularSeg: 16, radialSeg: 6, closed: true }), matBrass));

        // Lockbox & drop-ring pull handles (front & back!)
        const lockX = dir * (L.leafW - 0.078);
        const lockBox = makeMesh(`gate_leaf_${tag}_lockbox`, makeRoundedBox(0.095, 0.16, 0.048, 0.008, 1, 2.5), matIron);
        lockBox.position.set(lockX, L.midRailY, 0);
        doorOff.add(lockBox);

        for (const zSgn of [1, -1]) {
            const handle = makeMesh(`gate_leaf_${tag}_ring_${zSgn > 0 ? 'f' : 'b'}`, ringHandleGeo, matBrass);
            handle.position.set(lockX, L.midRailY - 0.036, zSgn * 0.032);
            doorOff.add(handle);
        }

        if (tag === 'l') {
            const latchGem = makeMesh('gate_latch_gem', makeFaceted(new THREE.OctahedronGeometry(0.018, 0)), matGlow, false);
            latchGem.position.set(lockX, L.midRailY + 0.042, 0.028);
            doorOff.add(latchGem);
        }
    }
    spearGeo.dispose();
    picketGeo.dispose();
    collarGeo.dispose();
    rosetteGeo.dispose();
    ringHandleGeo.dispose();

    // 4. Top Trim Structural Variants (adds/removes major silhouette meshes)
    const urnProfile = [
        [0, 0.0], [0.068, 0.0], [0.068, 0.028], [0.042, 0.056],
        [0.072, 0.125], [0.064, 0.185], [0.032, 0.220], [0.016, 0.265], [0, 0.280]
    ];

    if (topTrimStyle === 'scroll_arch') {
        // Overhead twin wrought-iron arch spanning pier capitals
        const archPtsOuter = [];
        const archPtsInner = [];
        const archBaseY = L.wallH - 0.12;
        for (let i = 0; i <= 12; i++) {
            const t = i / 12;
            const ang = Math.PI * (1 - t);
            const x = Math.cos(ang) * 0.76;
            const yOff = Math.sin(ang) * L.archRise;
            archPtsOuter.push([x, archBaseY + yOff, 0]);
            archPtsInner.push([x * 0.94, archBaseY + yOff - 0.12, 0]);
        }
        const archOuter = markNamedPart(makeMesh('gate_overhead_arch_outer', makeTaperedTube(archPtsOuter, 0.020, { tubularSeg: 20, radialSeg: 6, profile: 'rect', capEnds: true }), matIron));
        const archInner = markNamedPart(makeMesh('gate_overhead_arch_inner', makeTaperedTube(archPtsInner, 0.014, { tubularSeg: 18, radialSeg: 6, profile: 'rect', capEnds: true }), matIron));
        animGroup.add(archOuter, archInner);

        // Arch filigree C-scrolls between outer & inner ribs
        const scrollRings = [-0.52, -0.28, 0.28, 0.52];
        const archScrollGeo = new THREE.TorusGeometry(0.052, 0.009, 6, lodSeg(10, 8));
        for (let i = 0; i < scrollRings.length; i++) {
            const rx = scrollRings[i];
            const sinV = Math.sqrt(Math.max(0.05, 1 - (rx / 0.76) * (rx / 0.76)));
            const ring = makeMesh(`gate_arch_scroll_${i + 1}`, archScrollGeo, matBrass);
            ring.position.set(rx, archBaseY + sinV * L.archRise - 0.06, 0);
            animGroup.add(ring);
        }
        archScrollGeo.dispose();

        // Central crest medallion with circular filigree decal (front & back) + glowing crest jewel
        const crestY = archBaseY + L.archRise - 0.04;
        const crestFrame = markNamedPart(makeMesh('gate_arch_crest_medallion', new THREE.CylinderGeometry(0.145, 0.145, 0.036, lodSeg(16, 10)), matBrass));
        crestFrame.rotation.x = Math.PI * 0.5;
        crestFrame.position.set(0, crestY, 0);
        animGroup.add(crestFrame);

        for (const zSgn of [1, -1]) {
            const crestFace = makeMesh(`gate_arch_crest_face_${zSgn > 0 ? 'f' : 'b'}`, new THREE.CylinderGeometry(0.122, 0.122, 0.008, lodSeg(16, 10)), matCrestDecal);
            crestFace.rotation.x = Math.PI * 0.5;
            crestFace.position.set(0, crestY, zSgn * 0.019);
            animGroup.add(crestFace);
        }

        const crestFinial = makeMesh('gate_arch_crest_finial', makeFaceted(new THREE.OctahedronGeometry(0.045, 0)), matGlow, false);
        crestFinial.scale.set(0.75, 1.45, 0.75);
        crestFinial.position.set(0, crestY + 0.19, 0);
        animGroup.add(crestFinial);

        // Sculpted stone urn finials atop both piers
        const urnGeo = makeLatheProfile(urnProfile, lodSeg(14, 10));
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const urn = markNamedPart(makeMesh(`gate_pier_urn_${tag}`, urnGeo, matStoneTrim));
            urn.position.set(sgn * (L.pierCenterX - 0.004), L.wallH - 0.01, 0);
            animGroup.add(urn);
        }
        urnGeo.dispose();
    } else if (topTrimStyle === 'lantern_piers') {
        // Twin Victorian wrought-iron & glass post lanterns on pier caps
        const lanternBaseGeo = makeLatheProfile([[0, 0], [0.088, 0], [0.074, 0.04], [0.045, 0.09], [0.066, 0.12], [0, 0.12]], lodSeg(10, 6));
        const lanternRoofGeo = makeLatheProfile([[0, 0], [0.115, 0], [0.082, 0.055], [0.036, 0.115], [0.018, 0.155], [0, 0.175]], lodSeg(8, 6));
        const lanternGlassGeo = new THREE.CylinderGeometry(0.082, 0.062, 0.22, 6);
        const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.042, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const lx = sgn * (L.pierCenterX - 0.004);
            const ly = L.wallH - 0.008;

            const lBase = markNamedPart(makeMesh(`pier_lantern_base_${tag}`, lanternBaseGeo, matIron));
            lBase.position.set(lx, ly, 0);
            animGroup.add(lBase);

            const lGlass = makeMesh(`pier_lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
            lGlass.position.set(lx, ly + 0.22, 0);
            animGroup.add(lGlass);

            const lCore = markNamedPart(makeMesh(`pier_lantern_core_${tag}`, lanternCoreGeo, matGlow, false));
            lCore.scale.set(0.85, 1.35, 0.85);
            lCore.position.set(lx, ly + 0.21, 0);
            animGroup.add(lCore);

            const lRoof = makeMesh(`pier_lantern_roof_${tag}`, lanternRoofGeo, matIron);
            lRoof.position.set(lx, ly + 0.325, 0);
            animGroup.add(lRoof);

            for (let ci = 0; ci < 4; ci++) {
                const a = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
                makeStrutBetween(
                    `pier_lantern_rib_${tag}_${ci + 1}`,
                    [lx + Math.cos(a) * 0.066, ly + 0.11, Math.sin(a) * 0.066],
                    [lx + Math.cos(a) * 0.092, ly + 0.33, Math.sin(a) * 0.092],
                    0.008, matBrass, { embed: 0.012, radialSeg: 5, parent: animGroup }
                );
            }
        }
        lanternBaseGeo.dispose();
        lanternRoofGeo.dispose();
        lanternGlassGeo.dispose();
        lanternCoreGeo.dispose();

        // Low transom filigree tie-bar between piers
        const tieBar = markNamedPart(makeMesh('gate_transom_tiebar', makeRoundedBox(L.openW + 0.06, 0.042, 0.036, 0.006, 1, 2.5), matIron));
        tieBar.position.set(0, L.wallH - 0.08, 0);
        animGroup.add(tieBar);

        const tieCrest = makeMesh('gate_transom_crest', new THREE.TorusGeometry(0.085, 0.012, 6, lodSeg(12, 8)), matBrass);
        tieCrest.position.set(0, L.wallH - 0.08, 0);
        animGroup.add(tieCrest);
    } else {
        // 'spear_crest': Open-sky grand estate gate with stepped pyramid caps & forged iron finials
        const pyrGeo = makeFaceted(new THREE.ConeGeometry(0.145, 0.14, 4));
        const finialBaseGeo = makeLatheProfile([[0, 0], [0.038, 0], [0.022, 0.05], [0.030, 0.12], [0.014, 0.21], [0, 0.25]], lodSeg(10, 6));
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const px = sgn * (L.pierCenterX - 0.004);
            const pyr = markNamedPart(makeMesh(`gate_pier_pyramid_${tag}`, pyrGeo, matStoneTrim));
            pyr.rotation.y = Math.PI * 0.25;
            pyr.position.set(px, L.wallH + 0.06, 0);
            animGroup.add(pyr);

            const fin = markNamedPart(makeMesh(`gate_pier_finial_${tag}`, finialBaseGeo, matBrass));
            fin.position.set(px, L.wallH + 0.11, 0);
            animGroup.add(fin);
        }
        pyrGeo.dispose();
        finialBaseGeo.dispose();
    }

    rivetGeo.dispose();

    // 5. Standard modular_2m_kit & hinge_mechanism sockets + analytical colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.sillH, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider(pierMeshes.l, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes.r, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorOffsets.l, { name: 'col_door_l', type: 'box', parentNode: doorOffsets.l, layer: 'mechanism' });
    addAutoCollider(doorOffsets.r, { name: 'col_door_r', type: 'box', parentNode: doorOffsets.r, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}