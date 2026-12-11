// Asset: spinning_round_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Stylized banquet dining round table with rotating Lazy Susan turntable & optional tea/lantern centerpiece.

export const meta = {
    id: 'spinning_round_table',
    name: 'Spinning Round Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dining_table', 'rotary_turntable', 'surface_placement'],
    sceneTags: ['table', 'round_table', 'lazy_susan', 'dining', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rosewood_brass', options: ['rosewood_brass', 'walnut_jade', 'ivory_gold'] },
        tableRadius: { type: 'number', group: 'proportion', default: 0.82, min: 0.66, max: 1.02, step: 0.04 },
        hasCenterpiece: { type: 'boolean', group: 'structure', default: true },
        baseStyle: { type: 'select', group: 'structure', default: 'pedestal', options: ['pedestal', 'quad_legs'] },
        spinDeg: { type: 'number', group: 'state', default: 0, min: 0, max: 360, step: 15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.08, step: 0.02 }
    },
    presets: {
        default_hero: {
            label: 'Rosewood Banquet Table',
            values: { colorway: 'rosewood_brass', tableRadius: 0.82, hasCenterpiece: true, baseStyle: 'pedestal', spinDeg: 0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bistro Turntable',
            values: { colorway: 'walnut_jade', tableRadius: 0.66, hasCenterpiece: false, baseStyle: 'quad_legs', spinDeg: 0, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Ivory Feast Table',
            values: { colorway: 'ivory_gold', tableRadius: 1.02, hasCenterpiece: true, baseStyle: 'pedestal', spinDeg: 45, nightMode: false, scale: 1.06 }
        },
        night_or_state: {
            label: 'Evening Lantern Dinner',
            values: { colorway: 'rosewood_brass', tableRadius: 0.86, hasCenterpiece: true, baseStyle: 'pedestal', spinDeg: 120, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Four-Leg Walnut Table',
            values: { colorway: 'walnut_jade', tableRadius: 0.82, hasCenterpiece: true, baseStyle: 'quad_legs', spinDeg: 60, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['carved_banquet_chair', 'ceramic_tea_service_set', 'hanging_silk_lantern', 'wooden_sideboard_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, rand, strictLayout, lodSeg,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeRoundedBox, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        inferSpatialPropRoleProfile, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rosewood_brass', 'walnut_jade', 'ivory_gold'], 'rosewood_brass');
    const tableRadius = clamp(options.tableRadius, 0.66, 1.02, 0.82);
    const hasCenterpiece = options.hasCenterpiece !== undefined ? Boolean(options.hasCenterpiece) : true;
    const baseStyle = pick(options.baseStyle, ['pedestal', 'quad_legs'], 'pedestal');
    const spinDeg = clamp(options.spinDeg, 0, 360, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.08, 1.0);

    setAppliedOptions({ colorway, tableRadius, hasCenterpiece, baseStyle, spinDeg, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rosewood_brass: {
            wood: '#6E3628', trimWood: '#4C2319', brass: '#D4A24C', glass: '#A2DCD4',
            porcelain: '#F6EFE2', cloth: '#9E323C', glow: '#FF9E2C', inlay: '#E5BE70'
        },
        walnut_jade: {
            wood: '#7A4F2B', trimWood: '#52321A', brass: '#C29A4E', glass: '#8FD3C5',
            porcelain: '#F2ECDC', cloth: '#3B6E5C', glow: '#FFB142', inlay: '#D9B675'
        },
        ivory_gold: {
            wood: '#E4D8C5', trimWood: '#B5895A', brass: '#DFB65A', glass: '#BCE6F5',
            porcelain: '#FAF4EC', cloth: '#3E5F8A', glow: '#FFD068', inlay: '#C99E48'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rosewood_brass;

    const L = strictLayout({
        S,
        rTable: tableRadius * S,
        tableH: 0.75 * S,
        topThick: 0.056 * S,
        apronH: 0.095 * S,
        rApron: tableRadius * 0.84 * S,
        rTurntable: tableRadius * 0.56 * S,
        bearingH: 0.022 * S,
        platterThick: 0.016 * S,
        turntableTopLocalY: 0.038 * S,
        rPedestalBase: Math.min(0.24, tableRadius * 0.28) * S,
        rPedestalWaist: Math.min(0.115, tableRadius * 0.14) * S,
        pedestalH: 0.694 * S,
        legH: 0.694 * S,
        rLegRing: tableRadius * 0.74 * S,
        spinRad: (spinDeg * Math.PI) / 180
    });

    const segRound = lodSeg(32, 16);
    const segMed = lodSeg(18, 10);
    const segSmall = lodSeg(12, 8);

    const matWood = makeMat('mat_table_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matTrimWood = makeMat('mat_table_trim_wood', 'secondary_trim', {
        color: pal.trimWood, roughness: 0.75, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_turntable_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.50,
        side: THREE.FrontSide, depthWrite: false
    });
    const matPorcelain = makeMat('mat_porcelain', 'primary_surface', {
        color: pal.porcelain, roughness: 0.28, metalness: 0.04
    });
    const matCloth = makeMat('mat_cloth_accent', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    const decalInlayMat = makeCanvasDecal('decal_table_medallion', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.48;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.inlay;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.94, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const x1 = cx + Math.cos(a) * rMax * 0.86;
            const y1 = cy + Math.sin(a) * rMax * 0.86;
            const x2 = cx + Math.cos(a) * rMax * 0.94;
            const y2 = cy + Math.sin(a) * rMax * 0.94;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        }
        ctx.fillStyle = pal.inlay;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rMax * 0.90, cy + Math.sin(a) * rMax * 0.90, 4.5, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 512, roughness: 0.34, metalness: 0.42, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rosewood_brass;
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_trim_wood) matByName.mat_table_trim_wood.color.set(p.trimWood);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_turntable_glass) matByName.mat_turntable_glass.color.set(p.glass);
        if (matByName.mat_porcelain) matByName.mat_porcelain.color.set(p.porcelain);
        if (matByName.mat_cloth_accent) matByName.mat_cloth_accent.color.set(p.cloth);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lantern_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_lantern_glow, p.glow, 1.55);
        }
    });

    // ---- 1. Main Round Tabletop & Under-Apron ----
    const topGeo = makeLatheProfile([
        [0, 0],
        [L.rTable - 0.022 * S, 0],
        [L.rTable - 0.005 * S, L.topThick * 0.16],
        [L.rTable, L.topThick * 0.50],
        [L.rTable - 0.006 * S, L.topThick * 0.86],
        [L.rTable - 0.020 * S, L.topThick],
        [0, L.topThick]
    ], segRound);
    const topMesh = markNamedPart(makeMesh('table_round_top', topGeo, matWood));
    topMesh.position.set(0, L.tableH - L.topThick, 0);
    animGroup.add(topMesh);

    const flatCapDiam = (L.rTable - 0.024 * S) * 2;
    mountSurfaceDecal('table_inlay_medallion', topMesh, decalInlayMat, [flatCapDiam * 0.90, flatCapDiam * 0.90], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const apronGeo = makeLatheProfile([
        [0, 0],
        [L.rApron - 0.014 * S, 0],
        [L.rApron, 0.016 * S],
        [L.rApron, L.apronH - 0.010 * S],
        [L.rApron + 0.012 * S, L.apronH],
        [0, L.apronH]
    ], segRound);
    const apronMesh = markNamedPart(makeMesh('table_apron_skirt', apronGeo, matTrimWood));
    apronMesh.position.set(0, L.tableH - L.topThick - L.apronH + 0.010 * S, 0);
    animGroup.add(apronMesh);

    const studGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.002 * S], [0.011 * S, 0.011 * S], [0, 0.014 * S]], 8);
    const studY = L.tableH - L.topThick - L.apronH * 0.48;
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const stud = makeMesh(`table_apron_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.sin(ang) * (L.rApron - 0.003 * S), studY, Math.cos(ang) * (L.rApron - 0.003 * S));
        stud.rotation.set(Math.PI * 0.5, 0, -ang);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // ---- 2. Base Architecture (Pedestal vs. Quad Legs) ----
    if (baseStyle === 'pedestal') {
        const pedGeo = makeLatheProfile([
            [0, 0.04 * S],
            [L.rPedestalBase * 0.95, 0.04 * S],
            [L.rPedestalBase, 0.10 * S],
            [L.rPedestalBase * 0.72, 0.18 * S],
            [L.rPedestalWaist * 1.15, 0.28 * S],
            [L.rPedestalWaist, 0.42 * S],
            [L.rPedestalWaist * 1.32, 0.55 * S],
            [L.rPedestalBase * 0.88, 0.63 * S],
            [L.rPedestalBase * 1.08, L.pedestalH + 0.012 * S],
            [0, L.pedestalH + 0.012 * S]
        ], segMed);
        const pedMesh = markNamedPart(makeMesh('table_pedestal_column', pedGeo, matWood));
        animGroup.add(pedMesh);

        const collarGeo = makeLatheProfile([
            [0, 0],
            [L.rPedestalWaist * 1.24, 0],
            [L.rPedestalWaist * 1.34, 0.016 * S],
            [L.rPedestalWaist * 1.24, 0.032 * S],
            [0, 0.032 * S]
        ], segMed);
        const collarLow = makeMesh('table_pedestal_collar_low', collarGeo, matBrass);
        collarLow.position.set(0, 0.22 * S, 0);
        const collarMid = makeMesh('table_pedestal_collar_mid', collarGeo, matBrass);
        collarMid.position.set(0, 0.50 * S, 0);
        animGroup.add(collarLow, collarMid);
        collarGeo.dispose();

        const footSpan = L.rTable * 0.62;
        const footProfile = [
            [0.0, 0.055 * S],
            [footSpan * 0.35, 0.055 * S],
            [footSpan * 0.75, 0.025 * S],
            [footSpan, 0.018 * S],
            [footSpan, 0.068 * S],
            [footSpan * 0.68, 0.115 * S],
            [footSpan * 0.25, 0.175 * S],
            [0.0, 0.195 * S]
        ];
        const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footProfile, 0.072 * S, 0.012 * S, { axis: 'z', bevelSegments: 2 }));
        const pawCapGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.024 * S], [0.034 * S, 0.042 * S], [0, 0.042 * S]], segSmall);

        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const footGrp = makeOffsetGroup(animGroup, `table_pedestal_foot_${i + 1}`, { rot: [0, ang, 0] });
            const footMesh = markNamedPart(makeMesh(`table_scroll_foot_${i + 1}`, footGeo, matTrimWood));
            footMesh.position.set(L.rPedestalBase * 0.45, 0, -0.036 * S);
            const pawCap = makeMesh(`table_paw_cap_${i + 1}`, pawCapGeo, matBrass);
            pawCap.position.set(L.rPedestalBase * 0.45 + footSpan - 0.022 * S, 0, 0);
            footGrp.add(footMesh, pawCap);

            const bAng = ang;
            makeStrutBetween(
                `table_pedestal_brace_${i + 1}`,
                [Math.cos(bAng) * (L.rPedestalBase * 0.75), 0.56 * S, Math.sin(bAng) * (L.rPedestalBase * 0.75)],
                [Math.cos(bAng) * (L.rApron * 0.78), L.tableH - L.topThick - 0.025 * S, Math.sin(bAng) * (L.rApron * 0.78)],
                [0.022 * S, 0.018 * S], matTrimWood, { parent: animGroup, embed: 0.022 * S }
            );
        }
        footGeo.dispose();
        pawCapGeo.dispose();
    } else {
        const legGeo = makeLatheProfile([
            [0, 0],
            [0.022 * S, 0],
            [0.026 * S, 0.06 * S],
            [0.036 * S, 0.24 * S],
            [0.032 * S, 0.46 * S],
            [0.044 * S, 0.58 * S],
            [0.040 * S, L.legH + 0.018 * S],
            [0, L.legH + 0.018 * S]
        ], segSmall);
        const ferGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.028 * S, 0.068 * S], [0, 0.068 * S]], segSmall);

        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const lx = Math.cos(ang) * L.rLegRing;
            const lz = Math.sin(ang) * L.rLegRing;
            const leg = markNamedPart(makeMesh(`table_leg_${i + 1}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`table_leg_ferrule_${i + 1}`, ferGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);

            makeStrutBetween(
                `table_stretcher_spoke_${i + 1}`,
                [0, 0.21 * S, 0],
                [lx, 0.21 * S, lz],
                0.018 * S, matTrimWood, { parent: animGroup, embed: 0.022 * S }
            );
        }
        legGeo.dispose();
        ferGeo.dispose();

        const hubGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.078 * S, 0.026 * S], [0.062 * S, 0.052 * S], [0, 0.052 * S]], segSmall);
        const hubMesh = markNamedPart(makeMesh('table_stretcher_hub', hubGeo, matBrass));
        hubMesh.position.set(0, 0.184 * S, 0);
        animGroup.add(hubMesh);

        const ringPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rLegRing, 0.21 * S, Math.sin(a) * L.rLegRing]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.017 * S, 24, 8, { closed: true, profile: 'round' });
        const ringMesh = markNamedPart(makeMesh('table_stretcher_ring', ringGeo, matTrimWood));
        animGroup.add(ringMesh);
    }

    // ---- 3. Spinning Lazy Susan Turntable (rotor_pivot) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.tableH, 0], {
        role: 'turntable_spin',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y' }
    }));

    const bearingBaseGeo = makeLatheProfile([
        [0, -0.008 * S],
        [L.rTurntable * 0.44, -0.008 * S],
        [L.rTurntable * 0.46, 0.008 * S],
        [L.rTurntable * 0.40, L.bearingH],
        [0, L.bearingH]
    ], segMed);
    const bearingBase = markNamedPart(makeMesh('turntable_bearing_race', bearingBaseGeo, matBrass));
    animGroup.add(bearingBase);
    bearingBase.position.set(0, L.tableH, 0);

    const turntableOff = makeOffsetGroup(rotorPivot, 'turntable_spin_offset', { rot: [0, L.spinRad, 0] });

    const innerHubGeo = makeLatheProfile([
        [0, L.bearingH - 0.004 * S],
        [L.rTurntable * 0.36, L.bearingH - 0.004 * S],
        [L.rTurntable * 0.38, L.turntableTopLocalY + 0.003 * S],
        [L.rTurntable * 0.34, L.turntableTopLocalY + 0.006 * S],
        [0, L.turntableTopLocalY + 0.006 * S]
    ], segMed);
    const innerHub = markNamedPart(makeMesh('turntable_center_hub', innerHubGeo, matWood));
    turntableOff.add(innerHub);

    const glassGeo = makeLatheProfile([
        [0, L.bearingH],
        [L.rTurntable - 0.008 * S, L.bearingH],
        [L.rTurntable, L.bearingH + L.platterThick * 0.5],
        [L.rTurntable - 0.008 * S, L.turntableTopLocalY],
        [0, L.turntableTopLocalY]
    ], segRound);
    const glassPlatter = markNamedPart(makeMesh('turntable_glass_platter', glassGeo, matGlass, false));
    turntableOff.add(glassPlatter);

    const rimPts = [];
    for (let i = 0; i < 32; i++) {
        const a = (i / 32) * Math.PI * 2;
        rimPts.push([Math.cos(a) * L.rTurntable, L.bearingH + L.platterThick * 0.5, Math.sin(a) * L.rTurntable]);
    }
    const rimGeo = makeTaperedTube(rimPts, 0.011 * S, 32, 8, { closed: true, profile: 'round' });
    const rimMesh = markNamedPart(makeMesh('turntable_brass_rim', rimGeo, matBrass));
    turntableOff.add(rimMesh);

    const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const tab = makeMesh(`turntable_spin_tab_${i + 1}`, tabGeo, matBrass);
        tab.position.set(Math.sin(a) * (L.rTurntable + 0.008 * S), L.bearingH + L.platterThick * 0.5, Math.cos(a) * (L.rTurntable + 0.008 * S));
        tab.rotation.y = a;
        turntableOff.add(tab);
    }
    tabGeo.dispose();

    // ---- 4. Centerpiece & Rotating Dishware Ensemble ----
    const deckY = L.turntableTopLocalY;
    if (hasCenterpiece) {
        const matBaseY = deckY + 0.004 * S;
        const runnerMatGeo = makeLatheProfile([
            [0, 0],
            [0.125 * S, 0],
            [0.130 * S, 0.006 * S],
            [0.120 * S, 0.010 * S],
            [0, 0.010 * S]
        ], segMed);
        const runnerMat = makeMesh('centerpiece_cloth_coaster', runnerMatGeo, matCloth);
        runnerMat.position.set(0, matBaseY, 0);
        turntableOff.add(runnerMat);

        const lanternBaseGeo = makeLatheProfile([
            [0, 0],
            [0.072 * S, 0],
            [0.076 * S, 0.016 * S],
            [0.056 * S, 0.032 * S],
            [0, 0.032 * S]
        ], segSmall);
        const lanternBase = markNamedPart(makeMesh('centerpiece_lantern_base', lanternBaseGeo, matBrass));
        lanternBase.position.set(0, matBaseY + 0.008 * S, 0);
        turntableOff.add(lanternBase);

        const coreGeo = makeLatheProfile([
            [0, 0],
            [0.040 * S, 0.008 * S],
            [0.048 * S, 0.065 * S],
            [0.038 * S, 0.125 * S],
            [0, 0.135 * S]
        ], segSmall);
        const lanternCore = markNamedPart(makeMesh('centerpiece_lantern_core', coreGeo, matGlow, false));
        lanternCore.position.set(0, matBaseY + 0.036 * S, 0);
        turntableOff.add(lanternCore);

        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rStrut = 0.056 * S;
            makeStrutBetween(
                `centerpiece_lantern_rib_${i + 1}`,
                [Math.cos(a) * rStrut, matBaseY + 0.030 * S, Math.sin(a) * rStrut],
                [Math.cos(a) * (rStrut * 0.90), matBaseY + 0.175 * S, Math.sin(a) * (rStrut * 0.90)],
                0.0055 * S, matBrass, { parent: turntableOff, embed: 0.008 * S }
            );
        }

        const capGeo = makeLatheProfile([
            [0, 0],
            [0.078 * S, 0],
            [0.062 * S, 0.022 * S],
            [0.024 * S, 0.044 * S],
            [0.012 * S, 0.064 * S],
            [0, 0.072 * S]
        ], segSmall);
        const lanternCap = markNamedPart(makeMesh('centerpiece_lantern_cap', capGeo, matBrass));
        lanternCap.position.set(0, matBaseY + 0.168 * S, 0);
        turntableOff.add(lanternCap);

        // Ceramic Teapot
        const rPropRing = L.rTurntable * 0.60;
        const potAng = 0.62;
        const potX = Math.cos(potAng) * rPropRing;
        const potZ = Math.sin(potAng) * rPropRing;
        const potGrp = makeOffsetGroup(turntableOff, 'turntable_teapot_group', { pos: [potX, deckY, potZ], rot: [0, -potAng + 0.4, 0] });
        const potBodyGeo = makeLatheProfile([
            [0, 0],
            [0.052 * S, 0],
            [0.074 * S, 0.042 * S],
            [0.068 * S, 0.088 * S],
            [0.044 * S, 0.112 * S],
            [0.048 * S, 0.122 * S],
            [0.020 * S, 0.132 * S],
            [0, 0.144 * S]
        ], segSmall);
        const potBody = markNamedPart(makeMesh('turntable_teapot_body', potBodyGeo, matPorcelain));
        const potSpoutGeo = makeTaperedTube([[0.052 * S, 0.044 * S, 0], [0.092 * S, 0.074 * S, 0], [0.106 * S, 0.112 * S, 0]], [0.014 * S, 0.010 * S, 0.007 * S], 8, 8);
        const potSpout = makeMesh('turntable_teapot_spout', potSpoutGeo, matPorcelain);
        const potHandleGeo = makeTaperedTube([[-0.056 * S, 0.095 * S, 0], [-0.098 * S, 0.082 * S, 0], [-0.096 * S, 0.042 * S, 0], [-0.058 * S, 0.032 * S, 0]], 0.008 * S, 10, 8);
        const potHandle = makeMesh('turntable_teapot_handle', potHandleGeo, matBrass);
        potGrp.add(potBody, potSpout, potHandle);

        // Bamboo / Wood Steamer Dish
        const dishAng = 2.85;
        const dishGeo = makeLatheProfile([
            [0, 0],
            [0.098 * S, 0],
            [0.102 * S, 0.046 * S],
            [0.094 * S, 0.064 * S],
            [0.032 * S, 0.072 * S],
            [0, 0.082 * S]
        ], segMed);
        const dishMesh = markNamedPart(makeMesh('turntable_serving_dish', dishGeo, matTrimWood));
        dishMesh.position.set(Math.cos(dishAng) * rPropRing, deckY, Math.sin(dishAng) * rPropRing);
        turntableOff.add(dishMesh);

        // Porcelain Teacups
        const cupGeo = makeLatheProfile([
            [0, 0],
            [0.022 * S, 0],
            [0.032 * S, 0.024 * S],
            [0.034 * S, 0.048 * S],
            [0.026 * S, 0.048 * S],
            [0.024 * S, 0.016 * S],
            [0, 0.016 * S]
        ], segSmall);
        const cupAngles = [4.55, 5.15];
        for (const [idx, cAng] of cupAngles.entries()) {
            const cup = makeMesh(`turntable_teacup_${idx + 1}`, cupGeo, matPorcelain);
            cup.position.set(Math.cos(cAng) * (rPropRing * 0.96), deckY, Math.sin(cAng) * (rPropRing * 0.96));
            cup.rotation.y = (rand() - 0.5) * 0.5;
            turntableOff.add(cup);
        }
        cupGeo.dispose();
    } else {
        const finialGeo = makeLatheProfile([
            [0, 0],
            [0.068 * S, 0],
            [0.064 * S, 0.012 * S],
            [0.032 * S, 0.022 * S],
            [0, 0.026 * S]
        ], segSmall);
        const finial = markNamedPart(makeMesh('turntable_center_finial', finialGeo, matBrass));
        finial.position.set(0, deckY + 0.004 * S, 0);
        turntableOff.add(finial);
    }

    // ---- 5. Sockets & Colliders ----
    addSocket('tabletop_center', turntableOff, [0, L.turntableTopLocalY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rSlot = L.rTurntable * 0.62;
        addSocket(`slot_${i + 1}`, turntableOff, [Math.cos(a) * rSlot, L.turntableTopLocalY, Math.sin(a) * rSlot], [0, -a, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    addAutoCollider(animGroup, { name: 'col_round_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(turntableOff, { name: 'col_turntable_platter', type: 'box', parentNode: turntableOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}