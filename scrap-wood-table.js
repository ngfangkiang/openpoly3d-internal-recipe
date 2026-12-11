// Asset: scrap_wood_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted salvaged-plank scrap wood table with sliding crate drawer, iron mending plates, and camp lantern.

export const meta = {
    id: 'scrap_wood_table',
    name: 'Scrap Wood Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.98, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement'],
    sceneTags: ['table', 'scrap_wood', 'salvaged', 'rustic', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'driftwood_rust', options: ['driftwood_rust', 'reclaimed_barn', 'charred_salvage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.42, min: 1.10, max: 1.70, step: 0.10 },
        hasLowerShelf: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Driftwood Workshop Table',
            values: { colorway: 'driftwood_rust', accentColor: '', widthSpan: 1.42, hasLowerShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Barn Side Table',
            values: { colorway: 'reclaimed_barn', accentColor: '', widthSpan: 1.10, hasLowerShelf: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Wide Charred Bench Open',
            values: { colorway: 'charred_salvage', accentColor: '', widthSpan: 1.70, hasLowerShelf: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Lantern Lit Salvage Table',
            values: { colorway: 'driftwood_rust', accentColor: '#FF9E2C', widthSpan: 1.42, hasLowerShelf: true, openAmount: 0.4, nightMode: true, scale: 0.95 }
        },
        alt_silhouette: {
            label: 'Open Frame Barn Table',
            values: { colorway: 'reclaimed_barn', accentColor: '#00E5FF', widthSpan: 1.50, hasLowerShelf: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['scrap_wood_stool', 'salvaged_crate_shelf', 'rustic_oil_lantern', 'patched_workbench_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['driftwood_rust', 'reclaimed_barn', 'charred_salvage'], 'driftwood_rust');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.10, 1.70, 1.42);
    const hasLowerShelf = options.hasLowerShelf !== undefined ? Boolean(options.hasLowerShelf) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasLowerShelf, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        driftwood_rust: {
            woodMain: '#9C734B', woodAlt: '#785434', woodLight: '#BDA07A',
            iron: '#3D3735', brass: '#C89848', glass: '#B8DCE8', glow: '#FF9E2C',
            stencilBg: '#8A643F', stencilInk: '#2B2118'
        },
        reclaimed_barn: {
            woodMain: '#8A4F38', woodAlt: '#633827', woodLight: '#B48863',
            iron: '#363C44', brass: '#D4A24C', glass: '#C4E4F0', glow: '#FFB347',
            stencilBg: '#7A4632', stencilInk: '#EFE2C8'
        },
        charred_salvage: {
            woodMain: '#4F453E', woodAlt: '#38302B', woodLight: '#766658',
            iron: '#2C3138', brass: '#C48A3E', glass: '#9BC8DC', glow: '#00E5FF',
            stencilBg: '#463D37', stencilInk: '#D8C7AE'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.driftwood_rust;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.75 * S,
        tableD: 0.76 * S,
        topThick: 0.048 * S,
        apronH: 0.145 * S,
        legW: 0.072 * S,
        legH: 0.708 * S,
        legInsetX: 0.11 * S,
        legInsetZ: 0.10 * S,
        shelfY: 0.21 * S,
        shelfThick: 0.030 * S,
        drawerW: 0.44 * S,
        drawerH: 0.118 * S,
        drawerD: 0.52 * S,
        drawerStroke: 0.30 * S,
        hasLowerShelf
    });

    const smooth = roleProfile.smoothness || 2.35;
    const matWoodMain = makeMat('mat_scrap_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodAlt = makeMat('mat_scrap_wood_alt', 'wood_natural', {
        color: pal.woodAlt, roughness: 0.82, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodLight = makeMat('mat_scrap_wood_light', 'wood_natural', {
        color: pal.woodLight, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_scrap_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_scrap_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_flame', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStencilTop = makeCanvasDecal('mat_decal_stencil_top', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencilInk;
        ctx.fillStyle = pal.stencilInk;
        ctx.globalAlpha = 0.72;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 18, w - 28, h - 36);
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('LOT-04', w * 0.5, h * 0.44, w - 44);
        ctx.font = 'bold 26px monospace';
        ctx.fillText('SALVAGE TIMBER', w * 0.5, h * 0.68, w - 44);
        for (let i = 0; i < 10; i++) {
            const bw = (i % 3 === 0) ? 8 : 4;
            ctx.fillRect(36 + i * 18, h * 0.76, bw, 16);
        }
    }, { width: 256, height: 128, roughness: 0.84, metalness: 0.0, alphaTest: 0.18 });

    const matStencilDrawer = makeCanvasDecal('mat_decal_stencil_drawer', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencilInk;
        ctx.fillStyle = pal.stencilInk;
        ctx.globalAlpha = 0.78;
        ctx.lineWidth = 5;
        ctx.strokeRect(12, 14, w - 24, h - 28);
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('TOOLS / SCRAP', w * 0.5, h * 0.60, w - 36);
    }, { width: 256, height: 96, roughness: 0.84, metalness: 0.0, alphaTest: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.driftwood_rust;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scrap_wood_main) matByName.mat_scrap_wood_main.color.set(p.woodMain);
        if (matByName.mat_scrap_wood_alt) matByName.mat_scrap_wood_alt.color.set(p.woodAlt);
        if (matByName.mat_scrap_wood_light) matByName.mat_scrap_wood_light.color.set(p.woodLight);
        if (matByName.mat_scrap_iron) matByName.mat_scrap_iron.color.set(p.iron);
        if (matByName.mat_scrap_brass) matByName.mat_scrap_brass.color.set(p.brass);
        if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(g);
            setDayEmissive(matByName.mat_lantern_flame, g, 0.25);
            setNightEmissive(matByName.mat_lantern_flame, g, 1.65);
        }
    });

    const woodMats = [matWoodMain, matWoodAlt, matWoodLight];
    const rBolt = 0.009 * S;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.15, 0.008 * S, 6);

    // 1. Primary Massing: 5 Mismatched Scrap Tabletop Planks + Transverse Under-Cleats
    const plankCount = 5;
    const plankGap = 0.009 * S;
    const plankD = (L.tableD - plankGap * (plankCount - 1)) / plankCount;
    const plankY = L.tableH - L.topThick * 0.5;
    let stencilHostPlank = null;

    for (let i = 0; i < plankCount; i++) {
        const zCenter = -L.tableD * 0.5 + plankD * 0.5 + i * (plankD + plankGap);
        const lenVar = (rand() - 0.5) * 0.048 * S;
        const shiftX = (rand() - 0.5) * 0.022 * S;
        const thickVar = L.topThick + (rand() - 0.5) * 0.006 * S;
        const pMat = woodMats[(i * 2 + (i === 3 ? 1 : 0)) % woodMats.length];
        const pGeo = makeRoundedBox(L.tableW + lenVar, thickVar, plankD, 0.011 * S, 2, smooth);
        const plank = markNamedPart(makeMesh(`table_top_plank_${i + 1}`, pGeo, pMat));
        plank.position.set(shiftX, plankY + (thickVar - L.topThick) * 0.5, zCenter);
        plank.rotation.set((rand() - 0.5) * 0.014, (rand() - 0.5) * 0.010, (rand() - 0.5) * 0.008);
        animGroup.add(plank);
        if (i === 1) stencilHostPlank = plank;
    }

    if (stencilHostPlank) {
        mountSurfaceDecal('table_top_stencil_decal', stencilHostPlank, matStencilTop, [0.24 * S, 0.105 * S], {
            face: '+y', surfaceOffset: 0.0045, offsetUV: [0.24 * S, 0], conformToSurface: 'auto'
        });
    }

    // Raised salvaged mending plates across top seams (for top-down hero silhouette)
    const mendSpots = [
        { x: -L.tableW * 0.24, z: -plankD * 0.52, rotY: 0.04 },
        { x: L.tableW * 0.30, z: plankD * 0.52, rotY: -0.05 }
    ];
    for (let i = 0; i < mendSpots.length; i++) {
        const sp = mendSpots[i];
        const plate = makeMesh(`top_mending_plate_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.010 * S, 0.16 * S, 0.003 * S, 1, 2.5)), matIron);
        plate.position.set(sp.x, L.tableH + 0.005 * S, sp.z);
        plate.rotation.y = sp.rotY;
        animGroup.add(plate);
        for (const bx of [-0.032 * S, 0.032 * S]) {
            for (const bz of [-0.052 * S, 0.052 * S]) {
                const bolt = makeMesh(`top_plate_bolt_${i + 1}_${bx > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matBrass, false);
                bolt.position.set(bx, 0.007 * S, bz);
                plate.add(bolt);
            }
        }
    }

    // Transverse underside battens locking the 5 planks together
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cleat = makeMesh(`top_under_cleat_${tag}`, makeRoundedBox(0.068 * S, 0.036 * S, L.tableD - 0.10 * S, 0.008 * S, 1, 2.5), matWoodAlt);
        cleat.position.set(sgn * (L.tableW * 0.32), L.tableH - L.topThick - 0.014 * S, 0);
        animGroup.add(cleat);
    }

    // 2. Secondary Massing: 4 Chunky Salvaged Legs, Iron Foot Boots & Apron Frame
    const legSpanX = L.tableW * 0.5 - L.legInsetX;
    const legSpanZ = L.tableD * 0.5 - L.legInsetZ;
    const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.004 * S;

    const legGeo = makeRoundedBox(L.legW, L.legH, L.legW, 0.013 * S, { segments: 2, smoothness: 2.35, taper: 0.92 });
    const bootGeo = makeRoundedBox(L.legW + 0.014 * S, 0.058 * S, L.legW + 0.014 * S, 0.008 * S, 2, 2.5);
    const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.018 * S, 0.044 * S, L.legW + 0.018 * S, 0.006 * S, 1, 2.5));

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legSpanX;
            const lz = sz * legSpanZ;
            const legMat = (sx * sz > 0) ? matWoodMain : matWoodAlt;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, legMat));
            leg.position.set(lx, L.legH * 0.5, lz);
            leg.rotation.set(sz * 0.016, (rand() - 0.5) * 0.025, -sx * 0.016);
            animGroup.add(leg);

            const boot = makeMesh(`table_leg_boot_${tag}`, bootGeo, matIron);
            boot.position.set(lx, 0.029 * S, lz);
            animGroup.add(boot);

            const collar = makeMesh(`table_leg_collar_${tag}`, cornerBracketGeo, matIron);
            collar.position.set(lx, apronY + 0.015 * S, lz);
            animGroup.add(collar);
        }
    }
    legGeo.dispose(); bootGeo.dispose(); cornerBracketGeo.dispose();

    // Side aprons + recessed rear apron panel (for rich back_34 detail)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(`table_apron_side_${tag}`, makeRoundedBox(0.038 * S, L.apronH, legSpanZ * 2 - 0.02 * S, 0.008 * S, 2, 2.45), matWoodAlt));
        sideApron.position.set(sx * legSpanX, apronY, 0);
        animGroup.add(sideApron);

        // Continuous lower side stretcher connecting front & rear legs
        makeStrutBetween(
            `table_side_stretcher_${tag}`,
            [sx * legSpanX, L.shelfY, -legSpanZ],
            [sx * legSpanX, L.shelfY, legSpanZ],
            0.024 * S, matWoodMain, { parent: animGroup, embed: 0.018 * S }
        );
    }

    const rearApronW = legSpanX * 2 - 0.03 * S;
    const rearApron = markNamedPart(makeMesh('table_apron_back', makeRecessedPanel(rearApronW, L.apronH, 0.042 * S, 0.026 * S, 0.018 * S, 0.006 * S), matWoodMain));
    rearApron.rotation.y = Math.PI;
    rearApron.position.set(0, apronY, -legSpanZ);
    animGroup.add(rearApron);

    // Rear lower stretcher + staggered diagonal X-braces (offset in Z by 0.024*S to avoid coplanar clipping)
    makeStrutBetween('table_rear_stretcher', [-legSpanX, L.shelfY, -legSpanZ], [legSpanX, L.shelfY, -legSpanZ], 0.024 * S, matWoodAlt, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('table_rear_xbrace_a', [-legSpanX + 0.02 * S, L.shelfY + 0.01 * S, -legSpanZ - 0.012 * S], [legSpanX - 0.02 * S, apronY - 0.02 * S, -legSpanZ - 0.012 * S], 0.016 * S, matWoodLight, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('table_rear_xbrace_b', [legSpanX - 0.02 * S, L.shelfY + 0.01 * S, -legSpanZ + 0.014 * S], [-legSpanX + 0.02 * S, apronY - 0.02 * S, -legSpanZ + 0.014 * S], 0.016 * S, matWoodAlt, { parent: animGroup, embed: 0.016 * S });

    // Front apron rail on the left side (leaves open bay for sliding salvage crate drawer on the right)
    const drawerCenterX = legSpanX - L.drawerW * 0.5 - 0.065 * S;
    const drawerLeftEdge = drawerCenterX - L.drawerW * 0.5 - 0.022 * S;
    const leftApronW = Math.max(0.18 * S, drawerLeftEdge - (-legSpanX));
    const frontLeftApron = makeMesh('table_apron_front_left', makeRoundedBox(leftApronW, L.apronH, 0.036 * S, 0.008 * S, 2, 2.45), matWoodMain);
    frontLeftApron.position.set(-legSpanX + leftApronW * 0.5, apronY, legSpanZ);
    animGroup.add(frontLeftApron);

    // Vertical divider cleat supporting the drawer runner
    const drawerDivider = makeMesh('drawer_divider_cleat', makeRoundedBox(0.034 * S, L.apronH, L.drawerD + 0.04 * S, 0.006 * S, 1, 2.5), matWoodAlt);
    drawerDivider.position.set(drawerLeftEdge, apronY, legSpanZ - L.drawerD * 0.5);
    animGroup.add(drawerDivider);

    // 3. Optional Lower Slatted Scrap Shelf + Salvaged Supply Box (Structure Knob)
    if (L.hasLowerShelf) {
        const shelfSpanW = legSpanX * 2 - 0.05 * S;
        const shelfPlanks = 4;
        const shelfD = legSpanZ * 1.72;
        const slatGap = 0.016 * S;
        const slatD = (shelfD - slatGap * (shelfPlanks - 1)) / shelfPlanks;

        for (let i = 0; i < shelfPlanks; i++) {
            const sz = -shelfD * 0.5 + slatD * 0.5 + i * (slatD + slatGap);
            const slat = markNamedPart(makeMesh(`lower_shelf_slat_${i + 1}`, makeRoundedBox(shelfSpanW + (rand() - 0.5) * 0.028 * S, L.shelfThick, slatD, 0.007 * S, 1, 2.4), woodMats[(i + 1) % woodMats.length]));
            slat.position.set(0, L.shelfY + 0.022 * S, sz);
            slat.rotation.y = (rand() - 0.5) * 0.015;
            animGroup.add(slat);
        }

        // Small salvaged scrap crate resting asymmetrically on the right side of the lower shelf
        const crateW = 0.28 * S, crateH = 0.17 * S, crateD = 0.26 * S;
        const crateBox = markNamedPart(makeMesh('lower_shelf_crate', makeRecessedPanel(crateW, crateH, crateD, 0.020 * S, crateH * 0.78, 0.005 * S, { upAxis: '+y' }), matWoodLight));
        crateBox.position.set(legSpanX * 0.44, L.shelfY + 0.034 * S + crateH * 0.5, -0.02 * S);
        crateBox.rotation.y = -0.14;
        animGroup.add(crateBox);

        const crateBand = makeMesh('lower_shelf_crate_band', makeRoundedBox(crateW + 0.014 * S, 0.024 * S, crateD + 0.014 * S, 0.004 * S, 1, 2.5), matIron);
        crateBand.position.set(0, -0.02 * S, 0);
        crateBox.add(crateBand);
    }

    // 4. Interactive Prismatic-Slide Salvaged Crate Drawer
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [drawerCenterX, apronY, legSpanZ], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('table_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matWoodLight));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('table_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.016 * S, 0.026 * S, 0.008 * S, 2, 2.4)), matWoodMain);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerPullBar = makeMesh('table_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matBrass);
    drawerPullBar.position.set(0, 0.012 * S, 0.032 * S);

    // Iron corner straps on drawer front
    for (const sx of [-1, 1]) {
        const strap = makeMesh(`drawer_corner_strap_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, L.drawerH + 0.020 * S, 0.010 * S, 0.003 * S, 1, 2.5), matIron);
        strap.position.set(sx * (L.drawerW * 0.5 - 0.014 * S), 0, 0.022 * S);
        drawerOff.add(strap);
    }

    // Interior scrap blocks visible when drawer slides open
    const scrapBlockA = makeMesh('drawer_scrap_block_a', makeRoundedBox(0.12 * S, 0.036 * S, 0.08 * S, 0.006 * S, 1, 2.4), matWoodAlt);
    scrapBlockA.position.set(-0.08 * S, -L.drawerH * 0.22, -0.18 * S);
    scrapBlockA.rotation.y = 0.24;
    const scrapBlockB = makeMesh('drawer_scrap_block_b', makeRoundedBox(0.09 * S, 0.028 * S, 0.14 * S, 0.005 * S, 1, 2.4), matIron);
    scrapBlockB.position.set(0.09 * S, -L.drawerH * 0.26, -0.24 * S);
    scrapBlockB.rotation.y = -0.18;

    drawerOff.add(drawerBox, drawerFront, drawerPullBar, scrapBlockA, scrapBlockB);

    mountSurfaceDecal('drawer_front_stencil', drawerFront, matStencilDrawer, [0.18 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.028 * S], conformToSurface: 'auto'
    });

    // 5. Tertiary Asymmetric Hero Prop: Salvaged Camp Oil Lantern (Rear-Left Corner)
    const lanX = -L.tableW * 0.34;
    const lanZ = -L.tableD * 0.20;
    const lanBaseY = L.tableH - 0.004 * S;
    const rLantern = 0.068 * S;

    const lanBaseGeo = makeLatheProfile([
        [0, 0], [rLantern, 0], [rLantern * 1.04, 0.018 * S],
        [rLantern * 0.88, 0.056 * S], [rLantern * 0.62, 0.064 * S], [0, 0.064 * S]
    ], 12);
    const lanBase = markNamedPart(makeMesh('lantern_base', lanBaseGeo, matIron));
    lanBase.position.set(lanX, lanBaseY, lanZ);
    animGroup.add(lanBase);

    const lanGlassGeo = makeLatheProfile([
        [0, 0], [rLantern * 0.56, 0], [rLantern * 0.74, 0.048 * S],
        [rLantern * 0.70, 0.110 * S], [rLantern * 0.50, 0.135 * S], [0, 0.135 * S]
    ], 12);
    const lanGlass = makeMesh('lantern_glass_globe', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanBaseY + 0.060 * S, lanZ);
    animGroup.add(lanGlass);

    const rFlame = 0.020 * S;
    const lanFlame = makeMesh('lantern_flame_core', new THREE.SphereGeometry(rFlame, 8, 6), matGlow, false);
    lanFlame.scale.set(0.85, 1.45, 0.85);
    lanFlame.position.set(lanX, lanBaseY + 0.118 * S, lanZ);
    animGroup.add(lanFlame);

    const lanCapGeo = makeLatheProfile([
        [0, 0], [rLantern * 0.86, 0], [rLantern * 0.82, 0.016 * S],
        [rLantern * 0.52, 0.036 * S], [rLantern * 0.34, 0.066 * S], [0, 0.072 * S]
    ], 12);
    const lanCap = markNamedPart(makeMesh('lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanBaseY + 0.190 * S, lanZ);
    animGroup.add(lanCap);

    // 4 protective wire cage struts around lantern globe
    const rCage = rLantern * 0.84;
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const cx = lanX + Math.cos(ang) * rCage;
        const cz = lanZ + Math.sin(ang) * rCage;
        makeStrutBetween(`lantern_cage_bar_${i + 1}`, [cx, lanBaseY + 0.056 * S, cz], [cx, lanBaseY + 0.194 * S, cz], 0.005 * S, matIron, { parent: animGroup, embed: 0.008 * S });
    }

    // Arched lantern carry bail
    const bailGeo = makeTaperedTube([
        [-rLantern * 0.65, 0, 0],
        [-rLantern * 0.72, 0.08 * S, 0],
        [0, 0.13 * S, 0],
        [rLantern * 0.72, 0.08 * S, 0],
        [rLantern * 0.65, 0, 0]
    ], 0.0055 * S, 10, 6);
    const lanBail = makeMesh('lantern_carry_bail', bailGeo, matBrass);
    lanBail.position.set(lanX, lanBaseY + 0.205 * S, lanZ);
    lanBail.rotation.set(0.45, 0.35, 0);
    animGroup.add(lanBail);

    // Side utility iron peg bar on left apron for extra craft detail
    const pegBar = makeMesh('apron_side_peg_bar', makeRoundedBox(0.014 * S, 0.028 * S, 0.18 * S, 0.004 * S, 1, 2.5), matIron);
    pegBar.position.set(legSpanX + 0.022 * S, apronY, -0.04 * S);
    animGroup.add(pegBar);
    for (const pz of [-0.055 * S, 0.055 * S]) {
        const peg = makeMesh(`apron_side_peg_${pz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
        peg.rotation.z = -Math.PI * 0.5;
        peg.position.set(legSpanX + 0.036 * S, apronY, -0.04 * S + pz);
        animGroup.add(peg);
    }

    lanBaseGeo.dispose(); lanGlassGeo.dispose(); lanCapGeo.dispose(); bailGeo.dispose(); boltGeo.dispose();

    // 6. Standard Hardware Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [L.tableW * 0.24, L.tableH, -L.tableD * 0.10], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    if (L.hasLowerShelf) {
        addSocket('slot_2', animGroup, [-L.tableW * 0.18, L.shelfY + 0.038 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addAutoCollider(animGroup, { name: 'col_scrap_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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