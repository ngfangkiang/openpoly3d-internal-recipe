// Asset: rts_beacon_tower | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Role: Armored tactical RTS relay & beacon tower with 360-deg rotary emitter head, pitching parabolic dish, and core crystal
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot, core_pivot, ring_outer_pivot) | alignMode: bottom-only

export const meta = {
    id: 'rts_beacon_tower',
    name: 'RTS Beacon Tower',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_beacon', 'tactical_radar', 'night_lights', 'equippable_sockets'],
    sceneTags: ['rts', 'beacon', 'tower', 'radar', 'relay', 'scifi', 'military', 'base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_blue', options: ['vanguard_blue', 'crimson_dominion', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 5.8, step: 0.5 },
        hasRelayArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Relay', values: { colorway: 'vanguard_blue', accentColor: '', towerHeight: 4.8, hasRelayArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Mini Beacon', values: { colorway: 'vanguard_blue', accentColor: '', towerHeight: 3.8, hasRelayArray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dominion Citadel Spire', values: { colorway: 'crimson_dominion', accentColor: '', towerHeight: 5.8, hasRelayArray: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Scan Mode', values: { colorway: 'hazard_amber', accentColor: '#00E5FF', towerHeight: 5.3, hasRelayArray: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armored Field Pylon', values: { colorway: 'crimson_dominion', accentColor: '#FF9E2C', towerHeight: 4.3, hasRelayArray: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_center', 'rts_power_generator', 'rts_defense_turret', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_blue', 'crimson_dominion', 'hazard_amber'], 'vanguard_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.8, 5.8, 4.8);
    const hasRelayArray = options.hasRelayArray !== undefined ? Boolean(options.hasRelayArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasRelayArray, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_blue: { armor: '#2F6FD6', chassis: '#46505E', concrete: '#747D88', glow: '#00E5FF', decalBg: '#233042' },
        crimson_dominion: { armor: '#C93B4B', chassis: '#3F444E', concrete: '#6E747E', glow: '#FF9E2C', decalBg: '#361E24' },
        hazard_amber: { armor: '#D68A27', chassis: '#3C424B', concrete: '#727880', glow: '#00E5FF', decalBg: '#2C2A24' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftRawH = Math.max(1.9, towerHeight - 2.35);
    const L = strictLayout({
        S,
        plinthW: 3.10 * S, plinthH: 0.30 * S, plinthD: 3.10 * S,
        collarW: 2.52 * S, collarH: 0.24 * S, collarD: 2.52 * S,
        shaftW: 1.56 * S, shaftH: shaftRawH * S, shaftD: 1.56 * S, shaftTaper: 0.80,
        shaftBotY: (0.30 + 0.24 - 0.04) * S,
        shaftTopY: (0.30 + 0.24 - 0.04 + shaftRawH) * S,
        rCrown: 1.08 * S, crownH: 0.36 * S,
        rSlew: 0.72 * S, slewH: 0.16 * S,
        yawPivotY: (0.30 + 0.24 - 0.04 + shaftRawH + 0.36 + 0.14) * S,
        rTurntable: 0.68 * S, turntableH: 0.22 * S,
        rGlass: 0.38 * S, glassH: 0.88 * S,
        rCore: 0.21 * S, coreLocalY: 0.64 * S,
        rRing: 0.56 * S,
        capLocalY: 1.14 * S, capTopLocalY: 1.72 * S,
        dishLocalY: 0.58 * S, dishLocalZ: 0.68 * S, rDish: 0.42 * S, dishTipLocalZ: 0.38 * S,
        hasRelayArray
    });

    const matConcrete = makeMat('mat_tower_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_tower_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matChassis = makeMat('mat_tower_chassis', 'secondary_trim', {
        color: pal.chassis, roughness: 0.56, metalness: 0.18, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_tower_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: '#343B44', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_tower_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.78, 1.35] });

    const matEmblem = makeCanvasDecal('mat_beacon_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.decalBg, primaryColor: pal.armor, accentColor: glowHex });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RELAY-01', w * 0.5, h * 0.84, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });

    const matHatchDecal = makeCanvasDecal('mat_hatch_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h * 0.78);
            ctx2d.lineTo(i + 22, h * 0.78);
            ctx2d.lineTo(i + 44, h);
            ctx2d.lineTo(i + 22, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#8AA0B8';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(18, 18, w - 36, h * 0.68);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(42, 46, w * 0.44, 22);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ACCESS', w * 0.5, h * 0.56, w * 0.74);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_armor) matByName.mat_tower_armor.color.set(p.armor);
        if (matByName.mat_tower_chassis) matByName.mat_tower_chassis.color.set(p.chassis);
        if (matByName.mat_tower_concrete) matByName.mat_tower_concrete.color.set(p.concrete);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.38);
            setNightEmissive(matByName.mat_tower_glow, g, 1.65);
        }
    });

    // ---- 1. Stepped Armored Plinth & Corner Buttresses ----
    const plinthBase = markNamedPart(makeMesh(
        'tower_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.38)),
        matConcrete
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthCollar = markNamedPart(makeMesh(
        'tower_plinth_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.08 * S, 2, 2.42, 0.94)),
        matChassis
    ));
    plinthCollar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthCollar);

    const bollardGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.10 * S, 0.24 * S], [0.07 * S, 0.30 * S], [0, 0.30 * S]
    ], lodSeg(10, 8));
    const bollardOff = L.plinthW * 0.5 - 0.24 * S;
    for (const [bi, bx, bz] of [
        [1, bollardOff, bollardOff], [2, -bollardOff, bollardOff],
        [3, bollardOff, -bollardOff], [4, -bollardOff, -bollardOff]
    ]) {
        const b = makeMesh(`plinth_bollard_${bi}`, bollardGeo, matIron);
        b.position.set(bx, L.plinthH - 0.02 * S, bz);
        animGroup.add(b);
    }
    bollardGeo.dispose();

    // ---- 2. Tapered Armored Tower Shaft, Ribs & Collar ----
    const shaftCore = markNamedPart(makeMesh(
        'tower_shaft_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.12 * S, 2, 2.45, L.shaftTaper)),
        matArmor
    ));
    shaftCore.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftCore);

    const shaftMidTaper = 1 - (1 - L.shaftTaper) * 0.54;
    const midCollarY = L.shaftBotY + L.shaftH * 0.54;
    const midCollarW = L.shaftW * shaftMidTaper + 0.20 * S;
    const midCollarD = L.shaftD * shaftMidTaper + 0.20 * S;
    const midCollar = markNamedPart(makeMesh(
        'tower_mid_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(midCollarW, 0.28 * S, midCollarD, 0.06 * S, 2, 2.45)),
        matChassis
    ));
    midCollar.position.set(0, midCollarY, 0);
    animGroup.add(midCollar);

    const buttressGeo = makeBeveledExtrude([
        [0, 0], [0.46 * S, 0], [0.42 * S, 0.26 * S], [0.14 * S, 1.05 * S], [0, 1.05 * S]
    ], 0.24 * S, 0.03 * S, { cornerRadius: 0.03 * S });
    for (let k = 0; k < 4; k++) {
        const ang = (Math.PI * 0.25) + k * (Math.PI * 0.5);
        const cx = Math.cos(ang), cz = Math.sin(ang);
        const buttress = makeMesh(`tower_buttress_${k + 1}`, buttressGeo, matChassis);
        buttress.position.set(cx * (L.shaftW * 0.52), L.plinthH + L.collarH - 0.04 * S, cz * (L.shaftD * 0.52));
        buttress.rotation.y = -ang;
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.042 * S, 0.048 * S, 0.04 * S, 8);
    for (const sgn of [-1, 1]) {
        for (const off of [-0.36 * S, 0.36 * S]) {
            const rf = makeMesh(`collar_rivet_z_${sgn > 0 ? 'f' : 'b'}_${off > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            rf.rotation.x = Math.PI * 0.5;
            rf.position.set(off, midCollarY, sgn * (midCollarD * 0.5 + 0.01 * S));
            const rx = makeMesh(`collar_rivet_x_${sgn > 0 ? 'l' : 'r'}_${off > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rx.rotation.z = Math.PI * 0.5;
            rx.position.set(sgn * (midCollarW * 0.5 + 0.01 * S), midCollarY, off);
            animGroup.add(rf, rx);
        }
    }
    rivetGeo.dispose();

    // ---- 3. Front Recessed Service Hatch (+Z) & Emblem Plaque ----
    const hatchH = 0.88 * S, hatchW = 0.72 * S, hatchD = 0.20 * S, hatchRecess = 0.09 * S;
    const hatchBotY = L.shaftBotY + 0.14 * S;
    const hatchCenterY = hatchBotY + hatchH * 0.5;
    const zWallAtHatchBot = L.shaftD * 0.5 * (1 - (1 - L.shaftTaper) * ((hatchBotY - L.shaftBotY) / L.shaftH));
    const frontHatch = markNamedPart(makeMesh(
        'tower_front_hatch',
        makeRecessedPanel(hatchW, hatchH, hatchD, 0.08 * S, hatchRecess, 0.018 * S),
        matChassis
    ));
    frontHatch.position.set(0, hatchCenterY, zWallAtHatchBot + hatchD * 0.5 - 0.04 * S);
    animGroup.add(frontHatch);
    mountSurfaceDecal('tower_hatch_decal', frontHatch, matHatchDecal, [hatchW * 0.74, hatchH * 0.76], {
        face: '+z', insideRecess: true, recessDepth: hatchRecess, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const emblemPlate = makeMesh(
        'tower_emblem_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.62 * S, 0.08 * S, 0.02 * S, 2, 2.5)),
        matIron
    );
    const embY = L.shaftBotY + L.shaftH * 0.78;
    const zWallAtEmb = L.shaftD * 0.5 * (1 - (1 - L.shaftTaper) * ((embY - L.shaftBotY) / L.shaftH));
    emblemPlate.position.set(0, embY, zWallAtEmb + 0.04 * S);
    animGroup.add(emblemPlate);
    mountSurfaceDecal('tower_emblem_decal', emblemPlate, matEmblem, [0.52 * S, 0.52 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 4. Back (-Z) Cooling Radiator Louvers & Twin Power Conduits ----
    const radH = 0.96 * S, radW = 0.84 * S, radD = 0.22 * S;
    const radY = L.shaftBotY + L.shaftH * 0.34;
    const zWallAtRad = L.shaftD * 0.5 * (1 - (1 - L.shaftTaper) * ((radY - radH * 0.5 - L.shaftBotY) / L.shaftH));
    const backRad = markNamedPart(makeMesh(
        'tower_back_radiator',
        makeRecessedPanel(radW, radH, radD, 0.08 * S, 0.10 * S, 0.018 * S, { face: '-z' }),
        matIron
    ));
    backRad.position.set(0, radY, -(zWallAtRad + radD * 0.5 - 0.04 * S));
    animGroup.add(backRad);

    const finGeo = makeRoundedBox(radW * 0.78, 0.055 * S, 0.08 * S, 0.012 * S, 1, 2.5);
    for (let f = -1; f <= 1; f++) {
        const fin = makeMesh(`back_louver_fin_${f + 2}`, finGeo, matSteel);
        fin.position.set(0, radY + f * 0.22 * S, -(zWallAtRad + 0.08 * S));
        fin.rotation.x = -0.35;
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sx of [-0.32 * S, 0.32 * S]) {
        makeStrutBetween(
            `back_conduit_${sx > 0 ? 'l' : 'r'}`,
            [sx, L.plinthH + L.collarH * 0.5, -(L.shaftD * 0.54)],
            [sx, L.shaftTopY - 0.08 * S, -(L.shaftD * L.shaftTaper * 0.54)],
            0.048 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // ---- 5. Hero Asymmetric Side Transformer & Ground Uplink (hasRelayArray) ----
    if (L.hasRelayArray) {
        const txW = 0.54 * S, txH = 0.78 * S, txD = 0.68 * S;
        const txX = -(L.shaftW * 0.5 + txW * 0.42);
        const txY = L.plinthH + L.collarH + txH * 0.5 - 0.03 * S;
        const transformerBox = markNamedPart(makeMesh(
            'side_transformer_box',
            bakeConvexEdgeHighlight(makeRoundedBox(txW, txH, txD, 0.05 * S, 2, 2.45)),
            matChassis
        ));
        transformerBox.position.set(txX, txY, 0.10 * S);
        animGroup.add(transformerBox);

        const capStrip = makeMesh('side_transformer_glow', makeRoundedBox(0.06 * S, 0.14 * S, 0.36 * S, 0.015 * S, 1, 2.5), matGlow, false);
        capStrip.position.set(txX - txW * 0.5 - 0.01 * S, txY + 0.16 * S, 0.10 * S);
        animGroup.add(capStrip);

        for (const dz of [-0.14 * S, 0.14 * S]) {
            makeStrutBetween(
                `transformer_pipe_${dz > 0 ? 'f' : 'b'}`,
                [txX + txW * 0.25, txY + txH * 0.45, 0.10 * S + dz],
                [-(L.shaftW * 0.44), midCollarY - 0.04 * S, 0.10 * S + dz],
                0.042 * S, matBrass, { parent: animGroup, embed: 0.03 * S }
            );
        }

        const stubX = L.collarW * 0.5 - 0.18 * S;
        const stubTopY = Math.min(L.yawPivotY - 0.45 * S, L.shaftBotY + L.shaftH * 0.68);
        const stubBase = makeMesh('side_uplink_base', makeRoundedBox(0.32 * S, 0.26 * S, 0.32 * S, 0.04 * S, 2, 2.5), matIron);
        stubBase.position.set(stubX, L.plinthH + L.collarH + 0.10 * S, -0.18 * S);
        animGroup.add(stubBase);
        makeStrutBetween(
            'side_uplink_mast',
            [stubX, L.plinthH + L.collarH + 0.18 * S, -0.18 * S],
            [stubX + 0.06 * S, stubTopY, -0.18 * S],
            [0.045 * S, 0.022 * S], matSteel, { parent: animGroup, embed: 0.03 * S }
        );
        const stubTip = makeMesh('side_uplink_tip', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlow, false);
        stubTip.position.set(stubX + 0.06 * S, stubTopY + 0.03 * S, -0.18 * S);
        animGroup.add(stubTip);
    }

    // ---- 6. Flared Crown Gallery Deck & Slew Turntable Ring ----
    const crownDeck = markNamedPart(makeMesh(
        'tower_crown_deck',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCrown * 0.72, 0], [L.rCrown, L.crownH * 0.48],
            [L.rCrown, L.crownH * 0.88], [L.rCrown * 0.92, L.crownH], [0, L.crownH]
        ], lodSeg(12, 8))),
        matChassis
    ));
    crownDeck.position.set(0, L.shaftTopY - 0.04 * S, 0);
    animGroup.add(crownDeck);

    const slewRing = markNamedPart(makeMesh(
        'tower_slew_ring',
        makeLatheProfile([
            [0, 0], [L.rSlew, 0], [L.rSlew, L.slewH * 0.72],
            [L.rSlew * 0.90, L.slewH], [0, L.slewH]
        ], lodSeg(18, 12)),
        matIron
    ));
    slewRing.position.set(0, L.shaftTopY + L.crownH - 0.06 * S, 0);
    animGroup.add(slewRing);

    const markerGeo = new THREE.SphereGeometry(0.052 * S, 8, 8);
    for (let k = 0; k < 4; k++) {
        const ang = (Math.PI * 0.25) + k * (Math.PI * 0.5);
        const gx = Math.cos(ang), gz = Math.sin(ang);
        makeStrutBetween(
            `deck_gusset_${k + 1}`,
            [gx * (L.shaftW * L.shaftTaper * 0.46), L.shaftTopY - 0.48 * S, gz * (L.shaftD * L.shaftTaper * 0.46)],
            [gx * (L.rCrown * 0.82), L.shaftTopY + 0.10 * S, gz * (L.rCrown * 0.82)],
            0.052 * S, matIron, { parent: animGroup, embed: 0.03 * S }
        );
        const mk = makeMesh(`deck_marker_light_${k + 1}`, markerGeo, matGlow, false);
        mk.position.set(gx * (L.rCrown * 0.90), L.shaftTopY + L.crownH - 0.01 * S, gz * (L.rCrown * 0.90));
        animGroup.add(mk);
    }
    markerGeo.dispose();

    // ---- 7. Rotary Beacon Head (turret_yaw_pivot -> core_pivot, ring_outer_pivot, barrel_pitch_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 10, spinAxis: 'y' }
    }));

    const turntable = markNamedPart(makeMesh(
        'beacon_turntable',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rTurntable, 0], [L.rTurntable, L.turntableH * 0.65],
            [L.rTurntable * 0.88, L.turntableH], [0, L.turntableH]
        ], lodSeg(16, 12))),
        matArmor
    ));
    turretYawPivot.add(turntable);

    const glassDome = markNamedPart(makeMesh(
        'beacon_glass_dome',
        makeLatheProfile([
            [0, L.turntableH - 0.02 * S],
            [L.rGlass, L.turntableH - 0.02 * S],
            [L.rGlass * 1.04, L.turntableH + L.glassH * 0.50],
            [L.rGlass * 0.94, L.turntableH + L.glassH],
            [0, L.turntableH + L.glassH]
        ], lodSeg(18, 12)),
        matGlass, false
    ));
    turretYawPivot.add(glassDome);

    const pylonGeo = makeBeveledExtrude([
        [0.44 * S, 0.14 * S], [0.64 * S, 0.14 * S],
        [0.68 * S, 0.58 * S], [0.58 * S, 1.18 * S],
        [0.42 * S, 1.18 * S], [0.50 * S, 0.58 * S]
    ], 0.13 * S, 0.022 * S, { cornerRadius: 0.025 * S });
    for (let p = 0; p < 3; p++) {
        const ang = (p * Math.PI * 2) / 3 + Math.PI / 6;
        const pylon = makeMesh(`beacon_guard_pylon_${p + 1}`, pylonGeo, matChassis);
        pylon.rotation.y = ang;
        turretYawPivot.add(pylon);
    }
    pylonGeo.dispose();

    const crownCap = markNamedPart(makeMesh(
        'beacon_crown_cap',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.capLocalY - 0.06 * S],
            [0.62 * S, L.capLocalY - 0.04 * S],
            [0.66 * S, L.capLocalY + 0.08 * S],
            [0.42 * S, L.capLocalY + 0.24 * S],
            [0.14 * S, L.capLocalY + 0.30 * S],
            [0.06 * S, L.capTopLocalY],
            [0, L.capTopLocalY + 0.04 * S]
        ], lodSeg(14, 10))),
        matArmor
    ));
    turretYawPivot.add(crownCap);

    const finialBulb = makeMesh('beacon_finial_tip', new THREE.SphereGeometry(0.068 * S, 10, 8), matGlow, false);
    finialBulb.position.set(0, L.capTopLocalY + 0.05 * S, 0);
    turretYawPivot.add(finialBulb);

    // ---- 7A. Energy Core Pivot (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYawPivot, [0, L.coreLocalY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 26, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.8 }
    }));

    const rawCrystalGeo = makeLatheProfile([
        [0, -0.34 * S], [L.rCore * 0.85, -0.14 * S], [L.rCore, 0],
        [L.rCore * 0.85, 0.14 * S], [0, 0.34 * S]
    ], 6);
    const crystalMesh = markNamedPart(makeMesh(
        'beacon_core_crystal',
        bakeConvexEdgeHighlight(makeFaceted(rawCrystalGeo, true), 0.14),
        matGlow, false
    ));
    corePivot.add(crystalMesh);

    const coreSpindle = makeMesh(
        'beacon_core_spindle',
        new THREE.CylinderGeometry(0.055 * S, 0.075 * S, 0.42 * S, 8),
        matBrass
    );
    coreSpindle.position.set(0, -0.34 * S, 0);
    corePivot.add(coreSpindle);

    // ---- 7B. Counter-Rotating Scanner Ring (ring_outer_pivot) ----
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', turretYawPivot, [0, L.turntableH + 0.06 * S, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: -18, spinAxis: 'y' }
    }));

    const ringHub = makeMesh('scanner_ring_hub', new THREE.CylinderGeometry(0.42 * S, 0.44 * S, 0.08 * S, lodSeg(16, 12)), matSteel);
    ringOuterPivot.add(ringHub);
    const scannerTorus = markNamedPart(makeMesh('scanner_outer_ring', new THREE.TorusGeometry(L.rRing, 0.032 * S, 8, lodSeg(24, 16)), matBrass));
    scannerTorus.rotation.x = Math.PI * 0.5;
    ringOuterPivot.add(scannerTorus);
    for (let s = 0; s < 3; s++) {
        const ang = (s * Math.PI * 2) / 3;
        makeStrutBetween(
            `scanner_spoke_${s + 1}`,
            [Math.cos(ang) * 0.38 * S, 0, Math.sin(ang) * 0.38 * S],
            [Math.cos(ang) * L.rRing, 0, Math.sin(ang) * L.rRing],
            0.022 * S, matSteel, { parent: ringOuterPivot, embed: 0.02 * S }
        );
    }

    // ---- 7C. Pitching Parabolic Radar Dish (barrel_pitch_pivot) ----
    makeStrutBetween(
        'dish_yoke_bridge',
        [0, L.turntableH + 0.04 * S, L.rTurntable * 0.72],
        [0, L.dishLocalY, L.dishLocalZ],
        0.058 * S, matIron, { parent: turretYawPivot, embed: 0.03 * S }
    );

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.dishLocalY, L.dishLocalZ], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 10] }
    }));

    const dishBackHub = makeMesh('radar_dish_hub', makeRoundedBox(0.24 * S, 0.24 * S, 0.16 * S, 0.04 * S, 2, 2.5), matIron);
    dishBackHub.position.set(0, 0, 0.02 * S);
    barrelPitchPivot.add(dishBackHub);

    const dishGeo = makeLatheProfile([
        [0, 0.04 * S], [L.rDish * 0.45, 0.07 * S], [L.rDish, 0.20 * S],
        [L.rDish, 0.24 * S], [L.rDish * 0.45, 0.11 * S], [0, 0.08 * S]
    ], lodSeg(18, 12));
    dishGeo.rotateX(Math.PI * 0.5);
    const radarDish = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matSteel));
    barrelPitchPivot.add(radarDish);

    for (let f = 0; f < 3; f++) {
        const ang = (f * Math.PI * 2) / 3 + Math.PI * 0.5;
        makeStrutBetween(
            `dish_feed_strut_${f + 1}`,
            [Math.cos(ang) * L.rDish * 0.76, Math.sin(ang) * L.rDish * 0.76, 0.16 * S],
            [0, 0, L.dishTipLocalZ],
            0.018 * S, matIron, { parent: barrelPitchPivot, embed: 0.015 * S }
        );
    }
    const feedTip = makeMesh('radar_feed_emitter', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlow, false);
    feedTip.position.set(0, 0, L.dishTipLocalZ);
    barrelPitchPivot.add(feedTip);

    // ---- 7D. Optional Subspace Relay Wings on Rotary Head (hasRelayArray) ----
    if (L.hasRelayArray) {
        const wingGeo = makeBeveledExtrude([
            [0, 0], [0.58 * S, 0.18 * S], [0.52 * S, 0.64 * S], [0.12 * S, 0.52 * S], [0, 0.30 * S]
        ], 0.08 * S, 0.018 * S, { cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const wing = markNamedPart(makeMesh(`relay_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matArmor));
            wing.position.set(sgn * (0.56 * S), 0.36 * S, -0.14 * S);
            if (sgn < 0) wing.rotation.y = Math.PI;
            turretYawPivot.add(wing);

            const coil = makeMesh(`relay_coil_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.055 * S, 0.055 * S, 0.28 * S, 8), matBrass);
            coil.position.set(sgn * (0.96 * S), 0.78 * S, -0.14 * S);
            turretYawPivot.add(coil);
        }
        wingGeo.dispose();
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYawPivot, [0, L.capTopLocalY + 0.10 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', barrelPitchPivot, [0, 0, L.dishTipLocalZ + 0.06 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider([plinthBase, plinthCollar], { name: 'col_tower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftCore, midCollar, crownDeck], { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYawPivot, { name: 'col_beacon_head', type: 'capsule', parentNode: turretYawPivot, axis: 'y', layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}