// Asset: scorpion_stinger | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi
// Segmented chitinous metasoma, translucent venom telson, barbed aculeus & alchemist harvest mount.

export const meta = {
    id: 'scorpion_stinger',
    name: 'Scorpion Stinger',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'alchemy_reagent', 'monster_drop'],
    sceneTags: ['scorpion', 'stinger', 'venom', 'loot', 'pickup', 'alchemy', 'reagent', 'desert', 'monster', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        species: { type: 'select', group: 'style', default: 'desert_emperor', options: ['desert_emperor', 'sand_stalker', 'volcanic_dread'] },
        venomColor: { type: 'color', group: 'style', default: '' },
        curveArc: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hasHarvestMount: { type: 'boolean', group: 'structure', default: true },
        hasVenomDrip: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emperor Venom Stinger', values: { species: 'desert_emperor', venomColor: '', curveArc: 1.0, hasHarvestMount: true, hasVenomDrip: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Raw Sand Stinger', values: { species: 'sand_stalker', venomColor: '', curveArc: 0.80, hasHarvestMount: false, hasVenomDrip: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Dread Monarch Trophy', values: { species: 'volcanic_dread', venomColor: '', curveArc: 1.22, hasHarvestMount: true, hasVenomDrip: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Toxin Glow', values: { species: 'desert_emperor', venomColor: '#00E5FF', curveArc: 1.05, hasHarvestMount: true, hasVenomDrip: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Fang Harvest', values: { species: 'sand_stalker', venomColor: '#FF3B6B', curveArc: 1.15, hasHarvestMount: false, hasVenomDrip: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['venom_elixir_vial', 'desert_alchemist_satchel', 'chitin_fang_dagger', 'scarab_amber_amulet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const species = pick(options.species, ['desert_emperor', 'sand_stalker', 'volcanic_dread'], 'desert_emperor');
    const venomColor = typeof options.venomColor === 'string' ? options.venomColor.trim() : '';
    const curveArc = clamp(options.curveArc, 0.75, 1.25, 1.0);
    const hasHarvestMount = options.hasHarvestMount !== undefined ? Boolean(options.hasHarvestMount) : true;
    const hasVenomDrip = options.hasVenomDrip !== undefined ? Boolean(options.hasVenomDrip) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ species, venomColor, curveArc, hasHarvestMount, hasVenomDrip, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: species === 'volcanic_dread' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        desert_emperor: { chitin: '#3B2838', chitinDark: '#231722', ventral: '#C99E67', barb: '#1A151D', sac: '#7CF57A', venom: '#4CFF66', brass: '#D4A24C', leather: '#6E4726' },
        sand_stalker: { chitin: '#B9783C', chitinDark: '#7C4B22', ventral: '#E2C285', barb: '#2C221E', sac: '#D4FF6E', venom: '#A8FF3B', brass: '#C89B54', leather: '#5A3A22' },
        volcanic_dread: { chitin: '#2A232B', chitinDark: '#19141A', ventral: '#944332', barb: '#141118', sac: '#FF8450', venom: '#FF4B2B', brass: '#D99B3D', leather: '#472B1C' }
    };
    const pal = PALETTES[species] || PALETTES.desert_emperor;
    const venomHex = resolveHex(venomColor, pal.venom);

    const L = strictLayout({
        S,
        arc: curveArc,
        rSeg1: 0.064 * S,
        rSeg2: 0.056 * S,
        rSeg3: 0.048 * S,
        rTelson: 0.072 * S,
        rBarb: 0.022 * S,
        rDrip: 0.017 * S,
        seg1Y: 0.062 * S,
        seg1Z: -0.042 * S,
        seg2Y: 0.162 * S,
        seg2Z: -0.092 * S * curveArc,
        seg3Y: 0.270 * S,
        seg3Z: -0.078 * S * curveArc,
        telsonY: 0.352 * S,
        telsonZ: -0.004 * S * curveArc,
        tipY: (0.242 + (1.0 - curveArc) * 0.028) * S,
        tipZ: 0.148 * S * curveArc,
        centerY: 0.215 * S
    });

    const matChitin = makeMat('mat_stinger_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.38, metalness: 0.08, microKind: 'scales', weathering: roleProfile.weatheringPreset
    });
    const matChitinDark = makeMat('mat_stinger_joint', 'secondary_trim', {
        color: pal.chitinDark, roughness: 0.62, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matVentral = makeMat('mat_stinger_ventral', 'organic_skin', {
        color: pal.ventral, roughness: 0.78, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBarb = makeMat('mat_stinger_barb', 'metal_hardware', {
        color: pal.barb, roughness: 0.14, metalness: 0.22, hdrMetalness: 0.45
    });
    const matVenomSac = makeMat('mat_venom_sac_glass', 'glass_clear', {
        color: pal.sac, roughness: 0.10, metalness: 0.08, transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matVenomCore = makeMat('mat_venom_core', 'emissive_core', {
        color: venomHex, roughness: 0.12, metalness: 0.04,
        emissive: venomHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: venomHex, dayEmissiveIntensity: 0.42,
        nightEmissive: venomHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matBrass = makeMat('mat_harvest_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_harvest_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matParchment = makeMat('mat_harvest_parchment', 'wood_natural', {
        color: '#E6D4B3', roughness: 0.84, metalness: 0.0, microKind: 'cloth'
    });

    const decalTagMat = makeCanvasDecal('decal_venom_tag', (ctx, w, h) => {
        ctx.fillStyle = '#EAD7B5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#2B1F28';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.36, w * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#EAD7B5';
        ctx.beginPath();
        ctx.arc(w * 0.43, h * 0.34, w * 0.04, 0, Math.PI * 2);
        ctx.arc(w * 0.57, h * 0.34, w * 0.04, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3B7A3B';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.50);
        ctx.quadraticCurveTo(w * 0.62, h * 0.64, w * 0.5, h * 0.70);
        ctx.quadraticCurveTo(w * 0.38, h * 0.64, w * 0.5, h * 0.50);
        ctx.fill();
        ctx.fillStyle = '#3A2318';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('TOXIN', w * 0.5, h * 0.88, w * 0.76);
    }, { size: 256, roughness: 0.82, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.species] || PALETTES.desert_emperor;
        const vHex = rHex(applied.venomColor, p.venom);
        if (matByName.mat_stinger_chitin) matByName.mat_stinger_chitin.color.set(p.chitin);
        if (matByName.mat_stinger_joint) matByName.mat_stinger_joint.color.set(p.chitinDark);
        if (matByName.mat_stinger_ventral) matByName.mat_stinger_ventral.color.set(p.ventral);
        if (matByName.mat_stinger_barb) matByName.mat_stinger_barb.color.set(p.barb);
        if (matByName.mat_venom_sac_glass) matByName.mat_venom_sac_glass.color.set(p.sac);
        if (matByName.mat_harvest_brass) matByName.mat_harvest_brass.color.set(p.brass);
        if (matByName.mat_harvest_leather) matByName.mat_harvest_leather.color.set(p.leather);
        if (matByName.mat_venom_core) {
            matByName.mat_venom_core.color.set(vHex);
            setDayEmissive(matByName.mat_venom_core, vHex, 0.42);
            setNightEmissive(matByName.mat_venom_core, vHex, 1.45);
        }
    });

    // Grounded ventral chitin foot pad so Segment 1 sits flat and stable on y = 0
    const soleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSeg1 * 1.92, 0.032 * S, 0.135 * S, 0.012 * S, 2, 2.4));
    const soleMesh = markNamedPart(makeMesh('stinger_base_sole', soleGeo, matVentral));
    soleMesh.position.set(0, 0.016 * S, L.seg1Z - 0.005 * S);
    animGroup.add(soleMesh);
    soleGeo.dispose();

    // Three articulated metasoma carapace segments curving backward -> up -> forward
    const segDefs = [
        { name: 'stinger_seg_1', r: L.rSeg1, h: 0.118 * S, pos: [0, L.seg1Y, L.seg1Z], rotX: -0.92 },
        { name: 'stinger_seg_2', r: L.rSeg2, h: 0.122 * S, pos: [0, L.seg2Y, L.seg2Z], rotX: -0.22 },
        { name: 'stinger_seg_3', r: L.rSeg3, h: 0.115 * S, pos: [0, L.seg3Y, L.seg3Z], rotX: 0.56 }
    ];

    segDefs.forEach((seg, idx) => {
        const shellGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            seg.r * 2.02, seg.h, seg.r * 1.88, seg.r * 0.42, { segments: 2, smoothness: 2.35, taper: 0.88 }
        ));
        const shellMesh = markNamedPart(makeMesh(seg.name, shellGeo, matChitin));
        shellMesh.position.set(seg.pos[0], seg.pos[1], seg.pos[2]);
        shellMesh.rotation.set(seg.rotX, 0, 0);
        animGroup.add(shellMesh);
        shellGeo.dispose();

        // Ventral bone/ochre armor plate nestled on inner curve (+Z/+Y side)
        const ventGeo = makeRoundedBox(seg.r * 1.48, seg.h * 0.72, seg.r * 0.52, seg.r * 0.16, 2, 2.3);
        const ventMesh = makeMesh(`stinger_ventral_plate_${idx + 1}`, ventGeo, matVentral);
        ventMesh.position.set(0, 0, seg.r * 0.78);
        shellMesh.add(ventMesh);
        ventGeo.dispose();

        // Dorsal armored keel ridge along the outer back spine (-Z side)
        const keelGeo = bakeConvexEdgeHighlight(makeRoundedBox(seg.r * 0.44, seg.h * 0.84, seg.r * 0.58, seg.r * 0.14, 2, 2.2));
        const keelMesh = makeMesh(`stinger_dorsal_keel_${idx + 1}`, keelGeo, matChitinDark);
        keelMesh.position.set(0, 0.004 * S, -seg.r * 0.86);
        shellMesh.add(keelMesh);
        keelGeo.dispose();
    });

    // Sealed severed basal cross-section cap on the front-bottom of Segment 1
    const cutCapGeo = makeLatheProfile([
        [0, 0], [L.rSeg1 * 0.78, 0], [L.rSeg1 * 0.84, 0.018 * S], [L.rSeg1 * 0.65, 0.026 * S], [0, 0.028 * S]
    ], 14);
    const cutCapMesh = makeMesh('stinger_cut_cap', cutCapGeo, matVentral);
    cutCapMesh.position.set(0, L.seg1Y - 0.032 * S, L.seg1Z + 0.048 * S);
    cutCapMesh.rotation.set(Math.PI * 0.5 - 0.92, 0, 0);
    animGroup.add(cutCapMesh);
    cutCapGeo.dispose();

    // Flexible chitinous joint collars bridging adjacent segments cleanly
    const jointDefs = [
        { name: 'stinger_joint_1', r: L.rSeg2 * 0.92, pos: [0, (L.seg1Y + L.seg2Y) * 0.5, (L.seg1Z + L.seg2Z) * 0.5], rotX: -0.56 },
        { name: 'stinger_joint_2', r: L.rSeg3 * 0.92, pos: [0, (L.seg2Y + L.seg3Y) * 0.5, (L.seg2Z + L.seg3Z) * 0.5], rotX: 0.18 },
        { name: 'stinger_joint_3', r: L.rSeg3 * 0.84, pos: [0, (L.seg3Y + L.telsonY) * 0.5, (L.seg3Z + L.telsonZ) * 0.5], rotX: 0.94 }
    ];
    for (const j of jointDefs) {
        const jGeo = makeLatheProfile([
            [0, -0.022 * S], [j.r * 0.86, -0.022 * S], [j.r * 1.04, 0], [j.r * 0.86, 0.022 * S], [0, 0.022 * S]
        ], 14);
        const jMesh = makeMesh(j.name, jGeo, matChitinDark);
        jMesh.position.set(j.pos[0], j.pos[1], j.pos[2]);
        jMesh.rotation.set(j.rotX, 0, 0);
        animGroup.add(jMesh);
        jGeo.dispose();
    }

    // Lateral chitin spurs flanking Segment 2 for rich top-down and back-3/4 silhouette
    for (const side of [-1, 1]) {
        const tag = side > 0 ? 'l' : 'r';
        const spurPts = [
            [side * L.rSeg2 * 0.72, L.seg2Y - 0.012 * S, L.seg2Z],
            [side * L.rSeg2 * 1.28, L.seg2Y + 0.014 * S, L.seg2Z - 0.026 * S],
            [side * L.rSeg2 * 1.44, L.seg2Y + 0.044 * S, L.seg2Z - 0.048 * S]
        ];
        const spurGeo = makeTaperedTube(spurPts, [0.016 * S, 0.011 * S, 0.003 * S], 8, 8);
        animGroup.add(makeMesh(`stinger_flank_spur_${tag}`, spurGeo, matChitinDark));
        spurGeo.dispose();
    }

    // Bulbous Venom Telson: dorsal chitin hood + translucent venom sac + core_pivot opaque glowing gland
    const hoodGeo = bakeConvexEdgeHighlight(makeSmoothBlob(L.rTelson * 0.96, {
        wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.2, scaleX: 1.04, scaleY: 0.76, scaleZ: 1.24, seed: 11
    }));
    const hoodMesh = markNamedPart(makeMesh('stinger_telson_hood', hoodGeo, matChitin));
    hoodMesh.position.set(0, L.telsonY + 0.022 * S, L.telsonZ - 0.008 * S);
    hoodMesh.rotation.set(0.28, 0, 0);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const sacGeo = makeSmoothBlob(L.rTelson * 0.92, {
        wSeg: 16, hSeg: 12, amp: 0.03, freq: 1.8, scaleX: 0.96, scaleY: 0.88, scaleZ: 1.18, seed: 23
    });
    const sacMesh = markNamedPart(makeMesh('stinger_telson_sac', sacGeo, matVenomSac, false));
    sacMesh.position.set(0, L.telsonY - 0.008 * S, L.telsonZ + 0.004 * S);
    sacMesh.rotation.set(0.24, 0, 0);
    animGroup.add(sacMesh);
    sacGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.telsonY - 0.008 * S, L.telsonZ + 0.004 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { bobAmpMeters: 0.004 * S, bobHz: 1.4 }
    });
    markNamedPart(corePivot);

    const coreGeo = makeSmoothBlob(L.rTelson * 0.66, {
        wSeg: 14, hSeg: 10, amp: 0.05, freq: 2.4, scaleX: 0.92, scaleY: 0.82, scaleZ: 1.12, seed: 37
    });
    const coreMesh = markNamedPart(makeMesh('stinger_venom_core', coreGeo, matVenomCore, false));
    coreMesh.rotation.set(0.24, 0, 0);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const bubGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [idx, bx, by, bz, bs] of [
        [1, 0.022, 0.014, 0.024, 1.0],
        [2, -0.020, -0.012, 0.018, 0.82]
    ]) {
        const bub = makeMesh(`stinger_venom_bubble_${idx}`, bubGeo, matVenomCore, false);
        bub.position.set(bx * S, by * S, bz * S);
        bub.scale.setScalar(bs);
        corePivot.add(bub);
    }
    bubGeo.dispose();

    // Sweeping Curved Barbed Aculeus (Stinger Needle)
    const barbPts = [
        [0, L.telsonY + 0.002 * S, L.telsonZ + L.rTelson * 0.72],
        [0, L.telsonY + 0.014 * S, L.telsonZ + 0.095 * S * L.arc],
        [0, L.telsonY - 0.022 * S, L.telsonZ + 0.136 * S * L.arc],
        [0, L.tipY, L.tipZ]
    ];
    const barbGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        barbPts, [L.rBarb * 1.18, L.rBarb * 0.86, L.rBarb * 0.44, 0.003 * S], 18, 10
    ));
    animGroup.add(markNamedPart(makeMesh('stinger_aculeus_barb', barbGeo, matBarb)));
    barbGeo.dispose();

    // Dorsal reinforcing chitin ridge along upper curve of the aculeus
    const ridgePts = [
        [0, L.telsonY + 0.024 * S, L.telsonZ + L.rTelson * 0.56],
        [0, L.telsonY + 0.032 * S, L.telsonZ + 0.088 * S * L.arc],
        [0, L.telsonY + 0.002 * S, L.telsonZ + 0.124 * S * L.arc]
    ];
    const ridgeGeo = makeTaperedTube(ridgePts, [0.011 * S, 0.007 * S, 0.0025 * S], 12, 6, { profile: 'd_trim' });
    animGroup.add(makeMesh('stinger_aculeus_ridge', ridgeGeo, matChitinDark));
    ridgeGeo.dispose();

    // Wicked secondary micro-barb spur near inner curve of the stinger tip
    const microBarbPts = [
        [0, L.telsonY - 0.028 * S, L.telsonZ + 0.124 * S * L.arc],
        [0, L.telsonY - 0.056 * S, L.telsonZ + 0.102 * S * L.arc]
    ];
    const microBarbGeo = makeTaperedTube(microBarbPts, [0.008 * S, 0.002 * S], 6, 6);
    animGroup.add(makeMesh('stinger_micro_barb', microBarbGeo, matBarb));
    microBarbGeo.dispose();

    // Optional Venom Drip & Glowing Toxin Conduits (Structure Knob 1)
    if (hasVenomDrip) {
        const dripGeo = makeLatheProfile([
            [0, -L.rDrip * 1.65], [L.rDrip * 0.85, -L.rDrip * 1.15],
            [L.rDrip, -L.rDrip * 0.55], [L.rDrip * 0.45, 0.006 * S], [0, 0.014 * S]
        ], 12);
        const dripMesh = markNamedPart(makeMesh('stinger_tip_droplet', dripGeo, matVenomCore, false));
        dripMesh.position.set(0, L.tipY - 0.004 * S, L.tipZ);
        animGroup.add(dripMesh);
        dripGeo.dispose();

        for (const side of [-1, 1]) {
            const tag = side > 0 ? 'l' : 'r';
            const veinPts = [
                [side * L.rTelson * 0.62, L.telsonY - 0.008 * S, L.telsonZ - 0.012 * S],
                [side * L.rTelson * 0.72, L.telsonY - 0.004 * S, L.telsonZ + 0.036 * S * L.arc],
                [side * L.rBarb * 0.85, L.telsonY + 0.004 * S, L.telsonZ + 0.072 * S * L.arc]
            ];
            const veinGeo = makeTaperedTube(veinPts, [0.007 * S, 0.0055 * S, 0.0035 * S], 10, 6);
            animGroup.add(makeMesh(`stinger_venom_vein_${tag}`, veinGeo, matVenomCore, false));
            veinGeo.dispose();
        }

        const vCollarGeo = makeLatheProfile([
            [L.rBarb * 0.92, -0.006 * S], [L.rBarb * 1.32, -0.003 * S],
            [L.rBarb * 1.32, 0.005 * S], [L.rBarb * 0.92, 0.006 * S]
        ], 12);
        const vCollar = makeMesh('stinger_aculeus_collar', vCollarGeo, matVenomCore, false);
        vCollar.position.set(0, L.telsonY + 0.006 * S, L.telsonZ + L.rTelson * 0.76);
        vCollar.rotation.set(Math.PI * 0.5, 0, 0);
        animGroup.add(vCollar);
        vCollarGeo.dispose();
    }

    // Optional Alchemist Harvest Mount: leather cuff, brass rings, asymmetric D-ring & specimen tag (Structure Knob 2)
    if (hasHarvestMount) {
        const cuffGeo = makeLatheProfile([
            [L.rSeg1 * 0.96, -0.032 * S], [L.rSeg1 * 1.16, -0.028 * S],
            [L.rSeg1 * 1.16, 0.028 * S], [L.rSeg1 * 0.96, 0.032 * S]
        ], 16);
        const cuffMesh = markNamedPart(makeMesh('harvest_leather_wrap', cuffGeo, matLeather));
        cuffMesh.position.set(0, L.seg1Y, L.seg1Z);
        cuffMesh.rotation.set(-0.92, 0, 0);
        animGroup.add(cuffMesh);
        cuffGeo.dispose();

        const bRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rSeg1 * 1.04, -0.008 * S], [L.rSeg1 * 1.24, -0.006 * S],
            [L.rSeg1 * 1.24, 0.006 * S], [L.rSeg1 * 1.04, 0.008 * S]
        ], 16));
        for (const [rIdx, yOff] of [[1, -0.024 * S], [2, 0.024 * S]]) {
            const bRing = makeMesh(`harvest_brass_ring_${rIdx}`, bRingGeo, matBrass);
            bRing.position.set(0, yOff, 0);
            cuffMesh.add(bRing);
        }
        bRingGeo.dispose();

        const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rSeg1 * 0.94, 0], [L.rSeg1 * 0.98, 0.016 * S], [L.rSeg1 * 0.72, 0.024 * S], [0, 0.024 * S]
        ], 14));
        const ferrule = makeMesh('harvest_end_ferrule', ferruleGeo, matBrass);
        ferrule.position.set(0, L.seg1Y - 0.034 * S, L.seg1Z + 0.052 * S);
        ferrule.rotation.set(Math.PI * 0.5 - 0.92, 0, 0);
        animGroup.add(ferrule);
        ferruleGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const rivet = makeMesh(`harvest_rivet_${i + 1}`, rivetGeo, matBrass);
            rivet.position.set(Math.cos(ang) * L.rSeg1 * 1.22, 0, Math.sin(ang) * L.rSeg1 * 1.22);
            cuffMesh.add(rivet);
        }
        rivetGeo.dispose();

        // Asymmetric brass carry bail on -X side of the harvest collar
        const bailPts = [
            [-L.rSeg1 * 1.12, L.seg1Y + 0.010 * S, L.seg1Z - 0.014 * S],
            [-L.rSeg1 * 1.56, L.seg1Y - 0.008 * S, L.seg1Z - 0.010 * S],
            [-L.rSeg1 * 1.56, L.seg1Y - 0.016 * S, L.seg1Z + 0.022 * S],
            [-L.rSeg1 * 1.12, L.seg1Y - 0.012 * S, L.seg1Z + 0.020 * S]
        ];
        const bailGeo = bakeConvexEdgeHighlight(makeTaperedTube(bailPts, 0.0075 * S, 12, 8));
        animGroup.add(markNamedPart(makeMesh('harvest_carry_ring', bailGeo, matBrass)));
        bailGeo.dispose();

        // Alchemist specimen tag on +X side connected via brass bracket strut
        const tagCenter = [L.rSeg1 * 1.52, L.seg1Y + 0.022 * S, L.seg1Z + 0.006 * S];
        makeStrutBetween(
            'harvest_tag_bracket',
            [L.rSeg1 * 0.95, L.seg1Y + 0.018 * S, L.seg1Z + 0.004 * S],
            [tagCenter[0] - 0.004 * S, tagCenter[1], tagCenter[2]],
            0.007 * S, matBrass, { embed: 0.010 * S, parent: animGroup }
        );

        const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.072 * S, 0.056 * S, 0.003 * S, 1, 2.4));
        const tagMesh = markNamedPart(makeMesh('harvest_specimen_tag', tagGeo, matParchment));
        tagMesh.position.set(tagCenter[0], tagCenter[1], tagCenter[2]);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('harvest_tag_decal', tagMesh, decalTagMat, [0.048 * S, 0.062 * S], {
            face: '+x', surfaceOffset: 0.0035 * S, parent: animGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_stinger_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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