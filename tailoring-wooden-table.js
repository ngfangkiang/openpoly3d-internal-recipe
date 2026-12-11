// Asset: tailoring_wooden_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Ergonomic wooden tailoring workbench with twin prismatic notion drawers, lower fabric shelf, rear pattern-roll bar, and toggleable sewing atelier kit.
// Rig: hinge_mechanism (prismatic_slide drawers) | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'tailoring_wooden_table',
    name: 'Tailoring Wooden Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'crafting_station'],
    sceneTags: ['tailor', 'table', 'sewing', 'atelier', 'furniture', 'wood', 'craft', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_atelier', options: ['walnut_atelier', 'honey_oak', 'ebony_boutique'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.25, max: 1.75, step: 0.10 },
        hasSewingKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Atelier Table', values: { colorway: 'walnut_atelier', accentColor: '', widthSpan: 1.50, hasSewingKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oak Table', values: { colorway: 'honey_oak', accentColor: '', widthSpan: 1.25, hasSewingKit: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Boutique Workbench', values: { colorway: 'ebony_boutique', accentColor: '', widthSpan: 1.75, hasSewingKit: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Tailoring', values: { colorway: 'walnut_atelier', accentColor: '#FF9E2C', widthSpan: 1.60, hasSewingKit: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Cutting Table', values: { colorway: 'honey_oak', accentColor: '#3B8C5A', widthSpan: 1.40, hasSewingKit: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tailor_dress_form', 'vintage_sewing_machine', 'wooden_fabric_rack', 'artisan_drafting_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox,
        makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_atelier', 'honey_oak', 'ebony_boutique'], 'walnut_atelier');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 1.75, 1.50);
    const hasSewingKit = options.hasSewingKit !== undefined ? Boolean(options.hasSewingKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSewingKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_atelier: {
            wood: '#8A5A34', woodDark: '#5C391E', brass: '#D4A24C', iron: '#3A414A',
            clothA: '#B83A4B', clothB: '#E6D6BC', matGreen: '#2E6F52', paper: '#DFC79C', glow: '#FF9E2C'
        },
        honey_oak: {
            wood: '#C6965E', woodDark: '#8C6234', brass: '#C99A49', iron: '#444B54',
            clothA: '#2F6FD6', clothB: '#EFE4CE', matGreen: '#3B8C5A', paper: '#E8D5B0', glow: '#FFE29A'
        },
        ebony_boutique: {
            wood: '#4B3E36', woodDark: '#2E2622', brass: '#DEB159', iron: '#282C33',
            clothA: '#8E3552', clothB: '#D8CFC2', matGreen: '#28594B', paper: '#D4C3A3', glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_atelier;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = widthSpan * S;
    const tableD = 0.82 * S;
    const tableH = 0.78 * S;
    const topThick = 0.056 * S;
    const apronH = 0.145 * S;
    const legH = tableH - topThick + 0.014 * S;
    const legInsetX = 0.095 * S;
    const legInsetZ = 0.095 * S;
    const innerSpanX = tableW - legInsetX * 2 - 0.06 * S;
    const drawerW = (innerSpanX - 0.05 * S) * 0.5;
    const drawerH = apronH - 0.026 * S;
    const drawerD = tableD - 0.20 * S;

    const L = strictLayout({
        S, tableW, tableD, tableH, topThick, apronH, legH,
        legInsetX, legInsetZ,
        apronY: tableH - topThick - apronH * 0.5 + 0.008 * S,
        shelfY: 0.21 * S,
        drawerW, drawerH, drawerD,
        drawerStroke: 0.34 * S,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matWood = makeMat('mat_tailor_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_tailor_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_tailor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_tailor_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84
    });
    const matClothA = makeMat('mat_tailor_cloth_a', 'cloth_accent', {
        color: pal.clothA, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matClothB = makeMat('mat_tailor_cloth_b', 'cloth_accent', {
        color: pal.clothB, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matCuttingPad = makeMat('mat_tailor_cutmat', 'secondary_trim', {
        color: pal.matGreen, roughness: 0.80, metalness: 0.02, microKind: 'rubber'
    });
    const matPaper = makeMat('mat_tailor_paper', 'primary_surface', {
        color: pal.paper, roughness: 0.84, metalness: 0.01, microKind: 'cork'
    });
    const matGlow = makeMat('mat_tailor_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRuleDecal = makeCanvasDecal('decal_tailor_rule', (ctx, w, h) => {
        ctx.fillStyle = '#C9963E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B260F';
        ctx.fillStyle = '#3B260F';
        ctx.lineWidth = 2;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        const ticks = 40;
        for (let i = 1; i < ticks; i++) {
            const x = (i / ticks) * (w - 24) + 12;
            const tall = i % 5 === 0 ? h * 0.48 : h * 0.26;
            ctx.beginPath();
            ctx.moveTo(x, h - 6);
            ctx.lineTo(x, h - 6 - tall);
            ctx.stroke();
            if (i % 5 === 0) {
                ctx.font = 'bold 20px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(String(i * 2), x, h * 0.36, 36);
            }
        }
    }, { width: 512, height: 128, roughness: 0.28, metalness: 0.45, transparent: false });

    const matGridDecal = makeCanvasDecal('decal_cutting_grid', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(235, 248, 240, 0.72)';
        ctx.lineWidth = 2;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        const step = 32;
        ctx.lineWidth = 1;
        for (let x = 18 + step; x < w - 18; x += step) {
            ctx.beginPath(); ctx.moveTo(x, 18); ctx.lineTo(x, h - 18); ctx.stroke();
        }
        for (let y = 18 + step; y < h - 18; y += step) {
            ctx.beginPath(); ctx.moveTo(18, y); ctx.lineTo(w - 18, y); ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(255, 246, 210, 0.85)';
        ctx.lineWidth = 3;
        ctx.setLineDash([10, 8]);
        ctx.beginPath();
        ctx.moveTo(86, 90);
        ctx.quadraticCurveTo(210, 56, 390, 120);
        ctx.lineTo(420, 380);
        ctx.quadraticCurveTo(230, 420, 110, 360);
        ctx.closePath();
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(235, 248, 240, 0.9)';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('ATELIER CUTTING MAT · CM', 32, h - 28, w - 64);
    }, { width: 512, height: 512, roughness: 0.78, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_atelier;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tailor_wood) matByName.mat_tailor_wood.color.set(p.wood);
        if (matByName.mat_tailor_wood_dark) matByName.mat_tailor_wood_dark.color.set(p.woodDark);
        if (matByName.mat_tailor_brass) matByName.mat_tailor_brass.color.set(p.brass);
        if (matByName.mat_tailor_iron) matByName.mat_tailor_iron.color.set(p.iron);
        if (matByName.mat_tailor_cloth_a) matByName.mat_tailor_cloth_a.color.set(p.clothA);
        if (matByName.mat_tailor_cloth_b) matByName.mat_tailor_cloth_b.color.set(p.clothB);
        if (matByName.mat_tailor_cutmat) matByName.mat_tailor_cutmat.color.set(p.matGreen);
        if (matByName.mat_tailor_paper) matByName.mat_tailor_paper.color.set(p.paper);
        if (matByName.mat_tailor_lamp_glow) {
            matByName.mat_tailor_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_tailor_lamp_glow, g, 0.20);
            setNightEmissive(matByName.mat_tailor_lamp_glow, g, 1.55);
        }
    });

    // 1. Primary Tabletop, Brass Corner Caps & Inlaid Front Measuring Rule
    const tabletop = markNamedPart(makeMesh(
        'tailor_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.016 * S, 2, L.smoothness)),
        matWood
    ));
    tabletop.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    const rulePlate = markNamedPart(makeMesh(
        'tailor_brass_rule_plate',
        makeRoundedBox(L.tableW * 0.72, 0.006 * S, 0.042 * S, 0.002 * S, 1, 2.5),
        matBrass
    ));
    rulePlate.position.set(0, L.tableH + 0.002 * S, L.tableD * 0.5 - 0.048 * S);
    animGroup.add(rulePlate);
    mountSurfaceDecal('tailor_rule_decal', rulePlate, matRuleDecal, [L.tableW * 0.70, 0.036 * S], {
        face: '+y', surfaceOffset: 0.0035, conformToSurface: 'auto'
    });

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cornerCap = makeMesh(
                `tailor_corner_brass_${tag}`,
                makeRoundedBox(0.068 * S, L.topThick + 0.006 * S, 0.068 * S, 0.010 * S, 2, 2.5),
                matBrass
            );
            cornerCap.position.set(
                sx * (L.tableW * 0.5 - 0.028 * S),
                L.tableH - L.topThick * 0.5,
                sz * (L.tableD * 0.5 - 0.028 * S)
            );
            animGroup.add(cornerCap);
        }
    }

    // 2. Structural Apron Frame, Recessed Side/Back Panels & Rear Pattern-Roll Holder
    const apronBackW = L.tableW - L.legInsetX * 2 + 0.02 * S;
    const apronBack = markNamedPart(makeMesh(
        'tailor_apron_back',
        makeRecessedPanel(apronBackW, L.apronH, 0.044 * S, 0.026 * S, 0.018 * S, 0.006 * S),
        matWoodDark
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY, -L.tableD * 0.5 + L.legInsetZ);
    animGroup.add(apronBack);

    const rearRollBarLen = apronBackW * 0.72;
    for (const sx of [-1, 1]) {
        const rearBrk = makeMesh(
            `tailor_rear_roll_bracket_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.024 * S, 0.065 * S, 0.075 * S, 0.005 * S, 1, 2.5),
            matIron
        );
        rearBrk.position.set(sx * (rearRollBarLen * 0.46), L.apronY - 0.01 * S, -L.tableD * 0.5 + L.legInsetZ - 0.045 * S);
        animGroup.add(rearBrk);
    }
    const rPatternRoll = 0.028 * S;
    const patternRollGeo = makeLatheProfile([
        [0, -rearRollBarLen * 0.5], [rPatternRoll, -rearRollBarLen * 0.5],
        [rPatternRoll, rearRollBarLen * 0.5], [0, rearRollBarLen * 0.5]
    ], 12);
    const patternRoll = markNamedPart(makeMesh('tailor_rear_pattern_roll', patternRollGeo, matPaper));
    patternRoll.rotation.z = Math.PI * 0.5;
    patternRoll.position.set(0, L.apronY - 0.018 * S, -L.tableD * 0.5 + L.legInsetZ - 0.068 * S);
    animGroup.add(patternRoll);
    patternRollGeo.dispose();

    const sideApronD = L.tableD - L.legInsetZ * 2 + 0.02 * S;
    const sideApronL = markNamedPart(makeMesh(
        'tailor_apron_side_l',
        makeRecessedPanel(0.042 * S, L.apronH, sideApronD, 0.024 * S, 0.016 * S, 0.005 * S, { upAxis: '+x' }),
        matWoodDark
    ));
    sideApronL.position.set(L.tableW * 0.5 - L.legInsetX, L.apronY, 0);
    const sideApronR = markNamedPart(makeMesh(
        'tailor_apron_side_r',
        makeRecessedPanel(0.042 * S, L.apronH, sideApronD, 0.024 * S, 0.016 * S, 0.005 * S, { upAxis: '-x' }),
        matWoodDark
    ));
    sideApronR.position.set(-L.tableW * 0.5 + L.legInsetX, L.apronY, 0);
    animGroup.add(sideApronL, sideApronR);

    const frontRailBot = makeMesh(
        'tailor_front_rail_bot',
        makeRoundedBox(apronBackW, 0.022 * S, 0.040 * S, 0.005 * S, 1, 2.5),
        matWoodDark
    );
    frontRailBot.position.set(0, L.apronY - L.apronH * 0.5 + 0.011 * S, L.tableD * 0.5 - L.legInsetZ);
    const centerDivider = makeMesh(
        'tailor_drawer_divider',
        makeRoundedBox(0.032 * S, L.apronH, L.drawerD, 0.006 * S, 1, 2.5),
        matWoodDark
    );
    centerDivider.position.set(0, L.apronY, 0.01 * S);
    animGroup.add(frontRailBot, centerDivider);

    // Side Hanging Fabric Bolt Rack on +X side (Asymmetric Atelier Silhouette Accent)
    const sideRackX = L.tableW * 0.5 - L.legInsetX + 0.052 * S;
    for (const sz of [-1, 1]) {
        const dowelBrk = makeMesh(
            `tailor_side_dowel_bracket_${sz > 0 ? 'f' : 'b'}`,
            makeRoundedBox(0.088 * S, 0.036 * S, 0.024 * S, 0.005 * S, 1, 2.5),
            matIron
        );
        dowelBrk.position.set(sideRackX, L.apronY - 0.008 * S, sz * (sideApronD * 0.36));
        animGroup.add(dowelBrk);
    }
    const rBoltSide = 0.034 * S;
    const sideBoltLen = sideApronD * 0.68;
    const sideBoltGeo = makeLatheProfile([
        [0, -sideBoltLen * 0.5], [rBoltSide, -sideBoltLen * 0.5],
        [rBoltSide, sideBoltLen * 0.5], [0, sideBoltLen * 0.5]
    ], 12);
    const sideBolt = markNamedPart(makeMesh('tailor_side_fabric_bolt', sideBoltGeo, matClothA));
    sideBolt.rotation.x = Math.PI * 0.5;
    sideBolt.position.set(sideRackX + 0.028 * S, L.apronY - 0.012 * S, 0);
    const sideDrape = makeMesh(
        'tailor_side_fabric_drape',
        makeRoundedBox(0.014 * S, 0.22 * S, sideBoltLen * 0.90, 0.006 * S, 2, 2.2),
        matClothA
    );
    sideDrape.position.set(sideRackX + 0.028 * S + rBoltSide - 0.006 * S, L.apronY - 0.115 * S, 0);
    animGroup.add(sideBolt, sideDrape);
    sideBoltGeo.dispose();

    // 3. Turned Hardwood Legs, Brass Ferrules & Slatted Lower Fabric Shelf
    const legGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.024 * S, 0.06 * S], [0.032 * S, 0.24 * S],
        [0.026 * S, 0.34 * S], [0.036 * S, 0.52 * S], [0.038 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.072 * S], [0, 0.072 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.tableW * 0.5 - L.legInsetX);
            const lz = sz * (L.tableD * 0.5 - L.legInsetZ);
            const leg = markNamedPart(makeMesh(`tailor_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`tailor_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            animGroup.add(leg, ferrule);
        }
        makeStrutBetween(
            `tailor_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.tableW * 0.5 - L.legInsetX), L.shelfY, -L.tableD * 0.5 + L.legInsetZ],
            [sx * (L.tableW * 0.5 - L.legInsetX), L.shelfY, L.tableD * 0.5 - L.legInsetZ],
            0.020 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `tailor_shelf_rail_${sz > 0 ? 'f' : 'b'}`,
            [-L.tableW * 0.5 + L.legInsetX, L.shelfY, sz * (L.tableD * 0.5 - L.legInsetZ)],
            [L.tableW * 0.5 - L.legInsetX, L.shelfY, sz * (L.tableD * 0.5 - L.legInsetZ)],
            0.018 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S }
        );
    }

    const slatCount = 4;
    const shelfSpanZ = L.tableD - L.legInsetZ * 2 - 0.08 * S;
    for (let i = 0; i < slatCount; i++) {
        const frac = (i / (slatCount - 1)) - 0.5;
        const slat = makeMesh(
            `tailor_shelf_slat_${i}`,
            makeRoundedBox(L.tableW - L.legInsetX * 2 - 0.02 * S, 0.020 * S, 0.095 * S, 0.005 * S, 1, 2.5),
            matWood
        );
        slat.position.set(0, L.shelfY + 0.018 * S, frac * (shelfSpanZ - 0.08 * S));
        animGroup.add(slat);
    }

    // Stowed Fabric Bolts on Lower Shelf
    const rShelfBolt = 0.056 * S;
    const shelfBoltGeo = makeLatheProfile([
        [0, -0.26 * S], [rShelfBolt, -0.26 * S], [rShelfBolt, 0.26 * S], [0, 0.26 * S]
    ], 12);
    const boltA = makeMesh('tailor_lower_bolt_linen', shelfBoltGeo, matClothB);
    boltA.rotation.set(0, (rand() - 0.5) * 0.08, Math.PI * 0.5);
    boltA.position.set(-L.tableW * 0.20, L.shelfY + 0.028 * S + rShelfBolt - 0.006 * S, -0.06 * S);
    const boltB = makeMesh('tailor_lower_bolt_velvet', shelfBoltGeo, matClothA);
    boltB.rotation.set(0, (rand() - 0.5) * 0.08, Math.PI * 0.5);
    boltB.position.set(L.tableW * 0.16, L.shelfY + 0.028 * S + rShelfBolt - 0.006 * S, 0.08 * S);
    animGroup.add(boltA, boltB);
    shelfBoltGeo.dispose();

    // 4. Twin Articulated Front Notion Drawers (prismatic_slide)
    const drawerZ = L.tableD * 0.5 - L.legInsetZ;
    const drawerCenterOffset = L.drawerW * 0.5 + 0.022 * S;
    const drawerLOffs = [];

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const slideRatio = sgn > 0 ? openAmount : openAmount * 0.65;
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [sgn * drawerCenterOffset, L.apronY, drawerZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: slideRatio
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${tag}_slide_offset`, { pos: [0, 0, slideRatio * L.drawerStroke] });
        drawerLOffs.push(dOff);

        const dBox = markNamedPart(makeMesh(
            `tailor_drawer_box_${tag}`,
            makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
            matWood
        ));
        dBox.position.set(0, 0, -L.drawerD * 0.5);

        const dFront = makeMesh(
            `tailor_drawer_front_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
            matWood
        );
        dFront.position.set(0, 0, 0.010 * S);

        const dPull = makeMesh(
            `tailor_drawer_pull_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.026 * S, 0.008 * S, 2, 2.4)),
            matBrass
        );
        dPull.position.set(0, -0.008 * S, 0.028 * S);

        const dLabel = makeMesh(
            `tailor_drawer_label_${tag}`,
            makeRoundedBox(0.068 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.5),
            matBrass
        );
        dLabel.position.set(0, 0.026 * S, 0.023 * S);

        dOff.add(dBox, dFront, dPull, dLabel);
    }

    // Interior Notions inside Left Drawer (visible when openAmount > 0)
    const rMiniSpool = 0.018 * S;
    const miniSpoolGeo = makeLatheProfile([
        [0, 0], [rMiniSpool, 0], [rMiniSpool, 0.008 * S], [rMiniSpool * 0.65, 0.010 * S],
        [rMiniSpool * 0.65, 0.042 * S], [rMiniSpool, 0.044 * S], [rMiniSpool, 0.052 * S], [0, 0.052 * S]
    ], 10);
    const inSpool1 = makeMesh('tailor_drawer_spool_a', miniSpoolGeo, matClothA);
    inSpool1.position.set(-0.07 * S, -L.drawerH * 0.36, -0.10 * S);
    const inSpool2 = makeMesh('tailor_drawer_spool_b', miniSpoolGeo, matClothB);
    inSpool2.position.set(-0.02 * S, -L.drawerH * 0.36, -0.14 * S);
    const tapeDiskGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.018 * S], [0, 0.018 * S]], 12);
    const tapeDisk = makeMesh('tailor_drawer_tape_roll', tapeDiskGeo, matPaper);
    tapeDisk.position.set(0.06 * S, -L.drawerH * 0.36, -0.11 * S);
    drawerLOffs[0].add(inSpool1, inSpool2, tapeDisk);
    miniSpoolGeo.dispose();
    tapeDiskGeo.dispose();

    // 5. Toggleable Tabletop Tailoring Kit (Cutting Mat, Pincushion, Spool Rack, Shears, Fabric Stack & Task Lamp)
    if (hasSewingKit) {
        // Self-healing Cutting Mat + Printed Grid Decal
        const matW = L.tableW * 0.44;
        const matD = L.tableD * 0.56;
        const cutMat = markNamedPart(makeMesh(
            'tailor_cutting_mat',
            makeRoundedBox(matW, 0.008 * S, matD, 0.003 * S, 1, 2.5),
            matCuttingPad
        ));
        cutMat.position.set(-L.tableW * 0.08, L.tableH + 0.004 * S, 0.02 * S);
        animGroup.add(cutMat);
        mountSurfaceDecal('tailor_cutting_mat_grid', cutMat, matGridDecal, [matW * 0.94, matD * 0.94], {
            face: '+y', surfaceOffset: 0.004, conformToSurface: 'auto'
        });

        // Sculpted Velvet Tomato Pincushion + Brass Pins
        const pcX = L.tableW * 0.22;
        const pcZ = 0.14 * S;
        const pcBaseGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.046 * S, 0.016 * S], [0, 0.016 * S]
        ], 12);
        const pcDomeGeo = makeLatheProfile([
            [0, 0], [0.040 * S, 0.006 * S], [0.052 * S, 0.026 * S],
            [0.042 * S, 0.048 * S], [0.018 * S, 0.056 * S], [0, 0.052 * S]
        ], 14);
        const pcBase = makeMesh('tailor_pincushion_base', pcBaseGeo, matWoodDark);
        pcBase.position.set(pcX, L.tableH, pcZ);
        const pcDome = markNamedPart(makeMesh('tailor_pincushion_dome', pcDomeGeo, matClothA));
        pcDome.position.set(pcX, L.tableH + 0.012 * S, pcZ);
        animGroup.add(pcBase, pcDome);
        pcBaseGeo.dispose();
        pcDomeGeo.dispose();

        const pinOffsets = [
            [-0.018 * S, 0.036 * S, 0.012 * S, -0.35, 0.28],
            [0.020 * S, 0.038 * S, -0.010 * S, 0.30, -0.34],
            [0.002 * S, 0.042 * S, -0.018 * S, 0.08, 0.38]
        ];
        for (const [idx, [px, py, pz, rz, rx]] of pinOffsets.entries()) {
            const pinHead = makeMesh(`tailor_pin_head_${idx}`, new THREE.SphereGeometry(0.006 * S, 8, 6), matBrass, false);
            pinHead.position.set(pcX + px * 1.45, L.tableH + py + 0.026 * S, pcZ + pz * 1.45);
            animGroup.add(pinHead);
            makeStrutBetween(
                `tailor_pin_shaft_${idx}`,
                [pcX + px * 0.5, L.tableH + py, pcZ + pz * 0.5],
                [pcX + px * 1.45, L.tableH + py + 0.026 * S, pcZ + pz * 1.45],
                0.0018 * S, matIron, { parent: animGroup, embed: 0.003 * S, shadow: false }
            );
            void rz; void rx;
        }

        // Wooden Thread Spool Rack on Rear-Right Tabletop
        const rackX = L.tableW * 0.30;
        const rackZ = -L.tableD * 0.24;
        const rackBase = markNamedPart(makeMesh(
            'tailor_spool_rack_base',
            makeRoundedBox(0.24 * S, 0.022 * S, 0.11 * S, 0.006 * S, 2, 2.5),
            matWoodDark
        ));
        rackBase.position.set(rackX, L.tableH + 0.011 * S, rackZ);
        animGroup.add(rackBase);

        const spoolGeo = makeLatheProfile([
            [0, 0], [0.019 * S, 0], [0.019 * S, 0.008 * S], [0.014 * S, 0.010 * S],
            [0.014 * S, 0.056 * S], [0.019 * S, 0.058 * S], [0.019 * S, 0.066 * S], [0, 0.066 * S]
        ], 10);
        const spoolMats = [matClothA, matClothB, matCuttingPad, matBrass];
        for (let i = 0; i < 4; i++) {
            const sp = makeMesh(`tailor_thread_spool_${i}`, spoolGeo, spoolMats[i]);
            sp.position.set(rackX + (i - 1.5) * 0.052 * S, L.tableH + 0.020 * S, rackZ);
            animGroup.add(sp);
        }
        spoolGeo.dispose();

        // Crossed Brass Tailor's Shears next to Cutting Mat
        const shX = L.tableW * 0.19;
        const shZ = -0.02 * S;
        const bladePts = [[0, -0.008 * S], [0.14 * S, -0.003 * S], [0.16 * S, 0.004 * S], [0, 0.010 * S]];
        const bladeGeo = makeBeveledExtrude(bladePts, 0.005 * S, 0.0015 * S, { axis: 'y' });
        const shearA = markNamedPart(makeMesh('tailor_shears_blade_a', bladeGeo, matIron));
        shearA.position.set(shX, L.tableH + 0.005 * S, shZ);
        shearA.rotation.y = 0.42;
        const shearB = makeMesh('tailor_shears_blade_b', bladeGeo, matBrass);
        shearB.position.set(shX, L.tableH + 0.009 * S, shZ);
        shearB.rotation.y = 0.64;
        const handleLoop = makeMesh('tailor_shears_handle', makeRoundedBox(0.055 * S, 0.010 * S, 0.036 * S, 0.004 * S, 1, 2.4), matBrass);
        handleLoop.position.set(shX - 0.030 * S, L.tableH + 0.006 * S, shZ + 0.018 * S);
        handleLoop.rotation.y = 0.52;
        animGroup.add(shearA, shearB, handleLoop);
        bladeGeo.dispose();

        // Folded Fabric Stack on Far-Right Tabletop
        const stackX = L.tableW * 0.36;
        const stackZ = 0.08 * S;
        const foldA = makeMesh('tailor_folded_fabric_a', makeRoundedBox(0.24 * S, 0.034 * S, 0.28 * S, 0.014 * S, 2, 2.2), matClothB);
        foldA.position.set(stackX, L.tableH + 0.017 * S, stackZ);
        foldA.rotation.y = 0.06;
        const foldB = makeMesh('tailor_folded_fabric_b', makeRoundedBox(0.21 * S, 0.028 * S, 0.24 * S, 0.012 * S, 2, 2.2), matClothA);
        foldB.position.set(stackX - 0.008 * S, L.tableH + 0.044 * S, stackZ + 0.005 * S);
        foldB.rotation.y = -0.08;
        animGroup.add(foldA, foldB);

        // Articulated Brass Atelier Task Lamp on Rear-Left Tabletop (Night Focal Accent)
        const lampX = -L.tableW * 0.38;
        const lampZ = -L.tableD * 0.26;
        const lampBase = markNamedPart(makeMesh(
            'tailor_lamp_base',
            makeRoundedBox(0.14 * S, 0.026 * S, 0.14 * S, 0.010 * S, 2, 2.5),
            matIron
        ));
        lampBase.position.set(lampX, L.tableH + 0.013 * S, lampZ);
        animGroup.add(lampBase);
        makeStrutBetween(
            'tailor_lamp_arm_low',
            [lampX, L.tableH + 0.022 * S, lampZ],
            [lampX - 0.04 * S, L.tableH + 0.24 * S, lampZ - 0.04 * S],
            0.010 * S, matBrass, { parent: animGroup, embed: 0.008 * S }
        );
        makeStrutBetween(
            'tailor_lamp_arm_up',
            [lampX - 0.04 * S, L.tableH + 0.24 * S, lampZ - 0.04 * S],
            [lampX + 0.09 * S, L.tableH + 0.37 * S, lampZ + 0.09 * S],
            0.009 * S, matBrass, { parent: animGroup, embed: 0.008 * S }
        );
        const shadeGeo = makeLatheProfile([
            [0, 0.095 * S], [0.028 * S, 0.095 * S], [0.086 * S, 0],
            [0.074 * S, 0], [0.022 * S, 0.084 * S], [0, 0.084 * S]
        ], 14);
        const lampShade = markNamedPart(makeMesh('tailor_lamp_shade', shadeGeo, matIron));
        lampShade.position.set(lampX + 0.10 * S, L.tableH + 0.30 * S, lampZ + 0.10 * S);
        lampShade.rotation.set(0.32, 0, -0.26);
        const lampBulb = makeMesh('tailor_lamp_bulb', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false);
        lampBulb.position.set(lampX + 0.105 * S, L.tableH + 0.32 * S, lampZ + 0.105 * S);
        animGroup.add(lampShade, lampBulb);
        shadeGeo.dispose();
    }

    // 6. Standard Sockets & Physics Collider
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });
    addSocket('top_stack', animGroup, [L.tableW * 0.26, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerLOffs[0], [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tool'] });
    addSocket('slot_1', drawerLOffs[1], [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_tailor_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}