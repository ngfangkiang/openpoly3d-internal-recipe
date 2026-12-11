// Asset: rts_defense_wall | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Fortified RTS perimeter wall with twin armored bastions, sloped glacis, turret hardpoint & optional energy barrier.
export const meta = {
    id: 'rts_defense_wall',
    name: 'RTS Fortified Defense Wall',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['fortification_barrier', 'turret_hardpoint', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['rts', 'defense', 'wall', 'fortification', 'bunker', 'military', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_steel', options: ['vanguard_steel', 'desert_bastion', 'obsidian_aegis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallLength: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        wallHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.3 },
        hasEnergyShieldAndSensor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Shield Wall', values: { colorway: 'vanguard_steel', accentColor: '', wallLength: 4.4, wallHeight: 2.8, hasEnergyShieldAndSensor: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Bare Bulwark', values: { colorway: 'vanguard_steel', accentColor: '', wallLength: 3.6, wallHeight: 2.2, hasEnergyShieldAndSensor: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Desert Bastion', values: { colorway: 'desert_bastion', accentColor: '', wallLength: 5.2, wallHeight: 3.4, hasEnergyShieldAndSensor: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Aegis Alert', values: { colorway: 'obsidian_aegis', accentColor: '#00E5FF', wallLength: 4.8, wallHeight: 3.1, hasEnergyShieldAndSensor: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Unshielded Wall', values: { colorway: 'desert_bastion', accentColor: '#FF9E2C', wallLength: 4.8, wallHeight: 2.5, hasEnergyShieldAndSensor: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_defense_gate', 'rts_watch_tower', 'rts_command_bunker', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_steel', 'desert_bastion', 'obsidian_aegis'], 'vanguard_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallLength = clamp(options.wallLength, 3.6, 5.2, 4.4);
    const wallHeight = clamp(options.wallHeight, 2.2, 3.4, 2.8);
    const hasEnergyShieldAndSensor = options.hasEnergyShieldAndSensor !== undefined ? Boolean(options.hasEnergyShieldAndSensor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wallLength, wallHeight, hasEnergyShieldAndSensor, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_steel: { concrete: '#6F7782', armor: '#465B73', trim: '#353C46', hazard: '#D4A24C', glow: '#00E5FF', shield: '#38D6FF' },
        desert_bastion: { concrete: '#B5A184', armor: '#8A7456', trim: '#47433E', hazard: '#D9822B', glow: '#FF9E2C', shield: '#FFB84D' },
        obsidian_aegis: { concrete: '#4E545E', armor: '#2F3640', trim: '#232830', hazard: '#C93B4B', glow: '#00E5FF', shield: '#2EE6FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = wallLength * S;
    const wallH = wallHeight * S;
    const bastionW = 0.96 * S;
    const bastionD = 1.48 * S;
    const bastionH = wallH + 0.36 * S;
    const wallD = 1.06 * S;
    const plinthH = 0.26 * S;
    const curtainW = wallW - bastionW * 1.4;

    const L = strictLayout({
        S,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.6, 2.45),
        plinthW: wallW + 0.56 * S,
        plinthH,
        plinthD: bastionD + 0.58 * S,
        wallW,
        wallH,
        wallD,
        wallTaper: 0.90,
        curtainW,
        bastionW,
        bastionD,
        bastionH,
        bastionX: wallW * 0.5 - bastionW * 0.44,
        wallBaseY: plinthH - 0.02 * S,
        parapetH: 0.18 * S,
        merlonH: 0.46 * S,
        merlonD: 0.28 * S,
        rBolt: 0.036 * S,
        rRing: 0.36 * S,
        rCoil: 0.13 * S,
        rDish: 0.24 * S
    });

    const matConcrete = makeMat('mat_rts_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        weathering: 'subtle', aoYRange: [0, L.bastionH + L.plinthH]
    });
    const matArmor = makeMat('mat_rts_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.14,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_rts_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.34, hdrMetalness: 0.72
    });
    const matHazard = makeMat('mat_rts_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.46, metalness: 0.14
    });
    const matSteel = makeMat('mat_rts_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_rts_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlass = makeMat('mat_rts_shield_glass', 'glass_clear', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: nightMode ? 0.42 : 0.28,
        depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rts_concrete) matByName.mat_rts_concrete.color.set(p.concrete);
        if (matByName.mat_rts_armor) matByName.mat_rts_armor.color.set(p.armor);
        if (matByName.mat_rts_trim) matByName.mat_rts_trim.color.set(p.trim);
        if (matByName.mat_rts_hazard) matByName.mat_rts_hazard.color.set(p.hazard);
        if (matByName.mat_rts_glow) {
            matByName.mat_rts_glow.color.set(g);
            setDayEmissive(matByName.mat_rts_glow, g, 0.30);
            setNightEmissive(matByName.mat_rts_glow, g, 1.55);
        }
        if (matByName.mat_rts_shield_glass) {
            matByName.mat_rts_shield_glass.color.set(g);
            matByName.mat_rts_shield_glass.opacity = applied.nightMode ? 0.42 : 0.28;
            setDayEmissive(matByName.mat_rts_shield_glass, g, 0.18);
            setNightEmissive(matByName.mat_rts_shield_glass, g, 0.65);
        }
    });

    // 1. Foundation Plinth & Main Curtain Wall
    const plinth = markNamedPart(makeMesh('wall_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, L.smooth), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallCore = markNamedPart(makeMesh('wall_curtain_core', makeRoundedBox(L.curtainW + 0.16 * S, L.wallH, L.wallD, 0.05 * S, 2, L.smooth, L.wallTaper), matConcrete));
    wallCore.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallCore);

    // Front Sloped Armored Glacis
    const glacisPts = [
        [0, 0],
        [0.44 * S, 0],
        [0.26 * S, 0.72 * S],
        [0, 0.86 * S]
    ];
    const glacisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(glacisPts, L.curtainW - 0.12 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S }));
    const glacisFront = markNamedPart(makeMesh('wall_front_glacis', glacisGeo, matArmor));
    glacisFront.position.set(0, L.wallBaseY, L.wallD * 0.46);
    animGroup.add(glacisFront);
    glacisGeo.dispose();

    // 2. Twin Armored End Bastions
    const pierGeo = makeRoundedBox(L.bastionW, L.bastionH, L.bastionD, 0.055 * S, 2, L.smooth, 0.92);
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bastionW + 0.14 * S, 0.44 * S, L.bastionD + 0.14 * S, 0.04 * S, 2, L.smooth));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bastionW + 0.08 * S, 0.24 * S, L.bastionD + 0.08 * S, 0.045 * S, 2, L.smooth, 0.86));
    const statusBarGeo = makeRoundedBox(0.32 * S, 0.065 * S, 0.04 * S, 0.012 * S, 1, 2.5);
    const beaconGeo = makeRoundedBox(0.14 * S, 0.08 * S, 0.14 * S, 0.02 * S, 1, 2.5);

    const bastionTopY = L.wallBaseY + L.bastionH + 0.20 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * L.bastionX;

        const pier = markNamedPart(makeMesh(`bastion_pier_${tag}`, pierGeo, matArmor));
        pier.position.set(bx, L.wallBaseY + L.bastionH * 0.5, 0);
        animGroup.add(pier);

        const footing = makeMesh(`bastion_footing_${tag}`, footingGeo, matTrim);
        footing.position.set(bx, L.wallBaseY + 0.22 * S, 0);
        animGroup.add(footing);

        const cap = markNamedPart(makeMesh(`bastion_cap_${tag}`, capGeo, matTrim));
        cap.position.set(bx, L.wallBaseY + L.bastionH + 0.09 * S, 0);
        animGroup.add(cap);

        const statusY = L.wallBaseY + L.bastionH * 0.72;
        const bastionTaperAtStatus = 1 - 0.08 * ((statusY - L.wallBaseY) / L.bastionH);
        const statusBar = makeMesh(`bastion_status_${tag}`, statusBarGeo, matGlow, false);
        statusBar.position.set(bx, statusY, L.bastionD * 0.5 * bastionTaperAtStatus + 0.012 * S);
        animGroup.add(statusBar);

        const beacon = makeMesh(`bastion_beacon_${tag}`, beaconGeo, matGlow, false);
        beacon.position.set(bx, bastionTopY + 0.03 * S, L.bastionD * 0.28);
        animGroup.add(beacon);
    }
    pierGeo.dispose();
    footingGeo.dispose();
    capGeo.dispose();
    statusBarGeo.dispose();
    beaconGeo.dispose();

    // 3. Front Ballistic Armor Plates, Chunky Rivets & Recessed Tactical Hatch
    const plateW = (L.curtainW - 0.36 * S) / 3;
    const plateH = Math.max(0.76 * S, L.wallH * 0.34);
    const plateY = L.wallBaseY + L.wallH * 0.64;
    const taperAtPlate = 1 - (1 - L.wallTaper) * ((plateY - L.wallBaseY) / L.wallH);
    const plateZ = L.wallD * 0.5 * taperAtPlate + 0.045 * S;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW - 0.06 * S, plateH, 0.09 * S, 0.022 * S, 2, L.smooth));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.05 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < 3; i++) {
        const px = (i - 1) * plateW;
        if (i !== 1) {
            const plate = makeMesh(`front_armor_plate_${i + 1}`, plateGeo, matArmor);
            plate.position.set(px, plateY, plateZ);
            animGroup.add(plate);
            for (const [bi, dy] of [[-1, -plateH * 0.32], [1, plateH * 0.32]]) {
                const bolt = makeMesh(`front_bolt_${i + 1}_${bi > 0 ? 't' : 'b'}`, boltGeo, matSteel);
                bolt.position.set(px + (i === 0 ? -1 : 1) * (plateW * 0.26), plateY + dy, plateZ + 0.04 * S);
                animGroup.add(bolt);
            }
        } else {
            const stripe = makeMesh('front_hazard_band', makeRoundedBox(plateW - 0.04 * S, 0.11 * S, 0.08 * S, 0.016 * S, 1, 2.5), matHazard);
            stripe.position.set(0, plateY + plateH * 0.44, plateZ + 0.008 * S);
            animGroup.add(stripe);
            for (const sx of [-1, 1]) {
                const bolt = makeMesh(`front_bolt_center_${sx > 0 ? 'l' : 'r'}`, boltGeo, matSteel);
                bolt.position.set(sx * (plateW * 0.34), plateY + plateH * 0.44, plateZ + 0.04 * S);
                animGroup.add(bolt);
            }
        }
    }
    plateGeo.dispose();
    boltGeo.dispose();

    // Recessed Center Hatch strictly proud of tapered wall surface
    const hatchH = Math.min(0.86 * S, plateH * 0.96);
    const hatchW = Math.min(0.92 * S, plateW - 0.06 * S);
    const hatchD = 0.16 * S;
    const hatchRecess = 0.09 * S;
    const hatchBotY = plateY - hatchH * 0.5 - 0.04 * S;
    const wallFrontAtHatchBot = L.wallD * 0.5 * (1 - (1 - L.wallTaper) * ((hatchBotY - L.wallBaseY) / L.wallH));
    const hatchCenterZ = wallFrontAtHatchBot + 0.012 * S + hatchRecess - hatchD * 0.5 + 0.06 * S;

    const frontHatch = markNamedPart(makeMesh(
        'front_blast_hatch',
        makeRecessedPanel(hatchW, hatchH, hatchD, 0.08 * S, hatchRecess, 0.016 * S),
        matTrim
    ));
    frontHatch.position.set(0, hatchBotY + hatchH * 0.5, hatchCenterZ);
    animGroup.add(frontHatch);

    const stencilMat = makeCanvasDecal('mat_rts_hatch_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
            bgColor: pal.trim, primaryColor: pal.hazard, accentColor: glowHex
        });
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SEC-04', w * 0.5, h * 0.5, w - 96);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('front_hatch_stencil', frontHatch, stencilMat, [hatchW * 0.68, hatchH * 0.68], {
        face: '+z', insideRecess: true, recessDepth: hatchRecess, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 4. Parapet Catwalk Deck, Crenellated Battlements & Turret Hardpoint
    const parapetY = L.wallBaseY + L.wallH;
    const parapetDeck = markNamedPart(makeMesh(
        'wall_parapet_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.curtainW + 0.24 * S, L.parapetH, L.wallD + 0.22 * S, 0.03 * S, 2, L.smooth)),
        matTrim
    ));
    parapetDeck.position.set(0, parapetY + L.parapetH * 0.5 - 0.02 * S, 0);
    animGroup.add(parapetDeck);

    const parapetTopY = parapetY + L.parapetH - 0.02 * S;
    const merlonCount = 4;
    const merlonW = (L.curtainW - 0.54 * S) / merlonCount;
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW - 0.08 * S, L.merlonH, L.merlonD, 0.03 * S, 2, L.smooth, 0.88));
    for (let m = 0; m < merlonCount; m++) {
        const mx = -L.curtainW * 0.5 + 0.27 * S + (m + 0.5) * merlonW;
        const merlon = makeMesh(`parapet_merlon_${m + 1}`, merlonGeo, matArmor);
        merlon.position.set(mx, parapetTopY + L.merlonH * 0.5 - 0.02 * S, L.wallD * 0.5 - 0.02 * S);
        animGroup.add(merlon);
    }
    merlonGeo.dispose();

    const hardpointPad = markNamedPart(makeMesh(
        'turret_hardpoint_pad',
        makeLatheProfile([
            [0, 0], [L.rRing * 1.18, 0], [L.rRing * 1.12, 0.07 * S], [L.rRing * 0.92, 0.09 * S], [0, 0.09 * S]
        ], 12),
        matTrim
    ));
    hardpointPad.position.set(0, parapetTopY - 0.01 * S, -0.08 * S);
    animGroup.add(hardpointPad);

    const hardpointRing = makeMesh(
        'turret_hardpoint_ring',
        makeLatheProfile([
            [0, 0], [L.rRing * 0.86, 0], [L.rRing * 0.86, 0.045 * S], [L.rRing * 0.68, 0.055 * S], [0, 0.055 * S]
        ], 12),
        matSteel
    );
    hardpointRing.position.set(0, parapetTopY + 0.075 * S, -0.08 * S);
    animGroup.add(hardpointRing);

    // 5. Back-3/4 Tactical Detail: Buttresses, Asymmetric Ladder, Rear Ammo Locker & Power Conduit
    const buttressPts = [
        [0, 0],
        [-0.36 * S, 0],
        [-0.14 * S, L.wallH * 0.82],
        [0, L.wallH * 0.88]
    ];
    const buttressGeo = makeBeveledExtrude(buttressPts, 0.24 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const b = makeMesh(`rear_buttress_${sgn > 0 ? 'l' : 'r'}`, buttressGeo, matConcrete);
        b.position.set(sgn * (L.curtainW * 0.36), L.wallBaseY, -L.wallD * 0.44);
        animGroup.add(b);
    }
    buttressGeo.dispose();

    // Right-Rear Access Ladder (asymmetric focal accent)
    const ladX = -L.curtainW * 0.16;
    const ladZ = -L.wallD * 0.5 - 0.08 * S;
    const ladTopY = parapetTopY + 0.06 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `rear_ladder_rail_${sgn > 0 ? 'l' : 'r'}`,
            [ladX + sgn * 0.20 * S, L.wallBaseY + 0.02 * S, ladZ - 0.04 * S],
            [ladX + sgn * 0.20 * S, ladTopY, ladZ + 0.06 * S],
            0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
        );
    }
    for (let r = 0; r < 5; r++) {
        const t = (r + 0.6) / 5.4;
        const ry = L.wallBaseY + t * (ladTopY - L.wallBaseY);
        const rz = ladZ - 0.04 * S + t * 0.10 * S;
        makeStrutBetween(
            `rear_ladder_rung_${r + 1}`,
            [ladX - 0.20 * S, ry, rz],
            [ladX + 0.20 * S, ry, rz],
            0.018 * S, matSteel, { parent: animGroup, embed: 0.015 * S }
        );
    }

    // Left-Rear Tactical Ammo Locker & Conduit Pipe (asymmetric balance)
    const lockerX = L.curtainW * 0.14;
    const lockerH = 0.92 * S;
    const rearLocker = markNamedPart(makeMesh(
        'rear_ammo_locker',
        makeRecessedPanel(0.76 * S, lockerH, 0.34 * S, 0.07 * S, 0.12 * S, 0.018 * S, { upAxis: '-z' }),
        matArmor
    ));
    rearLocker.position.set(lockerX, L.wallBaseY + lockerH * 0.5, -L.wallD * 0.5 - 0.12 * S);
    animGroup.add(rearLocker);

    const conduitPts = [
        [lockerX + 0.28 * S, L.wallBaseY + 0.02 * S, -L.wallD * 0.5 - 0.22 * S],
        [lockerX + 0.28 * S, L.wallBaseY + lockerH + 0.22 * S, -L.wallD * 0.5 - 0.22 * S],
        [lockerX + 0.28 * S, L.wallBaseY + lockerH + 0.34 * S, -L.wallD * 0.5 + 0.08 * S]
    ];
    const conduitMesh = makeMesh('rear_power_conduit', makeTaperedTube(conduitPts, 0.042 * S, 12, 8), matSteel);
    animGroup.add(conduitMesh);

    // 6. Optional Structure Upgrade: Energy Barrier Emitters + Asymmetric Sensor Mast & Floodlight
    if (hasEnergyShieldAndSensor) {
        const coilGeo = makeLatheProfile([
            [0, 0], [L.rCoil, 0], [L.rCoil * 1.15, 0.12 * S], [L.rCoil * 0.85, 0.24 * S],
            [L.rCoil * 1.10, 0.36 * S], [L.rCoil * 0.72, 0.48 * S], [0, 0.52 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const coil = markNamedPart(makeMesh(`shield_emitter_coil_${tag}`, coilGeo, matSteel));
            coil.position.set(sgn * (L.bastionX - L.bastionW * 0.26), bastionTopY - 0.04 * S, 0.12 * S);
            animGroup.add(coil);
        }
        coilGeo.dispose();

        const barrierSpan = (L.bastionX - L.bastionW * 0.26) * 2 - L.rCoil * 1.4;
        const barrierH = 0.52 * S;
        const barrierField = markNamedPart(makeMesh(
            'energy_barrier_field',
            makeRoundedBox(barrierSpan, barrierH, 0.045 * S, 0.012 * S, 1, 2.4),
            matGlass, false
        ));
        barrierField.position.set(0, parapetTopY + L.merlonH + barrierH * 0.42, 0.12 * S);
        animGroup.add(barrierField);

        const barrierCrest = makeMesh(
            'energy_barrier_crest',
            makeRoundedBox(barrierSpan + 0.04 * S, 0.042 * S, 0.062 * S, 0.012 * S, 1, 2.4),
            matGlow, false
        );
        barrierCrest.position.set(0, parapetTopY + L.merlonH + barrierH * 0.90, 0.12 * S);
        animGroup.add(barrierCrest);

        // Hero Asymmetric Left Bastion Comms / Sensor Mast (+X)
        const mastX = L.bastionX + 0.14 * S;
        const mastZ = -0.18 * S;
        makeStrutBetween(
            'sensor_mast_pole',
            [mastX, bastionTopY - 0.04 * S, mastZ],
            [mastX, bastionTopY + 1.06 * S, mastZ],
            [0.042 * S, 0.026 * S], matSteel, { parent: animGroup, embed: 0.03 * S }
        );
        const dishGeo = makeLatheProfile([
            [0, 0], [0.06 * S, 0], [L.rDish, 0.11 * S], [L.rDish * 0.92, 0.14 * S], [0.05 * S, 0.04 * S], [0, 0.04 * S]
        ], 12);
        const sensorDish = markNamedPart(makeMesh('sensor_radar_dish', dishGeo, matArmor));
        sensorDish.position.set(mastX, bastionTopY + 0.66 * S, mastZ + 0.06 * S);
        sensorDish.rotation.x = Math.PI * 0.38;
        sensorDish.rotation.z = -0.18;
        animGroup.add(sensorDish);
        dishGeo.dispose();

        const mastTip = makeMesh('sensor_mast_beacon', makeRoundedBox(0.08 * S, 0.10 * S, 0.08 * S, 0.02 * S, 1, 2.4), matGlow, false);
        mastTip.position.set(mastX, bastionTopY + 1.09 * S, mastZ);
        animGroup.add(mastTip);

        // Hero Asymmetric Right Bastion Tactical Floodlight (-X)
        const lightX = -L.bastionX - 0.12 * S;
        const lightZ = -0.10 * S;
        makeStrutBetween(
            'floodlight_arm',
            [lightX, bastionTopY - 0.04 * S, lightZ],
            [lightX, bastionTopY + 0.56 * S, lightZ + 0.12 * S],
            0.034 * S, matTrim, { parent: animGroup, embed: 0.03 * S }
        );
        const lightHood = markNamedPart(makeMesh('floodlight_hood', makeRoundedBox(0.32 * S, 0.18 * S, 0.22 * S, 0.03 * S, 1, 2.5), matTrim));
        lightHood.position.set(lightX, bastionTopY + 0.58 * S, lightZ + 0.16 * S);
        lightHood.rotation.x = 0.32;
        animGroup.add(lightHood);

        const lightLens = makeMesh('floodlight_lens', makeRoundedBox(0.24 * S, 0.11 * S, 0.04 * S, 0.012 * S, 1, 2.4), matGlow, false);
        lightLens.position.set(lightX, bastionTopY + 0.55 * S, lightZ + 0.26 * S);
        lightLens.rotation.x = 0.32;
        animGroup.add(lightLens);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_impact'] });
    addSocket('roof_mount', animGroup, [0, parapetTopY + 0.13 * S, -0.08 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [L.plinthW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [-L.plinthW * 0.5, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinth, wallCore, parapetDeck], { name: 'col_wall_curtain', type: 'box', parentNode: animGroup, layer: 'architecture' });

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