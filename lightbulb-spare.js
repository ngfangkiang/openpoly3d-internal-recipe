// Asset: lightbulb_spare | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi
// Procedural Edison-style spare lightbulb pickup with optional brass wire guard & inspection tag.

export const meta = {
    id: 'lightbulb_spare',
    name: 'Spare Lightbulb',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'spare_part', 'light_source'],
    sceneTags: ['lightbulb', 'spare', 'bulb', 'filament', 'loot', 'pickup', 'workshop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        bulbStyle: { type: 'select', group: 'style', default: 'edison_warm', options: ['edison_warm', 'daylight_cool', 'amber_vintage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bulbRoundness: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.22, step: 0.06 },
        hasProtectiveCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Workshop Edison Spare', values: { bulbStyle: 'edison_warm', accentColor: '', bulbRoundness: 1.0, hasProtectiveCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Daylight Bulb', values: { bulbStyle: 'daylight_cool', accentColor: '', bulbRoundness: 0.84, hasProtectiveCage: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Jumbo Vintage Globe', values: { bulbStyle: 'amber_vintage', accentColor: '', bulbRoundness: 1.18, hasProtectiveCage: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Lit Filament Glow', values: { bulbStyle: 'edison_warm', accentColor: '#FF9E2C', bulbRoundness: 1.04, hasProtectiveCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Cyan Utility Bulb', values: { bulbStyle: 'amber_vintage', accentColor: '#00E5FF', bulbRoundness: 0.92, hasProtectiveCage: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['spare_fuse_pack', 'workshop_battery_cell', 'brass_oil_lantern', 'tool_repair_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, mountPivotAtLocal, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const bulbStyle = pick(options.bulbStyle, ['edison_warm', 'daylight_cool', 'amber_vintage'], 'edison_warm');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bulbRoundness = clamp(options.bulbRoundness, 0.78, 1.22, 1.0);
    const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ bulbStyle, accentColor, bulbRoundness, hasProtectiveCage, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        edison_warm: { glass: '#E6F4FA', filament: '#FFAE38', brass: '#D4A24C', collar: '#3A414A', wire: '#B8784A', tag: '#E2C285', label: '60W' },
        daylight_cool: { glass: '#DDF6FF', filament: '#7CE8FF', brass: '#B8C4D0', collar: '#4A5564', wire: '#9AA8B8', tag: '#D9E4EC', label: '80W' },
        amber_vintage: { glass: '#F7D794', filament: '#FF8C24', brass: '#C48A3A', collar: '#4B3629', wire: '#A66A38', tag: '#D8B27A', label: '40W' }
    };
    const pal = PALETTES[bulbStyle] || PALETTES.edison_warm;
    const glowHex = resolveHex(accentColor, pal.filament);

    const rBase = 0.054 * S;
    const baseH = 0.112 * S;
    const collarH = 0.024 * S;
    const rNeck = 0.052 * S;
    const rGlobe = 0.124 * bulbRoundness * S;
    const globeH = 0.270 * S;
    const neckStartY = baseH + collarH * 0.55;
    const globeTopY = neckStartY + globeH;
    const globeCenterY = neckStartY + globeH * 0.54;
    const filamentCenterY = neckStartY + globeH * 0.50;

    const L = strictLayout({
        S,
        rBase,
        baseH,
        collarH,
        rNeck,
        rGlobe,
        globeH,
        neckStartY,
        globeTopY,
        globeCenterY,
        filamentCenterY,
        hasProtectiveCage
    });

    const matGlass = makeMat('mat_bulb_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.36,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matFilament = makeMat('mat_bulb_filament', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.20,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matBrass = makeMat('mat_bulb_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matWire = makeMat('mat_bulb_wire', 'secondary_trim', {
        color: pal.wire,
        roughness: 0.32,
        metalness: 0.52,
        hdrMetalness: 0.84
    });
    const matStem = makeMat('mat_bulb_stem', 'primary_surface', {
        color: '#CFE4EE',
        roughness: 0.18,
        metalness: 0.10
    });
    const matInsulator = makeMat('mat_bulb_insulator', 'secondary_trim', {
        color: pal.collar,
        roughness: 0.52,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matTag = makeMat('mat_bulb_tag', 'cloth_accent', {
        color: pal.tag,
        roughness: 0.84,
        metalness: 0.0,
        microKind: 'cork'
    });
    const matCord = makeMat('mat_bulb_cord', 'cloth_accent', {
        color: '#7A5438',
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });

    const matTagDecal = makeCanvasDecal('mat_bulb_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#3A281A';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('SPARE', w * 0.5, h * 0.30, w * 0.78);
        ctx.font = 'bold 58px sans-serif';
        ctx.fillText(pal.label, w * 0.5, h * 0.58, w * 0.78);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.22, h * 0.76, w * 0.56, 12);
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.bulbStyle] || PALETTES.edison_warm;
        const g = rHex(applied.accentColor, p.filament);
        if (matByName.mat_bulb_glass) matByName.mat_bulb_glass.color.set(p.glass);
        if (matByName.mat_bulb_brass) matByName.mat_bulb_brass.color.set(p.brass);
        if (matByName.mat_bulb_wire) matByName.mat_bulb_wire.color.set(p.wire);
        if (matByName.mat_bulb_insulator) matByName.mat_bulb_insulator.color.set(p.collar);
        if (matByName.mat_bulb_tag) matByName.mat_bulb_tag.color.set(p.tag);
        if (matByName.mat_bulb_filament) {
            matByName.mat_bulb_filament.color.set(g);
            setDayEmissive(matByName.mat_bulb_filament, g, 0.45);
            setNightEmissive(matByName.mat_bulb_filament, g, 1.85);
        }
    });

    // 1. Edison E27 Screw Base, Vitrite Insulator & Solder Contact Foot
    const solderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase * 0.34, 0], [L.rBase * 0.40, 0.009 * S], [L.rBase * 0.26, 0.014 * S], [0, 0.014 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('bulb_solder_contact', solderGeo, matBrass)));
    solderGeo.dispose();

    const insulatorGeo = makeLatheProfile([
        [0, 0.008 * S], [L.rBase * 0.38, 0.008 * S], [L.rBase * 0.76, 0.026 * S],
        [L.rBase * 0.86, 0.036 * S], [0, 0.036 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('bulb_insulator_cone', insulatorGeo, matInsulator)));
    insulatorGeo.dispose();

    const screwPts = [[0, 0.030 * S], [L.rBase * 0.86, 0.030 * S]];
    const threadCount = 4;
    const threadStartY = 0.034 * S;
    const threadSpanY = L.baseH - 0.042 * S;
    for (let i = 0; i < threadCount; i++) {
        const y0 = threadStartY + (i / threadCount) * threadSpanY;
        const yMid = y0 + (0.5 / threadCount) * threadSpanY;
        const y1 = y0 + (1.0 / threadCount) * threadSpanY;
        screwPts.push([L.rBase * 0.88, y0]);
        screwPts.push([L.rBase * 1.05, yMid]);
        screwPts.push([L.rBase * 0.88, y1]);
    }
    screwPts.push([L.rBase * 0.96, L.baseH + 0.004 * S], [0, L.baseH + 0.004 * S]);
    const screwGeo = bakeConvexEdgeHighlight(makeLatheProfile(screwPts, 18));
    animGroup.add(markNamedPart(makeMesh('bulb_screw_shell', screwGeo, matBrass)));
    screwGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.004 * S], [L.rBase * 1.10, L.baseH - 0.004 * S],
        [L.rBase * 1.16, L.baseH + L.collarH * 0.25], [L.rBase * 1.16, L.baseH + L.collarH * 0.78],
        [L.rBase * 1.06, L.baseH + L.collarH], [0, L.baseH + L.collarH]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('bulb_collar_ring', collarGeo, matInsulator)));
    collarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const riv = makeMesh(`bulb_collar_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(a) * L.rBase * 1.15, L.baseH + L.collarH * 0.52, Math.sin(a) * L.rBase * 1.15);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 2. Glass Globe Profile & Exact Envelope Evaluator
    const bulbProfile = [
        [0, L.neckStartY - 0.010 * S],
        [L.rNeck * 0.94, L.neckStartY - 0.010 * S],
        [L.rNeck * 0.98, L.neckStartY + L.globeH * 0.10],
        [L.rNeck * 1.14, L.neckStartY + L.globeH * 0.20],
        [L.rGlobe * 0.86, L.neckStartY + L.globeH * 0.34],
        [L.rGlobe * 0.99, L.neckStartY + L.globeH * 0.48],
        [L.rGlobe * 1.00, L.neckStartY + L.globeH * 0.58],
        [L.rGlobe * 0.92, L.neckStartY + L.globeH * 0.72],
        [L.rGlobe * 0.72, L.neckStartY + L.globeH * 0.85],
        [L.rGlobe * 0.42, L.neckStartY + L.globeH * 0.95],
        [L.rGlobe * 0.16, L.neckStartY + L.globeH * 0.99],
        [0, L.globeTopY]
    ];

    const evalBulbOuterR = (y) => {
        if (y <= bulbProfile[1][1]) return bulbProfile[1][0];
        for (let i = 1; i < bulbProfile.length - 1; i++) {
            const [r0, y0] = bulbProfile[i];
            const [r1, y1] = bulbProfile[i + 1];
            if (y <= y1) {
                const t = y1 > y0 ? (y - y0) / (y1 - y0) : 0;
                return r0 + (r1 - r0) * t;
            }
        }
        return 0;
    };

    const glassGeo = makeLatheProfile(bulbProfile, 22);
    animGroup.add(markNamedPart(makeMesh('bulb_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const crownPipGeo = makeLatheProfile([
        [0, L.globeTopY - 0.004 * S], [0.013 * S, L.globeTopY - 0.004 * S],
        [0.009 * S, L.globeTopY + 0.008 * S], [0, L.globeTopY + 0.012 * S]
    ], 10);
    animGroup.add(makeMesh('bulb_crown_nipple', crownPipGeo, matGlass, false));
    crownPipGeo.dispose();

    // 3. Internal Quartz Stem, Lead-In Wires & Energy-Core Filament (100% Opaque)
    const stemTopY = L.neckStartY + L.globeH * 0.42;
    const stemGeo = makeLatheProfile([
        [0, L.neckStartY - 0.008 * S],
        [L.rNeck * 0.60, L.neckStartY - 0.008 * S],
        [L.rNeck * 0.34, L.neckStartY + L.globeH * 0.12],
        [L.rNeck * 0.24, L.neckStartY + L.globeH * 0.28],
        [L.rNeck * 0.34, stemTopY - 0.008 * S],
        [L.rNeck * 0.18, stemTopY],
        [0, stemTopY]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('bulb_inner_stem', stemGeo, matStem, false)));
    stemGeo.dispose();

    const arborGeo = makeLatheProfile([
        [0, stemTopY - 0.004 * S], [0.016 * S, stemTopY + 0.002 * S],
        [0.014 * S, stemTopY + 0.014 * S], [0, stemTopY + 0.018 * S]
    ], 10);
    animGroup.add(makeMesh('bulb_arbor_button', arborGeo, matStem, false));
    arborGeo.dispose();

    const filSpanX = Math.min(L.rGlobe * 0.48, 0.056 * S);
    const filLowY = stemTopY + 0.018 * S;
    const filPeakY = L.neckStartY + L.globeH * 0.72;

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const wirePts = [
            [sgn * 0.010 * S, L.neckStartY + 0.004 * S, 0],
            [sgn * 0.014 * S, stemTopY + 0.004 * S, 0],
            [sgn * filSpanX * 0.65, filLowY + 0.018 * S, 0],
            [sgn * filSpanX, L.filamentCenterY + 0.012 * S, 0]
        ];
        const wireGeo = makeTaperedTube(wirePts, 0.0042 * S, 10, 6);
        animGroup.add(makeMesh(`bulb_lead_wire_${sideTag}`, wireGeo, matWire, false));
        wireGeo.dispose();
    }

    for (const [si, zSgn] of [[1, 1], [2, -1]]) {
        const supPts = [
            [0, stemTopY + 0.010 * S, 0],
            [0, filLowY + 0.036 * S, zSgn * 0.016 * S],
            [0, filPeakY - 0.006 * S, zSgn * 0.008 * S]
        ];
        const supGeo = makeTaperedTube(supPts, 0.0030 * S, 8, 6);
        animGroup.add(makeMesh(`bulb_support_wire_${si}`, supGeo, matWire, false));
        supGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.filamentCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    const filLocalPeak = filPeakY - L.filamentCenterY;
    const filLocalDip = (filLowY + 0.022 * S) - L.filamentCenterY;
    const filPts = [
        [filSpanX, 0.010 * S, 0],
        [filSpanX * 0.82, filLocalPeak * 0.78, 0.014 * S],
        [filSpanX * 0.42, filLocalPeak, 0.008 * S],
        [0, filLocalDip, -0.010 * S],
        [-filSpanX * 0.42, filLocalPeak, 0.008 * S],
        [-filSpanX * 0.82, filLocalPeak * 0.78, 0.014 * S],
        [-filSpanX, 0.010 * S, 0]
    ];
    const filGeo = makeTaperedTube(filPts, 0.0062 * S, 18, 6);
    corePivot.add(markNamedPart(makeMesh('bulb_filament_core', filGeo, matFilament, false)));
    filGeo.dispose();

    const bridgeBeadGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    const bridgeBead = makeMesh('bulb_filament_bridge', bridgeBeadGeo, matFilament, false);
    bridgeBead.position.set(0, filLocalDip, -0.010 * S);
    corePivot.add(bridgeBead);
    bridgeBeadGeo.dispose();

    // 4. Optional Workshop Brass Protective Wire Cage & Hanging Spare-Part Tag
    if (L.hasProtectiveCage) {
        const clampY = L.baseH + L.collarH * 0.52;
        const clampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBase * 1.12, clampY - 0.010 * S],
            [L.rBase * 1.32, clampY - 0.008 * S],
            [L.rBase * 1.32, clampY + 0.008 * S],
            [L.rBase * 1.12, clampY + 0.010 * S]
        ], 18));
        animGroup.add(markNamedPart(makeMesh('bulb_cage_clamp_ring', clampGeo, matBrass)));
        clampGeo.dispose();

        const boltGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.4);
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const bolt = makeMesh(`bulb_cage_clamp_bolt_${sideTag}`, boltGeo, matBrass);
            bolt.position.set(sgn * (L.rBase * 1.34), clampY, 0);
            animGroup.add(bolt);
        }
        boltGeo.dispose();

        const crownCapY = L.globeTopY + 0.018 * S;
        const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, crownCapY - 0.008 * S],
            [0.036 * S, crownCapY - 0.008 * S],
            [0.042 * S, crownCapY + 0.004 * S],
            [0.026 * S, crownCapY + 0.014 * S],
            [0, crownCapY + 0.016 * S]
        ], 14));
        animGroup.add(markNamedPart(makeMesh('bulb_cage_crown_cap', crownCapGeo, matBrass)));
        crownCapGeo.dispose();

        const hookPts = [
            [0, crownCapY + 0.010 * S, 0],
            [0, crownCapY + 0.034 * S, 0],
            [0.018 * S, crownCapY + 0.052 * S, 0],
            [0.026 * S, crownCapY + 0.038 * S, 0],
            [0.016 * S, crownCapY + 0.026 * S, 0]
        ];
        const hookGeo = makeTaperedTube(hookPts, 0.0065 * S, 12, 6);
        animGroup.add(markNamedPart(makeMesh('bulb_cage_hook', hookGeo, matBrass)));
        hookGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            const segs = 9;
            for (let k = 0; k <= segs; k++) {
                const t = k / segs;
                const y = clampY + t * (crownCapY - clampY);
                let r;
                if (k === 0) {
                    r = L.rBase * 1.24;
                } else if (k === segs) {
                    r = 0.030 * S;
                } else {
                    r = Math.max(evalBulbOuterR(y) + 0.013 * S, 0.032 * S);
                }
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0065 * S, 14, 6);
            animGroup.add(makeMesh(`bulb_cage_rib_${i + 1}`, ribGeo, matBrass));
            ribGeo.dispose();
        }

        const eqY = L.globeCenterY;
        const rEq = evalBulbOuterR(eqY) + 0.015 * S;
        const eqGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rEq - 0.005 * S, eqY - 0.007 * S],
            [rEq + 0.006 * S, eqY - 0.006 * S],
            [rEq + 0.006 * S, eqY + 0.006 * S],
            [rEq - 0.005 * S, eqY + 0.007 * S]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('bulb_cage_equator_band', eqGeo, matBrass)));
        eqGeo.dispose();

        // Hanging Spare-Part Tag staggered at azimuth 0° (+Z), strictly outside max bulb+cage radius
        const tagW = 0.068 * S;
        const tagH = 0.086 * S;
        const tagD = 0.009 * S;
        const tagCenterY = L.globeCenterY - 0.038 * S;
        const tagTopY = tagCenterY + tagH * 0.5;
        const tagZ = rEq + 0.015 * S;

        const cordPts = [
            [0, eqY, rEq + 0.002 * S],
            [0, (eqY + tagTopY) * 0.5, tagZ],
            [0, tagTopY - 0.004 * S, tagZ]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0035 * S, 6, 5);
        animGroup.add(makeMesh('bulb_spare_tag_cord', cordGeo, matCord));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.0035 * S, 1, 2.4);
        const tagMesh = markNamedPart(makeMesh('bulb_spare_tag_card', tagGeo, matTag));
        tagMesh.position.set(0, tagCenterY, tagZ);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('bulb_spare_tag_decal', tagMesh, matTagDecal, [tagW * 0.88, tagH * 0.88], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    addSocket('pickup_center', animGroup, [0, L.globeCenterY * 0.85, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_lightbulb_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}