// Asset: heavy_press_frame | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// H-frame hydraulic stamping press with eccentric flywheel, sliding ram, and control console.

export const meta = {
    id: 'heavy_press_frame',
    name: 'Heavy Press Frame',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hydraulic_press', 'pipe_ports'],
    sceneTags: ['press', 'hydraulic', 'stamping', 'factory', 'machinery', 'industrial', 'frame'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'cast_iron', 'factory_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.2, step: 0.04 },
        ramStroke: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.05 },
        hasSafetyCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Yellow 250T', values: { colorway: 'hazard_yellow', accentColor: '', frameHeight: 1.0, ramStroke: 0.25, hasSafetyCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Iron Press', values: { colorway: 'cast_iron', accentColor: '', frameHeight: 0.88, ramStroke: 0.10, hasSafetyCage: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tall Teal Heavy Press', values: { colorway: 'factory_teal', accentColor: '', frameHeight: 1.2, ramStroke: 0.65, hasSafetyCage: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Cycle', values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', frameHeight: 1.0, ramStroke: 0.80, hasSafetyCage: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Frame Cast Iron', values: { colorway: 'cast_iron', accentColor: '#FF9E2C', frameHeight: 1.12, ramStroke: 0.45, hasSafetyCage: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hydraulic_power_unit', 'industrial_conveyor_roller', 'overhead_gantry_hoist', 'factory_scrap_bin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'cast_iron', 'factory_teal'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameHeight = clamp(options.frameHeight, 0.88, 1.2, 1.0);
    const ramStroke = clamp(options.ramStroke, 0.0, 1.0, 0.25);
    const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, frameHeight, ramStroke, hasSafetyCage, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { body: '#D99B26', iron: '#343B44', base: '#252932', gear: '#D4A24C', glow: '#FF9E2C' },
        cast_iron: { body: '#4A5260', iron: '#2A3038', base: '#20242C', gear: '#C2CCD6', glow: '#FF3B6B' },
        factory_teal: { body: '#2E6B62', iron: '#2D353C', base: '#22282D', gear: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = roleProfile.smoothness || 2.5;
    const plinthH = 0.16 * S;
    const bedH = 0.24 * S;
    const colH = 1.48 * frameHeight * S;
    const crownH = 0.44 * S;
    const bedTopY = plinthH + bedH;
    const crownBotY = bedTopY + colH;
    const crownTopY = crownBotY + crownH;
    const anvilTopY = bedTopY + 0.18 * S;
    const ramTopY = crownBotY - 0.16 * S;
    const maxStroke = Math.max(0.24 * S, (ramTopY - anvilTopY) - 0.34 * S);

    const L = strictLayout({
        S, smooth, frameHeight, ramStroke, hasSafetyCage,
        plinthW: 1.92 * S, plinthH, plinthD: 1.32 * S,
        bedW: 1.66 * S, bedH, bedD: 1.08 * S, bedTopY,
        colW: 0.28 * S, colH, colD: 0.68 * S, colSpanX: 0.64 * S,
        crownW: 1.72 * S, crownH, crownD: 0.86 * S, crownBotY, crownTopY,
        bolsterW: 1.02 * S, bolsterH: 0.12 * S, bolsterD: 0.72 * S, anvilTopY,
        ramW: 0.92 * S, ramH: 0.16 * S, ramD: 0.60 * S, ramTopY, maxStroke,
        rBarrel: 0.21 * S, barrelH: 0.56 * S, rPiston: 0.105 * S,
        rGear: 0.36 * S, gearX: 0.98 * S, gearY: crownBotY + crownH * 0.52,
        rValve: 0.15 * S, valveY: crownTopY + 0.66 * S,
        rTank: 0.16 * S, tankH: 0.82 * S, tankX: -0.96 * S,
        rGauge: 0.11 * S, rTie: 0.032 * S
    });

    const matBase = makeMat('mat_press_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matBody = makeMat('mat_press_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.58, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_press_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.52, metalness: 0.42, hdrMetalness: 0.74
    });
    const matChrome = makeMat('mat_press_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGearX = makeMat('mat_press_gear_x', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matValveY = makeMat('mat_press_valve_y', 'metal_hardware', {
        color: '#C93B4B', roughness: 0.32, metalness: 0.38, hdrMetalness: 0.65, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_press_rubber', 'secondary_trim', {
        color: '#1E2228', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_press_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matTonnage = makeCanvasDecal('mat_press_tonnage_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 20, 0);
            ctx2d.lineTo(i - 6, 26); ctx2d.lineTo(i - 26, 26);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(i, h - 26); ctx2d.lineTo(i + 20, h - 26);
            ctx2d.lineTo(i - 6, h); ctx2d.lineTo(i - 26, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('250T HYDRAULIC PRESS', w * 0.5, h * 0.51, w * 0.88);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.25 });

    const matGauge = makeCanvasDecal('mat_press_gauge_face', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx2d.fillStyle = '#F4F1E8';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#252932';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.90, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.74, -Math.PI * 0.18, Math.PI * 0.22); ctx2d.stroke();
        ctx2d.strokeStyle = '#181C24';
        ctx2d.lineWidth = 5;
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r * 0.62, cy + Math.sin(ang) * r * 0.62);
            ctx2d.lineTo(cx + Math.cos(ang) * r * 0.80, cy + Math.sin(ang) * r * 0.80);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + r * 0.46, w * 0.42);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.58, cy - r * 0.36); ctx2d.stroke();
        ctx2d.fillStyle = '#252932';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.08 });

    const matScreen = makeCanvasDecal('mat_press_ctrl_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1720';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('PRESSURE: 240 BAR', 24, 54, w - 48);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillText('CYCLE: READY', 24, 96, w - 48);
        ctx2d.fillStyle = '#1C2E3D';
        ctx2d.fillRect(24, 126, w - 48, 34);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(24, 126, (w - 48) * 0.72, 34);
    }, {
        width: 256, height: 192, transparent: false, roughness: 0.14, metalness: 0.05,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_press_body) matByName.mat_press_body.color.set(p.body);
        if (matByName.mat_press_iron) matByName.mat_press_iron.color.set(p.iron);
        if (matByName.mat_press_base) matByName.mat_press_base.color.set(p.base);
        if (matByName.mat_press_gear_x) matByName.mat_press_gear_x.color.set(p.gear);
        if (matByName.mat_press_beacon) {
            matByName.mat_press_beacon.color.set(g);
            setDayEmissive(matByName.mat_press_beacon, g, 0.32);
            setNightEmissive(matByName.mat_press_beacon, g, 1.55);
        }
    });

    // 1. Foundation Plinth, Isolation Feet & Heavy Bedplate
    const plinth = markNamedPart(makeMesh('press_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, L.smooth), matBase));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const padGeo = makeRoundedBox(0.24 * S, 0.05 * S, 0.24 * S, 0.012 * S, 1, L.smooth);
    const boltGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.032 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`press_foot_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(sx * (L.plinthW * 0.41), L.plinthH + 0.016 * S, sz * (L.plinthD * 0.39));
            animGroup.add(pad);
            const bolt = makeMesh(`press_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.plinthW * 0.41), L.plinthH + 0.035 * S, sz * (L.plinthD * 0.39));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const bedPlate = markNamedPart(makeMesh('press_bed_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.bedH, L.bedD, 0.036 * S, 2, L.smooth)), matIron));
    bedPlate.position.set(0, L.plinthH + L.bedH * 0.5 - 0.01 * S, 0);
    animGroup.add(bedPlate);

    // 2. Lower Bolster Table & V-Die Anvil
    const bolster = markNamedPart(makeMesh('press_bolster_table', bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterW, L.bolsterH, L.bolsterD, 0.02 * S, 2, L.smooth)), matIron));
    bolster.position.set(0, L.bedTopY + L.bolsterH * 0.5 - 0.01 * S, 0.02 * S);
    animGroup.add(bolster);

    const tSlotGeo = makeRoundedBox(L.bolsterW * 0.88, 0.026 * S, 0.04 * S, 0.006 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const rib = makeMesh(`press_tslot_rib_${sz > 0 ? 'f' : 'b'}`, tSlotGeo, matChrome);
        rib.position.set(0, L.bedTopY + L.bolsterH - 0.004 * S, 0.02 * S + sz * 0.22 * S);
        animGroup.add(rib);
    }
    tSlotGeo.dispose();

    const lowerDie = markNamedPart(makeMesh('press_lower_die', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.08 * S, 0.36 * S, 0.016 * S, 2, 2.4)), matChrome));
    lowerDie.position.set(0, L.anvilTopY - 0.04 * S, 0.02 * S);
    animGroup.add(lowerDie);

    // 3. Twin H-Frame Columns, Side Recessed Pockets, Gussets & Tie-Rods
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH + 0.04 * S, L.colD, 0.032 * S, 2, L.smooth));
    const gussetGeo = makeRoundedBox(0.14 * S, 0.22 * S, L.colD * 0.78, 0.018 * S, 2, L.smooth);
    const tieRodGeo = makeLatheProfile([[0, 0], [L.rTie, 0], [L.rTie, L.colH + L.crownH + 0.14 * S], [0, L.colH + L.crownH + 0.14 * S]], 10);
    const nutGeo = makeLatheProfile([[0, 0], [L.rTie * 1.85, 0], [L.rTie * 1.85, 0.06 * S], [0, 0.06 * S]], 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const colX = sgn * L.colSpanX;
        const col = markNamedPart(makeMesh(`press_col_${tag}`, colGeo, matBody));
        col.position.set(colX, L.bedTopY + L.colH * 0.5, 0);
        animGroup.add(col);

        const pocket = makeMesh(
            `press_col_pocket_${tag}`,
            makeRecessedPanel(0.08 * S, L.colH * 0.62, L.colD * 0.66, 0.036 * S, 0.042 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matIron
        );
        pocket.position.set(colX + sgn * (L.colW * 0.5 + 0.026 * S), L.bedTopY + L.colH * 0.5, 0);
        animGroup.add(pocket);

        const gusBot = makeMesh(`press_gusset_bot_${tag}`, gussetGeo, matIron);
        gusBot.position.set(colX + sgn * (L.colW * 0.5 + 0.04 * S), L.bedTopY + 0.10 * S, 0);
        animGroup.add(gusBot);

        for (const sz of [-1, 1]) {
            const rod = makeMesh(`press_tie_rod_${tag}_${sz > 0 ? 'f' : 'b'}`, tieRodGeo, matChrome);
            rod.position.set(colX + sgn * (L.colW * 0.5 + 0.065 * S), L.bedTopY - 0.02 * S, sz * (L.colD * 0.32));
            animGroup.add(rod);

            const topNut = makeMesh(`press_tie_nut_${tag}_${sz > 0 ? 'f' : 'b'}`, nutGeo, matIron);
            topNut.position.set(colX + sgn * (L.colW * 0.5 + 0.065 * S), L.crownTopY + 0.04 * S, sz * (L.colD * 0.32));
            animGroup.add(topNut);
        }
    }
    colGeo.dispose();
    gussetGeo.dispose();
    tieRodGeo.dispose();
    nutGeo.dispose();

    // Rear Cross-Brace & Electrical Junction Cabinet (Back-3/4 Polish)
    const rearBeam = markNamedPart(makeMesh('press_rear_crossbeam', makeRoundedBox(L.colSpanX * 2.0, 0.22 * S, 0.16 * S, 0.02 * S, 2, L.smooth), matIron));
    rearBeam.position.set(0, L.bedTopY + L.colH * 0.48, -L.colD * 0.5 + 0.04 * S);
    animGroup.add(rearBeam);

    const rearCab = markNamedPart(makeMesh('press_rear_cabinet', makeRecessedPanel(0.68 * S, 0.58 * S, 0.24 * S, 0.04 * S, 0.04 * S, 0.012 * S, { upAxis: '-z' }), matIron));
    rearCab.position.set(0, L.bedTopY + L.colH * 0.48, -L.colD * 0.5 - 0.12 * S);
    animGroup.add(rearCab);

    const finGeo = makeRoundedBox(0.52 * S, 0.024 * S, 0.06 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`press_rear_fin_${i + 1}`, finGeo, matBody);
        fin.position.set(0, L.bedTopY + L.colH * 0.34 + i * 0.095 * S, -L.colD * 0.5 - 0.24 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 4. Upper Crown Header, Hydraulic Barrel & Top Details
    const crown = markNamedPart(makeMesh('press_crown_header', bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.04 * S, 2, L.smooth)), matBody));
    crown.position.set(0, L.crownBotY + L.crownH * 0.5, 0);
    animGroup.add(crown);

    mountSurfaceDecal('press_tonnage_decal', crown, matTonnage, [1.12 * S, 0.28 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.24, 0], [L.rBarrel * 1.24, 0.07 * S],
        [L.rBarrel, 0.08 * S], [L.rBarrel, L.barrelH - 0.08 * S],
        [L.rBarrel * 1.26, L.barrelH - 0.07 * S], [L.rBarrel * 1.26, L.barrelH], [0, L.barrelH]
    ], 16);
    const hydBarrel = markNamedPart(makeMesh('press_hyd_barrel', barrelGeo, matIron));
    hydBarrel.position.set(0, L.crownTopY - 0.02 * S, 0);
    animGroup.add(hydBarrel);
    barrelGeo.dispose();

    const lugGeo = makeRoundedBox(0.08 * S, 0.14 * S, 0.14 * S, 0.02 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`press_lifting_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matIron);
        lug.position.set(sx * (L.crownW * 0.38), L.crownTopY + 0.06 * S, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Pressure Gauge Housing & Circular Dial Decal
    const gaugeGeo = makeLatheProfile([[0, -0.04 * S], [L.rGauge, -0.04 * S], [L.rGauge, 0.04 * S], [0, 0.04 * S]], 16);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeHost = markNamedPart(makeMesh('press_pressure_gauge', gaugeGeo, matChrome));
    gaugeHost.position.set(-0.34 * S, L.crownTopY + 0.24 * S, 0.26 * S);
    animGroup.add(gaugeHost);
    gaugeGeo.dispose();

    mountSurfaceDecal('press_gauge_decal', gaugeHost, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    makeStrutBetween('press_gauge_stem', [-0.34 * S, L.crownTopY + 0.24 * S, 0.22 * S], [-0.14 * S, L.crownTopY + 0.24 * S, 0.06 * S], 0.024 * S, matChrome, { parent: animGroup });

    // Top Status Beacon Tower
    const beaconBase = makeMesh('press_beacon_base', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.065 * S, 0.09 * S], [0, 0.09 * S]], 12), matIron);
    beaconBase.position.set(0.42 * S, L.crownTopY - 0.01 * S, 0.18 * S);
    const beaconDome = markNamedPart(makeMesh('press_status_beacon', new THREE.SphereGeometry(0.068 * S, 12, 10), matGlow, false));
    beaconDome.position.set(0.42 * S, L.crownTopY + 0.12 * S, 0.18 * S);
    animGroup.add(beaconBase, beaconDome);

    // 5. Primary Rotary Mechanism: Side-Mounted Eccentric Flywheel & Drive Gear (`gear_pivot`)
    const driveShaft = makeMesh('press_drive_shaft', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.24 * S], [0, 0.24 * S]], 12), matIron);
    driveShaft.rotation.z = -Math.PI * 0.5;
    driveShaft.position.set(L.crownW * 0.5 - 0.04 * S, L.gearY, 0);
    animGroup.add(driveShaft);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX, L.gearY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(14, L.rGear, L.rGear * 0.80, 0.46), 0.11 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('press_drive_gear', cogGeo, matGearX)));
    cogGeo.dispose();

    const flyHubGeo = makeLatheProfile([[0, -0.09 * S], [0.13 * S, -0.09 * S], [0.13 * S, 0.09 * S], [0, 0.09 * S]], 14);
    flyHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('press_flywheel_hub', flyHubGeo, matIron));
    flyHubGeo.dispose();

    const flyRimGeo = new THREE.TorusGeometry(L.rGear * 0.62, 0.032 * S, 8, 18);
    flyRimGeo.rotateY(Math.PI * 0.5);
    const flyRim = makeMesh('press_flywheel_rim', flyRimGeo, matGearX);
    flyRim.position.set(0.065 * S, 0, 0);
    gearPivot.add(flyRim);
    flyRimGeo.dispose();

    // 6. Secondary Rotary Mechanism: Top Pressure Valve Wheel (`rotor_pivot`)
    const valveStem = makeMesh('press_valve_stem', makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.14 * S], [0, 0.14 * S]], 10), matChrome);
    valveStem.position.set(0, L.crownTopY + L.barrelH - 0.02 * S, 0);
    animGroup.add(valveStem);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveY, 0], {
        role: 'valve_wheel', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.024 * S, 8, 16);
    vRimGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('press_valve_rim', vRimGeo, matValveY)));
    vRimGeo.dispose();

    const vSpokeGeo = makeRoundedBox(L.rValve * 1.9, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    const vSp1 = makeMesh('press_valve_spoke_1', vSpokeGeo, matValveY);
    const vSp2 = makeMesh('press_valve_spoke_2', vSpokeGeo, matValveY);
    vSp2.rotation.y = Math.PI * 0.5;
    rotorPivot.add(vSp1, vSp2);
    vSpokeGeo.dispose();

    // 7. Articulated Hydraulic Ram (`ram_slide_pivot` prismatic slide)
    const ramPivot = markNamedPart(mountPivotAtLocal('ram_slide_pivot', animGroup, [0, L.ramTopY, 0], {
        role: 'press_ram_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-L.maxStroke, 0] }, defaultOpenRatio: ramStroke
    }));
    const ramOffset = makeOffsetGroup(ramPivot, 'ram_slide_offset', [0, 0, 0], [0, -ramStroke * L.maxStroke, 0]);

    const pistonLen = L.maxStroke + 0.52 * S;
    const pistonGeo = makeLatheProfile([[0, 0], [L.rPiston, 0], [L.rPiston, pistonLen], [0, pistonLen]], 14);
    const pistonRod = markNamedPart(makeMesh('press_piston_rod', pistonGeo, matChrome));
    pistonRod.position.set(0, -0.02 * S, 0);
    ramOffset.add(pistonRod);
    pistonGeo.dispose();

    const ramPlaten = markNamedPart(makeMesh('press_ram_platen', bakeConvexEdgeHighlight(makeRoundedBox(L.ramW, L.ramH, L.ramD, 0.024 * S, 2, L.smooth)), matBody));
    ramPlaten.position.set(0, -L.ramH * 0.5, 0.02 * S);
    ramOffset.add(ramPlaten);

    const upperDie = markNamedPart(makeMesh('press_upper_die', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.09 * S, 0.34 * S, 0.014 * S, 2, 2.4)), matIron));
    upperDie.position.set(0, -L.ramH - 0.035 * S, 0.02 * S);
    ramOffset.add(upperDie);

    const guideGeo = makeRoundedBox(0.12 * S, 0.24 * S, 0.36 * S, 0.016 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        const guide = makeMesh(`press_ram_guide_${sx > 0 ? 'l' : 'r'}`, guideGeo, matIron);
        guide.position.set(sx * (L.ramW * 0.5 + 0.02 * S), -0.06 * S, 0.02 * S);
        ramOffset.add(guide);
    }
    guideGeo.dispose();

    // 8. Right-Side Hydraulic Accumulator Tank & Pipe Manifold (Hero Asymmetry)
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.85, 0], [L.rTank, 0.07 * S],
        [L.rTank, L.tankH - 0.09 * S], [L.rTank * 0.82, L.tankH], [0, L.tankH]
    ], 14);
    const accTank = markNamedPart(makeMesh('press_hyd_accumulator', tankGeo, matIron));
    accTank.position.set(L.tankX, L.bedTopY + 0.14 * S, -0.14 * S);
    animGroup.add(accTank);
    tankGeo.dispose();

    for (const yFrac of [0.24, 0.72]) {
        makeStrutBetween(
            `press_tank_bracket_${yFrac > 0.5 ? 'top' : 'bot'}`,
            [-L.colSpanX - L.colW * 0.4, L.bedTopY + 0.14 * S + L.tankH * yFrac, -0.14 * S],
            [L.tankX + L.rTank * 0.7, L.bedTopY + 0.14 * S + L.tankH * yFrac, -0.14 * S],
            0.032 * S, matIron, { parent: animGroup }
        );
    }

    const hoseGeo = makeTaperedTube([
        [L.tankX, L.bedTopY + 0.14 * S + L.tankH - 0.02 * S, -0.14 * S],
        [L.tankX, L.crownTopY + 0.24 * S, -0.14 * S],
        [-0.45 * S, L.crownTopY + 0.34 * S, -0.14 * S],
        [-L.rBarrel * 0.85, L.crownTopY + 0.34 * S, 0]
    ], 0.034 * S, 16, 8);
    animGroup.add(markNamedPart(makeMesh('press_hyd_hose', hoseGeo, matRubber)));
    hoseGeo.dispose();

    // Standard Pipe Port Flanges (port_a & port_b)
    const flangeGeo = makeLatheProfile([[0.06 * S, 0], [0.12 * S, 0], [0.12 * S, 0.035 * S], [0.09 * S, 0.035 * S], [0.09 * S, 0.14 * S], [0.06 * S, 0.14 * S]], 12);
    const portA = makeMesh('press_pipe_flange_a', flangeGeo, matIron);
    portA.rotation.z = -Math.PI * 0.5;
    portA.position.set(L.colSpanX + L.colW * 0.46, L.bedTopY + 0.34 * S, -0.14 * S);
    animGroup.add(portA);

    const portB = makeMesh('press_pipe_flange_b', flangeGeo, matIron);
    portB.rotation.z = Math.PI * 0.5;
    portB.position.set(L.tankX - L.rTank * 0.88, L.bedTopY + 0.34 * S, -0.14 * S);
    animGroup.add(portB);
    flangeGeo.dispose();

    // 9. Optional Safety Cage Guards & Operator Control Pedestal (`hasSafetyCage` Structure Knob)
    if (L.hasSafetyCage) {
        const postGeo = makeRoundedBox(0.048 * S, 0.82 * S, 0.048 * S, 0.01 * S, 1, 2.5);
        const railGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.52 * S, 0.008 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const guardX = sx * (L.colSpanX - L.colW * 0.5 - 0.03 * S);
            const curtainPost = makeMesh(`press_light_curtain_${tag}`, postGeo, matBody);
            curtainPost.position.set(guardX, L.bedTopY + 0.44 * S, L.colD * 0.5 + 0.04 * S);
            animGroup.add(curtainPost);

            const ledStrip = makeMesh(`press_curtain_led_${tag}`, makeRoundedBox(0.018 * S, 0.64 * S, 0.018 * S, 0.004 * S, 1, 2.4), matGlow, false);
            ledStrip.position.set(guardX, L.bedTopY + 0.44 * S, L.colD * 0.5 + 0.068 * S);
            animGroup.add(ledStrip);

            const sideRail = makeMesh(`press_safety_rail_${tag}`, railGeo, matIron);
            sideRail.position.set(sx * (L.plinthW * 0.45), L.bedTopY + 0.42 * S, 0.06 * S);
            animGroup.add(sideRail);
        }
        postGeo.dispose();
        railGeo.dispose();

        // Operator Control Console Pedestal (Front-Right Asymmetric Focal Detail)
        const pedX = -L.colSpanX - 0.34 * S;
        const pedZ = 0.42 * S;
        const pedPost = markNamedPart(makeMesh('press_ctrl_post', makeRoundedBox(0.11 * S, 0.86 * S, 0.11 * S, 0.018 * S, 1, L.smooth), matIron));
        pedPost.position.set(pedX, L.plinthH + 0.42 * S, pedZ);
        animGroup.add(pedPost);

        const ctrlBox = markNamedPart(makeMesh('press_ctrl_console', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.28 * S, 0.22 * S, 0.022 * S, 2, L.smooth)), matBody));
        ctrlBox.position.set(pedX, L.plinthH + 0.92 * S, pedZ);
        animGroup.add(ctrlBox);

        mountSurfaceDecal('press_ctrl_screen_decal', ctrlBox, matScreen, [0.26 * S, 0.18 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const eStopBtn = makeMesh('press_estop_button', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.03 * S], [0.044 * S, 0.036 * S], [0.044 * S, 0.056 * S], [0, 0.058 * S]], 12), matValveY);
        eStopBtn.position.set(pedX + 0.10 * S, L.plinthH + 1.05 * S, pedZ);
        animGroup.add(eStopBtn);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.colSpanX + L.colW * 0.46 + 0.14 * S, L.bedTopY + 0.34 * S, -0.14 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.tankX - L.rTank * 0.88 - 0.14 * S, L.bedTopY + 0.34 * S, -0.14 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('workpiece_slot', animGroup, [0, L.anvilTopY, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinth, bedPlate], { name: 'col_press_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([crown, hydBarrel], { name: 'col_press_crown', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(animGroup, { name: 'col_press_envelope', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}