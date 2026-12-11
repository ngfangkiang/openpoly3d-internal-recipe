// Asset: rts_sensor_tower | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (defense_turret_rts) | Rig: rotary_mechanism
// Features: 360-deg sweeping radar dish, pitchable feedhorn core, IFF rotor, recessed blast hatch, modular relay pods.

export const meta = {
    id: 'rts_sensor_tower',
    name: 'RTS Sensor Tower',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_radar', 'rts_structure', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['rts', 'sensor_tower', 'radar', 'tower', 'sci_fi', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terran_steel', options: ['terran_steel', 'vanguard_cobalt', 'desert_recon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 5.8, step: 0.5 },
        dishSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasRelayPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terran Sensor Tower', values: { colorway: 'terran_steel', accentColor: '', towerHeight: 4.8, dishSize: 1.0, hasRelayPods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Mini Relay', values: { colorway: 'desert_recon', accentColor: '', towerHeight: 3.8, dishSize: 0.85, hasRelayPods: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep-Space Array', values: { colorway: 'vanguard_cobalt', accentColor: '', towerHeight: 5.8, dishSize: 1.2, hasRelayPods: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Scan Active', values: { colorway: 'terran_steel', accentColor: '#00E5FF', towerHeight: 4.8, dishSize: 1.05, hasRelayPods: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Stripped Spire', values: { colorway: 'vanguard_cobalt', accentColor: '#FF9E2C', towerHeight: 5.3, dishSize: 0.95, hasRelayPods: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_center', 'rts_supply_depot', 'rts_missile_turret', 'rts_power_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terran_steel', 'vanguard_cobalt', 'desert_recon'], 'terran_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.8, 5.8, 4.8);
    const dishSize = clamp(options.dishSize, 0.85, 1.2, 1.0);
    const hasRelayPods = options.hasRelayPods !== undefined ? Boolean(options.hasRelayPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, dishSize, hasRelayPods, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terran_steel: { armor: '#9BA6B2', trim: '#3D4550', accent: '#D68B2C', dish: '#DFE6EE', concrete: '#727A84', glow: '#00E5FF' },
        vanguard_cobalt: { armor: '#436794', trim: '#2E3744', accent: '#E0A636', dish: '#D8E3F0', concrete: '#6A727E', glow: '#38E8FF' },
        desert_recon: { armor: '#C4A87E', trim: '#4A433B', accent: '#C94B38', dish: '#EAE0CE', concrete: '#8A8072', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.terran_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const baseBotY = plinthH - 0.02 * S;
    const baseH = 1.06 * S;
    const baseTopY = baseBotY + baseH;
    const baseCollarH = 0.16 * S;
    const shaftBotY = baseTopY + baseCollarH - 0.05 * S;
    const shaftH = (towerHeight - 2.65) * S;
    const deckBotY = shaftBotY + shaftH - 0.04 * S;
    const deckH = 0.26 * S;
    const deckTopY = deckBotY + deckH;
    const yawPivotY = deckTopY + 0.08 * S;
    const rDish = 0.82 * dishSize * S;
    const dishDepth = 0.28 * dishSize * S;
    const dishLocalZ = 0.26 * S;
    const feedhornZ = dishLocalZ + dishDepth + 0.42 * rDish;

    const L = strictLayout({
        S,
        plinthW: 3.16 * S, plinthH, plinthD: 3.16 * S,
        baseBotY, baseW: 2.02 * S, baseH, baseD: 2.02 * S, baseTopY,
        baseCollarW: 1.98 * S, baseCollarH, baseCollarD: 1.98 * S,
        shaftBotY, shaftW: 1.18 * S, shaftH, shaftD: 1.18 * S,
        deckBotY, deckW: 1.72 * S, deckH, deckD: 1.72 * S, deckTopY,
        yawPivotY,
        rSlew: 0.62 * S,
        turretBaseH: 0.34 * S,
        trunnionLocalY: 0.56 * S,
        trunnionLocalZ: 0.06 * S,
        iffRotorLocalY: 0.86 * S,
        rDish, dishDepth, dishThick: 0.085 * S, dishLocalZ, feedhornZ,
        hasRelayPods
    });

    const matConcrete = makeMat('mat_tower_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_tower_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.54, metalness: 0.16, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tower_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.72
    });
    const matSteel = makeMat('mat_tower_steel', 'metal_hardware', {
        color: '#B6C2CE', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSpinMetal = makeMat('mat_tower_spin_metal', 'metal_hardware', {
        color: '#8E9AA8', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_tower_rubber', 'secondary_trim', {
        color: '#2B3038', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matDishFace = makeMat('mat_tower_dish', 'primary_surface', {
        color: pal.dish, roughness: 0.34, metalness: 0.40, hdrMetalness: 0.76
    });
    const matAccent = makeMat('mat_tower_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.46, metalness: 0.10
    });
    const matGlass = makeMat('mat_tower_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const hatchDecalMat = makeCanvasDecal('mat_tower_hatch_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#2E3540', primaryColor: pal.accent, accentColor: glowHex });
        ctx2d.fillStyle = '#1E242C';
        ctx2d.fillRect(w * 0.14, h * 0.68, w * 0.72, h * 0.18);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SEN-04', w * 0.5, h * 0.77, w * 0.64);
    }, { width: 512, height: 512, roughness: 0.40, metalness: 0.18 });

    const dialDecalMat = makeCanvasDecal('mat_tower_radar_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#14202B';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        for (const frac of [0.22, 0.36, 0.46]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * frac, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.34, cy - w * 0.26);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFE082';
        ctx2d.beginPath();
        ctx2d.arc(cx + w * 0.18, cy - w * 0.14, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.10, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terran_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_armor) matByName.mat_tower_armor.color.set(p.armor);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
        if (matByName.mat_tower_accent) matByName.mat_tower_accent.color.set(p.accent);
        if (matByName.mat_tower_dish) matByName.mat_tower_dish.color.set(p.dish);
        if (matByName.mat_tower_concrete) matByName.mat_tower_concrete.color.set(p.concrete);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.28);
            setNightEmissive(matByName.mat_tower_glow, g, 1.55);
        }
    });

    // ---- 1. Concrete Plinth & Corner Anchor Pads ----
    const plinth = markNamedPart(makeMesh('sensor_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45, 0.96), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.08 * S, 0.46 * S, 0.025 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`plinth_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matTrim);
            pad.position.set(sx * (L.plinthW * 0.5 - 0.30 * S), L.plinthH + 0.02 * S, sz * (L.plinthD * 0.5 - 0.30 * S));
            animGroup.add(pad);
        }
    }
    padGeo.dispose();

    // ---- 2. Armored Bunker Base, Buttresses, Front Hatch & Rear Radiator ----
    const baseMesh = markNamedPart(makeMesh('sensor_bunker_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.07 * S, 2, 2.4, 0.90), matArmor));
    baseMesh.position.set(0, L.baseBotY + L.baseH * 0.5, 0);
    animGroup.add(baseMesh);

    const baseCollar = markNamedPart(makeMesh('sensor_base_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.baseCollarW, L.baseCollarH, L.baseCollarD, 0.04 * S, 2, 2.5)), matTrim));
    baseCollar.position.set(0, L.baseTopY + L.baseCollarH * 0.5 - 0.02 * S, 0);
    animGroup.add(baseCollar);

    const buttressPts = [[0, 0], [0.44 * S, 0], [0.36 * S, 0.24 * S], [0.12 * S, L.baseH * 0.88], [0, L.baseH * 0.88]];
    const buttressGeo = makeBeveledExtrude(buttressPts, 0.22 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const [bi, bx, bz, ry] of [
        ['lf', L.baseW * 0.46, L.baseD * 0.46, Math.PI * 0.25],
        ['rf', -L.baseW * 0.46, L.baseD * 0.46, -Math.PI * 0.25],
        ['lb', L.baseW * 0.46, -L.baseD * 0.46, Math.PI * 0.75],
        ['rb', -L.baseW * 0.46, -L.baseD * 0.46, -Math.PI * 0.75]
    ]) {
        const but = makeMesh(`bunker_buttress_${bi}`, buttressGeo, matTrim);
        but.position.set(bx, L.baseBotY, bz);
        but.rotation.y = ry;
        animGroup.add(but);
    }
    buttressGeo.dispose();

    const hatchMesh = markNamedPart(makeMesh('sensor_front_hatch', makeRecessedPanel(0.84 * S, 0.82 * S, 0.16 * S, 0.09 * S, 0.09 * S, 0.018 * S), matTrim));
    mountOnBounds(hatchMesh, baseMesh, '+z', 0.015 * S, [0, -0.08 * S, 0], animGroup);
    mountSurfaceDecal('tower_hatch_decal', hatchMesh, hatchDecalMat, [0.58 * S, 0.58 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const lintelLamp = makeMesh('hatch_lintel_lamp', makeRoundedBox(0.32 * S, 0.07 * S, 0.08 * S, 0.015 * S, 1, 2.5), matGlow, false);
    lintelLamp.position.set(0, L.baseBotY + 0.90 * S, hatchMesh.position.z + 0.06 * S);
    animGroup.add(lintelLamp);

    const rearVent = markNamedPart(makeMesh('sensor_rear_radiator', makeRecessedPanel(0.92 * S, 0.64 * S, 0.15 * S, 0.08 * S, 0.08 * S, 0.015 * S, { face: '-z' }), matTrim));
    mountOnBounds(rearVent, baseMesh, '-z', 0.015 * S, [0, 0.02 * S, 0], animGroup);

    const louverGeo = makeRoundedBox(0.72 * S, 0.055 * S, 0.06 * S, 0.01 * S, 1, 2.5);
    for (let li = 0; li < 4; li++) {
        const lv = makeMesh(`rear_louver_${li + 1}`, louverGeo, matSteel);
        lv.position.set(0, rearVent.position.y - 0.18 * S + li * 0.12 * S, rearVent.position.z - 0.02 * S);
        lv.rotation.x = 0.35;
        animGroup.add(lv);
    }
    louverGeo.dispose();

    // ---- 3. Tapered Pylon Shaft, Structural Ribs, Stabilizer Collar, Cable & Rear Ladder ----
    const shaftMesh = markNamedPart(makeMesh('sensor_pylon_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.06 * S, 2, 2.45, 0.86), matArmor));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `shaft_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * L.shaftW * 0.46, L.shaftBotY, sz * L.shaftD * 0.46],
                [sx * L.shaftW * 0.39, L.deckBotY + 0.04 * S, sz * L.shaftD * 0.39],
                [0.068 * S, 0.055 * S], matTrim, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }

    const midBandY = L.shaftBotY + L.shaftH * 0.48;
    const midBandW = L.shaftW * 0.93 + 0.14 * S;
    const midBand = markNamedPart(makeMesh('shaft_stabilizer_band', bakeConvexEdgeHighlight(makeRoundedBox(midBandW, 0.24 * S, midBandW, 0.035 * S, 2, 2.5)), matTrim));
    midBand.position.set(0, midBandY, 0);
    animGroup.add(midBand);

    const stripeGeo = makeRoundedBox(midBandW + 0.04 * S, 0.07 * S, midBandW + 0.04 * S, 0.015 * S, 1, 2.5);
    const midStripe = makeMesh('shaft_faction_stripe', stripeGeo, matAccent);
    midStripe.position.set(0, midBandY, 0);
    animGroup.add(midStripe);
    stripeGeo.dispose();

    const slitGeo = makeRoundedBox(0.08 * S, 0.44 * S, 0.06 * S, 0.012 * S, 1, 2.5);
    const upperSlitY = L.shaftBotY + L.shaftH * 0.78;
    const slitHalf = L.shaftW * 0.45;
    for (const [si, sx, sz, ry] of [
        ['f', 0, slitHalf, 0],
        ['l', slitHalf, 0, Math.PI * 0.5],
        ['r', -slitHalf, 0, -Math.PI * 0.5]
    ]) {
        const slit = makeMesh(`shaft_sensor_slit_${si}`, slitGeo, matGlow, false);
        slit.position.set(sx, upperSlitY, sz);
        slit.rotation.y = ry;
        animGroup.add(slit);
    }
    slitGeo.dispose();

    const cablePts = [
        [L.shaftW * 0.48, L.baseTopY + 0.02 * S, 0.12 * S],
        [L.shaftW * 0.52, L.shaftBotY + L.shaftH * 0.30, 0.12 * S],
        [L.shaftW * 0.50, L.shaftBotY + L.shaftH * 0.65, 0.10 * S],
        [L.shaftW * 0.44, L.deckBotY + 0.04 * S, 0.08 * S]
    ];
    const sideConduit = makeMesh('shaft_power_conduit', makeTaperedTube(cablePts, 0.042 * S, 12, 8), matRubber);
    animGroup.add(sideConduit);

    const ladderZBot = -(L.shaftD * 0.5 + 0.08 * S);
    const ladderZTop = -(L.shaftD * 0.43 + 0.08 * S);
    for (const lx of [-0.16 * S, 0.16 * S]) {
        makeStrutBetween(`rear_ladder_rail_${lx > 0 ? 'l' : 'r'}`, [lx, L.baseTopY + 0.05 * S, ladderZBot], [lx, L.deckBotY + 0.06 * S, ladderZTop], 0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    }
    const rungCount = Math.max(4, Math.round(L.shaftH / (0.34 * S)));
    for (let ri = 0; ri < rungCount; ri++) {
        const frac = (ri + 0.5) / rungCount;
        const ry = L.baseTopY + 0.12 * S + frac * (L.deckBotY - L.baseTopY - 0.14 * S);
        const rz = ladderZBot + frac * (ladderZTop - ladderZBot);
        makeStrutBetween(`rear_ladder_rung_${ri + 1}`, [-0.16 * S, ry, rz], [0.16 * S, ry, rz], 0.015 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    }

    // ---- 4. Upper Observation Deck, Gussets & Stationary Slew Pedestal ----
    const deckMesh = markNamedPart(makeMesh('sensor_upper_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.45, 1.06)), matArmor));
    deckMesh.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(deckMesh);

    for (const [gi, gx, gz] of [
        ['f', 0, 1], ['b', 0, -1], ['l', 1, 0], ['r', -1, 0]
    ]) {
        makeStrutBetween(
            `deck_gusset_${gi}`,
            [gx * L.shaftW * 0.38, L.deckBotY - 0.36 * S, gz * L.shaftD * 0.38],
            [gx * L.deckW * 0.44, L.deckBotY + 0.04 * S, gz * L.deckD * 0.44],
            0.055 * S, matTrim, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const slewBaseProfile = [
        [0, 0], [L.rSlew + 0.08 * S, 0], [L.rSlew + 0.08 * S, 0.05 * S],
        [L.rSlew, 0.10 * S], [0, 0.10 * S]
    ];
    const slewBase = makeMesh('turret_slew_base', makeLatheProfile(slewBaseProfile, 16), matTrim);
    slewBase.position.set(0, L.deckTopY - 0.02 * S, 0);
    animGroup.add(slewBase);

    // ---- 5. Optional Lower Base Relay Pods (Strictly Clamped Inside Plinth & Below Yaw Sweep) ----
    if (L.hasRelayPods) {
        const transX = L.plinthW * 0.5 - 0.34 * S;
        const transZ = 0.18 * S;
        const transBox = markNamedPart(makeMesh('base_transformer_pod', makeRoundedBox(0.42 * S, 0.74 * S, 0.58 * S, 0.04 * S, 2, 2.5), matTrim));
        transBox.position.set(transX, L.plinthH + 0.35 * S, transZ);
        animGroup.add(transBox);

        const transCap = makeMesh('base_transformer_cap', makeRoundedBox(0.36 * S, 0.08 * S, 0.50 * S, 0.02 * S, 1, 2.5), matAccent);
        transCap.position.set(transX, L.plinthH + 0.74 * S, transZ);
        animGroup.add(transCap);

        const transLed = makeMesh('base_transformer_led', makeRoundedBox(0.06 * S, 0.18 * S, 0.06 * S, 0.01 * S, 1, 2.5), matGlow, false);
        transLed.position.set(transX + 0.19 * S, L.plinthH + 0.52 * S, transZ + 0.16 * S);
        animGroup.add(transLed);

        const loopPts = [
            [transX - 0.12 * S, L.plinthH + 0.56 * S, transZ],
            [transX - 0.24 * S, L.plinthH + 0.62 * S, transZ],
            [L.baseW * 0.45, L.plinthH + 0.48 * S, transZ]
        ];
        animGroup.add(makeMesh('transformer_feed_cable', makeTaperedTube(loopPts, 0.036 * S, 10, 8), matRubber));

        const relayX = -(L.plinthW * 0.5 - 0.33 * S);
        const relayZ = -0.14 * S;
        const relayPod = markNamedPart(makeMesh('base_uplink_pod', makeRoundedBox(0.38 * S, 0.62 * S, 0.46 * S, 0.04 * S, 2, 2.5), matArmor));
        relayPod.position.set(relayX, L.plinthH + 0.29 * S, relayZ);
        animGroup.add(relayPod);

        makeStrutBetween('base_uplink_mast', [relayX, L.plinthH + 0.58 * S, relayZ], [relayX, L.plinthH + 1.06 * S, relayZ], [0.032 * S, 0.018 * S], matSteel, { parent: animGroup, embed: 0.03 * S });
        const relayBeacon = makeMesh('base_uplink_beacon', makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.025 * S, 1, 2.2), matGlow, false);
        relayBeacon.position.set(relayX, L.plinthH + 1.08 * S, relayZ);
        animGroup.add(relayBeacon);

        const crateMesh = makeMesh('base_battery_crate', makeRoundedBox(0.36 * S, 0.34 * S, 0.38 * S, 0.03 * S, 2, 2.5), matTrim);
        crateMesh.position.set(relayX, L.plinthH + 0.16 * S, 0.58 * S);
        animGroup.add(crateMesh);
    }

    // ---- 6. Rotary Sensor Turret Hierarchy (turret_yaw_pivot -> barrel_pitch_pivot + rotor_pivot) ----
    const turretYawPivot = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y' }
    });
    markNamedPart(turretYawPivot);

    const slewRingProfile = [
        [0, -0.02 * S], [L.rSlew * 0.94, -0.02 * S], [L.rSlew * 0.96, 0.06 * S],
        [L.rSlew * 0.88, 0.10 * S], [0, 0.10 * S]
    ];
    const slewRing = makeMesh('turret_slew_ring', makeLatheProfile(slewRingProfile, 16), matSpinMetal);
    turretYawPivot.add(slewRing);

    const turretBody = markNamedPart(makeMesh('turret_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, L.turretBaseH, 1.04 * S, 0.06 * S, 2, 2.4, 0.92)), matArmor));
    turretBody.position.set(0, L.turretBaseH * 0.5 + 0.06 * S, -0.06 * S);
    turretYawPivot.add(turretBody);

    const turretRoofCap = makeMesh('turret_roof_plate', makeRoundedBox(0.84 * S, 0.10 * S, 0.88 * S, 0.03 * S, 2, 2.5), matTrim);
    turretRoofCap.position.set(0, L.turretBaseH + 0.10 * S, -0.08 * S);
    turretYawPivot.add(turretRoofCap);

    // Hero Asymmetric Counterweight Power-Cell Pod on Right Rear (-X, -Z) of Turret
    const counterPod = markNamedPart(makeMesh('turret_counterweight_pod', makeRoundedBox(0.36 * S, 0.34 * S, 0.54 * S, 0.04 * S, 2, 2.5), matTrim));
    counterPod.position.set(-0.56 * S, L.turretBaseH * 0.65 + 0.08 * S, -0.18 * S);
    turretYawPivot.add(counterPod);

    const podAccent = makeMesh('turret_pod_accent', makeRoundedBox(0.38 * S, 0.08 * S, 0.38 * S, 0.015 * S, 1, 2.5), matAccent);
    podAccent.position.set(-0.56 * S, L.turretBaseH * 0.65 + 0.18 * S, -0.18 * S);
    turretYawPivot.add(podAccent);

    const dialPod = makeMesh('turret_telemetry_bezel', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.14 * S, 0.06 * S], [0, 0.06 * S]], 14), matSteel);
    dialPod.position.set(0.46 * S, L.turretBaseH * 0.58 + 0.08 * S, -0.06 * S);
    dialPod.rotation.z = -Math.PI * 0.5;
    turretYawPivot.add(dialPod);
    mountSurfaceDecal('turret_radar_dial_decal', dialPod, dialDecalMat, [0.23 * S, 0.23 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYawPivot
    });

    // Twin U-Shaped Trunnion Cheeks Supporting the Pitching Radar Dish
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.44 * S, 0.36 * S, 0.03 * S, 2, 2.5));
    const capGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.06 * S], [0, 0.06 * S]], 12);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
        cheek.position.set(sgn * 0.42 * S, L.trunnionLocalY - 0.10 * S, L.trunnionLocalZ);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matSteel);
        cap.position.set(sgn * 0.48 * S, L.trunnionLocalY, L.trunnionLocalZ);
        cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose(); capGeo.dispose();

    // Secondary Fast-Spinning IFF Transponder Rotor on Top-Rear of Turret
    const iffMast = makeStrutBetween('iff_mast_post', [0, L.turretBaseH + 0.12 * S, -0.22 * S], [0, L.iffRotorLocalY, -0.22 * S], 0.042 * S, matSteel, { parent: turretYawPivot, embed: 0.03 * S });
    const rotorPivot = mountPivotAtLocal('rotor_pivot', turretYawPivot, [0, L.iffRotorLocalY, -0.22 * S], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 34, spinAxis: 'y' }
    });
    markNamedPart(rotorPivot);

    const iffHub = makeMesh('iff_rotor_hub', makeLatheProfile([[0, -0.04 * S], [0.09 * S, -0.04 * S], [0.09 * S, 0.08 * S], [0, 0.10 * S]], 12), matSpinMetal);
    const iffBar = makeMesh('iff_rotor_bar', makeRoundedBox(0.76 * S, 0.07 * S, 0.11 * S, 0.02 * S, 1, 2.5), matSpinMetal);
    iffBar.position.set(0, 0.03 * S, 0);
    const iffTipGeo = makeRoundedBox(0.08 * S, 0.14 * S, 0.12 * S, 0.015 * S, 1, 2.5);
    const iffTipL = makeMesh('iff_tip_l', iffTipGeo, matAccent);
    iffTipL.position.set(0.36 * S, 0.03 * S, 0);
    const iffTipR = makeMesh('iff_tip_r', iffTipGeo, matAccent);
    iffTipR.position.set(-0.36 * S, 0.03 * S, 0);
    const iffBeacon = makeMesh('iff_top_beacon', makeRoundedBox(0.09 * S, 0.09 * S, 0.09 * S, 0.03 * S, 1, 2.2), matGlow, false);
    iffBeacon.position.set(0, 0.12 * S, 0);
    rotorPivot.add(iffHub, iffBar, iffTipL, iffTipR, iffBeacon);
    iffTipGeo.dispose();

    // ---- 7. Pitchable Parabolic Radar Dish & Feedhorn Energy Core ----
    const barrelPitchPivot = mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 10] }
    });
    markNamedPart(barrelPitchPivot);

    const dishPitchOffset = makeOffsetGroup(barrelPitchPivot, 'dish_pitch_offset', { rot: [-0.22, 0, 0] });

    const dishAxle = makeStrutBetween('dish_trunnion_axle', [-0.46 * S, 0, 0], [0.46 * S, 0, 0], 0.055 * S, matSteel, { parent: dishPitchOffset, embed: 0.02 * S });
    const dishMountBlock = makeMesh('dish_gimbal_block', makeRoundedBox(0.46 * S, 0.34 * S, 0.34 * S, 0.04 * S, 2, 2.5), matTrim);
    dishMountBlock.position.set(0, 0, 0.08 * S);
    dishPitchOffset.add(dishMountBlock);

    // Watertight Parabolic Dish Profile (Local +Y -> rotated +90 deg X to face +Z)
    const dishProfile = [[0, -L.dishThick]];
    for (let i = 1; i <= 6; i++) {
        const t = i / 6;
        dishProfile.push([L.rDish * t, L.dishDepth * t * t - L.dishThick * (1 - 0.25 * t)]);
    }
    dishProfile.push([L.rDish + 0.03 * S, L.dishDepth + 0.02 * S]);
    dishProfile.push([L.rDish, L.dishDepth + 0.05 * S]);
    dishProfile.push([L.rDish - 0.035 * S, L.dishDepth + 0.05 * S]);
    for (let i = 5; i >= 1; i--) {
        const t = i / 6;
        dishProfile.push([(L.rDish - 0.035 * S) * t, L.dishDepth * t * t + 0.015 * S]);
    }
    dishProfile.push([0, 0.015 * S]);

    const dishMesh = markNamedPart(makeMesh('radar_parabolic_dish', makeLatheProfile(dishProfile, 22), matDishFace));
    dishMesh.position.set(0, 0, L.dishLocalZ);
    dishMesh.rotation.x = Math.PI * 0.5;
    dishPitchOffset.add(dishMesh);

    // 4 Rear Dish Reinforcing Ribs (Back-3/4 Polish)
    for (let ri = 0; ri < 4; ri++) {
        const ang = ri * Math.PI * 0.5 + Math.PI * 0.25;
        const rx = Math.cos(ang) * L.rDish * 0.78;
        const ry = Math.sin(ang) * L.rDish * 0.78;
        makeStrutBetween(
            `dish_back_rib_${ri + 1}`,
            [0, 0, L.dishLocalZ - 0.06 * S],
            [rx, ry, L.dishLocalZ + L.dishDepth * 0.58 - L.dishThick * 0.5],
            [0.042 * S, 0.028 * S], matTrim, { parent: dishPitchOffset, embed: 0.03 * S }
        );
    }

    // Twin Lateral Phased-Array Wing Panels
    const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.44 * S, 0.08 * S, 0.02 * S, 2, 2.5));
    const wingPipGeo = makeRoundedBox(0.18 * S, 0.05 * S, 0.03 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const wx = sgn * (L.rDish + 0.14 * S);
        makeStrutBetween(`dish_wing_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.rDish * 0.85, 0, L.dishLocalZ + L.dishDepth * 0.65], [wx, 0, L.dishLocalZ + L.dishDepth * 0.78], 0.032 * S, matSteel, { parent: dishPitchOffset, embed: 0.03 * S });
        const wing = makeMesh(`dish_phased_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matArmor);
        wing.position.set(wx, 0, L.dishLocalZ + L.dishDepth * 0.80);
        wing.rotation.y = -sgn * 0.24;
        dishPitchOffset.add(wing);

        const pip = makeMesh(`dish_wing_pip_${sgn > 0 ? 'l' : 'r'}`, wingPipGeo, matGlow, false);
        pip.position.set(wx, 0.10 * S, L.dishLocalZ + L.dishDepth * 0.80 + 0.04 * S);
        pip.rotation.y = -sgn * 0.24;
        dishPitchOffset.add(pip);
    }
    wingGeo.dispose(); wingPipGeo.dispose();

    // Feedhorn Tripod & Standard Energy Core (core_pivot)
    for (let ti = 0; ti < 3; ti++) {
        const ang = Math.PI * 0.5 + ti * (Math.PI * 2 / 3);
        makeStrutBetween(
            `feedhorn_strut_${ti + 1}`,
            [Math.cos(ang) * L.rDish * 0.84, Math.sin(ang) * L.rDish * 0.84, L.dishLocalZ + L.dishDepth * 0.78],
            [0, 0, L.feedhornZ],
            [0.026 * S, 0.020 * S], matSteel, { parent: dishPitchOffset, embed: 0.03 * S }
        );
    }

    const corePivot = mountPivotAtLocal('core_pivot', dishPitchOffset, [0, 0, L.feedhornZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    });
    markNamedPart(corePivot);

    const feedHousing = makeMesh('feedhorn_housing', makeLatheProfile([[0, -0.10 * S], [0.11 * S, -0.08 * S], [0.13 * S, 0.06 * S], [0.09 * S, 0.12 * S], [0, 0.12 * S]], 14), matTrim);
    feedHousing.rotation.x = Math.PI * 0.5;
    const emitterCore = makeMesh('feedhorn_emitter_core', makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.04 * S, 2, 2.2), matGlow, false);
    emitterCore.position.set(0, 0, 0.09 * S);
    const emitterLens = makeMesh('feedhorn_glass_lens', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.085 * S, 0.05 * S], [0, 0.08 * S]], 14), matGlass, false);
    emitterLens.position.set(0, 0, 0.10 * S);
    emitterLens.rotation.x = Math.PI * 0.5;
    corePivot.add(feedHousing, emitterCore, emitterLens);

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.baseD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYawPivot, [0, L.iffRotorLocalY + 0.24 * S, -0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', dishPitchOffset, [0, 0, L.feedhornZ + 0.18 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });

    addAutoCollider([plinth, baseMesh, baseCollar], { name: 'col_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftMesh, deckMesh], { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYawPivot, { name: 'col_sensor_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}