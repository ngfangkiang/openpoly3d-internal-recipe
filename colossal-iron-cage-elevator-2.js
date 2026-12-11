// Asset: colossal_iron_cage_elevator | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Spec: v1.0
// Colossal riveted cast-iron cage elevator with rotary bull-sheave, meshed gear drive, articulated cage gates, optional rear counterweight & side control console.

export const meta = {
    id: 'colossal_iron_cage_elevator',
    name: 'Colossal Iron Cage Elevator',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'vertical_lift', 'pipe_ports', 'interactive_gate'],
    sceneTags: ['elevator', 'cage', 'iron', 'hoist', 'factory', 'industrial', 'steampunk', 'machinery', 'colossal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cast_iron_brass', options: ['cast_iron_brass', 'foundry_hazard', 'mine_patina'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftHeight: { type: 'number', group: 'proportion', default: 5.6, min: 4.4, max: 7.2, step: 0.2 },
        hasCounterweight: { type: 'boolean', group: 'structure', default: true },
        hasSideConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cast Iron & Brass Hoist',
            values: { colorway: 'cast_iron_brass', accentColor: '', shaftHeight: 5.6, hasCounterweight: true, hasSideConsole: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Foundry Shaft',
            values: { colorway: 'foundry_hazard', accentColor: '', shaftHeight: 4.4, hasCounterweight: false, hasSideConsole: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Colossal Mine Tower',
            values: { colorway: 'mine_patina', accentColor: '', shaftHeight: 7.2, hasCounterweight: true, hasSideConsole: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Illuminated',
            values: { colorway: 'cast_iron_brass', accentColor: '#FF9E2C', shaftHeight: 5.8, hasCounterweight: true, hasSideConsole: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Hazard Lift',
            values: { colorway: 'foundry_hazard', accentColor: '#00E5FF', shaftHeight: 5.2, hasCounterweight: true, hasSideConsole: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['steam_winch_hoist_drum', 'industrial_boiler_manifold', 'mine_ore_rail_cart', 'riveted_steel_catwalk_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cast_iron_brass', 'foundry_hazard', 'mine_patina'], 'cast_iron_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftHeightRaw = clamp(options.shaftHeight, 4.4, 7.2, 5.6);
    const hasCounterweight = options.hasCounterweight !== undefined ? Boolean(options.hasCounterweight) : true;
    const hasSideConsole = options.hasSideConsole !== undefined ? Boolean(options.hasSideConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        colorway, accentColor, shaftHeight: shaftHeightRaw,
        hasCounterweight, hasSideConsole, nightMode, scale: S
    });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cast_iron_brass: {
            iron: '#363D46', frame: '#4B5460', brass: '#D4A24C', steel: '#A8B6C4',
            base: '#282C34', hazard: '#D98E2B', glow: '#FF9E2C'
        },
        foundry_hazard: {
            iron: '#2F343C', frame: '#505864', brass: '#D89B28', steel: '#BCC7D4',
            base: '#22262E', hazard: '#E5A823', glow: '#00E5FF'
        },
        mine_patina: {
            iron: '#344140', frame: '#4C5E5A', brass: '#C79652', steel: '#9FB0B8',
            base: '#2A2D2B', hazard: '#C87832', glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cast_iron_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftH = shaftHeightRaw * S;
    const plinthH = 0.28 * S;
    const crownY = plinthH + shaftH;
    const cageW = 2.06 * S;
    const cageD = 1.70 * S;
    const cageH = 2.34 * S;
    const cageBaseY = plinthH + 0.16 * S;
    const rSheave = 0.76 * S;
    const rGear = 0.56 * S;
    const sheaveY = crownY + 0.24 * S + 0.96 * S;
    const travelH = Math.max(1.2 * S, shaftH - cageH - 0.55 * S);

    const L = strictLayout({
        S,
        shaftH,
        plinthH,
        baseW: 3.16 * S,
        baseD: 2.74 * S,
        colX: 1.24 * S,
        colZ: 1.02 * S,
        colW: 0.22 * S,
        crownY,
        crownW: 3.06 * S,
        crownD: 2.58 * S,
        crownH: 0.22 * S,
        cageW,
        cageD,
        cageH,
        cageFloorH: 0.16 * S,
        cageBaseY,
        travelH,
        rSheave,
        rGear,
        sheaveY,
        gearX: 0.88 * S,
        rCable: 0.026 * S,
        rBar: 0.024 * S,
        bayCount: Math.max(2, Math.round(shaftHeightRaw / 1.8)),
        hasCounterweight,
        hasSideConsole,
        cwZ: -1.02 * S - 0.36 * S,
        consoleX: -1.58 * S - 0.44 * S
    });

    const matConcrete = makeMat('mat_elev_concrete', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_elev_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_elev_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matBrass = makeMat('mat_elev_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotaryBrass = makeMat('mat_elev_rotary_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotaryIron = makeMat('mat_elev_rotary_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_elev_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_elev_glass', 'glass_clear', {
        color: '#CFE8F7', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_elev_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matNameplate = makeCanvasDecal('mat_elev_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8D5B0';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HOIST NO. 04 · MAX 12T', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 128, roughness: 0.38, metalness: 0.25 });

    const matHazardStrip = makeCanvasDecal('mat_elev_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, h);
            ctx2d.lineTo(i * 64 + 30, h);
            ctx2d.lineTo(i * 64 + 62, 0);
            ctx2d.lineTo(i * 64 + 32, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 512, height: 96, roughness: 0.65, metalness: 0.05 });

    const matDial = makeCanvasDecal('mat_elev_floor_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161A20';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#C8D4E0';
        ctx2d.lineWidth = 4;
        for (let i = 0; i < 8; i++) {
            const a = -Math.PI * 0.85 + (i / 7) * Math.PI * 1.7;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * w * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.40, h * 0.5 + Math.sin(a) * w * 0.40);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cast_iron_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elev_concrete) matByName.mat_elev_concrete.color.set(p.base);
        if (matByName.mat_elev_iron) matByName.mat_elev_iron.color.set(p.iron);
        if (matByName.mat_elev_rotary_iron) matByName.mat_elev_rotary_iron.color.set(p.iron);
        if (matByName.mat_elev_frame) matByName.mat_elev_frame.color.set(p.frame);
        if (matByName.mat_elev_brass) matByName.mat_elev_brass.color.set(p.brass);
        if (matByName.mat_elev_rotary_brass) matByName.mat_elev_rotary_brass.color.set(p.brass);
        if (matByName.mat_elev_steel) matByName.mat_elev_steel.color.set(p.steel);
        if (matByName.mat_elev_beacon) {
            matByName.mat_elev_beacon.color.set(g);
            setDayEmissive(matByName.mat_elev_beacon, g, 0.32);
            setNightEmissive(matByName.mat_elev_beacon, g, 1.55);
        }
        if (matByName.mat_elev_floor_dial) {
            setDayEmissive(matByName.mat_elev_floor_dial, g, 0.20);
            setNightEmissive(matByName.mat_elev_floor_dial, g, 1.15);
        }
    });

    // ---- 1. FOUNDATION PLINTH, LANDING RAMP & PIT BUFFERS ----
    const baseGroup = makeGroup('elev_base_group');
    animGroup.add(baseGroup);

    const plinth = markNamedPart(makeMesh(
        'elev_foundation_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.035 * S, 2, 2.5)),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinth);

    const deckPlate = makeMesh(
        'elev_pit_deck_plate',
        makeRoundedBox(L.baseW - 0.18 * S, 0.045 * S, L.baseD - 0.18 * S, 0.012 * S, 1, 2.6),
        matIron
    );
    deckPlate.position.set(0, L.plinthH + 0.02 * S, 0);
    baseGroup.add(deckPlate);

    const rampProfile = [
        [0, 0], [0.46 * S, 0], [0.46 * S, 0.04 * S], [0.02 * S, L.plinthH], [0, L.plinthH]
    ];
    const rampGeo = makeBeveledExtrude(rampProfile, L.cageW + 0.28 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 });
    const frontRamp = markNamedPart(makeMesh('elev_loading_ramp', rampGeo, matFrame));
    frontRamp.position.set(0, 0, L.baseD * 0.5 - 0.03 * S);
    baseGroup.add(frontRamp);
    rampGeo.dispose();

    const hazardBeam = makeMesh(
        'elev_front_hazard_beam',
        makeRoundedBox(L.cageW + 0.36 * S, 0.14 * S, 0.06 * S, 0.012 * S, 1, 2.6),
        matIron
    );
    hazardBeam.position.set(0, L.plinthH * 0.55, L.baseD * 0.5 + 0.01 * S);
    baseGroup.add(hazardBeam);
    mountSurfaceDecal('elev_hazard_decal', hazardBeam, matHazardStrip, [L.cageW + 0.24 * S, 0.10 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: baseGroup
    });

    const bufferGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.05 * S], [0.10 * S, 0.07 * S],
        [0.11 * S, 0.11 * S], [0.09 * S, 0.14 * S], [0.12 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const buf = makeMesh(`elev_pit_buffer_${sx > 0 ? 'l' : 'r'}`, bufferGeo, matBrass);
        buf.position.set(sx * 0.56 * S, L.plinthH + 0.02 * S, 0);
        baseGroup.add(buf);
    }
    bufferGeo.dispose();

    // ---- 2. COLOSSAL 4-CORNER IRON GANTRY TOWER ----
    const towerGroup = makeGroup('elev_tower_group');
    animGroup.add(towerGroup);

    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.shaftH + 0.08 * S, L.colW, 0.022 * S, 2, 2.6));
    const footPadGeo = makeRoundedBox(L.colW + 0.16 * S, 0.14 * S, L.colW + 0.16 * S, 0.018 * S, 1, 2.5);
    const midCollarGeo = makeRoundedBox(L.colW + 0.08 * S, 0.12 * S, L.colW + 0.08 * S, 0.014 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.048 * S, 0.042 * S, 0.048 * S, 0.010 * S, 1, 2.6);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const col = makeMesh(`elev_column_${tag}`, colGeo, matIron);
            col.position.set(sx * L.colX, L.plinthH + L.shaftH * 0.5, sz * L.colZ);
            towerGroup.add(col);

            const foot = makeMesh(`elev_col_foot_${tag}`, footPadGeo, matFrame);
            foot.position.set(sx * L.colX, L.plinthH + 0.07 * S, sz * L.colZ);
            towerGroup.add(foot);

            const cap = makeMesh(`elev_col_cap_${tag}`, midCollarGeo, matBrass);
            cap.position.set(sx * L.colX, L.crownY - 0.08 * S, sz * L.colZ);
            towerGroup.add(cap);

            const bolt = makeMesh(`elev_anchor_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.colX + 0.12 * S), L.plinthH + 0.15 * S, sz * (L.colZ + 0.12 * S));
            towerGroup.add(bolt);
        }
    }
    colGeo.dispose();
    footPadGeo.dispose();
    midCollarGeo.dispose();
    boltGeo.dispose();

    // Vertical guide rails on inner ±X tower sides
    const guideRailGeo = makeRoundedBox(0.08 * S, L.shaftH, 0.12 * S, 0.012 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`elev_guide_rail_${sx > 0 ? 'l' : 'r'}`, guideRailGeo, matSteel));
        rail.position.set(sx * (L.colX - 0.13 * S), L.plinthH + L.shaftH * 0.5, 0);
        towerGroup.add(rail);
    }
    guideRailGeo.dispose();

    // Segmented horizontal ties & X-bracing on left, right, and rear faces
    const bayH = L.shaftH / L.bayCount;
    const sideTieGeo = makeRoundedBox(0.11 * S, 0.12 * S, L.colZ * 2 - 0.06 * S, 0.014 * S, 1, 2.6);
    const backTieGeo = makeRoundedBox(L.colX * 2 - 0.06 * S, 0.12 * S, 0.11 * S, 0.014 * S, 1, 2.6);
    for (let b = 0; b < L.bayCount; b++) {
        const y0 = L.plinthH + b * bayH + 0.14 * S;
        const y1 = L.plinthH + (b + 1) * bayH - 0.08 * S;
        if (b > 0) {
            const yTie = L.plinthH + b * bayH;
            for (const sx of [-1, 1]) {
                const sTie = makeMesh(`elev_side_tie_${sx > 0 ? 'l' : 'r'}_${b}`, sideTieGeo, matFrame);
                sTie.position.set(sx * L.colX, yTie, 0);
                towerGroup.add(sTie);
            }
            const bTie = makeMesh(`elev_back_tie_${b}`, backTieGeo, matFrame);
            bTie.position.set(0, yTie, -L.colZ);
            towerGroup.add(bTie);
        }
        // X-braces with clean 0.032*S lateral offset so crossing struts never Z-fight
        for (const sx of [-1, 1]) {
            const xOuter = sx * (L.colX + 0.018 * S);
            const xInner = sx * (L.colX - 0.018 * S);
            makeStrutBetween(
                `elev_side_brace_a_${sx > 0 ? 'l' : 'r'}_${b}`,
                [xOuter, y0, -L.colZ + 0.08 * S], [xOuter, y1, L.colZ - 0.08 * S],
                0.030 * S, matIron, { embed: 0.03 * S, radialSeg: 6, parent: towerGroup }
            );
            makeStrutBetween(
                `elev_side_brace_b_${sx > 0 ? 'l' : 'r'}_${b}`,
                [xInner, y0, L.colZ - 0.08 * S], [xInner, y1, -L.colZ + 0.08 * S],
                0.030 * S, matIron, { embed: 0.03 * S, radialSeg: 6, parent: towerGroup }
            );
        }
        makeStrutBetween(
            `elev_back_brace_a_${b}`,
            [-L.colX + 0.08 * S, y0, -L.colZ - 0.018 * S], [L.colX - 0.08 * S, y1, -L.colZ - 0.018 * S],
            0.030 * S, matIron, { embed: 0.03 * S, radialSeg: 6, parent: towerGroup }
        );
        makeStrutBetween(
            `elev_back_brace_b_${b}`,
            [L.colX - 0.08 * S, y0, -L.colZ + 0.018 * S], [-L.colX + 0.08 * S, y1, -L.colZ + 0.018 * S],
            0.030 * S, matIron, { embed: 0.03 * S, radialSeg: 6, parent: towerGroup }
        );
    }
    sideTieGeo.dispose();
    backTieGeo.dispose();

    // Front overhead archway lintel & nameplate
    const frontLintel = markNamedPart(makeMesh(
        'elev_front_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.colX * 2 + 0.24 * S, 0.34 * S, 0.26 * S, 0.025 * S, 2, 2.5)),
        matFrame
    ));
    frontLintel.position.set(0, L.crownY - 0.16 * S, L.colZ);
    towerGroup.add(frontLintel);
    mountSurfaceDecal('elev_lintel_nameplate', frontLintel, matNameplate, [1.46 * S, 0.26 * S], {
        face: '+z', offsetUV: [-0.26 * S, 0], surfaceOffset: 0.006 * S, parent: towerGroup
    });

    // Circular brass floor-indicator dial mounted on front-left of lintel
    const dialHousingGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.055 * S], [0.145 * S, 0.07 * S], [0, 0.07 * S]
    ], 16);
    dialHousingGeo.rotateX(Math.PI * 0.5);
    const dialHousing = markNamedPart(makeMesh('elev_floor_dial_housing', dialHousingGeo, matBrass));
    dialHousing.position.set(0.86 * S, L.crownY - 0.16 * S, L.colZ + 0.12 * S);
    towerGroup.add(dialHousing);
    dialHousingGeo.dispose();
    mountSurfaceDecal('elev_floor_dial_face', dialHousing, matDial, [0.24 * S, 0.24 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: towerGroup
    });

    // ---- 3. CROWN HEADFRAME & ROTARY HOIST MACHINERY ----
    const crownGroup = makeGroup('elev_crown_group');
    animGroup.add(crownGroup);

    const crownDeck = markNamedPart(makeMesh(
        'elev_crown_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.03 * S, 2, 2.5)),
        matIron
    ));
    crownDeck.position.set(0, L.crownY + L.crownH * 0.5, 0);
    crownGroup.add(crownDeck);

    // Top-down safety perimeter railings on crown deck
    const railPostGeo = makeRoundedBox(0.055 * S, 0.44 * S, 0.055 * S, 0.010 * S, 1, 2.6);
    const railXGeo = makeRoundedBox(L.crownW - 0.16 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.6);
    const railZGeo = makeRoundedBox(0.042 * S, 0.042 * S, L.crownD - 0.16 * S, 0.008 * S, 1, 2.6);
    const railBaseY = L.crownY + L.crownH;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`elev_crown_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, railPostGeo, matFrame);
            p.position.set(sx * (L.crownW * 0.5 - 0.10 * S), railBaseY + 0.20 * S, sz * (L.crownD * 0.5 - 0.10 * S));
            crownGroup.add(p);
        }
        const rz = makeMesh(`elev_crown_rail_side_${sx > 0 ? 'l' : 'r'}`, railZGeo, matBrass);
        rz.position.set(sx * (L.crownW * 0.5 - 0.10 * S), railBaseY + 0.39 * S, 0);
        crownGroup.add(rz);
    }
    for (const sz of [-1, 1]) {
        const rx = makeMesh(`elev_crown_rail_end_${sz > 0 ? 'f' : 'b'}`, railXGeo, matBrass);
        rx.position.set(0, railBaseY + 0.39 * S, sz * (L.crownD * 0.5 - 0.10 * S));
        crownGroup.add(rx);
    }
    railPostGeo.dispose();
    railXGeo.dispose();
    railZGeo.dispose();

    // Twin heavy A-frame pillow-block pedestals supporting the hoist axle
    const aFramePts = [
        [-0.74 * S, 0], [0.74 * S, 0], [0.36 * S, 1.06 * S], [0.18 * S, 1.16 * S],
        [-0.18 * S, 1.16 * S], [-0.36 * S, 1.06 * S]
    ];
    const aFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(aFramePts, 0.16 * S, 0.02 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
        const ped = markNamedPart(makeMesh(`elev_sheave_pedestal_${sx > 0 ? 'l' : 'r'}`, aFrameGeo, matFrame));
        ped.position.set(sx * 0.52 * S, railBaseY - 0.02 * S, 0);
        crownGroup.add(ped);
    }
    aFrameGeo.dispose();

    // Main horizontal hoist axle shaft spanning both pedestals and the drive gear
    const axleGeo = makeLatheProfile([
        [0, -0.78 * S], [0.095 * S, -0.78 * S], [0.095 * S, 1.04 * S], [0, 1.04 * S]
    ], 14);
    axleGeo.rotateZ(-Math.PI * 0.5);
    const mainAxle = makeMesh('elev_hoist_axle', axleGeo, matSteel);
    mainAxle.position.set(0, L.sheaveY, 0);
    crownGroup.add(mainAxle);
    axleGeo.dispose();

    // Primary Rotary Bull-Sheave Wheel (rotor_pivot, radial_x AO, centered at [0,0,0])
    const sheavePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', crownGroup, [0, L.sheaveY, 0], {
        role: 'hoist_sheave', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sheaveRimGeo = makeLatheProfile([
        [L.rSheave * 0.80, -0.14 * S], [L.rSheave, -0.14 * S], [L.rSheave, -0.07 * S],
        [L.rSheave * 0.90, -0.03 * S], [L.rSheave * 0.90, 0.03 * S],
        [L.rSheave, 0.07 * S], [L.rSheave, 0.14 * S], [L.rSheave * 0.80, 0.14 * S],
        [L.rSheave * 0.80, -0.14 * S]
    ], 24);
    sheaveRimGeo.rotateZ(-Math.PI * 0.5);
    sheavePivot.add(markNamedPart(makeMesh('elev_bull_sheave_rim', sheaveRimGeo, matRotaryIron)));
    sheaveRimGeo.dispose();

    const sheaveHubGeo = makeLatheProfile([
        [0, -0.18 * S], [0.22 * S, -0.18 * S], [0.22 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    sheaveHubGeo.rotateZ(-Math.PI * 0.5);
    sheavePivot.add(makeMesh('elev_bull_sheave_hub', sheaveHubGeo, matRotaryBrass));
    sheaveHubGeo.dispose();

    const spokeGeo = makeRoundedBox(0.08 * S, L.rSheave * 1.66, 0.09 * S, 0.014 * S, 1, 2.6);
    for (let i = 0; i < 3; i++) {
        const sp = makeMesh(`elev_sheave_spoke_${i + 1}`, spokeGeo, matRotaryBrass);
        sp.rotation.x = (i * Math.PI) / 3;
        sheavePivot.add(sp);
    }
    spokeGeo.dispose();

    // Secondary Meshed Brass Bull Gear (gear_pivot, radial_x AO, centered at [0,0,0])
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', crownGroup, [L.gearX, L.sheaveY, 0], {
        role: 'drive_gear', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(16, L.rGear, L.rGear * 0.80, 0.46),
        0.14 * S, 0.015 * S, { axis: 'x', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('elev_drive_bull_gear', cogGeo, matRotaryBrass)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([
        [0, -0.10 * S], [0.18 * S, -0.10 * S], [0.18 * S, 0.10 * S], [0, 0.10 * S]
    ], 12);
    gearHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('elev_drive_gear_hub', gearHubGeo, matRotaryIron));
    gearHubGeo.dispose();

    // Heavy Hoist Motor Drum & Steam Manifold Ports on Crown Deck (+X side)
    const motorHousing = markNamedPart(makeMesh(
        'elev_hoist_motor_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.58 * S, 0.84 * S, 0.045 * S, 2, 2.5)),
        matIron
    ));
    motorHousing.position.set(0.96 * S, railBaseY + 0.28 * S, -0.58 * S);
    crownGroup.add(motorHousing);

    const finGeo = makeRoundedBox(0.72 * S, 0.036 * S, 0.68 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`elev_motor_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0.96 * S, railBaseY + 0.14 * S + f * 0.14 * S, -0.58 * S);
        crownGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.08 * S, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S],
        [0.12 * S, 0.045 * S], [0.12 * S, 0.22 * S], [0.08 * S, 0.22 * S]
    ], 14);
    const portA = makeMesh('elev_steam_flange_a', flangeGeo, matBrass);
    portA.rotation.z = -Math.PI * 0.5;
    portA.position.set(1.28 * S, railBaseY + 0.34 * S, -0.58 * S);
    const portB = makeMesh('elev_steam_flange_b', flangeGeo, matBrass);
    portB.rotation.x = -Math.PI * 0.5;
    portB.position.set(0.96 * S, railBaseY + 0.34 * S, -0.98 * S);
    crownGroup.add(portA, portB);
    flangeGeo.dispose();

    // Crown Warning Beacon Lantern (Front-Right Corner, Localized Emissive)
    const beaconPed = makeMesh(
        'elev_beacon_pedestal',
        makeLatheProfile([[0.12 * S, 0], [0.12 * S, 0.08 * S], [0.08 * S, 0.18 * S], [0, 0.18 * S]], 12),
        matFrame
    );
    beaconPed.position.set(-1.12 * S, railBaseY + 0.01 * S, 0.94 * S);
    const beaconBulb = markNamedPart(makeMesh('elev_status_beacon', new THREE.SphereGeometry(0.11 * S, 12, 10), matGlow, false));
    beaconBulb.position.set(-1.12 * S, railBaseY + 0.27 * S, 0.94 * S);
    const beaconDome = makeMesh('elev_beacon_glass', new THREE.SphereGeometry(0.145 * S, 12, 10), matGlass, false);
    beaconDome.position.set(-1.12 * S, railBaseY + 0.27 * S, 0.94 * S);
    crownGroup.add(beaconPed, beaconBulb, beaconDome);

    // ---- 4. THE COLOSSAL IRON CAGE (prismatic_slide along Y) ----
    const cagePivot = markNamedPart(mountPivotAtLocal('cage_lift_pivot', animGroup, [0, L.cageBaseY, 0], {
        role: 'elevator_cage', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [0, L.travelH] }, defaultOpenRatio: 0
    }));
    const cageOffset = makeOffsetGroup(cagePivot, 'cage_lift_offset', [0, 0, 0], [0, 0, 0]);

    // Heavy riveted cage floor chassis + recessed tread plate
    const cageFloor = markNamedPart(makeMesh(
        'elev_cage_floor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cageW, L.cageFloorH, L.cageD, 0.025 * S, 2, 2.5)),
        matIron
    ));
    cageFloor.position.set(0, L.cageFloorH * 0.5, 0);
    cageOffset.add(cageFloor);

    const cageTread = makeMesh(
        'elev_cage_tread_deck',
        makeRoundedBox(L.cageW - 0.14 * S, 0.03 * S, L.cageD - 0.14 * S, 0.008 * S, 1, 2.6),
        matFrame
    );
    cageTread.position.set(0, L.cageFloorH + 0.014 * S, 0);
    cageOffset.add(cageTread);

    // Guide shoes gripping the ±X vertical guide rails
    const shoeGeo = makeRoundedBox(0.24 * S, 0.22 * S, 0.20 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sy of [0.16 * S, L.cageH - 0.14 * S]) {
            const shoe = makeMesh(`elev_guide_shoe_${sx > 0 ? 'l' : 'r'}_${sy > S ? 'top' : 'bot'}`, shoeGeo, matBrass);
            shoe.position.set(sx * (L.cageW * 0.5 + 0.06 * S), sy, 0);
            cageOffset.add(shoe);
        }
    }
    shoeGeo.dispose();

    // 4 Cage Corner Posts
    const cagePostGeo = makeRoundedBox(0.11 * S, L.cageH, 0.11 * S, 0.016 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cp = makeMesh(`elev_cage_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cagePostGeo, matIron);
            cp.position.set(sx * (L.cageW * 0.5 - 0.06 * S), L.cageFloorH + L.cageH * 0.5 - 0.04 * S, sz * (L.cageD * 0.5 - 0.06 * S));
            cageOffset.add(cp);
        }
    }
    cagePostGeo.dispose();

    // Mid-height & upper horizontal iron belly bands (stepped slightly outward so bars never Z-fight)
    const sideBandGeo = makeRoundedBox(0.075 * S, 0.10 * S, L.cageD - 0.04 * S, 0.012 * S, 1, 2.6);
    const backBandGeo = makeRoundedBox(L.cageW - 0.04 * S, 0.10 * S, 0.075 * S, 0.012 * S, 1, 2.6);
    for (const yBand of [L.cageFloorH + L.cageH * 0.46, L.cageFloorH + L.cageH - 0.08 * S]) {
        const bTag = yBand > L.cageH * 0.7 ? 'top' : 'mid';
        for (const sx of [-1, 1]) {
            const sb = makeMesh(`elev_cage_band_${sx > 0 ? 'l' : 'r'}_${bTag}`, sideBandGeo, matFrame);
            sb.position.set(sx * (L.cageW * 0.5 - 0.05 * S), yBand, 0);
            cageOffset.add(sb);
        }
        const bb = makeMesh(`elev_cage_band_back_${bTag}`, backBandGeo, matFrame);
        bb.position.set(0, yBand, -(L.cageD * 0.5 - 0.05 * S));
        cageOffset.add(bb);
    }
    sideBandGeo.dispose();
    backBandGeo.dispose();

    // Vertical iron cage bars on Left, Right, and Back walls
    const barGeo = makeLatheProfile([
        [0, 0], [L.rBar, 0], [L.rBar, L.cageH - 0.12 * S], [0, L.cageH - 0.12 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
            const zPos = -L.cageD * 0.34 + i * (L.cageD * 0.68 / 3);
            const bar = makeMesh(`elev_cage_bar_side_${sx > 0 ? 'l' : 'r'}_${i + 1}`, barGeo, matSteel);
            bar.position.set(sx * (L.cageW * 0.5 - 0.06 * S), L.cageFloorH, zPos);
            cageOffset.add(bar);
        }
    }
    for (let i = 0; i < 5; i++) {
        const xPos = -L.cageW * 0.36 + i * (L.cageW * 0.72 / 4);
        const bar = makeMesh(`elev_cage_bar_back_${i + 1}`, barGeo, matSteel);
        bar.position.set(xPos, L.cageFloorH, -(L.cageD * 0.5 - 0.06 * S));
        cageOffset.add(bar);
    }
    barGeo.dispose();

    // Sculpted Arched Cage Roof Canopy & Forged Cable Hitch Beam
    const roofRim = markNamedPart(makeMesh(
        'elev_cage_roof_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cageW + 0.08 * S, 0.14 * S, L.cageD + 0.08 * S, 0.022 * S, 2, 2.5)),
        matIron
    ));
    roofRim.position.set(0, L.cageFloorH + L.cageH, 0);
    cageOffset.add(roofRim);

    const roofArch = makeMesh(
        'elev_cage_roof_dome',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cageW - 0.24 * S, 0.22 * S, L.cageD - 0.24 * S, 0.06 * S, 2, 2.2, 0.78)),
        matFrame
    );
    roofArch.position.set(0, L.cageFloorH + L.cageH + 0.14 * S, 0);
    cageOffset.add(roofArch);

    const hitchBeam = markNamedPart(makeMesh(
        'elev_cable_hitch_beam',
        makeRoundedBox(0.92 * S, 0.18 * S, 0.28 * S, 0.025 * S, 2, 2.5),
        matBrass
    ));
    hitchBeam.position.set(0, L.cageFloorH + L.cageH + 0.30 * S, 0);
    cageOffset.add(hitchBeam);

    // Interior Hanging Cage Lantern
    const lampCord = makeStrutBetween(
        'elev_cage_lamp_cord',
        [0, L.cageFloorH + L.cageH - 0.02 * S, -0.12 * S],
        [0, L.cageFloorH + L.cageH - 0.32 * S, -0.12 * S],
        0.018 * S, matBrass, { embed: 0.02 * S, radialSeg: 6, parent: cageOffset }
    );
    const lampCap = makeMesh(
        'elev_cage_lamp_cap',
        makeLatheProfile([[0.15 * S, 0], [0.12 * S, 0.06 * S], [0.05 * S, 0.10 * S], [0, 0.10 * S]], 10),
        matIron
    );
    lampCap.position.set(0, L.cageFloorH + L.cageH - 0.34 * S, -0.12 * S);
    const lampCore = makeMesh('elev_cage_lamp_core', new THREE.SphereGeometry(0.075 * S, 10, 8), matGlow, false);
    lampCore.position.set(0, L.cageFloorH + L.cageH - 0.39 * S, -0.12 * S);
    cageOffset.add(lampCord, lampCap, lampCore);

    // Articulated Twin Front Iron Cage Gates (gate_l_pivot & gate_r_pivot)
    const gateW = (L.cageW - 0.22 * S) * 0.48;
    const gateH = L.cageH - 0.22 * S;
    const gateRailGeo = makeRoundedBox(gateW, 0.065 * S, 0.055 * S, 0.010 * S, 1, 2.6);
    const gateBarGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, gateH - 0.08 * S], [0, gateH - 0.08 * S]], 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.cageW * 0.5 - 0.08 * S);
        const hingeZ = L.cageD * 0.5 - 0.06 * S;
        const gatePivot = markNamedPart(mountPivotAtLocal(`gate_${tag}_pivot`, cageOffset, [hingeX, L.cageFloorH + 0.06 * S, hingeZ], {
            role: 'cage_gate', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [-110, 0] : [0, 110] }
        }));
        // Preview slightly ajar outward so hollow cage interior reads cleanly
        const gateOff = makeOffsetGroup(gatePivot, `gate_${tag}_offset`, [0, sgn > 0 ? -0.32 : 0.32, 0], [0, 0, 0]);
        const inward = -sgn;
        for (const ry of [0.04 * S, gateH * 0.5, gateH - 0.04 * S]) {
            const gr = makeMesh(`elev_gate_rail_${tag}_${ry > S ? 't' : ry > 0.3 * S ? 'm' : 'b'}`, gateRailGeo, matFrame);
            gr.position.set(inward * gateW * 0.5, ry, 0);
            gateOff.add(gr);
        }
        for (let b = 0; b < 3; b++) {
            const bx = inward * (0.12 * S + b * ((gateW - 0.20 * S) / 2));
            const gb = makeMesh(`elev_gate_bar_${tag}_${b + 1}`, gateBarGeo, matSteel);
            gb.position.set(bx, 0.04 * S, 0);
            gateOff.add(gb);
        }
        const handle = makeMesh(`elev_gate_handle_${tag}`, makeRoundedBox(0.05 * S, 0.18 * S, 0.09 * S, 0.012 * S, 1, 2.5), matBrass);
        handle.position.set(inward * (gateW - 0.08 * S), gateH * 0.48, 0.03 * S);
        gateOff.add(handle);
    }
    gateRailGeo.dispose();
    gateBarGeo.dispose();

    // Twin Taut Steel Hoist Cables connecting Cage Hitch to Overhead Sheave Wheel
    const cableBotY = L.cageBaseY + L.cageFloorH + L.cageH + 0.34 * S;
    const cableTopY = L.sheaveY;
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `elev_hoist_cable_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.075 * S, cableBotY, 0],
            [sx * 0.075 * S, cableTopY, 0],
            L.rCable, matSteel, { embed: 0.04 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // ---- 5. STRUCTURE KNOB 1: REAR COUNTERWEIGHT ASSEMBLY ----
    if (L.hasCounterweight) {
        const cwGroup = makeGroup('elev_counterweight_group');
        animGroup.add(cwGroup);

        const cwRailGeo = makeRoundedBox(0.07 * S, L.shaftH, 0.07 * S, 0.010 * S, 1, 2.6);
        for (const sx of [-1, 1]) {
            const cr = makeMesh(`elev_cw_guide_rail_${sx > 0 ? 'l' : 'r'}`, cwRailGeo, matFrame);
            cr.position.set(sx * 0.68 * S, L.plinthH + L.shaftH * 0.5, L.cwZ);
            cwGroup.add(cr);
            // Tie brackets anchoring counterweight track to main rear columns
            for (const by of [L.plinthH + 0.4 * S, L.plinthH + L.shaftH * 0.5, L.crownY - 0.2 * S]) {
                makeStrutBetween(
                    `elev_cw_bracket_${sx > 0 ? 'l' : 'r'}_${Math.round(by * 10)}`,
                    [sx * 0.68 * S, by, L.cwZ],
                    [sx * L.colX, by, -L.colZ],
                    0.032 * S, matIron, { embed: 0.03 * S, radialSeg: 6, parent: cwGroup }
                );
            }
        }
        cwRailGeo.dispose();

        // Heavy stacked cast-iron ballast carriage near upper shaft (counterbalancing lowered cage)
        const cwY = L.plinthH + L.shaftH * 0.62;
        const cwFrame = markNamedPart(makeMesh(
            'elev_counterweight_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(1.28 * S, 1.18 * S, 0.30 * S, 0.025 * S, 2, 2.5)),
            matIron
        ));
        cwFrame.position.set(0, cwY, L.cwZ);
        cwGroup.add(cwFrame);

        const slabGeo = makeRoundedBox(1.12 * S, 0.16 * S, 0.34 * S, 0.018 * S, 1, 2.5);
        for (let s = 0; s < 4; s++) {
            const slab = makeMesh(`elev_cw_ballast_slab_${s + 1}`, slabGeo, matFrame);
            slab.position.set(0, cwY - 0.36 * S + s * 0.24 * S, L.cwZ);
            cwGroup.add(slab);
        }
        slabGeo.dispose();

        // Rear deflection sheave & taut counterweight cable
        const defSheaveGeo = makeLatheProfile([
            [0.20 * S, -0.08 * S], [0.30 * S, -0.08 * S], [0.30 * S, 0.08 * S], [0.20 * S, 0.08 * S], [0.20 * S, -0.08 * S]
        ], 16);
        defSheaveGeo.rotateZ(-Math.PI * 0.5);
        const defSheave = makeMesh('elev_cw_deflection_sheave', defSheaveGeo, matBrass);
        defSheave.position.set(0, L.sheaveY - 0.20 * S, L.cwZ);
        cwGroup.add(defSheave);
        defSheaveGeo.dispose();

        makeStrutBetween(
            'elev_cw_cable_vert',
            [0, cwY + 0.56 * S, L.cwZ], [0, L.sheaveY - 0.20 * S, L.cwZ],
            L.rCable, matSteel, { embed: 0.04 * S, radialSeg: 8, parent: cwGroup }
        );
        makeStrutBetween(
            'elev_cw_cable_top',
            [0, L.sheaveY + 0.08 * S, L.cwZ], [0, L.sheaveY + L.rSheave * 0.85, -0.18 * S],
            L.rCable, matSteel, { embed: 0.04 * S, radialSeg: 8, parent: cwGroup }
        );
    }

    // ---- 6. STRUCTURE KNOB 2: ASYMMETRIC SIDE OPERATOR CONTROL CONSOLE ----
    let consoleGroup = null;
    if (L.hasSideConsole) {
        consoleGroup = makeGroup('elev_side_console_group');
        animGroup.add(consoleGroup);

        const catwalk = markNamedPart(makeMesh(
            'elev_console_platform',
            makeRoundedBox(0.96 * S, L.plinthH, 1.24 * S, 0.025 * S, 2, 2.5),
            matConcrete
        ));
        catwalk.position.set(L.consoleX, L.plinthH * 0.5, 0.42 * S);
        consoleGroup.add(catwalk);

        const pedestal = markNamedPart(makeMesh(
            'elev_control_pedestal',
            bakeConvexEdgeHighlight(makeRecessedPanel(0.56 * S, 1.04 * S, 0.48 * S, 0.06 * S, 0.08 * S, 0.02 * S, { upAxis: '+z' })),
            matIron
        ));
        pedestal.position.set(L.consoleX, L.plinthH + 0.52 * S, 0.46 * S);
        consoleGroup.add(pedestal);

        // Circular brass pressure gauge on operator console
        const cGaugeGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.13 * S, 0.045 * S], [0.115 * S, 0.06 * S], [0, 0.06 * S]
        ], 14);
        cGaugeGeo.rotateX(Math.PI * 0.5);
        const cGauge = makeMesh('elev_console_gauge', cGaugeGeo, matBrass);
        cGauge.position.set(L.consoleX - 0.10 * S, L.plinthH + 0.82 * S, 0.68 * S);
        consoleGroup.add(cGauge);
        cGaugeGeo.dispose();
        mountSurfaceDecal('elev_console_gauge_face', cGauge, matDial, [0.20 * S, 0.20 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: consoleGroup
        });

        // Articulated Brass Hoist Throttle Lever
        const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', consoleGroup, [L.consoleX + 0.14 * S, L.plinthH + 1.02 * S, 0.48 * S], {
            role: 'control_lever', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
        }));
        const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', [0.24, 0, 0], [0, 0, 0]);
        const leverRod = makeMesh('elev_throttle_rod', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.34 * S], [0, 0.34 * S]], 8), matSteel);
        const leverKnob = makeMesh('elev_throttle_knob', new THREE.SphereGeometry(0.052 * S, 10, 8), matBrass);
        leverKnob.position.set(0, 0.36 * S, 0);
        leverOff.add(leverRod, leverKnob);

        // Curved Steam Conduit Pipe linking Console to Tower Column
        const conduitGeo = makeTaperedTube([
            [L.consoleX, L.plinthH + 0.72 * S, 0.24 * S],
            [L.consoleX, L.plinthH + 0.72 * S, -0.08 * S],
            [-L.colX, L.plinthH + 0.72 * S, -0.08 * S]
        ], 0.055 * S, 12, 8);
        const conduit = makeMesh('elev_console_conduit', conduitGeo, matBrass);
        consoleGroup.add(conduit);
        conduitGeo.dispose();
    }

    // ---- 7. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('port_a', animGroup, [1.50 * S, railBaseY + 0.34 * S, -0.58 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.96 * S, railBaseY + 0.34 * S, -1.20 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('cargo_slot_1', cageOffset, [0, L.cageFloorH + 0.03 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'character_rider'] });

    addAutoCollider(baseGroup, { name: 'col_elev_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(towerGroup, { name: 'col_elev_tower', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(crownGroup, { name: 'col_elev_crown', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(cageOffset, { name: 'col_elev_cage', type: 'box', parentNode: cagePivot, layer: 'mechanism' });
    if (consoleGroup) {
        addAutoCollider(consoleGroup, { name: 'col_elev_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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