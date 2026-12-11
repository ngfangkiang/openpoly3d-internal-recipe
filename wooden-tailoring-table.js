// Asset: wooden_tailoring_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Style: vinyl_chibi cozy_artisan_wood
// Features: Turned oak legs, slatted lower fabric shelf, rear bolt dowel, twin sliding notion drawers, hinged drop-leaf & tailoring kit

export const meta = {
    id: 'wooden_tailoring_table',
    name: 'Wooden Tailoring Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement'],
    sceneTags: ['table', 'tailoring', 'sewing', 'furniture', 'wood', 'atelier', 'artisan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak_brass', options: ['warm_oak_brass', 'walnut_atelier', 'nordic_ash_linen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.15 },
        hasSewingKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Oak Atelier', values: { colorway: 'warm_oak_brass', accentColor: '', widthSpan: 1.55, hasSewingKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Table', values: { colorway: 'nordic_ash_linen', accentColor: '', widthSpan: 1.25, hasSewingKit: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Workshop', values: { colorway: 'walnut_atelier', accentColor: '', widthSpan: 1.85, hasSewingKit: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Fitting', values: { colorway: 'walnut_atelier', accentColor: '#FF9E2C', widthSpan: 1.55, hasSewingKit: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Cutting Bench', values: { colorway: 'warm_oak_brass', accentColor: '#E6B84C', widthSpan: 1.70, hasSewingKit: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tailor_dress_form', 'vintage_sewing_machine', 'artisan_fabric_rack', 'upholstered_tailor_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak_brass', 'walnut_atelier', 'nordic_ash_linen'], 'warm_oak_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 1.85, 1.55);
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
        warm_oak_brass: {
            wood: '#9C6B3F', woodDark: '#6E4726', brass: '#D4A24C', steel: '#B8C4D0',
            mat: '#2E6655', fabricMain: '#B93B48', fabricAlt: '#E6D6BA', shade: '#2A5C46', glow: '#FF9E2C'
        },
        walnut_atelier: {
            wood: '#6C4528', woodDark: '#472B17', brass: '#CFA049', steel: '#B0BCC8',
            mat: '#254E46', fabricMain: '#8E2F42', fabricAlt: '#D9C4A4', shade: '#3A2E2A', glow: '#FFB04A'
        },
        nordic_ash_linen: {
            wood: '#CFAF86', woodDark: '#9D7B54', brass: '#C4B38A', steel: '#C2CDD8',
            mat: '#3E6B6B', fabricMain: '#386896', fabricAlt: '#EDE4D3', shade: '#415566', glow: '#FFF0A8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.80 * S,
        tableD: 0.86 * S,
        topThick: 0.056 * S,
        apronH: 0.145 * S,
        legInsetX: 0.095 * S,
        legInsetZ: 0.090 * S,
        legH: 0.744 * S,
        shelfY: 0.195 * S,
        drawerW: Math.min(0.46, widthSpan * 0.34) * S,
        drawerH: 0.112 * S,
        drawerD: 0.54 * S,
        drawerStroke: 0.30 * S,
        leafW: 0.34 * S,
        leafD: 0.82 * S,
        rLegTop: 0.036 * S,
        rLegBot: 0.020 * S,
        rBolt: 0.056 * S,
        rSpool: 0.018 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_tailor_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_tailor_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
    const matBrass = makeMat('mat_tailor_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_tailor_steel', 'metal_hardware', { color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matCutting = makeMat('mat_cutting_mat', 'secondary_trim', { color: pal.mat, roughness: 0.84, metalness: 0.02, microKind: 'rubber' });
    const matFabricMain = makeMat('mat_fabric_main', 'cloth_accent', { color: pal.fabricMain, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matFabricAlt = makeMat('mat_fabric_alt', 'cloth_accent', { color: pal.fabricAlt, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matThreadBlue = makeMat('mat_thread_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
    const matThreadGold = makeMat('mat_thread_gold', 'cloth_accent', { color: '#E2A93B', roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matShade = makeMat('mat_lamp_shade', 'primary_surface', { color: pal.shade, roughness: 0.34, metalness: 0.22, hdrMetalness: 0.48 });
    const matPearl = makeMat('mat_pin_pearl', 'organic_skin', { color: '#FFF6E5', roughness: 0.14, metalness: 0.08 });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalRulerMat = makeCanvasDecal('decal_brass_ruler', (ctx, w, h) => {
        ctx.fillStyle = '#C9963E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B2810';
        ctx.fillStyle = '#2B1B0A';
        ctx.lineWidth = 2;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        const ticks = 48;
        for (let i = 0; i <= ticks; i++) {
            const x = 16 + ((w - 32) * i) / ticks;
            const isMajor = i % 4 === 0;
            const isMid = i % 2 === 0;
            const len = isMajor ? h * 0.48 : isMid ? h * 0.32 : h * 0.20;
            ctx.beginPath();
            ctx.moveTo(x, 6);
            ctx.lineTo(x, 6 + len);
            ctx.stroke();
            if (isMajor && i > 0 && i < ticks) {
                ctx.font = 'bold 20px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(String(i * 2), x, h - 14, 34);
            }
        }
    }, { width: 512, height: 96, roughness: 0.28, metalness: 0.50, transparent: false });

    const decalCuttingMat = makeCanvasDecal('decal_cutting_grid', (ctx, w, h) => {
        ctx.fillStyle = '#27594A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(235, 245, 232, 0.55)';
        ctx.lineWidth = 1.5;
        const pad = 28;
        const innerW = w - pad * 2;
        const innerH = h - pad * 2;
        ctx.strokeRect(pad, pad, innerW, innerH);
        const cols = 12, rows = 8;
        for (let c = 1; c < cols; c++) {
            const x = pad + (innerW * c) / cols;
            ctx.beginPath(); ctx.moveTo(x, pad); ctx.lineTo(x, pad + innerH); ctx.stroke();
        }
        for (let r = 1; r < rows; r++) {
            const y = pad + (innerH * r) / rows;
            ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(pad + innerW, y); ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(246, 224, 150, 0.72)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(pad, pad + innerH); ctx.lineTo(pad + innerW * 0.65, pad); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(pad, pad + innerH); ctx.lineTo(pad + innerW, pad + innerH * 0.25); ctx.stroke();
        ctx.fillStyle = '#ECF4E8';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('ATELIER SELF-HEALING MAT  CM / 60 DEG', pad + 6, pad - 8, innerW - 12);
    }, { width: 512, height: 384, roughness: 0.84, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tailor_wood) matByName.mat_tailor_wood.color.set(p.wood);
        if (matByName.mat_tailor_wood_dark) matByName.mat_tailor_wood_dark.color.set(p.woodDark);
        if (matByName.mat_tailor_brass) matByName.mat_tailor_brass.color.set(p.brass);
        if (matByName.mat_cutting_mat) matByName.mat_cutting_mat.color.set(p.mat);
        if (matByName.mat_fabric_main) matByName.mat_fabric_main.color.set(p.fabricMain);
        if (matByName.mat_fabric_alt) matByName.mat_fabric_alt.color.set(p.fabricAlt);
        if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.22);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.55);
        }
    });

    // ---- 1. Tabletop & Inlaid Brass Measuring Rule ----
    const topGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.016 * S, 2, L.smooth));
    const topMesh = markNamedPart(makeMesh('table_top_slab', topGeo, matWood));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const rulerStrip = makeMesh('table_brass_ruler_inlay', makeRoundedBox(L.tableW * 0.78, 0.008 * S, 0.044 * S, 0.002 * S, 1, 2.6), matBrass);
    rulerStrip.position.set(0, L.tableH - 0.002 * S, L.tableD * 0.5 - 0.052 * S);
    animGroup.add(rulerStrip);
    mountSurfaceDecal('table_ruler_decal', rulerStrip, decalRulerMat, [L.tableW * 0.74, 0.036 * S], { face: '+y', surfaceOffset: 0.0045 });

    // ---- 2. Apron Frame & Rear Wainscoting + Fabric Roll Bar ----
    const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const apronBack = markNamedPart(makeMesh('table_apron_back', makeRecessedPanel(L.tableW - 0.14 * S, L.apronH, 0.042 * S, 0.024 * S, 0.018 * S, 0.006 * S), matWood));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -L.tableD * 0.5 + 0.072 * S);
    animGroup.add(apronBack);

    const centerDivider = makeMesh('table_apron_center_divider', makeRoundedBox(0.038 * S, L.apronH, L.tableD - 0.16 * S, 0.006 * S, 1, 2.5), matWoodDark);
    centerDivider.position.set(0, apronY, 0);
    animGroup.add(centerDivider);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`table_apron_side_${tag}`, makeRoundedBox(0.038 * S, L.apronH, L.tableD - 0.16 * S, 0.008 * S, 1, 2.5), matWood);
        sideApron.position.set(sgn * (L.tableW * 0.5 - L.legInsetX), apronY, 0);
        animGroup.add(sideApron);
    }

    // Rear spare fabric roll rack (-Z polish)
    const rearBarZ = -L.tableD * 0.5 + 0.025 * S;
    const rearBarY = apronY - 0.04 * S;
    for (const sgn of [-1, 1]) {
        const bx = sgn * (L.tableW * 0.34);
        makeStrutBetween(`rear_roll_bracket_${sgn > 0 ? 'l' : 'r'}`, [bx, apronY, -L.tableD * 0.5 + 0.075 * S], [bx, rearBarY, rearBarZ], 0.010 * S, matBrass, { parent: animGroup, embed: 0.014 * S });
    }
    const rearDowelGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, L.tableW * 0.74], [0, L.tableW * 0.74]], 10);
    const rearDowel = makeMesh('rear_fabric_dowel', rearDowelGeo, matWoodDark);
    rearDowel.rotation.z = Math.PI * 0.5;
    rearDowel.position.set(L.tableW * 0.37, rearBarY, rearBarZ);
    const rearRollGeo = makeLatheProfile([[0, 0], [L.rBolt * 0.85, 0.01 * S], [L.rBolt * 0.90, L.tableW * 0.60], [0, L.tableW * 0.61]], 14);
    const rearRoll = markNamedPart(makeMesh('rear_spare_fabric_roll', rearRollGeo, matFabricAlt));
    rearRoll.rotation.z = Math.PI * 0.5;
    rearRoll.position.set(L.tableW * 0.305, rearBarY, rearBarZ);
    animGroup.add(rearDowel, rearRoll);
    rearDowelGeo.dispose();
    rearRollGeo.dispose();

    // ---- 3. Turned Artisan Legs, Brass Ferrules & Lower Slatted Fabric Shelf ----
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.15, 0.06 * S], [L.rLegBot * 1.35, 0.19 * S],
        [L.rLegTop * 0.82, 0.24 * S], [L.rLegTop * 0.96, 0.56 * S], [L.rLegTop, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([[0, 0], [L.rLegBot * 1.06, 0], [L.rLegBot * 1.20, 0.068 * S], [0, 0.068 * S]], 12);

    const lxAbs = L.tableW * 0.5 - L.legInsetX;
    const lzAbs = L.tableD * 0.5 - L.legInsetZ;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWood));
            leg.position.set(sx * lxAbs, 0, sz * lzAbs);
            const fer = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * lxAbs, 0, sz * lzAbs);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(`table_side_stretcher_${sx > 0 ? 'l' : 'r'}`, [sx * lxAbs, L.shelfY, -lzAbs], [sx * lxAbs, L.shelfY, lzAbs], 0.019 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S });
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    for (const sz of [-1, 1]) {
        const longRail = makeMesh(`table_shelf_rail_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(lxAbs * 2, 0.032 * S, 0.034 * S, 0.006 * S, 1, 2.5), matWoodDark);
        longRail.position.set(0, L.shelfY, sz * lzAbs);
        animGroup.add(longRail);
    }

    const slatCount = 5;
    const slatSpanZ = (lzAbs * 2) - 0.08 * S;
    for (let i = 0; i < slatCount; i++) {
        const t = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
        const slat = makeMesh(`table_shelf_slat_${i + 1}`, makeRoundedBox(lxAbs * 2 - 0.04 * S, 0.018 * S, 0.085 * S, 0.004 * S, 1, 2.5), matWood);
        slat.position.set(0, L.shelfY + 0.018 * S, t * (slatSpanZ - 0.085 * S));
        animGroup.add(slat);
    }

    // Folded fabric stacks on lower shelf (always present for rich silhouette)
    const shelfTopY = L.shelfY + 0.027 * S;
    const stack1 = makeMesh('shelf_fabric_stack_a', makeRoundedBox(0.36 * S, 0.075 * S, 0.28 * S, 0.022 * S, 2, 2.2), matFabricAlt);
    stack1.position.set(-L.tableW * 0.20, shelfTopY + 0.036 * S, -0.02 * S);
    stack1.rotation.y = 0.04;
    const stack2 = makeMesh('shelf_fabric_stack_b', makeRoundedBox(0.32 * S, 0.068 * S, 0.24 * S, 0.020 * S, 2, 2.2), matFabricMain);
    stack2.position.set(-L.tableW * 0.20, shelfTopY + 0.105 * S, -0.01 * S);
    stack2.rotation.y = -0.06;
    const lowerBoltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0.01 * S], [L.rBolt, 0.44 * S], [0, 0.45 * S]], 14);
    const lowerBolt = makeMesh('shelf_linen_bolt', lowerBoltGeo, matThreadBlue);
    lowerBolt.rotation.z = Math.PI * 0.5;
    lowerBolt.rotation.y = 0.08;
    lowerBolt.position.set(L.tableW * 0.30, shelfTopY + L.rBolt - 0.004 * S, 0.03 * S);
    animGroup.add(stack1, stack2, lowerBolt);
    lowerBoltGeo.dispose();

    // ---- 4. Twin Front Notion Drawers (prismatic_slide) ----
    const drawerOffsets = [];
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const dx = sgn * (L.tableW * 0.24);
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [dx, apronY, L.tableD * 0.5 - 0.072 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }));
        const slideDist = openAmount * L.drawerStroke * (idx === 0 ? 1.0 : 0.65);
        const dOff = makeOffsetGroup(dPivot, `drawer_${tag}_offset`, { pos: [0, 0, slideDist] });
        drawerOffsets.push(dOff);

        const dBox = markNamedPart(makeMesh(`drawer_${tag}_box`, makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWoodDark));
        dBox.position.set(0, 0, -L.drawerD * 0.5);
        const dFront = makeMesh(`drawer_${tag}_front`, bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.008 * S, 2, L.smooth)), matWood);
        dFront.position.set(0, 0, 0.008 * S);
        const dPull = makeMesh(`drawer_${tag}_pull`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.026 * S, 0.007 * S, 1, 2.5)), matBrass);
        dPull.position.set(0, -0.006 * S, 0.028 * S);
        const dLabel = makeMesh(`drawer_${tag}_label_frame`, makeRoundedBox(0.075 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
        dLabel.position.set(0, 0.026 * S, 0.021 * S);
        dOff.add(dBox, dFront, dPull, dLabel);

        // Interior notions inside left drawer
        if (sgn > 0) {
            const divMesh = makeMesh('drawer_l_divider', makeRoundedBox(0.014 * S, L.drawerH * 0.62, L.drawerD - 0.05 * S, 0.003 * S, 1, 2.5), matWood);
            divMesh.position.set(0, -0.008 * S, -L.drawerD * 0.5);
            const spoolGeo = makeLatheProfile([[0, 0], [L.rSpool, 0], [L.rSpool, 0.01 * S], [L.rSpool * 0.78, 0.012 * S], [L.rSpool * 0.78, 0.046 * S], [L.rSpool, 0.048 * S], [L.rSpool, 0.056 * S], [0, 0.056 * S]], 10);
            const sp1 = makeMesh('drawer_spool_1', spoolGeo, matFabricMain);
            sp1.position.set(-L.drawerW * 0.22, -L.drawerH * 0.36, -0.11 * S);
            const sp2 = makeMesh('drawer_spool_2', spoolGeo, matThreadGold);
            sp2.position.set(L.drawerW * 0.22, -L.drawerH * 0.36, -0.14 * S);
            dOff.add(divMesh, sp1, sp2);
            spoolGeo.dispose();
        }
    }

    // ---- 5. Hinged Side Drop-Leaf Extension (+X Edge, Flush Brass Strap Hinges) ----
    const leafPivot = markNamedPart(mountPivotAtLocal('side_leaf_pivot', animGroup, [L.tableW * 0.5, L.tableH - L.topThick * 0.5, 0], {
        role: 'drop_leaf_hinge', kind: 'rigid_pivot', axes: ['z'],
        limitsDeg: { z: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const leafAngleRad = -(1.0 - openAmount) * (Math.PI * 0.44);
    const leafOff = makeOffsetGroup(leafPivot, 'side_leaf_offset', { rot: [0, 0, leafAngleRad] });
    const leafSlab = markNamedPart(makeMesh('table_drop_leaf', bakeConvexEdgeHighlight(makeRoundedBox(L.leafW, L.topThick * 0.92, L.leafD, 0.014 * S, 2, L.smooth)), matWood));
    leafSlab.position.set(L.leafW * 0.5 + 0.004 * S, 0, 0);
    leafOff.add(leafSlab);

    for (const sz of [-1, 1]) {
        const hz = sz * (L.leafD * 0.30);
        const hingePlate = makeMesh(`leaf_hinge_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.058 * S, 0.010 * S, 0.042 * S, 0.003 * S, 1, 2.5), matBrass);
        hingePlate.position.set(0.018 * S, L.topThick * 0.48, hz);
        leafOff.add(hingePlate);
    }

    // ---- 6. Tabletop Tailoring Kit (Structure Knob) ----
    if (hasSewingKit) {
        // 6a. Self-Healing Cutting Mat + 512px Printed Grid Decal
        const matW = L.tableW * 0.52;
        const matD = L.tableD * 0.62;
        const cuttingMat = markNamedPart(makeMesh('tailor_cutting_mat', makeRoundedBox(matW, 0.010 * S, matD, 0.004 * S, 1, 2.6), matCutting));
        cuttingMat.position.set(-L.tableW * 0.08, L.tableH + 0.005 * S, 0.01 * S);
        animGroup.add(cuttingMat);
        mountSurfaceDecal('tailor_cutting_mat_decal', cuttingMat, decalCuttingMat, [matW * 0.94, matD * 0.92], { face: '+y', surfaceOffset: 0.0045 });

        // 6b. Rolled Fabric Bolt & Draped Swatch
        const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0.012 * S], [L.rBolt * 1.04, 0.36 * S], [0, 0.38 * S]], 16);
        const topBolt = markNamedPart(makeMesh('tailor_fabric_bolt', boltGeo, matFabricMain));
        topBolt.rotation.z = Math.PI * 0.5;
        topBolt.rotation.y = -0.18;
        topBolt.position.set(L.tableW * 0.40, L.tableH + L.rBolt - 0.004 * S, -L.tableD * 0.14);
        animGroup.add(topBolt);
        boltGeo.dispose();

        const swatchGeo = makeSubdividedSheet(0.30 * S, 0.24 * S, 0.008 * S, { segX: 8, segY: 6, pleatAmp: 0.006 * S, pleatCount: 2, centered: true });
        const swatch = makeMesh('tailor_draped_swatch', swatchGeo, matFabricMain);
        swatch.rotation.x = Math.PI * 0.5;
        swatch.rotation.z = 0.16;
        swatch.position.set(L.tableW * 0.20, L.tableH + 0.014 * S, 0.04 * S);
        animGroup.add(swatch);

        // 6c. Brass & Steel Tailor's Shears
        const shearsGrp = K.makeGroup('tailor_shears_group');
        shearsGrp.position.set(-L.tableW * 0.18, L.tableH + 0.015 * S, 0.10 * S);
        shearsGrp.rotation.y = 0.42 + (rand() - 0.5) * 0.08;
        const bladePts = [[0, -0.008 * S], [0.14 * S, -0.004 * S], [0.17 * S, 0.004 * S], [0, 0.010 * S]];
        for (const sgn of [-1, 1]) {
            const blade = makeMesh(`shears_blade_${sgn > 0 ? 'a' : 'b'}`, makeBeveledExtrude(bladePts, 0.005 * S, 0.0015 * S, { axis: 'y' }), matSteel);
            blade.rotation.y = sgn * 0.12;
            blade.position.y = sgn > 0 ? 0.004 * S : 0;
            const ringPts = [];
            for (let k = 0; k < 8; k++) {
                const a = (k / 8) * Math.PI * 2;
                ringPts.push([-0.036 * S + Math.cos(a) * 0.028 * S, 0.003 * S, sgn * 0.024 * S + Math.sin(a) * 0.018 * S]);
            }
            const handle = makeMesh(`shears_handle_${sgn > 0 ? 'a' : 'b'}`, makeTaperedTube(ringPts, 0.0055 * S, 12, 8, { closed: true }), matBrass);
            shearsGrp.add(blade, handle);
        }
        const pivotRivet = makeMesh('shears_pivot_rivet', new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.012 * S, 8), matBrass);
        pivotRivet.position.set(0.018 * S, 0.003 * S, 0);
        shearsGrp.add(pivotRivet);
        animGroup.add(shearsGrp);

        // 6d. Velvet Pincushion & Pearl-Headed Pins
        const pcX = L.tableW * 0.28, pcZ = 0.22 * S;
        const pcCupGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.044 * S, 0.022 * S], [0.040 * S, 0.026 * S], [0, 0.026 * S]], 12);
        const pcCup = makeMesh('pincushion_cup', pcCupGeo, matWoodDark);
        pcCup.position.set(pcX, L.tableH, pcZ);
        const pcDome = markNamedPart(makeMesh('pincushion_velvet', makeSmoothBlob(0.044 * S, { wSeg: 12, hSeg: 8, amp: 0.06, scaleY: 0.72, seed: 7 }), matFabricMain));
        pcDome.position.set(pcX, L.tableH + 0.036 * S, pcZ);
        animGroup.add(pcCup, pcDome);
        pcCupGeo.dispose();

        const pinDirs = [[0.024, 0.038, 0.014], [-0.022, 0.040, 0.018], [0.012, 0.042, -0.024], [-0.018, 0.036, -0.018]];
        const headGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        for (const [pi, d] of pinDirs.entries()) {
            const p0 = [pcX, L.tableH + 0.038 * S, pcZ];
            const p1 = [pcX + d[0] * S, L.tableH + 0.038 * S + d[1] * S, pcZ + d[2] * S];
            makeStrutBetween(`sewing_pin_${pi + 1}`, p0, p1, 0.0016 * S, matSteel, { parent: animGroup, embed: 0.005 * S });
            const head = makeMesh(`sewing_pin_head_${pi + 1}`, headGeo, pi % 2 === 0 ? matPearl : matBrass);
            head.position.set(p1[0], p1[1], p1[2]);
            animGroup.add(head);
        }
        headGeo.dispose();

        // 6e. Wooden Thread Spool Rack
        const rackX = L.tableW * 0.08, rackZ = -L.tableD * 0.30;
        const rackBase = makeMesh('spool_rack_base', makeRoundedBox(0.24 * S, 0.022 * S, 0.088 * S, 0.006 * S, 1, 2.5), matWoodDark);
        rackBase.position.set(rackX, L.tableH + 0.011 * S, rackZ);
        animGroup.add(rackBase);
        const spoolMats = [matFabricMain, matThreadBlue, matThreadGold, matFabricAlt];
        const topSpoolGeo = makeLatheProfile([[0, 0], [L.rSpool, 0], [L.rSpool, 0.008 * S], [L.rSpool * 0.80, 0.010 * S], [L.rSpool * 0.80, 0.048 * S], [L.rSpool, 0.050 * S], [L.rSpool, 0.058 * S], [0, 0.058 * S]], 10);
        for (let i = 0; i < 4; i++) {
            const sx = rackX + (i - 1.5) * 0.052 * S;
            makeStrutBetween(`spool_peg_${i + 1}`, [sx, L.tableH + 0.018 * S, rackZ], [sx, L.tableH + 0.095 * S, rackZ], 0.0045 * S, matBrass, { parent: animGroup });
            const sp = makeMesh(`table_thread_spool_${i + 1}`, topSpoolGeo, spoolMats[i]);
            sp.position.set(sx, L.tableH + 0.022 * S, rackZ);
            animGroup.add(sp);
        }
        topSpoolGeo.dispose();

        // 6f. Artisan Brass Gooseneck Task Lamp
        const lampX = -L.tableW * 0.38, lampZ = -L.tableD * 0.28;
        const lampBaseGeo = makeLatheProfile([[0, 0], [0.082 * S, 0], [0.076 * S, 0.022 * S], [0.032 * S, 0.036 * S], [0, 0.036 * S]], 14);
        const lampBase = markNamedPart(makeMesh('tailor_lamp_base', lampBaseGeo, matBrass));
        lampBase.position.set(lampX, L.tableH, lampZ);
        const neckPts = [
            [lampX, L.tableH + 0.028 * S, lampZ],
            [lampX - 0.02 * S, L.tableH + 0.22 * S, lampZ - 0.02 * S],
            [lampX + 0.03 * S, L.tableH + 0.38 * S, lampZ + 0.04 * S],
            [lampX + 0.11 * S, L.tableH + 0.35 * S, lampZ + 0.11 * S]
        ];
        const lampNeck = makeMesh('tailor_lamp_neck', makeTaperedTube(neckPts, [0.012 * S, 0.010 * S, 0.009 * S, 0.010 * S], 14, 10), matBrass);
        const shadeGeo = makeLatheProfile([[0, 0.095 * S], [0.028 * S, 0.095 * S], [0.088 * S, 0], [0.078 * S, 0], [0.022 * S, 0.085 * S], [0, 0.085 * S]], 14);
        const lampShade = markNamedPart(makeMesh('tailor_lamp_shade', shadeGeo, matShade));
        lampShade.position.set(lampX + 0.12 * S, L.tableH + 0.28 * S, lampZ + 0.12 * S);
        lampShade.rotation.set(0.32, 0, -0.28);
        const lampBulb = makeMesh('tailor_lamp_bulb', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false);
        lampBulb.position.set(lampX + 0.125 * S, L.tableH + 0.30 * S, lampZ + 0.125 * S);
        animGroup.add(lampBase, lampNeck, lampShade, lampBulb);
        lampBaseGeo.dispose();
        shadeGeo.dispose();
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOffsets[1], [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerOffsets[0], [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', leafOff, [L.leafW * 0.5, L.topThick * 0.46, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_tailoring_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}