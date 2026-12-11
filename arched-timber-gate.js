// Asset: arched_timber_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: hinge_mechanism (double arched gate leaves)
// Styling: vinyl_chibi diorama timber lychgate with stone plinths, forged iron hardware, and canopy options

export const meta = {
    id: 'arched_timber_gate',
    name: 'Arched Timber Gate',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'double_swing_doors'],
    sceneTags: ['gate', 'timber', 'arch', 'fence', 'wood', 'village', 'modular', 'boundary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'weathered_cedar', 'dark_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.2, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'shingled_gable', options: ['shingled_gable', 'open_trellis', 'iron_crest'] },
        hasLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Warm Oak Lychgate', values: { colorway: 'warm_oak', accentColor: '', wallHeight: 2.8, topTrimStyle: 'shingled_gable', hasLantern: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Trellis Gate', values: { colorway: 'weathered_cedar', accentColor: '', wallHeight: 2.4, topTrimStyle: 'open_trellis', hasLantern: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Open Estate Gate', values: { colorway: 'warm_oak', accentColor: '', wallHeight: 3.2, topTrimStyle: 'shingled_gable', hasLantern: true, openAmount: 0.75, nightMode: false } },
        night_or_state: { label: 'Lantern-Lit Night Gate', values: { colorway: 'dark_timber', accentColor: '#FF9E2C', wallHeight: 2.8, topTrimStyle: 'iron_crest', hasLantern: true, openAmount: 0.35, nightMode: true } },
        alt_silhouette: { label: 'Cedar Garden Trellis', values: { colorway: 'weathered_cedar', accentColor: '#56A846', wallHeight: 3.0, topTrimStyle: 'open_trellis', hasLantern: true, openAmount: 0.5, nightMode: false } }
    },
    relatedAssets: ['timber_picket_fence_2m', 'stone_garden_wall_2m', 'village_lantern_post', 'timber_fence_corner_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeFlaredRoof, evalFlaredRoofY,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'weathered_cedar', 'dark_timber'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.2, 2.8);
    const topTrimStyle = pick(options.topTrimStyle, ['shingled_gable', 'open_trellis', 'iron_crest'], 'shingled_gable');
    const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasLantern, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oak: {
            timber: '#9C6B3F',
            timberDark: '#6E4726',
            shingle: '#7A4834',
            stone: '#7A828E',
            stoneTrim: '#5B626E',
            iron: '#363C45',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        weathered_cedar: {
            timber: '#A87D58',
            timberDark: '#73563D',
            shingle: '#5A695E',
            stone: '#8B877E',
            stoneTrim: '#66625A',
            iron: '#3B4048',
            brass: '#C99E54',
            glow: '#FFAD42'
        },
        dark_timber: {
            timber: '#694A32',
            timberDark: '#47301F',
            shingle: '#424954',
            stone: '#626A75',
            stoneTrim: '#484E57',
            iron: '#2B3038',
            brass: '#D6A448',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        plinthW: 0.28,
        plinthH: 0.42,
        plinthD: 0.34,
        postW: 0.22,
        postD: 0.24,
        gateOpenW: 1.44,
        archSpringY: wallHeight - 0.88,
        archRise: 0.32,
        archThick: 0.20,
        archD: 0.26,
        leafThick: 0.064,
        leafBottomY: 0.075,
        leafClearance: 0.026,
        centerGap: 0.024,
        hingeInset: 0.022,
        roofPitchH: 0.42,
        roofW: 1.94,
        roofD: 0.68,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matStoneTrim = makeMat('mat_gate_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim,
        roughness: 0.84,
        metalness: 0.03,
        aoYRange: [0, L.wallH]
    });
    const matTimber = makeMat('mat_gate_timber', 'wood_natural', {
        color: pal.timber,
        roughness: 0.74,
        metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matTimberDark = makeMat('mat_gate_timber_dark', 'wood_natural', {
        color: pal.timberDark,
        roughness: 0.70,
        metalness: 0.03,
        aoYRange: [0, L.wallH]
    });
    const matShingle = makeMat('mat_gate_shingle', 'secondary_trim', {
        color: pal.shingle,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'roof_tiles',
        aoYRange: [0, L.wallH + L.roofPitchH]
    });
    const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matLanternGlow = makeMat('mat_gate_lantern_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_gate_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#4B311D';
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.10);
        ctx.lineTo(w * 0.86, h * 0.10);
        ctx.lineTo(w * 0.86, h * 0.58);
        ctx.quadraticCurveTo(w * 0.86, h * 0.86, w * 0.50, h * 0.94);
        ctx.quadraticCurveTo(w * 0.14, h * 0.86, w * 0.14, h * 0.58);
        ctx.closePath();
        ctx.fill();
        ctx.lineWidth = w * 0.045;
        ctx.strokeStyle = pal.brass;
        ctx.stroke();

        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.42, w * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4B311D';
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.42, w * 0.08, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EST. IV', w * 0.50, h * 0.72, w * 0.58);
    }, { size: 256, roughness: 0.58, metalness: 0.18, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_stone_trim) matByName.mat_gate_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_gate_timber) matByName.mat_gate_timber.color.set(p.timber);
        if (matByName.mat_gate_timber_dark) matByName.mat_gate_timber_dark.color.set(p.timberDark);
        if (matByName.mat_gate_shingle) matByName.mat_gate_shingle.color.set(p.shingle);
        if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
        if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
        if (matByName.mat_gate_lantern_glow) {
            matByName.mat_gate_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_gate_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_gate_lantern_glow, g, 1.55);
        }
    });

    const halfOpen = L.gateOpenW * 0.5;
    const archArcR = (halfOpen * halfOpen + L.archRise * L.archRise) / (2 * L.archRise);
    const archCenterY = L.archSpringY + L.archRise - archArcR;
    const evalInnerArchY = (x) => archCenterY + Math.sqrt(Math.max(0.0001, archArcR * archArcR - x * x));

    const postXCenter = L.wallW * 0.5 - L.plinthW * 0.5;
    const postTopY = L.archSpringY + L.archRise + L.archThick * 0.35;
    const postH = postTopY - (L.plinthH - 0.015);

    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
    const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.012, 0.065, L.plinthD + 0.036, 0.014, 2, L.smooth));
    const postGeo = makeRoundedBox(L.postW, postH, L.postD, 0.018, 2, L.smooth);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028, 0.075, L.postD + 0.028, 0.010, 1, 2.6));
    const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.044, 0.085, L.postD + 0.044, 0.014, 2, L.smooth));

    const pillarNodes = { l: [], r: [] };
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * postXCenter;

        const plinth = markNamedPart(makeMesh(`stone_plinth_${tag}`, plinthGeo, matStone));
        plinth.position.set(px, L.plinthH * 0.5, 0);
        animGroup.add(plinth);
        pillarNodes[tag].push(plinth);

        const cap = makeMesh(`plinth_cap_${tag}`, plinthCapGeo, matStoneTrim);
        cap.position.set(px - sgn * 0.004, L.plinthH - 0.022, 0);
        animGroup.add(cap);

        const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matTimber));
        post.position.set(px, (L.plinthH - 0.015) + postH * 0.5, 0);
        animGroup.add(post);
        pillarNodes[tag].push(post);

        const collar = makeMesh(`post_iron_collar_${tag}`, collarGeo, matIron);
        collar.position.set(px, L.plinthH + 0.065, 0);
        animGroup.add(collar);

        const postCap = makeMesh(`post_capital_${tag}`, postCapGeo, matTimberDark);
        postCap.position.set(px - sgn * 0.004, postTopY + 0.025, 0);
        animGroup.add(postCap);
    }
    plinthGeo.dispose();
    plinthCapGeo.dispose();
    postGeo.dispose();
    collarGeo.dispose();
    postCapGeo.dispose();

    const sillGeo = makeRoundedBox(L.gateOpenW + 0.04, 0.055, L.plinthD - 0.08, 0.012, 2, L.smooth);
    const sillMesh = markNamedPart(makeMesh('stone_threshold_sill', sillGeo, matStoneTrim));
    sillMesh.position.set(0, 0.0275, 0);
    animGroup.add(sillMesh);
    sillGeo.dispose();

    const archPts = [];
    const archSteps = 14;
    const archSpanX = postXCenter + L.postW * 0.25;
    for (let i = 0; i <= archSteps; i++) {
        const u = -1 + (2 * i) / archSteps;
        const x = u * halfOpen;
        archPts.push([x, evalInnerArchY(x)]);
    }
    archPts.push([archSpanX, L.archSpringY]);
    archPts.push([archSpanX, L.archSpringY + L.archThick * 0.85]);
    for (let i = archSteps; i >= 0; i--) {
        const u = -1 + (2 * i) / archSteps;
        const x = u * halfOpen;
        archPts.push([x, evalInnerArchY(x) + L.archThick]);
    }
    archPts.push([-archSpanX, L.archSpringY + L.archThick * 0.85]);
    archPts.push([-archSpanX, L.archSpringY]);

    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.archD, 0.014, { axis: 'z', cornerRadius: 0.010, bevelSegments: 2 }));
    const archMesh = markNamedPart(makeMesh('timber_arch_beam', archGeo, matTimberDark));
    archMesh.position.set(0, 0, 0);
    animGroup.add(archMesh);
    archGeo.dispose();

    const keystoneY = L.archSpringY + L.archRise + L.archThick * 0.52;
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.125, 0.145], [0.125, 0.145], [0.092, -0.145], [-0.092, -0.145]],
        L.archD + 0.044,
        0.012,
        { axis: 'z', cornerRadius: 0.010, bevelSegments: 2 }
    ));
    const keystoneMesh = markNamedPart(makeMesh('arch_keystone_crest', keystoneGeo, matTimber));
    keystoneMesh.position.set(0, keystoneY, 0);
    animGroup.add(keystoneMesh);
    keystoneGeo.dispose();

    mountSurfaceDecal('arch_crest_decal', keystoneMesh, crestDecalMat, [0.16, 0.20], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pPost = [sgn * (halfOpen + 0.02), L.archSpringY - 0.34, 0];
        const pArch = [sgn * (halfOpen - 0.28), evalInnerArchY(sgn * (halfOpen - 0.28)) + 0.04, 0];
        makeStrutBetween(`knee_brace_${tag}`, pPost, pArch, [0.036, 0.032], matTimberDark, { embed: 0.024, radialSeg: 8, parent: animGroup });
    }

    const topHeaderNodes = [archMesh, keystoneMesh];
    if (topTrimStyle === 'shingled_gable') {
        const roofBaseY = postTopY + 0.045;
        const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, 0.068, 0.055, { ridgeAxis: 'x' });
        const roofMesh = markNamedPart(makeMesh('canopy_shingle_roof', roofGeo, matShingle));
        roofMesh.position.set(0, roofBaseY, 0);
        animGroup.add(roofMesh);
        topHeaderNodes.push(roofMesh);
        roofGeo.dispose();

        const ridgeY = roofBaseY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, 0.055, { ridgeAxis: 'x' }) + 0.036;
        const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW - 0.02, 0.072, 0.088, 0.014, 2, L.smooth));
        const ridgeMesh = markNamedPart(makeMesh('canopy_ridge_beam', ridgeGeo, matTimberDark));
        ridgeMesh.position.set(0, ridgeY, 0);
        animGroup.add(ridgeMesh);
        ridgeGeo.dispose();

        const tieBeamGeo = makeRoundedBox(L.roofW - 0.04, 0.078, L.postD + 0.06, 0.012, 1, L.smooth);
        const tieBeam = makeMesh('canopy_tie_beam', tieBeamGeo, matTimberDark);
        tieBeam.position.set(0, roofBaseY + 0.012, 0);
        animGroup.add(tieBeam);
        tieBeamGeo.dispose();

        const rafterGeo = makeRoundedBox(0.054, 0.064, L.roofD - 0.08, 0.008, 1, 2.5);
        for (const [ri, rx] of [-0.74, -0.26, 0.26, 0.74].entries()) {
            const rafter = makeMesh(`canopy_rafter_${ri + 1}`, rafterGeo, matTimber);
            rafter.position.set(rx, roofBaseY + 0.036, 0);
            animGroup.add(rafter);
        }
        rafterGeo.dispose();
    } else if (topTrimStyle === 'open_trellis') {
        const trellisY = postTopY + 0.075;
        const railGeo = makeRoundedBox(1.94, 0.076, 0.078, 0.012, 2, L.smooth);
        for (const [ti, tz] of [-0.14, 0.14].entries()) {
            const rail = markNamedPart(makeMesh(`trellis_beam_${ti + 1}`, railGeo, matTimberDark));
            rail.position.set(0, trellisY, tz);
            animGroup.add(rail);
            topHeaderNodes.push(rail);
        }
        railGeo.dispose();

        const lathGeo = makeRoundedBox(0.064, 0.056, 0.48, 0.010, 1, L.smooth);
        for (const [li, lx] of [-0.76, -0.38, 0.0, 0.38, 0.76].entries()) {
            const lath = makeMesh(`trellis_lath_${li + 1}`, lathGeo, matTimber);
            lath.position.set(lx, trellisY + 0.052, 0);
            animGroup.add(lath);
        }
        lathGeo.dispose();
    } else {
        const crestY = postTopY + 0.065;
        const crestBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.76, 0.044, 0.046, 0.008, 1, 2.6));
        const crestBar = markNamedPart(makeMesh('iron_crest_bar', crestBarGeo, matIron));
        crestBar.position.set(0, crestY, 0);
        animGroup.add(crestBar);
        topHeaderNodes.push(crestBar);
        crestBarGeo.dispose();

        const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, 0.19], [0.042, 0.06], [0.022, 0], [-0.022, 0], [-0.042, 0.06]],
            0.032,
            0.006,
            { axis: 'z', cornerRadius: 0.004 }
        ));
        for (const [fi, fx] of [-0.72, -0.36, 0.0, 0.36, 0.72].entries()) {
            const finial = makeMesh(`iron_crest_finial_${fi + 1}`, finialGeo, fi === 2 ? matBrass : matIron);
            finial.position.set(fx, crestY + 0.018, 0);
            if (fi === 2) finial.scale.set(1.25, 1.35, 1.15);
            animGroup.add(finial);
        }
        finialGeo.dispose();
    }

    const hingeZ = L.postD * 0.5 - 0.035;
    const leafSpanW = halfOpen - L.hingeInset - L.centerGap * 0.5;

    const buildGateLeafGeo = (sideSign) => {
        const pts = [];
        const steps = 8;
        const xStartWorld = sideSign < 0 ? (-halfOpen + L.hingeInset) : (halfOpen - L.hingeInset);
        if (sideSign < 0) {
            pts.push([0, L.leafBottomY]);
            pts.push([leafSpanW, L.leafBottomY]);
            for (let i = steps; i >= 0; i--) {
                const lx = (leafSpanW * i) / steps;
                const wx = xStartWorld + lx;
                const ly = evalInnerArchY(wx) - L.leafClearance;
                pts.push([lx, ly]);
            }
        } else {
            pts.push([-leafSpanW, L.leafBottomY]);
            pts.push([0, L.leafBottomY]);
            for (let i = 0; i <= steps; i++) {
                const lx = -(leafSpanW * i) / steps;
                const wx = xStartWorld + lx;
                const ly = evalInnerArchY(wx) - L.leafClearance;
                pts.push([lx, ly]);
            }
        }
        return makeBeveledExtrude(pts, L.leafThick, 0.010, { axis: 'z', cornerRadius: 0.006, bevelSegments: 2 });
    };

    const rRing = 0.048;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.011, 6, 14);
    const knuckleGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.072, 8);
    const rivetGeo = new THREE.SphereGeometry(0.012, 6, 6);

    for (const sideSign of [-1, 1]) {
        const isLeft = sideSign < 0;
        const tag = isLeft ? 'l' : 'r';
        const pivotX = sideSign * (halfOpen - L.hingeInset);
        const dirX = isLeft ? 1 : -1;

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [pivotX, 0, hingeZ], {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: isLeft ? { y: [-105, 0] } : { y: [0, 105] },
            defaultOpenRatio: openAmount
        }));
        const openAngle = isLeft ? -openAmount * 1.48 : openAmount * 1.48;
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openAngle, 0] });

        const leafGeo = buildGateLeafGeo(sideSign);
        const leafMesh = markNamedPart(makeMesh(`gate_leaf_${tag}`, leafGeo, matTimber));
        doorOff.add(leafMesh);
        leafGeo.dispose();

        const battenH = L.archSpringY - L.leafBottomY - 0.16;
        const battenGeo = makeRoundedBox(0.072, battenH, L.leafThick + 0.022, 0.008, 1, 2.5);
        for (const [bi, frac] of [0.26, 0.72].entries()) {
            const batten = makeMesh(`gate_batten_${tag}_${bi + 1}`, battenGeo, matTimberDark);
            batten.position.set(dirX * leafSpanW * frac, L.leafBottomY + battenH * 0.5 + 0.06, 0);
            doorOff.add(batten);
        }
        battenGeo.dispose();

        const strapW = leafSpanW * 0.84;
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapW, 0.066, L.leafThick + 0.032, 0.008, 1, 2.6));
        for (const [si, sy] of [0.44, L.archSpringY - 0.28].entries()) {
            const strap = makeMesh(`gate_strap_${tag}_${si + 1}`, strapGeo, matIron);
            strap.position.set(dirX * (strapW * 0.5 + 0.012), sy, 0);
            doorOff.add(strap);

            const knuckle = makeMesh(`gate_knuckle_${tag}_${si + 1}`, knuckleGeo, matIron);
            knuckle.position.set(0, sy, 0);
            doorOff.add(knuckle);

            for (const fz of [-1, 1]) {
                const rivet = makeMesh(`gate_rivet_${tag}_${si + 1}_${fz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                rivet.position.set(dirX * (strapW * 0.78), sy, fz * (L.leafThick * 0.5 + 0.018));
                doorOff.add(rivet);
            }
        }
        strapGeo.dispose();

        const handleY = Math.min(1.06, L.archSpringY * 0.56);
        for (const fz of [-1, 1]) {
            const faceTag = fz > 0 ? 'f' : 'b';
            const boss = makeMesh(`gate_handle_boss_${tag}_${faceTag}`, rivetGeo, matBrass);
            boss.scale.set(1.6, 1.6, 1.2);
            boss.position.set(dirX * (leafSpanW * 0.82), handleY + 0.042, fz * (L.leafThick * 0.5 + 0.008));
            doorOff.add(boss);

            const ring = makeMesh(`gate_handle_ring_${tag}_${faceTag}`, ringGeo, matBrass);
            ring.position.set(dirX * (leafSpanW * 0.82), handleY, fz * (L.leafThick * 0.5 + 0.018));
            doorOff.add(ring);
        }

        if (isLeft) {
            const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.036, 0.022, 0.006, 1, 2.6));
            const latch = makeMesh('gate_center_latch', latchGeo, matIron);
            latch.position.set(leafSpanW - 0.04, handleY + 0.14, L.leafThick * 0.5 + 0.018);
            doorOff.add(latch);
            latchGeo.dispose();
        }
    }
    ringGeo.dispose();
    knuckleGeo.dispose();
    rivetGeo.dispose();

    if (hasLantern) {
        const lanternY = L.archSpringY - 0.14;
        const lanternZ = L.postD * 0.5 + 0.12;
        const bracketGeo = makeRoundedBox(0.042, 0.15, 0.15, 0.008, 1, 2.6);
        const capGeo = makeRoundedBox(0.14, 0.042, 0.14, 0.010, 1, 2.6);
        const coreGeo = makeRoundedBox(0.086, 0.13, 0.086, 0.014, 1, 2.4);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (postXCenter - 0.02);

            const bracket = makeMesh(`lantern_bracket_${tag}`, bracketGeo, matIron);
            bracket.position.set(lx, lanternY + 0.09, L.postD * 0.5 + 0.065);
            animGroup.add(bracket);

            const lCap = makeMesh(`lantern_cap_${tag}`, capGeo, matIron);
            lCap.position.set(lx, lanternY + 0.045, lanternZ);
            animGroup.add(lCap);

            const lCore = markNamedPart(makeMesh(`lantern_glow_${tag}`, coreGeo, matLanternGlow, false));
            lCore.position.set(lx, lanternY - 0.035, lanternZ);
            animGroup.add(lCore);

            const lBase = makeMesh(`lantern_base_${tag}`, capGeo, matIron);
            lBase.scale.set(0.86, 0.85, 0.86);
            lBase.position.set(lx, lanternY - 0.115, lanternZ);
            animGroup.add(lBase);
        }
        bracketGeo.dispose();
        capGeo.dispose();
        coreGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });

    addAutoCollider(pillarNodes.l, { name: 'col_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pillarNodes.r, { name: 'col_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(topHeaderNodes, { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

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