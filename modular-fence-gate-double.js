// Asset: modular_fence_gate_double | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m grid-locked) | Rig: hinge_mechanism (door_l_pivot, door_r_pivot)
// Dual wrought-iron estate gate leaves with stone masonry piers, arched top rails, lanterns & spear crest.

export const meta = {
    id: 'modular_fence_gate_double',
    name: 'Modular Double Fence Gate',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['fence', 'gate', 'double_gate', 'boundary', 'modular', 'wrought_iron', 'stone_pillar'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'estate_iron', options: ['estate_iron', 'garden_bronze', 'manor_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gateHeight: { type: 'number', group: 'proportion', default: 2.1, min: 1.7, max: 2.5, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'lantern_finials', options: ['lantern_finials', 'spear_crest', 'minimal_cap'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Estate Lantern Gate', values: { colorway: 'estate_iron', accentColor: '', gateHeight: 2.1, topTrimStyle: 'lantern_finials', openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Minimal Gate', values: { colorway: 'manor_slate', accentColor: '', gateHeight: 1.7, topTrimStyle: 'minimal_cap', openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Spear Arch Gate', values: { colorway: 'garden_bronze', accentColor: '', gateHeight: 2.5, topTrimStyle: 'spear_crest', openAmount: 0.7, nightMode: false } },
        night_or_state: { label: 'Lit Estate Night', values: { colorway: 'estate_iron', accentColor: '#FF9E2C', gateHeight: 2.3, topTrimStyle: 'lantern_finials', openAmount: 0.35, nightMode: true } },
        alt_silhouette: { label: 'Slate Spear Crest', values: { colorway: 'manor_slate', accentColor: '#00E5FF', gateHeight: 1.9, topTrimStyle: 'spear_crest', openAmount: 0.5, nightMode: false } }
    },
    relatedAssets: ['modular_fence_straight_2m', 'modular_fence_corner_pillar', 'modular_fence_wall_low', 'estate_stone_gatehouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['estate_iron', 'garden_bronze', 'manor_slate'], 'estate_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gateHeight = clamp(options.gateHeight, 1.7, 2.5, 2.1);
    const topTrimStyle = pick(options.topTrimStyle, ['lantern_finials', 'spear_crest', 'minimal_cap'], 'lantern_finials');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, gateHeight, topTrimStyle, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        estate_iron: { stone: '#8B8F96', trim: '#636870', iron: '#2F353E', brass: '#D4A24C', glass: '#B8E0F2', glow: '#FF9E2C' },
        garden_bronze: { stone: '#B9A58C', trim: '#8A7860', iron: '#3A342E', brass: '#C69246', glass: '#D8ECD8', glow: '#FFB84D' },
        manor_slate: { stone: '#5F6975', trim: '#434B56', iron: '#262C34', brass: '#B8C4D0', glass: '#A2D2EE', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.estate_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasLanterns = topTrimStyle === 'lantern_finials';
    const hasSpearCrest = topTrimStyle === 'spear_crest';
    const pillarW = 0.28;
    const pillarD = 0.32;
    const openingW = 2.0 - pillarW * 2;
    const pillarH = gateHeight + 0.14;
    const wallH = pillarH + (hasLanterns ? 0.38 : hasSpearCrest ? 0.44 : 0.14);

    const L = strictLayout({
        wallW: 2.0,
        wallH,
        pillarW,
        pillarD,
        pillarH,
        pierX: 1.0 - pillarW * 0.5,
        openingW,
        plinthH: 0.30,
        capH: 0.11,
        sillH: 0.055,
        hingeX: openingW * 0.5 - 0.032,
        hingeZ: 0.075,
        leafW: openingW * 0.5 - 0.044,
        leafBaseY: 0.085,
        leafEdgeH: gateHeight - 0.22,
        leafCenterH: gateHeight + 0.04,
        kickH: 0.40,
        midRailY: gateHeight * 0.52,
        rPicket: 0.014,
        rStile: 0.022,
        rRing: 0.068,
        rKnuckle: 0.020
    });

    const smooth = roleProfile.smoothness || 2.45;
    const bevelSeg = Math.max(1, Math.min(2, roleProfile.bevelSegments || 2));

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_gate_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_gate_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B313A';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GATE 12', w * 0.5, h * 0.46, w - 56);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('ESTATE', w * 0.5, h * 0.72, w - 64);
    }, { width: 256, height: 160, roughness: 0.36, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.estate_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
        if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
        if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
        if (matByName.mat_gate_glass) matByName.mat_gate_glass.color.set(p.glass);
        if (matByName.mat_gate_glow) {
            matByName.mat_gate_glow.color.set(g);
            setDayEmissive(matByName.mat_gate_glow, g, 0.28);
            setNightEmissive(matByName.mat_gate_glow, g, 1.65);
        }
    });

    const pierGeo = makeRoundedBox(L.pillarW, L.pillarH - L.capH, L.pillarD, 0.012, {
        segments: 1, smoothness: smooth, flatAxes: ['x']
    });
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW - 0.006, L.plinthH, L.pillarD + 0.044, 0.012, 1, smooth));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW - 0.006, 0.068, L.pillarD + 0.036, 0.010, 1, smooth));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW - 0.006, L.capH, L.pillarD + 0.056, 0.014, bevelSeg, smooth));
    const quoinGeo = makeRoundedBox(0.11, 0.13, 0.020, 0.006, 1, smooth);
    const pyrCapGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.115, 0], [0.092, 0.025], [0.018, 0.095], [0, 0.105]
    ], 4));

    const pierMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.pierX;

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(px, (L.pillarH - L.capH) * 0.5, 0);
        animGroup.add(pier);
        pierMeshes[tag] = pier;

        const plinth = makeMesh(`pier_plinth_${tag}`, plinthGeo, matTrim);
        plinth.position.set(px, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const collar = makeMesh(`pier_collar_${tag}`, collarGeo, matTrim);
        collar.position.set(px, L.pillarH - L.capH - 0.11, 0);
        animGroup.add(collar);

        const cap = markNamedPart(makeMesh(`pier_cap_${tag}`, capGeo, matTrim));
        cap.position.set(px, L.pillarH - L.capH * 0.5, 0);
        animGroup.add(cap);

        const quoinRows = [0.56, 0.94, 1.32];
        for (let qi = 0; qi < quoinRows.length; qi++) {
            const qy = quoinRows[qi];
            if (qy > L.pillarH - L.capH - 0.24) continue;
            const qxOff = (qi % 2 === 0 ? -1 : 1) * sgn * 0.045;
            const qFront = makeMesh(`pier_quoin_f_${tag}_${qi + 1}`, quoinGeo, matTrim);
            qFront.position.set(px + qxOff, qy, L.pillarD * 0.5 + 0.008);
            const qBack = makeMesh(`pier_quoin_b_${tag}_${qi + 1}`, quoinGeo, matTrim);
            qBack.position.set(px - qxOff, qy, -L.pillarD * 0.5 - 0.008);
            animGroup.add(qFront, qBack);
        }

        if (hasLanterns) {
            const lanternBase = makeMesh(`lantern_base_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.045, 0.15, 0.008, 1, smooth)), matIron);
            lanternBase.position.set(px, L.pillarH + 0.015, 0);
            animGroup.add(lanternBase);

            const lanternGlass = makeMesh(`lantern_glass_${tag}`, makeRoundedBox(0.135, 0.21, 0.135, 0.012, 1, smooth), matGlass, false);
            lanternGlass.position.set(px, L.pillarH + 0.14, 0);
            animGroup.add(lanternGlass);

            const lanternCore = makeMesh(`lantern_core_${tag}`, makeLatheProfile([
                [0, 0], [0.024, 0.008], [0.036, 0.06], [0.026, 0.12], [0, 0.145]
            ], 8), matGlow, false);
            lanternCore.position.set(px, L.pillarH + 0.068, 0);
            animGroup.add(lanternCore);

            for (const cx of [-0.068, 0.068]) {
                for (const cz of [-0.068, 0.068]) {
                    const post = makeStrutBetween(
                        `lantern_strut_${tag}_${cx > 0 ? 'p' : 'n'}_${cz > 0 ? 'p' : 'n'}`,
                        [px + cx, L.pillarH + 0.032, cz],
                        [px + cx * 1.06, L.pillarH + 0.255, cz * 1.06],
                        0.009, matIron, { embed: 0.006, radialSeg: 6, parent: animGroup }
                    );
                    void post;
                }
            }

            const roofGeo = makeFaceted(makeLatheProfile([
                [0, 0], [0.135, 0], [0.115, 0.024], [0.028, 0.095], [0.014, 0.115], [0.026, 0.138], [0, 0.165]
            ], 4));
            const lanternRoof = markNamedPart(makeMesh(`lantern_roof_${tag}`, roofGeo, matIron));
            lanternRoof.position.set(px, L.pillarH + 0.245, 0);
            lanternRoof.rotation.y = Math.PI * 0.25;
            animGroup.add(lanternRoof);
            roofGeo.dispose();
        } else {
            const pyrCap = markNamedPart(makeMesh(`pier_finial_${tag}`, pyrCapGeo, matTrim));
            pyrCap.position.set(px, L.pillarH - 0.006, 0);
            pyrCap.rotation.y = Math.PI * 0.25;
            animGroup.add(pyrCap);
        }
    }
    pierGeo.dispose();
    plinthGeo.dispose();
    collarGeo.dispose();
    capGeo.dispose();
    quoinGeo.dispose();
    pyrCapGeo.dispose();

    const plaqueBacking = markNamedPart(makeMesh('gate_plaque_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.115, 0.018, 0.006, 1, smooth)), matBrass));
    plaqueBacking.position.set(-L.pierX, Math.min(1.42, L.pillarH - 0.36), L.pillarD * 0.5 + 0.008);
    animGroup.add(plaqueBacking);
    mountSurfaceDecal('gate_plaque_decal', plaqueBacking, plaqueDecalMat, [0.16, 0.098], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const sillMesh = markNamedPart(makeMesh('gate_threshold_sill', makeRoundedBox(L.openingW - 0.004, L.sillH, L.pillarD - 0.06, 0.010, 1, smooth), matTrim));
    sillMesh.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sillMesh);

    const strikeMesh = makeMesh('gate_bolt_strike', bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.014, 0.09, 0.004, 1, smooth)), matIron);
    strikeMesh.position.set(0, L.sillH + 0.004, L.hingeZ);
    animGroup.add(strikeMesh);

    if (hasSpearCrest) {
        const archPts = [];
        const archSteps = 10;
        for (let i = 0; i <= archSteps; i++) {
            const t = i / archSteps;
            const ax = -L.pierX + t * (L.pierX * 2);
            const ay = L.pillarH - 0.01 + Math.sin(t * Math.PI) * 0.36;
            archPts.push([ax, ay, 0]);
        }
        const archGeo = makeTaperedTube(archPts, 0.022, 16, 8, { profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0] });
        const overheadArch = markNamedPart(makeMesh('gate_overhead_arch', archGeo, matIron));
        animGroup.add(overheadArch);
        archGeo.dispose();

        const innerArchPts = archPts.map(([ax, ay]) => [ax * 0.90, ay - 0.085, 0]);
        const innerArchGeo = makeTaperedTube(innerArchPts, 0.012, 14, 6, { profile: 'round' });
        const innerArch = makeMesh('gate_overhead_arch_inner', innerArchGeo, matIron);
        animGroup.add(innerArch);
        innerArchGeo.dispose();

        const crestMedallionGeo = makeLatheProfile([
            [0, -0.016], [0.105, -0.016], [0.115, 0], [0.105, 0.016], [0, 0.016]
        ], 16);
        const crestMedallion = markNamedPart(makeMesh('gate_crest_medallion', crestMedallionGeo, matBrass));
        crestMedallion.rotation.x = Math.PI * 0.5;
        crestMedallion.position.set(0, L.pillarH + 0.31, 0);
        animGroup.add(crestMedallion);
        crestMedallionGeo.dispose();

        const crestDecalMat = makeCanvasDecal('mat_crest_medallion_decal', (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = '#2B313A';
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = pal.brass;
            ctx.lineWidth = 10;
            ctx.stroke();
            ctx.fillStyle = pal.brass;
            ctx.font = 'bold 74px Georgia, serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('M', w * 0.5, h * 0.52, w * 0.55);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.45 });

        mountSurfaceDecal('gate_crest_decal_front', crestMedallion, crestDecalMat, [0.18, 0.18], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const crownSpireGeo = makeLatheProfile([
            [0, 0], [0.022, 0], [0.032, 0.04], [0.016, 0.09], [0, 0.15]
        ], 6);
        const crownSpire = makeMesh('gate_crest_spire', crownSpireGeo, matBrass);
        crownSpire.position.set(0, L.pillarH + 0.40, 0);
        animGroup.add(crownSpire);
        crownSpireGeo.dispose();
    }

    const spearGeo = makeLatheProfile([
        [0, 0], [0.016, 0], [0.026, 0.035], [0.014, 0.085], [0, 0.135]
    ], 6);
    const knuckleGeo = new THREE.CylinderGeometry(L.rKnuckle, L.rKnuckle, 0.064, 8);
    const scrollRingGeo = new THREE.TorusGeometry(L.rRing, 0.011, 6, 14);
    const handleRingGeo = new THREE.TorusGeometry(0.044, 0.010, 6, 12);

    const evalLeafTopY = (u) => {
        const s = u * u * (3 - 2 * u);
        return L.leafEdgeH + (L.leafCenterH - L.leafEdgeH) * s;
    };

    const hingeYs = [L.leafBaseY + 0.24, L.leafEdgeH - 0.22];
    const leafOffsets = {};

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const inward = -sgn;
        const hx = sgn * L.hingeX;

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hx, 0, L.hingeZ], {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: sgn < 0 ? { y: [-95, 0] } : { y: [0, 95] },
            defaultOpenRatio: openAmount
        }));
        const openAngle = sgn < 0 ? -openAmount * 1.45 : openAmount * 1.45;
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openAngle, 0] });
        leafOffsets[tag] = doorOff;

        for (let ki = 0; ki < hingeYs.length; ki++) {
            const hy = hingeYs[ki];
            makeStrutBetween(
                `hinge_plate_${tag}_${ki + 1}`,
                [sgn * (L.openingW * 0.5 + 0.025), hy, L.hingeZ],
                [hx, hy, L.hingeZ],
                0.016, matIron, { embed: 0.008, radialSeg: 6, parent: animGroup }
            );
            const knuckle = makeMesh(`hinge_knuckle_${tag}_${ki + 1}`, knuckleGeo, matBrass);
            knuckle.position.set(0, hy, 0);
            doorOff.add(knuckle);
        }

        const outerStileH = L.leafEdgeH - L.leafBaseY;
        const outerStile = markNamedPart(makeMesh(
            `gate_outer_stile_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.rStile * 2, outerStileH, 0.044, 0.008, 1, smooth)),
            matIron
        ));
        outerStile.position.set(inward * 0.024, L.leafBaseY + outerStileH * 0.5, 0);
        doorOff.add(outerStile);

        const innerStileH = L.leafCenterH - L.leafBaseY;
        const innerStile = markNamedPart(makeMesh(
            `gate_inner_stile_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.rStile * 2, innerStileH, 0.044, 0.008, 1, smooth)),
            matIron
        ));
        innerStile.position.set(inward * (L.leafW - 0.022), L.leafBaseY + innerStileH * 0.5, 0);
        doorOff.add(innerStile);

        const railSpanW = L.leafW - 0.036;
        const railCenterX = inward * (L.leafW * 0.5);
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, 0.042, 0.040, 0.007, 1, smooth));
        for (const [rName, ry] of [['bot', L.leafBaseY + 0.024], ['kick_top', L.leafBaseY + L.kickH], ['mid', L.midRailY]]) {
            const rail = makeMesh(`gate_rail_${rName}_${tag}`, railGeo, matIron);
            rail.position.set(railCenterX, ry, 0);
            doorOff.add(rail);
        }
        railGeo.dispose();

        const kickPanel = markNamedPart(makeMesh(
            `gate_kick_panel_${tag}`,
            makeRecessedPanel(railSpanW - 0.02, L.kickH - 0.04, 0.032, 0.036, 0.012, 0.005),
            matIron
        ));
        kickPanel.position.set(railCenterX, L.leafBaseY + L.kickH * 0.5, 0);
        doorOff.add(kickPanel);

        const topArcPts = [];
        const arcSamples = 7;
        for (let ai = 0; ai <= arcSamples; ai++) {
            const u = ai / arcSamples;
            topArcPts.push([inward * (0.022 + u * (L.leafW - 0.044)), evalLeafTopY(u), 0]);
        }
        const topRailGeo = makeTaperedTube(topArcPts, 0.022, 12, 6, { profile: 'rect', aspect: 1.0, normalHint: [0, 1, 0] });
        const topRail = markNamedPart(makeMesh(`gate_top_rail_${tag}`, topRailGeo, matIron));
        doorOff.add(topRail);
        topRailGeo.dispose();

        const picketCount = 4;
        for (let pi = 0; pi < picketCount; pi++) {
            const u = (pi + 1) / (picketCount + 1);
            const lx = inward * (0.024 + u * (L.leafW - 0.048));
            const topY = evalLeafTopY(u);
            const pBotY = L.leafBaseY + L.kickH;
            const pLen = topY - pBotY;
            const picketGeo = new THREE.CylinderGeometry(L.rPicket, L.rPicket, pLen, 8);
            const picket = makeMesh(`gate_picket_${tag}_${pi + 1}`, picketGeo, matIron);
            picket.position.set(lx, pBotY + pLen * 0.5, 0);
            doorOff.add(picket);
            picketGeo.dispose();

            if (hasSpearCrest) {
                const spear = makeMesh(`gate_spear_${tag}_${pi + 1}`, spearGeo, matBrass);
                spear.position.set(lx, topY + 0.012, 0);
                doorOff.add(spear);
            }
        }

        const scrollBandY = L.midRailY + 0.095;
        for (let si = 0; si < 3; si++) {
            const u = (si + 1) / 4;
            const sx = inward * (0.04 + u * (L.leafW - 0.08));
            const ring = makeMesh(`gate_scroll_ring_${tag}_${si + 1}`, scrollRingGeo, matBrass);
            ring.position.set(sx, scrollBandY, 0);
            doorOff.add(ring);
        }

        const lockBox = makeMesh(`gate_lockbox_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.145, 0.058, 0.008, 1, smooth)), matBrass);
        lockBox.position.set(inward * (L.leafW - 0.055), L.midRailY - 0.02, 0);
        doorOff.add(lockBox);

        for (const zSide of [-1, 1]) {
            const hRing = makeMesh(`gate_handle_${tag}_${zSide > 0 ? 'f' : 'b'}`, handleRingGeo, matBrass);
            hRing.position.set(inward * (L.leafW - 0.068), L.midRailY - 0.045, zSide * 0.036);
            doorOff.add(hRing);
        }

        if (sgn > 0) {
            const caneBoltGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.42, 6);
            const caneBolt = makeMesh('gate_drop_bolt', caneBoltGeo, matBrass);
            caneBolt.position.set(inward * (L.leafW - 0.045), L.leafBaseY + 0.16, -0.026);
            doorOff.add(caneBolt);
            caneBoltGeo.dispose();
        }
    }

    spearGeo.dispose();
    knuckleGeo.dispose();
    scrollRingGeo.dispose();
    handleRingGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [L.pierX, Math.min(1.42, L.pillarH - 0.36), L.pillarD * 0.5 + 0.005], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierMeshes.l, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes.r, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(leafOffsets.l, { name: 'col_gate_l', type: 'box', parentNode: leafOffsets.l, layer: 'architecture' });
    addAutoCollider(leafOffsets.r, { name: 'col_gate_r', type: 'box', parentNode: leafOffsets.r, layer: 'architecture' });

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