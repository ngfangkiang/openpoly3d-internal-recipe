// Asset: gothic_lab_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Gothic Alchemical Laboratory Bench with Recessed Reagent Cabinet, Sliding Specimen Drawer & Pointed-Arch Hutch

export const meta = {
    id: 'gothic_lab_bench',
    name: 'Gothic Lab Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'hinged_cabinet', 'surface_placement', 'alchemical_crafting'],
    sceneTags: ['gothic', 'lab_bench', 'alchemy', 'victorian', 'furniture', 'workbench', 'dark_oak', 'wrought_iron', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_oak', options: ['obsidian_oak', 'cathedral_walnut', 'ashen_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.56, min: 1.28, max: 1.84, step: 0.14 },
        hasReagentHutch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Alchemy Bench', values: { colorway: 'obsidian_oak', accentColor: '', widthSpan: 1.56, hasReagentHutch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Study Bench', values: { colorway: 'cathedral_walnut', accentColor: '', widthSpan: 1.28, hasReagentHutch: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Apothecary Station', values: { colorway: 'ashen_slate', accentColor: '', widthSpan: 1.84, hasReagentHutch: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Distillation', values: { colorway: 'obsidian_oak', accentColor: '#39FF88', widthSpan: 1.42, hasReagentHutch: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Deck Dissection Table', values: { colorway: 'cathedral_walnut', accentColor: '#FF3B6B', widthSpan: 1.70, hasReagentHutch: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_apothecary_cabinet', 'victorian_alchemist_stool', 'gothic_candelabra_stand', 'arcane_distillation_still'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_oak', 'cathedral_walnut', 'ashen_slate'], 'obsidian_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.28, 1.84, 1.56);
    const hasReagentHutch = options.hasReagentHutch !== undefined ? Boolean(options.hasReagentHutch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasReagentHutch, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_oak: { wood: '#3E2E26', slate: '#363C44', iron: '#2A3038', brass: '#C89B4B', leather: '#5E232B', parchment: '#E8DCC2', glow: '#39FF88', lantern: '#FF9E2C' },
        cathedral_walnut: { wood: '#5B3A24', slate: '#454A52', iron: '#323740', brass: '#D4A850', leather: '#29483D', parchment: '#EFE3C8', glow: '#FF3B6B', lantern: '#FFB347' },
        ashen_slate: { wood: '#484D56', slate: '#2E333B', iron: '#23272E', brass: '#B8C4D0', leather: '#3F2D4E', parchment: '#E2DDD3', glow: '#00E5FF', lantern: '#7AE7FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_oak;
    const glowHex = resolveHex(accentColor, pal.glow);
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const benchW = widthSpan * S;
    const benchH = 0.80 * S;
    const benchD = 0.76 * S;
    const topThick = 0.062 * S;
    const apronH = 0.145 * S;
    const legH = benchH - topThick + 0.012 * S;
    const pedW = 0.44 * S;
    const pedD = benchD - 0.12 * S;
    const footH = 0.068 * S;
    const pedH = benchH - topThick - footH + 0.010 * S;
    const pedX = benchW * 0.5 - pedW * 0.5 - 0.065 * S;
    const kneeLeftEdge = pedX - pedW * 0.5;
    const rightLegX = -benchW * 0.5 + 0.095 * S;
    const kneeSpan = kneeLeftEdge - rightLegX;
    const drawerW = clamp(kneeSpan - 0.14 * S, 0.34 * S, 0.62 * S, 0.48 * S);
    const drawerH = apronH - 0.026 * S;
    const drawerD = benchD - 0.18 * S;
    const drawerX = (kneeLeftEdge + rightLegX) * 0.5;
    const hutchH = 0.66 * S;
    const hutchD = 0.21 * S;

    const L = strictLayout({
        S, benchW, benchH, benchD, topThick, apronH, legH,
        pedW, pedD, footH, pedH, pedX,
        pedBotY: footH,
        pedMidY: footH + pedH * 0.5,
        pedFrontZ: pedD * 0.5,
        rightLegX,
        apronY: benchH - topThick - apronH * 0.5 + 0.008 * S,
        drawerW, drawerH, drawerD, drawerX,
        drawerFrontZ: benchD * 0.5 - 0.075 * S,
        drawerStroke: 0.32 * S,
        stretcherY: 0.165 * S,
        hutchW: benchW - 0.08 * S,
        hutchH, hutchD,
        hutchZ: -benchD * 0.5 + hutchD * 0.5 + 0.03 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.42)
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle' });
    const matSlate = makeMat('mat_bench_slate', 'stone_mineral', { color: pal.slate, roughness: 0.86, metalness: 0.02, weathering: 'subtle' });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matLeather = makeMat('mat_bench_leather', 'secondary_trim', { color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matParchment = makeMat('mat_bench_parchment', 'cloth_accent', { color: pal.parchment, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
        color: '#CFEAF5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false, renderOrder: 6
    });
    const matPotion = makeMat('mat_bench_potion', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matLanternGlow = makeMat('mat_bench_lantern_glow', 'emissive_core', {
        color: lanternHex, roughness: 0.12, metalness: 0.04,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.85 : 0.30,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B2219';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A850';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 5;
        ctx.strokeRect(34, 34, w - 68, h - 68);
        ctx.fillStyle = '#E5BE6A';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ALCHEMIA · VII', w * 0.5, h * 0.40, w - 96);
        ctx.font = 'italic 28px Georgia, serif';
        ctx.fillStyle = '#C9A86A';
        ctx.fillText('REAGENT ARCHIVE', w * 0.5, h * 0.68, w - 96);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.45, transparent: false });

    const matGrimoireDecal = makeCanvasDecal('mat_bench_grimoire_decal', (ctx, w, h) => {
        ctx.fillStyle = '#EADCC0';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#523426';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 22);
        ctx.lineTo(w * 0.5, h - 22);
        ctx.stroke();
        ctx.strokeStyle = '#8C2D36';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w * 0.26, h * 0.48, w * 0.14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.34);
        ctx.lineTo(w * 0.38, h * 0.58);
        ctx.lineTo(w * 0.14, h * 0.58);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#3A281E';
        ctx.font = 'bold 24px Georgia, serif';
        ctx.textAlign = 'left';
        ctx.fillText('FORMULA IV', w * 0.56, h * 0.24, w * 0.36);
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(w * 0.56, h * (0.34 + i * 0.09), w * (0.32 - (i % 2) * 0.06), 7);
        }
    }, { width: 512, height: 384, roughness: 0.86, metalness: 0.01, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_oak;
        const g = rHex(applied.accentColor, p.glow);
        const lg = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_slate) matByName.mat_bench_slate.color.set(p.slate);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_leather) matByName.mat_bench_leather.color.set(p.leather);
        if (matByName.mat_bench_parchment) matByName.mat_bench_parchment.color.set(p.parchment);
        if (matByName.mat_bench_potion) {
            matByName.mat_bench_potion.color.set(g);
            setDayEmissive(matByName.mat_bench_potion, g, 0.35);
            setNightEmissive(matByName.mat_bench_potion, g, 1.65);
        }
        if (matByName.mat_bench_lantern_glow) {
            matByName.mat_bench_lantern_glow.color.set(lg);
            setDayEmissive(matByName.mat_bench_lantern_glow, lg, 0.30);
            setNightEmissive(matByName.mat_bench_lantern_glow, lg, 1.85);
        }
    });

    const baseGroup = makeGroup('bench_base_assembly');
    animGroup.add(baseGroup);

    // 1. Primary Acid-Resistant Slate Slab Tabletop + Molded Oak Under-Rim + Iron Corner Brackets
    const slabTop = markNamedPart(makeMesh(
        'bench_slate_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.topThick, L.benchD, 0.016 * S, 2, L.smooth)),
        matSlate
    ));
    slabTop.position.set(0, L.benchH - L.topThick * 0.5, 0);
    baseGroup.add(slabTop);

    const underRim = makeMesh(
        'bench_oak_underrim',
        makeRoundedBox(L.benchW - 0.04 * S, 0.032 * S, L.benchD - 0.04 * S, 0.008 * S, 2, 2.5),
        matWood
    );
    underRim.position.set(0, L.benchH - L.topThick - 0.010 * S, 0);
    baseGroup.add(underRim);

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const brk = makeMesh(`bench_corner_bracket_${tag}`, makeRoundedBox(0.095 * S, L.topThick + 0.010 * S, 0.095 * S, 0.006 * S, 1, 2.5), matIron);
            brk.position.set(sx * (L.benchW * 0.5 - 0.040 * S), L.benchH - L.topThick * 0.5, sz * (L.benchD * 0.5 - 0.040 * S));
            baseGroup.add(brk);
            const stud = makeMesh(`bench_corner_rivet_${tag}`, rivetGeo, matBrass);
            stud.position.set(sx * (L.benchW * 0.5 + 0.006 * S), L.benchH - L.topThick * 0.5, sz * (L.benchD * 0.5 - 0.042 * S));
            baseGroup.add(stud);
        }
    }

    // 2. Left-Side Gothic Reagent Cabinet Pedestal (True Recessed Cavity + Bun Feet + Hinged Door)
    const pedCarcass = markNamedPart(makeMesh(
        'bench_reagent_pedestal',
        makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.034 * S, L.pedD * 0.78, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    pedCarcass.position.set(L.pedX, L.pedMidY, 0);
    baseGroup.add(pedCarcass);

    const pedPlinth = makeMesh(
        'bench_pedestal_plinth',
        makeRoundedBox(L.pedW + 0.032 * S, 0.042 * S, L.pedD + 0.032 * S, 0.008 * S, 2, 2.5),
        matWood
    );
    pedPlinth.position.set(L.pedX, L.footH + 0.014 * S, 0);
    baseGroup.add(pedPlinth);

    const pedShelf = makeMesh(
        'bench_pedestal_inner_shelf',
        makeRoundedBox(L.pedW - 0.072 * S, 0.022 * S, L.pedD * 0.68, 0.004 * S, 1, 2.5),
        matWood
    );
    pedShelf.position.set(L.pedX, L.pedMidY - 0.02 * S, -0.02 * S);
    baseGroup.add(pedShelf);

    // Interior reagent bottles inside pedestal cavity
    const rInnerVial = 0.032 * S;
    const innerVialGeo = makeLatheProfile([
        [0, 0], [rInnerVial * 0.85, 0], [rInnerVial, 0.03 * S], [rInnerVial * 0.92, 0.085 * S],
        [rInnerVial * 0.36, 0.115 * S], [rInnerVial * 0.44, 0.145 * S], [0, 0.145 * S]
    ], 12);
    const innerCoreGeo = makeLatheProfile([
        [0, 0.008 * S], [rInnerVial * 0.72, 0.012 * S], [rInnerVial * 0.80, 0.068 * S], [0, 0.072 * S]
    ], 10);
    for (const [idx, ox] of [-0.075 * S, 0.065 * S].entries()) {
        const vb = makeMesh(`bench_inner_vial_${idx + 1}`, innerVialGeo, matGlass, false);
        vb.position.set(L.pedX + ox, L.pedMidY - 0.012 * S, 0.02 * S);
        const vc = makeMesh(`bench_inner_elixir_${idx + 1}`, innerCoreGeo, matPotion, false);
        vc.position.set(L.pedX + ox, L.pedMidY - 0.012 * S, 0.02 * S);
        baseGroup.add(vb, vc);
    }

    // 4 Turned Gothic Bun Feet under pedestal
    const bunFootGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.042 * S, 0.028 * S], [0.038 * S, 0.052 * S], [0.030 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const f = makeMesh(`bench_ped_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bunFootGeo, matWood);
            f.position.set(L.pedX + sx * (L.pedW * 0.5 - 0.045 * S), 0, sz * (L.pedD * 0.5 - 0.045 * S));
            baseGroup.add(f);
        }
    }
    bunFootGeo.dispose();

    // Hinged Gothic Cabinet Door on Left Pedestal (outer +X hinge -> +Y opens OUTWARD toward +Z)
    const doorW = L.pedW - 0.026 * S;
    const doorH = L.pedH - 0.068 * S;
    const doorThick = 0.026 * S;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
        L.pedX + doorW * 0.5, L.pedMidY + 0.014 * S, L.pedFrontZ + 0.010 * S
    ], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, openAmount * (88 * Math.PI / 180), 0] });

    const doorPanel = markNamedPart(makeMesh(
        'bench_cabinet_door_panel',
        makeRecessedPanel(doorW, doorH, doorThick, 0.042 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }),
        matWood
    ));
    doorPanel.position.set(-doorW * 0.5, 0, doorThick * 0.5);
    doorOff.add(doorPanel);

    // Gothic pointed-arch iron tracery molding inside door recess (proud of recess floor, clear of plaque)
    const doorArchPts = [
        [-doorW * 0.28, -doorH * 0.26], [doorW * 0.28, -doorH * 0.26],
        [doorW * 0.28, doorH * 0.06], [doorW * 0.16, doorH * 0.22],
        [0, doorH * 0.32], [-doorW * 0.16, doorH * 0.22],
        [-doorW * 0.28, doorH * 0.06]
    ];
    const doorArchHole = [
        [-doorW * 0.20, -doorH * 0.20], [doorW * 0.20, -doorH * 0.20],
        [doorW * 0.20, doorH * 0.04], [doorW * 0.11, doorH * 0.16],
        [0, doorH * 0.24], [-doorW * 0.11, doorH * 0.16],
        [-doorW * 0.20, doorH * 0.04]
    ];
    const doorArchMesh = makeMesh(
        'bench_door_gothic_arch',
        makeBeveledExtrude(doorArchPts, 0.010 * S, 0.003 * S, { holes: [doorArchHole], bevelSegments: 1 }),
        matIron
    );
    doorArchMesh.position.set(-doorW * 0.5, -0.02 * S, doorThick - 0.002 * S);
    doorOff.add(doorArchMesh);

    // Wrought-iron strap hinges & brass ring pull on door
    for (const [idx, hy] of [-doorH * 0.30, doorH * 0.30].entries()) {
        const strap = makeMesh(`bench_door_hinge_strap_${idx + 1}`, makeRoundedBox(doorW * 0.42, 0.028 * S, 0.009 * S, 0.003 * S, 1, 2.5), matIron);
        strap.position.set(-doorW * 0.21, hy, doorThick + 0.004 * S);
        doorOff.add(strap);
    }
    const pullPlate = makeMesh('bench_door_pull_plate', makeRoundedBox(0.036 * S, 0.072 * S, 0.010 * S, 0.004 * S, 1, 2.5), matBrass);
    pullPlate.position.set(-doorW + 0.052 * S, 0.02 * S, doorThick + 0.005 * S);
    const pullRing = makeMesh('bench_door_pull_ring', new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16), matBrass);
    pullRing.position.set(-doorW + 0.052 * S, -0.004 * S, doorThick + 0.015 * S);
    doorOff.add(pullPlate, pullRing);

    // Raised brass nameplate mounted cleanly IN FRONT of door panel via mountOnBounds + mountSurfaceDecal
    const plaqueFrame = makeMesh('bench_door_plaque_frame', makeRoundedBox(0.17 * S, 0.078 * S, 0.012 * S, 0.004 * S, 1, 2.5), matBrass);
    mountOnBounds(plaqueFrame, doorPanel, '+z', 0.002 * S, [0, doorH * 0.32, 0], doorOff);
    mountSurfaceDecal('bench_door_plaque_decal', plaqueFrame, matPlaqueDecal, [0.152 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045 * S });

    // 3. Right-Side Apron Frame, Turned Gothic Baluster Legs & Continuous H-Stretcher
    const apronW = kneeSpan + 0.06 * S;
    const apronCenterX = (L.pedX - L.pedW * 0.5 + L.rightLegX) * 0.5;
    const sideApronR = makeMesh('bench_apron_side_r', makeRoundedBox(0.040 * S, L.apronH, L.benchD - 0.16 * S, 0.008 * S, 2, 2.5), matWood);
    sideApronR.position.set(L.rightLegX, L.apronY, 0);
    const frontApronRail = makeMesh('bench_apron_front_rail', makeRoundedBox(apronW, 0.032 * S, 0.036 * S, 0.006 * S, 1, 2.5), matWood);
    frontApronRail.position.set(apronCenterX, L.apronY - L.apronH * 0.5 + 0.016 * S, L.drawerFrontZ - 0.012 * S);
    baseGroup.add(sideApronR, frontApronRail);

    // Full Rear Recessed Gothic Backboard + Brass Drain/Conduit Manifold (Rich BACK 3/4 View)
    const rearPanelW = L.benchW - 0.18 * S;
    const rearPanelH = L.benchH - L.topThick - L.stretcherY + 0.02 * S;
    const rearPanel = markNamedPart(makeMesh(
        'bench_rear_wainscot_panel',
        makeRecessedPanel(rearPanelW, rearPanelH, 0.038 * S, 0.048 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    rearPanel.position.set(0, L.stretcherY + rearPanelH * 0.5 - 0.01 * S, -L.benchD * 0.5 + 0.095 * S);
    baseGroup.add(rearPanel);

    // Wrought-iron X-brace & brass utility conduit on rear face
    const rearZ = -L.benchD * 0.5 + 0.072 * S;
    makeStrutBetween('bench_rear_brace_1', [-rearPanelW * 0.42, L.stretcherY + 0.04 * S, rearZ], [0, L.benchH - L.topThick - 0.05 * S, rearZ], 0.011 * S, matIron, { parent: baseGroup, embed: 0.01 * S });
    makeStrutBetween('bench_rear_brace_2', [0, L.stretcherY + 0.04 * S, rearZ], [-rearPanelW * 0.42, L.benchH - L.topThick - 0.05 * S, rearZ], 0.011 * S, matIron, { parent: baseGroup, embed: 0.01 * S });
    const rearPipe = makeMesh(
        'bench_rear_brass_conduit',
        makeTaperedTube([
            [-rearPanelW * 0.36, L.benchH - L.topThick - 0.06 * S, rearZ - 0.014 * S],
            [rearPanelW * 0.36, L.benchH - L.topThick - 0.06 * S, rearZ - 0.014 * S],
            [rearPanelW * 0.36, L.stretcherY + 0.08 * S, rearZ - 0.014 * S]
        ], 0.013 * S, 16, 8),
        matBrass
    );
    baseGroup.add(rearPipe);

    // Turned Gothic Baluster Legs on Right Side (watertight lathe, embedded into apron & tied by stretcher)
    const rLegTop = 0.040 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.032 * S, 0.045 * S], [0.024 * S, 0.11 * S],
        [0.036 * S, L.stretcherY], [0.026 * S, 0.24 * S], [0.038 * S, 0.42 * S],
        [0.028 * S, 0.54 * S], [rLegTop, 0.62 * S], [rLegTop, L.legH], [0, L.legH]
    ], 12);
    const legCapGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.034 * S, 0.052 * S], [0, 0.052 * S]], 12);
    for (const sz of [-1, 1]) {
        const lz = sz * (L.benchD * 0.5 - 0.095 * S);
        const leg = markNamedPart(makeMesh(`bench_leg_r_${sz > 0 ? 'f' : 'b'}`, legGeo, matWood));
        leg.position.set(L.rightLegX, 0, lz);
        const cap = makeMesh(`bench_leg_ferrule_r_${sz > 0 ? 'f' : 'b'}`, legCapGeo, matBrass);
        cap.position.set(L.rightLegX, 0, lz);
        baseGroup.add(leg, cap);
    }
    legGeo.dispose();
    legCapGeo.dispose();

    // Stretcher rails tying right legs to each other and to the left pedestal
    makeStrutBetween('bench_stretcher_side_r', [L.rightLegX, L.stretcherY, -L.benchD * 0.5 + 0.095 * S], [L.rightLegX, L.stretcherY, L.benchD * 0.5 - 0.095 * S], 0.020 * S, matWood, { parent: baseGroup, embed: 0.018 * S });
    makeStrutBetween('bench_stretcher_cross', [L.rightLegX, L.stretcherY, 0], [L.pedX - L.pedW * 0.5 + 0.02 * S, L.stretcherY, 0], 0.020 * S, matWood, { parent: baseGroup, embed: 0.018 * S });

    // 4. Sliding Specimen Drawer (`prismatic_slide` on Right Knee-Space Apron)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [L.drawerX, L.apronY + 0.008 * S, L.drawerFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'bench_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'bench_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.007 * S, 2, 2.5)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerTrimL = makeMesh('bench_drawer_corner_l', makeRoundedBox(0.036 * S, 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.5), matIron);
    drawerTrimL.position.set(L.drawerW * 0.44, 0, 0.025 * S);
    const drawerTrimR = makeMesh('bench_drawer_corner_r', makeRoundedBox(0.036 * S, 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.5), matIron);
    drawerTrimR.position.set(-L.drawerW * 0.44, 0, 0.025 * S);
    const drawerPull = makeMesh('bench_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, 0.030 * S);

    // Rolled parchment scroll inside drawer cavity
    const scrollGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.20 * S], [0, 0.20 * S]], 10);
    const scrollMesh = makeMesh('bench_drawer_scroll', scrollGeo, matParchment);
    scrollMesh.rotation.set(0, 0.14, Math.PI * 0.5);
    scrollMesh.position.set(0.10 * S, -L.drawerH * 0.22, -L.drawerD * 0.32);
    scrollGeo.dispose();
    drawerOff.add(drawerBox, drawerFront, drawerTrimL, drawerTrimR, drawerPull, scrollMesh);

    // 5. Tabletop Alchemical Instrumentation (Blotter, Open Grimoire, Distillation Stand, Mortar & Pestle)
    const blotter = makeMesh('bench_leather_blotter', makeRoundedBox(L.benchW * 0.36, 0.009 * S, L.benchD * 0.48, 0.004 * S, 1, 2.6), matLeather);
    blotter.position.set(-L.benchW * 0.08, L.benchH + 0.004 * S, 0.07 * S);
    baseGroup.add(blotter);

    // Open Gothic Grimoire with 512px Alchemy Circle Decal
    const bookX = -L.benchW * 0.14;
    const bookZ = 0.08 * S;
    const bookCover = markNamedPart(makeMesh('bench_grimoire_cover', makeRoundedBox(0.32 * S, 0.020 * S, 0.23 * S, 0.006 * S, 2, 2.5), matLeather));
    bookCover.position.set(bookX, L.benchH + 0.017 * S, bookZ);
    bookCover.rotation.y = 0.08;
    const bookPages = makeMesh('bench_grimoire_pages', makeRoundedBox(0.295 * S, 0.022 * S, 0.208 * S, 0.004 * S, 1, 2.5), matParchment);
    bookPages.position.set(0, 0.014 * S, 0);
    bookCover.add(bookPages);
    mountSurfaceDecal('bench_grimoire_page_decal', bookPages, matGrimoireDecal, [0.275 * S, 0.192 * S], { face: '+y', surfaceOffset: 0.004 * S });
    baseGroup.add(bookCover);

    // Right-Side Distillation Rig (Iron Ring Stand + Glowing Round-Bottom Flask + Brass Condenser Coil)
    const rigX = L.benchW * 0.26;
    const rigZ = 0.06 * S;
    const standBase = markNamedPart(makeMesh('bench_alembic_base', makeRoundedBox(0.20 * S, 0.020 * S, 0.17 * S, 0.007 * S, 2, 2.5), matIron));
    standBase.position.set(rigX, L.benchH + 0.010 * S, rigZ);
    baseGroup.add(standBase);
    makeStrutBetween('bench_alembic_rod', [rigX + 0.065 * S, L.benchH + 0.015 * S, rigZ - 0.045 * S], [rigX + 0.065 * S, L.benchH + 0.40 * S, rigZ - 0.045 * S], 0.009 * S, matIron, { parent: baseGroup, embed: 0.008 * S });
    makeStrutBetween('bench_alembic_clamp', [rigX + 0.065 * S, L.benchH + 0.22 * S, rigZ - 0.045 * S], [rigX - 0.015 * S, L.benchH + 0.22 * S, rigZ + 0.010 * S], 0.007 * S, matBrass, { parent: baseGroup, embed: 0.008 * S });

    const rFlask = 0.068 * S;
    const flaskGeo = makeLatheProfile([
        [0, 0], [rFlask * 0.55, 0], [rFlask, 0.048 * S], [rFlask * 0.96, 0.095 * S],
        [rFlask * 0.30, 0.145 * S], [rFlask * 0.28, 0.215 * S], [rFlask * 0.38, 0.232 * S], [0, 0.232 * S]
    ], 16);
    const flaskLiquidGeo = makeLatheProfile([
        [0, 0.008 * S], [rFlask * 0.48, 0.012 * S], [rFlask * 0.86, 0.052 * S], [rFlask * 0.82, 0.088 * S], [0, 0.092 * S]
    ], 14);
    const mainFlask = markNamedPart(makeMesh('bench_alembic_flask', flaskGeo, matGlass, false));
    mainFlask.position.set(rigX - 0.015 * S, L.benchH + 0.065 * S, rigZ + 0.010 * S);
    const mainLiquid = makeMesh('bench_alembic_elixir', flaskLiquidGeo, matPotion, false);
    mainLiquid.position.set(rigX - 0.015 * S, L.benchH + 0.065 * S, rigZ + 0.010 * S);
    const burnerCup = makeMesh('bench_alembic_burner', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.036 * S], [0.014 * S, 0.048 * S], [0, 0.048 * S]], 12), matBrass);
    burnerCup.position.set(rigX - 0.015 * S, L.benchH + 0.018 * S, rigZ + 0.010 * S);
    const condenserTube = makeMesh(
        'bench_alembic_condenser',
        makeTaperedTube([
            [rigX - 0.015 * S, L.benchH + 0.285 * S, rigZ + 0.010 * S],
            [rigX - 0.065 * S, L.benchH + 0.345 * S, rigZ + 0.025 * S],
            [rigX - 0.145 * S, L.benchH + 0.265 * S, rigZ + 0.045 * S],
            [rigX - 0.185 * S, L.benchH + 0.145 * S, rigZ + 0.055 * S]
        ], 0.008 * S, 18, 8),
        matBrass
    );
    const catchVial = makeMesh('bench_catch_vial', innerVialGeo, matGlass, false);
    catchVial.position.set(rigX - 0.185 * S, L.benchH + 0.002 * S, rigZ + 0.055 * S);
    const catchCore = makeMesh('bench_catch_elixir', innerCoreGeo, matPotion, false);
    catchCore.position.set(rigX - 0.185 * S, L.benchH + 0.002 * S, rigZ + 0.055 * S);
    baseGroup.add(mainFlask, mainLiquid, burnerCup, condenserTube, catchVial, catchCore);
    flaskGeo.dispose();
    flaskLiquidGeo.dispose();

    // Slate Mortar & Pestle on Far-Left Tabletop
    const rMortar = 0.062 * S;
    const mortarGeo = makeLatheProfile([
        [0, 0], [rMortar * 0.68, 0], [rMortar, 0.038 * S], [rMortar * 0.94, 0.088 * S],
        [rMortar * 0.72, 0.088 * S], [rMortar * 0.56, 0.028 * S], [0, 0.024 * S]
    ], 14);
    const mortar = makeMesh('bench_slate_mortar', mortarGeo, matSlate);
    mortar.position.set(-L.benchW * 0.38, L.benchH + 0.002 * S, 0.12 * S);
    const pestleGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.012 * S], [0.011 * S, 0.095 * S], [0.018 * S, 0.135 * S], [0, 0.142 * S]], 10);
    const pestle = makeMesh('bench_slate_pestle', pestleGeo, matSlate);
    pestle.position.set(-L.benchW * 0.37, L.benchH + 0.030 * S, 0.12 * S);
    pestle.rotation.set(0.28, 0.3, -0.42);
    baseGroup.add(mortar, pestle);
    mortarGeo.dispose();
    pestleGeo.dispose();

    // 6. Optional Gothic Pointed-Arch Reagent Hutch + Hanging Iron Candle Lantern (`hasReagentHutch`)
    let hutchGroup = null;
    if (hasReagentHutch) {
        hutchGroup = makeGroup('bench_reagent_hutch_group');
        animGroup.add(hutchGroup);

        const hBaseY = L.benchH - 0.012 * S;
        const uprightW = 0.064 * S;
        const uprightSpanX = L.hutchW * 0.5 - uprightW * 0.5;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`bench_hutch_post_${tag}`, makeRoundedBox(uprightW, L.hutchH, L.hutchD, 0.010 * S, 2, 2.5), matWood));
            post.position.set(sgn * uprightSpanX, hBaseY + L.hutchH * 0.5, L.hutchZ);
            const finial = makeMesh(`bench_hutch_finial_${tag}`, makeLatheProfile([[0, 0], [0.028 * S, 0], [0.022 * S, 0.045 * S], [0.032 * S, 0.072 * S], [0.008 * S, 0.125 * S], [0, 0.132 * S]], 10), matIron);
            finial.position.set(sgn * uprightSpanX, hBaseY + L.hutchH - 0.006 * S, L.hutchZ);
            hutchGroup.add(post, finial);
        }

        // Recessed Rear Hutch Backboard (Clean both front & back)
        const hutchBack = markNamedPart(makeMesh(
            'bench_hutch_backboard',
            makeRecessedPanel(L.hutchW - uprightW * 1.4, L.hutchH - 0.05 * S, 0.034 * S, 0.036 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }),
            matWood
        ));
        hutchBack.position.set(0, hBaseY + L.hutchH * 0.5, L.hutchZ - L.hutchD * 0.5 + 0.024 * S);
        hutchGroup.add(hutchBack);

        // Gothic Pointed-Arch Cathedral Header Crest
        const crownW = L.hutchW + 0.04 * S;
        const archPts = [
            [-crownW * 0.5, 0], [crownW * 0.5, 0],
            [crownW * 0.5, 0.075 * S], [crownW * 0.24, 0.095 * S],
            [0.10 * S, 0.155 * S], [0, 0.22 * S],
            [-0.10 * S, 0.155 * S], [-crownW * 0.24, 0.095 * S],
            [-crownW * 0.5, 0.075 * S]
        ];
        const archCrown = markNamedPart(makeMesh(
            'bench_hutch_gothic_crown',
            bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.hutchD + 0.024 * S, 0.009 * S, { bevelSegments: 2 })),
            matWood
        ));
        archCrown.position.set(0, hBaseY + L.hutchH - 0.018 * S, L.hutchZ);
        hutchGroup.add(archCrown);

        // Two Reagent Shelf Tiers with Bottled Specimens
        const shelfW = L.hutchW - uprightW * 1.6;
        const shelfYs = [hBaseY + 0.24 * S, hBaseY + 0.46 * S];
        const jarGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.038 * S, 0.02 * S], [0.038 * S, 0.095 * S],
            [0.026 * S, 0.112 * S], [0.030 * S, 0.128 * S], [0, 0.128 * S]
        ], 12);
        const corkGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.024 * S, 0.024 * S], [0, 0.024 * S]], 10);

        for (const [tierIdx, sy] of shelfYs.entries()) {
            const shelf = makeMesh(`bench_hutch_shelf_${tierIdx + 1}`, makeRoundedBox(shelfW, 0.028 * S, L.hutchD - 0.024 * S, 0.006 * S, 1, 2.5), matWood);
            shelf.position.set(0, sy, L.hutchZ + 0.012 * S);
            const rail = makeMesh(`bench_hutch_rail_${tierIdx + 1}`, makeRoundedBox(shelfW - 0.02 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.5), matBrass);
            rail.position.set(0, sy + 0.036 * S, L.hutchZ + L.hutchD * 0.5 - 0.018 * S);
            hutchGroup.add(shelf, rail);

            const count = tierIdx === 0 ? 5 : 4;
            for (let i = 0; i < count; i++) {
                const u = count > 1 ? (i / (count - 1) - 0.5) : 0;
                const bx = u * (shelfW - 0.24 * S) + (rand() - 0.5) * 0.02 * S;
                const bz = L.hutchZ + 0.018 * S + (rand() - 0.5) * 0.018 * S;
                const isJar = (i + tierIdx) % 2 === 0;
                const bottle = makeMesh(`bench_shelf_bottle_${tierIdx + 1}_${i + 1}`, isJar ? jarGeo : innerVialGeo, matGlass, false);
                bottle.position.set(bx, sy + 0.013 * S, bz);
                bottle.rotation.y = (rand() - 0.5) * 0.5;
                hutchGroup.add(bottle);
                if (i % 2 === 0) {
                    const elixir = makeMesh(`bench_shelf_elixir_${tierIdx + 1}_${i + 1}`, innerCoreGeo, matPotion, false);
                    elixir.position.set(bx, sy + 0.015 * S, bz);
                    hutchGroup.add(elixir);
                }
                const stopper = makeMesh(`bench_shelf_cork_${tierIdx + 1}_${i + 1}`, corkGeo, matLeather);
                stopper.position.set(bx, sy + (isJar ? 0.132 * S : 0.148 * S), bz);
                hutchGroup.add(stopper);
            }
        }
        jarGeo.dispose();
        corkGeo.dispose();

        // Asymmetric Wrought-Iron Gothic Hanging Lantern on Left-Top Hutch Upright
        const lantX = -uprightSpanX - 0.015 * S;
        const lantY = hBaseY + L.hutchH - 0.08 * S;
        const lantZ = L.hutchZ + L.hutchD * 0.5 + 0.14 * S;
        makeStrutBetween('bench_lantern_bracket_arm', [-uprightSpanX, lantY + 0.04 * S, L.hutchZ], [lantX, lantY + 0.04 * S, lantZ], 0.011 * S, matIron, { parent: hutchGroup, embed: 0.012 * S });
        makeStrutBetween('bench_lantern_bracket_brace', [-uprightSpanX, lantY - 0.06 * S, L.hutchZ], [lantX, lantY + 0.03 * S, lantZ - 0.04 * S], 0.008 * S, matIron, { parent: hutchGroup, embed: 0.010 * S });
        const lantCap = makeMesh('bench_lantern_cap', makeLatheProfile([[0, 0], [0.062 * S, 0], [0.042 * S, 0.036 * S], [0.014 * S, 0.072 * S], [0, 0.078 * S]], 6), matIron);
        lantCap.position.set(lantX, lantY - 0.038 * S, lantZ);
        const lantBase = makeMesh('bench_lantern_base', makeLatheProfile([[0, 0], [0.022 * S, 0.012 * S], [0.056 * S, 0.032 * S], [0, 0.032 * S]], 6), matIron);
        lantBase.position.set(lantX, lantY - 0.185 * S, lantZ);
        const lantGlass = makeMesh('bench_lantern_glass', makeLatheProfile([[0, 0], [0.044 * S, 0], [0.050 * S, 0.118 * S], [0, 0.118 * S]], 6), matGlass, false);
        lantGlass.position.set(lantX, lantY - 0.155 * S, lantZ);
        const lantCore = makeMesh('bench_lantern_flame', new THREE.SphereGeometry(0.024 * S, 8, 6), matLanternGlow, false);
        lantCore.position.set(lantX, lantY - 0.098 * S, lantZ);
        hutchGroup.add(lantCap, lantBase, lantGlass, lantCore);
    }

    innerVialGeo.dispose();
    innerCoreGeo.dispose();
    rivetGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.benchH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.pedX, L.pedMidY + 0.005 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [0, hasReagentHutch ? L.benchH + 0.48 * S : L.benchH, hasReagentHutch ? L.hutchZ + 0.01 * S : -0.18 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_bench_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hutchGroup) {
        addAutoCollider(hutchGroup, { name: 'col_bench_hutch', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}