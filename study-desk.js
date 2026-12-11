// Asset: study_desk | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan study desk with dual prismatic drawers, optional asymmetric hutch + pinboard, and hinged brass study lamp.
// Ergonomic 0.75 m tabletop height, full 4-view detail (rear wainscoting + cable tray), localized nightMode lamp glow.

export const meta = {
    id: 'study_desk',
    name: 'Cozy Artisan Study Desk',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.92, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement'],
    sceneTags: ['study', 'desk', 'furniture', 'interior', 'workstation', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_walnut', options: ['warm_walnut', 'honey_oak', 'midnight_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.36, min: 1.15, max: 1.65, step: 0.05 },
        deskTier: { type: 'select', group: 'structure', default: 'full_hutch', options: ['full_hutch', 'lamp_only', 'minimal'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Study Hutch', values: { colorway: 'warm_walnut', accentColor: '', widthSpan: 1.36, deskTier: 'full_hutch', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oak Desk', values: { colorway: 'honey_oak', accentColor: '', widthSpan: 1.15, deskTier: 'minimal', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Studio', values: { colorway: 'midnight_slate', accentColor: '', widthSpan: 1.65, deskTier: 'full_hutch', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Study', values: { colorway: 'warm_walnut', accentColor: '#FF9E2C', widthSpan: 1.40, deskTier: 'lamp_only', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Oak Lamp Desk', values: { colorway: 'honey_oak', accentColor: '#00E5FF', widthSpan: 1.50, deskTier: 'lamp_only', openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ergonomic_study_chair', 'wooden_bookshelf', 'articulated_desk_lamp', 'cork_pinboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_walnut', 'honey_oak', 'midnight_slate'], 'warm_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.15, 1.65, 1.36);
    const deskTier = pick(options.deskTier, ['full_hutch', 'lamp_only', 'minimal'], 'full_hutch');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, deskTier, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
    const hasHutch = deskTier === 'full_hutch';
    const hasLamp = deskTier === 'full_hutch' || deskTier === 'lamp_only';

    const PALETTES = {
        warm_walnut: { wood: '#7D4E2A', woodDark: '#5A361C', brass: '#D4A24C', iron: '#323842', leather: '#334E47', ceramic: '#E8DFD1', cork: '#C89B63', bookA: '#C93B4B', bookB: '#2F6FD6', bookC: '#3B8C5A', glow: '#FF9E2C' },
        honey_oak: { wood: '#C99B66', woodDark: '#9C6B3F', brass: '#D4A24C', iron: '#444C58', leather: '#2F5C8F', ceramic: '#FFF6E5', cork: '#D2A673', bookA: '#3B8C5A', bookB: '#C93B4B', bookC: '#5A3A22', glow: '#FFE58F' },
        midnight_slate: { wood: '#434B58', woodDark: '#2E333B', brass: '#B8C4D0', iron: '#22262E', leather: '#6E2B38', ceramic: '#DCE5EE', cork: '#B88E5E', bookA: '#2F6FD6', bookB: '#D4A24C', bookC: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = widthSpan * S;
    const deskD = 0.72 * S;
    const deskH = 0.75 * S;
    const topThick = 0.052 * S;
    const apronH = 0.132 * S;
    const innerW = deskW - 0.19 * S;
    const drawerGap = 0.032 * S;
    const drawerLW = innerW * 0.56 - drawerGap * 0.5;
    const drawerRW = innerW * 0.44 - drawerGap * 0.5;
    const hutchW = deskW * 0.64;
    const hutchH = 0.34 * S;
    const hutchD = 0.22 * S;

    const L = strictLayout({
        S, deskW, deskD, deskH, topThick, apronH,
        legTopY: deskH - topThick + 0.014 * S,
        apronY: deskH - topThick - apronH * 0.5 + 0.008 * S,
        legInsetX: deskW * 0.5 - 0.085 * S,
        legInsetZ: deskD * 0.5 - 0.085 * S,
        drawerLW, drawerRW,
        drawerH: apronH - 0.022 * S,
        drawerD: deskD - 0.18 * S,
        drawerStroke: 0.30 * S,
        drawerLX: -innerW * 0.5 + drawerLW * 0.5,
        drawerRX: innerW * 0.5 - drawerRW * 0.5,
        hutchW, hutchH, hutchD,
        hutchX: deskW * 0.5 - hutchW * 0.5 - 0.045 * S,
        hutchZ: -deskD * 0.5 + hutchD * 0.5 + 0.018 * S,
        lampX: -deskW * 0.5 + 0.16 * S,
        lampZ: -deskD * 0.5 + 0.18 * S
    });

    const matWood = makeMat('mat_desk_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_desk_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matBrass = makeMat('mat_desk_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_desk_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matLeather = makeMat('mat_desk_leather', 'cloth_accent', { color: pal.leather, roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matCork = makeMat('mat_desk_cork', 'stone_mineral', { color: pal.cork, roughness: 0.88, metalness: 0.0, microKind: 'cork' });
    const matPaper = makeMat('mat_desk_paper', 'primary_surface', { color: '#F6F0E4', roughness: 0.86, metalness: 0.0 });
    const matCeramic = makeMat('mat_desk_ceramic', 'glass_clear', { color: pal.ceramic, roughness: 0.14, metalness: 0.08 });
    const matBookA = makeMat('mat_book_a', 'cloth_accent', { color: pal.bookA, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookB = makeMat('mat_book_b', 'cloth_accent', { color: pal.bookB, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookC = makeMat('mat_book_c', 'cloth_accent', { color: pal.bookC, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matNotebookPage = makeCanvasDecal('mat_notebook_page', (ctx, w, h) => {
        ctx.fillStyle = '#FBF7EE';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#D9CBB5';
        ctx.fillRect(w * 0.49, 0, w * 0.02, h);
        ctx.strokeStyle = '#C9D8E8';
        ctx.lineWidth = 2;
        for (let i = 1; i <= 10; i++) {
            const y = h * (0.14 + i * 0.075);
            ctx.beginPath(); ctx.moveTo(w * 0.06, y); ctx.lineTo(w * 0.45, y); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(w * 0.55, y); ctx.lineTo(w * 0.94, y); ctx.stroke();
        }
        ctx.fillStyle = '#334155';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('STUDY NOTES', w * 0.07, h * 0.11, w * 0.38);
        ctx.fillText('CHAPTER 04', w * 0.56, h * 0.11, w * 0.38);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 3;
        ctx.strokeRect(w * 0.58, h * 0.26, w * 0.30, h * 0.24);
        ctx.fillStyle = '#475569';
        ctx.font = '18px sans-serif';
        ctx.fillText('Key Formula', w * 0.61, h * 0.41, w * 0.24);
    }, { width: 512, height: 384, roughness: 0.85, metalness: 0.0 });

    const matPinboardDecal = makeCanvasDecal('mat_pinboard_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF3B0';
        ctx.fillRect(w * 0.06, h * 0.14, w * 0.26, h * 0.56);
        ctx.fillStyle = '#BDE0FE';
        ctx.fillRect(w * 0.37, h * 0.12, w * 0.28, h * 0.66);
        ctx.fillStyle = '#FFCAD4';
        ctx.fillRect(w * 0.70, h * 0.18, w * 0.24, h * 0.52);
        ctx.fillStyle = '#C93B4B';
        for (const px of [0.19, 0.51, 0.82]) {
            ctx.beginPath(); ctx.arc(w * px, h * 0.20, 8, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('GOALS', w * 0.09, h * 0.35, w * 0.20);
        ctx.fillText('WEEKLY', w * 0.40, h * 0.34, w * 0.22);
        ctx.fillText('EXAM', w * 0.73, h * 0.38, w * 0.18);
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 3;
        for (let r = 0; r < 3; r++) {
            const ly = h * (0.46 + r * 0.09);
            ctx.beginPath(); ctx.moveTo(w * 0.40, ly); ctx.lineTo(w * 0.61, ly); ctx.stroke();
        }
    }, { width: 512, height: 256, roughness: 0.84, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_wood_dark) matByName.mat_desk_wood_dark.color.set(p.woodDark);
        if (matByName.mat_desk_brass) matByName.mat_desk_brass.color.set(p.brass);
        if (matByName.mat_desk_iron) matByName.mat_desk_iron.color.set(p.iron);
        if (matByName.mat_desk_leather) matByName.mat_desk_leather.color.set(p.leather);
        if (matByName.mat_desk_ceramic) matByName.mat_desk_ceramic.color.set(p.ceramic);
        if (matByName.mat_desk_cork) matByName.mat_desk_cork.color.set(p.cork);
        if (matByName.mat_book_a) matByName.mat_book_a.color.set(p.bookA);
        if (matByName.mat_book_b) matByName.mat_book_b.color.set(p.bookB);
        if (matByName.mat_book_c) matByName.mat_book_c.color.set(p.bookC);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.24);
            setNightEmissive(matByName.mat_desk_glow, g, 1.50);
        }
    });

    // Primary Tabletop & Under-Frame Aprons
    const tabletop = markNamedPart(makeMesh('desk_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, 2, smooth)), matWood));
    tabletop.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    const apronBack = markNamedPart(makeMesh('desk_apron_back', makeRecessedPanel(L.deskW - 0.14 * S, L.apronH, 0.036 * S, 0.024 * S, 0.014 * S, 0.005 * S, { face: '-z' }), matWoodDark));
    apronBack.position.set(0, L.apronY, -L.deskD * 0.5 + 0.068 * S);
    const cableTray = markNamedPart(makeMesh('desk_rear_cable_tray', makeRecessedPanel(L.deskW * 0.52, 0.072 * S, 0.088 * S, 0.012 * S, 0.056 * S, 0.004 * S, { upAxis: '+y' }), matIron));
    cableTray.position.set(0, L.apronY - 0.065 * S, -L.deskD * 0.5 + 0.11 * S);
    animGroup.add(apronBack, cableTray);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`desk_apron_side_${tag}`, makeRoundedBox(0.034 * S, L.apronH, L.deskD - 0.14 * S, 0.007 * S, 1, smooth), matWoodDark);
        sideApron.position.set(sgn * (L.deskW * 0.5 - 0.082 * S), L.apronY, 0);
        animGroup.add(sideApron);
        makeStrutBetween(`desk_tray_bracket_${tag}`, [sgn * L.deskW * 0.22, L.deskH - L.topThick + 0.01 * S, -L.deskD * 0.5 + 0.12 * S], [sgn * L.deskW * 0.22, L.apronY - 0.05 * S, -L.deskD * 0.5 + 0.12 * S], 0.009 * S, matIron, { parent: animGroup, embed: 0.012 * S });
    }

    const centerDivider = makeMesh('desk_drawer_divider', makeRoundedBox(0.028 * S, L.apronH - 0.006 * S, L.deskD - 0.16 * S, 0.005 * S, 1, smooth), matWoodDark);
    centerDivider.position.set(L.drawerLX + L.drawerLW * 0.5 + 0.016 * S, L.apronY, 0);
    const frontRail = makeMesh('desk_front_lower_rail', makeRoundedBox(L.deskW - 0.14 * S, 0.024 * S, 0.032 * S, 0.005 * S, 1, smooth), matWoodDark);
    frontRail.position.set(0, L.apronY - L.apronH * 0.5 - 0.006 * S, L.deskD * 0.5 - 0.085 * S);
    animGroup.add(centerDivider, frontRail);

    // Turned Tapered Legs + Brass Ferrules + Stretchers
    const legGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.021 * S, 0.055 * S], [0.033 * S, L.legTopY], [0, L.legTopY]], 12);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.019 * S, 0], [0.023 * S, 0.062 * S], [0, 0.062 * S]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`desk_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`desk_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(`desk_stretcher_${sx > 0 ? 'l' : 'r'}`, [sx * L.legInsetX, 0.17 * S, -L.legInsetZ], [sx * L.legInsetX, 0.17 * S, L.legInsetZ], 0.015 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }
    makeStrutBetween('desk_stretcher_rear', [-L.legInsetX, 0.17 * S, -L.legInsetZ], [L.legInsetX, 0.17 * S, -L.legInsetZ], 0.015 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    legGeo.dispose();
    ferruleGeo.dispose();

    // Dual Prismatic Sliding Drawers (Zeroed Pivots + Offset Groups)
    const buildDrawer = (tag, cx, w, slideRatio) => {
        const pivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [cx, L.apronY, L.deskD * 0.5 - 0.068 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * slideRatio
        }));
        const off = makeOffsetGroup(pivot, `drawer_${tag}_offset`, { pos: [0, 0, openAmount * slideRatio * L.drawerStroke] });
        const box = markNamedPart(makeMesh(`desk_drawer_box_${tag}`, makeRecessedPanel(w, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWoodDark));
        box.position.set(0, 0, -L.drawerD * 0.5);
        const front = makeMesh(`desk_drawer_front_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(w + 0.012 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.007 * S, 2, smooth)), matWood);
        front.position.set(0, 0, 0.008 * S);
        const pull = makeMesh(`desk_drawer_pull_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.022 * S, 0.007 * S, 2, smooth)), matBrass);
        pull.position.set(0, 0.004 * S, 0.025 * S);
        off.add(box, front, pull);
        for (const rx of [-1, 1]) {
            const stud = makeMesh(`desk_drawer_stud_${tag}_${rx > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.008 * S, 8), matBrass);
            stud.rotation.x = Math.PI * 0.5;
            stud.position.set(rx * 0.044 * S, 0.004 * S, 0.020 * S);
            off.add(stud);
        }
        return off;
    };
    const drawerLeftOff = buildDrawer('left', L.drawerLX, L.drawerLW, 0.65);
    const drawerRightOff = buildDrawer('right', L.drawerRX, L.drawerRW, 1.0);

    const ruler = makeMesh('desk_drawer_ruler', makeRoundedBox(0.24 * S, 0.008 * S, 0.032 * S, 0.002 * S, 1, smooth), matBrass);
    ruler.position.set(-0.04 * S, -L.drawerH * 0.34, -L.drawerD * 0.36);
    ruler.rotation.y = 0.09;
    drawerLeftOff.add(ruler);

    // Tabletop Blotter, Open Notebook, Grommet & Pencil Cup
    const blotterX = -L.deskW * 0.14;
    const blotter = markNamedPart(makeMesh('desk_blotter_pad', makeRoundedBox(L.deskW * 0.44, 0.009 * S, L.deskD * 0.50, 0.004 * S, 1, smooth), matLeather));
    blotter.position.set(blotterX, L.deskH + 0.004 * S, 0.06 * S);
    animGroup.add(blotter);

    const notebook = makeMesh('desk_open_notebook', makeRoundedBox(0.28 * S, 0.014 * S, 0.20 * S, 0.003 * S, 1, smooth), matPaper);
    notebook.position.set(blotterX + 0.02 * S, L.deskH + 0.014 * S, 0.07 * S);
    notebook.rotation.y = -0.06;
    animGroup.add(notebook);
    mountSurfaceDecal('desk_notebook_decal', notebook, matNotebookPage, [0.26 * S, 0.18 * S], { face: '+y', surfaceOffset: 0.0035, parent: animGroup });

    const grommetGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.010 * S], [0.024 * S, 0.010 * S], [0.024 * S, 0.003 * S], [0, 0.003 * S]], 14);
    const grommet = makeMesh('desk_cable_grommet', grommetGeo, matBrass);
    grommet.position.set(L.deskW * 0.36, L.deskH - 0.002 * S, -L.deskD * 0.34);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const cupX = blotterX + L.deskW * 0.29;
    const cupZ = 0.08 * S;
    const cupGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.042 * S, 0.098 * S], [0.036 * S, 0.098 * S], [0.032 * S, 0.012 * S], [0, 0.012 * S]], 14);
    const pencilCup = markNamedPart(makeMesh('desk_pencil_cup', cupGeo, matCeramic));
    pencilCup.position.set(cupX, L.deskH - 0.002 * S, cupZ);
    animGroup.add(pencilCup);
    cupGeo.dispose();

    const pencilMats = [matBookA, matBookB, matBrass];
    for (let i = 0; i < 3; i++) {
        const ang = (i * 2.1) + 0.4;
        const pGeo = makeLatheProfile([[0, 0], [0.005 * S, 0], [0.005 * S, 0.135 * S], [0.001 * S, 0.158 * S], [0, 0.158 * S]], 6);
        const pencil = makeMesh(`desk_pencil_${i + 1}`, pGeo, pencilMats[i]);
        pencil.position.set(cupX + Math.cos(ang) * 0.012 * S, L.deskH + 0.008 * S, cupZ + Math.sin(ang) * 0.012 * S);
        pencil.rotation.set((rand() - 0.5) * 0.24, ang, (rand() - 0.5) * 0.24);
        animGroup.add(pencil);
        pGeo.dispose();
    }

    // Optional Upper Study Hutch with Recessed Back, Cork Pinboard & Books
    if (hasHutch) {
        const hBaseY = L.deskH - 0.006 * S;
        const sideThick = 0.028 * S;
        for (const sgn of [-1, 1]) {
            const side = markNamedPart(makeMesh(`hutch_side_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(sideThick, L.hutchH, L.hutchD, 0.007 * S, 2, smooth), matWood));
            side.position.set(L.hutchX + sgn * (L.hutchW * 0.5 - sideThick * 0.5), hBaseY + L.hutchH * 0.5, L.hutchZ);
            animGroup.add(side);
        }
        const hutchTop = markNamedPart(makeMesh('hutch_top_shelf', bakeConvexEdgeHighlight(makeRoundedBox(L.hutchW + 0.024 * S, 0.032 * S, L.hutchD + 0.018 * S, 0.009 * S, 2, smooth)), matWood));
        hutchTop.position.set(L.hutchX, hBaseY + L.hutchH + 0.010 * S, L.hutchZ + 0.004 * S);
        const hutchBack = markNamedPart(makeMesh('hutch_back_panel', makeRecessedPanel(L.hutchW - sideThick * 1.4, L.hutchH - 0.016 * S, 0.026 * S, 0.024 * S, 0.010 * S, 0.004 * S, { face: '-z' }), matWoodDark));
        hutchBack.position.set(L.hutchX, hBaseY + L.hutchH * 0.5, L.hutchZ - L.hutchD * 0.5 + 0.018 * S);
        const hutchDivX = L.hutchX + L.hutchW * 0.14;
        const hutchDiv = makeMesh('hutch_divider', makeRoundedBox(0.022 * S, L.hutchH - 0.012 * S, L.hutchD - 0.032 * S, 0.005 * S, 1, smooth), matWoodDark);
        hutchDiv.position.set(hutchDivX, hBaseY + L.hutchH * 0.5, L.hutchZ + 0.006 * S);
        const rightShelfW = (L.hutchX + L.hutchW * 0.5 - sideThick) - (hutchDivX + 0.011 * S);
        const rightShelfX = hutchDivX + 0.011 * S + rightShelfW * 0.5;
        const cubbyShelf = makeMesh('hutch_cubby_shelf', makeRoundedBox(rightShelfW + 0.008 * S, 0.022 * S, L.hutchD - 0.036 * S, 0.005 * S, 1, smooth), matWood);
        cubbyShelf.position.set(rightShelfX, hBaseY + L.hutchH * 0.48, L.hutchZ + 0.008 * S);
        animGroup.add(hutchTop, hutchBack, hutchDiv, cubbyShelf);

        const pinW = (hutchDivX - 0.011 * S) - (L.hutchX - L.hutchW * 0.5 + sideThick) - 0.036 * S;
        const pinX = (L.hutchX - L.hutchW * 0.5 + sideThick) + pinW * 0.5 + 0.018 * S;
        const pinH = L.hutchH * 0.68;
        const pinFrame = markNamedPart(makeMesh('hutch_pinboard_frame', makeRoundedBox(pinW, pinH, 0.018 * S, 0.005 * S, 1, smooth), matCork));
        pinFrame.position.set(pinX, hBaseY + L.hutchH * 0.54, L.hutchZ - L.hutchD * 0.5 + 0.038 * S);
        animGroup.add(pinFrame);
        mountSurfaceDecal('hutch_pinboard_notes', pinFrame, matPinboardDecal, [pinW * 0.90, pinH * 0.86], { face: '+z', surfaceOffset: 0.0045, parent: animGroup });

        const bookMats = [matBookA, matBookB, matBookC];
        const bookTopY = hBaseY + L.hutchH + 0.024 * S;
        for (let b = 0; b < 3; b++) {
            const bh = (0.165 - b * 0.014) * S;
            const bw = 0.032 * S;
            const book = makeMesh(`hutch_book_${b + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(bw, bh, 0.135 * S, 0.005 * S, 1, smooth)), bookMats[b]);
            book.position.set(L.hutchX - L.hutchW * 0.34 + b * (bw + 0.006 * S), bookTopY + bh * 0.5, L.hutchZ + 0.006 * S);
            book.rotation.z = b === 2 ? -0.14 : (rand() - 0.5) * 0.03;
            animGroup.add(book);
        }
        const jarGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.044 * S, 0.045 * S], [0.034 * S, 0.088 * S], [0.038 * S, 0.098 * S], [0, 0.098 * S]], 12);
        const jar = makeMesh('hutch_storage_jar', jarGeo, matCeramic);
        jar.position.set(rightShelfX, hBaseY + L.hutchH * 0.48 + 0.009 * S, L.hutchZ + 0.01 * S);
        animGroup.add(jar);
        jarGeo.dispose();
    }

    // Optional Hinged Brass Study Lamp (Left Rear Corner, Clear of Hutch)
    if (hasLamp) {
        const lampBase = markNamedPart(makeMesh('desk_lamp_base', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.024 * S, 0.145 * S, 0.010 * S, 2, smooth)), matIron));
        lampBase.position.set(L.lampX, L.deskH + 0.010 * S, L.lampZ);
        const lampSwitch = makeMesh('desk_lamp_switch', new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.012 * S, 8), matBrass);
        lampSwitch.position.set(L.lampX + 0.036 * S, L.deskH + 0.025 * S, L.lampZ + 0.038 * S);
        animGroup.add(lampBase, lampSwitch);

        const elbowPos = [L.lampX - 0.045 * S, L.deskH + 0.24 * S, L.lampZ - 0.035 * S];
        const headAnchor = [L.lampX + 0.095 * S, L.deskH + 0.37 * S, L.lampZ + 0.085 * S];
        makeStrutBetween('desk_lamp_arm_low', [L.lampX, L.deskH + 0.018 * S, L.lampZ], elbowPos, 0.010 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
        const elbowJoint = makeMesh('desk_lamp_elbow', new THREE.SphereGeometry(0.016 * S, 10, 8), matIron);
        elbowJoint.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
        animGroup.add(elbowJoint);
        makeStrutBetween('desk_lamp_arm_up', elbowPos, headAnchor, 0.009 * S, matBrass, { parent: animGroup, embed: 0.010 * S });

        const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', animGroup, headAnchor, {
            role: 'lamp_tilt', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-35, 35] }
        }));
        const lampHeadOff = makeOffsetGroup(lampHeadPivot, 'lamp_head_offset', { rot: [0.34, 0.18, -0.24] });
        const shadeGeo = makeLatheProfile([
            [0, 0.022 * S], [0.028 * S, 0.022 * S], [0.086 * S, -0.072 * S],
            [0.078 * S, -0.072 * S], [0.022 * S, 0.012 * S], [0, 0.012 * S]
        ], 14);
        const shade = markNamedPart(makeMesh('desk_lamp_shade', shadeGeo, matIron));
        const lampCollar = makeMesh('desk_lamp_collar', new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.028 * S, 10), matBrass);
        lampCollar.position.set(0, 0.024 * S, 0);
        const bulb = makeMesh('desk_lamp_bulb', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false);
        bulb.position.set(0, -0.032 * S, 0);
        lampHeadOff.add(shade, lampCollar, bulb);
        shadeGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('slot_1', animGroup, [blotterX, L.deskH + 0.009 * S, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'tome'] });
    addSocket('interior_socket', drawerRightOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, hasHutch ? [L.hutchX, L.deskH + L.hutchH + 0.020 * S, L.hutchZ] : [L.deskW * 0.25, L.deskH, -0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([tabletop, apronBack, frontRail], { name: 'col_desk_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_desk_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}