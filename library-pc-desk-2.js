// Asset: library_pc_desk | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated library PC study workstation with privacy carrel, 512px OPAC monitor, and sliding keyboard/drawer trays.

export const meta = {
    id: 'library_pc_desk',
    name: 'Library PC Desk',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'computer_terminal', 'surface_placement'],
    sceneTags: ['library', 'pc', 'desk', 'computer', 'workstation', 'carrel', 'school', 'campus', 'furniture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_campus', options: ['oak_campus', 'walnut_heritage', 'birch_modern'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.35, min: 1.10, max: 1.60, step: 0.10 },
        hasPrivacyCarrel: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Campus Carrel', values: { colorway: 'oak_campus', accentColor: '', widthSpan: 1.35, hasPrivacyCarrel: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Open Terminal', values: { colorway: 'birch_modern', accentColor: '', widthSpan: 1.10, hasPrivacyCarrel: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Heritage Workstation', values: { colorway: 'walnut_heritage', accentColor: '', widthSpan: 1.60, hasPrivacyCarrel: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Research', values: { colorway: 'walnut_heritage', accentColor: '#FF9E2C', widthSpan: 1.40, hasPrivacyCarrel: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Modern Open Lab Desk', values: { colorway: 'birch_modern', accentColor: '#00E5FF', widthSpan: 1.45, hasPrivacyCarrel: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['library_ergonomic_chair', 'library_oak_bookshelf', 'campus_study_lamp', 'library_book_return_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_campus', 'walnut_heritage', 'birch_modern'], 'oak_campus');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.10, 1.60, 1.35);
    const hasPrivacyCarrel = options.hasPrivacyCarrel !== undefined ? Boolean(options.hasPrivacyCarrel) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasPrivacyCarrel, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_campus: { wood: '#B07B49', woodDark: '#7C512B', felt: '#3D5B54', metal: '#B8C4D0', hardware: '#D4A24C', pc: '#363D47', rubber: '#262B33', glow: '#FF9E2C', uiAccent: '#38BDF8', bookA: '#C93B4B', bookB: '#2F6FD6', bookC: '#3B8C5A' },
        walnut_heritage: { wood: '#6E4726', woodDark: '#4D3018', felt: '#2E473B', metal: '#D4A24C', hardware: '#C8963E', pc: '#2B3038', rubber: '#1F2329', glow: '#FFB347', uiAccent: '#F59E0B', bookA: '#8E2A36', bookB: '#28527A', bookC: '#4A6B4E' },
        birch_modern: { wood: '#D9BC92', woodDark: '#B39368', felt: '#4F6272', metal: '#C6D0DA', hardware: '#8A98A8', pc: '#E6ECF2', rubber: '#323842', glow: '#00E5FF', uiAccent: '#00C2FF', bookA: '#D95D39', bookB: '#3B82F6', bookC: '#10B981' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_campus;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskH: 0.75 * S,
        deskD: 0.74 * S,
        topThick: 0.048 * S,
        apronH: 0.115 * S,
        legH: 0.706 * S,
        legInsetX: 0.082 * S,
        legInsetZ: 0.085 * S,
        pedestalW: 0.34 * S,
        drawerW: 0.30 * S,
        drawerH: 0.11 * S,
        drawerD: 0.50 * S,
        drawerStroke: 0.28 * S,
        trayW: Math.min(0.66 * S, widthSpan * 0.46 * S),
        trayH: 0.022 * S,
        trayD: 0.32 * S,
        trayStroke: 0.24 * S,
        carrelH: 0.48 * S,
        wingThick: 0.030 * S,
        shelfH: 0.028 * S,
        shelfY: 0.75 * S + 0.36 * S,
        monW: 0.56 * S,
        monH: 0.34 * S,
        monD: 0.036 * S,
        towerW: 0.21 * S,
        towerH: 0.41 * S,
        towerD: 0.44 * S,
        rLegBot: 0.018 * S,
        rLegTop: 0.030 * S,
        rGrommet: 0.034 * S,
        rCup: 0.036 * S
    });

    const matWood = makeMat('mat_desk_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_desk_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matFelt = makeMat('mat_desk_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_desk_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88 });
    const matHardware = makeMat('mat_desk_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90 });
    const matPc = makeMat('mat_pc_chassis', 'primary_surface', { color: pal.pc, roughness: 0.44, metalness: 0.14 });
    const matRubber = makeMat('mat_desk_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber' });
    const matBookA = makeMat('mat_book_a', 'cloth_accent', { color: pal.bookA, roughness: 0.78, metalness: 0.02, microKind: 'cloth' });
    const matBookB = makeMat('mat_book_b', 'cloth_accent', { color: pal.bookB, roughness: 0.78, metalness: 0.02, microKind: 'cloth' });
    const matBookC = makeMat('mat_book_c', 'cloth_accent', { color: pal.bookC, roughness: 0.78, metalness: 0.02, microKind: 'cloth' });
    const matPaper = makeMat('mat_book_pages', 'secondary_trim', { color: '#F2EAD9', roughness: 0.86, metalness: 0.0 });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_opac_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(0, 0, w, 66);
        ctx.fillStyle = pal.uiAccent;
        ctx.fillRect(24, 18, 12, 30);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('CAMPUS LIBRARY OPAC', 48, 42, 320);
        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 16px monospace';
        ctx.fillText('TERM 04', 416, 40, 80);

        ctx.fillStyle = '#1E293B';
        ctx.fillRect(26, 86, w - 52, 46);
        ctx.strokeStyle = pal.uiAccent;
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 86, w - 52, 46);
        ctx.fillStyle = '#CBD5E1';
        ctx.font = '18px monospace';
        ctx.fillText('SEARCH: QA 76.73 / DIGITAL ARCHIVE...', 42, 115, w - 90);

        const rows = [
            { code: 'QA 76.9', title: 'Algorithmic Geometry Vol. II', status: 'SHELF B4' },
            { code: 'NA 2540', title: 'Modern Civic Libraries', status: 'AVAILABLE' },
            { code: 'TK 5105', title: 'Networked Knowledge Systems', status: 'HOLD 2F' },
            { code: 'Z 665.2', title: 'Digital Preservation Guide', status: 'AVAILABLE' }
        ];
        rows.forEach((row, idx) => {
            const ry = 152 + idx * 72;
            ctx.fillStyle = idx % 2 === 0 ? '#162033' : '#1B2840';
            ctx.fillRect(26, ry, w - 52, 58);
            ctx.fillStyle = pal.uiAccent;
            ctx.font = 'bold 18px monospace';
            ctx.fillText(row.code, 40, ry + 35, 96);
            ctx.fillStyle = '#F1F5F9';
            ctx.font = '18px sans-serif';
            ctx.fillText(row.title, 146, ry + 35, 236);
            ctx.fillStyle = '#10B981';
            ctx.fillRect(390, ry + 15, 86, 28);
            ctx.fillStyle = '#052E16';
            ctx.font = 'bold 14px monospace';
            ctx.fillText(row.status, 398, ry + 34, 72);
        });

        ctx.fillStyle = '#1E293B';
        ctx.fillRect(0, h - 42, w, 42);
        ctx.fillStyle = '#94A3B8';
        ctx.font = '14px monospace';
        ctx.fillText('ONLINE  |  FREE STUDY ACCESS  |  PRINT READY', 26, h - 16, w - 52);
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.16, metalness: 0.08,
        emissive: '#B8E4FF', emissiveIntensity: nightMode ? 0.92 : 0.32,
        dayEmissive: '#B8E4FF', dayEmissiveIntensity: 0.32,
        nightEmissive: '#D6F0FF', nightEmissiveIntensity: 0.92
    });

    const matPlaqueDecal = makeCanvasDecal('mat_station_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1F2937';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PC STATION 04', w * 0.5, 56, w - 36);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('QUIET STUDY ZONE', w * 0.5, 96, w - 36);
    }, { width: 256, height: 128, transparent: false, roughness: 0.30, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_campus;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_wood_dark) matByName.mat_desk_wood_dark.color.set(p.woodDark);
        if (matByName.mat_desk_felt) matByName.mat_desk_felt.color.set(p.felt);
        if (matByName.mat_desk_metal) matByName.mat_desk_metal.color.set(p.metal);
        if (matByName.mat_desk_hardware) matByName.mat_desk_hardware.color.set(p.hardware);
        if (matByName.mat_pc_chassis) matByName.mat_pc_chassis.color.set(p.pc);
        if (matByName.mat_desk_rubber) matByName.mat_desk_rubber.color.set(p.rubber);
        if (matByName.mat_book_a) matByName.mat_book_a.color.set(p.bookA);
        if (matByName.mat_book_b) matByName.mat_book_b.color.set(p.bookB);
        if (matByName.mat_book_c) matByName.mat_book_c.color.set(p.bookC);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.22);
            setNightEmissive(matByName.mat_desk_glow, g, 1.45);
        }
    });

    // Primary tabletop + cable grommet + acoustic desk mat
    const tabletop = markNamedPart(makeMesh('desk_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, 2, smooth)), matWood));
    tabletop.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    const grommetGeo = makeLatheProfile([[0, 0], [L.rGrommet, 0], [L.rGrommet, 0.010 * S], [L.rGrommet * 0.72, 0.010 * S], [L.rGrommet * 0.68, 0.004 * S], [0, 0.004 * S]], 12);
    const grommet = makeMesh('desk_cable_grommet', grommetGeo, matRubber);
    grommet.position.set(-L.deskW * 0.22, L.deskH - 0.002 * S, -L.deskD * 0.34);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const kneeCenterX = L.pedestalW * 0.44;
    const deskMat = makeMesh('desk_work_mat', makeRoundedBox(L.trayW * 1.06, 0.007 * S, 0.34 * S, 0.004 * S, 1, 2.55), matFelt);
    deskMat.position.set(kneeCenterX, L.deskH + 0.0035 * S, 0.11 * S);
    animGroup.add(deskMat);

    // Aprons, rear modesty panel, and rear cable management tray (BACK 3/4 detail)
    const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const rearModestyH = 0.34 * S;
    const rearModesty = markNamedPart(makeMesh('desk_rear_modesty', makeRecessedPanel(L.deskW - L.legInsetX * 2.1, rearModestyH, 0.036 * S, 0.028 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }), matWoodDark));
    rearModesty.position.set(0, L.deskH - L.topThick - rearModestyH * 0.5 + 0.008 * S, -L.deskD * 0.5 + L.legInsetZ);
    animGroup.add(rearModesty);

    const cableTray = markNamedPart(makeMesh('desk_rear_cable_tray', makeRecessedPanel(L.deskW * 0.54, 0.075 * S, 0.095 * S, 0.012 * S, 0.058 * S, 0.004 * S, { upAxis: '+y' }), matMetal));
    cableTray.position.set(0.04 * S, L.deskH - L.topThick - 0.13 * S, -L.deskD * 0.5 + L.legInsetZ - 0.052 * S);
    animGroup.add(cableTray);

    const powerStrip = makeMesh('desk_rear_power_strip', makeRoundedBox(0.24 * S, 0.032 * S, 0.046 * S, 0.006 * S, 1, 2.5), matRubber);
    powerStrip.position.set(0.04 * S, L.deskH - L.topThick - 0.14 * S, -L.deskD * 0.5 + L.legInsetZ - 0.052 * S);
    const powerLed = makeMesh('desk_power_strip_led', makeRoundedBox(0.016 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4), matGlow, false);
    powerLed.position.set(-0.055 * S, L.deskH - L.topThick - 0.123 * S, -L.deskD * 0.5 + L.legInsetZ - 0.052 * S);
    animGroup.add(powerStrip, powerLed);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`desk_apron_side_${tag}`, makeRoundedBox(0.032 * S, L.apronH, L.deskD - L.legInsetZ * 2.0, 0.007 * S, 1, 2.5), matWoodDark);
        sideApron.position.set(sgn * (L.deskW * 0.5 - L.legInsetX), apronY, 0);
        animGroup.add(sideApron);
    }

    // 4 Tapered turned legs + brass ferrules + side stretchers + rear crossbar
    const legGeo = makeLatheProfile([[0, 0], [L.rLegBot, 0], [L.rLegBot * 1.15, 0.055 * S], [L.rLegTop, L.legH], [0, L.legH]], 12);
    const ferruleGeo = makeLatheProfile([[0, 0], [L.rLegBot * 1.08, 0], [L.rLegBot * 1.24, 0.062 * S], [0, 0.062 * S]], 12);
    const legX = L.deskW * 0.5 - L.legInsetX;
    const legZ = L.deskD * 0.5 - L.legInsetZ;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`desk_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(sx * legX, 0, sz * legZ);
            const fer = makeMesh(`desk_ferrule_${tag}`, ferruleGeo, matHardware);
            fer.position.set(sx * legX, 0, sz * legZ);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(`desk_stretcher_${sx > 0 ? 'l' : 'r'}`, [sx * legX, 0.14 * S, -legZ], [sx * legX, 0.14 * S, legZ], 0.015 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
    }
    makeStrutBetween('desk_rear_stretcher', [-legX, 0.14 * S, -legZ], [legX, 0.14 * S, -legZ], 0.014 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
    legGeo.dispose();
    ferruleGeo.dispose();

    // Right-side (-X) suspended pedestal divider & CPU tower cradle (anchored to tabletop + right stretcher)
    const pedCenterX = -legX + L.pedestalW * 0.5;
    const innerPanelX = -legX + L.pedestalW;
    const innerPanelH = L.deskH - L.topThick - 0.13 * S;
    const pedInnerWall = markNamedPart(makeMesh('pedestal_inner_wall', makeRoundedBox(0.026 * S, innerPanelH, L.deskD - L.legInsetZ * 1.9, 0.007 * S, 1, 2.5), matWoodDark));
    pedInnerWall.position.set(innerPanelX, 0.14 * S + innerPanelH * 0.5, 0);
    const cpuShelf = makeMesh('pedestal_cpu_shelf', makeRoundedBox(L.pedestalW + 0.02 * S, 0.026 * S, L.deskD - L.legInsetZ * 1.85, 0.007 * S, 1, 2.5), matWood);
    cpuShelf.position.set(pedCenterX, 0.14 * S, 0);
    const drawerMidShelf = makeMesh('pedestal_drawer_divider', makeRoundedBox(L.pedestalW, 0.020 * S, L.deskD - L.legInsetZ * 2.05, 0.005 * S, 1, 2.5), matWoodDark);
    drawerMidShelf.position.set(pedCenterX, L.deskH - L.topThick - L.drawerH - 0.022 * S, 0);
    animGroup.add(pedInnerWall, cpuShelf, drawerMidShelf);

    // Desktop PC Tower seated in the right-side cradle
    const towerY = 0.153 * S + L.towerH * 0.5;
    const towerBody = markNamedPart(makeMesh('pc_tower_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.014 * S, 2, 2.5)), matPc));
    towerBody.position.set(pedCenterX, towerY, 0.01 * S);
    const towerIntake = makeMesh('pc_tower_front_grille', makeRecessedPanel(L.towerW * 0.78, L.towerH * 0.52, 0.016 * S, 0.014 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' }), matRubber);
    towerIntake.position.set(pedCenterX, towerY - L.towerH * 0.16, 0.01 * S + L.towerD * 0.5 + 0.002 * S);
    const towerRearVent = makeMesh('pc_tower_rear_vent', makeRecessedPanel(L.towerW * 0.72, L.towerH * 0.42, 0.014 * S, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }), matRubber);
    towerRearVent.position.set(pedCenterX, towerY + L.towerH * 0.12, 0.01 * S - L.towerD * 0.5 - 0.002 * S);
    const towerOddSlot = makeMesh('pc_tower_optical_bay', makeRoundedBox(L.towerW * 0.68, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.5), matMetal);
    towerOddSlot.position.set(pedCenterX, towerY + L.towerH * 0.34, 0.01 * S + L.towerD * 0.5 + 0.002 * S);
    const towerPowerBtn = makeMesh('pc_tower_power_led', makeRoundedBox(0.020 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4), matGlow, false);
    towerPowerBtn.position.set(pedCenterX + L.towerW * 0.24, towerY + L.towerH * 0.22, 0.01 * S + L.towerD * 0.5 + 0.004 * S);
    animGroup.add(towerBody, towerIntake, towerRearVent, towerOddSlot, towerPowerBtn);
    makeStrutBetween('pc_power_cord', [pedCenterX, towerY + L.towerH * 0.25, 0.01 * S - L.towerD * 0.48], [0.02 * S, L.deskH - L.topThick - 0.14 * S, -L.deskD * 0.5 + L.legInsetZ - 0.04 * S], 0.007 * S, matRubber, { parent: animGroup, embed: 0.012 * S });

    // Articulated Prismatic Supply Drawer (right pedestal top)
    const drawerY = L.deskH - L.topThick - L.drawerH * 0.5 - 0.008 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [pedCenterX, drawerY, L.deskD * 0.5 - 0.075 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('drawer_supply_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('drawer_supply_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, smooth)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('drawer_supply_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matHardware);
    drawerPull.position.set(0, 0, 0.024 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Articulated Prismatic Keyboard & Mouse Tray (under knee space)
    const trayY = L.deskH - L.topThick - 0.055 * S;
    const kbPivot = markNamedPart(mountPivotAtLocal('keyboard_tray_pivot', animGroup, [kneeCenterX, trayY, L.deskD * 0.5 - 0.08 * S], {
        role: 'keyboard_tray_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
    }));
    const kbOff = makeOffsetGroup(kbPivot, 'keyboard_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });
    const trayDeck = markNamedPart(makeMesh('keyboard_tray_deck', makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.008 * S, 2, 2.5), matWoodDark));
    trayDeck.position.set(0, 0, -L.trayD * 0.48);
    kbOff.add(trayDeck);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`tray_slide_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, 0.028 * S, L.trayD * 0.94, 0.004 * S, 1, 2.5), matMetal);
        rail.position.set(sgn * (L.trayW * 0.5 + 0.004 * S), 0.014 * S, -L.trayD * 0.48);
        kbOff.add(rail);
    }

    const kbBase = markNamedPart(makeMesh('pc_keyboard_base', bakeConvexEdgeHighlight(makeRoundedBox(0.39 * S, 0.018 * S, 0.145 * S, 0.006 * S, 2, 2.5)), matPc));
    kbBase.position.set(0.07 * S, L.trayH * 0.5 + 0.008 * S, -L.trayD * 0.46);
    kbBase.rotation.x = 0.06;
    const kbKeysMain = makeMesh('pc_keyboard_keys_main', makeRoundedBox(0.26 * S, 0.010 * S, 0.095 * S, 0.003 * S, 1, 2.4), matRubber);
    kbKeysMain.position.set(0.115 * S, L.trayH * 0.5 + 0.018 * S, -L.trayD * 0.47);
    kbKeysMain.rotation.x = 0.06;
    const kbKeysNum = makeMesh('pc_keyboard_keys_num', makeRoundedBox(0.082 * S, 0.010 * S, 0.095 * S, 0.003 * S, 1, 2.4), matRubber);
    kbKeysNum.position.set(-0.068 * S, L.trayH * 0.5 + 0.018 * S, -L.trayD * 0.47);
    kbKeysNum.rotation.x = 0.06;
    const mousePad = makeMesh('pc_mouse_pad', makeRoundedBox(0.17 * S, 0.005 * S, 0.19 * S, 0.003 * S, 1, 2.5), matFelt);
    mousePad.position.set(-L.trayW * 0.34, L.trayH * 0.5 + 0.0025 * S, -L.trayD * 0.46);
    const mouseBody = markNamedPart(makeMesh('pc_mouse_body', makeRoundedBox(0.062 * S, 0.028 * S, 0.105 * S, 0.014 * S, 2, 2.2), matPc));
    mouseBody.position.set(-L.trayW * 0.34, L.trayH * 0.5 + 0.017 * S, -L.trayD * 0.46);
    const mouseWheel = makeMesh('pc_mouse_wheel', makeRoundedBox(0.009 * S, 0.012 * S, 0.020 * S, 0.003 * S, 1, 2.4), matHardware);
    mouseWheel.position.set(-L.trayW * 0.34, L.trayH * 0.5 + 0.029 * S, -L.trayD * 0.42);
    kbOff.add(kbBase, kbKeysMain, kbKeysNum, mousePad, mouseBody, mouseWheel);

    // Widescreen OPAC Monitor + Articulated Tilt Hinge
    const monX = kneeCenterX;
    const monZ = -L.deskD * 0.21;
    const monBase = makeMesh('monitor_stand_base', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.018 * S, 0.17 * S, 0.008 * S, 2, 2.5)), matMetal);
    monBase.position.set(monX, L.deskH + 0.009 * S, monZ);
    animGroup.add(monBase);
    makeStrutBetween('monitor_stand_neck', [monX, L.deskH + 0.014 * S, monZ - 0.03 * S], [monX, L.deskH + 0.23 * S, monZ - 0.055 * S], [0.022 * S, 0.018 * S], matMetal, { parent: animGroup, embed: 0.012 * S });

    const monPivot = markNamedPart(mountPivotAtLocal('monitor_tilt_pivot', animGroup, [monX, L.deskH + 0.24 * S, monZ - 0.032 * S], {
        role: 'screen_tilt', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-15, 20] }
    }));
    const monOff = makeOffsetGroup(monPivot, 'monitor_tilt_offset', { rot: [-0.05, 0, 0] });
    const monHousing = markNamedPart(makeMesh('monitor_bezel_frame', makeRecessedPanel(L.monW, L.monH, L.monD, 0.018 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matPc));
    monHousing.position.set(0, 0.03 * S, 0.018 * S);
    const monRearHub = makeMesh('monitor_rear_vesa_hub', makeRoundedBox(0.16 * S, 0.14 * S, 0.022 * S, 0.008 * S, 2, 2.4), matRubber);
    monRearHub.position.set(0, 0.02 * S, -0.004 * S);
    const monScreenPlate = makeMesh('monitor_screen_plate', makeRoundedBox(L.monW - 0.038 * S, L.monH - 0.038 * S, 0.008 * S, 0.002 * S, 1, 2.6), matRubber);
    monScreenPlate.position.set(0, 0.03 * S, 0.024 * S);
    monOff.add(monHousing, monRearHub, monScreenPlate);
    mountSurfaceDecal('monitor_opac_decal', monScreenPlate, matScreenDecal, [L.monW - 0.044 * S, L.monH - 0.044 * S], { face: '+z', surfaceOffset: 0.003 * S });

    // Library Tabletop Props: Stacked reference books, pen caddy, RFID book scanner
    const bookX = L.deskW * 0.5 - 0.16 * S;
    const bookZ = -L.deskD * 0.02;
    const bookSpecs = [
        { w: 0.17 * S, h: 0.032 * S, d: 0.23 * S, mat: matBookA, yaw: (rand() - 0.5) * 0.08 },
        { w: 0.155 * S, h: 0.028 * S, d: 0.215 * S, mat: matBookB, yaw: (rand() - 0.5) * 0.14 },
        { w: 0.14 * S, h: 0.024 * S, d: 0.195 * S, mat: matBookC, yaw: (rand() - 0.5) * 0.18 }
    ];
    let curBookY = L.deskH;
    bookSpecs.forEach((b, idx) => {
        const bk = makeMesh(`desk_book_${idx + 1}`, makeRoundedBox(b.w, b.h, b.d, 0.005 * S, 1, 2.5), b.mat);
        bk.position.set(bookX, curBookY + b.h * 0.5, bookZ);
        bk.rotation.y = b.yaw;
        const pages = makeMesh(`desk_book_pages_${idx + 1}`, makeRoundedBox(b.w * 0.90, b.h * 0.72, b.d * 0.94, 0.002 * S, 1, 2.5), matPaper);
        pages.position.set(bookX - 0.006 * S, curBookY + b.h * 0.5, bookZ);
        pages.rotation.y = b.yaw;
        animGroup.add(bk, pages);
        curBookY += b.h;
    });

    const cupX = -L.deskW * 0.5 + 0.14 * S;
    const cupZ = -L.deskD * 0.18;
    const cupGeo = makeLatheProfile([[0, 0], [L.rCup * 0.88, 0], [L.rCup, 0.095 * S], [L.rCup * 0.82, 0.095 * S], [L.rCup * 0.74, 0.012 * S], [0, 0.012 * S]], 12);
    const penCup = makeMesh('desk_pen_caddy', cupGeo, matHardware);
    penCup.position.set(cupX, L.deskH, cupZ);
    animGroup.add(penCup);
    cupGeo.dispose();
    makeStrutBetween('desk_pencil_1', [cupX - 0.008 * S, L.deskH + 0.015 * S, cupZ], [cupX - 0.026 * S, L.deskH + 0.145 * S, cupZ + 0.012 * S], 0.0045 * S, matBookA, { parent: animGroup });
    makeStrutBetween('desk_pencil_2', [cupX + 0.008 * S, L.deskH + 0.015 * S, cupZ - 0.004 * S], [cupX + 0.024 * S, L.deskH + 0.138 * S, cupZ - 0.016 * S], 0.0045 * S, matBookB, { parent: animGroup });

    const rfidX = -L.deskW * 0.5 + 0.16 * S;
    const rfidZ = L.deskD * 0.24;
    const rfidPad = markNamedPart(makeMesh('library_rfid_pad', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.016 * S, 0.14 * S, 0.007 * S, 2, 2.5)), matPc));
    rfidPad.position.set(rfidX, L.deskH + 0.008 * S, rfidZ);
    const rfidLed = makeMesh('library_rfid_led', makeRoundedBox(0.022 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4), matGlow, false);
    rfidLed.position.set(rfidX, L.deskH + 0.016 * S, rfidZ + 0.048 * S);
    animGroup.add(rfidPad, rfidLed);

    // Optional Privacy Study Carrel Hood (structure knob)
    let carrelColliderHost = null;
    if (hasPrivacyCarrel) {
        const carrelGroup = makeOffsetGroup(animGroup, 'privacy_carrel_group', { pos: [0, 0, 0] });
        const wingHalfD = L.deskD * 0.5 - 0.014 * S;
        const wingPts = [
            [-wingHalfD, 0],
            [wingHalfD * 0.86, 0],
            [wingHalfD * 0.86, L.carrelH * 0.32],
            [-wingHalfD * 0.08, L.carrelH],
            [-wingHalfD, L.carrelH]
        ];
        const wingGeo = makeBeveledExtrude(wingPts, L.wingThick, 0.006 * S, { axis: 'x', cornerRadius: 0.016 * S, cornerSegments: 3 });
        const wingX = L.deskW * 0.5 - L.wingThick * 0.5 - 0.006 * S;
        for (const sgn of [-1, 1]) {
            const wing = markNamedPart(makeMesh(`carrel_side_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matWood));
            wing.position.set(sgn * wingX, L.deskH - 0.006 * S, 0);
            carrelGroup.add(wing);
        }
        wingGeo.dispose();

        const backW = L.deskW - L.wingThick * 2 - 0.016 * S;
        const backPanel = markNamedPart(makeMesh('carrel_rear_panel', makeRecessedPanel(backW, L.carrelH, 0.032 * S, 0.026 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matWood));
        backPanel.position.set(0, L.deskH + L.carrelH * 0.5 - 0.006 * S, -L.deskD * 0.5 + 0.030 * S);
        const acousticLiner = makeMesh('carrel_acoustic_liner', makeRoundedBox(backW - 0.024 * S, L.carrelH * 0.66, 0.012 * S, 0.005 * S, 1, 2.5), matFelt);
        acousticLiner.position.set(0, L.deskH + L.carrelH * 0.34, -L.deskD * 0.5 + 0.052 * S);
        const topShelf = markNamedPart(makeMesh('carrel_top_shelf', bakeConvexEdgeHighlight(makeRoundedBox(backW, L.shelfH, 0.24 * S, 0.008 * S, 2, smooth)), matWood));
        topShelf.position.set(0, L.shelfY, -L.deskD * 0.5 + 0.145 * S);
        const ledHousing = makeMesh('carrel_task_light_bar', makeRoundedBox(backW * 0.58, 0.018 * S, 0.028 * S, 0.005 * S, 1, 2.5), matMetal);
        ledHousing.position.set(0, L.shelfY - L.shelfH * 0.5 - 0.008 * S, -L.deskD * 0.5 + 0.18 * S);
        const ledStrip = makeMesh('carrel_task_light_glow', makeRoundedBox(backW * 0.54, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.4), matGlow, false);
        ledStrip.position.set(0, L.shelfY - L.shelfH * 0.5 - 0.017 * S, -L.deskD * 0.5 + 0.18 * S);
        carrelGroup.add(backPanel, acousticLiner, topShelf, ledHousing, ledStrip);

        // Station Number Plaque mounted cleanly in front of top shelf fascia
        const plaqueFrame = makeMesh('carrel_station_plaque_frame', makeRoundedBox(0.19 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.5), matHardware);
        mountOnBounds(plaqueFrame, topShelf, '+z', 0.002 * S, [0, 0.022 * S, 0], carrelGroup);
        mountSurfaceDecal('carrel_station_plaque_decal', plaqueFrame, matPlaqueDecal, [0.172 * S, 0.060 * S], { face: '+z', surfaceOffset: 0.003 * S });

        // Upright reference books on the overhead shelf
        const shelfTopY = L.shelfY + L.shelfH * 0.5;
        const shelfMats = [matBookA, matBookB, matBookC, matBookA, matBookB];
        for (let i = 0; i < 5; i++) {
            const bw = (0.026 + (i % 2) * 0.006) * S;
            const bh = (0.145 + (i % 3) * 0.016) * S;
            const sb = makeMesh(`shelf_book_${i + 1}`, makeRoundedBox(bw, bh, 0.155 * S, 0.004 * S, 1, 2.5), shelfMats[i]);
            sb.position.set(backW * 0.34 - i * 0.036 * S, shelfTopY + bh * 0.5, -L.deskD * 0.5 + 0.145 * S);
            sb.rotation.z = (i === 4) ? 0.14 : (rand() - 0.5) * 0.03;
            carrelGroup.add(sb);
        }
        carrelColliderHost = carrelGroup;
    } else {
        const rearLip = makeMesh('desk_rear_cable_lip', makeRoundedBox(L.deskW - 0.08 * S, 0.042 * S, 0.024 * S, 0.007 * S, 2, 2.5), matWoodDark);
        rearLip.position.set(0, L.deskH + 0.020 * S, -L.deskD * 0.5 + 0.022 * S);
        animGroup.add(rearLip);
    }

    // Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [kneeCenterX, L.deskH, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot', animGroup, [-L.deskW * 0.5 + 0.24 * S, L.deskH, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot', animGroup, [monX, L.deskH, monZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([tabletop, rearModesty, pedInnerWall], { name: 'col_desk_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (carrelColliderHost) {
        addAutoCollider(carrelColliderHost, { name: 'col_desk_carrel', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}