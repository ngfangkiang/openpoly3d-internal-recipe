// Asset: gothic_study_desk | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted Gothic pedestal study desk with sliding drawers, lancet-arch cabinet door, optional pointed-arch hutch, and lantern.

export const meta = {
    id: 'gothic_study_desk',
    name: 'Gothic Study Desk',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'openable_cabinet', 'surface_placement'],
    sceneTags: ['desk', 'gothic', 'victorian', 'study', 'library', 'arcane', 'furniture', 'wood'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ebony_brass', options: ['ebony_brass', 'oxblood_iron', 'cathedral_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.48, min: 1.22, max: 1.74, step: 0.13 },
        hasHutchGallery: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ebony & Brass Study', values: { colorway: 'ebony_brass', accentColor: '', widthSpan: 1.48, hasHutchGallery: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oak Writing Table', values: { colorway: 'cathedral_oak', accentColor: '', widthSpan: 1.22, hasHutchGallery: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Archivist Desk', values: { colorway: 'oxblood_iron', accentColor: '', widthSpan: 1.74, hasHutchGallery: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Candlelight Study', values: { colorway: 'ebony_brass', accentColor: '#FF9E2C', widthSpan: 1.48, hasHutchGallery: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Top Oxblood Desk', values: { colorway: 'oxblood_iron', accentColor: '#FF3B6B', widthSpan: 1.61, hasHutchGallery: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_wingback_chair', 'gothic_bookshelf_cabinet', 'victorian_candelabra_lamp', 'arcane_grimoire_lectern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ebony_brass', 'oxblood_iron', 'cathedral_oak'], 'ebony_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.22, 1.74, 1.48);
    const hasHutchGallery = options.hasHutchGallery !== undefined ? Boolean(options.hasHutchGallery) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasHutchGallery, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ebony_brass: { wood: '#3B2B23', woodDark: '#261B16', leather: '#5E2328', brass: '#D4A24C', iron: '#343A42', parchment: '#EFE3C8', bookB: '#2A3D4C', glow: '#FF9E2C' },
        oxblood_iron: { wood: '#4D2824', woodDark: '#311715', leather: '#283630', brass: '#C89B54', iron: '#2A2F36', parchment: '#F2E7CE', bookB: '#59293A', glow: '#FF7B2C' },
        cathedral_oak: { wood: '#6E4A2E', woodDark: '#4D321D', leather: '#2B3E52', brass: '#D6A856', iron: '#3C424A', parchment: '#F4EAD5', bookB: '#6B2C2C', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.ebony_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = widthSpan * S;
    const deskH = 0.76 * S;
    const deskD = 0.74 * S;
    const topThick = 0.056 * S;
    const plinthH = 0.055 * S;
    const footH = 0.052 * S;
    const pedW = 0.35 * S;
    const pedD = 0.64 * S;
    const pedH = deskH - topThick - plinthH - footH;
    const kneeW = deskW - pedW * 2 - 0.08 * S;
    const apronH = 0.125 * S;

    const L = strictLayout({
        S, deskW, deskH, deskD, topThick, plinthH, footH,
        pedW, pedD, pedH, kneeW, apronH,
        pedX: deskW * 0.5 - pedW * 0.5 - 0.04 * S,
        pedY: footH + plinthH + pedH * 0.5,
        pedFrontZ: pedD * 0.5,
        apronY: deskH - topThick - apronH * 0.5 + 0.006 * S,
        drawerMainW: Math.max(0.36 * S, kneeW - 0.04 * S),
        drawerMainH: apronH - 0.018 * S,
        drawerMainD: pedD - 0.10 * S,
        drawerMainStroke: 0.30 * S,
        drawerSideW: pedW - 0.052 * S,
        drawerSideH: pedH * 0.27,
        drawerSideD: pedD - 0.08 * S,
        drawerSideStroke: 0.26 * S,
        doorW: pedW - 0.048 * S,
        doorH: pedH - 0.052 * S,
        doorThick: 0.026 * S,
        hutchD: 0.21 * S,
        hutchH: 0.32 * S,
        hutchZ: -deskD * 0.5 + 0.125 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_gothic_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_gothic_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02 });
    const matLeather = makeMat('mat_gothic_leather', 'secondary_trim', { color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matBookB = makeMat('mat_gothic_book_b', 'secondary_trim', { color: pal.bookB, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matParchment = makeMat('mat_gothic_parchment', 'cloth_accent', { color: pal.parchment, roughness: 0.88, metalness: 0.0 });
    const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matIron = makeMat('mat_gothic_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86 });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#DCEEF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false });
    const matGlow = makeMat('mat_candle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const blotterDecalMat = makeCanvasDecal('mat_blotter_filigree', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D8AE5A';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 2.5;
        ctx.strokeRect(30, 30, w - 60, h - 60);
        for (const [cx, cy] of [[42, 42], [w - 42, 42], [42, h - 42], [w - 42, h - 42]]) {
            ctx.beginPath();
            ctx.arc(cx, cy, 14, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx, cy, 5, 0, Math.PI * 2);
            ctx.fillStyle = '#D8AE5A';
            ctx.fill();
        }
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.arc(0, 0, Math.min(w, h) * 0.22, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const rOut = i % 2 === 0 ? Math.min(w, h) * 0.28 : Math.min(w, h) * 0.16;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(a) * rOut, Math.sin(a) * rOut);
            ctx.stroke();
        }
        ctx.restore();
    }, { width: 512, height: 320, roughness: 0.32, metalness: 0.45, alphaTest: 0.15 });

    const clockDecalMat = makeCanvasDecal('mat_gothic_astrolabe', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#1E1A18';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#DFB45C';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.76, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2D68A';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const numerals = ['XII', 'III', 'VI', 'IX'];
        const angles = [-Math.PI * 0.5, 0, Math.PI * 0.5, Math.PI];
        for (let i = 0; i < 4; i++) {
            ctx.fillText(numerals[i], cx + Math.cos(angles[i]) * r * 0.60, cy + Math.sin(angles[i]) * r * 0.60, 44);
        }
        ctx.strokeStyle = '#DFB45C';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx, cy - r * 0.46);
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.34, cy + r * 0.12);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.25, metalness: 0.42, nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ebony_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gothic_wood) matByName.mat_gothic_wood.color.set(p.wood);
        if (matByName.mat_gothic_wood_dark) matByName.mat_gothic_wood_dark.color.set(p.woodDark);
        if (matByName.mat_gothic_leather) matByName.mat_gothic_leather.color.set(p.leather);
        if (matByName.mat_gothic_book_b) matByName.mat_gothic_book_b.color.set(p.bookB);
        if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
        if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
        if (matByName.mat_gothic_parchment) matByName.mat_gothic_parchment.color.set(p.parchment);
        if (matByName.mat_candle_glow) {
            matByName.mat_candle_glow.color.set(g);
            setDayEmissive(matByName.mat_candle_glow, g, 0.32);
            setNightEmissive(matByName.mat_candle_glow, g, 1.65);
        }
        if (matByName.mat_gothic_astrolabe) {
            setNightEmissive(matByName.mat_gothic_astrolabe, g, 0.35);
        }
    });

    // 1. Desktop with Stepped Gothic Cornice Molding & Inlaid Leather Blotter
    const topMain = markNamedPart(makeMesh('desk_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick * 0.68, L.deskD, 0.015 * S, 2, L.smooth)), matWood));
    topMain.position.set(0, L.deskH - L.topThick * 0.34, 0);
    const topUnderMold = makeMesh('desk_cornice_molding', makeRoundedBox(L.deskW - 0.036 * S, L.topThick * 0.42, L.deskD - 0.036 * S, 0.010 * S, 2, L.smooth), matWoodDark);
    topUnderMold.position.set(0, L.deskH - L.topThick * 0.79, 0);
    animGroup.add(topMain, topUnderMold);

    const blotterW = Math.min(L.deskW * 0.48, 0.68 * S);
    const blotterD = L.deskD * 0.50;
    const blotter = markNamedPart(makeMesh('desk_leather_blotter', makeRoundedBox(blotterW, 0.010 * S, blotterD, 0.004 * S, 1, 2.6), matLeather));
    blotter.position.set(0, L.deskH + 0.004 * S, 0.07 * S);
    animGroup.add(blotter);
    mountSurfaceDecal('blotter_gold_filigree', blotter, blotterDecalMat, [blotterW * 0.92, blotterD * 0.90], { face: '+y', surfaceOffset: 0.0045 });

    // 2. Twin Gothic Pedestals, Plinths & Turned Bun Feet (Zero Orphaned Knee-Space Legs)
    const bunFootGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.032 * S, L.footH * 0.42],
        [0.026 * S, L.footH * 0.78], [0.030 * S, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pedX;
        const plinth = markNamedPart(makeMesh(`pedestal_plinth_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.032 * S, L.plinthH, L.pedD + 0.032 * S, 0.012 * S, 2, L.smooth)), matWoodDark));
        plinth.position.set(px, L.footH + L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        for (const fx of [-1, 1]) {
            for (const fz of [-1, 1]) {
                const foot = makeMesh(`desk_foot_${tag}_${fx > 0 ? 'o' : 'i'}_${fz > 0 ? 'f' : 'b'}`, bunFootGeo, matWoodDark);
                foot.position.set(px + fx * (L.pedW * 0.5 - 0.038 * S), 0, fz * (L.pedD * 0.5 - 0.042 * S));
                animGroup.add(foot);
            }
        }

        const sidePanel = makeMesh(`pedestal_outer_panel_${tag}`, makeRecessedPanel(0.028 * S, L.pedH - 0.06 * S, L.pedD - 0.08 * S, 0.034 * S, 0.014 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWoodDark);
        sidePanel.position.set(px + sgn * (L.pedW * 0.5 + 0.004 * S), L.pedY, 0);
        animGroup.add(sidePanel);

        // Corner wrought-iron gothic straps on outer pedestal corners
        for (const cy of [L.footH + L.plinthH + 0.04 * S, L.deskH - L.topThick - 0.04 * S]) {
            const strap = makeMesh(`pedestal_iron_strap_${tag}_${cy > 0.4 * S ? 'top' : 'bot'}`, makeRoundedBox(0.016 * S, 0.026 * S, 0.09 * S, 0.004 * S, 1, 2.5), matIron);
            strap.position.set(px + sgn * (L.pedW * 0.5 + 0.008 * S), cy, L.pedFrontZ - 0.055 * S);
            animGroup.add(strap);
        }
    }
    bunFootGeo.dispose();

    // Left Pedestal (+X): True Recessed Cabinet Cavity + Interior Shelf + Hinged Lancet-Arch Door
    const leftCarcass = markNamedPart(makeMesh('pedestal_cabinet_l', makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.028 * S, L.pedD * 0.72, 0.008 * S, { upAxis: '+z' }), matWood));
    leftCarcass.position.set(L.pedX, L.pedY, 0);
    const leftShelf = makeMesh('cabinet_shelf_l', makeRoundedBox(L.pedW - 0.062 * S, 0.020 * S, L.pedD * 0.66, 0.004 * S, 1, 2.5), matWoodDark);
    leftShelf.position.set(L.pedX, L.pedY, -0.02 * S);
    animGroup.add(leftCarcass, leftShelf);

    const doorHingeX = L.pedX + L.doorW * 0.5;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.pedY, L.pedFrontZ + 0.006 * S], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, openAmount * (Math.PI * 0.44), 0] });
    const doorLeaf = markNamedPart(makeMesh('cabinet_door_l_leaf', makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.032 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }), matWood));
    doorLeaf.position.set(-L.doorW * 0.5, 0, 0);

    // Carved Gothic Lancet Arch Molding on Door Face
    const archW = L.doorW * 0.58;
    const archH = L.doorH * 0.68;
    const lancetPts = [
        [-archW * 0.5, -archH * 0.5], [archW * 0.5, -archH * 0.5],
        [archW * 0.5, archH * 0.14], [archW * 0.34, archH * 0.34],
        [0, archH * 0.5],
        [-archW * 0.34, archH * 0.34], [-archW * 0.5, archH * 0.14]
    ];
    const doorArch = makeMesh('cabinet_door_l_lancet', bakeConvexEdgeHighlight(makeBeveledExtrude(lancetPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 })), matWoodDark);
    doorArch.position.set(-L.doorW * 0.5, 0, L.doorThick * 0.5 - 0.002 * S);

    const doorHandlePlate = makeMesh('cabinet_door_l_escutcheon', makeRoundedBox(0.028 * S, 0.072 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
    doorHandlePlate.position.set(-L.doorW + 0.036 * S, 0.02 * S, L.doorThick * 0.5 + 0.004 * S);
    const doorRing = makeMesh('cabinet_door_l_ring', new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 6, 12), matBrass);
    doorRing.position.set(-L.doorW + 0.036 * S, 0.005 * S, L.doorThick * 0.5 + 0.016 * S);

    for (const hy of [-L.doorH * 0.32, L.doorH * 0.32]) {
        const hingeStrap = makeMesh(`cabinet_door_l_hinge_${hy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.075 * S, 0.020 * S, 0.008 * S, 0.003 * S, 1, 2.5), matIron);
        hingeStrap.position.set(-0.038 * S, hy, L.doorThick * 0.5 + 0.004 * S);
        doorOff.add(hingeStrap);
    }
    doorOff.add(doorLeaf, doorArch, doorHandlePlate, doorRing);

    // Right Pedestal (-X): Carcass with Recessed Upper Bay + Sliding Top Drawer + 2 Lower Gothic Drawers
    const rightCarcass = markNamedPart(makeMesh('pedestal_bank_r', makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.010 * S, 2, L.smooth), matWood));
    rightCarcass.position.set(-L.pedX, L.pedY, 0);
    animGroup.add(rightCarcass);

    const topSideDrawerY = L.footH + L.plinthH + L.pedH - L.drawerSideH * 0.5 - 0.024 * S;
    const drawerSidePivot = markNamedPart(mountPivotAtLocal('drawer_side_pivot', animGroup, [-L.pedX, topSideDrawerY, L.pedFrontZ + 0.004 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerSideStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerSideOff = makeOffsetGroup(drawerSidePivot, 'drawer_side_slide_offset', { pos: [0, 0, openAmount * L.drawerSideStroke] });
    const sideDrawerBox = makeMesh('drawer_side_box', makeRecessedPanel(L.drawerSideW - 0.016 * S, L.drawerSideH - 0.012 * S, L.drawerSideD, 0.016 * S, L.drawerSideH * 0.72, 0.004 * S, { upAxis: '+y' }), matWoodDark);
    sideDrawerBox.position.set(0, 0, -L.drawerSideD * 0.5);
    const sideDrawerFront = markNamedPart(makeMesh('drawer_side_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerSideW, L.drawerSideH, 0.024 * S, 0.006 * S, 2, L.smooth)), matWood));
    sideDrawerFront.position.set(0, 0, 0.008 * S);
    const sidePullPlate = makeMesh('drawer_side_plate', makeRoundedBox(0.088 * S, 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
    sidePullPlate.position.set(0, 0, 0.022 * S);
    const sidePullRing = makeMesh('drawer_side_ring', new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 6, 12), matBrass);
    sidePullRing.position.set(0, -0.008 * S, 0.032 * S);
    drawerSideOff.add(sideDrawerBox, sideDrawerFront, sidePullPlate, sidePullRing);

    for (let i = 0; i < 2; i++) {
        const dy = L.footH + L.plinthH + 0.024 * S + L.drawerSideH * (0.5 + i * 1.12);
        const dFront = makeMesh(`drawer_lower_r_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.drawerSideW, L.drawerSideH, 0.024 * S, 0.006 * S, 2, L.smooth)), matWood);
        dFront.position.set(-L.pedX, dy, L.pedFrontZ + 0.008 * S);
        const dPlate = makeMesh(`drawer_lower_plate_${i + 1}`, makeRoundedBox(0.088 * S, 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
        dPlate.position.set(-L.pedX, dy, L.pedFrontZ + 0.022 * S);
        const dRing = makeMesh(`drawer_lower_ring_${i + 1}`, new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 6, 12), matBrass);
        dRing.position.set(-L.pedX, dy - 0.008 * S, L.pedFrontZ + 0.032 * S);
        animGroup.add(dFront, dPlate, dRing);
    }

    // 3. Center Frieze Apron Frame & Sliding Center Drawer (with Scroll inside!)
    const apronBack = markNamedPart(makeMesh('desk_rear_wainscot', makeRecessedPanel(L.deskW - 0.10 * S, L.pedH, 0.036 * S, 0.045 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }), matWoodDark));
    apronBack.position.set(0, L.pedY, -L.pedD * 0.5 + 0.028 * S);
    animGroup.add(apronBack);

    // Rear Gothic Pilaster Ribs & Iron Brackets so BACK 3/4 is richly detailed
    for (const rx of [-L.kneeW * 0.25, L.kneeW * 0.25]) {
        const rearRib = makeMesh(`desk_rear_pilaster_${rx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, L.pedH - 0.04 * S, 0.024 * S, 0.006 * S, 1, 2.5), matWood);
        rearRib.position.set(rx, L.pedY, -L.pedD * 0.5 + 0.012 * S);
        animGroup.add(rearRib);
    }

    const kneeRail = makeMesh('desk_knee_apron_beam', makeRoundedBox(L.kneeW + 0.04 * S, 0.024 * S, L.pedD - 0.08 * S, 0.005 * S, 1, 2.5), matWoodDark);
    kneeRail.position.set(0, L.apronY - L.apronH * 0.5, 0);
    animGroup.add(kneeRail);

    const drawerMainPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.apronY, L.pedFrontZ + 0.004 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerMainStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerMainOff = makeOffsetGroup(drawerMainPivot, 'drawer_main_slide_offset', { pos: [0, 0, openAmount * L.drawerMainStroke] });
    const mainDrawerBox = markNamedPart(makeMesh('drawer_main_box', makeRecessedPanel(L.drawerMainW - 0.02 * S, L.drawerMainH, L.drawerMainD, 0.018 * S, L.drawerMainH * 0.78, 0.005 * S, { upAxis: '+y' }), matWoodDark));
    mainDrawerBox.position.set(0, 0, -L.drawerMainD * 0.5);
    const mainDrawerFront = makeMesh('drawer_main_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerMainW + 0.014 * S, L.drawerMainH + 0.010 * S, 0.024 * S, 0.006 * S, 2, L.smooth)), matWood);
    mainDrawerFront.position.set(0, 0, 0.008 * S);
    const mainKeyhole = makeMesh('drawer_main_escutcheon', makeRoundedBox(0.032 * S, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
    mainKeyhole.position.set(0, 0, 0.022 * S);
    for (const px of [-L.drawerMainW * 0.28, L.drawerMainW * 0.28]) {
        const pullBar = makeMesh(`drawer_main_pull_${px > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.5)), matBrass);
        pullBar.position.set(px, 0, 0.024 * S);
        drawerMainOff.add(pullBar);
    }

    // Rolled Parchment Scroll inside Center Drawer
    const scrollGeo = makeLatheProfile([[0, -0.11 * S], [0.020 * S, -0.11 * S], [0.021 * S, 0.11 * S], [0, 0.11 * S]], 10);
    const scrollMesh = makeMesh('drawer_parchment_scroll', scrollGeo, matParchment);
    scrollMesh.rotation.set(0, 0.18, Math.PI * 0.5);
    scrollMesh.position.set(-0.04 * S, -0.022 * S, -L.drawerMainD * 0.36);
    const scrollSeal = makeMesh('drawer_scroll_seal', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.008 * S, 8), matGlow, false);
    scrollSeal.position.set(-0.04 * S, -0.002 * S, -L.drawerMainD * 0.36);
    drawerMainOff.add(mainDrawerBox, mainDrawerFront, mainKeyhole, scrollMesh, scrollSeal);
    scrollGeo.dispose();

    // 4. Optional Upper Gothic Pointed-Arch Hutch Gallery (Structure Knob)
    if (hasHutchGallery) {
        const hutchBaseW = L.deskW - 0.12 * S;
        const hutchDeck = markNamedPart(makeMesh('hutch_base_plinth', makeRoundedBox(hutchBaseW, 0.028 * S, L.hutchD, 0.008 * S, 2, L.smooth), matWoodDark));
        hutchDeck.position.set(0, L.deskH + 0.012 * S, L.hutchZ);
        animGroup.add(hutchDeck);

        const cubbyW = L.pedW * 0.88;
        const cubbyH = L.hutchH * 0.68;
        const finialGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.016 * S, 0.028 * S], [0.022 * S, 0.048 * S],
            [0.010 * S, 0.088 * S], [0.002 * S, 0.125 * S], [0, 0.125 * S]
        ], 8);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cx = sgn * (hutchBaseW * 0.5 - cubbyW * 0.5 - 0.018 * S);
            const cubby = markNamedPart(makeMesh(`hutch_cubby_${tag}`, makeRecessedPanel(cubbyW, cubbyH, L.hutchD - 0.016 * S, 0.022 * S, L.hutchD * 0.72, 0.006 * S, { upAxis: '+z' }), matWood));
            cubby.position.set(cx, L.deskH + 0.024 * S + cubbyH * 0.5, L.hutchZ);
            const cubbyCap = makeMesh(`hutch_cubby_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(cubbyW + 0.028 * S, 0.026 * S, L.hutchD + 0.016 * S, 0.008 * S, 2, L.smooth)), matWoodDark);
            cubbyCap.position.set(cx, L.deskH + 0.024 * S + cubbyH + 0.010 * S, L.hutchZ);

            const spire = makeMesh(`hutch_spire_${tag}`, finialGeo, matBrass);
            spire.position.set(cx + sgn * (cubbyW * 0.44), L.deskH + 0.024 * S + cubbyH + 0.020 * S, L.hutchZ + L.hutchD * 0.36);
            animGroup.add(cubby, cubbyCap, spire);
        }
        finialGeo.dispose();

        // Central Gothic Pointed-Arch Crest & Brass Astrolabe Clock Medallion
        const archSpanW = Math.max(0.32 * S, hutchBaseW - cubbyW * 2 - 0.06 * S);
        const crestH = L.hutchH * 0.96;
        const crestPts = [
            [-archSpanW * 0.5, 0], [archSpanW * 0.5, 0],
            [archSpanW * 0.5, crestH * 0.56], [archSpanW * 0.28, crestH * 0.80],
            [0, crestH],
            [-archSpanW * 0.28, crestH * 0.80], [-archSpanW * 0.5, crestH * 0.56]
        ];
        const crestPanel = markNamedPart(makeMesh('hutch_gothic_crest', bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.036 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 })), matWood));
        crestPanel.position.set(0, L.deskH + 0.020 * S, L.hutchZ - L.hutchD * 0.28);
        animGroup.add(crestPanel);

        const clockBezelGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.020 * S], [0, 0.020 * S]], 16);
        const clockBezel = markNamedPart(makeMesh('hutch_astrolabe_bezel', clockBezelGeo, matBrass));
        clockBezel.rotation.x = Math.PI * 0.5;
        clockBezel.position.set(0, L.deskH + 0.020 * S + crestH * 0.54, L.hutchZ - L.hutchD * 0.28 + 0.016 * S);
        animGroup.add(clockBezel);
        mountSurfaceDecal('hutch_astrolabe_face', clockBezel, clockDecalMat, [0.118 * S, 0.118 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });
        clockBezelGeo.dispose();

        // Wrought-iron top gallery rail spanning behind center crest
        makeStrutBetween('hutch_iron_rail', [-archSpanW * 0.48, L.deskH + 0.024 * S + cubbyH + 0.04 * S, L.hutchZ - L.hutchD * 0.28], [archSpanW * 0.48, L.deskH + 0.024 * S + cubbyH + 0.04 * S, L.hutchZ - L.hutchD * 0.28], 0.007 * S, matIron, { parent: animGroup });
    }

    // 5. Gothic Brass Candle Lantern (Left Rear Desktop) — Focal Night Emissive
    const lampX = L.deskW * 0.36;
    const lampZ = hasHutchGallery ? 0.06 * S : -L.deskD * 0.22;
    const lampBaseGeo = makeLatheProfile([
        [0, 0], [0.064 * S, 0], [0.058 * S, 0.018 * S],
        [0.034 * S, 0.036 * S], [0.042 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const lampBase = markNamedPart(makeMesh('gothic_lantern_base', lampBaseGeo, matBrass));
    lampBase.position.set(lampX, L.deskH - 0.004 * S, lampZ);
    const lanternGlass = makeMesh('gothic_lantern_glass', makeRoundedBox(0.088 * S, 0.14 * S, 0.088 * S, 0.008 * S, 1, 2.5), matGlass, false);
    lanternGlass.position.set(lampX, L.deskH + 0.118 * S, lampZ);
    const lampCapGeo = makeLatheProfile([
        [0, 0], [0.066 * S, 0], [0.048 * S, 0.038 * S],
        [0.018 * S, 0.082 * S], [0.004 * S, 0.11 * S], [0, 0.11 * S]
    ], 8);
    const lampCap = makeMesh('gothic_lantern_spire', lampCapGeo, matIron);
    lampCap.position.set(lampX, L.deskH + 0.184 * S, lampZ);

    for (const [cx, cz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        makeStrutBetween(
            `lantern_cage_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`,
            [lampX + cx * 0.046 * S, L.deskH + 0.042 * S, lampZ + cz * 0.046 * S],
            [lampX + cx * 0.046 * S, L.deskH + 0.192 * S, lampZ + cz * 0.046 * S],
            0.005 * S, matIron, { parent: animGroup }
        );
    }

    const candleGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.017 * S, 0.072 * S], [0, 0.072 * S]], 10);
    const candle = makeMesh('lantern_beeswax_candle', candleGeo, matParchment);
    candle.position.set(lampX, L.deskH + 0.046 * S, lampZ);
    const flameGeo = makeLatheProfile([[0, 0], [0.011 * S, 0.012 * S], [0.009 * S, 0.028 * S], [0, 0.046 * S]], 8);
    const flame = markNamedPart(makeMesh('lantern_candle_flame', flameGeo, matGlow, false));
    flame.position.set(lampX, L.deskH + 0.116 * S, lampZ);
    animGroup.add(lampBase, lanternGlass, lampCap, candle, flame);
    lampBaseGeo.dispose(); lampCapGeo.dispose(); candleGeo.dispose(); flameGeo.dispose();

    // 6. Stacked Leather Grimoires, Brass Inkwell & Feather Quill (Right Desktop)
    const bookX = -L.deskW * 0.34;
    const bookZ = hasHutchGallery ? 0.08 * S : -L.deskD * 0.14;
    const book1 = markNamedPart(makeMesh('desk_grimoire_bottom', makeRoundedBox(0.18 * S, 0.036 * S, 0.24 * S, 0.006 * S, 1, 2.5), matBookB));
    book1.position.set(bookX, L.deskH + 0.016 * S, bookZ);
    book1.rotation.y = 0.12 + (rand() - 0.5) * 0.06;
    const book1Pages = makeMesh('desk_grimoire_pages_1', makeRoundedBox(0.168 * S, 0.026 * S, 0.226 * S, 0.003 * S, 1, 2.6), matParchment);
    book1Pages.position.set(bookX + 0.005 * S, L.deskH + 0.016 * S, bookZ);
    book1Pages.rotation.y = book1.rotation.y;

    const book2 = makeMesh('desk_grimoire_top', makeRoundedBox(0.15 * S, 0.028 * S, 0.20 * S, 0.005 * S, 1, 2.5), matLeather);
    book2.position.set(bookX - 0.012 * S, L.deskH + 0.046 * S, bookZ - 0.01 * S);
    book2.rotation.y = -0.16 + (rand() - 0.5) * 0.06;

    const inkX = -L.deskW * 0.18;
    const inkZ = hasHutchGallery ? 0.02 * S : -0.06 * S;
    const inkwellGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.030 * S, 0.022 * S],
        [0.016 * S, 0.038 * S], [0.020 * S, 0.048 * S], [0, 0.048 * S]
    ], 10);
    const inkwell = markNamedPart(makeMesh('desk_brass_inkwell', inkwellGeo, matBrass));
    inkwell.position.set(inkX, L.deskH - 0.002 * S, inkZ);
    const quillPts = [
        [inkX, L.deskH + 0.040 * S, inkZ],
        [inkX - 0.025 * S, L.deskH + 0.11 * S, inkZ - 0.020 * S],
        [inkX - 0.062 * S, L.deskH + 0.19 * S, inkZ - 0.045 * S]
    ];
    const quill = makeMesh('desk_feather_quill', makeTaperedTube(quillPts, [0.003 * S, 0.012 * S, 0.004 * S], 8, 6, { profile: 'ribbon', aspect: 0.35 }), matParchment);
    animGroup.add(book1, book1Pages, book2, inkwell, quill);
    inkwellGeo.dispose();

    // 7. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.deskH + 0.009 * S, 0.07 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerMainOff, [0, -0.015 * S, -L.drawerMainD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.pedX, L.pedY + 0.02 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addAutoCollider(animGroup, { name: 'col_gothic_desk_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}