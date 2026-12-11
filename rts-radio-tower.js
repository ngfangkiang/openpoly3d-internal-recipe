// Asset: rts_radio_tower | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Chunky vinyl-stylized RTS communications & radar tower with rotating dish, IFF scanner, and modular relay pods.
// Rig: rotary_mechanism (turret_yaw_pivot -> dish_pitch_pivot, rotor_pivot) | Alignment: bottom-only

export const meta = {
    id: 'rts_radio_tower',
    name: 'RTS Radio Tower',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_radar', 'night_beacons', 'equippable_sockets'],
    sceneTags: ['rts', 'radio_tower', 'radar', 'comms', 'military_base', 'tower', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'steel_command', 'desert_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 6.2, min: 4.8, max: 7.8, step: 0.5 },
        dishSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        hasDualRelayPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Olive Tower', values: { colorway: 'tactical_olive', accentColor: '', towerHeight: 6.2, dishSize: 1.0, hasDualRelayPods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Outpost Relay', values: { colorway: 'tactical_olive', accentColor: '', towerHeight: 4.8, dishSize: 0.75, hasDualRelayPods: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Command Array Spire', values: { colorway: 'steel_command', accentColor: '', towerHeight: 7.8, dishSize: 1.3, hasDualRelayPods: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Scan Active', values: { colorway: 'steel_command', accentColor: '#00E5FF', towerHeight: 6.2, dishSize: 1.05, hasDualRelayPods: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Tall Mast', values: { colorway: 'desert_ops', accentColor: '#FF9E2C', towerHeight: 7.3, dishSize: 0.9, hasDualRelayPods: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_bunker', 'rts_power_generator', 'rts_radar_truck', 'rts_defense_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'steel_command', 'desert_ops'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.8, 7.8, 6.2);
    const dishSize = clamp(options.dishSize, 0.75, 1.3, 1.0);
    const hasDualRelayPods = options.hasDualRelayPods !== undefined ? Boolean(options.hasDualRelayPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, dishSize, hasDualRelayPods, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_olive: { armor: '#5A6B52', trim: '#383E46', stone: '#78808A', steel: '#B4C0CC', faction: '#D98E2B', glow: '#00E5FF' },
        steel_command: { armor: '#4E5D70', trim: '#2E343D', stone: '#707882', steel: '#C2CDD8', faction: '#2F6FD6', glow: '#00E5FF' },
        desert_ops: { armor: '#B59B72', trim: '#473D34', stone: '#9B8E7E', steel: '#BCC2C6', faction: '#C94A38', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bunkerH = 1.65 * S;
    const plinthH = 0.28 * S;
    const plinthTierH = 0.14 * S;
    const bunkerBaseY = plinthH + plinthTierH - 0.03 * S;
    const deckBaseY = bunkerBaseY + bunkerH;
    const mastH = Math.max(2.1 * S, towerHeight * S - deckBaseY - 1.35 * S);
    const yawPivotY = deckBaseY + mastH + 0.24 * S;

    const L = strictLayout({
        S,
        hasDualRelayPods,
        plinthW: 3.6 * S, plinthH, plinthD: 3.6 * S,
        plinthTierW: 3.15 * S, plinthTierH, plinthTierD: 3.15 * S,
        bunkerBaseY, bunkerW: 2.35 * S, bunkerH, bunkerD: 2.35 * S,
        deckBaseY,
        mastH,
        mastBotHalf: 0.78 * S, mastTopHalf: 0.44 * S,
        midDeckY: deckBaseY + mastH * 0.46,
        topDeckY: deckBaseY + mastH,
        yawPivotY,
        trunnionLocalY: 0.48 * S,
        scannerLocalY: 0.78 * S,
        rDish: 0.88 * dishSize * S,
        dishDepth: 0.34 * dishSize * S,
        dishFeedZ: 0.54 * dishSize * S,
        rCore: 0.16 * S,
        rSlew: 0.48 * S,
        rPod: 0.24 * S,
        rBeacon: 0.08 * S
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_tower_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.48, metalness: 0.24, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_tower_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_tower_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFaction = makeMat('mat_tower_faction', 'cloth_accent', {
        color: pal.faction, roughness: 0.44, metalness: 0.14
    });
    const matGlass = makeMat('mat_tower_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.22, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matBeacon = makeMat('mat_tower_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_armor) matByName.mat_tower_armor.color.set(p.armor);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_steel) matByName.mat_tower_steel.color.set(p.steel);
        if (matByName.mat_tower_faction) matByName.mat_tower_faction.color.set(p.faction);
        if (matByName.mat_tower_beacon) {
            matByName.mat_tower_beacon.color.set(g);
            setDayEmissive(matByName.mat_tower_beacon, g, 0.28);
            setNightEmissive(matByName.mat_tower_beacon, g, 1.5);
        }
    });

    // --- 1. Concrete Foundation Plinth & Armored Bunker Base ---
    const plinth = markNamedPart(makeMesh(
        'radio_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.4)),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTier = makeMesh(
        'radio_plinth_tier',
        makeRoundedBox(L.plinthTierW, L.plinthTierH, L.plinthTierD, 0.06 * S, 2, 2.45),
        matTrim
    );
    plinthTier.position.set(0, L.plinthH + L.plinthTierH * 0.5 - 0.015 * S, 0);
    animGroup.add(plinthTier);

    const bunker = markNamedPart(makeMesh(
        'radio_bunker',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerD, 0.08 * S, 2, 2.45, 0.90)),
        matArmor
    ));
    bunker.position.set(0, L.bunkerBaseY + L.bunkerH * 0.5, 0);
    animGroup.add(bunker);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, L.bunkerH * 0.84, 0.38 * S, 0.05 * S, 2, 2.4, 0.78));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`bunker_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matTrim);
            b.position.set(sx * (L.bunkerW * 0.47), L.bunkerBaseY + L.bunkerH * 0.42, sz * (L.bunkerD * 0.47));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    const factionBand = makeMesh(
        'bunker_faction_band',
        makeRoundedBox(L.bunkerW * 0.96, 0.16 * S, L.bunkerD * 0.96, 0.03 * S, 1, 2.5),
        matFaction
    );
    factionBand.position.set(0, L.bunkerBaseY + L.bunkerH * 0.80, 0);
    animGroup.add(factionBand);

    const bunkerRoofCap = markNamedPart(makeMesh(
        'bunker_roof_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW * 0.98, 0.18 * S, L.bunkerD * 0.98, 0.05 * S, 2, 2.45)),
        matTrim
    ));
    bunkerRoofCap.position.set(0, L.deckBaseY + 0.06 * S, 0);
    animGroup.add(bunkerRoofCap);

    // --- 2. Front Recessed Blast Door & Tactical Badge Decal ---
    const doorH = 1.18 * S;
    const doorFrame = markNamedPart(makeMesh(
        'radio_blast_door',
        makeRecessedPanel(0.92 * S, doorH, 0.22 * S, 0.09 * S, 0.14 * S, 0.02 * S),
        matTrim
    ));
    mountOnBounds(doorFrame, bunker, '+z', 0.02 * S, [0, -(L.bunkerH * 0.5 - doorH * 0.5) + 0.04 * S, 0], animGroup);

    const doorVisor = makeMesh(
        'door_rain_visor',
        makeRoundedBox(1.16 * S, 0.10 * S, 0.42 * S, 0.025 * S, 2, 2.4),
        matSteel
    );
    doorVisor.position.set(0, L.bunkerBaseY + doorH + 0.10 * S, doorFrame.position.z + 0.14 * S);
    doorVisor.rotation.x = 0.22;
    animGroup.add(doorVisor);
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `door_visor_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.46 * S, L.bunkerBaseY + doorH - 0.12 * S, doorFrame.position.z - 0.04 * S],
            [sx * 0.46 * S, L.bunkerBaseY + doorH + 0.06 * S, doorFrame.position.z + 0.26 * S],
            0.026 * S, matTrim, { parent: animGroup, embed: 0.02 * S }
        );
    }

    const badgeDecalMat = makeCanvasDecal('mat_radio_badge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.faction;
        ctx2d.lineWidth = w * 0.055;
        ctx2d.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx2d.strokeStyle = '#E8F2F8';
        ctx2d.lineWidth = w * 0.045;
        for (const rFrac of [0.16, 0.28]) {
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.46, w * rFrac, Math.PI * 1.15, Math.PI * 1.85);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.46, w * 0.075, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#E8F2F8';
        ctx2d.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('COMMS-01', w * 0.5, h * 0.80, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18, transparent: false });

    mountSurfaceDecal('radio_door_badge', doorFrame, badgeDecalMat, [0.50 * S, 0.50 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // --- 3. Back-3/4 Generator Bay, Louvers & Exhaust Stacks ---
    const genBay = markNamedPart(makeMesh(
        'rear_generator_bay',
        makeRecessedPanel(1.18 * S, 0.96 * S, 0.24 * S, 0.09 * S, 0.14 * S, 0.02 * S, { face: '-z' }),
        matTrim
    ));
    mountOnBounds(genBay, bunker, '-z', 0.02 * S, [0, -0.06 * S, 0], animGroup);

    const louverGeo = makeRoundedBox(0.92 * S, 0.06 * S, 0.10 * S, 0.015 * S, 1, 2.5);
    for (let li = 0; li < 3; li++) {
        const lv = makeMesh(`rear_louver_${li + 1}`, louverGeo, matSteel);
        lv.position.set(0, genBay.position.y - 0.22 * S + li * 0.22 * S, genBay.position.z - 0.08 * S);
        lv.rotation.x = -0.25;
        animGroup.add(lv);
    }
    louverGeo.dispose();

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.09 * S, 0.72 * S], [0.11 * S, 0.76 * S], [0.11 * S, 0.84 * S], [0, 0.84 * S]
    ], 12);
    for (const [ei, ex] of [[-0.42 * S], [0.42 * S]].map((v, idx) => [idx + 1, v[0]])) {
        const stack = makeMesh(`rear_exhaust_${ei}`, exhaustGeo, matTrim);
        stack.position.set(ex, L.bunkerBaseY + 0.72 * S, genBay.position.z - 0.12 * S);
        animGroup.add(stack);
    }
    exhaustGeo.dispose();

    // --- 4. Hero Asymmetric Side Transformer (+X) & Service Ladder (-X) ---
    const txW = 0.56 * S, txH = 0.88 * S, txD = 0.82 * S;
    const txX = Math.min(L.bunkerW * 0.5 + txW * 0.42, L.plinthW * 0.5 - txW * 0.5 - 0.08 * S);
    const transformerBox = markNamedPart(makeMesh(
        'radio_transformer_box',
        bakeConvexEdgeHighlight(makeRoundedBox(txW, txH, txD, 0.05 * S, 2, 2.45)),
        matArmor
    ));
    transformerBox.position.set(txX, L.bunkerBaseY + txH * 0.5, -0.05 * S);
    animGroup.add(transformerBox);

    const txCap = makeMesh('transformer_cap', makeRoundedBox(txW + 0.06 * S, 0.09 * S, txD + 0.06 * S, 0.025 * S, 1, 2.5), matTrim);
    txCap.position.set(txX, L.bunkerBaseY + txH + 0.03 * S, -0.05 * S);
    animGroup.add(txCap);

    const txStatus = makeMesh('transformer_status_strip', makeRoundedBox(0.05 * S, 0.24 * S, 0.10 * S, 0.012 * S, 1, 2.5), matBeacon, false);
    txStatus.position.set(txX + txW * 0.5 + 0.01 * S, L.bunkerBaseY + txH * 0.65, 0.18 * S);
    animGroup.add(txStatus);

    for (const dz of [-0.18 * S, 0.18 * S]) {
        makeStrutBetween(
            `tx_conduit_${dz > 0 ? 'f' : 'b'}`,
            [txX - txW * 0.35, L.bunkerBaseY + txH * 0.72, -0.05 * S + dz],
            [L.bunkerW * 0.42, L.bunkerBaseY + txH * 0.85, -0.05 * S + dz],
            0.038 * S, matTrim, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // Low-profile side comms whip strictly below yawPivotY - 0.35*S (zero 360° sweep collision)
    const whipTopY = Math.min(L.yawPivotY - 0.45 * S, L.bunkerBaseY + txH + 1.45 * S);
    const sideWhip = makeStrutBetween(
        'radio_side_whip',
        [txX + 0.08 * S, L.bunkerBaseY + txH + 0.04 * S, -0.26 * S],
        [txX + 0.08 * S, whipTopY, -0.26 * S],
        [0.035 * S, 0.016 * S], matSteel, { parent: animGroup, embed: 0.04 * S }
    );
    const whipTip = makeMesh('side_whip_tip', makeLatheProfile([[0, 0], [0.036 * S, 0.04 * S], [0, 0.09 * S]], 10), matBeacon, false);
    whipTip.position.set(txX + 0.08 * S, whipTopY - 0.01 * S, -0.26 * S);
    animGroup.add(whipTip);
    void sideWhip;

    // Armored cable trunk curving up from rear generator to mid-deck
    const cablePts = [
        [-0.45 * S, L.bunkerBaseY + 0.45 * S, -(L.bunkerD * 0.48)],
        [-0.58 * S, L.deckBaseY + 0.06 * S, -(L.bunkerD * 0.46)],
        [-0.52 * S, L.midDeckY - 0.04 * S, -(L.mastBotHalf * 0.72)]
    ];
    const cableMesh = makeMesh('power_cable_trunk', makeTaperedTube(cablePts, 0.055 * S, 14, 8), matTrim);
    animGroup.add(cableMesh);

    // Side access ladder on -X side of bunker
    const ladderX = -(L.bunkerW * 0.5 + 0.08 * S);
    for (const dz of [-0.20 * S, 0.20 * S]) {
        makeStrutBetween(
            `ladder_rail_${dz > 0 ? 'f' : 'b'}`,
            [ladderX, L.bunkerBaseY + 0.02 * S, dz],
            [ladderX + 0.12 * S, L.deckBaseY + 0.12 * S, dz],
            0.024 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
        );
    }
    for (let ri = 0; ri < 4; ri++) {
        const ry = L.bunkerBaseY + 0.28 * S + ri * 0.36 * S;
        const rx = ladderX + ((ry - L.bunkerBaseY) / L.bunkerH) * 0.10 * S;
        makeStrutBetween(`ladder_rung_${ri + 1}`, [rx, ry, -0.20 * S], [rx, ry, 0.20 * S], 0.018 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    }

    // --- 5. Tapered Steel Lattice Tower Mast & Mid-Service Deck ---
    const evalMastHalf = (yVal) => {
        const t = clamp((yVal - L.deckBaseY) / L.mastH, 0, 1, 0);
        return L.mastBotHalf + (L.mastTopHalf - L.mastBotHalf) * t;
    };

    const legAngles = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let li = 0; li < 4; li++) {
        const [sx, sz] = legAngles[li];
        makeStrutBetween(
            `mast_leg_${li + 1}`,
            [sx * L.mastBotHalf, L.deckBaseY + 0.04 * S, sz * L.mastBotHalf],
            [sx * L.mastTopHalf, L.topDeckY + 0.04 * S, sz * L.mastTopHalf],
            [0.085 * S, 0.068 * S], matSteel, { parent: animGroup, embed: 0.06 * S }
        );
    }

    const coreGeo = makeLatheProfile([
        [0, 0], [L.rCore * 1.35, 0], [L.rCore * 1.15, L.mastH * 0.12],
        [L.rCore, L.mastH * 0.92], [L.rCore * 1.25, L.mastH], [0, L.mastH]
    ], 14);
    const coreShaft = markNamedPart(makeMesh('radio_mast_core', coreGeo, matTrim));
    coreShaft.position.set(0, L.deckBaseY + 0.02 * S, 0);
    animGroup.add(coreShaft);

    // 2 Lattice X-Brace Bays (lower bay & upper bay) with slight depth stagger to prevent coplanar Z-fighting
    const bayBounds = [
        [L.deckBaseY + 0.14 * S, L.midDeckY - 0.08 * S],
        [L.midDeckY + 0.10 * S, L.topDeckY - 0.08 * S]
    ];
    for (let bi = 0; bi < bayBounds.length; bi++) {
        const [y0, y1] = bayBounds[bi];
        const h0 = evalMastHalf(y0);
        const h1 = evalMastHalf(y1);
        for (let fi = 0; fi < 4; fi++) {
            const [sxA, szA] = legAngles[fi];
            const [sxB, szB] = legAngles[(fi + 1) % 4];
            const pA0 = [sxA * h0, y0, szA * h0];
            const pB0 = [sxB * h0, y0, szB * h0];
            const pA1 = [sxA * h1, y1, szA * h1];
            const pB1 = [sxB * h1, y1, szB * h1];
            // Offset second diagonal outward by 0.018*S so crossing struts never coplanar Z-fight
            const nX = (sxA === sxB) ? sxA * 0.018 * S : 0;
            const nZ = (szA === szB) ? szA * 0.018 * S : 0;
            makeStrutBetween(`brace_a_${bi}_${fi}`, pA0, pB1, 0.032 * S, matArmor, { parent: animGroup, embed: 0.025 * S });
            makeStrutBetween(
                `brace_b_${bi}_${fi}`,
                [pB0[0] + nX, pB0[1], pB0[2] + nZ],
                [pA1[0] + nX, pA1[1], pA1[2] + nZ],
                0.032 * S, matArmor, { parent: animGroup, embed: 0.025 * S }
            );
        }
    }

    // Mid-Service Balcony Platform + Chunky Guardrails
    const midHalf = evalMastHalf(L.midDeckY) + 0.34 * S;
    const midDeck = markNamedPart(makeMesh(
        'radio_mid_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(midHalf * 2, 0.14 * S, midHalf * 2, 0.04 * S, 2, 2.45)),
        matTrim
    ));
    midDeck.position.set(0, L.midDeckY, 0);
    animGroup.add(midDeck);

    const railH = 0.42 * S;
    const railInset = midHalf - 0.07 * S;
    for (let ci = 0; ci < 4; ci++) {
        const [sx, sz] = legAngles[ci];
        const [nx, nz] = legAngles[(ci + 1) % 4];
        makeStrutBetween(
            `mid_stanchion_${ci + 1}`,
            [sx * railInset, L.midDeckY + 0.04 * S, sz * railInset],
            [sx * railInset, L.midDeckY + railH, sz * railInset],
            0.026 * S, matSteel, { parent: animGroup, embed: 0.025 * S }
        );
        makeStrutBetween(
            `mid_rail_top_${ci + 1}`,
            [sx * railInset, L.midDeckY + railH - 0.02 * S, sz * railInset],
            [nx * railInset, L.midDeckY + railH - 0.02 * S, nz * railInset],
            0.022 * S, matFaction, { parent: animGroup, embed: 0.02 * S }
        );
    }

    // --- 6. Structural Knob: Dual Side Microwave Relay Pods (Strictly Below Yaw Sweep) ---
    if (L.hasDualRelayPods) {
        const podGeo = makeLatheProfile([
            [0, -0.18 * S], [L.rPod * 0.78, -0.18 * S], [L.rPod, -0.06 * S],
            [L.rPod, 0.14 * S], [L.rPod * 0.88, 0.18 * S], [0, 0.22 * S]
        ], 14);
        const podY = Math.min(L.midDeckY + 0.24 * S, L.yawPivotY - 0.45 * S);
        for (const sgn of [-1, 1]) {
            const podX = sgn * (midHalf + 0.20 * S);
            makeStrutBetween(
                `relay_pod_arm_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (midHalf - 0.08 * S), L.midDeckY, 0],
                [podX, podY, 0],
                0.045 * S, matTrim, { parent: animGroup, embed: 0.04 * S }
            );
            const podMesh = markNamedPart(makeMesh(`relay_pod_${sgn > 0 ? 'l' : 'r'}`, podGeo, matSteel));
            podMesh.position.set(podX, podY, 0.04 * S);
            podMesh.rotation.x = Math.PI * 0.5;
            animGroup.add(podMesh);

            const podRing = makeMesh(
                `relay_pod_ring_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(L.rPod * 1.45, L.rPod * 1.45, 0.08 * S, 0.02 * S, 1, 2.4),
                matArmor
            );
            podRing.position.set(podX, podY, -0.04 * S);
            animGroup.add(podRing);
        }
        podGeo.dispose();

        const boosterBank = makeMesh(
            'rear_signal_booster',
            makeRoundedBox(0.76 * S, 0.42 * S, 0.34 * S, 0.04 * S, 2, 2.45),
            matArmor
        );
        boosterBank.position.set(0, L.midDeckY + 0.24 * S, -(midHalf - 0.22 * S));
        animGroup.add(boosterBank);
    }

    // --- 7. Upper Slew Deck & Rotary Radar Turret Rig ---
    const topDeckW = L.mastTopHalf * 2 + 0.46 * S;
    const topDeck = markNamedPart(makeMesh(
        'radio_top_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(topDeckW, 0.16 * S, topDeckW, 0.05 * S, 2, 2.45)),
        matTrim
    ));
    topDeck.position.set(0, L.topDeckY, 0);
    animGroup.add(topDeck);

    const slewGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.08, 0], [L.rSlew * 1.08, 0.08 * S],
        [L.rSlew * 0.92, 0.14 * S], [L.rSlew * 0.92, 0.20 * S], [0, 0.20 * S]
    ], 18);
    const slewRing = makeMesh('radar_slew_ring', slewGeo, matSteel);
    slewRing.position.set(0, L.topDeckY + 0.05 * S, 0);
    animGroup.add(slewRing);

    const yawPivot = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y' }
    });

    const turretHousing = markNamedPart(makeMesh(
        'radar_turntable_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.34 * S, 0.88 * S, 0.06 * S, 2, 2.45)),
        matArmor
    ));
    turretHousing.position.set(0, 0.16 * S, -0.04 * S);
    yawPivot.add(turretHousing);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.46 * S, 0.36 * S, 0.035 * S, 2, 2.45, 0.86));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`radar_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
        cheek.position.set(sgn * 0.30 * S, 0.36 * S, 0.06 * S);
        yawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const counterweight = makeMesh(
        'radar_counterweight',
        makeRoundedBox(0.62 * S, 0.28 * S, 0.32 * S, 0.04 * S, 2, 2.45),
        matFaction
    );
    counterweight.position.set(0, 0.24 * S, -0.52 * S);
    yawPivot.add(counterweight);

    // Secondary Fast-Spinning IFF Scanner Bar on top-aft of yawPivot
    const scannerPost = makeStrutBetween(
        'iff_scanner_post',
        [0, 0.30 * S, -0.22 * S],
        [0, L.scannerLocalY + 0.02 * S, -0.22 * S],
        0.045 * S, matSteel, { parent: yawPivot, embed: 0.03 * S }
    );
    void scannerPost;

    const rotorPivot = mountPivotAtLocal('rotor_pivot', yawPivot, [0, L.scannerLocalY, -0.22 * S], {
        role: 'radar_scanner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    });

    const iffBar = markNamedPart(makeMesh(
        'iff_scanner_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.09 * S, 0.12 * S, 0.025 * S, 2, 2.4)),
        matSteel
    ));
    rotorPivot.add(iffBar);

    const iffCapGeo = makeRoundedBox(0.10 * S, 0.14 * S, 0.14 * S, 0.025 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tip = makeMesh(`iff_tip_${sgn > 0 ? 'l' : 'r'}`, iffCapGeo, matFaction);
        tip.position.set(sgn * 0.44 * S, 0, 0);
        rotorPivot.add(tip);
    }
    iffCapGeo.dispose();

    const beaconDome = makeMesh(
        'radar_top_beacon',
        makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon, 0.08 * S], [L.rBeacon * 0.7, 0.14 * S], [0, 0.16 * S]], 12),
        matBeacon, false
    );
    beaconDome.position.set(0, 0.04 * S, 0);
    rotorPivot.add(beaconDome);

    // --- 8. Parabolic Radar Dish Assembly (dish_pitch_pivot -> dish_tilt_offset) ---
    const pitchPivot = mountPivotAtLocal('dish_pitch_pivot', yawPivot, [0, L.trunnionLocalY, 0.06 * S], {
        role: 'dish_pitch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 15] }
    });

    const dishOffset = makeOffsetGroup(pitchPivot, 'dish_tilt_offset', { rot: [-0.26, 0, 0] });

    const dishHub = makeMesh(
        'radar_dish_hub',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.32 * S, 0.34 * S, 0.05 * S, 2, 2.45)),
        matTrim
    );
    dishHub.position.set(0, 0, 0.08 * S);
    dishOffset.add(dishHub);

    // Watertight parabolic dish built along +Y, rotated +90° around X so concave front opens toward +Z
    const dishPts = [[0, -0.08 * S]];
    for (let k = 0; k <= 6; k++) {
        const u = k / 6;
        const r = L.rDish * (0.22 + 0.78 * u);
        const yBack = -0.08 * S + L.dishDepth * u * u;
        dishPts.push([r, yBack]);
    }
    dishPts.push([L.rDish * 1.03, L.dishDepth + 0.04 * S]);
    dishPts.push([L.rDish * 0.96, L.dishDepth + 0.06 * S]);
    for (let k = 6; k >= 0; k--) {
        const u = k / 6;
        const r = L.rDish * (0.18 + 0.78 * u);
        const yFront = 0.03 * S + L.dishDepth * u * u;
        dishPts.push([r, yFront]);
    }
    dishPts.push([0, 0.03 * S]);

    const dishShell = markNamedPart(makeMesh('radar_parabolic_dish', makeLatheProfile(dishPts, 24), matSteel));
    dishShell.position.set(0, 0, 0.22 * S);
    dishShell.rotation.x = Math.PI * 0.5;
    dishOffset.add(dishShell);

    // 4 Rear Structural Reinforcement Ribs on Dish Back
    const ribGeo = makeRoundedBox(0.08 * S, L.rDish * 0.84, 0.10 * S, 0.02 * S, 1, 2.5);
    for (let ri = 0; ri < 4; ri++) {
        const ang = ri * Math.PI * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`dish_rib_${ri + 1}`, ribGeo, matArmor);
        rib.position.set(Math.cos(ang) * L.rDish * 0.44, Math.sin(ang) * L.rDish * 0.44, 0.24 * S);
        rib.rotation.z = ang + Math.PI * 0.5;
        dishOffset.add(rib);
    }
    ribGeo.dispose();

    // Central Dish Emblem Plate + Circular Reticle Decal
    const dishCenterCap = makeMesh(
        'radar_dish_center_cap',
        makeLatheProfile([[0, 0], [L.rDish * 0.24, 0], [L.rDish * 0.22, 0.07 * S], [0, 0.07 * S]], 16),
        matTrim
    );
    dishCenterCap.position.set(0, 0, 0.24 * S);
    dishCenterCap.rotation.x = Math.PI * 0.5;
    dishOffset.add(dishCenterCap);

    const reticleMat = makeCanvasDecal('mat_radar_reticle_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.05;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.faction;
        ctx2d.lineWidth = w * 0.04;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.14, h * 0.5); ctx2d.lineTo(w * 0.86, h * 0.5);
        ctx2d.moveTo(w * 0.5, h * 0.14); ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.20 });

    mountSurfaceDecal('radar_dish_reticle', dishCenterCap, reticleMat, [L.rDish * 0.38, L.rDish * 0.38], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: dishOffset
    });

    // Tripod Feed-Horn Struts & Glowing Transceiver Core
    const feedPos = [0, 0, 0.22 * S + L.dishFeedZ];
    for (let si = 0; si < 3; si++) {
        const ang = (si * Math.PI * 2) / 3 + Math.PI * 0.5;
        const rimPt = [Math.cos(ang) * L.rDish * 0.82, Math.sin(ang) * L.rDish * 0.82, 0.22 * S + L.dishDepth * 0.72];
        makeStrutBetween(`dish_feed_strut_${si + 1}`, rimPt, feedPos, 0.026 * S, matTrim, { parent: dishOffset, embed: 0.025 * S });
    }

    const feedBody = makeMesh(
        'radar_feed_body',
        makeLatheProfile([[0, -0.09 * S], [0.10 * S, -0.09 * S], [0.12 * S, 0.04 * S], [0.07 * S, 0.12 * S], [0, 0.12 * S]], 14),
        matTrim
    );
    feedBody.position.set(feedPos[0], feedPos[1], feedPos[2]);
    feedBody.rotation.x = Math.PI * 0.5;
    dishOffset.add(feedBody);

    const feedCore = markNamedPart(makeMesh(
        'radar_feed_core',
        makeLatheProfile([[0, 0], [0.065 * S, 0], [0.055 * S, 0.07 * S], [0, 0.10 * S]], 12),
        matBeacon, false
    ));
    feedCore.position.set(feedPos[0], feedPos[1], feedPos[2] + 0.08 * S);
    feedCore.rotation.x = Math.PI * 0.5;
    dishOffset.add(feedCore);

    const feedLens = makeMesh(
        'radar_feed_lens',
        makeLatheProfile([[0, 0], [0.08 * S, 0], [0.065 * S, 0.09 * S], [0, 0.12 * S]], 12),
        matGlass, false
    );
    feedLens.position.set(feedPos[0], feedPos[1], feedPos[2] + 0.08 * S);
    feedLens.rotation.x = Math.PI * 0.5;
    dishOffset.add(feedLens);

    // --- 9. Standard Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, L.plinthH, L.bunkerD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', yawPivot, [0, L.scannerLocalY + 0.22 * S, -0.22 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('turret_muzzle', dishOffset, [0, 0, feedPos[2] + 0.18 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });
    addSocket('port_a', animGroup, [txX + txW * 0.5, L.bunkerBaseY + txH * 0.5, -0.05 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, bunker, transformerBox], { name: 'col_radio_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([coreShaft, midDeck, topDeck], { name: 'col_radio_mast', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(yawPivot, { name: 'col_radio_dish', type: 'sphere', parentNode: yawPivot, layer: 'mechanism' });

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