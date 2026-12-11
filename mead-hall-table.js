// Asset: mead_hall_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Viking/Nordic timber banquet table with carved trestles, iron straps, candelabra, benches & feast props.

export const meta = {
    id: 'mead_hall_table',
    name: 'Mead Hall Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['banquet_table', 'surface_placement', 'seating_group'],
    sceneTags: ['table', 'mead_hall', 'viking', 'nordic', 'banquet', 'tavern', 'furniture', 'wood', 'vinyl_chibi'],
    region: ['nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'smoked_oak', options: ['smoked_oak', 'weathered_pine', 'jarl_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 2.20, min: 1.60, max: 2.80, step: 0.20 },
        hasBenches: { type: 'boolean', group: 'structure', default: true },
        hasFeastProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Smoked Oak Banquet', values: { colorway: 'smoked_oak', accentColor: '', tableLength: 2.20, hasBenches: true, hasFeastProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Hall Table', values: { colorway: 'weathered_pine', accentColor: '', tableLength: 1.60, hasBenches: false, hasFeastProps: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Jarl Great Feast', values: { colorway: 'jarl_crimson', accentColor: '', tableLength: 2.80, hasBenches: true, hasFeastProps: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Hearthlight Feast', values: { colorway: 'smoked_oak', accentColor: '#FF9E2C', tableLength: 2.40, hasBenches: true, hasFeastProps: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Standing Feast Board', values: { colorway: 'jarl_crimson', accentColor: '#00E5FF', tableLength: 2.00, hasBenches: false, hasFeastProps: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mead_hall_throne', 'viking_fire_pit', 'nordic_mead_barrel', 'iron_wall_sconce'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['smoked_oak', 'weathered_pine', 'jarl_crimson'], 'smoked_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.60, 2.80, 2.20);
    const hasBenches = options.hasBenches !== undefined ? Boolean(options.hasBenches) : true;
    const hasFeastProps = options.hasFeastProps !== undefined ? Boolean(options.hasFeastProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, hasBenches, hasFeastProps, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        smoked_oak: { wood: '#7C502E', woodDark: '#56351C', iron: '#353B44', brass: '#D4A24C', cloth: '#9B2D38', clothTrim: '#E2C285', glow: '#FF9E2C' },
        weathered_pine: { wood: '#B48857', woodDark: '#825C36', iron: '#3D444E', brass: '#C8A45E', cloth: '#2F5C7E', clothTrim: '#E8DAC0', glow: '#FFB84D' },
        jarl_crimson: { wood: '#623A20', woodDark: '#412514', iron: '#2A2F38', brass: '#E0B252', cloth: '#B82936', clothTrim: '#F0CF7A', glow: '#FF9424' }
    };
    const pal = PALETTES[colorway] || PALETTES.smoked_oak;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.40);

    const L = strictLayout({
        S,
        tableW: tableLength * S,
        tableH: 0.76 * S,
        tableD: 0.92 * S,
        topThick: 0.068 * S,
        plankGap: 0.008 * S,
        trestleX: tableLength * 0.34 * S,
        trestleThick: 0.115 * S,
        skidH: 0.082 * S,
        skidW: 0.145 * S,
        skidD: 0.86 * S,
        stretcherY: 0.22 * S,
        stretcherH: 0.095 * S,
        stretcherD: 0.105 * S,
        benchW: tableLength * 0.86 * S,
        benchH: 0.45 * S,
        benchD: 0.31 * S,
        benchTopThick: 0.052 * S,
        benchZ: (0.92 * 0.5 + 0.31) * S
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_wood_trim', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCloth = makeMat('mat_runner_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matHorn = makeMat('mat_horn_bone', 'organic_skin', {
        color: '#E6D6B8', roughness: 0.44, metalness: 0.02,
        microTexture: true, microKind: 'horn_bone'
    });
    const matFood = makeMat('mat_food_roast', 'secondary_trim', {
        color: '#A8582B', roughness: 0.52, metalness: 0.02
    });
    const matBread = makeMat('mat_bread_crust', 'secondary_trim', {
        color: '#CFA05A', roughness: 0.76, metalness: 0.0
    });
    const matWax = makeMat('mat_candle_wax', 'secondary_trim', {
        color: '#F4E8CF', roughness: 0.48, metalness: 0.0
    });
    const matFlame = makeMat('mat_flame_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    const decalRunner = makeCanvasDecal('decal_nordic_runner', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.clothTrim;
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.lineWidth = 4;
        ctx.strokeRect(30, 30, w - 60, h - 60);
        const step = 64;
        ctx.strokeStyle = pal.clothTrim;
        ctx.fillStyle = pal.brass;
        for (let x = 64; x <= w - 64; x += step) {
            ctx.beginPath();
            ctx.moveTo(x, h * 0.25);
            ctx.lineTo(x + 22, h * 0.50);
            ctx.lineTo(x, h * 0.75);
            ctx.lineTo(x - 22, h * 0.50);
            ctx.closePath();
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(x, h * 0.50, 6, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 512, height: 128, roughness: 0.84, metalness: 0.04 });

    const decalRuneBoss = makeCanvasDecal('decal_trestle_rune', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#3B2818';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 8;
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.22, cy + Math.sin(ang) * r * 0.22);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.70, cy + Math.sin(ang) * r * 0.70);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.36, cy);
        ctx.lineTo(cx, cy + r * 0.62);
        ctx.lineTo(cx - r * 0.36, cy);
        ctx.closePath();
        ctx.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.smoked_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_wood_trim) matByName.mat_wood_trim.color.set(p.woodDark);
        if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_runner_cloth) matByName.mat_runner_cloth.color.set(p.cloth);
        if (matByName.mat_flame_glow) {
            matByName.mat_flame_glow.color.set(g);
            setDayEmissive(matByName.mat_flame_glow, g, 0.45);
            setNightEmissive(matByName.mat_flame_glow, g, 1.85);
        }
    });

    const tableGroup = makeGroup('table_structure_group');
    animGroup.add(tableGroup);

    // ---- 1. Multi-Plank Hand-Hewn Tabletop & Underside Battens ----
    const plankCount = 3;
    const plankD = (L.tableD - L.plankGap * (plankCount - 1)) / plankCount;
    const topCenterY = L.tableH - L.topThick * 0.5;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, plankD, 0.014 * S, 2, smooth));
    for (let i = 0; i < plankCount; i++) {
        const pz = (i - 1) * (plankD + L.plankGap);
        const plank = markNamedPart(makeMesh(`table_plank_${i + 1}`, plankGeo, i === 1 ? matWood : matWood));
        plank.position.set(0, topCenterY, pz);
        plank.rotation.z = (rand() - 0.5) * 0.004;
        tableGroup.add(plank);
    }
    plankGeo.dispose();

    const battenY = L.tableH - L.topThick - 0.022 * S;
    const battenGeo = makeRoundedBox(0.085 * S, 0.056 * S, L.tableD * 0.86, 0.010 * S, 1, smooth);
    for (const [idx, bx] of [-L.trestleX, 0, L.trestleX].entries()) {
        const batten = makeMesh(`table_batten_${idx + 1}`, battenGeo, matWoodDark);
        batten.position.set(bx, battenY, 0);
        tableGroup.add(batten);
    }
    battenGeo.dispose();

    const apronY = L.tableH - L.topThick - 0.048 * S;
    const apronGeo = makeRoundedBox(L.trestleX * 2.0 + 0.08 * S, 0.072 * S, 0.042 * S, 0.008 * S, 1, smooth);
    for (const sgn of [-1, 1]) {
        const apron = markNamedPart(makeMesh(`table_apron_${sgn > 0 ? 'f' : 'b'}`, apronGeo, matWoodDark));
        apron.position.set(0, apronY, sgn * (L.tableD * 0.34));
        tableGroup.add(apron);
    }
    apronGeo.dispose();

    // Forged Iron End Straps & Chunky Rivets
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.topThick + 0.016 * S, L.tableD + 0.016 * S, 0.008 * S, 1, 2.55));
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 6, 5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const strap = markNamedPart(makeMesh(`iron_end_strap_${tag}`, strapGeo, matIron));
        strap.position.set(sx * (L.tableW * 0.5 - 0.018 * S), topCenterY, 0);
        tableGroup.add(strap);
        for (const [rIdx, rz] of [-0.36 * L.tableD, 0, 0.36 * L.tableD].entries()) {
            const rivTop = makeMesh(`iron_rivet_top_${tag}_${rIdx + 1}`, rivetGeo, matBrass);
            rivTop.position.set(sx * (L.tableW * 0.5 - 0.018 * S), L.tableH + 0.008 * S, rz);
            rivTop.scale.set(1.0, 0.55, 1.0);
            const rivEnd = makeMesh(`iron_rivet_end_${tag}_${rIdx + 1}`, rivetGeo, matBrass);
            rivEnd.position.set(sx * (L.tableW * 0.5 + 0.010 * S), topCenterY, rz);
            rivEnd.scale.set(0.55, 1.0, 1.0);
            tableGroup.add(rivTop, rivEnd);
        }
    }
    strapGeo.dispose();

    // ---- 2. Carved Viking Trestle Piers, Splayed Skids & Stretcher ----
    const skidPts = [
        [-L.skidD * 0.50, 0.025 * S],
        [-L.skidD * 0.44, 0.0],
        [L.skidD * 0.44, 0.0],
        [L.skidD * 0.50, 0.025 * S],
        [L.skidD * 0.46, L.skidH * 0.92],
        [L.skidD * 0.32, L.skidH],
        [-L.skidD * 0.32, L.skidH],
        [-L.skidD * 0.46, L.skidH * 0.92]
    ];
    const skidGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(skidPts, L.skidW, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }));

    const trestleBotY = L.skidH - 0.018 * S;
    const trestleTopY = L.tableH - L.topThick + 0.012 * S;
    const trestleMidY = (trestleBotY + trestleTopY) * 0.5;
    const trestlePts = [
        [-0.25 * S, trestleBotY],
        [0.25 * S, trestleBotY],
        [0.21 * S, trestleBotY + 0.12 * S],
        [0.145 * S, trestleMidY],
        [0.23 * S, trestleTopY - 0.10 * S],
        [0.27 * S, trestleTopY],
        [-0.27 * S, trestleTopY],
        [-0.23 * S, trestleTopY - 0.10 * S],
        [-0.145 * S, trestleMidY],
        [-0.21 * S, trestleBotY + 0.12 * S]
    ];
    const trestleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trestlePts, L.trestleThick, 0.012 * S, { axis: 'x', cornerRadius: 0.020 * S, bevelSegments: 2 }));
    const ironBandGeo = makeRoundedBox(L.trestleThick + 0.022 * S, 0.048 * S, 0.32 * S, 0.008 * S, 1, 2.55);
    const bossGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.016 * S], [0.056 * S, 0.024 * S], [0, 0.024 * S]], lodSeg(14, 10));

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const tx = sx * L.trestleX;
        const skid = markNamedPart(makeMesh(`trestle_skid_${tag}`, skidGeo, matWoodDark));
        skid.position.set(tx, 0, 0);
        const pier = markNamedPart(makeMesh(`trestle_pier_${tag}`, trestleGeo, matWood));
        pier.position.set(tx, 0, 0);
        const band = makeMesh(`trestle_iron_band_${tag}`, ironBandGeo, matIron);
        band.position.set(tx, trestleMidY + 0.06 * S, 0);
        const boss = makeMesh(`trestle_rune_boss_${tag}`, bossGeo, matBrass);
        boss.position.set(tx + sx * (L.trestleThick * 0.5 - 0.004 * S), trestleMidY + 0.06 * S, 0);
        boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        tableGroup.add(skid, pier, band, boss);
        mountSurfaceDecal(`decal_rune_boss_${tag}`, boss, decalRuneBoss, [0.102 * S, 0.102 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });
    }
    skidGeo.dispose();
    trestleGeo.dispose();
    ironBandGeo.dispose();
    bossGeo.dispose();

    const stretcherLen = L.trestleX * 2.0 + L.trestleThick + 0.24 * S;
    const stretcher = markNamedPart(makeMesh('table_stretcher_beam', bakeConvexEdgeHighlight(makeRoundedBox(stretcherLen, L.stretcherH, L.stretcherD, 0.014 * S, 2, smooth)), matWoodDark));
    stretcher.position.set(0, L.stretcherY, 0);
    tableGroup.add(stretcher);

    const wedgeGeo = makeRoundedBox(0.032 * S, 0.16 * S, 0.038 * S, 0.006 * S, 1, 2.45, 0.72);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wedge = makeMesh(`stretcher_tusk_wedge_${tag}`, wedgeGeo, matWood);
        wedge.position.set(sx * (L.trestleX + L.trestleThick * 0.5 + 0.055 * S), L.stretcherY + 0.012 * S, 0);
        wedge.rotation.z = -sx * 0.14;
        tableGroup.add(wedge);

        makeStrutBetween(`table_knee_brace_${tag}`,
            [sx * (L.trestleX * 0.42), L.stretcherY + 0.02 * S, 0],
            [sx * (L.trestleX - 0.04 * S), apronY + 0.02 * S, 0],
            [0.028 * S, 0.026 * S], matWoodDark, { parent: tableGroup, embed: 0.018 * S, radialSeg: 8 }
        );
    }
    wedgeGeo.dispose();

    // ---- 3. Central Forged Iron 3-Candle Candelabra (Always Present for Night Mode) ----
    const candGroup = makeGroup('iron_candelabra_group');
    animGroup.add(candGroup);
    const candY = L.tableH + (hasFeastProps ? 0.008 * S : 0.0);
    const candBaseGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.088 * S, 0.018 * S], [0.054 * S, 0.032 * S],
        [0.020 * S, 0.048 * S], [0.015 * S, 0.19 * S], [0.024 * S, 0.21 * S], [0, 0.21 * S]
    ], lodSeg(12, 8));
    const candBase = markNamedPart(makeMesh('candelabra_stand', candBaseGeo, matIron));
    candBase.position.set(0, candY - 0.003 * S, 0);
    candGroup.add(candBase);
    candBaseGeo.dispose();

    const dripGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.038 * S, 0.016 * S], [0.032 * S, 0.022 * S], [0, 0.014 * S]
    ], lodSeg(10, 8));
    const flameGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0.014 * S], [0.009 * S, 0.032 * S], [0, 0.052 * S]
    ], lodSeg(8, 6));

    const candleSpecs = [
        { tag: 'c', x: 0, y: candY + 0.205 * S, h: 0.115 * S, r: 0.019 * S },
        { tag: 'l', x: -0.115 * S, y: candY + 0.165 * S, h: 0.095 * S, r: 0.017 * S },
        { tag: 'r', x: 0.115 * S, y: candY + 0.165 * S, h: 0.085 * S, r: 0.017 * S }
    ];
    for (const sgn of [-1, 1]) {
        const armGeo = makeTaperedTube([
            [0, candY + 0.125 * S, 0],
            [sgn * 0.055 * S, candY + 0.105 * S, 0],
            [sgn * 0.105 * S, candY + 0.130 * S, 0],
            [sgn * 0.115 * S, candY + 0.168 * S, 0]
        ], [0.010 * S, 0.008 * S, 0.008 * S, 0.009 * S], 10, 6);
        candGroup.add(makeMesh(`candelabra_arm_${sgn > 0 ? 'r' : 'l'}`, armGeo, matIron));
    }
    for (const c of candleSpecs) {
        const drip = makeMesh(`candle_cup_${c.tag}`, dripGeo, matBrass);
        drip.position.set(c.x, c.y, 0);
        const waxGeo = makeLatheProfile([
            [0, 0], [c.r, 0], [c.r * 0.96, c.h * 0.72], [c.r * 1.04, c.h * 0.92],
            [c.r * 0.85, c.h], [0, c.h - 0.006 * S]
        ], lodSeg(10, 8));
        const wax = makeMesh(`candle_wax_${c.tag}`, waxGeo, matWax);
        wax.position.set(c.x, c.y + 0.012 * S, 0);
        const flame = makeMesh(`candle_flame_${c.tag}`, flameGeo, matFlame, false);
        flame.position.set(c.x, c.y + 0.012 * S + c.h, 0);
        candGroup.add(drip, wax, flame);
        waxGeo.dispose();
    }
    dripGeo.dispose();
    flameGeo.dispose();

    // ---- 4. Optional Woven Nordic Runner & Banquet Feast Props ----
    if (hasFeastProps) {
        const runnerTop = markNamedPart(makeMesh('table_runner_top', makeRoundedBox(L.tableW + 0.016 * S, 0.010 * S, 0.28 * S, 0.004 * S, 1, 2.5), matCloth));
        runnerTop.position.set(0, L.tableH + 0.004 * S, 0);
        animGroup.add(runnerTop);
        mountSurfaceDecal('decal_runner_pattern', runnerTop, decalRunner, [L.tableW * 0.92, 0.24 * S], {
            face: '+y', surfaceOffset: 0.0045
        });

        const drapeGeo = makeRoundedBox(0.012 * S, 0.24 * S, 0.28 * S, 0.004 * S, 1, 2.5);
        const trimBarGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.286 * S, 0.005 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const drape = makeMesh(`table_runner_drape_${tag}`, drapeGeo, matCloth);
            drape.position.set(sx * (L.tableW * 0.5 + 0.012 * S), L.tableH - 0.115 * S, 0);
            const bar = makeMesh(`table_runner_trim_${tag}`, trimBarGeo, matBrass);
            bar.position.set(sx * (L.tableW * 0.5 + 0.014 * S), L.tableH - 0.23 * S, 0);
            animGroup.add(drape, bar);
        }
        drapeGeo.dispose();
        trimBarGeo.dispose();

        // Feast Trencher Platter + Glazed Roast & Bread Loaf (Left-Center)
        const platterX = -L.tableW * 0.24;
        const platterZ = 0.04 * S;
        const platter = markNamedPart(makeMesh('feast_trencher_platter', makeRoundedBox(0.36 * S, 0.026 * S, 0.24 * S, 0.012 * S, 2, 2.3), matWoodDark));
        platter.position.set(platterX, L.tableH + 0.018 * S, platterZ);
        platter.rotation.y = 0.06;
        const roast = makeMesh('feast_roast_haunch', makeSmoothBlob(0.078 * S, { wSeg: 10, hSeg: 8, scaleX: 1.45, scaleY: 0.85, scaleZ: 0.95, amp: 0.08, seed: 11 }), matFood);
        roast.position.set(platterX - 0.04 * S, L.tableH + 0.072 * S, platterZ);
        const boneGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.009 * S, 0.065 * S], [0.016 * S, 0.080 * S], [0, 0.086 * S]], 8);
        const roastBone = makeMesh('feast_roast_bone', boneGeo, matHorn);
        roastBone.position.set(platterX + 0.055 * S, L.tableH + 0.072 * S, platterZ);
        roastBone.rotation.z = -Math.PI * 0.44;
        const loaf = makeMesh('feast_bread_loaf', makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 7, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.92, amp: 0.06, seed: 27 }), matBread);
        loaf.position.set(platterX + 0.095 * S, L.tableH + 0.056 * S, platterZ + 0.03 * S);
        animGroup.add(platter, roast, roastBone, loaf);
        boneGeo.dispose();

        // Viking Drinking Horn on Forged Iron Stand (Right-Center)
        const hornX = L.tableW * 0.23;
        const hornZ = -0.04 * S;
        const hornBase = makeMesh('drinking_horn_stand', makeRoundedBox(0.18 * S, 0.018 * S, 0.11 * S, 0.006 * S, 1, 2.5), matIron);
        hornBase.position.set(hornX, L.tableH + 0.014 * S, hornZ);
        animGroup.add(hornBase);
        makeStrutBetween('horn_cradle_a', [hornX - 0.055 * S, L.tableH + 0.018 * S, hornZ - 0.035 * S], [hornX - 0.055 * S, L.tableH + 0.075 * S, hornZ + 0.035 * S], 0.007 * S, matIron, { parent: animGroup });
        makeStrutBetween('horn_cradle_b', [hornX + 0.055 * S, L.tableH + 0.018 * S, hornZ + 0.035 * S], [hornX + 0.055 * S, L.tableH + 0.095 * S, hornZ - 0.035 * S], 0.007 * S, matIron, { parent: animGroup });
        const hornGeo = makeTaperedTube([
            [hornX - 0.105 * S, L.tableH + 0.092 * S, hornZ],
            [hornX - 0.035 * S, L.tableH + 0.064 * S, hornZ + 0.012 * S],
            [hornX + 0.045 * S, L.tableH + 0.072 * S, hornZ + 0.010 * S],
            [hornX + 0.115 * S, L.tableH + 0.135 * S, hornZ - 0.008 * S]
        ], [0.034 * S, 0.028 * S, 0.019 * S, 0.006 * S], 12, 10, { capEnds: true });
        const hornMesh = markNamedPart(makeMesh('viking_drinking_horn', hornGeo, matHorn));
        const hornRimGeo = makeLatheProfile([[0.030 * S, 0], [0.037 * S, 0], [0.037 * S, 0.018 * S], [0.030 * S, 0.018 * S]], 12);
        const hornRim = makeMesh('drinking_horn_rim', hornRimGeo, matBrass);
        hornRim.position.set(hornX - 0.105 * S, L.tableH + 0.092 * S, hornZ);
        hornRim.rotation.z = Math.PI * 0.38;
        animGroup.add(hornMesh, hornRim);
        hornRimGeo.dispose();

        // 3 Banded Oak Mead Tankards
        const tankardGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.048 * S, 0.055 * S], [0.043 * S, 0.118 * S], [0.036 * S, 0.118 * S], [0.034 * S, 0.095 * S], [0, 0.095 * S]
        ], lodSeg(12, 8));
        const hoopGeo = makeLatheProfile([[0.045 * S, 0], [0.049 * S, 0], [0.049 * S, 0.012 * S], [0.045 * S, 0.012 * S]], lodSeg(12, 8));
        const handleGeo = makeTaperedTube([
            [0.040 * S, 0.095 * S, 0], [0.068 * S, 0.088 * S, 0], [0.068 * S, 0.032 * S, 0], [0.042 * S, 0.025 * S, 0]
        ], 0.007 * S, 8, 6);
        const tankardPos = [
            { tag: '1', x: -L.tableW * 0.34, z: 0.27 * S, rotY: 0.45 },
            { tag: '2', x: L.tableW * 0.32, z: 0.25 * S, rotY: -0.95 },
            { tag: '3', x: L.tableW * 0.14, z: -0.27 * S, rotY: 2.35 }
        ];
        for (const tp of tankardPos) {
            const tg = makeGroup(`mead_tankard_${tp.tag}`);
            tg.position.set(tp.x, L.tableH - 0.002 * S, tp.z);
            tg.rotation.y = tp.rotY;
            const body = makeMesh(`tankard_body_${tp.tag}`, tankardGeo, matWood);
            const hoopLow = makeMesh(`tankard_hoop_low_${tp.tag}`, hoopGeo, matIron);
            hoopLow.position.y = 0.024 * S;
            const hoopTop = makeMesh(`tankard_hoop_top_${tp.tag}`, hoopGeo, matIron);
            hoopTop.position.y = 0.092 * S;
            const handle = makeMesh(`tankard_handle_${tp.tag}`, handleGeo, matWoodDark);
            tg.add(body, hoopLow, hoopTop, handle);
            animGroup.add(tg);
        }
        tankardGeo.dispose();
        hoopGeo.dispose();
    }

    // ---- 5. Optional Matching Viking Trestle Benches ----
    const benchGroups = [];
    if (hasBenches) {
        const bTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.benchTopThick, L.benchD, 0.012 * S, 2, smooth));
        const bLegPts = [
            [-0.14 * S, 0.0], [0.14 * S, 0.0], [0.13 * S, 0.055 * S],
            [0.085 * S, 0.16 * S], [0.115 * S, L.benchH - L.benchTopThick + 0.012 * S],
            [-0.115 * S, L.benchH - L.benchTopThick + 0.012 * S], [-0.085 * S, 0.16 * S], [-0.13 * S, 0.055 * S]
        ];
        const bLegGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bLegPts, 0.075 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }));
        const bStretcherGeo = makeRoundedBox(L.benchW * 0.78, 0.055 * S, 0.052 * S, 0.008 * S, 1, smooth);
        const bCapGeo = makeRoundedBox(0.036 * S, L.benchTopThick + 0.012 * S, L.benchD + 0.012 * S, 0.006 * S, 1, 2.55);

        for (const sz of [-1, 1]) {
            const side = sz > 0 ? 'front' : 'back';
            const bg = makeGroup(`mead_bench_${side}`);
            bg.position.set(0, 0, sz * L.benchZ);
            animGroup.add(bg);
            benchGroups.push({ side, node: bg });

            const seat = markNamedPart(makeMesh(`bench_seat_${side}`, bTopGeo, matWood));
            seat.position.set(0, L.benchH - L.benchTopThick * 0.5, 0);
            const bStr = makeMesh(`bench_stretcher_${side}`, bStretcherGeo, matWoodDark);
            bStr.position.set(0, 0.16 * S, 0);
            bg.add(seat, bStr);

            for (const sx of [-1, 1]) {
                const ltag = sx > 0 ? 'l' : 'r';
                const bLeg = makeMesh(`bench_leg_${side}_${ltag}`, bLegGeo, matWoodDark);
                bLeg.position.set(sx * (L.benchW * 0.34), 0, 0);
                const bCap = makeMesh(`bench_iron_cap_${side}_${ltag}`, bCapGeo, matIron);
                bCap.position.set(sx * (L.benchW * 0.5 - 0.014 * S), L.benchH - L.benchTopThick * 0.5, 0);
                const bRiv = makeMesh(`bench_rivet_${side}_${ltag}`, rivetGeo, matBrass);
                bRiv.position.set(sx * (L.benchW * 0.5 - 0.014 * S), L.benchH + 0.006 * S, 0);
                bRiv.scale.set(1.0, 0.55, 1.0);
                bg.add(bLeg, bCap, bRiv);
            }
        }
        bTopGeo.dispose();
        bLegGeo.dispose();
        bStretcherGeo.dispose();
        bCapGeo.dispose();
    }
    rivetGeo.dispose();

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [-L.tableW * 0.28, L.tableH, L.tableD * 0.30], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (hasBenches) {
        addSocket('seat_point_1', animGroup, [-L.benchW * 0.24, L.benchH, L.benchZ], [0, Math.PI, 0], { accepts: ['character_rider'] });
        addSocket('seat_point_2', animGroup, [L.benchW * 0.24, L.benchH, L.benchZ], [0, Math.PI, 0], { accepts: ['character_rider'] });
        addSocket('seat_point_3', animGroup, [-L.benchW * 0.24, L.benchH, -L.benchZ], [0, 0, 0], { accepts: ['character_rider'] });
        addSocket('seat_point_4', animGroup, [L.benchW * 0.24, L.benchH, -L.benchZ], [0, 0, 0], { accepts: ['character_rider'] });
    }

    addAutoCollider(tableGroup, { name: 'col_mead_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    for (const bg of benchGroups) {
        addAutoCollider(bg.node, { name: `col_mead_bench_${bg.side}`, type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}