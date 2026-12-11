// Asset: mech_repair_gantry_scaffold | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Open-Bay Mech Gantry
// Knobs: colorway, accentColor, catwalkTiers, hasWeldingArm, nightMode, scale

export const meta = {
    id: 'mech_repair_gantry_scaffold',
    name: 'Mech Repair Gantry Scaffold',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'overhead_hoist', 'articulated_service_arm', 'pipe_ports'],
    sceneTags: ['mech', 'gantry', 'scaffold', 'repair_bay', 'crane', 'machinery', 'factory', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'naval_steel', 'mecha_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        catwalkTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasWeldingArm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Amber Bay',
            values: { colorway: 'hazard_amber', accentColor: '', catwalkTiers: 2, hasWeldingArm: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Single-Tier Rig',
            values: { colorway: 'naval_steel', accentColor: '', catwalkTiers: 1, hasWeldingArm: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Titan 3-Tier Gantry',
            values: { colorway: 'mecha_white', accentColor: '', catwalkTiers: 3, hasWeldingArm: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Diagnostic',
            values: { colorway: 'hazard_amber', accentColor: '#00E5FF', catwalkTiers: 2, hasWeldingArm: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean Overhead Hoist',
            values: { colorway: 'naval_steel', accentColor: '#FF9E2C', catwalkTiers: 2, hasWeldingArm: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'heavy_combat_mech_frame',
        'hydraulic_mech_lift_platform',
        'modular_hangar_power_conduit',
        'industrial_parts_supply_crate'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'naval_steel', 'mecha_white'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const catwalkTiers = clampInt(options.catwalkTiers, 1, 3, 2);
    const hasWeldingArm = options.hasWeldingArm !== undefined ? Boolean(options.hasWeldingArm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, catwalkTiers, hasWeldingArm, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hazard_amber: {
            primary: '#D98E2B',
            frame: '#3A414A',
            base: '#2B3038',
            gear: '#D4A24C',
            chrome: '#C8D4E0',
            glow: '#FF9E2C'
        },
        naval_steel: {
            primary: '#4E657A',
            frame: '#2E3640',
            base: '#232830',
            gear: '#B8C4D0',
            chrome: '#DCE4EC',
            glow: '#00E5FF'
        },
        mecha_white: {
            primary: '#D8DEE6',
            frame: '#3B4452',
            base: '#282E36',
            gear: '#C89B42',
            chrome: '#E2EAF2',
            glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 1.15 * S;
    const baseH = 0.20 * S;
    const gantryH = baseH + catwalkTiers * tierH + 0.86 * S;

    const L = strictLayout({
        S,
        catwalkTiers,
        baseW: 4.10 * S,
        baseH,
        baseD: 3.10 * S,
        colX: 1.56 * S,
        colZ: 1.04 * S,
        colW: 0.24 * S,
        tierH,
        gantryH,
        bridgeH: 0.34 * S,
        bridgeD: 0.20 * S,
        bridgeZ: 0.44 * S,
        deckW: 0.56 * S,
        deckH: 0.08 * S,
        railH: 0.44 * S,
        rGear: 0.30 * S,
        rDrum: 0.16 * S,
        rPipe: 0.11 * S,
        rGauge: 0.11 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matBase = makeMat('mat_gantry_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'stone'
    });
    const matPrimary = makeMat('mat_gantry_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.44,
        metalness: 0.24,
        hdrMetalness: 0.52,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_gantry_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.52,
        metalness: 0.42,
        hdrMetalness: 0.74,
        microKind: 'metal'
    });
    const matGear = makeMat('mat_gantry_gear', 'metal_hardware', {
        color: pal.gear,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matDrum = makeMat('mat_gantry_drum', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_gantry_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_gantry_glass', 'glass_clear', {
        color: '#9ADCF8',
        roughness: 0.10,
        metalness: 0.15,
        transparent: true,
        opacity: 0.45,
        depthWrite: false
    });
    const matGlow = makeMat('mat_gantry_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_gantry_bay_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A12E';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 20, 0);
            ctx2d.lineTo(i - 10, 34);
            ctx2d.lineTo(i - 30, 34);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(i, h - 34);
            ctx2d.lineTo(i + 20, h - 34);
            ctx2d.lineTo(i - 10, h);
            ctx2d.lineTo(i - 30, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BAY 04', w * 0.5, h * 0.42, w * 0.86);
        ctx2d.fillStyle = '#E6A12E';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('MECH SERVICE GANTRY', w * 0.5, h * 0.72, w * 0.88);
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.12 });

    const matGaugeDecal = makeCanvasDecal('mat_gantry_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let a = 0; a < 9; a++) {
            const rad = (-210 + a * 30) * (Math.PI / 180);
            ctx2d.strokeStyle = a >= 7 ? '#FF4D4D' : '#B8C4D0';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(rad) * w * 0.30, h * 0.5 + Math.sin(rad) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(rad) * w * 0.39, h * 0.5 + Math.sin(rad) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_gantry_console_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1720';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('GANTRY DIAGNOSTIC', 22, 46, w - 44);
        ctx2d.fillStyle = '#3FB950';
        for (let b = 0; b < 5; b++) {
            const bh = 28 + ((b * 23) % 72);
            ctx2d.fillRect(26 + b * 36, h - 26 - bh, 24, bh);
        }
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('HYD: 94%', 216, 110, w - 230);
        ctx2d.fillText('HOIST: OK', 216, 148, w - 230);
        ctx2d.fillText('LOCK: ON', 216, 186, w - 230);
    }, {
        width: 384,
        height: 256,
        transparent: false,
        roughness: 0.16,
        dayEmissive: '#00E5FF',
        dayEmissiveIntensity: 0.32,
        nightEmissive: '#00E5FF',
        nightEmissiveIntensity: 1.30
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gantry_primary) matByName.mat_gantry_primary.color.set(p.primary);
        if (matByName.mat_gantry_frame) matByName.mat_gantry_frame.color.set(p.frame);
        if (matByName.mat_gantry_base) matByName.mat_gantry_base.color.set(p.base);
        if (matByName.mat_gantry_gear) matByName.mat_gantry_gear.color.set(p.gear);
        if (matByName.mat_gantry_drum) matByName.mat_gantry_drum.color.set(p.chrome);
        if (matByName.mat_gantry_chrome) matByName.mat_gantry_chrome.color.set(p.chrome);
        if (matByName.mat_gantry_beacon) {
            matByName.mat_gantry_beacon.color.set(g);
            setDayEmissive(matByName.mat_gantry_beacon, g, 0.28);
            setNightEmissive(matByName.mat_gantry_beacon, g, 1.55);
        }
        if (matByName.mat_gantry_gauge) {
            setDayEmissive(matByName.mat_gantry_gauge, g, 0.22);
            setNightEmissive(matByName.mat_gantry_gauge, g, 1.15);
        }
    });

    // ---- 1. Foundation Plinth & Mech Docking Pad ----
    const baseGroup = makeGroup('gantry_base_group');
    animGroup.add(baseGroup);

    const basePlinth = markNamedPart(makeMesh(
        'gantry_concrete_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, L.smooth)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    baseGroup.add(basePlinth);

    const dockPad = markNamedPart(makeMesh(
        'gantry_docking_pad',
        makeRecessedPanel(2.26 * S, 0.07 * S, 2.34 * S, 0.16 * S, 0.035 * S, 0.015 * S, { upAxis: '+y' }),
        matFrame
    ));
    dockPad.position.set(0, L.baseH + 0.025 * S, 0.14 * S);
    baseGroup.add(dockPad);

    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.11 * S, 2.52 * S, 0.024 * S, 2, L.smooth));
    for (const sgn of [-1, 1]) {
        const curb = makeMesh(`gantry_safety_curb_${sgn > 0 ? 'l' : 'r'}`, curbGeo, matPrimary);
        curb.position.set(sgn * 1.24 * S, L.baseH + 0.045 * S, 0.08 * S);
        baseGroup.add(curb);
    }
    curbGeo.dispose();

    // ---- 2. Four Main Structural Towers & Cross-Bracing ----
    const towerLeftGroup = makeGroup('gantry_tower_left_group');
    const towerRightGroup = makeGroup('gantry_tower_right_group');
    const rearWallGroup = makeGroup('gantry_rear_wall_group');
    animGroup.add(towerLeftGroup, towerRightGroup, rearWallGroup);

    const colH = L.gantryH - L.baseH;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colH, L.colW, 0.028 * S, 2, L.smooth));
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW * 1.65, 0.16 * S, L.colW * 1.65, 0.024 * S, 2, L.smooth));
    const boltGeo = makeRoundedBox(0.055 * S, 0.04 * S, 0.055 * S, 0.010 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        const hostTower = sx > 0 ? towerLeftGroup : towerRightGroup;
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * L.colX;
            const cz = sz * L.colZ;

            const foot = makeMesh(`gantry_col_foot_${tag}`, footingGeo, matFrame);
            foot.position.set(cx, L.baseH + 0.07 * S, cz);
            hostTower.add(foot);

            const col = markNamedPart(makeMesh(`gantry_main_column_${tag}`, colGeo, matPrimary));
            col.position.set(cx, L.baseH + colH * 0.5, cz);
            hostTower.add(col);

            for (const bx of [-1, 1]) {
                const bolt = makeMesh(`gantry_foot_bolt_${tag}_${bx > 0 ? 'a' : 'b'}`, boltGeo, matChrome);
                bolt.position.set(cx + bx * L.colW * 0.62, L.baseH + 0.16 * S, cz + sz * L.colW * 0.62);
                hostTower.add(bolt);
            }
        }

        // Side X-Bracing per tier (offset in X by +/-0.024*S to avoid coplanar clipping)
        for (let t = 0; t < L.catwalkTiers; t++) {
            const y0 = L.baseH + t * L.tierH + 0.12 * S;
            const y1 = L.baseH + (t + 1) * L.tierH - 0.06 * S;
            const cx = sx * L.colX;
            const sideTag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(
                `gantry_side_brace_a_${sideTag}_${t + 1}`,
                [cx + sx * 0.024 * S, y0, -L.colZ],
                [cx + sx * 0.024 * S, y1, L.colZ],
                0.036 * S,
                matFrame,
                { embed: 0.02 * S, radialSeg: lodSeg(8, 6), parent: hostTower }
            );
            makeStrutBetween(
                `gantry_side_brace_b_${sideTag}_${t + 1}`,
                [cx - sx * 0.024 * S, y1, -L.colZ],
                [cx - sx * 0.024 * S, y0, L.colZ],
                0.036 * S,
                matFrame,
                { embed: 0.02 * S, radialSeg: lodSeg(8, 6), parent: hostTower }
            );
        }
    }
    colGeo.dispose();
    footingGeo.dispose();
    boltGeo.dispose();

    // Rear wall cross-bracing (-Z)
    for (let t = 0; t < L.catwalkTiers; t++) {
        const y0 = L.baseH + t * L.tierH + 0.14 * S;
        const y1 = L.baseH + (t + 1) * L.tierH - 0.06 * S;
        makeStrutBetween(
            `gantry_rear_brace_a_${t + 1}`,
            [-L.colX, y0, -L.colZ - 0.024 * S],
            [L.colX, y1, -L.colZ - 0.024 * S],
            0.038 * S,
            matFrame,
            { embed: 0.02 * S, radialSeg: lodSeg(8, 6), parent: rearWallGroup }
        );
        makeStrutBetween(
            `gantry_rear_brace_b_${t + 1}`,
            [L.colX, y0, -L.colZ + 0.024 * S],
            [-L.colX, y1, -L.colZ + 0.024 * S],
            0.038 * S,
            matFrame,
            { embed: 0.02 * S, radialSeg: lodSeg(8, 6), parent: rearWallGroup }
        );
    }

    // ---- 3. Multi-Tier Catwalks, Guardrails & Rear Service Bridge ----
    const sideDeckLen = L.colZ * 2 + L.colW * 0.90;
    const rearDeckSpan = L.colX * 2 - L.deckW * 0.92;
    const sideDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, sideDeckLen, 0.016 * S, 1, L.smooth));
    const rearDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearDeckSpan, L.deckH * 0.92, L.deckW * 0.92, 0.016 * S, 1, L.smooth));
    const postGeo = makeRoundedBox(0.038 * S, L.railH, 0.038 * S, 0.008 * S, 1, 2.5);
    const sideRailGeo = makeRoundedBox(0.028 * S, 0.028 * S, sideDeckLen - 0.08 * S, 0.006 * S, 1, 2.5);
    const rearRailGeo = makeRoundedBox(rearDeckSpan - 0.04 * S, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.5);

    for (let t = 1; t <= L.catwalkTiers; t++) {
        const deckY = L.baseH + t * L.tierH;
        for (const sx of [-1, 1]) {
            const hostTower = sx > 0 ? towerLeftGroup : towerRightGroup;
            const sideTag = sx > 0 ? 'l' : 'r';
            const deckX = sx * (L.colX - 0.14 * S);

            const sDeck = markNamedPart(makeMesh(`gantry_catwalk_${sideTag}_t${t}`, sideDeckGeo, matFrame));
            sDeck.position.set(deckX, deckY, 0);
            hostTower.add(sDeck);

            const railX = deckX - sx * (L.deckW * 0.44);
            for (const ry of [0.22 * S, L.railH]) {
                const rail = makeMesh(`gantry_rail_${sideTag}_t${t}_${ry > 0.3 * S ? 'top' : 'mid'}`, sideRailGeo, matPrimary);
                rail.position.set(railX, deckY + ry, 0);
                hostTower.add(rail);
            }
            for (const pz of [-0.96 * S, 0, 0.96 * S]) {
                const post = makeMesh(`gantry_post_${sideTag}_t${t}_${pz > 0 ? 'f' : (pz < 0 ? 'b' : 'm')}`, postGeo, matFrame);
                post.position.set(railX, deckY + L.railH * 0.5, pz);
                hostTower.add(post);
            }
        }

        const rDeck = makeMesh(`gantry_rear_bridge_t${t}`, rearDeckGeo, matFrame);
        rDeck.position.set(0, deckY - 0.004 * S, -L.colZ + 0.08 * S);
        rearWallGroup.add(rDeck);

        const rRail = makeMesh(`gantry_rear_rail_t${t}`, rearRailGeo, matPrimary);
        rRail.position.set(0, deckY + L.railH, -L.colZ + 0.08 * S + L.deckW * 0.40);
        rearWallGroup.add(rRail);
    }
    sideDeckGeo.dispose();
    rearDeckGeo.dispose();
    postGeo.dispose();
    sideRailGeo.dispose();
    rearRailGeo.dispose();

    // ---- 4. Overhead Twin-Girder Bridge Crane, Sliding Trolley & Rotary Winch ----
    const bridgeGroup = makeGroup('gantry_bridge_group');
    animGroup.add(bridgeGroup);

    const endTruckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW * 1.35, L.bridgeH * 1.06, L.colZ * 2 + 0.46 * S, 0.028 * S, 2, L.smooth));
    for (const sx of [-1, 1]) {
        const truck = markNamedPart(makeMesh(`gantry_end_truck_${sx > 0 ? 'l' : 'r'}`, endTruckGeo, matFrame));
        truck.position.set(sx * L.colX, L.gantryH + L.bridgeH * 0.36, 0);
        bridgeGroup.add(truck);
    }
    endTruckGeo.dispose();

    const girderSpan = L.colX * 2 + 0.62 * S;
    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(girderSpan, L.bridgeH, L.bridgeD, 0.026 * S, 2, L.smooth));
    const railStripGeo = makeRoundedBox(girderSpan - 0.36 * S, 0.045 * S, 0.065 * S, 0.008 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const girder = markNamedPart(makeMesh(`gantry_bridge_girder_${sz > 0 ? 'f' : 'b'}`, girderGeo, matPrimary));
        girder.position.set(0, L.gantryH + L.bridgeH * 0.42, sz * L.bridgeZ);
        bridgeGroup.add(girder);

        const trackRail = makeMesh(`gantry_trolley_rail_${sz > 0 ? 'f' : 'b'}`, railStripGeo, matChrome);
        trackRail.position.set(0, L.gantryH + L.bridgeH * 0.94, sz * L.bridgeZ);
        bridgeGroup.add(trackRail);
    }
    girderGeo.dispose();
    railStripGeo.dispose();

    // Overhead bay sign plaque mounted on front face of front girder (+Z)
    const signPlaque = markNamedPart(makeMesh(
        'gantry_bay_sign_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.56 * S, 0.08 * S, 0.016 * S, 1, L.smooth)),
        matFrame
    ));
    signPlaque.position.set(0, L.gantryH + L.bridgeH * 0.55, L.bridgeZ + L.bridgeD * 0.5 + 0.03 * S);
    bridgeGroup.add(signPlaque);
    mountSurfaceDecal('gantry_bay_sign_decal', signPlaque, matSignDecal, [1.26 * S, 0.48 * S], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        parent: bridgeGroup
    });

    // Sliding overhead trolley carriage (prismatic X)
    const trolleyPivot = markNamedPart(mountPivotAtLocal('trolley_pivot', bridgeGroup, [0, L.gantryH + L.bridgeH * 0.42, 0], {
        role: 'trolley_slide',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: [-0.95 * S, 0.95 * S] }
    }));

    const trolleyBody = markNamedPart(makeMesh(
        'gantry_trolley_carriage',
        bakeConvexEdgeHighlight(makeRoundedBox(0.82 * S, 0.30 * S, L.bridgeZ * 2 + 0.24 * S, 0.03 * S, 2, L.smooth)),
        matFrame
    ));
    trolleyBody.position.set(0, 0.22 * S, 0);
    trolleyPivot.add(trolleyBody);

    const motorHousing = makeMesh(
        'gantry_hoist_motor',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.32 * S, 0.36 * S, 0.03 * S, 2, L.smooth)),
        matPrimary
    );
    motorHousing.position.set(-0.22 * S, 0.46 * S, -0.14 * S);
    trolleyPivot.add(motorHousing);

    // Continuous Rotary Drive Gear (gear_pivot, radial_z AO, centered at local [0,0,0])
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', trolleyPivot, [-0.22 * S, 0.46 * S, 0.14 * S], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rGear, L.rGear * 0.80, 0.46),
        0.10 * S,
        0.012 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('gantry_winch_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.07 * S], [0.09 * S, -0.07 * S], [0.09 * S, 0.07 * S], [0, 0.07 * S]], lodSeg(12, 8));
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('gantry_winch_gear_hub', gearHubGeo, matFrame));
    gearHubGeo.dispose();

    // Continuous Rotary Winch Cable Drum (rotor_pivot, radial_x AO, centered at local [0,0,0])
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', trolleyPivot, [0.16 * S, 0.02 * S, 0], {
        role: 'winch_drum',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const drumGeo = makeLatheProfile([
        [0, -0.24 * S],
        [L.rDrum * 1.24, -0.24 * S],
        [L.rDrum * 1.24, -0.19 * S],
        [L.rDrum, -0.19 * S],
        [L.rDrum, 0.19 * S],
        [L.rDrum * 1.24, 0.19 * S],
        [L.rDrum * 1.24, 0.24 * S],
        [0, 0.24 * S]
    ], lodSeg(14, 10));
    drumGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('gantry_winch_drum', drumGeo, matDrum)));
    drumGeo.dispose();

    // Suspended Crane Hoist Cables & Hook Block
    const cableDrop = 0.72 * S;
    for (const cx of [-0.09 * S, 0.09 * S]) {
        makeStrutBetween(
            `gantry_hoist_cable_${cx > 0 ? 'l' : 'r'}`,
            [0.16 * S + cx, 0.02 * S, 0],
            [0.16 * S + cx, -cableDrop, 0],
            0.016 * S,
            matFrame,
            { embed: 0.02 * S, radialSeg: lodSeg(6, 6), parent: trolleyPivot }
        );
    }
    const hookBlock = markNamedPart(makeMesh(
        'gantry_hoist_hook_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.22 * S, 0.028 * S, 2, L.smooth)),
        matPrimary
    ));
    hookBlock.position.set(0.16 * S, -cableDrop - 0.10 * S, 0);
    trolleyPivot.add(hookBlock);

    const hookPts = [
        [0.03 * S, 0.02 * S],
        [0.03 * S, -0.06 * S],
        [0.10 * S, -0.14 * S],
        [0.09 * S, -0.25 * S],
        [-0.02 * S, -0.29 * S],
        [-0.11 * S, -0.23 * S],
        [-0.10 * S, -0.15 * S],
        [-0.04 * S, -0.16 * S],
        [-0.05 * S, -0.21 * S],
        [0.0, -0.23 * S],
        [0.04 * S, -0.19 * S],
        [0.03 * S, -0.12 * S],
        [-0.03 * S, -0.07 * S],
        [-0.03 * S, 0.02 * S]
    ];
    const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hookPts, 0.06 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    const hookMesh = makeMesh('gantry_crane_hook', hookGeo, matChrome);
    hookMesh.position.set(0.16 * S, -cableDrop - 0.20 * S, 0);
    trolleyPivot.add(hookMesh);
    hookGeo.dispose();

    // ---- 5. Asymmetric Left Hydraulic Power Pack, Control Console & Pipe Ports ----
    const powerPack = markNamedPart(makeMesh(
        'gantry_hydraulic_power_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.96 * S, 1.12 * S, 0.036 * S, 2, L.smooth)),
        matFrame
    ));
    powerPack.position.set(L.colX + 0.38 * S, L.baseH + 0.48 * S, -0.22 * S);
    towerLeftGroup.add(powerPack);

    const louverPanel = makeMesh(
        'gantry_power_louver',
        makeRecessedPanel(0.08 * S, 0.56 * S, 0.68 * S, 0.06 * S, 0.032 * S, 0.010 * S, { upAxis: '+x' }),
        matPrimary
    );
    louverPanel.position.set(L.colX + 0.69 * S, L.baseH + 0.46 * S, -0.22 * S);
    towerLeftGroup.add(louverPanel);

    // Twin Pipe Flanges (port_a, port_b) on outer +X hydraulic manifold
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [L.rPipe * 1.45, 0],
        [L.rPipe * 1.45, 0.045 * S],
        [L.rPipe, 0.045 * S],
        [L.rPipe, 0.22 * S],
        [0, 0.22 * S]
    ], lodSeg(12, 8));
    for (const [idx, pz] of [-0.52 * S, 0.08 * S].entries()) {
        const port = makeMesh(`gantry_pipe_flange_${idx + 1}`, flangeGeo, matChrome);
        port.rotation.z = -Math.PI * 0.5;
        port.position.set(L.colX + 0.66 * S, L.baseH + 0.72 * S, pz);
        towerLeftGroup.add(port);
    }
    flangeGeo.dispose();

    // Circular Pressure Gauge with clipCircle decal on front of power pack (+Z)
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.12, 0],
        [L.rGauge * 1.12, 0.07 * S],
        [0, 0.07 * S]
    ], lodSeg(14, 10));
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = makeMesh('gantry_pressure_gauge_body', gaugeBodyGeo, matGear);
    gaugeBody.position.set(L.colX + 0.38 * S, L.baseH + 0.74 * S, 0.33 * S);
    towerLeftGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    mountSurfaceDecal('gantry_pressure_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.92, L.rGauge * 1.92], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: towerLeftGroup
    });

    // Front-Left Diagnostic Control Console
    const consolePedestal = markNamedPart(makeMesh(
        'gantry_control_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.94 * S, 0.44 * S, 0.032 * S, 2, L.smooth)),
        matFrame
    ));
    consolePedestal.position.set(L.colX + 0.36 * S, L.baseH + 0.46 * S, 0.88 * S);
    towerLeftGroup.add(consolePedestal);

    const screenBezel = makeMesh(
        'gantry_console_screen_bezel',
        makeRecessedPanel(0.46 * S, 0.34 * S, 0.08 * S, 0.036 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }),
        matPrimary
    );
    screenBezel.position.set(L.colX + 0.36 * S, L.baseH + 0.72 * S, 1.10 * S);
    towerLeftGroup.add(screenBezel);
    mountSurfaceDecal('gantry_console_screen', screenBezel, matScreenDecal, [0.36 * S, 0.25 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.018 * S,
        surfaceOffset: 0.004 * S,
        parent: towerLeftGroup
    });

    // ---- 6. Asymmetric Right Access Ladder & Rotating Top Warning Beacon ----
    const ladderH = L.baseH + L.catwalkTiers * L.tierH + 0.22 * S;
    const ladderX = -L.colX - 0.26 * S;
    for (const lz of [-0.18 * S, 0.18 * S]) {
        makeStrutBetween(
            `gantry_ladder_rail_${lz > 0 ? 'f' : 'b'}`,
            [ladderX, L.baseH, lz],
            [ladderX, ladderH, lz],
            0.022 * S,
            matPrimary,
            { embed: 0.02 * S, radialSeg: lodSeg(6, 6), parent: towerRightGroup }
        );
    }
    const rungCount = Math.max(5, Math.round((ladderH - L.baseH) / (0.30 * S)));
    for (let r = 1; r <= rungCount; r++) {
        const ry = L.baseH + r * ((ladderH - L.baseH) / (rungCount + 1));
        makeStrutBetween(
            `gantry_ladder_rung_${r}`,
            [ladderX, ry, -0.18 * S],
            [ladderX, ry, 0.18 * S],
            0.015 * S,
            matChrome,
            { embed: 0.015 * S, radialSeg: lodSeg(6, 6), parent: towerRightGroup }
        );
    }

    // Rotating Warning Beacon Mast on Top-Right End Truck
    const beaconBase = makeMesh(
        'gantry_beacon_pedestal',
        makeLatheProfile([[0, 0], [0.13 * S, 0], [0.11 * S, 0.12 * S], [0.08 * S, 0.16 * S], [0, 0.16 * S]], lodSeg(12, 8)),
        matFrame
    );
    beaconBase.position.set(-L.colX, L.gantryH + L.bridgeH * 0.88, L.colZ * 0.72);
    bridgeGroup.add(beaconBase);

    const beaconRotorPivot = markNamedPart(mountPivotAtLocal(
        'beacon_rotor_pivot',
        bridgeGroup,
        [-L.colX, L.gantryH + L.bridgeH * 0.88 + 0.22 * S, L.colZ * 0.72],
        {
            role: 'warning_beacon',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }
    ));
    const reflector = makeMesh('gantry_beacon_reflector', makeRoundedBox(0.08 * S, 0.11 * S, 0.05 * S, 0.012 * S, 1, 2.4), matGlow, false);
    beaconRotorPivot.add(reflector);

    const beaconDome = makeMesh(
        'gantry_beacon_dome',
        makeLatheProfile([[0, -0.07 * S], [0.085 * S, -0.07 * S], [0.085 * S, 0.05 * S], [0.055 * S, 0.10 * S], [0, 0.11 * S]], lodSeg(12, 8)),
        matGlass,
        false
    );
    beaconDome.position.set(-L.colX, L.gantryH + L.bridgeH * 0.88 + 0.22 * S, L.colZ * 0.72);
    bridgeGroup.add(beaconDome);

    // Bay Floodlights under Front Bridge Girder
    const lampHousingGeo = makeRoundedBox(0.24 * S, 0.12 * S, 0.16 * S, 0.02 * S, 1, 2.5);
    const lampLensGeo = makeRoundedBox(0.18 * S, 0.05 * S, 0.10 * S, 0.01 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const lx = sx * 0.86 * S;
        const ly = L.gantryH + L.bridgeH * 0.02;
        const lz = L.bridgeZ;
        const lamp = makeMesh(`gantry_bay_floodlight_${sx > 0 ? 'l' : 'r'}`, lampHousingGeo, matFrame);
        lamp.position.set(lx, ly, lz);
        const lens = makeMesh(`gantry_bay_floodlens_${sx > 0 ? 'l' : 'r'}`, lampLensGeo, matGlow, false);
        lens.position.set(lx, ly - 0.05 * S, lz);
        bridgeGroup.add(lamp, lens);
    }
    lampHousingGeo.dispose();
    lampLensGeo.dispose();

    // ---- 7. Optional Articulated Multi-Link Robotic Welding Arm + Telescoping Piston ----
    let clawTipHost = hookBlock;
    let clawTipPos = [0, -0.32 * S, 0];

    if (hasWeldingArm) {
        const armBaseY = L.baseH + Math.min(L.catwalkTiers, 2) * L.tierH - 0.34 * S;
        const armShoulderPivot = markNamedPart(mountPivotAtLocal(
            'arm_shoulder_pivot',
            towerLeftGroup,
            [L.colX - 0.16 * S, armBaseY, -L.colZ + 0.26 * S],
            {
                role: 'robot_shoulder_yaw',
                order: 'YXZ',
                axes: ['y'],
                limitsDeg: { y: [-65, 65] }
            }
        ));
        const shoulderOffset = makeOffsetGroup(armShoulderPivot, 'arm_shoulder_offset', { rot: [0, -0.45, 0] });

        const turretBase = makeMesh(
            'gantry_arm_turret_base',
            makeLatheProfile([[0, -0.10 * S], [0.18 * S, -0.10 * S], [0.18 * S, 0.12 * S], [0, 0.12 * S]], lodSeg(12, 8)),
            matFrame
        );
        shoulderOffset.add(turretBase);

        const armUpperPivot = markNamedPart(mountPivotAtLocal(
            'arm_upper_pivot',
            shoulderOffset,
            [0, 0.10 * S, 0.08 * S],
            {
                role: 'robot_upper_pitch',
                order: 'XYZ',
                axes: ['x'],
                limitsDeg: { x: [-40, 45] }
            }
        ));
        const upperOffset = makeOffsetGroup(armUpperPivot, 'arm_upper_offset', { rot: [-0.28, 0, 0] });

        const upperLen = 0.86 * S;
        const upperBeam = markNamedPart(makeMesh(
            'gantry_arm_upper_boom',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, upperLen, 0.024 * S, 2, L.smooth)),
            matPrimary
        ));
        upperBeam.position.set(0, 0, upperLen * 0.5);
        upperOffset.add(upperBeam);

        // Coupled hydraulic actuator bridging shoulderOffset -> upperOffset
        buildTelescopingPiston(
            'welding_arm_piston',
            shoulderOffset,
            [0, -0.04 * S, 0.14 * S],
            upperOffset,
            [0, -0.07 * S, upperLen * 0.56],
            [0.036 * S, 0.022 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 0.45 }
        );

        const armElbowPivot = markNamedPart(mountPivotAtLocal(
            'arm_elbow_pivot',
            upperOffset,
            [0, 0, upperLen],
            {
                role: 'robot_elbow_pitch',
                order: 'XYZ',
                axes: ['x'],
                limitsDeg: { x: [-55, 65] }
            }
        ));
        const elbowOffset = makeOffsetGroup(armElbowPivot, 'arm_elbow_offset', { rot: [0.48, 0, 0] });

        const elbowDrum = makeMesh(
            'gantry_arm_elbow_joint',
            makeLatheProfile([[0, -0.10 * S], [0.10 * S, -0.10 * S], [0.10 * S, 0.10 * S], [0, 0.10 * S]], lodSeg(10, 8)),
            matGear
        );
        elbowDrum.rotation.z = Math.PI * 0.5;
        elbowOffset.add(elbowDrum);

        const forearmLen = 0.72 * S;
        const forearmBeam = markNamedPart(makeMesh(
            'gantry_arm_forearm',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, forearmLen, 0.020 * S, 2, L.smooth)),
            matFrame
        ));
        forearmBeam.position.set(0, 0, forearmLen * 0.5);
        elbowOffset.add(forearmBeam);

        const armWristPivot = markNamedPart(mountPivotAtLocal(
            'arm_wrist_pivot',
            elbowOffset,
            [0, 0, forearmLen],
            {
                role: 'robot_wrist_roll',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: { z: [-180, 180] }
            }
        ));
        const torchNozzle = makeMesh(
            'gantry_welding_nozzle',
            makeLatheProfile([
                [0, 0],
                [0.075 * S, 0],
                [0.065 * S, 0.12 * S],
                [0.032 * S, 0.24 * S],
                [0, 0.24 * S]
            ], lodSeg(10, 8)),
            matChrome
        );
        torchNozzle.rotation.x = Math.PI * 0.5;
        armWristPivot.add(torchNozzle);

        const torchTip = makeMesh('gantry_welding_emitter', new THREE.SphereGeometry(0.028 * S, 8, 6), matGlow, false);
        torchTip.position.set(0, 0, 0.25 * S);
        armWristPivot.add(torchTip);

        clawTipHost = armWristPivot;
        clawTipPos = [0, 0, 0.28 * S];
    }

    // ---- 8. Standard Sockets & Open-Bay Analytical Colliders ----
    addSocket('port_a', animGroup, [L.colX + 0.88 * S, L.baseH + 0.72 * S, -0.52 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', animGroup, [L.colX + 0.88 * S, L.baseH + 0.72 * S, 0.08 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('claw_tip', clawTipHost, clawTipPos, [0, 0, 0], {
        accepts: ['vfx_muzzle', 'tool']
    });

    addAutoCollider(baseGroup, { name: 'col_gantry_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(towerLeftGroup, { name: 'col_gantry_tower_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(towerRightGroup, { name: 'col_gantry_tower_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(bridgeGroup, { name: 'col_gantry_bridge', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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