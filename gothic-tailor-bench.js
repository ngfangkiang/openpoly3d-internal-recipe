// Asset: gothic_tailor_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Gothic Tailor Bench: carved dark-wood workbench, twin prismatic drawers, gothic spool hutch, lantern & sewing tools.

export const meta = {
    id: 'gothic_tailor_bench',
    name: 'Gothic Tailor Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'crafting_station', 'surface_placement'],
    sceneTags: ['gothic', 'victorian', 'tailor', 'workbench', 'desk', 'furniture', 'interior', 'crafting', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ebony_crimson', options: ['ebony_crimson', 'walnut_emerald', 'obsidian_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.48, min: 1.20, max: 1.72, step: 0.08 },
        hasSpoolRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Atelier Bench', values: { colorway: 'ebony_crimson', accentColor: '', widthSpan: 1.48, hasSpoolRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Seamster Table', values: { colorway: 'walnut_emerald', accentColor: '', widthSpan: 1.20, hasSpoolRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Master Bench', values: { colorway: 'obsidian_amethyst', accentColor: '', widthSpan: 1.72, hasSpoolRack: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Candlelight', values: { colorway: 'ebony_crimson', accentColor: '#FF9E2C', widthSpan: 1.44, hasSpoolRack: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Cutting Table', values: { colorway: 'walnut_emerald', accentColor: '#FF3B6B', widthSpan: 1.56, hasSpoolRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_dress_form', 'victorian_fabric_loom', 'gothic_sewing_stool', 'gothic_wardrobe_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ebony_crimson', 'walnut_emerald', 'obsidian_amethyst'], 'ebony_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.72, 1.48);
    const hasSpoolRack = options.hasSpoolRack !== undefined ? Boolean(options.hasSpoolRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSpoolRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

    const PALETTES = {
        ebony_crimson: {
            wood: '#3E2D28', woodTrim: '#5B4033', iron: '#2C313A', brass: '#D4A24C',
            velvet: '#9E2236', velvetAlt: '#4A2B45', leather: '#4B3326', parchment: '#F2E4C8', glow: '#FF9E2C'
        },
        walnut_emerald: {
            wood: '#633F26', woodTrim: '#472C1A', iron: '#323740', brass: '#D8AA52',
            velvet: '#1F6E52', velvetAlt: '#8B3A2E', leather: '#5A3A22', parchment: '#F5EAD4', glow: '#FFBE55'
        },
        obsidian_amethyst: {
            wood: '#312D3A', woodTrim: '#484154', iron: '#242730', brass: '#B8C4D0',
            velvet: '#6E358F', velvetAlt: '#2A4E6E', leather: '#3B3442', parchment: '#EDE4F2', glow: '#E070FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ebony_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = widthSpan * S;
    const deskD = 0.76 * S;
    const drawerW = clamp((deskW - 0.34 * S) * 0.5, 0.38 * S, 0.58 * S, 0.48 * S);

    const L = strictLayout({
        S,
        deskW,
        deskH: 0.78 * S,
        deskD,
        topThick: 0.056 * S,
        apronH: 0.155 * S,
        legH: 0.724 * S,
        drawerW,
        drawerH: 0.122 * S,
        drawerD: 0.54 * S,
        drawerStroke: 0.32 * S,
        rackH: 0.42 * S,
        rackD: 0.16 * S,
        shelfY: 0.19 * S,
        rBolt: 0.052 * S,
        rSpool: 0.022 * S,
        rPinHead: 0.006 * S
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matWoodTrim = makeMat('mat_bench_wood_trim', 'wood_natural', { color: pal.woodTrim, roughness: 0.68, metalness: 0.03 });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_bench_steel', 'metal_hardware', { color: '#C2CDD8', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matVelvet = makeMat('mat_bench_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matVelvetAlt = makeMat('mat_bench_velvet_alt', 'cloth_accent', { color: pal.velvetAlt, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_bench_leather', 'secondary_trim', { color: pal.leather, roughness: 0.78, metalness: 0.03, microKind: 'leather' });
    const matParchment = makeMat('mat_bench_parchment', 'primary_surface', { color: pal.parchment, roughness: 0.84, metalness: 0.01 });
    const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
        color: '#E6F2FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const spoolHexes = ['#C93B4B', '#D4A24C', '#F2E4C8', '#2E7D5B', '#7B3F9E', '#3A66A8'];
    const spoolMats = spoolHexes.map((hex, i) =>
        makeMat(`mat_spool_thread_${i}`, 'cloth_accent', { color: hex, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' })
    );

    const patternDecalMat = makeCanvasDecal('decal_sewing_pattern', (ctx, w, h) => {
        ctx.fillStyle = pal.parchment;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4F3A';
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 2;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        ctx.strokeStyle = '#8C333B';
        ctx.lineWidth = 3;
        ctx.setLineDash([10, 6]);
        ctx.beginPath();
        ctx.moveTo(80, 120);
        ctx.quadraticCurveTo(150, 90, 210, 155);
        ctx.quadraticCurveTo(225, 290, 195, 420);
        ctx.lineTo(85, 420);
        ctx.quadraticCurveTo(65, 280, 80, 120);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(275, 130);
        ctx.quadraticCurveTo(360, 105, 425, 175);
        ctx.lineTo(400, 415);
        ctx.lineTo(285, 415);
        ctx.quadraticCurveTo(255, 265, 275, 130);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#4A3628';
        ctx.lineWidth = 2;
        for (let i = 0; i <= 16; i++) {
            const tx = 48 + i * 26;
            ctx.beginPath();
            ctx.moveTo(tx, h - 42);
            ctx.lineTo(tx, h - (i % 4 === 0 ? 64 : 52));
            ctx.stroke();
        }

        ctx.fillStyle = '#3B281E';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('ATELIER NO. IV - CLOAK', w * 0.5, 68, w - 80);
        ctx.font = 'italic 18px Georgia, serif';
        ctx.fillText('BODICE & COLLAR CUT', w * 0.5, 96, w - 100);
    }, { width: 512, height: 512, roughness: 0.84, metalness: 0.01 });

    const plaqueDecalMat = makeCanvasDecal('decal_atelier_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2A211C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8C574';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER', w * 0.5, h * 0.52, w - 40);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ebony_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_trim) matByName.mat_bench_wood_trim.color.set(p.woodTrim);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_velvet) matByName.mat_bench_velvet.color.set(p.velvet);
        if (matByName.mat_bench_velvet_alt) matByName.mat_bench_velvet_alt.color.set(p.velvetAlt);
        if (matByName.mat_bench_leather) matByName.mat_bench_leather.color.set(p.leather);
        if (matByName.mat_bench_parchment) matByName.mat_bench_parchment.color.set(p.parchment);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.25);
            setNightEmissive(matByName.mat_bench_glow, g, 1.55);
        }
    });

    // ---- 1. Primary Tabletop, Under-Molding & Corner Forged Iron Brackets ----
    const topMesh = markNamedPart(makeMesh('bench_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.020 * S, 2, smooth)), matWood));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const moldingMesh = makeMesh('bench_top_molding', makeRoundedBox(L.deskW - 0.036 * S, 0.022 * S, L.deskD - 0.036 * S, 0.008 * S, 2, smooth), matWoodTrim);
    moldingMesh.position.set(0, L.deskH - L.topThick - 0.008 * S, 0);
    animGroup.add(moldingMesh);

    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 6, 5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const brk = makeMesh(`bench_corner_bracket_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.topThick + 0.014 * S, 0.088 * S, 0.008 * S, 1, 2.5)), matIron);
            brk.position.set(sx * (L.deskW * 0.5 - 0.038 * S), L.deskH - L.topThick * 0.5, sz * (L.deskD * 0.5 - 0.038 * S));
            animGroup.add(brk);
            const riv = makeMesh(`bench_corner_rivet_${tag}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.deskW * 0.5 - 0.018 * S), L.deskH + 0.008 * S, sz * (L.deskD * 0.5 - 0.018 * S));
            animGroup.add(riv);
        }
    }

    // ---- 2. Apron Frame, Gothic Rear Paneling & Divider Stiles ----
    const apronY = L.deskH - L.topThick - L.apronH * 0.5 - 0.008 * S;
    const legInsetX = L.deskW * 0.5 - 0.088 * S;
    const legInsetZ = L.deskD * 0.5 - 0.088 * S;

    const apronBack = markNamedPart(makeMesh('bench_apron_back', makeRecessedPanel(L.deskW - 0.14 * S, L.apronH, 0.042 * S, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }), matWood));
    apronBack.position.set(0, apronY, -legInsetZ);
    animGroup.add(apronBack);

    const archPts = [[-0.08 * S, -0.052 * S], [0.08 * S, -0.052 * S], [0.08 * S, 0.012 * S], [0.045 * S, 0.042 * S], [0, 0.056 * S], [-0.045 * S, 0.042 * S], [-0.08 * S, 0.012 * S]];
    const rearArchGeo = makeBeveledExtrude(archPts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
    for (const rx of [-L.deskW * 0.25, 0, L.deskW * 0.25]) {
        const arch = makeMesh(`bench_rear_gothic_arch_${rx < 0 ? 'r' : rx > 0 ? 'l' : 'c'}`, rearArchGeo, matWoodTrim);
        arch.position.set(rx, apronY, -legInsetZ - 0.020 * S);
        animGroup.add(arch);
    }
    rearArchGeo.dispose();

    makeStrutBetween('bench_rear_iron_bar', [-legInsetX, apronY - L.apronH * 0.58, -legInsetZ], [legInsetX, apronY - L.apronH * 0.58, -legInsetZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.016 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`bench_apron_side_${tag}`, makeRecessedPanel(0.042 * S, L.apronH, L.deskD - 0.15 * S, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWood);
        sideApron.position.set(sgn * legInsetX, apronY, 0);
        animGroup.add(sideApron);
    }

    const frontStileC = markNamedPart(makeMesh('bench_front_stile_center', makeRoundedBox(0.068 * S, L.apronH + 0.008 * S, 0.052 * S, 0.008 * S, 2, smooth), matWoodTrim));
    frontStileC.position.set(0, apronY, legInsetZ);
    animGroup.add(frontStileC);

    const plaqueFrame = makeMesh('bench_front_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.010 * S, 0.003 * S, 1, 2.5)), matBrass);
    mountOnBounds(plaqueFrame, frontStileC, '+z', 0.002 * S, [0, 0.012 * S, 0], animGroup);
    mountSurfaceDecal('bench_front_plaque_decal', plaqueFrame, plaqueDecalMat, [0.050 * S, 0.026 * S], { face: '+z', surfaceOffset: 0.0045 });

    const apronFloorRail = makeMesh('bench_drawer_rail_front', makeRoundedBox(L.deskW - 0.14 * S, 0.024 * S, 0.046 * S, 0.006 * S, 1, 2.5), matWoodTrim);
    apronFloorRail.position.set(0, apronY - L.apronH * 0.5 - 0.004 * S, legInsetZ - 0.004 * S);
    animGroup.add(apronFloorRail);

    // ---- 3. Turned Gothic Baluster Legs, Stretchers & Lower Fabric Shelf ----
    const legProfile = [
        [0, 0], [0.028 * S, 0], [0.032 * S, 0.055 * S], [0.022 * S, 0.10 * S],
        [0.038 * S, 0.18 * S], [0.026 * S, 0.24 * S], [0.028 * S, 0.44 * S],
        [0.042 * S, 0.52 * S], [0.032 * S, 0.59 * S], [0.038 * S, L.legH], [0, L.legH]
    ];
    const legGeo = makeLatheProfile(legProfile, 12);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.034 * S, 0.062 * S], [0.025 * S, 0.068 * S], [0, 0.068 * S]], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legInsetX;
            const lz = sz * legInsetZ;
            const leg = markNamedPart(makeMesh(`bench_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`bench_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(`bench_stretcher_side_${sx > 0 ? 'l' : 'r'}`, [sx * legInsetX, L.shelfY, -legInsetZ], [sx * legInsetX, L.shelfY, legInsetZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`bench_knee_brace_${sx > 0 ? 'l' : 'r'}`, [sx * legInsetX, L.shelfY + 0.01 * S, -legInsetZ + 0.02 * S], [sx * (legInsetX - 0.16 * S), apronY - 0.04 * S, -legInsetZ + 0.02 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const lowerShelf = markNamedPart(makeMesh('bench_lower_shelf', makeRoundedBox(L.deskW - 0.16 * S, 0.030 * S, L.deskD * 0.44, 0.010 * S, 2, smooth), matWoodTrim));
    lowerShelf.position.set(0, L.shelfY + 0.016 * S, -L.deskD * 0.12);
    animGroup.add(lowerShelf);

    const boltGeo = makeLatheProfile([[0, -0.22 * S], [L.rBolt, -0.22 * S], [L.rBolt, 0.22 * S], [0, 0.22 * S]], 12);
    const boltCoreGeo = makeLatheProfile([[0, -0.24 * S], [0.014 * S, -0.24 * S], [0.014 * S, 0.24 * S], [0, 0.24 * S]], 8);
    const lowerBolts = [
        { name: 'lower_bolt_crimson', x: -0.24 * S, z: -L.deskD * 0.14, mat: matVelvet, ry: 0.06 },
        { name: 'lower_bolt_plum', x: 0.22 * S, z: -L.deskD * 0.10, mat: matVelvetAlt, ry: -0.05 }
    ];
    for (const lb of lowerBolts) {
        const bMesh = makeMesh(lb.name, boltGeo, lb.mat);
        bMesh.rotation.set(0, lb.ry, Math.PI * 0.5);
        bMesh.position.set(lb.x, L.shelfY + 0.030 * S + L.rBolt - 0.008 * S, lb.z);
        const cMesh = makeMesh(`${lb.name}_core`, boltCoreGeo, matWood);
        cMesh.rotation.copy(bMesh.rotation);
        cMesh.position.copy(bMesh.position);
        animGroup.add(bMesh, cMesh);
    }

    // ---- 4. Twin Articulated Prismatic Drawers (drawer_l_pivot / drawer_r_pivot) ----
    const drawerCenterX = (L.drawerW * 0.5) + 0.048 * S;
    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 14);
    let drawerLOff = null;
    let drawerROff = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [sgn * drawerCenterX, apronY, legInsetZ + 0.004 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${tag}_offset`, { pos: [0, 0, openAmount * L.drawerStroke] });
        if (sgn > 0) drawerLOff = dOff;
        else drawerROff = dOff;

        const dBox = markNamedPart(makeMesh(`bench_drawer_box_${tag}`, makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWoodTrim));
        dBox.position.set(0, 0, -L.drawerD * 0.5);
        const dFront = makeMesh(`bench_drawer_front_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, smooth)), matWood);
        dFront.position.set(0, 0, 0.010 * S);
        const dTrim = makeMesh(`bench_drawer_trim_${tag}`, makeRoundedBox(L.drawerW - 0.036 * S, L.drawerH - 0.034 * S, 0.010 * S, 0.004 * S, 1, 2.5), matWoodTrim);
        dTrim.position.set(0, 0, 0.021 * S);
        const escutcheon = makeMesh(`bench_drawer_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.5)), matIron);
        escutcheon.position.set(0, 0, 0.026 * S);
        const pullBoss = makeMesh(`bench_drawer_boss_${tag}`, rivetGeo, matBrass);
        pullBoss.scale.set(1.4, 1.4, 1.2);
        pullBoss.position.set(0, 0.006 * S, 0.031 * S);
        const pullRing = makeMesh(`bench_drawer_ring_${tag}`, ringGeo, matBrass);
        pullRing.position.set(0, -0.012 * S, 0.035 * S);
        pullRing.rotation.x = 0.18;
        dOff.add(dBox, dFront, dTrim, escutcheon, pullBoss, pullRing);

        if (sgn > 0) {
            const swatchA = makeMesh('drawer_l_swatch_crimson', makeRoundedBox(L.drawerW * 0.52, 0.022 * S, 0.18 * S, 0.008 * S, 1, 2.3), matVelvet);
            swatchA.position.set(-0.04 * S, -L.drawerH * 0.24, -L.drawerD * 0.36);
            swatchA.rotation.y = 0.08;
            const swatchB = makeMesh('drawer_l_swatch_parchment', makeRoundedBox(L.drawerW * 0.44, 0.018 * S, 0.15 * S, 0.007 * S, 1, 2.3), matParchment);
            swatchB.position.set(0.05 * S, -L.drawerH * 0.08, -L.drawerD * 0.38);
            swatchB.rotation.y = -0.10;
            dOff.add(swatchA, swatchB);
        } else {
            const chalk = makeMesh('drawer_r_tailor_chalk', makeRoundedBox(0.07 * S, 0.016 * S, 0.07 * S, 0.005 * S, 1, 2.4), matParchment);
            chalk.position.set(-0.06 * S, -L.drawerH * 0.28, -L.drawerD * 0.32);
            chalk.rotation.y = 0.32;
            const tapeRoll = makeMesh('drawer_r_measure_tape', makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.028 * S], [0, 0.028 * S]], 12), matBrass);
            tapeRoll.position.set(0.06 * S, -L.drawerH * 0.36, -L.drawerD * 0.36);
            dOff.add(chalk, tapeRoll);
        }
    }
    ringGeo.dispose();

    // ---- 5. Tabletop Artisan Storytelling Props (Cutting Mat, Pattern Decal, Velvet Bolt, Shears, Pincushion) ----
    const matX = -L.deskW * 0.12;
    const matZ = 0.06 * S;
    const cutMat = markNamedPart(makeMesh('bench_cutting_mat', makeRoundedBox(L.deskW * 0.48, 0.010 * S, L.deskD * 0.54, 0.004 * S, 1, 2.5), matLeather));
    cutMat.position.set(matX, L.deskH + 0.005 * S, matZ);
    animGroup.add(cutMat);

    const patternSlab = makeMesh('bench_pattern_sheet', makeRoundedBox(0.36 * S, 0.006 * S, 0.30 * S, 0.002 * S, 1, 2.6), matParchment);
    patternSlab.position.set(matX - 0.02 * S, L.deskH + 0.012 * S, matZ + 0.01 * S);
    patternSlab.rotation.y = -0.05;
    animGroup.add(patternSlab);
    mountSurfaceDecal('bench_pattern_decal', patternSlab, patternDecalMat, [0.34 * S, 0.28 * S], { face: '+y', surfaceOffset: 0.0045 });

    // Tabletop Velvet Fabric Bolt & Draped Cloth Tail
    const topBoltX = L.deskW * 0.30;
    const topBoltZ = 0.04 * S;
    const topBolt = markNamedPart(makeMesh('bench_velvet_bolt', boltGeo, matVelvet));
    topBolt.rotation.set(0, 0.16, Math.PI * 0.5);
    topBolt.position.set(topBoltX, L.deskH + L.rBolt - 0.006 * S, topBoltZ);
    const topBoltCore = makeMesh('bench_velvet_bolt_core', boltCoreGeo, matWoodTrim);
    topBoltCore.rotation.copy(topBolt.rotation);
    topBoltCore.position.copy(topBolt.position);
    animGroup.add(topBolt, topBoltCore);

    const drapeGeo = makeSubdividedSheet(0.34 * S, 0.24 * S, 0.008 * S, { segX: 8, segY: 6, topWidthRatio: 0.96, bottomWidthRatio: 1.06, pleatAmp: 0.006 * S, pleatCount: 3 });
    const drapeMesh = makeMesh('bench_velvet_drape', drapeGeo, matVelvet);
    drapeMesh.rotation.set(Math.PI * 0.5, 0, -0.16);
    drapeMesh.position.set(topBoltX - 0.02 * S, L.deskH + 0.008 * S, topBoltZ + 0.14 * S);
    animGroup.add(drapeMesh);
    boltGeo.dispose();
    boltCoreGeo.dispose();

    // Forged Tailor's Shears
    const shearX = matX + L.deskW * 0.22;
    const shearZ = 0.18 * S;
    const bladePts = [[0, -0.012 * S], [0.16 * S, -0.004 * S], [0.19 * S, 0.004 * S], [0.02 * S, 0.016 * S], [-0.04 * S, 0.008 * S]];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.005 * S, 0.0015 * S, { axis: 'y', bevelSegments: 1 });
    for (const idx of [0, 1]) {
        const b = makeMesh(`bench_shears_blade_${idx}`, bladeGeo, matSteel);
        b.position.set(shearX, L.deskH + 0.013 * S + idx * 0.005 * S, shearZ);
        b.rotation.y = (idx === 0 ? 0.35 : 0.62);
        animGroup.add(b);
    }
    bladeGeo.dispose();
    const shearPivotRiv = makeMesh('bench_shears_rivet', rivetGeo, matBrass);
    shearPivotRiv.position.set(shearX + 0.022 * S, L.deskH + 0.022 * S, shearZ - 0.012 * S);
    animGroup.add(shearPivotRiv);

    const loopGeo = new THREE.TorusGeometry(0.022 * S, 0.0045 * S, 6, 12);
    for (const [idx, ox, oz] of [[0, -0.048 * S, 0.022 * S], [1, -0.036 * S, -0.022 * S]]) {
        const lp = makeMesh(`bench_shears_loop_${idx}`, loopGeo, matBrass);
        lp.rotation.x = Math.PI * 0.5;
        lp.position.set(shearX + ox, L.deskH + 0.016 * S, shearZ + oz);
        animGroup.add(lp);
    }
    loopGeo.dispose();

    // Velvet Pincushion in Turned Brass Cup
    const pinX = -L.deskW * 0.38;
    const pinZ = 0.18 * S;
    const cupGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.044 * S, 0.028 * S], [0.038 * S, 0.034 * S], [0, 0.034 * S]], 12);
    const pinCup = markNamedPart(makeMesh('bench_pincushion_cup', cupGeo, matBrass));
    pinCup.position.set(pinX, L.deskH - 0.002 * S, pinZ);
    const pinDome = makeMesh('bench_pincushion_velvet', makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.05, scaleY: 0.78, scaleZ: 1.05 }), matVelvet);
    pinDome.position.set(pinX, L.deskH + 0.042 * S, pinZ);
    animGroup.add(pinCup, pinDome);
    cupGeo.dispose();

    const pinHeadGeo = new THREE.SphereGeometry(L.rPinHead, 6, 5);
    const pinAngles = [[0.25, 0.15], [-0.30, 0.20], [0.12, -0.32], [-0.22, -0.24], [0.02, 0.05]];
    for (const [i, [ax, az]] of pinAngles.entries()) {
        const pTop = [pinX + ax * 0.08 * S, L.deskH + 0.095 * S, pinZ + az * 0.08 * S];
        makeStrutBetween(`bench_pin_shaft_${i}`, [pinX + ax * 0.02 * S, L.deskH + 0.048 * S, pinZ + az * 0.02 * S], pTop, 0.002 * S, matSteel, { parent: animGroup, embed: 0.005 * S });
        const head = makeMesh(`bench_pin_head_${i}`, pinHeadGeo, i % 2 === 0 ? matBrass : matParchment);
        head.position.set(pTop[0], pTop[1], pTop[2]);
        animGroup.add(head);
    }
    pinHeadGeo.dispose();

    // ---- 6. Optional Structure Knob: Gothic Spool Hutch & Wrought-Iron Lantern ----
    if (hasSpoolRack) {
        const rackW = L.deskW * 0.84;
        const rackZ = -L.deskD * 0.5 + 0.095 * S;
        const rackBaseY = L.deskH - 0.006 * S;

        const rackPlinth = markNamedPart(makeMesh('bench_rack_plinth', makeRoundedBox(rackW + 0.04 * S, 0.026 * S, L.rackD, 0.008 * S, 2, smooth), matWoodTrim));
        rackPlinth.position.set(0, rackBaseY + 0.013 * S, rackZ);
        const rackBack = makeMesh('bench_rack_backpanel', makeRecessedPanel(rackW - 0.04 * S, L.rackH - 0.08 * S, 0.028 * S, 0.022 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matWood);
        rackBack.position.set(0, rackBaseY + (L.rackH - 0.08 * S) * 0.5 + 0.018 * S, rackZ - L.rackD * 0.5 + 0.020 * S);
        animGroup.add(rackPlinth, rackBack);

        const finialGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.018 * S, 0.03 * S], [0.028 * S, 0.055 * S], [0.014 * S, 0.085 * S], [0, 0.115 * S]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const postX = sgn * (rackW * 0.5 - 0.026 * S);
            const post = makeMesh(`bench_rack_post_${tag}`, makeRoundedBox(0.046 * S, L.rackH - 0.04 * S, L.rackD * 0.78, 0.009 * S, 2, smooth), matWood);
            post.position.set(postX, rackBaseY + (L.rackH - 0.04 * S) * 0.5 + 0.010 * S, rackZ);
            const fin = makeMesh(`bench_rack_finial_${tag}`, finialGeo, matBrass);
            fin.position.set(postX, rackBaseY + L.rackH - 0.035 * S, rackZ);
            animGroup.add(post, fin);
        }
        finialGeo.dispose();

        const crestW = rackW * 0.5 - 0.01 * S;
        const crestPts = [
            [-crestW, 0], [crestW, 0], [crestW, 0.038 * S],
            [crestW * 0.45, 0.052 * S], [0.10 * S, 0.095 * S], [0, 0.135 * S],
            [-0.10 * S, 0.095 * S], [-crestW * 0.45, 0.052 * S], [-crestW, 0.038 * S]
        ];
        const crestMesh = markNamedPart(makeMesh('bench_rack_gothic_crest', makeBeveledExtrude(crestPts, 0.036 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 }), matWoodTrim));
        crestMesh.position.set(0, rackBaseY + L.rackH - 0.075 * S, rackZ);
        animGroup.add(crestMesh);

        const topShelf = makeMesh('bench_rack_top_shelf', makeRoundedBox(rackW - 0.04 * S, 0.024 * S, L.rackD * 0.85, 0.007 * S, 2, smooth), matWood);
        topShelf.position.set(0, rackBaseY + L.rackH - 0.082 * S, rackZ);
        animGroup.add(topShelf);

        // Twin Brass Spool Dowels & 6 Thread Bobbins
        const spoolFlangeGeo = makeLatheProfile([[0, -0.034 * S], [L.rSpool, -0.034 * S], [L.rSpool, -0.026 * S], [0.010 * S, -0.024 * S], [0.010 * S, 0.024 * S], [L.rSpool, 0.026 * S], [L.rSpool, 0.034 * S], [0, 0.034 * S]], 10);
        const spoolThreadGeo = makeLatheProfile([[0, -0.025 * S], [L.rSpool * 0.86, -0.025 * S], [L.rSpool * 0.90, 0], [L.rSpool * 0.86, 0.025 * S], [0, 0.025 * S]], 10);

        const rodYs = [rackBaseY + 0.125 * S, rackBaseY + 0.245 * S];
        const rodHalfSpan = rackW * 0.5 - 0.04 * S;
        for (const [rIdx, ry] of rodYs.entries()) {
            makeStrutBetween(`bench_spool_rod_${rIdx}`, [-rodHalfSpan, ry, rackZ + 0.015 * S], [rodHalfSpan, ry, rackZ + 0.015 * S], 0.007 * S, matBrass, { parent: animGroup, embed: 0.016 * S });
            const perRow = 3;
            for (let j = 0; j < perRow; j++) {
                const sx = -rodHalfSpan * 0.56 + j * (rodHalfSpan * 0.56);
                const matIdx = (rIdx * perRow + j) % spoolMats.length;
                const jitter = (rand() - 0.5) * 0.03 * S;
                const flg = makeMesh(`bench_spool_wood_${rIdx}_${j}`, spoolFlangeGeo, matWoodTrim);
                flg.rotation.z = Math.PI * 0.5;
                flg.position.set(sx + jitter, ry, rackZ + 0.015 * S);
                const thr = makeMesh(`bench_spool_thread_${rIdx}_${j}`, spoolThreadGeo, spoolMats[matIdx]);
                thr.rotation.z = Math.PI * 0.5;
                thr.position.copy(flg.position);
                animGroup.add(flg, thr);
            }
        }
        spoolFlangeGeo.dispose();
        spoolThreadGeo.dispose();

        // Gothic Wrought-Iron Crane Lantern on Left Post
        const lanPostX = -rackW * 0.5 + 0.026 * S;
        const lanBaseY = rackBaseY + L.rackH - 0.09 * S;
        const cranePts = [
            [lanPostX, lanBaseY, rackZ],
            [lanPostX - 0.05 * S, lanBaseY + 0.14 * S, rackZ + 0.04 * S],
            [lanPostX + 0.02 * S, lanBaseY + 0.22 * S, rackZ + 0.14 * S],
            [lanPostX + 0.08 * S, lanBaseY + 0.19 * S, rackZ + 0.18 * S]
        ];
        const craneMesh = markNamedPart(makeMesh('bench_lantern_crane', makeTaperedTube(cranePts, [0.011 * S, 0.009 * S, 0.008 * S, 0.007 * S], 12, 8), matIron));
        animGroup.add(craneMesh);

        const lx = lanPostX + 0.08 * S;
        const ly = lanBaseY + 0.06 * S;
        const lz = rackZ + 0.18 * S;
        const lanCapGeo = makeLatheProfile([[0, 0], [0.064 * S, 0], [0.052 * S, 0.036 * S], [0.018 * S, 0.064 * S], [0, 0.078 * S]], 6);
        const lanBaseGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.056 * S, 0.020 * S], [0, 0.020 * S]], 6);
        const lanGlassGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.052 * S, 0.105 * S], [0, 0.105 * S]], 6);

        const lanCap = makeMesh('bench_lantern_cap', lanCapGeo, matIron);
        lanCap.position.set(lx, ly + 0.105 * S, lz);
        const lanBase = makeMesh('bench_lantern_base', lanBaseGeo, matIron);
        lanBase.position.set(lx, ly - 0.016 * S, lz);
        const lanGlass = makeMesh('bench_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lx, ly, lz);
        const candle = makeMesh('bench_lantern_candle', makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.055 * S], [0, 0.055 * S]], 8), matParchment);
        candle.position.set(lx, ly + 0.004 * S, lz);
        const flame = makeMesh('bench_lantern_flame', makeLatheProfile([[0, 0], [0.013 * S, 0.012 * S], [0.008 * S, 0.032 * S], [0, 0.044 * S]], 8), matGlow, false);
        flame.position.set(lx, ly + 0.056 * S, lz);
        animGroup.add(lanCap, lanBase, lanGlass, candle, flame);
        lanCapGeo.dispose();
        lanBaseGeo.dispose();
        lanGlassGeo.dispose();

        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = Math.cos(ang) * 0.054 * S;
            const cz = Math.sin(ang) * 0.054 * S;
            makeStrutBetween(`bench_lantern_bar_${k}`, [lx + cx * 0.88, ly - 0.004 * S, lz + cz * 0.88], [lx + cx, ly + 0.112 * S, lz + cz], 0.0045 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
        }
    }
    rivetGeo.dispose();

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (drawerLOff) addSocket('interior_socket', drawerLOff, [0, -0.01 * S, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    if (drawerROff) addSocket('slot_1', drawerROff, [0, -0.01 * S, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, hasSpoolRack ? L.deskH + L.rackH - 0.07 * S : L.deskH, hasSpoolRack ? -L.deskD * 0.5 + 0.095 * S : 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_gothic_tailor_bench', type: 'box', parentNode: animGroup, layer: 'prop' });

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